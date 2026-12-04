export const id = 167;
export const ids = [167];
export const modules = {
  8506: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => XA,
      c: () => WI,
      d: () => wI
    });
    var KF = {};
    IF.r(KF), IF.d(KF, {
      d: () => yK,
      l: () => OK,
      h: () => HK,
      m: () => DK,
      o: () => eK,
      p: () => os,
      t: () => aK,
      r: () => qK,
      u: () => ks,
      v: () => Ks,
      w: () => Gs,
      z: () => LK,
      D: () => CK,
      G: () => As,
      J: () => bs,
      M: () => rs,
      Q: () => xK,
      N: () => dK,
      R: () => is,
      T: () => us
    });
    var sF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function AF(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }
    var uF, iF = {
      exports: {}
    };
    var bF, oF, rF = (uF || (uF = 1, function(FF) {
        var cF = Object.prototype.hasOwnProperty,
          IF = "~";

        function KF() {}

        function sF(FF, cF, IF) {
          this.fG = FF, this.context = cF, this.once = IF || !1
        }

        function AF(FF, cF, KF, AF, uF) {
          if ("function" !== typeof KF) throw new TypeError("The listener must be a function");
          var iF = new sF(KF, AF || FF, uF),
            bF = IF ? IF + cF : cF;
          return FF._events[bF] ? FF._events[bF].fG ? FF._events[bF] = [FF._events[bF], iF] : FF._events[bF].push(iF) : (FF._events[bF] = iF, FF._eventsCount++), FF
        }

        function uF(FF, cF) {
          0 === --FF._eventsCount ? FF._events = new KF : delete FF._events[cF]
        }

        function iF() {
          this._events = new KF, this._eventsCount = 0
        }
        Object.create && (KF.prototype = Object.create(null), (new KF).__proto__ || (IF = !1)), iF.prototype.eventNames = function() {
          var FF, KF, sF = [];
          if (0 === this._eventsCount) return sF;
          for (KF in FF = this._events) cF.call(FF, KF) && sF.push(IF ? KF.slice(1) : KF);
          return Object.getOwnPropertySymbols ? sF.concat(Object.getOwnPropertySymbols(FF)) : sF
        }, iF.prototype.listeners = function(FF) {
          var cF = IF ? IF + FF : FF,
            KF = this._events[cF];
          if (!KF) return [];
          if (KF.fG) return [KF.fG];
          for (var sF = 0, AF = KF.length, uF = new Array(AF); sF < AF; sF++) uF[sF] = KF[sF].fG;
          return uF
        }, iF.prototype.listenerCount = function(FF) {
          var cF = IF ? IF + FF : FF,
            KF = this._events[cF];
          return KF ? KF.fG ? 1 : KF.length : 0
        }, iF.prototype.emit = function(FF, cF, KF, sF, AF, uF) {
          var iF = IF ? IF + FF : FF;
          if (!this._events[iF]) return !1;
          var bF, oF, rF = this._events[iF],
            GF = arguments.length;
          if (rF.fG) {
            switch (rF.once && this.removeListener(FF, rF.fG, void 0, !0), GF) {
              case 1:
                return rF.fG.call(rF.context), !0;
              case 2:
                return rF.fG.call(rF.context, cF), !0;
              case 3:
                return rF.fG.call(rF.context, cF, KF), !0;
              case 4:
                return rF.fG.call(rF.context, cF, KF, sF), !0;
              case 5:
                return rF.fG.call(rF.context, cF, KF, sF, AF), !0;
              case 6:
                return rF.fG.call(rF.context, cF, KF, sF, AF, uF), !0
            }
            for (oF = 1, bF = new Array(GF - 1); oF < GF; oF++) bF[oF - 1] = arguments[oF];
            rF.fG.apply(rF.context, bF)
          } else {
            var kF, QF = rF.length;
            for (oF = 0; oF < QF; oF++) switch (rF[oF].once && this.removeListener(FF, rF[oF].fG, void 0, !0), GF) {
              case 1:
                rF[oF].fG.call(rF[oF].context);
                break;
              case 2:
                rF[oF].fG.call(rF[oF].context, cF);
                break;
              case 3:
                rF[oF].fG.call(rF[oF].context, cF, KF);
                break;
              case 4:
                rF[oF].fG.call(rF[oF].context, cF, KF, sF);
                break;
              default:
                if (!bF)
                  for (kF = 1, bF = new Array(GF - 1); kF < GF; kF++) bF[kF - 1] = arguments[kF];
                rF[oF].fG.apply(rF[oF].context, bF)
            }
          }
          return !0
        }, iF.prototype.on = function(FF, cF, IF) {
          return AF(this, FF, cF, IF, !1)
        }, iF.prototype.once = function(FF, cF, IF) {
          return AF(this, FF, cF, IF, !0)
        }, iF.prototype.removeListener = function(FF, cF, KF, sF) {
          var AF = IF ? IF + FF : FF;
          if (!this._events[AF]) return this;
          if (!cF) return uF(this, AF), this;
          var iF = this._events[AF];
          if (iF.fG) iF.fG !== cF || sF && !iF.once || KF && iF.context !== KF || uF(this, AF);
          else {
            for (var bF = 0, oF = [], rF = iF.length; bF < rF; bF++)(iF[bF].fG !== cF || sF && !iF[bF].once || KF && iF[bF].context !== KF) && oF.push(iF[bF]);
            oF.length ? this._events[AF] = 1 === oF.length ? oF[0] : oF : uF(this, AF)
          }
          return this
        }, iF.prototype.FJ = function(FF) {
          var cF;
          return FF ? (cF = IF ? IF + FF : FF, this._events[cF] && uF(this, cF)) : (this._events = new KF, this._eventsCount = 0), this
        }, iF.prototype.off = iF.prototype.removeListener, iF.prototype.addListener = iF.prototype.on, iF.prefixed = IF, iF.EventEmitter = iF, FF.exports = iF
      }(iF)), iF.exports),
      GF = AF(rF);
    ! function(FF) {
      FF.assertEqual = FF => FF, FF.assertIs = function(FF) {}, FF.assertNever = function(FF) {
        throw new Error
      }, FF.arrayToEnum = FF => {
        const cF = {};
        for (const IF of FF) cF[IF] = IF;
        return cF
      }, FF.getValidEnumValues = cF => {
        const IF = FF.objectKeys(cF).filter((FF => "number" !== typeof cF[cF[FF]])),
          KF = {};
        for (const FF of IF) KF[FF] = cF[FF];
        return FF.objectValues(KF)
      }, FF.objectValues = cF => FF.objectKeys(cF).map((function(FF) {
        return cF[FF]
      })), FF.objectKeys = "function" === typeof Object.keys ? FF => Object.keys(FF) : FF => {
        const cF = [];
        for (const IF in FF) Object.prototype.hasOwnProperty.call(FF, IF) && cF.push(IF);
        return cF
      }, FF.find = (FF, cF) => {
        for (const IF of FF)
          if (cF(IF)) return IF
      }, FF.isInteger = "function" === typeof Number.isInteger ? FF => Number.isInteger(FF) : FF => "number" === typeof FF && isFinite(FF) && Math.floor(FF) === FF, FF.joinValues = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return FF.map((FF => "string" === typeof FF ? `'${FF}'` : FF)).join(cF)
      }, FF.jsonStringifyReplacer = (FF, cF) => "bigint" === typeof cF ? cF.toString() : cF
    }(bF || (bF = {})),
    function(FF) {
      FF.mergeShapes = (FF, cF) => ({
        ...FF,
        ...cF
      })
    }(oF || (oF = {}));
    const kF = bF.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      QF = FF => {
        switch (typeof FF) {
          case "undefined":
            return kF.undefined;
          case "string":
            return kF.string;
          case "number":
            return isNaN(FF) ? kF.nan : kF.number;
          case "boolean":
            return kF.boolean;
          case "function":
            return kF.function;
          case "bigint":
            return kF.bigint;
          case "symbol":
            return kF.symbol;
          case "object":
            return Array.isArray(FF) ? kF.array : null === FF ? kF.null : FF.then && "function" === typeof FF.then && FF.catch && "function" === typeof FF.catch ? kF.promise : "undefined" !== typeof Map && FF instanceof Map ? kF.map : "undefined" !== typeof Set && FF instanceof Set ? kF.set : "undefined" !== typeof Date && FF instanceof Date ? kF.date : kF.object;
          default:
            return kF.unknown
        }
      },
      YF = bF.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class zF extends Error {
      constructor(FF) {
        var cF;
        super(), cF = this, this.issues = [], this.addIssue = FF => {
          this.issues = [...this.issues, FF]
        }, this.addIssues = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          cF.issues = [...cF.issues, ...FF]
        };
        const IF = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, IF) : this.__proto__ = IF, this.name = "ZodError", this.issues = FF
      }
      get errors() {
        return this.issues
      }
      format(FF) {
        const cF = FF || function(FF) {
            return FF.message
          },
          IF = {
            _errors: []
          },
          KF = FF => {
            for (const sF of FF.issues)
              if ("invalid_union" === sF.code) sF.unionErrors.map(KF);
              else if ("invalid_return_type" === sF.code) KF(sF.returnTypeError);
            else if ("invalid_arguments" === sF.code) KF(sF.argumentsError);
            else if (0 === sF.path.length) IF._errors.push(cF(sF));
            else {
              let FF = IF,
                KF = 0;
              for (; KF < sF.path.length;) {
                const IF = sF.path[KF];
                KF === sF.path.length - 1 ? (FF[IF] = FF[IF] || {
                  _errors: []
                }, FF[IF]._errors.push(cF(sF))) : FF[IF] = FF[IF] || {
                  _errors: []
                }, FF = FF[IF], KF++
              }
            }
          };
        return KF(this), IF
      }
      static assert(FF) {
        if (!(FF instanceof zF)) throw new Error(`Not a ZodError: ${FF}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, bF.jsonStringifyReplacer, 2)
      }
      get dG() {
        return 0 === this.issues.length
      }
      flatten() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FF => FF.message;
        const cF = {},
          IF = [];
        for (const KF of this.issues) KF.path.length > 0 ? (cF[KF.path[0]] = cF[KF.path[0]] || [], cF[KF.path[0]].push(FF(KF))) : IF.push(FF(KF));
        return {
          formErrors: IF,
          fieldErrors: cF
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    zF.create = FF => new zF(FF);
    const BF = (FF, cF) => {
      let IF;
      switch (FF.code) {
        case YF.invalid_type:
          IF = FF.received === kF.undefined ? "Required" : `Expected ${FF.expected}, received ${FF.received}`;
          break;
        case YF.invalid_literal:
          IF = `Invalid literal value, expected ${JSON.stringify(FF.expected,bF.jsonStringifyReplacer)}`;
          break;
        case YF.unrecognized_keys:
          IF = `Unrecognized key(s) in object: ${bF.joinValues(FF.keys,", ")}`;
          break;
        case YF.invalid_union:
          IF = "Invalid input";
          break;
        case YF.invalid_union_discriminator:
          IF = `Invalid discriminator value. Expected ${bF.joinValues(FF.options)}`;
          break;
        case YF.invalid_enum_value:
          IF = `Invalid enum value. Expected ${bF.joinValues(FF.options)}, received '${FF.received}'`;
          break;
        case YF.invalid_arguments:
          IF = "Invalid function arguments";
          break;
        case YF.invalid_return_type:
          IF = "Invalid function return type";
          break;
        case YF.invalid_date:
          IF = "Invalid date";
          break;
        case YF.invalid_string:
          "object" === typeof FF.validation ? "includes" in FF.validation ? (IF = `Invalid input: must include "${FF.validation.includes}"`, "number" === typeof FF.validation.position && (IF = `${IF} at one or more positions greater than or equal to ${FF.validation.position}`)) : "startsWith" in FF.validation ? IF = `Invalid input: must start with "${FF.validation.startsWith}"` : "endsWith" in FF.validation ? IF = `Invalid input: must end with "${FF.validation.endsWith}"` : bF.assertNever(FF.validation) : IF = "regex" !== FF.validation ? `Invalid ${FF.validation}` : "Invalid";
          break;
        case YF.too_small:
          IF = "array" === FF.type ? `Array must contain ${FF.exact?"exactly":FF.inclusive?"at least":"more than"} ${FF.minimum} element(s)` : "string" === FF.type ? `String must contain ${FF.exact?"exactly":FF.inclusive?"at least":"over"} ${FF.minimum} character(s)` : "number" === FF.type ? `Number must be ${FF.exact?"exactly equal to ":FF.inclusive?"greater than or equal to ":"greater than "}${FF.minimum}` : "date" === FF.type ? `Date must be ${FF.exact?"exactly equal to ":FF.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(FF.minimum))}` : "Invalid input";
          break;
        case YF.too_big:
          IF = "array" === FF.type ? `Array must contain ${FF.exact?"exactly":FF.inclusive?"at most":"less than"} ${FF.maximum} element(s)` : "string" === FF.type ? `String must contain ${FF.exact?"exactly":FF.inclusive?"at most":"under"} ${FF.maximum} character(s)` : "number" === FF.type ? `Number must be ${FF.exact?"exactly":FF.inclusive?"less than or equal to":"less than"} ${FF.maximum}` : "bigint" === FF.type ? `BigInt must be ${FF.exact?"exactly":FF.inclusive?"less than or equal to":"less than"} ${FF.maximum}` : "date" === FF.type ? `Date must be ${FF.exact?"exactly":FF.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(FF.maximum))}` : "Invalid input";
          break;
        case YF.custom:
          IF = "Invalid input";
          break;
        case YF.invalid_intersection_types:
          IF = "Intersection results could not be merged";
          break;
        case YF.not_multiple_of:
          IF = `Number must be a multiple of ${FF.multipleOf}`;
          break;
        case YF.not_finite:
          IF = "Number must be finite";
          break;
        default:
          IF = cF.defaultError, bF.assertNever(FF)
      }
      return {
        message: IF
      }
    };
    let JF = BF;

    function SF() {
      return JF
    }
    const VF = FF => {
      const {
        data: cF,
        path: IF,
        errorMaps: KF,
        issueData: sF
      } = FF, AF = [...IF, ...sF.path || []], uF = {
        ...sF,
        path: AF
      };
      if (void 0 !== sF.message) return {
        ...sF,
        path: AF,
        message: sF.message
      };
      let iF = "";
      const bF = KF.filter((FF => !!FF)).slice().reverse();
      for (const oF of bF) iF = oF(uF, {
        data: cF,
        defaultError: iF
      }).message;
      return {
        ...sF,
        path: AF,
        message: iF
      }
    };

    function tF(FF, cF) {
      const IF = SF(),
        KF = VF({
          issueData: cF,
          data: FF.data,
          path: FF.path,
          errorMaps: [FF.common.contextualErrorMap, FF.schemaErrorMap, IF, IF === BF ? void 0 : BF].filter((FF => !!FF))
        });
      FF.common.issues.push(KF)
    }
    class RF {
      constructor() {
        this.value = "valid"
      }
      Az() {
        "valid" === this.value && (this.value = "Az")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(FF, cF) {
        const IF = [];
        for (const KF of cF) {
          if ("aborted" === KF.status) return pF;
          "Az" === KF.status && FF.Az(), IF.push(KF.value)
        }
        return {
          status: FF.value,
          value: IF
        }
      }
      static async mergeObjectAsync(FF, cF) {
        const IF = [];
        for (const KF of cF) {
          const FF = await KF.key,
            cF = await KF.value;
          IF.push({
            key: FF,
            value: cF
          })
        }
        return RF.mergeObjectSync(FF, IF)
      }
      static mergeObjectSync(FF, cF) {
        const IF = {};
        for (const KF of cF) {
          const {
            key: cF,
            value: sF
          } = KF;
          if ("aborted" === cF.status) return pF;
          if ("aborted" === sF.status) return pF;
          "Az" === cF.status && FF.Az(), "Az" === sF.status && FF.Az(), "__proto__" === cF.value || "undefined" === typeof sF.value && !KF.alwaysSet || (IF[cF.value] = sF.value)
        }
        return {
          status: FF.value,
          value: IF
        }
      }
    }
    const pF = Object.freeze({
        status: "aborted"
      }),
      fF = FF => ({
        status: "Az",
        value: FF
      }),
      MF = FF => ({
        status: "valid",
        value: FF
      }),
      eF = FF => "aborted" === FF.status,
      DF = FF => "Az" === FF.status,
      LF = FF => "valid" === FF.status,
      CF = FF => "undefined" !== typeof Promise && FF instanceof Promise;

    function xF(FF, cF, IF, KF) {
      if ("function" === typeof cF ? FF !== cF || !KF : !cF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return cF.get(FF)
    }

    function aF(FF, cF, IF, KF, sF) {
      if ("function" === typeof cF ? FF !== cF || !sF : !cF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return cF.set(FF, IF), IF
    }
    var qF, PF, TF;
    "function" === typeof SuppressedError && SuppressedError,
      function(FF) {
        FF.errToObj = FF => "string" === typeof FF ? {
          message: FF
        } : FF || {}, FF.toString = FF => "string" === typeof FF ? FF : null === FF || void 0 === FF ? void 0 : FF.message
      }(qF || (qF = {}));
    class dF {
      constructor(FF, cF, IF, KF) {
        this._cachedPath = [], this.parent = FF, this.data = cF, this._path = IF, this._key = KF
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const XF = (FF, cF) => {
      if (LF(cF)) return {
        success: !0,
        data: cF.value
      };
      if (!FF.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const cF = new zF(FF.common.issues);
          return this._error = cF, this._error
        }
      }
    };

    function yF(FF) {
      if (!FF) return {};
      const {
        errorMap: cF,
        invalid_type_error: IF,
        required_error: KF,
        description: sF
      } = FF;
      if (cF && (IF || KF)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (cF) return {
        errorMap: cF,
        description: sF
      };
      return {
        errorMap: (cF, sF) => {
          var AF, uF;
          const {
            message: iF
          } = FF;
          return "invalid_enum_value" === cF.code ? {
            message: null !== iF && void 0 !== iF ? iF : sF.defaultError
          } : "undefined" === typeof sF.data ? {
            message: null !== (AF = null !== iF && void 0 !== iF ? iF : KF) && void 0 !== AF ? AF : sF.defaultError
          } : "invalid_type" !== cF.code ? {
            message: sF.defaultError
          } : {
            message: null !== (uF = null !== iF && void 0 !== iF ? iF : IF) && void 0 !== uF ? uF : sF.defaultError
          }
        },
        description: sF
      }
    }
    class lF {
      constructor(FF) {
        this.spa = this.safeParseAsync, this._def = FF, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(FF) {
        return QF(FF.data)
      }
      _getOrReturnCtx(FF, cF) {
        return cF || {
          common: FF.parent.common,
          data: FF.data,
          parsedType: QF(FF.data),
          schemaErrorMap: this._def.errorMap,
          path: FF.path,
          parent: FF.parent
        }
      }
      _processInputParams(FF) {
        return {
          status: new RF,
          ctx: {
            common: FF.parent.common,
            data: FF.data,
            parsedType: QF(FF.data),
            schemaErrorMap: this._def.errorMap,
            path: FF.path,
            parent: FF.parent
          }
        }
      }
      _parseSync(FF) {
        const cF = this._parse(FF);
        if (CF(cF)) throw new Error("Synchronous parse encountered promise.");
        return cF
      }
      _parseAsync(FF) {
        const cF = this._parse(FF);
        return Promise.resolve(cF)
      }
      parse(FF, cF) {
        const IF = this.safeParse(FF, cF);
        if (IF.success) return IF.data;
        throw IF.error
      }
      safeParse(FF, cF) {
        var IF;
        const KF = {
            common: {
              issues: [],
              async: null !== (IF = null === cF || void 0 === cF ? void 0 : cF.async) && void 0 !== IF && IF,
              contextualErrorMap: null === cF || void 0 === cF ? void 0 : cF.errorMap
            },
            path: (null === cF || void 0 === cF ? void 0 : cF.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: FF,
            parsedType: QF(FF)
          },
          sF = this._parseSync({
            data: FF,
            path: KF.path,
            parent: KF
          });
        return XF(KF, sF)
      }
      async parseAsync(FF, cF) {
        const IF = await this.safeParseAsync(FF, cF);
        if (IF.success) return IF.data;
        throw IF.error
      }
      async safeParseAsync(FF, cF) {
        const IF = {
            common: {
              issues: [],
              contextualErrorMap: null === cF || void 0 === cF ? void 0 : cF.errorMap,
              async: !0
            },
            path: (null === cF || void 0 === cF ? void 0 : cF.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: FF,
            parsedType: QF(FF)
          },
          KF = this._parse({
            data: FF,
            path: IF.path,
            parent: IF
          }),
          sF = await (CF(KF) ? KF : Promise.resolve(KF));
        return XF(IF, sF)
      }
      refine(FF, cF) {
        const IF = FF => "string" === typeof cF || "undefined" === typeof cF ? {
          message: cF
        } : "function" === typeof cF ? cF(FF) : cF;
        return this._refinement(((cF, KF) => {
          const sF = FF(cF),
            AF = () => KF.addIssue({
              code: YF.custom,
              ...IF(cF)
            });
          return "undefined" !== typeof Promise && sF instanceof Promise ? sF.then((FF => !!FF || (AF(), !1))) : !!sF || (AF(), !1)
        }))
      }
      refinement(FF, cF) {
        return this._refinement(((IF, KF) => !!FF(IF) || (KF.addIssue("function" === typeof cF ? cF(IF, KF) : cF), !1)))
      }
      _refinement(FF) {
        return new dc({
          schema: this,
          typeName: Nc.ZodEffects,
          effect: {
            type: "refinement",
            refinement: FF
          }
        })
      }
      superRefine(FF) {
        return this._refinement(FF)
      }
      optional() {
        return Xc.create(this, this._def)
      }
      nullable() {
        return yc.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return zc.create(this, this._def)
      }
      promise() {
        return Tc.create(this, this._def)
      }
      or(FF) {
        return Sc.create([this, FF], this._def)
      }
      and(FF) {
        return pc.create(this, FF, this._def)
      }
      transform(FF) {
        return new dc({
          ...yF(this._def),
          schema: this,
          typeName: Nc.ZodEffects,
          effect: {
            type: "transform",
            transform: FF
          }
        })
      }
      default (FF) {
        const cF = "function" === typeof FF ? FF : () => FF;
        return new lc({
          ...yF(this._def),
          innerType: this,
          defaultValue: cF,
          typeName: Nc.ZodDefault
        })
      }
      brand() {
        return new hc({
          typeName: Nc.ZodBranded,
          type: this,
          ...yF(this._def)
        })
      } catch (FF) {
        const cF = "function" === typeof FF ? FF : () => FF;
        return new Hc({
          ...yF(this._def),
          innerType: this,
          catchValue: cF,
          typeName: Nc.ZodCatch
        })
      }
      describe(FF) {
        return new(0, this.constructor)({
          ...this._def,
          description: FF
        })
      }
      pipe(FF) {
        return mc.create(this, FF)
      }
      readonly() {
        return nc.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const HF = /^c[^\s-]{8,}$/i,
      OF = /^[0-9a-z]+$/,
      UF = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      hF = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      mF = /^[a-z0-9_-]{21}$/i,
      nF = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      ZF = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let jF;
    const NF = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      wF = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      EF = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      gF = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      WF = new RegExp(`^${gF}$`);

    function vF(FF) {
      let cF = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return FF.precision ? cF = `${cF}\\.\\d{${FF.precision}}` : null == FF.precision && (cF = `${cF}(\\.\\d+)?`), cF
    }

    function Fc(FF) {
      let cF = `${gF}T${vF(FF)}`;
      const IF = [];
      return IF.push(FF.local ? "Z?" : "Z"), FF.offset && IF.push("([+-]\\d{2}:?\\d{2})"), cF = `${cF}(${IF.join("|")})`, new RegExp(`^${cF}$`)
    }

    function cc(FF, cF) {
      return !("v4" !== cF && cF || !NF.test(FF)) || !("v6" !== cF && cF || !wF.test(FF))
    }
    class Ic extends lF {
      _parse(FF) {
        this._def.coerce && (FF.data = String(FF.data));
        if (this._getType(FF) !== kF.string) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.string,
            received: cF.parsedType
          }), pF
        }
        const cF = new RF;
        let IF;
        for (const sF of this._def.checks)
          if ("min" === sF.kind) FF.data.length < sF.value && (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
            code: YF.too_small,
            minimum: sF.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: sF.message
          }), cF.Az());
          else if ("max" === sF.kind) FF.data.length > sF.value && (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          code: YF.too_big,
          maximum: sF.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: sF.message
        }), cF.Az());
        else if ("length" === sF.kind) {
          const KF = FF.data.length > sF.value,
            AF = FF.data.length < sF.value;
          (KF || AF) && (IF = this._getOrReturnCtx(FF, IF), KF ? tF(IF, {
            code: YF.too_big,
            maximum: sF.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: sF.message
          }) : AF && tF(IF, {
            code: YF.too_small,
            minimum: sF.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: sF.message
          }), cF.Az())
        } else if ("email" === sF.kind) ZF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "email",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("emoji" === sF.kind) jF || (jF = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), jF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "emoji",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("uuid" === sF.kind) hF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "uuid",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("nanoid" === sF.kind) mF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "nanoid",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("cuid" === sF.kind) HF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "cuid",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("cuid2" === sF.kind) OF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "cuid2",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("ulid" === sF.kind) UF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "ulid",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az());
        else if ("url" === sF.kind) try {
          new URL(FF.data)
        } catch (KF) {
          IF = this._getOrReturnCtx(FF, IF), tF(IF, {
            validation: "url",
            code: YF.invalid_string,
            message: sF.message
          }), cF.Az()
        } else if ("regex" === sF.kind) {
          sF.regex.lastIndex = 0;
          sF.regex.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
            validation: "regex",
            code: YF.invalid_string,
            message: sF.message
          }), cF.Az())
        } else if ("trim" === sF.kind) FF.data = FF.data.trim();
        else if ("includes" === sF.kind) FF.data.includes(sF.value, sF.position) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          code: YF.invalid_string,
          validation: {
            includes: sF.value,
            position: sF.position
          },
          message: sF.message
        }), cF.Az());
        else if ("toLowerCase" === sF.kind) FF.data = FF.data.toLowerCase();
        else if ("toUpperCase" === sF.kind) FF.data = FF.data.toUpperCase();
        else if ("startsWith" === sF.kind) FF.data.startsWith(sF.value) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          code: YF.invalid_string,
          validation: {
            startsWith: sF.value
          },
          message: sF.message
        }), cF.Az());
        else if ("endsWith" === sF.kind) FF.data.endsWith(sF.value) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          code: YF.invalid_string,
          validation: {
            endsWith: sF.value
          },
          message: sF.message
        }), cF.Az());
        else if ("datetime" === sF.kind) {
          Fc(sF).test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
            code: YF.invalid_string,
            validation: "datetime",
            message: sF.message
          }), cF.Az())
        } else if ("date" === sF.kind) {
          WF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
            code: YF.invalid_string,
            validation: "date",
            message: sF.message
          }), cF.Az())
        } else if ("time" === sF.kind) {
          new RegExp(`^${vF(sF)}$`).test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
            code: YF.invalid_string,
            validation: "time",
            message: sF.message
          }), cF.Az())
        } else "duration" === sF.kind ? nF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "duration",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az()) : "ip" === sF.kind ? cc(FF.data, sF.version) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "ip",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az()) : "base64" === sF.kind ? EF.test(FF.data) || (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          validation: "base64",
          code: YF.invalid_string,
          message: sF.message
        }), cF.Az()) : bF.assertNever(sF);
        return {
          status: cF.value,
          value: FF.data
        }
      }
      _regex(FF, cF, IF) {
        return this.refinement((cF => FF.test(cF)), {
          validation: cF,
          code: YF.invalid_string,
          ...qF.errToObj(IF)
        })
      }
      _addCheck(FF) {
        return new Ic({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      email(FF) {
        return this._addCheck({
          kind: "email",
          ...qF.errToObj(FF)
        })
      }
      url(FF) {
        return this._addCheck({
          kind: "url",
          ...qF.errToObj(FF)
        })
      }
      emoji(FF) {
        return this._addCheck({
          kind: "emoji",
          ...qF.errToObj(FF)
        })
      }
      uuid(FF) {
        return this._addCheck({
          kind: "uuid",
          ...qF.errToObj(FF)
        })
      }
      nanoid(FF) {
        return this._addCheck({
          kind: "nanoid",
          ...qF.errToObj(FF)
        })
      }
      cuid(FF) {
        return this._addCheck({
          kind: "cuid",
          ...qF.errToObj(FF)
        })
      }
      cuid2(FF) {
        return this._addCheck({
          kind: "cuid2",
          ...qF.errToObj(FF)
        })
      }
      ulid(FF) {
        return this._addCheck({
          kind: "ulid",
          ...qF.errToObj(FF)
        })
      }
      base64(FF) {
        return this._addCheck({
          kind: "base64",
          ...qF.errToObj(FF)
        })
      }
      ip(FF) {
        return this._addCheck({
          kind: "ip",
          ...qF.errToObj(FF)
        })
      }
      datetime(FF) {
        var cF, IF;
        return "string" === typeof FF ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: FF
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === FF || void 0 === FF ? void 0 : FF.precision) ? null : null === FF || void 0 === FF ? void 0 : FF.precision,
          offset: null !== (cF = null === FF || void 0 === FF ? void 0 : FF.offset) && void 0 !== cF && cF,
          local: null !== (IF = null === FF || void 0 === FF ? void 0 : FF.local) && void 0 !== IF && IF,
          ...qF.errToObj(null === FF || void 0 === FF ? void 0 : FF.message)
        })
      }
      date(FF) {
        return this._addCheck({
          kind: "date",
          message: FF
        })
      }
      time(FF) {
        return "string" === typeof FF ? this._addCheck({
          kind: "time",
          precision: null,
          message: FF
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === FF || void 0 === FF ? void 0 : FF.precision) ? null : null === FF || void 0 === FF ? void 0 : FF.precision,
          ...qF.errToObj(null === FF || void 0 === FF ? void 0 : FF.message)
        })
      }
      duration(FF) {
        return this._addCheck({
          kind: "duration",
          ...qF.errToObj(FF)
        })
      }
      regex(FF, cF) {
        return this._addCheck({
          kind: "regex",
          regex: FF,
          ...qF.errToObj(cF)
        })
      }
      includes(FF, cF) {
        return this._addCheck({
          kind: "includes",
          value: FF,
          position: null === cF || void 0 === cF ? void 0 : cF.position,
          ...qF.errToObj(null === cF || void 0 === cF ? void 0 : cF.message)
        })
      }
      startsWith(FF, cF) {
        return this._addCheck({
          kind: "startsWith",
          value: FF,
          ...qF.errToObj(cF)
        })
      }
      endsWith(FF, cF) {
        return this._addCheck({
          kind: "endsWith",
          value: FF,
          ...qF.errToObj(cF)
        })
      }
      min(FF, cF) {
        return this._addCheck({
          kind: "min",
          value: FF,
          ...qF.errToObj(cF)
        })
      }
      max(FF, cF) {
        return this._addCheck({
          kind: "max",
          value: FF,
          ...qF.errToObj(cF)
        })
      }
      length(FF, cF) {
        return this._addCheck({
          kind: "length",
          value: FF,
          ...qF.errToObj(cF)
        })
      }
      nonempty(FF) {
        return this.min(1, qF.errToObj(FF))
      }
      trim() {
        return new Ic({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Ic({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Ic({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((FF => "datetime" === FF.kind))
      }
      get isDate() {
        return !!this._def.checks.find((FF => "date" === FF.kind))
      }
      get isTime() {
        return !!this._def.checks.find((FF => "time" === FF.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((FF => "duration" === FF.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((FF => "email" === FF.kind))
      }
      get isURL() {
        return !!this._def.checks.find((FF => "url" === FF.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((FF => "emoji" === FF.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((FF => "uuid" === FF.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((FF => "nanoid" === FF.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((FF => "cuid" === FF.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((FF => "cuid2" === FF.kind))
      }
      get isULID() {
        return !!this._def.checks.find((FF => "ulid" === FF.kind))
      }
      get isIP() {
        return !!this._def.checks.find((FF => "ip" === FF.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((FF => "base64" === FF.kind))
      }
      get minLength() {
        let FF = null;
        for (const cF of this._def.checks) "min" === cF.kind && (null === FF || cF.value > FF) && (FF = cF.value);
        return FF
      }
      get maxLength() {
        let FF = null;
        for (const cF of this._def.checks) "max" === cF.kind && (null === FF || cF.value < FF) && (FF = cF.value);
        return FF
      }
    }

    function Kc(FF, cF) {
      const IF = (FF.toString().split(".")[1] || "").length,
        KF = (cF.toString().split(".")[1] || "").length,
        sF = IF > KF ? IF : KF;
      return parseInt(FF.toFixed(sF).replace(".", "")) % parseInt(cF.toFixed(sF).replace(".", "")) / Math.pow(10, sF)
    }
    Ic.create = FF => {
      var cF;
      return new Ic({
        checks: [],
        typeName: Nc.ZodString,
        coerce: null !== (cF = null === FF || void 0 === FF ? void 0 : FF.coerce) && void 0 !== cF && cF,
        ...yF(FF)
      })
    };
    class sc extends lF {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(FF) {
        this._def.coerce && (FF.data = Number(FF.data));
        if (this._getType(FF) !== kF.number) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.number,
            received: cF.parsedType
          }), pF
        }
        let cF;
        const IF = new RF;
        for (const KF of this._def.checks)
          if ("int" === KF.kind) bF.isInteger(FF.data) || (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
            code: YF.invalid_type,
            expected: "integer",
            received: "float",
            message: KF.message
          }), IF.Az());
          else if ("min" === KF.kind) {
          (KF.inclusive ? FF.data < KF.value : FF.data <= KF.value) && (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
            code: YF.too_small,
            minimum: KF.value,
            type: "number",
            inclusive: KF.inclusive,
            exact: !1,
            message: KF.message
          }), IF.Az())
        } else if ("max" === KF.kind) {
          (KF.inclusive ? FF.data > KF.value : FF.data >= KF.value) && (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
            code: YF.too_big,
            maximum: KF.value,
            type: "number",
            inclusive: KF.inclusive,
            exact: !1,
            message: KF.message
          }), IF.Az())
        } else "multipleOf" === KF.kind ? 0 !== Kc(FF.data, KF.value) && (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
          code: YF.not_multiple_of,
          multipleOf: KF.value,
          message: KF.message
        }), IF.Az()) : "finite" === KF.kind ? Number.isFinite(FF.data) || (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
          code: YF.not_finite,
          message: KF.message
        }), IF.Az()) : bF.assertNever(KF);
        return {
          status: IF.value,
          value: FF.data
        }
      }
      gte(FF, cF) {
        return this.setLimit("min", FF, !0, qF.toString(cF))
      }
      gt(FF, cF) {
        return this.setLimit("min", FF, !1, qF.toString(cF))
      }
      lte(FF, cF) {
        return this.setLimit("max", FF, !0, qF.toString(cF))
      }
      lt(FF, cF) {
        return this.setLimit("max", FF, !1, qF.toString(cF))
      }
      setLimit(FF, cF, IF, KF) {
        return new sc({
          ...this._def,
          checks: [...this._def.checks, {
            kind: FF,
            value: cF,
            inclusive: IF,
            message: qF.toString(KF)
          }]
        })
      }
      _addCheck(FF) {
        return new sc({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      int(FF) {
        return this._addCheck({
          kind: "int",
          message: qF.toString(FF)
        })
      }
      positive(FF) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: qF.toString(FF)
        })
      }
      negative(FF) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: qF.toString(FF)
        })
      }
      nonpositive(FF) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: qF.toString(FF)
        })
      }
      nonnegative(FF) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: qF.toString(FF)
        })
      }
      multipleOf(FF, cF) {
        return this._addCheck({
          kind: "multipleOf",
          value: FF,
          message: qF.toString(cF)
        })
      }
      finite(FF) {
        return this._addCheck({
          kind: "finite",
          message: qF.toString(FF)
        })
      }
      safe(FF) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: qF.toString(FF)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: qF.toString(FF)
        })
      }
      get minValue() {
        let FF = null;
        for (const cF of this._def.checks) "min" === cF.kind && (null === FF || cF.value > FF) && (FF = cF.value);
        return FF
      }
      get maxValue() {
        let FF = null;
        for (const cF of this._def.checks) "max" === cF.kind && (null === FF || cF.value < FF) && (FF = cF.value);
        return FF
      }
      get isInt() {
        return !!this._def.checks.find((FF => "int" === FF.kind || "multipleOf" === FF.kind && bF.isInteger(FF.value)))
      }
      get isFinite() {
        let FF = null,
          cF = null;
        for (const IF of this._def.checks) {
          if ("finite" === IF.kind || "int" === IF.kind || "multipleOf" === IF.kind) return !0;
          "min" === IF.kind ? (null === cF || IF.value > cF) && (cF = IF.value) : "max" === IF.kind && (null === FF || IF.value < FF) && (FF = IF.value)
        }
        return Number.isFinite(cF) && Number.isFinite(FF)
      }
    }
    sc.create = FF => new sc({
      checks: [],
      typeName: Nc.ZodNumber,
      coerce: (null === FF || void 0 === FF ? void 0 : FF.coerce) || !1,
      ...yF(FF)
    });
    class Ac extends lF {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(FF) {
        this._def.coerce && (FF.data = BigInt(FF.data));
        if (this._getType(FF) !== kF.bigint) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.bigint,
            received: cF.parsedType
          }), pF
        }
        let cF;
        const IF = new RF;
        for (const KF of this._def.checks)
          if ("min" === KF.kind) {
            (KF.inclusive ? FF.data < KF.value : FF.data <= KF.value) && (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
              code: YF.too_small,
              type: "bigint",
              minimum: KF.value,
              inclusive: KF.inclusive,
              message: KF.message
            }), IF.Az())
          } else if ("max" === KF.kind) {
          (KF.inclusive ? FF.data > KF.value : FF.data >= KF.value) && (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
            code: YF.too_big,
            type: "bigint",
            maximum: KF.value,
            inclusive: KF.inclusive,
            message: KF.message
          }), IF.Az())
        } else "multipleOf" === KF.kind ? FF.data % KF.value !== BigInt(0) && (cF = this._getOrReturnCtx(FF, cF), tF(cF, {
          code: YF.not_multiple_of,
          multipleOf: KF.value,
          message: KF.message
        }), IF.Az()) : bF.assertNever(KF);
        return {
          status: IF.value,
          value: FF.data
        }
      }
      gte(FF, cF) {
        return this.setLimit("min", FF, !0, qF.toString(cF))
      }
      gt(FF, cF) {
        return this.setLimit("min", FF, !1, qF.toString(cF))
      }
      lte(FF, cF) {
        return this.setLimit("max", FF, !0, qF.toString(cF))
      }
      lt(FF, cF) {
        return this.setLimit("max", FF, !1, qF.toString(cF))
      }
      setLimit(FF, cF, IF, KF) {
        return new Ac({
          ...this._def,
          checks: [...this._def.checks, {
            kind: FF,
            value: cF,
            inclusive: IF,
            message: qF.toString(KF)
          }]
        })
      }
      _addCheck(FF) {
        return new Ac({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      positive(FF) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: qF.toString(FF)
        })
      }
      negative(FF) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: qF.toString(FF)
        })
      }
      nonpositive(FF) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: qF.toString(FF)
        })
      }
      nonnegative(FF) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: qF.toString(FF)
        })
      }
      multipleOf(FF, cF) {
        return this._addCheck({
          kind: "multipleOf",
          value: FF,
          message: qF.toString(cF)
        })
      }
      get minValue() {
        let FF = null;
        for (const cF of this._def.checks) "min" === cF.kind && (null === FF || cF.value > FF) && (FF = cF.value);
        return FF
      }
      get maxValue() {
        let FF = null;
        for (const cF of this._def.checks) "max" === cF.kind && (null === FF || cF.value < FF) && (FF = cF.value);
        return FF
      }
    }
    Ac.create = FF => {
      var cF;
      return new Ac({
        checks: [],
        typeName: Nc.ZodBigInt,
        coerce: null !== (cF = null === FF || void 0 === FF ? void 0 : FF.coerce) && void 0 !== cF && cF,
        ...yF(FF)
      })
    };
    class uc extends lF {
      _parse(FF) {
        this._def.coerce && (FF.data = Boolean(FF.data));
        if (this._getType(FF) !== kF.boolean) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.boolean,
            received: cF.parsedType
          }), pF
        }
        return MF(FF.data)
      }
    }
    uc.create = FF => new uc({
      typeName: Nc.ZodBoolean,
      coerce: (null === FF || void 0 === FF ? void 0 : FF.coerce) || !1,
      ...yF(FF)
    });
    class ic extends lF {
      _parse(FF) {
        this._def.coerce && (FF.data = new Date(FF.data));
        if (this._getType(FF) !== kF.date) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.date,
            received: cF.parsedType
          }), pF
        }
        if (isNaN(FF.data.getTime())) {
          return tF(this._getOrReturnCtx(FF), {
            code: YF.invalid_date
          }), pF
        }
        const cF = new RF;
        let IF;
        for (const KF of this._def.checks) "min" === KF.kind ? FF.data.getTime() < KF.value && (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          code: YF.too_small,
          message: KF.message,
          inclusive: !0,
          exact: !1,
          minimum: KF.value,
          type: "date"
        }), cF.Az()) : "max" === KF.kind ? FF.data.getTime() > KF.value && (IF = this._getOrReturnCtx(FF, IF), tF(IF, {
          code: YF.too_big,
          message: KF.message,
          inclusive: !0,
          exact: !1,
          maximum: KF.value,
          type: "date"
        }), cF.Az()) : bF.assertNever(KF);
        return {
          status: cF.value,
          value: new Date(FF.data.getTime())
        }
      }
      _addCheck(FF) {
        return new ic({
          ...this._def,
          checks: [...this._def.checks, FF]
        })
      }
      min(FF, cF) {
        return this._addCheck({
          kind: "min",
          value: FF.getTime(),
          message: qF.toString(cF)
        })
      }
      max(FF, cF) {
        return this._addCheck({
          kind: "max",
          value: FF.getTime(),
          message: qF.toString(cF)
        })
      }
      get minDate() {
        let FF = null;
        for (const cF of this._def.checks) "min" === cF.kind && (null === FF || cF.value > FF) && (FF = cF.value);
        return null != FF ? new Date(FF) : null
      }
      get maxDate() {
        let FF = null;
        for (const cF of this._def.checks) "max" === cF.kind && (null === FF || cF.value < FF) && (FF = cF.value);
        return null != FF ? new Date(FF) : null
      }
    }
    ic.create = FF => new ic({
      checks: [],
      coerce: (null === FF || void 0 === FF ? void 0 : FF.coerce) || !1,
      typeName: Nc.ZodDate,
      ...yF(FF)
    });
    class bc extends lF {
      _parse(FF) {
        if (this._getType(FF) !== kF.symbol) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.symbol,
            received: cF.parsedType
          }), pF
        }
        return MF(FF.data)
      }
    }
    bc.create = FF => new bc({
      typeName: Nc.ZodSymbol,
      ...yF(FF)
    });
    class oc extends lF {
      _parse(FF) {
        if (this._getType(FF) !== kF.undefined) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.undefined,
            received: cF.parsedType
          }), pF
        }
        return MF(FF.data)
      }
    }
    oc.create = FF => new oc({
      typeName: Nc.ZodUndefined,
      ...yF(FF)
    });
    class rc extends lF {
      _parse(FF) {
        if (this._getType(FF) !== kF.null) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.null,
            received: cF.parsedType
          }), pF
        }
        return MF(FF.data)
      }
    }
    rc.create = FF => new rc({
      typeName: Nc.ZodNull,
      ...yF(FF)
    });
    class Gc extends lF {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(FF) {
        return MF(FF.data)
      }
    }
    Gc.create = FF => new Gc({
      typeName: Nc.ZodAny,
      ...yF(FF)
    });
    class kc extends lF {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(FF) {
        return MF(FF.data)
      }
    }
    kc.create = FF => new kc({
      typeName: Nc.ZodUnknown,
      ...yF(FF)
    });
    class Qc extends lF {
      _parse(FF) {
        const cF = this._getOrReturnCtx(FF);
        return tF(cF, {
          code: YF.invalid_type,
          expected: kF.never,
          received: cF.parsedType
        }), pF
      }
    }
    Qc.create = FF => new Qc({
      typeName: Nc.ZodNever,
      ...yF(FF)
    });
    class Yc extends lF {
      _parse(FF) {
        if (this._getType(FF) !== kF.undefined) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.void,
            received: cF.parsedType
          }), pF
        }
        return MF(FF.data)
      }
    }
    Yc.create = FF => new Yc({
      typeName: Nc.ZodVoid,
      ...yF(FF)
    });
    class zc extends lF {
      _parse(FF) {
        const {
          ctx: cF,
          status: IF
        } = this._processInputParams(FF), KF = this._def;
        if (cF.parsedType !== kF.array) return tF(cF, {
          code: YF.invalid_type,
          expected: kF.array,
          received: cF.parsedType
        }), pF;
        if (null !== KF.exactLength) {
          const FF = cF.data.length > KF.exactLength.value,
            sF = cF.data.length < KF.exactLength.value;
          (FF || sF) && (tF(cF, {
            code: FF ? YF.too_big : YF.too_small,
            minimum: sF ? KF.exactLength.value : void 0,
            maximum: FF ? KF.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: KF.exactLength.message
          }), IF.Az())
        }
        if (null !== KF.minLength && cF.data.length < KF.minLength.value && (tF(cF, {
            code: YF.too_small,
            minimum: KF.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: KF.minLength.message
          }), IF.Az()), null !== KF.maxLength && cF.data.length > KF.maxLength.value && (tF(cF, {
            code: YF.too_big,
            maximum: KF.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: KF.maxLength.message
          }), IF.Az()), cF.common.async) return Promise.all([...cF.data].map(((FF, IF) => KF.type._parseAsync(new dF(cF, FF, cF.path, IF))))).then((FF => RF.mergeArray(IF, FF)));
        const sF = [...cF.data].map(((FF, IF) => KF.type._parseSync(new dF(cF, FF, cF.path, IF))));
        return RF.mergeArray(IF, sF)
      }
      get element() {
        return this._def.type
      }
      min(FF, cF) {
        return new zc({
          ...this._def,
          minLength: {
            value: FF,
            message: qF.toString(cF)
          }
        })
      }
      max(FF, cF) {
        return new zc({
          ...this._def,
          maxLength: {
            value: FF,
            message: qF.toString(cF)
          }
        })
      }
      length(FF, cF) {
        return new zc({
          ...this._def,
          exactLength: {
            value: FF,
            message: qF.toString(cF)
          }
        })
      }
      nonempty(FF) {
        return this.min(1, FF)
      }
    }

    function Bc(FF) {
      if (FF instanceof Jc) {
        const cF = {};
        for (const IF in FF.shape) {
          const KF = FF.shape[IF];
          cF[IF] = Xc.create(Bc(KF))
        }
        return new Jc({
          ...FF._def,
          shape: () => cF
        })
      }
      return FF instanceof zc ? new zc({
        ...FF._def,
        type: Bc(FF.element)
      }) : FF instanceof Xc ? Xc.create(Bc(FF.unwrap())) : FF instanceof yc ? yc.create(Bc(FF.unwrap())) : FF instanceof fc ? fc.create(FF.items.map((FF => Bc(FF)))) : FF
    }
    zc.create = (FF, cF) => new zc({
      type: FF,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Nc.ZodArray,
      ...yF(cF)
    });
    class Jc extends lF {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const FF = this._def.shape(),
          cF = bF.objectKeys(FF);
        return this._cached = {
          shape: FF,
          keys: cF
        }
      }
      _parse(FF) {
        if (this._getType(FF) !== kF.object) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.object,
            received: cF.parsedType
          }), pF
        }
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF), {
          shape: KF,
          keys: sF
        } = this._getCached(), AF = [];
        if (!(this._def.catchall instanceof Qc && "strip" === this._def.unknownKeys))
          for (const iF in IF.data) sF.includes(iF) || AF.push(iF);
        const uF = [];
        for (const iF of sF) {
          const FF = KF[iF],
            cF = IF.data[iF];
          uF.push({
            key: {
              status: "valid",
              value: iF
            },
            value: FF._parse(new dF(IF, cF, IF.path, iF)),
            alwaysSet: iF in IF.data
          })
        }
        if (this._def.catchall instanceof Qc) {
          const FF = this._def.unknownKeys;
          if ("passthrough" === FF)
            for (const cF of AF) uF.push({
              key: {
                status: "valid",
                value: cF
              },
              value: {
                status: "valid",
                value: IF.data[cF]
              }
            });
          else if ("strict" === FF) AF.length > 0 && (tF(IF, {
            code: YF.unrecognized_keys,
            keys: AF
          }), cF.Az());
          else if ("strip" !== FF) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const FF = this._def.catchall;
          for (const cF of AF) {
            const KF = IF.data[cF];
            uF.push({
              key: {
                status: "valid",
                value: cF
              },
              value: FF._parse(new dF(IF, KF, IF.path, cF)),
              alwaysSet: cF in IF.data
            })
          }
        }
        return IF.common.async ? Promise.resolve().then((async () => {
          const FF = [];
          for (const cF of uF) {
            const IF = await cF.key,
              KF = await cF.value;
            FF.push({
              key: IF,
              value: KF,
              alwaysSet: cF.alwaysSet
            })
          }
          return FF
        })).then((FF => RF.mergeObjectSync(cF, FF))) : RF.mergeObjectSync(cF, uF)
      }
      get shape() {
        return this._def.shape()
      }
      strict(FF) {
        return qF.errToObj, new Jc({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== FF ? {
            errorMap: (cF, IF) => {
              var KF, sF, AF, uF;
              const iF = null !== (AF = null === (sF = (KF = this._def).errorMap) || void 0 === sF ? void 0 : sF.call(KF, cF, IF).message) && void 0 !== AF ? AF : IF.defaultError;
              return "unrecognized_keys" === cF.code ? {
                message: null !== (uF = qF.errToObj(FF).message) && void 0 !== uF ? uF : iF
              } : {
                message: iF
              }
            }
          } : {}
        })
      }
      strip() {
        return new Jc({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Jc({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(FF) {
        return new Jc({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...FF
          })
        })
      }
      merge(FF) {
        return new Jc({
          unknownKeys: FF._def.unknownKeys,
          catchall: FF._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...FF._def.shape()
          }),
          typeName: Nc.ZodObject
        })
      }
      setKey(FF, cF) {
        return this.augment({
          [FF]: cF
        })
      }
      catchall(FF) {
        return new Jc({
          ...this._def,
          catchall: FF
        })
      }
      qQ(FF) {
        const cF = {};
        return bF.objectKeys(FF).forEach((IF => {
          FF[IF] && this.shape[IF] && (cF[IF] = this.shape[IF])
        })), new Jc({
          ...this._def,
          shape: () => cF
        })
      }
      omit(FF) {
        const cF = {};
        return bF.objectKeys(this.shape).forEach((IF => {
          FF[IF] || (cF[IF] = this.shape[IF])
        })), new Jc({
          ...this._def,
          shape: () => cF
        })
      }
      deepPartial() {
        return Bc(this)
      }
      partial(FF) {
        const cF = {};
        return bF.objectKeys(this.shape).forEach((IF => {
          const KF = this.shape[IF];
          FF && !FF[IF] ? cF[IF] = KF : cF[IF] = KF.optional()
        })), new Jc({
          ...this._def,
          shape: () => cF
        })
      }
      required(FF) {
        const cF = {};
        return bF.objectKeys(this.shape).forEach((IF => {
          if (FF && !FF[IF]) cF[IF] = this.shape[IF];
          else {
            let FF = this.shape[IF];
            for (; FF instanceof Xc;) FF = FF._def.innerType;
            cF[IF] = FF
          }
        })), new Jc({
          ...this._def,
          shape: () => cF
        })
      }
      keyof() {
        return ac(bF.objectKeys(this.shape))
      }
    }
    Jc.create = (FF, cF) => new Jc({
      shape: () => FF,
      unknownKeys: "strip",
      catchall: Qc.create(),
      typeName: Nc.ZodObject,
      ...yF(cF)
    }), Jc.strictCreate = (FF, cF) => new Jc({
      shape: () => FF,
      unknownKeys: "strict",
      catchall: Qc.create(),
      typeName: Nc.ZodObject,
      ...yF(cF)
    }), Jc.lazycreate = (FF, cF) => new Jc({
      shape: FF,
      unknownKeys: "strip",
      catchall: Qc.create(),
      typeName: Nc.ZodObject,
      ...yF(cF)
    });
    class Sc extends lF {
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF), IF = this._def.options;
        if (cF.common.async) return Promise.all(IF.map((async FF => {
          const IF = {
            ...cF,
            common: {
              ...cF.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await FF._parseAsync({
              data: cF.data,
              path: cF.path,
              parent: IF
            }),
            ctx: IF
          }
        }))).then((function(FF) {
          for (const cF of FF)
            if ("valid" === cF.result.status) return cF.result;
          for (const KF of FF)
            if ("Az" === KF.result.status) return cF.common.issues.push(...KF.ctx.common.issues), KF.result;
          const IF = FF.map((FF => new zF(FF.ctx.common.issues)));
          return tF(cF, {
            code: YF.invalid_union,
            unionErrors: IF
          }), pF
        }));
        {
          let FF;
          const KF = [];
          for (const AF of IF) {
            const IF = {
                ...cF,
                common: {
                  ...cF.common,
                  issues: []
                },
                parent: null
              },
              sF = AF._parseSync({
                data: cF.data,
                path: cF.path,
                parent: IF
              });
            if ("valid" === sF.status) return sF;
            "Az" !== sF.status || FF || (FF = {
              result: sF,
              ctx: IF
            }), IF.common.issues.length && KF.push(IF.common.issues)
          }
          if (FF) return cF.common.issues.push(...FF.ctx.common.issues), FF.result;
          const sF = KF.map((FF => new zF(FF)));
          return tF(cF, {
            code: YF.invalid_union,
            unionErrors: sF
          }), pF
        }
      }
      get options() {
        return this._def.options
      }
    }
    Sc.create = (FF, cF) => new Sc({
      options: FF,
      typeName: Nc.ZodUnion,
      ...yF(cF)
    });
    const Vc = FF => FF instanceof Cc ? Vc(FF.schema) : FF instanceof dc ? Vc(FF.innerType()) : FF instanceof xc ? [FF.value] : FF instanceof qc ? FF.options : FF instanceof Pc ? bF.objectValues(FF.enum) : FF instanceof lc ? Vc(FF._def.innerType) : FF instanceof oc ? [void 0] : FF instanceof rc ? [null] : FF instanceof Xc ? [void 0, ...Vc(FF.unwrap())] : FF instanceof yc ? [null, ...Vc(FF.unwrap())] : FF instanceof hc || FF instanceof nc ? Vc(FF.unwrap()) : FF instanceof Hc ? Vc(FF._def.innerType) : [];
    class tc extends lF {
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF);
        if (cF.parsedType !== kF.object) return tF(cF, {
          code: YF.invalid_type,
          expected: kF.object,
          received: cF.parsedType
        }), pF;
        const IF = this.discriminator,
          KF = cF.data[IF],
          sF = this.optionsMap.get(KF);
        return sF ? cF.common.async ? sF._parseAsync({
          data: cF.data,
          path: cF.path,
          parent: cF
        }) : sF._parseSync({
          data: cF.data,
          path: cF.path,
          parent: cF
        }) : (tF(cF, {
          code: YF.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [IF]
        }), pF)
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
      static create(FF, cF, IF) {
        const KF = new Map;
        for (const sF of cF) {
          const cF = Vc(sF.shape[FF]);
          if (!cF.length) throw new Error(`A discriminator value for key \`${FF}\` could not be extracted from all schema options`);
          for (const IF of cF) {
            if (KF.has(IF)) throw new Error(`Discriminator property ${String(FF)} has duplicate value ${String(IF)}`);
            KF.set(IF, sF)
          }
        }
        return new tc({
          typeName: Nc.ZodDiscriminatedUnion,
          discriminator: FF,
          options: cF,
          optionsMap: KF,
          ...yF(IF)
        })
      }
    }

    function Rc(FF, cF) {
      const IF = QF(FF),
        KF = QF(cF);
      if (FF === cF) return {
        valid: !0,
        data: FF
      };
      if (IF === kF.object && KF === kF.object) {
        const IF = bF.objectKeys(cF),
          KF = bF.objectKeys(FF).filter((FF => -1 !== IF.indexOf(FF))),
          sF = {
            ...FF,
            ...cF
          };
        for (const AF of KF) {
          const IF = Rc(FF[AF], cF[AF]);
          if (!IF.valid) return {
            valid: !1
          };
          sF[AF] = IF.data
        }
        return {
          valid: !0,
          data: sF
        }
      }
      if (IF === kF.array && KF === kF.array) {
        if (FF.length !== cF.length) return {
          valid: !1
        };
        const IF = [];
        for (let KF = 0; KF < FF.length; KF++) {
          const sF = Rc(FF[KF], cF[KF]);
          if (!sF.valid) return {
            valid: !1
          };
          IF.push(sF.data)
        }
        return {
          valid: !0,
          data: IF
        }
      }
      return IF === kF.date && KF === kF.date && +FF === +cF ? {
        valid: !0,
        data: FF
      } : {
        valid: !1
      }
    }
    class pc extends lF {
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF), KF = (FF, KF) => {
          if (eF(FF) || eF(KF)) return pF;
          const sF = Rc(FF.value, KF.value);
          return sF.valid ? ((DF(FF) || DF(KF)) && cF.Az(), {
            status: cF.value,
            value: sF.data
          }) : (tF(IF, {
            code: YF.invalid_intersection_types
          }), pF)
        };
        return IF.common.async ? Promise.all([this._def.left._parseAsync({
          data: IF.data,
          path: IF.path,
          parent: IF
        }), this._def.right._parseAsync({
          data: IF.data,
          path: IF.path,
          parent: IF
        })]).then((FF => {
          let [cF, IF] = FF;
          return KF(cF, IF)
        })) : KF(this._def.left._parseSync({
          data: IF.data,
          path: IF.path,
          parent: IF
        }), this._def.right._parseSync({
          data: IF.data,
          path: IF.path,
          parent: IF
        }))
      }
    }
    pc.create = (FF, cF, IF) => new pc({
      left: FF,
      right: cF,
      typeName: Nc.ZodIntersection,
      ...yF(IF)
    });
    class fc extends lF {
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF);
        if (IF.parsedType !== kF.array) return tF(IF, {
          code: YF.invalid_type,
          expected: kF.array,
          received: IF.parsedType
        }), pF;
        if (IF.data.length < this._def.items.length) return tF(IF, {
          code: YF.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), pF;
        !this._def.rest && IF.data.length > this._def.items.length && (tF(IF, {
          code: YF.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), cF.Az());
        const KF = [...IF.data].map(((FF, cF) => {
          const KF = this._def.items[cF] || this._def.rest;
          return KF ? KF._parse(new dF(IF, FF, IF.path, cF)) : null
        })).filter((FF => !!FF));
        return IF.common.async ? Promise.all(KF).then((FF => RF.mergeArray(cF, FF))) : RF.mergeArray(cF, KF)
      }
      get items() {
        return this._def.items
      }
      rest(FF) {
        return new fc({
          ...this._def,
          rest: FF
        })
      }
    }
    fc.create = (FF, cF) => {
      if (!Array.isArray(FF)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new fc({
        items: FF,
        typeName: Nc.ZodTuple,
        rest: null,
        ...yF(cF)
      })
    };
    class Mc extends lF {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF);
        if (IF.parsedType !== kF.object) return tF(IF, {
          code: YF.invalid_type,
          expected: kF.object,
          received: IF.parsedType
        }), pF;
        const KF = [],
          sF = this._def.keyType,
          AF = this._def.valueType;
        for (const uF in IF.data) KF.push({
          key: sF._parse(new dF(IF, uF, IF.path, uF)),
          value: AF._parse(new dF(IF, IF.data[uF], IF.path, uF)),
          alwaysSet: uF in IF.data
        });
        return IF.common.async ? RF.mergeObjectAsync(cF, KF) : RF.mergeObjectSync(cF, KF)
      }
      get element() {
        return this._def.valueType
      }
      static create(FF, cF, IF) {
        return new Mc(cF instanceof lF ? {
          keyType: FF,
          valueType: cF,
          typeName: Nc.ZodRecord,
          ...yF(IF)
        } : {
          keyType: Ic.create(),
          valueType: FF,
          typeName: Nc.ZodRecord,
          ...yF(cF)
        })
      }
    }
    class ec extends lF {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF);
        if (IF.parsedType !== kF.map) return tF(IF, {
          code: YF.invalid_type,
          expected: kF.map,
          received: IF.parsedType
        }), pF;
        const KF = this._def.keyType,
          sF = this._def.valueType,
          AF = [...IF.data.entries()].map(((FF, cF) => {
            let [AF, uF] = FF;
            return {
              key: KF._parse(new dF(IF, AF, IF.path, [cF, "key"])),
              value: sF._parse(new dF(IF, uF, IF.path, [cF, "value"]))
            }
          }));
        if (IF.common.async) {
          const FF = new Map;
          return Promise.resolve().then((async () => {
            for (const IF of AF) {
              const KF = await IF.key,
                sF = await IF.value;
              if ("aborted" === KF.status || "aborted" === sF.status) return pF;
              "Az" !== KF.status && "Az" !== sF.status || cF.Az(), FF.set(KF.value, sF.value)
            }
            return {
              status: cF.value,
              value: FF
            }
          }))
        } {
          const FF = new Map;
          for (const IF of AF) {
            const KF = IF.key,
              sF = IF.value;
            if ("aborted" === KF.status || "aborted" === sF.status) return pF;
            "Az" !== KF.status && "Az" !== sF.status || cF.Az(), FF.set(KF.value, sF.value)
          }
          return {
            status: cF.value,
            value: FF
          }
        }
      }
    }
    ec.create = (FF, cF, IF) => new ec({
      valueType: cF,
      keyType: FF,
      typeName: Nc.ZodMap,
      ...yF(IF)
    });
    class Dc extends lF {
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF);
        if (IF.parsedType !== kF.set) return tF(IF, {
          code: YF.invalid_type,
          expected: kF.set,
          received: IF.parsedType
        }), pF;
        const KF = this._def;
        null !== KF.minSize && IF.data.size < KF.minSize.value && (tF(IF, {
          code: YF.too_small,
          minimum: KF.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: KF.minSize.message
        }), cF.Az()), null !== KF.maxSize && IF.data.size > KF.maxSize.value && (tF(IF, {
          code: YF.too_big,
          maximum: KF.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: KF.maxSize.message
        }), cF.Az());
        const sF = this._def.valueType;

        function AF(FF) {
          const IF = new Set;
          for (const KF of FF) {
            if ("aborted" === KF.status) return pF;
            "Az" === KF.status && cF.Az(), IF.add(KF.value)
          }
          return {
            status: cF.value,
            value: IF
          }
        }
        const uF = [...IF.data.values()].map(((FF, cF) => sF._parse(new dF(IF, FF, IF.path, cF))));
        return IF.common.async ? Promise.all(uF).then((FF => AF(FF))) : AF(uF)
      }
      min(FF, cF) {
        return new Dc({
          ...this._def,
          minSize: {
            value: FF,
            message: qF.toString(cF)
          }
        })
      }
      max(FF, cF) {
        return new Dc({
          ...this._def,
          maxSize: {
            value: FF,
            message: qF.toString(cF)
          }
        })
      }
      size(FF, cF) {
        return this.min(FF, cF).max(FF, cF)
      }
      nonempty(FF) {
        return this.min(1, FF)
      }
    }
    Dc.create = (FF, cF) => new Dc({
      valueType: FF,
      minSize: null,
      maxSize: null,
      typeName: Nc.ZodSet,
      ...yF(cF)
    });
    class Lc extends lF {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF);
        if (cF.parsedType !== kF.function) return tF(cF, {
          code: YF.invalid_type,
          expected: kF.function,
          received: cF.parsedType
        }), pF;

        function IF(FF, IF) {
          return VF({
            data: FF,
            path: cF.path,
            errorMaps: [cF.common.contextualErrorMap, cF.schemaErrorMap, SF(), BF].filter((FF => !!FF)),
            issueData: {
              code: YF.invalid_arguments,
              argumentsError: IF
            }
          })
        }

        function KF(FF, IF) {
          return VF({
            data: FF,
            path: cF.path,
            errorMaps: [cF.common.contextualErrorMap, cF.schemaErrorMap, SF(), BF].filter((FF => !!FF)),
            issueData: {
              code: YF.invalid_return_type,
              returnTypeError: IF
            }
          })
        }
        const sF = {
            errorMap: cF.common.contextualErrorMap
          },
          AF = cF.data;
        if (this._def.returns instanceof Tc) {
          const FF = this;
          return MF((async function() {
            for (var cF = arguments.length, uF = new Array(cF), iF = 0; iF < cF; iF++) uF[iF] = arguments[iF];
            const bF = new zF([]),
              oF = await FF._def.args.parseAsync(uF, sF).catch((FF => {
                throw bF.addIssue(IF(uF, FF)), bF
              })),
              rF = await Reflect.apply(AF, this, oF);
            return await FF._def.returns._def.type.parseAsync(rF, sF).catch((FF => {
              throw bF.addIssue(KF(rF, FF)), bF
            }))
          }))
        } {
          const FF = this;
          return MF((function() {
            for (var cF = arguments.length, uF = new Array(cF), iF = 0; iF < cF; iF++) uF[iF] = arguments[iF];
            const bF = FF._def.args.safeParse(uF, sF);
            if (!bF.success) throw new zF([IF(uF, bF.error)]);
            const oF = Reflect.apply(AF, this, bF.data),
              rF = FF._def.returns.safeParse(oF, sF);
            if (!rF.success) throw new zF([KF(oF, rF.error)]);
            return rF.data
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
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return new Lc({
          ...this._def,
          args: fc.create(cF).rest(kc.create())
        })
      }
      returns(FF) {
        return new Lc({
          ...this._def,
          returns: FF
        })
      }
      implement(FF) {
        return this.parse(FF)
      }
      strictImplement(FF) {
        return this.parse(FF)
      }
      static create(FF, cF, IF) {
        return new Lc({
          args: FF || fc.create([]).rest(kc.create()),
          returns: cF || kc.create(),
          typeName: Nc.ZodFunction,
          ...yF(IF)
        })
      }
    }
    class Cc extends lF {
      get schema() {
        return this._def.getter()
      }
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF);
        return this._def.getter()._parse({
          data: cF.data,
          path: cF.path,
          parent: cF
        })
      }
    }
    Cc.create = (FF, cF) => new Cc({
      getter: FF,
      typeName: Nc.ZodLazy,
      ...yF(cF)
    });
    class xc extends lF {
      _parse(FF) {
        if (FF.data !== this._def.value) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            received: cF.data,
            code: YF.invalid_literal,
            expected: this._def.value
          }), pF
        }
        return {
          status: "valid",
          value: FF.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function ac(FF, cF) {
      return new qc({
        values: FF,
        typeName: Nc.ZodEnum,
        ...yF(cF)
      })
    }
    xc.create = (FF, cF) => new xc({
      value: FF,
      typeName: Nc.ZodLiteral,
      ...yF(cF)
    });
    class qc extends lF {
      constructor() {
        super(...arguments), PF.set(this, void 0)
      }
      _parse(FF) {
        if ("string" !== typeof FF.data) {
          const cF = this._getOrReturnCtx(FF),
            IF = this._def.values;
          return tF(cF, {
            expected: bF.joinValues(IF),
            received: cF.parsedType,
            code: YF.invalid_type
          }), pF
        }
        if (xF(this, PF) || aF(this, PF, new Set(this._def.values)), !xF(this, PF).has(FF.data)) {
          const cF = this._getOrReturnCtx(FF),
            IF = this._def.values;
          return tF(cF, {
            received: cF.data,
            code: YF.invalid_enum_value,
            options: IF
          }), pF
        }
        return MF(FF.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const FF = {};
        for (const cF of this._def.values) FF[cF] = cF;
        return FF
      }
      get Values() {
        const FF = {};
        for (const cF of this._def.values) FF[cF] = cF;
        return FF
      }
      get Enum() {
        const FF = {};
        for (const cF of this._def.values) FF[cF] = cF;
        return FF
      }
      extract(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return qc.create(FF, {
          ...this._def,
          ...cF
        })
      }
      exclude(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return qc.create(this.options.filter((cF => !FF.includes(cF))), {
          ...this._def,
          ...cF
        })
      }
    }
    PF = new WeakMap, qc.create = ac;
    class Pc extends lF {
      constructor() {
        super(...arguments), TF.set(this, void 0)
      }
      _parse(FF) {
        const cF = bF.getValidEnumValues(this._def.values),
          IF = this._getOrReturnCtx(FF);
        if (IF.parsedType !== kF.string && IF.parsedType !== kF.number) {
          const FF = bF.objectValues(cF);
          return tF(IF, {
            expected: bF.joinValues(FF),
            received: IF.parsedType,
            code: YF.invalid_type
          }), pF
        }
        if (xF(this, TF) || aF(this, TF, new Set(bF.getValidEnumValues(this._def.values))), !xF(this, TF).has(FF.data)) {
          const FF = bF.objectValues(cF);
          return tF(IF, {
            received: IF.data,
            code: YF.invalid_enum_value,
            options: FF
          }), pF
        }
        return MF(FF.data)
      }
      get enum() {
        return this._def.values
      }
    }
    TF = new WeakMap, Pc.create = (FF, cF) => new Pc({
      values: FF,
      typeName: Nc.ZodNativeEnum,
      ...yF(cF)
    });
    class Tc extends lF {
      unwrap() {
        return this._def.type
      }
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF);
        if (cF.parsedType !== kF.promise && !1 === cF.common.async) return tF(cF, {
          code: YF.invalid_type,
          expected: kF.promise,
          received: cF.parsedType
        }), pF;
        const IF = cF.parsedType === kF.promise ? cF.data : Promise.resolve(cF.data);
        return MF(IF.then((FF => this._def.type.parseAsync(FF, {
          path: cF.path,
          errorMap: cF.common.contextualErrorMap
        }))))
      }
    }
    Tc.create = (FF, cF) => new Tc({
      type: FF,
      typeName: Nc.ZodPromise,
      ...yF(cF)
    });
    class dc extends lF {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Nc.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF), KF = this._def.effect || null, sF = {
          addIssue: FF => {
            tF(IF, FF), FF.fatal ? cF.abort() : cF.Az()
          },
          get path() {
            return IF.path
          }
        };
        if (sF.addIssue = sF.addIssue.bind(sF), "preprocess" === KF.type) {
          const FF = KF.transform(IF.data, sF);
          if (IF.common.async) return Promise.resolve(FF).then((async FF => {
            if ("aborted" === cF.value) return pF;
            const KF = await this._def.schema._parseAsync({
              data: FF,
              path: IF.path,
              parent: IF
            });
            return "aborted" === KF.status ? pF : "Az" === KF.status || "Az" === cF.value ? fF(KF.value) : KF
          }));
          {
            if ("aborted" === cF.value) return pF;
            const KF = this._def.schema._parseSync({
              data: FF,
              path: IF.path,
              parent: IF
            });
            return "aborted" === KF.status ? pF : "Az" === KF.status || "Az" === cF.value ? fF(KF.value) : KF
          }
        }
        if ("refinement" === KF.type) {
          const FF = FF => {
            const cF = KF.refinement(FF, sF);
            if (IF.common.async) return Promise.resolve(cF);
            if (cF instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return FF
          };
          if (!1 === IF.common.async) {
            const KF = this._def.schema._parseSync({
              data: IF.data,
              path: IF.path,
              parent: IF
            });
            return "aborted" === KF.status ? pF : ("Az" === KF.status && cF.Az(), FF(KF.value), {
              status: cF.value,
              value: KF.value
            })
          }
          return this._def.schema._parseAsync({
            data: IF.data,
            path: IF.path,
            parent: IF
          }).then((IF => "aborted" === IF.status ? pF : ("Az" === IF.status && cF.Az(), FF(IF.value).then((() => ({
            status: cF.value,
            value: IF.value
          }))))))
        }
        if ("transform" === KF.type) {
          if (!1 === IF.common.async) {
            const FF = this._def.schema._parseSync({
              data: IF.data,
              path: IF.path,
              parent: IF
            });
            if (!LF(FF)) return FF;
            const AF = KF.transform(FF.value, sF);
            if (AF instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: cF.value,
              value: AF
            }
          }
          return this._def.schema._parseAsync({
            data: IF.data,
            path: IF.path,
            parent: IF
          }).then((FF => LF(FF) ? Promise.resolve(KF.transform(FF.value, sF)).then((FF => ({
            status: cF.value,
            value: FF
          }))) : FF))
        }
        bF.assertNever(KF)
      }
    }
    dc.create = (FF, cF, IF) => new dc({
      schema: FF,
      typeName: Nc.ZodEffects,
      effect: cF,
      ...yF(IF)
    }), dc.createWithPreprocess = (FF, cF, IF) => new dc({
      schema: cF,
      effect: {
        type: "preprocess",
        transform: FF
      },
      typeName: Nc.ZodEffects,
      ...yF(IF)
    });
    class Xc extends lF {
      _parse(FF) {
        return this._getType(FF) === kF.undefined ? MF(void 0) : this._def.innerType._parse(FF)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Xc.create = (FF, cF) => new Xc({
      innerType: FF,
      typeName: Nc.ZodOptional,
      ...yF(cF)
    });
    class yc extends lF {
      _parse(FF) {
        return this._getType(FF) === kF.null ? MF(null) : this._def.innerType._parse(FF)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    yc.create = (FF, cF) => new yc({
      innerType: FF,
      typeName: Nc.ZodNullable,
      ...yF(cF)
    });
    class lc extends lF {
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF);
        let IF = cF.data;
        return cF.parsedType === kF.undefined && (IF = this._def.defaultValue()), this._def.innerType._parse({
          data: IF,
          path: cF.path,
          parent: cF
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    lc.create = (FF, cF) => new lc({
      innerType: FF,
      typeName: Nc.ZodDefault,
      defaultValue: "function" === typeof cF.default ? cF.default : () => cF.default,
      ...yF(cF)
    });
    class Hc extends lF {
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF), IF = {
          ...cF,
          common: {
            ...cF.common,
            issues: []
          }
        }, KF = this._def.innerType._parse({
          data: IF.data,
          path: IF.path,
          parent: {
            ...IF
          }
        });
        return CF(KF) ? KF.then((FF => ({
          status: "valid",
          value: "valid" === FF.status ? FF.value : this._def.catchValue({
            get error() {
              return new zF(IF.common.issues)
            },
            input: IF.data
          })
        }))) : {
          status: "valid",
          value: "valid" === KF.status ? KF.value : this._def.catchValue({
            get error() {
              return new zF(IF.common.issues)
            },
            input: IF.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Hc.create = (FF, cF) => new Hc({
      innerType: FF,
      typeName: Nc.ZodCatch,
      catchValue: "function" === typeof cF.catch ? cF.catch : () => cF.catch,
      ...yF(cF)
    });
    class Oc extends lF {
      _parse(FF) {
        if (this._getType(FF) !== kF.nan) {
          const cF = this._getOrReturnCtx(FF);
          return tF(cF, {
            code: YF.invalid_type,
            expected: kF.nan,
            received: cF.parsedType
          }), pF
        }
        return {
          status: "valid",
          value: FF.data
        }
      }
    }
    Oc.create = FF => new Oc({
      typeName: Nc.ZodNaN,
      ...yF(FF)
    });
    const Uc = Symbol("zod_brand");
    class hc extends lF {
      _parse(FF) {
        const {
          ctx: cF
        } = this._processInputParams(FF), IF = cF.data;
        return this._def.type._parse({
          data: IF,
          path: cF.path,
          parent: cF
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class mc extends lF {
      _parse(FF) {
        const {
          status: cF,
          ctx: IF
        } = this._processInputParams(FF);
        if (IF.common.async) {
          return (async () => {
            const FF = await this._def.in._parseAsync({
              data: IF.data,
              path: IF.path,
              parent: IF
            });
            return "aborted" === FF.status ? pF : "Az" === FF.status ? (cF.Az(), fF(FF.value)) : this._def.out._parseAsync({
              data: FF.value,
              path: IF.path,
              parent: IF
            })
          })()
        } {
          const FF = this._def.in._parseSync({
            data: IF.data,
            path: IF.path,
            parent: IF
          });
          return "aborted" === FF.status ? pF : "Az" === FF.status ? (cF.Az(), {
            status: "Az",
            value: FF.value
          }) : this._def.out._parseSync({
            data: FF.value,
            path: IF.path,
            parent: IF
          })
        }
      }
      static create(FF, cF) {
        return new mc({
          in: FF,
          out: cF,
          typeName: Nc.ZodPipeline
        })
      }
    }
    class nc extends lF {
      _parse(FF) {
        const cF = this._def.innerType._parse(FF),
          IF = FF => (LF(FF) && (FF.value = Object.freeze(FF.value)), FF);
        return CF(cF) ? cF.then((FF => IF(FF))) : IF(cF)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Zc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        IF = arguments.length > 2 ? arguments[2] : void 0;
      return FF ? Gc.create().superRefine(((KF, sF) => {
        var AF, uF;
        if (!FF(KF)) {
          const FF = "function" === typeof cF ? cF(KF) : "string" === typeof cF ? {
              message: cF
            } : cF,
            iF = null === (uF = null !== (AF = FF.fatal) && void 0 !== AF ? AF : IF) || void 0 === uF || uF,
            bF = "string" === typeof FF ? {
              message: FF
            } : FF;
          sF.addIssue({
            code: "custom",
            ...bF,
            fatal: iF
          })
        }
      })) : Gc.create()
    }
    nc.create = (FF, cF) => new nc({
      innerType: FF,
      typeName: Nc.ZodReadonly,
      ...yF(cF)
    });
    const jc = {
      object: Jc.lazycreate
    };
    var Nc;
    ! function(FF) {
      FF.ZodString = "ZodString", FF.ZodNumber = "ZodNumber", FF.ZodNaN = "ZodNaN", FF.ZodBigInt = "ZodBigInt", FF.ZodBoolean = "ZodBoolean", FF.ZodDate = "ZodDate", FF.ZodSymbol = "ZodSymbol", FF.ZodUndefined = "ZodUndefined", FF.ZodNull = "ZodNull", FF.ZodAny = "ZodAny", FF.ZodUnknown = "ZodUnknown", FF.ZodNever = "ZodNever", FF.ZodVoid = "ZodVoid", FF.ZodArray = "ZodArray", FF.ZodObject = "ZodObject", FF.ZodUnion = "ZodUnion", FF.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", FF.ZodIntersection = "ZodIntersection", FF.ZodTuple = "ZodTuple", FF.ZodRecord = "ZodRecord", FF.ZodMap = "ZodMap", FF.ZodSet = "ZodSet", FF.ZodFunction = "ZodFunction", FF.ZodLazy = "ZodLazy", FF.ZodLiteral = "ZodLiteral", FF.ZodEnum = "ZodEnum", FF.ZodEffects = "ZodEffects", FF.ZodNativeEnum = "ZodNativeEnum", FF.ZodOptional = "ZodOptional", FF.ZodNullable = "ZodNullable", FF.ZodDefault = "ZodDefault", FF.ZodCatch = "ZodCatch", FF.ZodPromise = "ZodPromise", FF.ZodBranded = "ZodBranded", FF.ZodPipeline = "ZodPipeline", FF.ZodReadonly = "ZodReadonly"
    }(Nc || (Nc = {}));
    const wc = Ic.create,
      Ec = sc.create,
      gc = Oc.create,
      Wc = Ac.create,
      vc = uc.create,
      FI = ic.create,
      cI = bc.create,
      II = oc.create,
      KI = rc.create,
      sI = Gc.create,
      AI = kc.create,
      uI = Qc.create,
      iI = Yc.create,
      bI = zc.create,
      oI = Jc.create,
      rI = Jc.strictCreate,
      GI = Sc.create,
      kI = tc.create,
      QI = pc.create,
      YI = fc.create,
      zI = Mc.create,
      BI = ec.create,
      JI = Dc.create,
      SI = Lc.create,
      VI = Cc.create,
      tI = xc.create,
      RI = qc.create,
      pI = Pc.create,
      fI = Tc.create,
      MI = dc.create,
      eI = Xc.create,
      DI = yc.create,
      LI = dc.createWithPreprocess,
      CI = mc.create,
      xI = {
        string: FF => Ic.create({
          ...FF,
          coerce: !0
        }),
        number: FF => sc.create({
          ...FF,
          coerce: !0
        }),
        boolean: FF => uc.create({
          ...FF,
          coerce: !0
        }),
        bigint: FF => Ac.create({
          ...FF,
          coerce: !0
        }),
        date: FF => ic.create({
          ...FF,
          coerce: !0
        })
      },
      aI = pF;
    var qI, PI = Object.freeze({
        __proto__: null,
        defaultErrorMap: BF,
        setErrorMap: function(FF) {
          JF = FF
        },
        getErrorMap: SF,
        makeIssue: VF,
        EMPTY_PATH: [],
        addIssueToContext: tF,
        ParseStatus: RF,
        INVALID: pF,
        DIRTY: fF,
        OK: MF,
        isAborted: eF,
        isDirty: DF,
        isValid: LF,
        isAsync: CF,
        get util() {
          return bF
        },
        get objectUtil() {
          return oF
        },
        ZodParsedType: kF,
        getParsedType: QF,
        ZodType: lF,
        datetimeRegex: Fc,
        ZodString: Ic,
        ZodNumber: sc,
        ZodBigInt: Ac,
        ZodBoolean: uc,
        ZodDate: ic,
        ZodSymbol: bc,
        ZodUndefined: oc,
        ZodNull: rc,
        ZodAny: Gc,
        ZodUnknown: kc,
        ZodNever: Qc,
        ZodVoid: Yc,
        ZodArray: zc,
        ZodObject: Jc,
        ZodUnion: Sc,
        ZodDiscriminatedUnion: tc,
        ZodIntersection: pc,
        ZodTuple: fc,
        ZodRecord: Mc,
        ZodMap: ec,
        ZodSet: Dc,
        ZodFunction: Lc,
        ZodLazy: Cc,
        ZodLiteral: xc,
        ZodEnum: qc,
        ZodNativeEnum: Pc,
        ZodPromise: Tc,
        ZodEffects: dc,
        ZodTransformer: dc,
        ZodOptional: Xc,
        ZodNullable: yc,
        ZodDefault: lc,
        ZodCatch: Hc,
        ZodNaN: Oc,
        BRAND: Uc,
        ZodBranded: hc,
        ZodPipeline: mc,
        ZodReadonly: nc,
        custom: Zc,
        Schema: lF,
        ZodSchema: lF,
        late: jc,
        get ZodFirstPartyTypeKind() {
          return Nc
        },
        coerce: xI,
        any: sI,
        array: bI,
        bigint: Wc,
        boolean: vc,
        date: FI,
        discriminatedUnion: kI,
        effect: MI,
        enum: RI,
        function: SI,
        instanceof: function(FF) {
          return Zc((cF => cF instanceof FF), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${FF.name}`
          })
        },
        intersection: QI,
        lazy: VI,
        literal: tI,
        map: BI,
        nan: gc,
        nativeEnum: pI,
        never: uI,
        null: KI,
        nullable: DI,
        number: Ec,
        object: oI,
        oboolean: () => vc().optional(),
        onumber: () => Ec().optional(),
        optional: eI,
        ostring: () => wc().optional(),
        pipeline: CI,
        preprocess: LI,
        promise: fI,
        record: zI,
        set: JI,
        strictObject: rI,
        string: wc,
        symbol: cI,
        transformer: MI,
        tuple: YI,
        undefined: II,
        union: GI,
        unknown: AI,
        void: iI,
        NEVER: aI,
        ZodIssueCode: YF,
        quotelessJson: FF => JSON.stringify(FF, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: zF
      }),
      TI = {
        exports: {}
      };
    var dI = (qI || (qI = 1, function(FF) {
        var cF = function(FF) {
          var IF = 1e7,
            KF = 9007199254740992,
            sF = kF(KF),
            AF = "0123456789abcdefghijklmnopqrstuvwxyz",
            uF = "function" === typeof BigInt;

          function iF(FF, cF, IF, KF) {
            return "undefined" === typeof FF ? iF[0] : "undefined" === typeof cF || 10 === +cF && !IF ? gF(FF) : ZF(FF, cF, IF, KF)
          }

          function bF(FF, cF) {
            this.value = FF, this.sign = cF, this.isSmall = !1
          }

          function oF(FF) {
            this.value = FF, this.sign = FF < 0, this.isSmall = !0
          }

          function rF(FF) {
            this.value = FF
          }

          function GF(FF) {
            return -KF < FF && FF < KF
          }

          function kF(FF) {
            return FF < 1e7 ? [FF] : FF < 1e14 ? [FF % 1e7, Math.floor(FF / 1e7)] : [FF % 1e7, Math.floor(FF / 1e7) % 1e7, Math.floor(FF / 1e14)]
          }

          function QF(FF) {
            YF(FF);
            var cF = FF.length;
            if (cF < 4 && aF(FF, sF) < 0) switch (cF) {
              case 0:
                return 0;
              case 1:
                return FF[0];
              case 2:
                return FF[0] + FF[1] * IF;
              default:
                return FF[0] + (FF[1] + FF[2] * IF) * IF
            }
            return FF
          }

          function YF(FF) {
            for (var cF = FF.length; 0 === FF[--cF];);
            FF.length = cF + 1
          }

          function zF(FF) {
            for (var cF = new Array(FF), IF = -1; ++IF < FF;) cF[IF] = 0;
            return cF
          }

          function BF(FF) {
            return FF > 0 ? Math.floor(FF) : Math.ceil(FF)
          }

          function JF(FF, cF) {
            var KF, sF, AF = FF.length,
              uF = cF.length,
              iF = new Array(AF),
              bF = 0,
              oF = IF;
            for (sF = 0; sF < uF; sF++) bF = (KF = FF[sF] + cF[sF] + bF) >= oF ? 1 : 0, iF[sF] = KF - bF * oF;
            for (; sF < AF;) bF = (KF = FF[sF] + bF) === oF ? 1 : 0, iF[sF++] = KF - bF * oF;
            return bF > 0 && iF.push(bF), iF
          }

          function SF(FF, cF) {
            return FF.length >= cF.length ? JF(FF, cF) : JF(cF, FF)
          }

          function VF(FF, cF) {
            var KF, sF, AF = FF.length,
              uF = new Array(AF),
              iF = IF;
            for (sF = 0; sF < AF; sF++) KF = FF[sF] - iF + cF, cF = Math.floor(KF / iF), uF[sF] = KF - cF * iF, cF += 1;
            for (; cF > 0;) uF[sF++] = cF % iF, cF = Math.floor(cF / iF);
            return uF
          }

          function tF(FF, cF) {
            var KF, sF, AF = FF.length,
              uF = cF.length,
              iF = new Array(AF),
              bF = 0,
              oF = IF;
            for (KF = 0; KF < uF; KF++)(sF = FF[KF] - bF - cF[KF]) < 0 ? (sF += oF, bF = 1) : bF = 0, iF[KF] = sF;
            for (KF = uF; KF < AF; KF++) {
              if (!((sF = FF[KF] - bF) < 0)) {
                iF[KF++] = sF;
                break
              }
              sF += oF, iF[KF] = sF
            }
            for (; KF < AF; KF++) iF[KF] = FF[KF];
            return YF(iF), iF
          }

          function RF(FF, cF, KF) {
            var sF, AF, uF = FF.length,
              iF = new Array(uF),
              rF = -cF,
              GF = IF;
            for (sF = 0; sF < uF; sF++) AF = FF[sF] + rF, rF = Math.floor(AF / GF), AF %= GF, iF[sF] = AF < 0 ? AF + GF : AF;
            return "number" === typeof(iF = QF(iF)) ? (KF && (iF = -iF), new oF(iF)) : new bF(iF, KF)
          }

          function pF(FF, cF) {
            var KF, sF, AF, uF, iF = FF.length,
              bF = cF.length,
              oF = zF(iF + bF),
              rF = IF;
            for (AF = 0; AF < iF; ++AF) {
              uF = FF[AF];
              for (var GF = 0; GF < bF; ++GF) KF = uF * cF[GF] + oF[AF + GF], sF = Math.floor(KF / rF), oF[AF + GF] = KF - sF * rF, oF[AF + GF + 1] += sF
            }
            return YF(oF), oF
          }

          function fF(FF, cF) {
            var KF, sF, AF = FF.length,
              uF = new Array(AF),
              iF = IF,
              bF = 0;
            for (sF = 0; sF < AF; sF++) KF = FF[sF] * cF + bF, bF = Math.floor(KF / iF), uF[sF] = KF - bF * iF;
            for (; bF > 0;) uF[sF++] = bF % iF, bF = Math.floor(bF / iF);
            return uF
          }

          function MF(FF, cF) {
            for (var IF = []; cF-- > 0;) IF.push(0);
            return IF.concat(FF)
          }

          function eF(FF, cF) {
            var IF = Math.max(FF.length, cF.length);
            if (IF <= 30) return pF(FF, cF);
            IF = Math.ceil(IF / 2);
            var KF = FF.slice(IF),
              sF = FF.slice(0, IF),
              AF = cF.slice(IF),
              uF = cF.slice(0, IF),
              iF = eF(sF, uF),
              bF = eF(KF, AF),
              oF = eF(SF(sF, KF), SF(uF, AF)),
              rF = SF(SF(iF, MF(tF(tF(oF, iF), bF), IF)), MF(bF, 2 * IF));
            return YF(rF), rF
          }

          function DF(FF, cF, KF) {
            return new bF(FF < IF ? fF(cF, FF) : pF(cF, kF(FF)), KF)
          }

          function LF(FF) {
            var cF, KF, sF, AF, uF = FF.length,
              iF = zF(uF + uF),
              bF = IF;
            for (sF = 0; sF < uF; sF++) {
              KF = 0 - (AF = FF[sF]) * AF;
              for (var oF = sF; oF < uF; oF++) cF = AF * FF[oF] * 2 + iF[sF + oF] + KF, KF = Math.floor(cF / bF), iF[sF + oF] = cF - KF * bF;
              iF[sF + uF] = KF
            }
            return YF(iF), iF
          }

          function CF(FF, cF) {
            var KF, sF, AF, uF, iF = FF.length,
              bF = zF(iF),
              oF = IF;
            for (AF = 0, KF = iF - 1; KF >= 0; --KF) AF = (uF = AF * oF + FF[KF]) - (sF = BF(uF / cF)) * cF, bF[KF] = 0 | sF;
            return [bF, 0 | AF]
          }

          function xF(FF, cF) {
            var KF, sF = gF(cF);
            if (uF) return [new rF(FF.value / sF.value), new rF(FF.value % sF.value)];
            var AF, GF = FF.value,
              JF = sF.value;
            if (0 === JF) throw new Error("Cannot divide by zero");
            if (FF.isSmall) return sF.isSmall ? [new oF(BF(GF / JF)), new oF(GF % JF)] : [iF[0], FF];
            if (sF.isSmall) {
              if (1 === JF) return [FF, iF[0]];
              if (-1 == JF) return [FF.nY(), iF[0]];
              var SF = Math.abs(JF);
              if (SF < IF) {
                AF = QF((KF = CF(GF, SF))[0]);
                var VF = KF[1];
                return FF.sign && (VF = -VF), "number" === typeof AF ? (FF.sign !== sF.sign && (AF = -AF), [new oF(AF), new oF(VF)]) : [new bF(AF, FF.sign !== sF.sign), new oF(VF)]
              }
              JF = kF(SF)
            }
            var RF = aF(GF, JF);
            if (-1 === RF) return [iF[0], FF];
            if (0 === RF) return [iF[FF.sign === sF.sign ? 1 : -1], iF[0]];
            KF = GF.length + JF.length <= 200 ? function(FF, cF) {
              var KF, sF, AF, uF, iF, bF, oF, rF = FF.length,
                GF = cF.length,
                kF = IF,
                YF = zF(cF.length),
                BF = cF[GF - 1],
                JF = Math.ceil(kF / (2 * BF)),
                SF = fF(FF, JF),
                VF = fF(cF, JF);
              for (SF.length <= rF && SF.push(0), VF.push(0), BF = VF[GF - 1], sF = rF - GF; sF >= 0; sF--) {
                for (KF = kF - 1, SF[sF + GF] !== BF && (KF = Math.floor((SF[sF + GF] * kF + SF[sF + GF - 1]) / BF)), AF = 0, uF = 0, bF = VF.length, iF = 0; iF < bF; iF++) AF += KF * VF[iF], oF = Math.floor(AF / kF), uF += SF[sF + iF] - (AF - oF * kF), AF = oF, uF < 0 ? (SF[sF + iF] = uF + kF, uF = -1) : (SF[sF + iF] = uF, uF = 0);
                for (; 0 !== uF;) {
                  for (KF -= 1, AF = 0, iF = 0; iF < bF; iF++)(AF += SF[sF + iF] - kF + VF[iF]) < 0 ? (SF[sF + iF] = AF + kF, AF = 0) : (SF[sF + iF] = AF, AF = 1);
                  uF += AF
                }
                YF[sF] = KF
              }
              return SF = CF(SF, JF)[0], [QF(YF), QF(SF)]
            }(GF, JF) : function(FF, cF) {
              for (var KF, sF, AF, uF, iF, bF = FF.length, oF = cF.length, rF = [], GF = [], kF = IF; bF;)
                if (GF.unshift(FF[--bF]), YF(GF), aF(GF, cF) < 0) rF.push(0);
                else {
                  AF = GF[(sF = GF.length) - 1] * kF + GF[sF - 2], uF = cF[oF - 1] * kF + cF[oF - 2], sF > oF && (AF = (AF + 1) * kF), KF = Math.ceil(AF / uF);
                  do {
                    if (aF(iF = fF(cF, KF), GF) <= 0) break;
                    KF--
                  } while (KF);
                  rF.push(KF), GF = tF(GF, iF)
                } return rF.reverse(), [QF(rF), QF(GF)]
            }(GF, JF), AF = KF[0];
            var pF = FF.sign !== sF.sign,
              MF = KF[1],
              eF = FF.sign;
            return "number" === typeof AF ? (pF && (AF = -AF), AF = new oF(AF)) : AF = new bF(AF, pF), "number" === typeof MF ? (eF && (MF = -MF), MF = new oF(MF)) : MF = new bF(MF, eF), [AF, MF]
          }

          function aF(FF, cF) {
            if (FF.length !== cF.length) return FF.length > cF.length ? 1 : -1;
            for (var IF = FF.length - 1; IF >= 0; IF--)
              if (FF[IF] !== cF[IF]) return FF[IF] > cF[IF] ? 1 : -1;
            return 0
          }

          function qF(FF) {
            var cF = FF.abs();
            return !cF.isUnit() && (!!(cF.equals(2) || cF.equals(3) || cF.equals(5)) || !(cF.isEven() || cF.isDivisibleBy(3) || cF.isDivisibleBy(5)) && (!!cF.lesser(49) || void 0))
          }

          function PF(FF, IF) {
            for (var KF, sF, AF, uF = FF.prev(), iF = uF, bF = 0; iF.isEven();) iF = iF.divide(2), bF++;
            FF: for (sF = 0; sF < IF.length; sF++)
              if (!FF.lesser(IF[sF]) && !(AF = cF(IF[sF]).modPow(iF, FF)).isUnit() && !AF.equals(uF)) {
                for (KF = bF - 1; 0 != KF; KF--) {
                  if ((AF = AF.square().mod(FF)).isUnit()) return !1;
                  if (AF.equals(uF)) continue FF
                }
                return !1
              }
            return !0
          }
          bF.prototype = Object.create(iF.prototype), oF.prototype = Object.create(iF.prototype), rF.prototype = Object.create(iF.prototype), bF.prototype.add = function(FF) {
            var cF = gF(FF);
            if (this.sign !== cF.sign) return this.subtract(cF.nY());
            var IF = this.value,
              KF = cF.value;
            return cF.isSmall ? new bF(VF(IF, Math.abs(KF)), this.sign) : new bF(SF(IF, KF), this.sign)
          }, bF.prototype.plus = bF.prototype.add, oF.prototype.add = function(FF) {
            var cF = gF(FF),
              IF = this.value;
            if (IF < 0 !== cF.sign) return this.subtract(cF.nY());
            var KF = cF.value;
            if (cF.isSmall) {
              if (GF(IF + KF)) return new oF(IF + KF);
              KF = kF(Math.abs(KF))
            }
            return new bF(VF(KF, Math.abs(IF)), IF < 0)
          }, oF.prototype.plus = oF.prototype.add, rF.prototype.add = function(FF) {
            return new rF(this.value + gF(FF).value)
          }, rF.prototype.plus = rF.prototype.add, bF.prototype.subtract = function(FF) {
            var cF = gF(FF);
            if (this.sign !== cF.sign) return this.add(cF.nY());
            var IF = this.value,
              KF = cF.value;
            return cF.isSmall ? RF(IF, Math.abs(KF), this.sign) : function(FF, cF, IF) {
              var KF;
              return aF(FF, cF) >= 0 ? KF = tF(FF, cF) : (KF = tF(cF, FF), IF = !IF), "number" === typeof(KF = QF(KF)) ? (IF && (KF = -KF), new oF(KF)) : new bF(KF, IF)
            }(IF, KF, this.sign)
          }, bF.prototype.minus = bF.prototype.subtract, oF.prototype.subtract = function(FF) {
            var cF = gF(FF),
              IF = this.value;
            if (IF < 0 !== cF.sign) return this.add(cF.nY());
            var KF = cF.value;
            return cF.isSmall ? new oF(IF - KF) : RF(KF, Math.abs(IF), IF >= 0)
          }, oF.prototype.minus = oF.prototype.subtract, rF.prototype.subtract = function(FF) {
            return new rF(this.value - gF(FF).value)
          }, rF.prototype.minus = rF.prototype.subtract, bF.prototype.nY = function() {
            return new bF(this.value, !this.sign)
          }, oF.prototype.nY = function() {
            var FF = this.sign,
              cF = new oF(-this.value);
            return cF.sign = !FF, cF
          }, rF.prototype.nY = function() {
            return new rF(-this.value)
          }, bF.prototype.abs = function() {
            return new bF(this.value, !1)
          }, oF.prototype.abs = function() {
            return new oF(Math.abs(this.value))
          }, rF.prototype.abs = function() {
            return new rF(this.value >= 0 ? this.value : -this.value)
          }, bF.prototype.multiply = function(FF) {
            var cF, KF, sF, AF = gF(FF),
              uF = this.value,
              oF = AF.value,
              rF = this.sign !== AF.sign;
            if (AF.isSmall) {
              if (0 === oF) return iF[0];
              if (1 === oF) return this;
              if (-1 === oF) return this.nY();
              if ((cF = Math.abs(oF)) < IF) return new bF(fF(uF, cF), rF);
              oF = kF(cF)
            }
            return KF = uF.length, sF = oF.length, new bF(-.012 * KF - .012 * sF + 15e-6 * KF * sF > 0 ? eF(uF, oF) : pF(uF, oF), rF)
          }, bF.prototype.times = bF.prototype.multiply, oF.prototype._multiplyBySmall = function(FF) {
            return GF(FF.value * this.value) ? new oF(FF.value * this.value) : DF(Math.abs(FF.value), kF(Math.abs(this.value)), this.sign !== FF.sign)
          }, bF.prototype._multiplyBySmall = function(FF) {
            return 0 === FF.value ? iF[0] : 1 === FF.value ? this : -1 === FF.value ? this.nY() : DF(Math.abs(FF.value), this.value, this.sign !== FF.sign)
          }, oF.prototype.multiply = function(FF) {
            return gF(FF)._multiplyBySmall(this)
          }, oF.prototype.times = oF.prototype.multiply, rF.prototype.multiply = function(FF) {
            return new rF(this.value * gF(FF).value)
          }, rF.prototype.times = rF.prototype.multiply, bF.prototype.square = function() {
            return new bF(LF(this.value), !1)
          }, oF.prototype.square = function() {
            var FF = this.value * this.value;
            return GF(FF) ? new oF(FF) : new bF(LF(kF(Math.abs(this.value))), !1)
          }, rF.prototype.square = function(FF) {
            return new rF(this.value * this.value)
          }, bF.prototype.divmod = function(FF) {
            var cF = xF(this, FF);
            return {
              quotient: cF[0],
              remainder: cF[1]
            }
          }, rF.prototype.divmod = oF.prototype.divmod = bF.prototype.divmod, bF.prototype.divide = function(FF) {
            return xF(this, FF)[0]
          }, rF.prototype.over = rF.prototype.divide = function(FF) {
            return new rF(this.value / gF(FF).value)
          }, oF.prototype.over = oF.prototype.divide = bF.prototype.over = bF.prototype.divide, bF.prototype.mod = function(FF) {
            return xF(this, FF)[1]
          }, rF.prototype.mod = rF.prototype.remainder = function(FF) {
            return new rF(this.value % gF(FF).value)
          }, oF.prototype.remainder = oF.prototype.mod = bF.prototype.remainder = bF.prototype.mod, bF.prototype.pow = function(FF) {
            var cF, IF, KF, sF = gF(FF),
              AF = this.value,
              uF = sF.value;
            if (0 === uF) return iF[1];
            if (0 === AF) return iF[0];
            if (1 === AF) return iF[1];
            if (-1 === AF) return sF.isEven() ? iF[1] : iF[-1];
            if (sF.sign) return iF[0];
            if (!sF.isSmall) throw new Error("The exponent " + sF.toString() + " is too large.");
            if (this.isSmall && GF(cF = Math.pow(AF, uF))) return new oF(BF(cF));
            for (IF = this, KF = iF[1]; !0 & uF && (KF = KF.times(IF), --uF), 0 !== uF;) uF /= 2, IF = IF.square();
            return KF
          }, oF.prototype.pow = bF.prototype.pow, rF.prototype.pow = function(FF) {
            var cF = gF(FF),
              IF = this.value,
              KF = cF.value,
              sF = BigInt(0),
              AF = BigInt(1),
              uF = BigInt(2);
            if (KF === sF) return iF[1];
            if (IF === sF) return iF[0];
            if (IF === AF) return iF[1];
            if (IF === BigInt(-1)) return cF.isEven() ? iF[1] : iF[-1];
            if (cF.isNegative()) return new rF(sF);
            for (var bF = this, oF = iF[1];
              (KF & AF) === AF && (oF = oF.times(bF), --KF), KF !== sF;) KF /= uF, bF = bF.square();
            return oF
          }, bF.prototype.modPow = function(FF, cF) {
            if (FF = gF(FF), (cF = gF(cF)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var IF = iF[1],
              KF = this.mod(cF);
            for (FF.isNegative() && (FF = FF.multiply(iF[-1]), KF = KF.modInv(cF)); FF.isPositive();) {
              if (KF.isZero()) return iF[0];
              FF.isOdd() && (IF = IF.multiply(KF).mod(cF)), FF = FF.divide(2), KF = KF.square().mod(cF)
            }
            return IF
          }, rF.prototype.modPow = oF.prototype.modPow = bF.prototype.modPow, bF.prototype.compareAbs = function(FF) {
            var cF = gF(FF),
              IF = this.value,
              KF = cF.value;
            return cF.isSmall ? 1 : aF(IF, KF)
          }, oF.prototype.compareAbs = function(FF) {
            var cF = gF(FF),
              IF = Math.abs(this.value),
              KF = cF.value;
            return cF.isSmall ? IF === (KF = Math.abs(KF)) ? 0 : IF > KF ? 1 : -1 : -1
          }, rF.prototype.compareAbs = function(FF) {
            var cF = this.value,
              IF = gF(FF).value;
            return (cF = cF >= 0 ? cF : -cF) === (IF = IF >= 0 ? IF : -IF) ? 0 : cF > IF ? 1 : -1
          }, bF.prototype.compare = function(FF) {
            if (FF === 1 / 0) return -1;
            if (FF === -1 / 0) return 1;
            var cF = gF(FF),
              IF = this.value,
              KF = cF.value;
            return this.sign !== cF.sign ? cF.sign ? 1 : -1 : cF.isSmall ? this.sign ? -1 : 1 : aF(IF, KF) * (this.sign ? -1 : 1)
          }, bF.prototype.compareTo = bF.prototype.compare, oF.prototype.compare = function(FF) {
            if (FF === 1 / 0) return -1;
            if (FF === -1 / 0) return 1;
            var cF = gF(FF),
              IF = this.value,
              KF = cF.value;
            return cF.isSmall ? IF == KF ? 0 : IF > KF ? 1 : -1 : IF < 0 !== cF.sign ? IF < 0 ? -1 : 1 : IF < 0 ? 1 : -1
          }, oF.prototype.compareTo = oF.prototype.compare, rF.prototype.compare = function(FF) {
            if (FF === 1 / 0) return -1;
            if (FF === -1 / 0) return 1;
            var cF = this.value,
              IF = gF(FF).value;
            return cF === IF ? 0 : cF > IF ? 1 : -1
          }, rF.prototype.compareTo = rF.prototype.compare, bF.prototype.equals = function(FF) {
            return 0 === this.compare(FF)
          }, rF.prototype.eq = rF.prototype.equals = oF.prototype.eq = oF.prototype.equals = bF.prototype.eq = bF.prototype.equals, bF.prototype.notEquals = function(FF) {
            return 0 !== this.compare(FF)
          }, rF.prototype.neq = rF.prototype.notEquals = oF.prototype.neq = oF.prototype.notEquals = bF.prototype.neq = bF.prototype.notEquals, bF.prototype.greater = function(FF) {
            return this.compare(FF) > 0
          }, rF.prototype.gt = rF.prototype.greater = oF.prototype.gt = oF.prototype.greater = bF.prototype.gt = bF.prototype.greater, bF.prototype.lesser = function(FF) {
            return this.compare(FF) < 0
          }, rF.prototype.lt = rF.prototype.lesser = oF.prototype.lt = oF.prototype.lesser = bF.prototype.lt = bF.prototype.lesser, bF.prototype.greaterOrEquals = function(FF) {
            return this.compare(FF) >= 0
          }, rF.prototype.geq = rF.prototype.greaterOrEquals = oF.prototype.geq = oF.prototype.greaterOrEquals = bF.prototype.geq = bF.prototype.greaterOrEquals, bF.prototype.lesserOrEquals = function(FF) {
            return this.compare(FF) <= 0
          }, rF.prototype.leq = rF.prototype.lesserOrEquals = oF.prototype.leq = oF.prototype.lesserOrEquals = bF.prototype.leq = bF.prototype.lesserOrEquals, bF.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, oF.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, rF.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, bF.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, oF.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, rF.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, bF.prototype.isPositive = function() {
            return !this.sign
          }, oF.prototype.isPositive = function() {
            return this.value > 0
          }, rF.prototype.isPositive = oF.prototype.isPositive, bF.prototype.isNegative = function() {
            return this.sign
          }, oF.prototype.isNegative = function() {
            return this.value < 0
          }, rF.prototype.isNegative = oF.prototype.isNegative, bF.prototype.isUnit = function() {
            return !1
          }, oF.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, rF.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, bF.prototype.isZero = function() {
            return !1
          }, oF.prototype.isZero = function() {
            return 0 === this.value
          }, rF.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, bF.prototype.isDivisibleBy = function(FF) {
            var cF = gF(FF);
            return !cF.isZero() && (!!cF.isUnit() || (0 === cF.compareAbs(2) ? this.isEven() : this.mod(cF).isZero()))
          }, rF.prototype.isDivisibleBy = oF.prototype.isDivisibleBy = bF.prototype.isDivisibleBy, bF.prototype.isPrime = function(IF) {
            var KF = qF(this);
            if (KF !== FF) return KF;
            var sF = this.abs(),
              AF = sF.bitLength();
            if (AF <= 64) return PF(sF, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var uF = Math.log(2) * AF.toJSNumber(), iF = Math.ceil(!0 === IF ? 2 * Math.pow(uF, 2) : uF), bF = [], oF = 0; oF < iF; oF++) bF.push(cF(oF + 2));
            return PF(sF, bF)
          }, rF.prototype.isPrime = oF.prototype.isPrime = bF.prototype.isPrime, bF.prototype.isProbablePrime = function(IF, KF) {
            var sF = qF(this);
            if (sF !== FF) return sF;
            for (var AF = this.abs(), uF = IF === FF ? 5 : IF, iF = [], bF = 0; bF < uF; bF++) iF.push(cF.randBetween(2, AF.minus(2), KF));
            return PF(AF, iF)
          }, rF.prototype.isProbablePrime = oF.prototype.isProbablePrime = bF.prototype.isProbablePrime, bF.prototype.modInv = function(FF) {
            for (var IF, KF, sF, AF = cF.zero, uF = cF.one, iF = gF(FF), bF = this.abs(); !bF.isZero();) IF = iF.divide(bF), KF = AF, sF = iF, AF = uF, iF = bF, uF = KF.subtract(IF.multiply(uF)), bF = sF.subtract(IF.multiply(bF));
            if (!iF.isUnit()) throw new Error(this.toString() + " and " + FF.toString() + " are not co-prime");
            return -1 === AF.compare(0) && (AF = AF.add(FF)), this.isNegative() ? AF.nY() : AF
          }, rF.prototype.modInv = oF.prototype.modInv = bF.prototype.modInv, bF.prototype.next = function() {
            var FF = this.value;
            return this.sign ? RF(FF, 1, this.sign) : new bF(VF(FF, 1), this.sign)
          }, oF.prototype.next = function() {
            var FF = this.value;
            return FF + 1 < KF ? new oF(FF + 1) : new bF(sF, !1)
          }, rF.prototype.next = function() {
            return new rF(this.value + BigInt(1))
          }, bF.prototype.prev = function() {
            var FF = this.value;
            return this.sign ? new bF(VF(FF, 1), !0) : RF(FF, 1, this.sign)
          }, oF.prototype.prev = function() {
            var FF = this.value;
            return FF - 1 > -KF ? new oF(FF - 1) : new bF(sF, !0)
          }, rF.prototype.prev = function() {
            return new rF(this.value - BigInt(1))
          };
          for (var TF = [1]; 2 * TF[TF.length - 1] <= IF;) TF.push(2 * TF[TF.length - 1]);
          var dF = TF.length,
            XF = TF[dF - 1];

          function yF(FF) {
            return Math.abs(FF) <= IF
          }

          function lF(FF, IF, KF) {
            IF = gF(IF);
            for (var sF = FF.isNegative(), AF = IF.isNegative(), uF = sF ? FF.not() : FF, iF = AF ? IF.not() : IF, bF = 0, oF = 0, rF = null, GF = null, kF = []; !uF.isZero() || !iF.isZero();) bF = (rF = xF(uF, XF))[1].toJSNumber(), sF && (bF = XF - 1 - bF), oF = (GF = xF(iF, XF))[1].toJSNumber(), AF && (oF = XF - 1 - oF), uF = rF[0], iF = GF[0], kF.push(KF(bF, oF));
            for (var QF = 0 !== KF(sF ? 1 : 0, AF ? 1 : 0) ? cF(-1) : cF(0), YF = kF.length - 1; YF >= 0; YF -= 1) QF = QF.multiply(XF).add(cF(kF[YF]));
            return QF
          }
          bF.prototype.shiftLeft = function(FF) {
            var cF = gF(FF).toJSNumber();
            if (!yF(cF)) throw new Error(String(cF) + " is too large for shifting.");
            if (cF < 0) return this.shiftRight(-cF);
            var IF = this;
            if (IF.isZero()) return IF;
            for (; cF >= dF;) IF = IF.multiply(XF), cF -= dF - 1;
            return IF.multiply(TF[cF])
          }, rF.prototype.shiftLeft = oF.prototype.shiftLeft = bF.prototype.shiftLeft, bF.prototype.shiftRight = function(FF) {
            var cF, IF = gF(FF).toJSNumber();
            if (!yF(IF)) throw new Error(String(IF) + " is too large for shifting.");
            if (IF < 0) return this.shiftLeft(-IF);
            for (var KF = this; IF >= dF;) {
              if (KF.isZero() || KF.isNegative() && KF.isUnit()) return KF;
              KF = (cF = xF(KF, XF))[1].isNegative() ? cF[0].prev() : cF[0], IF -= dF - 1
            }
            return (cF = xF(KF, TF[IF]))[1].isNegative() ? cF[0].prev() : cF[0]
          }, rF.prototype.shiftRight = oF.prototype.shiftRight = bF.prototype.shiftRight, bF.prototype.not = function() {
            return this.nY().prev()
          }, rF.prototype.not = oF.prototype.not = bF.prototype.not, bF.prototype.and = function(FF) {
            return lF(this, FF, (function(FF, cF) {
              return FF & cF
            }))
          }, rF.prototype.and = oF.prototype.and = bF.prototype.and, bF.prototype.or = function(FF) {
            return lF(this, FF, (function(FF, cF) {
              return FF | cF
            }))
          }, rF.prototype.or = oF.prototype.or = bF.prototype.or, bF.prototype.xor = function(FF) {
            return lF(this, FF, (function(FF, cF) {
              return FF ^ cF
            }))
          }, rF.prototype.xor = oF.prototype.xor = bF.prototype.xor;
          var HF = 1 << 30;

          function OF(FF) {
            var cF = FF.value,
              KF = "number" === typeof cF ? cF | HF : "bigint" === typeof cF ? cF | BigInt(HF) : cF[0] + cF[1] * IF | 1073758208;
            return KF & -KF
          }

          function UF(FF, IF) {
            if (IF.compareTo(FF) <= 0) {
              var KF = UF(FF, IF.square(IF)),
                sF = KF.p,
                AF = KF.e,
                uF = sF.multiply(IF);
              return uF.compareTo(FF) <= 0 ? {
                p: uF,
                e: 2 * AF + 1
              } : {
                p: sF,
                e: 2 * AF
              }
            }
            return {
              p: cF(1),
              e: 0
            }
          }

          function hF(FF, cF) {
            return FF = gF(FF), cF = gF(cF), FF.greater(cF) ? FF : cF
          }

          function mF(FF, cF) {
            return FF = gF(FF), cF = gF(cF), FF.lesser(cF) ? FF : cF
          }

          function nF(FF, cF) {
            if (FF = gF(FF).abs(), cF = gF(cF).abs(), FF.equals(cF)) return FF;
            if (FF.isZero()) return cF;
            if (cF.isZero()) return FF;
            for (var IF, KF, sF = iF[1]; FF.isEven() && cF.isEven();) IF = mF(OF(FF), OF(cF)), FF = FF.divide(IF), cF = cF.divide(IF), sF = sF.multiply(IF);
            for (; FF.isEven();) FF = FF.divide(OF(FF));
            do {
              for (; cF.isEven();) cF = cF.divide(OF(cF));
              FF.greater(cF) && (KF = cF, cF = FF, FF = KF), cF = cF.subtract(FF)
            } while (!cF.isZero());
            return sF.isUnit() ? FF : FF.multiply(sF)
          }
          bF.prototype.bitLength = function() {
            var FF = this;
            return FF.compareTo(cF(0)) < 0 && (FF = FF.nY().subtract(cF(1))), 0 === FF.compareTo(cF(0)) ? cF(0) : cF(UF(FF, cF(2)).e).add(cF(1))
          }, rF.prototype.bitLength = oF.prototype.bitLength = bF.prototype.bitLength;
          var ZF = function(FF, cF, IF, KF) {
            IF = IF || AF, FF = String(FF), KF || (FF = FF.toLowerCase(), IF = IF.toLowerCase());
            var sF, uF = FF.length,
              iF = Math.abs(cF),
              bF = {};
            for (sF = 0; sF < IF.length; sF++) bF[IF[sF]] = sF;
            for (sF = 0; sF < uF; sF++)
              if ("-" !== (GF = FF[sF]) && GF in bF && bF[GF] >= iF) {
                if ("1" === GF && 1 === iF) continue;
                throw new Error(GF + " is not a valid digit in base " + cF + ".")
              } cF = gF(cF);
            var oF = [],
              rF = "-" === FF[0];
            for (sF = rF ? 1 : 0; sF < FF.length; sF++) {
              var GF;
              if ((GF = FF[sF]) in bF) oF.push(gF(bF[GF]));
              else {
                if ("<" !== GF) throw new Error(GF + " is not a valid character");
                var kF = sF;
                do {
                  sF++
                } while (">" !== FF[sF] && sF < FF.length);
                oF.push(gF(FF.slice(kF + 1, sF)))
              }
            }
            return jF(oF, cF, rF)
          };

          function jF(FF, cF, IF) {
            var KF, sF = iF[0],
              AF = iF[1];
            for (KF = FF.length - 1; KF >= 0; KF--) sF = sF.add(FF[KF].times(AF)), AF = AF.times(cF);
            return IF ? sF.nY() : sF
          }

          function NF(FF, IF) {
            if ((IF = cF(IF)).isZero()) {
              if (FF.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (IF.equals(-1)) {
              if (FF.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (FF.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-FF.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var KF = Array.apply(null, Array(FF.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return KF.unshift([1]), {
                value: [].concat.apply([], KF),
                isNegative: !1
              }
            }
            var sF = !1;
            if (FF.isNegative() && IF.isPositive() && (sF = !0, FF = FF.abs()), IF.isUnit()) return FF.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(FF.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: sF
            };
            for (var AF, uF = [], iF = FF; iF.isNegative() || iF.compareAbs(IF) >= 0;) {
              AF = iF.divmod(IF), iF = AF.quotient;
              var bF = AF.remainder;
              bF.isNegative() && (bF = IF.minus(bF).abs(), iF = iF.next()), uF.push(bF.toJSNumber())
            }
            return uF.push(iF.toJSNumber()), {
              value: uF.reverse(),
              isNegative: sF
            }
          }

          function wF(FF, cF, IF) {
            var KF = NF(FF, cF);
            return (KF.isNegative ? "-" : "") + KF.value.map((function(FF) {
              return function(FF, cF) {
                return FF < (cF = cF || AF).length ? cF[FF] : "<" + FF + ">"
              }(FF, IF)
            })).join("")
          }

          function EF(FF) {
            if (GF(+FF)) {
              var cF = +FF;
              if (cF === BF(cF)) return uF ? new rF(BigInt(cF)) : new oF(cF);
              throw new Error("Invalid integer: " + FF)
            }
            var IF = "-" === FF[0];
            IF && (FF = FF.slice(1));
            var KF = FF.split(/e/i);
            if (KF.length > 2) throw new Error("Invalid integer: " + KF.join("e"));
            if (2 === KF.length) {
              var sF = KF[1];
              if ("+" === sF[0] && (sF = sF.slice(1)), (sF = +sF) !== BF(sF) || !GF(sF)) throw new Error("Invalid integer: " + sF + " is not a valid exponent.");
              var AF = KF[0],
                iF = AF.indexOf(".");
              if (iF >= 0 && (sF -= AF.length - iF - 1, AF = AF.slice(0, iF) + AF.slice(iF + 1)), sF < 0) throw new Error("Cannot include negative exponent part for integers");
              FF = AF += new Array(sF + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(FF)) throw new Error("Invalid integer: " + FF);
            if (uF) return new rF(BigInt(IF ? "-" + FF : FF));
            for (var kF = [], QF = FF.length, zF = QF - 7; QF > 0;) kF.push(+FF.slice(zF, QF)), (zF -= 7) < 0 && (zF = 0), QF -= 7;
            return YF(kF), new bF(kF, IF)
          }

          function gF(FF) {
            return "number" === typeof FF ? function(FF) {
              if (uF) return new rF(BigInt(FF));
              if (GF(FF)) {
                if (FF !== BF(FF)) throw new Error(FF + " is not an integer.");
                return new oF(FF)
              }
              return EF(FF.toString())
            }(FF) : "string" === typeof FF ? EF(FF) : "bigint" === typeof FF ? new rF(FF) : FF
          }
          bF.prototype.toArray = function(FF) {
            return NF(this, FF)
          }, oF.prototype.toArray = function(FF) {
            return NF(this, FF)
          }, rF.prototype.toArray = function(FF) {
            return NF(this, FF)
          }, bF.prototype.toString = function(cF, IF) {
            if (cF === FF && (cF = 10), 10 !== cF || IF) return wF(this, cF, IF);
            for (var KF, sF = this.value, AF = sF.length, uF = String(sF[--AF]); --AF >= 0;) KF = String(sF[AF]), uF += "0000000".slice(KF.length) + KF;
            return (this.sign ? "-" : "") + uF
          }, oF.prototype.toString = function(cF, IF) {
            return cF === FF && (cF = 10), 10 != cF || IF ? wF(this, cF, IF) : String(this.value)
          }, rF.prototype.toString = oF.prototype.toString, rF.prototype.toJSON = bF.prototype.toJSON = oF.prototype.toJSON = function() {
            return this.toString()
          }, bF.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, bF.prototype.toJSNumber = bF.prototype.valueOf, oF.prototype.valueOf = function() {
            return this.value
          }, oF.prototype.toJSNumber = oF.prototype.valueOf, rF.prototype.valueOf = rF.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var WF = 0; WF < 1e3; WF++) iF[WF] = gF(WF), WF > 0 && (iF[-WF] = gF(-WF));
          return iF.one = iF[1], iF.zero = iF[0], iF.minusOne = iF[-1], iF.max = hF, iF.min = mF, iF.gcd = nF, iF.lcm = function(FF, cF) {
            return FF = gF(FF).abs(), cF = gF(cF).abs(), FF.divide(nF(FF, cF)).multiply(cF)
          }, iF.isInstance = function(FF) {
            return FF instanceof bF || FF instanceof oF || FF instanceof rF
          }, iF.randBetween = function(FF, cF, KF) {
            FF = gF(FF), cF = gF(cF);
            var sF = KF || Math.random,
              AF = mF(FF, cF),
              uF = hF(FF, cF).subtract(AF).add(1);
            if (uF.isSmall) return AF.add(Math.floor(sF() * uF));
            for (var bF = NF(uF, IF).value, oF = [], rF = !0, GF = 0; GF < bF.length; GF++) {
              var kF = rF ? bF[GF] + (GF + 1 < bF.length ? bF[GF + 1] / IF : 0) : IF,
                QF = BF(sF() * kF);
              oF.push(QF), QF < bF[GF] && (rF = !1)
            }
            return AF.add(iF.JG(oF, IF, !1))
          }, iF.JG = function(FF, cF, IF) {
            return jF(FF.map(gF), gF(cF || 10), IF)
          }, iF
        }();
        FF.hasOwnProperty("exports") && (FF.exports = cF)
      }(TI)), TI.exports),
      XI = AF(dI);

    function yI(FF, cF, IF) {
      let KF = 0;
      for (let sF = 0; sF < IF; sF++) {
        const IF = FF[cF + sF];
        if (void 0 === IF) break;
        KF += IF * 16 ** sF
      }
      return KF
    }

    function lI(FF) {
      const cF = [];
      for (let IF = 0; IF < FF.length; IF++) {
        let KF = Number(FF[IF]);
        for (let FF = 0; KF || FF < cF.length; FF++) KF += 10 * (cF[FF] || 0), cF[FF] = KF % 16, KF = (KF - cF[FF]) / 16
      }
      return cF
    }
    class HI {
      static fromString(FF) {
        return new HI(function(FF) {
          const cF = lI(FF),
            IF = Array(4);
          for (let KF = 0; KF < 4; KF++) IF[3 - KF] = yI(cF, 4 * KF, 4);
          return IF
        }(FF), FF)
      }
      static fromBit(FF) {
        const cF = Array(4),
          IF = Math.floor(FF / 16);
        for (let KF = 0; KF < 4; KF++) cF[3 - KF] = KF === IF ? 1 << FF - 16 * IF : 0;
        return new HI(cF)
      }
      constructor(FF, cF) {
        this.parts = FF, this.str = cF
      }
      and(FF) {
        let {
          parts: cF
        } = FF;
        return new HI(this.parts.map(((FF, IF) => FF & cF[IF])))
      }
      or(FF) {
        let {
          parts: cF
        } = FF;
        return new HI(this.parts.map(((FF, IF) => FF | cF[IF])))
      }
      xor(FF) {
        let {
          parts: cF
        } = FF;
        return new HI(this.parts.map(((FF, IF) => FF ^ cF[IF])))
      }
      not() {
        return new HI(this.parts.map((FF => ~FF)))
      }
      equals(FF) {
        let {
          parts: cF
        } = FF;
        return this.parts.every(((FF, IF) => FF === cF[IF]))
      }
      toString() {
        if (null != this.str) return this.str;
        const FF = new Array(16);
        return this.parts.forEach(((cF, IF) => {
          const KF = lI(cF.toString());
          for (let sF = 0; sF < 4; sF++) FF[sF + 4 * IF] = KF[3 - sF] || 0
        })), this.str = XI.JG(FF, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const OI = function() {
      try {
        return BigInt, !0
      } catch (FF) {
        return !1
      }
    }();
    OI && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const UI = {},
      hI = OI ? function(FF) {
        return BigInt(FF)
      } : function(FF) {
        return FF instanceof HI ? FF : ("number" === typeof FF && (FF = FF.toString()), null != UI[FF] || (UI[FF] = HI.fromString(FF)), UI[FF])
      },
      mI = hI(0),
      nI = OI ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI)
      } : function() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI).and(FF)
      },
      ZI = OI ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI)
      } : function() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI).or(FF)
      },
      jI = OI ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI)
      } : function() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI).xor(FF)
      },
      NI = OI ? function(FF, cF) {
        return FF === cF
      } : function(FF, cF) {
        return null == FF || null == cF ? FF == cF : FF.equals(cF)
      };
    var wI, EI, gI, WI, vI = {
      combine: function() {
        let FF = arguments.length <= 0 ? void 0 : arguments[0];
        for (let cF = 1; cF < arguments.length; cF++) FF = ZI(FF, cF < 0 || arguments.length <= cF ? void 0 : arguments[cF]);
        return FF
      },
      add: function(FF, cF) {
        return cF === mI ? FF : ZI(FF, cF)
      },
      remove: function(FF, cF) {
        return cF === mI ? FF : jI(FF, nI(FF, cF))
      },
      filter: nI,
      invert: OI ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI).not()
      },
      has: function(FF, cF) {
        return NI(nI(FF, cF), cF)
      },
      hasAny: function(FF, cF) {
        return !NI(nI(FF, cF), mI)
      },
      equals: NI,
      deserialize: hI,
      getFlag: OI ? function(FF) {
        return BigInt(1) << BigInt(FF)
      } : function(FF) {
        return HI.fromBit(FF)
      }
    };
    ! function(FF) {
      FF[FF.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", FF[FF.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", FF[FF.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", FF[FF.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", FF[FF.RATELIMITED = 4002] = "RATELIMITED", FF[FF.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", FF[FF.INVALID_VERSION = 4004] = "INVALID_VERSION", FF[FF.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(wI || (wI = {})),
    function(FF) {
      FF[FF.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", FF[FF.INVALID_COMMAND = 4002] = "INVALID_COMMAND", FF[FF.INVALID_GUILD = 4003] = "INVALID_GUILD", FF[FF.INVALID_EVENT = 4004] = "INVALID_EVENT", FF[FF.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", FF[FF.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", FF[FF.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", FF[FF.INVALID_TOKEN = 4009] = "INVALID_TOKEN", FF[FF.INVALID_USER = 4010] = "INVALID_USER"
    }(EI || (EI = {})),
    function(FF) {
      FF.LANDSCAPE = "landscape", FF.PORTRAIT = "portrait"
    }(gI || (gI = {})),
    function(FF) {
      FF.MOBILE = "mobile", FF.DESKTOP = "desktop"
    }(WI || (WI = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: vI.getFlag(0),
      KICK_MEMBERS: vI.getFlag(1),
      BAN_MEMBERS: vI.getFlag(2),
      ADMINISTRATOR: vI.getFlag(3),
      MANAGE_CHANNELS: vI.getFlag(4),
      MANAGE_GUILD: vI.getFlag(5),
      ADD_REACTIONS: vI.getFlag(6),
      VIEW_AUDIT_LOG: vI.getFlag(7),
      PRIORITY_SPEAKER: vI.getFlag(8),
      STREAM: vI.getFlag(9),
      VIEW_CHANNEL: vI.getFlag(10),
      SEND_MESSAGES: vI.getFlag(11),
      SEND_TTS_MESSAGES: vI.getFlag(12),
      MANAGE_MESSAGES: vI.getFlag(13),
      EMBED_LINKS: vI.getFlag(14),
      ATTACH_FILES: vI.getFlag(15),
      READ_MESSAGE_HISTORY: vI.getFlag(16),
      MENTION_EVERYONE: vI.getFlag(17),
      USE_EXTERNAL_EMOJIS: vI.getFlag(18),
      VIEW_GUILD_INSIGHTS: vI.getFlag(19),
      CONNECT: vI.getFlag(20),
      SPEAK: vI.getFlag(21),
      MUTE_MEMBERS: vI.getFlag(22),
      DEAFEN_MEMBERS: vI.getFlag(23),
      MOVE_MEMBERS: vI.getFlag(24),
      USE_VAD: vI.getFlag(25),
      CHANGE_NICKNAME: vI.getFlag(26),
      MANAGE_NICKNAMES: vI.getFlag(27),
      MANAGE_ROLES: vI.getFlag(28),
      MANAGE_WEBHOOKS: vI.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: vI.getFlag(30),
      USE_APPLICATION_COMMANDS: vI.getFlag(31),
      REQUEST_TO_SPEAK: vI.getFlag(32),
      MANAGE_EVENTS: vI.getFlag(33),
      MANAGE_THREADS: vI.getFlag(34),
      CREATE_PUBLIC_THREADS: vI.getFlag(35),
      CREATE_PRIVATE_THREADS: vI.getFlag(36),
      USE_EXTERNAL_STICKERS: vI.getFlag(37),
      SEND_MESSAGES_IN_THREADS: vI.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: vI.getFlag(39),
      MODERATE_MEMBERS: vI.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: vI.getFlag(41),
      USE_SOUNDBOARD: vI.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: vI.getFlag(43),
      CREATE_EVENTS: vI.getFlag(44),
      USE_EXTERNAL_SOUNDS: vI.getFlag(45),
      SEND_VOICE_MESSAGES: vI.getFlag(46),
      SEND_POLLS: vI.getFlag(49),
      USE_EXTERNAL_APPS: vI.getFlag(50)
    });

    function FK(FF) {
      return LI((cF => {
        var IF;
        const [KF] = null !== (IF = Object.entries(FF).find((FF => {
          let [, IF] = FF;
          return IF === cF
        }))) && void 0 !== IF ? IF : [];
        return null != cF && void 0 === KF ? FF.UNHANDLED : cF
      }), wc().or(Ec()))
    }

    function cK(FF) {
      const cF = Zc().transform((cF => {
        const IF = FF.safeParse(cF);
        return IF.success ? IF.data : FF._def.defaultValue()
      }));
      return cF.overlayType = FF, cF
    }
    const IK = PI.object({
        image_url: PI.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      KK = PI.object({
        mediaUrl: PI.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      sK = PI.object({
        access_token: PI.union([PI.string(), PI.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      AK = PI.object({
        access_token: PI.string(),
        user: PI.object({
          username: PI.string(),
          discriminator: PI.string(),
          id: PI.string(),
          avatar: PI.union([PI.string(), PI.null()]).optional(),
          public_flags: PI.number(),
          global_name: PI.union([PI.string(), PI.null()]).optional()
        }),
        scopes: PI.array(cK(PI.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(PI.literal(-1)).default(-1))),
        expires: PI.string(),
        application: PI.object({
          description: PI.string(),
          icon: PI.union([PI.string(), PI.null()]).optional(),
          id: PI.string(),
          rpc_origins: PI.array(PI.string()).optional(),
          name: PI.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      uK = PI.object({
        participants: PI.array(PI.object({
          id: PI.string(),
          username: PI.string(),
          global_name: PI.union([PI.string(), PI.null()]).optional(),
          discriminator: PI.string(),
          avatar: PI.union([PI.string(), PI.null()]).optional(),
          flags: PI.number(),
          bot: PI.boolean(),
          avatar_decoration_data: PI.union([PI.object({
            asset: PI.union([PI.string(), PI.null()]).optional(),
            skuId: PI.string().optional(),
            expiresAt: PI.number().optional()
          }), PI.null()]).optional(),
          premium_type: PI.union([PI.number(), PI.null()]).optional(),
          nickname: PI.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      iK = PI.object({
        command: PI.string(),
        options: PI.array(PI.object({
          name: PI.string(),
          value: PI.string()
        })).optional(),
        content: PI.string().max(2e3).optional(),
        require_launch_channel: PI.boolean().optional(),
        preview_image: PI.object({
          height: PI.number(),
          url: PI.string(),
          width: PI.number()
        }).optional(),
        components: PI.array(PI.object({
          type: PI.literal(1),
          components: PI.array(PI.object({
            type: PI.literal(2),
            style: PI.number().gte(1).lte(5),
            label: PI.string().max(80).optional(),
            custom_id: PI.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: PI.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      bK = PI.object({
        success: PI.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      oK = PI.object({
        custom_id: PI.string().max(64).optional(),
        message: PI.string().max(1e3),
        link_id: PI.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      rK = PI.object({
        success: PI.boolean(),
        didCopyLink: PI.boolean(),
        didSendMessage: PI.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      GK = PI.object({
        relationships: PI.array(PI.object({
          type: PI.number(),
          user: PI.object({
            id: PI.string(),
            username: PI.string(),
            global_name: PI.union([PI.string(), PI.null()]).optional(),
            discriminator: PI.string(),
            avatar: PI.union([PI.string(), PI.null()]).optional(),
            flags: PI.number(),
            bot: PI.boolean(),
            avatar_decoration_data: PI.union([PI.object({
              asset: PI.union([PI.string(), PI.null()]).optional(),
              skuId: PI.string().optional(),
              expiresAt: PI.number().optional()
            }), PI.null()]).optional(),
            premium_type: PI.union([PI.number(), PI.null()]).optional()
          }),
          presence: PI.object({
            status: PI.string(),
            activity: PI.union([PI.object({
              session_id: PI.string().optional(),
              type: PI.number().optional(),
              name: PI.string(),
              url: PI.union([PI.string(), PI.null()]).optional(),
              application_id: PI.string().optional(),
              status_display_type: PI.number().optional(),
              state: PI.string().optional(),
              state_url: PI.string().optional(),
              details: PI.string().optional(),
              details_url: PI.string().optional(),
              emoji: PI.union([PI.object({
                name: PI.string(),
                id: PI.union([PI.string(), PI.null()]).optional(),
                animated: PI.union([PI.boolean(), PI.null()]).optional()
              }), PI.null()]).optional(),
              assets: PI.object({
                large_image: PI.string().optional(),
                large_text: PI.string().optional(),
                large_url: PI.string().optional(),
                small_image: PI.string().optional(),
                small_text: PI.string().optional(),
                small_url: PI.string().optional()
              }).optional(),
              timestamps: PI.object({
                start: PI.number().optional(),
                end: PI.number().optional()
              }).optional(),
              party: PI.object({
                id: PI.string().optional(),
                size: PI.array(PI.number()).min(2).max(2).optional(),
                privacy: PI.number().optional()
              }).optional(),
              secrets: PI.object({
                match: PI.string().optional(),
                join: PI.string().optional()
              }).optional(),
              sync_id: PI.string().optional(),
              created_at: PI.number().optional(),
              instance: PI.boolean().optional(),
              flags: PI.number().optional(),
              metadata: PI.object({}).optional(),
              platform: PI.string().optional(),
              supported_platforms: PI.array(PI.string()).optional(),
              buttons: PI.array(PI.string()).optional(),
              hangStatus: PI.string().optional()
            }), PI.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      kK = PI.object({
        user_id: PI.string(),
        content: PI.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      QK = PI.object({
        id: PI.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      YK = PI.union([PI.object({
        id: PI.string(),
        username: PI.string(),
        global_name: PI.union([PI.string(), PI.null()]).optional(),
        discriminator: PI.string(),
        avatar: PI.union([PI.string(), PI.null()]).optional(),
        flags: PI.number(),
        bot: PI.boolean(),
        avatar_decoration_data: PI.union([PI.object({
          asset: PI.union([PI.string(), PI.null()]).optional(),
          skuId: PI.string().optional(),
          expiresAt: PI.number().optional()
        }), PI.null()]).optional(),
        premium_type: PI.union([PI.number(), PI.null()]).optional()
      }), PI.null()]),
      zK = PI.object({
        quest_id: PI.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      BK = PI.object({
        quest_id: PI.string(),
        is_enrolled: PI.boolean(),
        enrolled_at: PI.union([PI.string(), PI.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      JK = PI.object({
        quest_id: PI.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      SK = PI.object({
        success: PI.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      VK = PI.object({
        quest_id: PI.string(),
        enrolled_at: PI.union([PI.string(), PI.null()]).optional(),
        completed_at: PI.union([PI.string(), PI.null()]).optional(),
        external_cta_url: PI.string()
      }).describe('Response for "GET_QUEST" Command'),
      tK = PI.object({
        ticket: PI.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var RK;
    ! function(FF) {
      FF.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", FF.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", FF.AUTHENTICATE = "AUTHENTICATE", FF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", FF.SHARE_INTERACTION = "SHARE_INTERACTION", FF.SHARE_LINK = "SHARE_LINK", FF.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", FF.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", FF.GET_USER = "GET_USER", FF.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", FF.QUEST_START_TIMER = "QUEST_START_TIMER", FF.GET_QUEST = "GET_QUEST", FF.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(RK || (RK = {}));
    const pK = PI.object({}).optional().nullable(),
      fK = PI.void(),
      MK = {
        [RK.INITIATE_IMAGE_UPLOAD]: {
          request: fK,
          response: IK
        },
        [RK.OPEN_SHARE_MOMENT_DIALOG]: {
          request: KK,
          response: pK
        },
        [RK.AUTHENTICATE]: {
          request: sK,
          response: AK
        },
        [RK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: fK,
          response: uK
        },
        [RK.SHARE_INTERACTION]: {
          request: iK,
          response: bK
        },
        [RK.SHARE_LINK]: {
          request: oK,
          response: rK
        },
        [RK.GET_RELATIONSHIPS]: {
          request: fK,
          response: GK
        },
        [RK.INVITE_USER_EMBEDDED]: {
          request: kK,
          response: pK
        },
        [RK.GET_USER]: {
          request: QK,
          response: YK
        },
        [RK.GET_QUEST_ENROLLMENT_STATUS]: {
          request: zK,
          response: BK
        },
        [RK.QUEST_START_TIMER]: {
          request: JK,
          response: SK
        },
        [RK.GET_QUEST]: {
          request: fK,
          response: VK
        },
        [RK.REQUEST_PROXY_TICKET_REFRESH]: {
          request: fK,
          response: tK
        }
      },
      eK = "DISPATCH";
    var DK;
    ! function(FF) {
      FF.AUTHORIZE = "AUTHORIZE", FF.GET_GUILDS = "GET_GUILDS", FF.GET_GUILD = "GET_GUILD", FF.GET_CHANNEL = "GET_CHANNEL", FF.GET_CHANNELS = "GET_CHANNELS", FF.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", FF.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", FF.SUBSCRIBE = "SUBSCRIBE", FF.UNSUBSCRIBE = "UNSUBSCRIBE", FF.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", FF.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", FF.SET_ACTIVITY = "SET_ACTIVITY", FF.GET_SKUS = "GET_SKUS", FF.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", FF.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", FF.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", FF.START_PURCHASE = "START_PURCHASE", FF.SET_CONFIG = "SET_CONFIG", FF.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", FF.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", FF.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", FF.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", FF.CAPTURE_LOG = "CAPTURE_LOG", FF.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", FF.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", FF.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", FF.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", FF.AUTHENTICATE = "AUTHENTICATE", FF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", FF.GET_QUEST = "GET_QUEST", FF.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", FF.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", FF.GET_USER = "GET_USER", FF.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", FF.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", FF.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", FF.QUEST_START_TIMER = "QUEST_START_TIMER", FF.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", FF.SHARE_INTERACTION = "SHARE_INTERACTION", FF.SHARE_LINK = "SHARE_LINK"
    }(DK || (DK = {}));
    const LK = oI({
        cmd: wc(),
        data: AI(),
        evt: KI(),
        nonce: wc()
      }).passthrough(),
      CK = (FK(Object.assign(Object.assign({}, AK.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), GK.shape.relationships.element),
      xK = oI({
        id: wc(),
        username: wc(),
        discriminator: wc(),
        global_name: wc().optional().nullable(),
        avatar: wc().optional().nullable(),
        avatar_decoration_data: oI({
          asset: wc(),
          sku_id: wc().optional()
        }).nullable(),
        bot: vc(),
        flags: Ec().optional().nullable(),
        premium_type: Ec().optional().nullable()
      }),
      aK = oI({
        user: xK,
        nick: wc().optional().nullable(),
        roles: bI(wc()),
        joined_at: wc(),
        deaf: vc(),
        mute: vc()
      }),
      qK = oI({
        user_id: wc(),
        nick: wc().optional().nullable(),
        guild_id: wc(),
        avatar: wc().optional().nullable(),
        avatar_decoration_data: oI({
          asset: wc(),
          sku_id: wc().optional().nullable()
        }).optional().nullable(),
        color_string: wc().optional().nullable()
      }),
      PK = oI({
        id: wc(),
        name: wc().optional().nullable(),
        roles: bI(wc()).optional().nullable(),
        user: xK.optional().nullable(),
        require_colons: vc().optional().nullable(),
        managed: vc().optional().nullable(),
        animated: vc().optional().nullable(),
        available: vc().optional().nullable()
      }),
      TK = oI({
        mute: vc(),
        deaf: vc(),
        self_mute: vc(),
        self_deaf: vc(),
        suppress: vc()
      }),
      dK = oI({
        mute: vc(),
        nick: wc(),
        user: xK,
        voice_state: TK,
        volume: Ec()
      }),
      XK = FK({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      yK = oI({
        name: wc(),
        type: Ec(),
        url: wc().optional().nullable(),
        created_at: Ec().optional().nullable(),
        timestamps: oI({
          start: Ec(),
          end: Ec()
        }).partial().optional().nullable(),
        application_id: wc().optional().nullable(),
        details: wc().optional().nullable(),
        details_url: wc().url().optional().nullable(),
        state: wc().optional().nullable(),
        state_url: wc().url().optional().nullable(),
        emoji: PK.optional().nullable(),
        party: oI({
          id: wc().optional().nullable(),
          size: bI(Ec()).optional().nullable()
        }).optional().nullable(),
        assets: oI({
          large_image: wc().nullable(),
          large_text: wc().nullable(),
          large_url: wc().url().optional().nullable(),
          small_image: wc().nullable(),
          small_text: wc().nullable(),
          small_url: wc().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: oI({
          join: wc(),
          match: wc()
        }).partial().optional().nullable(),
        instance: vc().optional().nullable(),
        flags: Ec().optional().nullable()
      }),
      lK = oI({
        id: wc(),
        type: FK({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: wc(),
        deny: wc()
      }),
      HK = {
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
      OK = oI({
        id: wc(),
        type: FK(HK),
        guild_id: wc().optional().nullable(),
        position: Ec().optional().nullable(),
        permission_overwrites: bI(lK).optional().nullable(),
        name: wc().optional().nullable(),
        topic: wc().optional().nullable(),
        nsfw: vc().optional().nullable(),
        last_message_id: wc().optional().nullable(),
        bitrate: Ec().optional().nullable(),
        user_limit: Ec().optional().nullable(),
        rate_limit_per_user: Ec().optional().nullable(),
        recipients: bI(xK).optional().nullable(),
        icon: wc().optional().nullable(),
        owner_id: wc().optional().nullable(),
        application_id: wc().optional().nullable(),
        parent_id: wc().optional().nullable(),
        last_pin_timestamp: wc().optional().nullable()
      }),
      UK = oI({
        user: xK,
        guild_id: wc(),
        status: XK,
        activities: bI(yK),
        client_status: oI({
          desktop: XK,
          mobile: XK,
          web: XK
        }).partial()
      }),
      hK = oI({
        id: wc(),
        name: wc(),
        color: Ec(),
        hoist: vc(),
        position: Ec(),
        permissions: wc(),
        managed: vc(),
        mentionable: vc()
      }),
      mK = (oI({
        id: wc(),
        name: wc(),
        owner_id: wc(),
        icon: wc().nullable(),
        icon_hash: wc().optional().nullable(),
        splash: wc().nullable(),
        discovery_splash: wc().nullable(),
        owner: vc().optional().nullable(),
        permissions: wc().optional().nullable(),
        region: wc(),
        afk_channel_id: wc().nullable(),
        afk_timeout: Ec(),
        widget_enabled: vc().optional().nullable(),
        widget_channel_id: wc().optional().nullable(),
        verification_level: Ec(),
        default_message_notifications: Ec(),
        explicit_content_filter: Ec(),
        roles: bI(hK),
        emojis: bI(PK),
        features: bI(wc()),
        mfa_level: Ec(),
        application_id: wc().nullable(),
        system_channel_id: wc().nullable(),
        system_channel_flags: Ec(),
        rules_channel_id: wc().nullable(),
        joined_at: wc().optional().nullable(),
        large: vc().optional().nullable(),
        unavailable: vc().optional().nullable(),
        member_count: Ec().optional().nullable(),
        voice_states: bI(TK).optional().nullable(),
        members: bI(aK).optional().nullable(),
        channels: bI(OK).optional().nullable(),
        presences: bI(UK).optional().nullable(),
        max_presences: Ec().optional().nullable(),
        max_members: Ec().optional().nullable(),
        vanity_url_code: wc().nullable(),
        description: wc().nullable(),
        banner: wc().nullable(),
        premium_tier: Ec(),
        premium_subscription_count: Ec().optional().nullable(),
        preferred_locale: wc(),
        public_updates_channel_id: wc().nullable(),
        max_video_channel_users: Ec().optional().nullable(),
        approximate_member_count: Ec().optional().nullable(),
        approximate_presence_count: Ec().optional().nullable()
      }), oI({
        id: wc(),
        guild_id: wc(),
        type: Ec(),
        name: wc()
      })),
      nK = oI({
        id: wc(),
        filename: wc(),
        size: Ec(),
        url: wc(),
        proxy_url: wc(),
        height: Ec().optional().nullable(),
        width: Ec().optional().nullable()
      }),
      ZK = oI({
        text: wc(),
        icon_url: wc().optional().nullable(),
        proxy_icon_url: wc().optional().nullable()
      }),
      jK = oI({
        url: wc().optional().nullable(),
        proxy_url: wc().optional().nullable(),
        height: Ec().optional().nullable(),
        width: Ec().optional().nullable()
      }),
      NK = jK.omit({
        proxy_url: !0
      }),
      wK = oI({
        name: wc().optional().nullable(),
        url: wc().optional().nullable()
      }),
      EK = oI({
        name: wc().optional().nullable(),
        url: wc().optional().nullable(),
        icon_url: wc().optional().nullable(),
        proxy_icon_url: wc().optional().nullable()
      }),
      gK = oI({
        name: wc(),
        value: wc(),
        inline: vc()
      }),
      WK = oI({
        title: wc().optional().nullable(),
        type: wc().optional().nullable(),
        description: wc().optional().nullable(),
        url: wc().optional().nullable(),
        timestamp: wc().optional().nullable(),
        color: Ec().optional().nullable(),
        footer: ZK.optional().nullable(),
        image: jK.optional().nullable(),
        thumbnail: jK.optional().nullable(),
        video: NK.optional().nullable(),
        provider: wK.optional().nullable(),
        author: EK.optional().nullable(),
        fields: bI(gK).optional().nullable()
      }),
      vK = oI({
        count: Ec(),
        me: vc(),
        emoji: PK
      }),
      Fs = oI({
        type: Ec(),
        party_id: wc().optional().nullable()
      }),
      cs = oI({
        id: wc(),
        cover_image: wc().optional().nullable(),
        description: wc(),
        icon: wc().optional().nullable(),
        name: wc()
      }),
      Is = oI({
        message_id: wc().optional().nullable(),
        channel_id: wc().optional().nullable(),
        guild_id: wc().optional().nullable()
      }),
      Ks = oI({
        id: wc(),
        channel_id: wc(),
        guild_id: wc().optional().nullable(),
        author: xK.optional().nullable(),
        member: aK.optional().nullable(),
        content: wc(),
        timestamp: wc(),
        edited_timestamp: wc().optional().nullable(),
        tts: vc(),
        mention_everyone: vc(),
        mentions: bI(xK),
        mention_roles: bI(wc()),
        mention_channels: bI(mK),
        attachments: bI(nK),
        embeds: bI(WK),
        reactions: bI(vK).optional().nullable(),
        nonce: GI([wc(), Ec()]).optional().nullable(),
        pinned: vc(),
        webhook_id: wc().optional().nullable(),
        type: Ec(),
        activity: Fs.optional().nullable(),
        application: cs.optional().nullable(),
        message_reference: Is.optional().nullable(),
        flags: Ec().optional().nullable(),
        stickers: bI(AI()).optional().nullable(),
        referenced_message: AI().optional().nullable()
      }),
      ss = oI({
        id: wc(),
        name: wc()
      }),
      As = oI({
        type: FK({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Ec(),
        name: wc()
      }),
      us = oI({
        type: FK({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: vc(),
        threshold: Ec(),
        shortcut: bI(As),
        delay: Ec()
      }),
      is = oI({
        device_id: wc(),
        volume: Ec(),
        available_devices: bI(ss)
      }),
      bs = (oI({
        type: FK({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: wc(),
        vendor: oI({
          name: wc(),
          url: wc()
        }),
        model: oI({
          name: wc(),
          url: wc()
        }),
        related: bI(wc()),
        echo_cancellation: vc().optional().nullable(),
        noise_suppression: vc().optional().nullable(),
        automatic_gain_control: vc().optional().nullable(),
        hardware_mute: vc().optional().nullable()
      }), oI({
        id: wc(),
        name: wc(),
        type: FK({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: oI({
          amount: Ec(),
          currency: wc()
        }),
        application_id: wc(),
        flags: Ec(),
        release_date: wc().nullable()
      })),
      os = oI({
        id: wc(),
        sku_id: wc(),
        application_id: wc(),
        user_id: wc(),
        gift_code_flags: Ec(),
        type: FK({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: wc().optional().nullable(),
        branches: bI(wc()).optional().nullable(),
        starts_at: wc().optional().nullable(),
        ends_at: wc().optional().nullable(),
        parent_id: wc().optional().nullable(),
        consumed: vc().optional().nullable(),
        deleted: vc().optional().nullable(),
        gift_code_batch_id: wc().optional().nullable()
      }),
      rs = (FK({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), FK({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Gs = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      ks = (FK(Gs), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Qs = (FK(ks), "ERROR");
    var Ys;
    ! function(FF) {
      FF.READY = "READY", FF.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", FF.SPEAKING_START = "SPEAKING_START", FF.SPEAKING_STOP = "SPEAKING_STOP", FF.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", FF.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", FF.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", FF.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", FF.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", FF.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", FF.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", FF.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", FF.ACTIVITY_JOIN = "ACTIVITY_JOIN", FF.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Ys || (Ys = {}));
    const zs = LK.extend({
        evt: pI(Ys),
        nonce: wc().nullable(),
        cmd: tI(eK),
        data: oI({}).passthrough()
      }),
      Bs = LK.extend({
        evt: tI(Qs),
        data: oI({
          code: Ec(),
          message: wc().optional()
        }).passthrough(),
        cmd: pI(DK),
        nonce: wc().nullable()
      }),
      Ss = zs.extend({
        evt: wc()
      }),
      Vs = GI([zs, Ss, Bs]);
    const ts = {
      [Ys.READY]: {
        payload: zs.extend({
          evt: tI(Ys.READY),
          data: oI({
            v: Ec(),
            config: oI({
              cdn_host: wc().optional(),
              api_endpoint: wc(),
              environment: wc()
            }),
            user: oI({
              id: wc(),
              username: wc(),
              discriminator: wc(),
              avatar: wc().optional()
            }).optional()
          })
        })
      },
      [Ys.VOICE_STATE_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.VOICE_STATE_UPDATE),
          data: dK
        }),
        subscribeArgs: oI({
          channel_id: wc()
        })
      },
      [Ys.SPEAKING_START]: {
        payload: zs.extend({
          evt: tI(Ys.SPEAKING_START),
          data: oI({
            lobby_id: wc().optional(),
            channel_id: wc().optional(),
            user_id: wc()
          })
        }),
        subscribeArgs: oI({
          lobby_id: wc().nullable().optional(),
          channel_id: wc().nullable().optional()
        })
      },
      [Ys.SPEAKING_STOP]: {
        payload: zs.extend({
          evt: tI(Ys.SPEAKING_STOP),
          data: oI({
            lobby_id: wc().optional(),
            channel_id: wc().optional(),
            user_id: wc()
          })
        }),
        subscribeArgs: oI({
          lobby_id: wc().nullable().optional(),
          channel_id: wc().nullable().optional()
        })
      },
      [Ys.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: oI({
            layout_mode: FK(ks)
          })
        })
      },
      [Ys.ORIENTATION_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.ORIENTATION_UPDATE),
          data: oI({
            screen_orientation: FK(Gs),
            orientation: pI(gI)
          })
        })
      },
      [Ys.CURRENT_USER_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.CURRENT_USER_UPDATE),
          data: xK
        })
      },
      [Ys.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.CURRENT_GUILD_MEMBER_UPDATE),
          data: qK
        }),
        subscribeArgs: oI({
          guild_id: wc()
        })
      },
      [Ys.ENTITLEMENT_CREATE]: {
        payload: zs.extend({
          evt: tI(Ys.ENTITLEMENT_CREATE),
          data: oI({
            entitlement: os
          })
        })
      },
      [Ys.THERMAL_STATE_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.THERMAL_STATE_UPDATE),
          data: oI({
            thermal_state: rs
          })
        })
      },
      [Ys.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: oI({
            participants: uK.shape.participants
          })
        })
      },
      [Ys.RELATIONSHIP_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.RELATIONSHIP_UPDATE),
          data: CK
        })
      },
      [Ys.ACTIVITY_JOIN]: {
        payload: zs.extend({
          evt: tI(Ys.ACTIVITY_JOIN),
          data: oI({
            applicationId: wc(),
            secret: wc()
          })
        })
      },
      [Ys.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: zs.extend({
          evt: tI(Ys.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: oI({
            quest_id: wc(),
            is_enrolled: vc(),
            enrolled_at: wc().date()
          })
        })
      }
    };
    const Rs = oI({}).nullable(),
      ps = oI({
        code: wc()
      }),
      fs = oI({
        guilds: bI(oI({
          id: wc(),
          name: wc()
        }))
      }),
      Ms = oI({
        id: wc(),
        name: wc(),
        icon_url: wc().optional(),
        members: bI(aK)
      }),
      es = oI({
        id: wc(),
        type: FK(HK),
        guild_id: wc().optional().nullable(),
        name: wc().optional().nullable(),
        topic: wc().optional().nullable(),
        bitrate: Ec().optional().nullable(),
        user_limit: Ec().optional().nullable(),
        position: Ec().optional().nullable(),
        voice_states: bI(dK),
        messages: bI(Ks)
      }),
      Ds = oI({
        channels: bI(OK)
      }),
      Ls = (es.nullable(), es.nullable()),
      Cs = es.nullable(),
      xs = (oI({
        input: is,
        output: is,
        mode: us,
        automatic_gain_control: vc(),
        echo_cancellation: vc(),
        noise_suppression: vc(),
        qos: vc(),
        silence_warning: vc(),
        deaf: vc(),
        mute: vc()
      }), oI({
        evt: wc()
      })),
      as = oI({
        shortcut: As
      }),
      qs = yK,
      Ps = oI({
        skus: bI(bs)
      }),
      Ts = oI({
        entitlements: bI(os)
      }),
      ds = bI(os).nullable(),
      Xs = oI({
        use_interactive_pip: vc()
      }),
      ys = oI({
        locale: wc()
      }),
      ls = oI({
        enabled: vc()
      }),
      Hs = oI({
        permissions: Wc().or(wc())
      }),
      Os = cK(oI({
        opened: vc().or(KI())
      }).default({
        opened: null
      })),
      Us = oI({
        iosKeyboardResizesView: eI(vc())
      }),
      hs = LK.extend({
        cmd: pI(DK),
        evt: KI()
      });

    function ms(FF) {
      let {
        cmd: cF,
        data: IF
      } = FF;
      switch (cF) {
        case DK.AUTHORIZE:
          return ps.parse(IF);
        case DK.CAPTURE_SHORTCUT:
          return as.parse(IF);
        case DK.ENCOURAGE_HW_ACCELERATION:
          return ls.parse(IF);
        case DK.GET_CHANNEL:
          return es.parse(IF);
        case DK.GET_CHANNELS:
          return Ds.parse(IF);
        case DK.GET_CHANNEL_PERMISSIONS:
          return Hs.parse(IF);
        case DK.GET_GUILD:
          return Ms.parse(IF);
        case DK.GET_GUILDS:
          return fs.parse(IF);
        case DK.GET_PLATFORM_BEHAVIORS:
          return Us.parse(IF);
        case DK.GET_CHANNEL:
          return es.parse(IF);
        case DK.SELECT_TEXT_CHANNEL:
          return Cs.parse(IF);
        case DK.SELECT_VOICE_CHANNEL:
          return Ls.parse(IF);
        case DK.SET_ACTIVITY:
          return qs.parse(IF);
        case DK.GET_SKUS_EMBEDDED:
          return Ps.parse(IF);
        case DK.GET_ENTITLEMENTS_EMBEDDED:
          return Ts.parse(IF);
        case DK.SET_CONFIG:
          return Xs.parse(IF);
        case DK.START_PURCHASE:
          return ds.parse(IF);
        case DK.SUBSCRIBE:
        case DK.UNSUBSCRIBE:
          return xs.parse(IF);
        case DK.USER_SETTINGS_GET_LOCALE:
          return ys.parse(IF);
        case DK.OPEN_EXTERNAL_LINK:
          return Os.parse(IF);
        case DK.SET_ORIENTATION_LOCK_STATE:
        case DK.SET_CERTIFIED_DEVICES:
        case DK.SEND_ANALYTICS_EVENT:
        case DK.OPEN_INVITE_DIALOG:
        case DK.CAPTURE_LOG:
        case DK.GET_SKUS:
        case DK.GET_ENTITLEMENTS:
          return Rs.parse(IF);
        case DK.AUTHENTICATE:
        case DK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case DK.GET_QUEST:
        case DK.GET_QUEST_ENROLLMENT_STATUS:
        case DK.GET_RELATIONSHIPS:
        case DK.GET_USER:
        case DK.INITIATE_IMAGE_UPLOAD:
        case DK.INVITE_USER_EMBEDDED:
        case DK.OPEN_SHARE_MOMENT_DIALOG:
        case DK.QUEST_START_TIMER:
        case DK.REQUEST_PROXY_TICKET_REFRESH:
        case DK.SHARE_INTERACTION:
        case DK.SHARE_LINK:
          const {
            response: FF
          } = MK[cF];
          return FF.parse(IF);
        default:
          ! function(FF, cF) {
            throw cF
          }(0, new Error(`Unrecognized command ${cF}`))
      }
    }
    oI({
      frame_id: wc(),
      platform: pI(WI).optional().nullable()
    }), oI({
      v: tI(1),
      encoding: tI("json").optional(),
      client_id: wc(),
      frame_id: wc()
    });
    const ns = oI({
        code: Ec(),
        message: wc().optional()
      }),
      Zs = oI({
        evt: wc().nullable(),
        nonce: wc().nullable(),
        data: AI().nullable(),
        cmd: wc()
      }).passthrough();

    function Ns(FF) {
      const cF = Zs.parse(FF);
      return null != cF.evt ? cF.evt === Qs ? Bs.parse(cF) : function(FF) {
        const cF = FF.evt;
        if (!(cF in Ys)) throw new Error(`Unrecognized event type ${FF.evt}`);
        return ts[cF].payload.parse(FF)
      }(Vs.parse(cF)) : function(FF) {
        return Object.assign(Object.assign({}, FF), {
          data: ms(FF)
        })
      }(hs.passthrough().parse(cF))
    }

    function ws(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const sF = LK.extend({
        cmd: tI(cF),
        data: IF
      });
      return async IF => {
        const AF = await FF({
          cmd: cF,
          args: IF,
          transfer: KF(IF)
        });
        return sF.parse(AF).data
      }
    }

    function Es(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const IF = MK[FF].response,
        KF = LK.extend({
          cmd: tI(FF),
          data: IF
        });
      return IF => async sF => {
        const AF = await IF({
          cmd: FF,
          args: sF,
          transfer: cF(sF)
        });
        return KF.parse(AF).data
      }
    }
    const gs = FF => ws(FF, DK.AUTHORIZE, ps),
      Ws = FF => ws(FF, DK.CAPTURE_LOG, Rs),
      vs = FF => ws(FF, DK.ENCOURAGE_HW_ACCELERATION, ls),
      FA = FF => ws(FF, DK.GET_CHANNEL, es),
      cA = FF => ws(FF, DK.GET_ENTITLEMENTS_EMBEDDED, Ts),
      IA = FF => ws(FF, DK.GET_SKUS_EMBEDDED, Ps),
      KA = FF => ws(FF, DK.GET_CHANNEL_PERMISSIONS, Hs),
      sA = FF => ws(FF, DK.GET_PLATFORM_BEHAVIORS, Us),
      AA = FF => ws(FF, DK.OPEN_EXTERNAL_LINK, Os),
      uA = FF => ws(FF, DK.OPEN_INVITE_DIALOG, Rs);
    yK.qQ({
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
      type: yK.shape.type.optional(),
      instance: yK.shape.instance.optional()
    }).nullable();
    const iA = FF => ws(FF, DK.SET_ACTIVITY, qs),
      bA = FF => ws(FF, DK.SET_CONFIG, Xs);
    const oA = FF => ({
        lock_state: FF.lock_state,
        picture_in_picture_lock_state: FF.picture_in_picture_lock_state
      }),
      rA = FF => function(FF) {
        let {
          sendCommand: cF,
          cmd: IF,
          response: KF,
          fallbackTransform: sF,
          transferTransform: AF = () => {}
        } = FF;
        const uF = LK.extend({
          cmd: tI(IF),
          data: KF
        });
        return async FF => {
          try {
            const KF = await cF({
              cmd: IF,
              args: FF,
              transfer: AF(FF)
            });
            return uF.parse(KF).data
          } catch (KF) {
            if (KF.code === EI.INVALID_PAYLOAD) {
              const KF = sF(FF),
                iF = await cF({
                  cmd: IF,
                  args: KF,
                  transfer: AF(KF)
                });
              return uF.parse(iF).data
            }
            throw KF
          }
        }
      }({
        sendCommand: FF,
        cmd: DK.SET_ORIENTATION_LOCK_STATE,
        response: Rs,
        fallbackTransform: oA
      }),
      GA = FF => ws(FF, DK.START_PURCHASE, ds),
      kA = FF => ws(FF, DK.USER_SETTINGS_GET_LOCALE, ys),
      QA = Es(RK.AUTHENTICATE),
      YA = Es(RK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      zA = Es(RK.GET_QUEST),
      BA = Es(RK.GET_QUEST_ENROLLMENT_STATUS),
      JA = Es(RK.GET_RELATIONSHIPS),
      SA = Es(RK.GET_USER),
      VA = Es(RK.INITIATE_IMAGE_UPLOAD),
      tA = Es(RK.INVITE_USER_EMBEDDED),
      RA = Es(RK.OPEN_SHARE_MOMENT_DIALOG),
      pA = Es(RK.QUEST_START_TIMER),
      fA = Es(RK.REQUEST_PROXY_TICKET_REFRESH),
      MA = Es(RK.SHARE_INTERACTION),
      eA = Es(RK.SHARE_LINK);
    class DA extends Error {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(cF), this.code = FF, this.message = cF, this.name = "Discord SDK Error"
      }
    }
    const LA = ["log", "warn", "debug", "info", "error"];
    var CA = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let xA;
    const aA = new Uint8Array(16);
    const qA = [];
    for (let Ju = 0; Ju < 256; ++Ju) qA.push((Ju + 256).toString(16).slice(1));

    function PA(FF, cF, IF) {
      if (CA.randomUUID && !cF && !FF) return CA.randomUUID();
      const KF = (FF = FF || {}).random ?? FF.rng?.() ?? function() {
        if (!xA) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          xA = crypto.getRandomValues.bind(crypto)
        }
        return xA(aA)
      }();
      if (KF.length < 16) throw new Error("Random bytes length must be >= 16");
      return KF[6] = 15 & KF[6] | 64, KF[8] = 63 & KF[8] | 128,
        function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (qA[FF[cF + 0]] + qA[FF[cF + 1]] + qA[FF[cF + 2]] + qA[FF[cF + 3]] + "-" + qA[FF[cF + 4]] + qA[FF[cF + 5]] + "-" + qA[FF[cF + 6]] + qA[FF[cF + 7]] + "-" + qA[FF[cF + 8]] + qA[FF[cF + 9]] + "-" + qA[FF[cF + 10]] + qA[FF[cF + 11]] + qA[FF[cF + 12]] + qA[FF[cF + 13]] + qA[FF[cF + 14]] + qA[FF[cF + 15]]).toLowerCase()
        }(KF)
    }
    var TA;
    ! function(FF) {
      FF[FF.HANDSHAKE = 0] = "HANDSHAKE", FF[FF.FRAME = 1] = "FRAME", FF[FF.CLOSE = 2] = "CLOSE", FF[FF.HELLO = 3] = "HELLO"
    }(TA || (TA = {}));
    const dA = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class XA {
      getTransfer(FF) {
        var cF;
        switch (FF.cmd) {
          case DK.SUBSCRIBE:
          case DK.UNSUBSCRIBE:
            return;
          default:
            return null !== (cF = FF.transfer) && void 0 !== cF ? cF : void 0
        }
      }
      constructor(FF, cF) {
        var IF;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new GF, this.pendingCommands = new Map, this.sendCommand = FF => {
            var cF;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const IF = PA();
            null === (cF = this.source) || void 0 === cF || cF.postMessage([TA.FRAME, Object.assign(Object.assign({}, FF), {
              nonce: IF
            })], this.sourceOrigin, this.getTransfer(FF));
            return new Promise(((FF, cF) => {
              this.pendingCommands.set(IF, {
                resolve: FF,
                reject: cF
              })
            }))
          }, this.commands = (IF = this.sendCommand, {
            authorize: gs(IF),
            captureLog: Ws(IF),
            encourageHardwareAcceleration: vs(IF),
            getChannel: FA(IF),
            getChannelPermissions: KA(IF),
            getEntitlements: cA(IF),
            getPlatformBehaviors: sA(IF),
            getSkus: IA(IF),
            openExternalLink: AA(IF),
            openInviteDialog: uA(IF),
            setActivity: iA(IF),
            setConfig: bA(IF),
            setOrientationLockState: rA(IF),
            startPurchase: GA(IF),
            userSettingsGetLocale: kA(IF),
            getInstanceConnectedParticipants: YA(IF),
            authenticate: QA(IF),
            getActivityInstanceConnectedParticipants: YA(IF),
            getQuest: zA(IF),
            getQuestEnrollmentStatus: BA(IF),
            getRelationships: JA(IF),
            getUser: SA(IF),
            initiateImageUpload: VA(IF),
            inviteUserEmbedded: tA(IF),
            openShareMomentDialog: RA(IF),
            questStartTimer: pA(IF),
            requestProxyTicketRefresh: fA(IF),
            shareInteraction: MA(IF),
            shareLink: eA(IF)
          }), this.handleMessage = FF => {
            if (!dA.has(FF.origin)) return;
            const cF = FF.data;
            if (!Array.isArray(cF)) return;
            const [IF, KF] = cF;
            switch (IF) {
              case TA.HELLO:
                return;
              case TA.CLOSE:
                return this.handleClose(KF);
              case TA.HANDSHAKE:
                return this.handleHandshake();
              case TA.FRAME:
                return this.handleFrame(KF);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = FF, this.configuration = null !== cF && void 0 !== cF ? cF : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = WI.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const KF = new URLSearchParams(this._getSearch()),
          sF = KF.get("frame_id");
        if (!sF) throw new Error("frame_id query param is not defined");
        this.frameId = sF;
        const AF = KF.get("instance_id");
        if (!AF) throw new Error("instance_id query param is not defined");
        this.instanceId = AF;
        const uF = KF.get("platform");
        if (!uF) throw new Error("platform query param is not defined");
        if (uF !== WI.DESKTOP && uF !== WI.MOBILE) throw new Error(`Invalid query param "platform" of "${uF}". Valid values are "${WI.DESKTOP}" or "${WI.MOBILE}"`);
        this.platform = uF, this.customId = KF.get("custom_id"), this.referrerId = KF.get("referrer_id"), this.guildId = KF.get("guild_id"), this.channelId = KF.get("channel_id"), this.locationId = KF.get("location_id"), this.mobileAppVersion = KF.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var FF;
          return [null !== (FF = window.parent.opener) && void 0 !== FF ? FF : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(FF, cF) {
        var IF;
        window.removeEventListener("message", this.handleMessage);
        const KF = PA();
        null === (IF = this.source) || void 0 === IF || IF.postMessage([TA.CLOSE, {
          code: FF,
          message: cF,
          nonce: KF
        }], this.sourceOrigin)
      }
      async subscribe(FF, cF) {
        for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
        const [AF] = KF, uF = this.eventBus.listenerCount(FF), iF = this.eventBus.on(FF, cF);
        return Object.values(Ys).includes(FF) && FF !== Ys.READY && 0 === uF && await this.sendCommand({
          cmd: DK.SUBSCRIBE,
          args: AF,
          evt: FF
        }), iF
      }
      async unsubscribe(FF, cF) {
        for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
        const [AF] = KF;
        return FF !== Ys.READY && 1 === this.eventBus.listenerCount(FF) && await this.sendCommand({
          cmd: DK.UNSUBSCRIBE,
          evt: FF,
          args: AF
        }), this.eventBus.off(FF, cF)
      }
      async ready() {
        this.isReady || await new Promise((FF => {
          this.eventBus.once(Ys.READY, FF)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (FF) {
          return -1
        }
        return -1
      }
      handshake() {
        var FF;
        const cF = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          IF = this.parseMajorMobileVersion();
        (this.platform === WI.DESKTOP || IF >= 250) && (cF.sdk_version = this.sdkVersion), null === (FF = this.source) || void 0 === FF || FF.postMessage([TA.HANDSHAKE, cF], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Ys.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const FF = (FF, cF) => {
          this.commands.captureLog({
            level: FF,
            message: cF
          })
        };
        LA.forEach((cF => {
          ! function(FF, cF, IF) {
            const KF = FF[cF],
              sF = FF;
            KF && (FF[cF] = function() {
              const FF = [].slice.call(arguments),
                AF = "" + FF.join(" ");
              IF(cF, AF), KF.apply(sF, FF)
            })
          }(console, cF, FF)
        }))
      }
      handleClose(FF) {
        ns.parse(FF)
      }
      handleHandshake() {}
      handleFrame(FF) {
        var cF, IF;
        let KF;
        try {
          KF = Ns(FF)
        } catch (sF) {
          return console.error("Failed to parse", FF), void console.error(sF)
        }
        if ("DISPATCH" === KF.cmd) this.eventBus.emit(KF.evt, KF.data);
        else {
          if (KF.evt === Qs) {
            if (null != KF.nonce) return null === (cF = this.pendingCommands.get(KF.nonce)) || void 0 === cF || cF.reject(KF.data), void this.pendingCommands.delete(KF.nonce);
            this.eventBus.emit("error", new DA(KF.data.code, KF.data.message))
          }
          if (null == KF.nonce) return void console.error("Missing nonce", FF);
          null === (IF = this.pendingCommands.get(KF.nonce)) || void 0 === IF || IF.resolve(KF), this.pendingCommands.delete(KF.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var yA, lA = 1e9,
      HA = !0,
      OA = "[DecimalError] ",
      UA = OA + "Invalid argument: ",
      hA = OA + "Exponent out of range: ",
      mA = Math.floor,
      nA = Math.pow,
      ZA = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      jA = 1e7,
      NA = 9007199254740991,
      wA = mA(1286742750677284.5),
      EA = {};

    function gA(FF, cF) {
      var IF, KF, sF, AF, uF, iF, bF, oF, rF = FF.constructor,
        GF = rF.precision;
      if (!FF.s || !cF.s) return cF.s || (cF = new rF(FF)), HA ? iu(cF, GF) : cF;
      if (bF = FF.d, oF = cF.d, uF = FF.e, sF = cF.e, bF = bF.slice(), AF = uF - sF) {
        for (AF < 0 ? (KF = bF, AF = -AF, iF = oF.length) : (KF = oF, sF = uF, iF = bF.length), AF > (iF = (uF = Math.ceil(GF / 7)) > iF ? uF + 1 : iF + 1) && (AF = iF, KF.length = 1), KF.reverse(); AF--;) KF.push(0);
        KF.reverse()
      }
      for ((iF = bF.length) - (AF = oF.length) < 0 && (AF = iF, KF = oF, oF = bF, bF = KF), IF = 0; AF;) IF = (bF[--AF] = bF[AF] + oF[AF] + IF) / jA | 0, bF[AF] %= jA;
      for (IF && (bF.unshift(IF), ++sF), iF = bF.length; 0 == bF[--iF];) bF.pop();
      return cF.d = bF, cF.e = sF, HA ? iu(cF, GF) : cF
    }

    function WA(FF, cF, IF) {
      if (FF !== ~~FF || FF < cF || FF > IF) throw Error(UA + FF)
    }

    function vA(FF) {
      var cF, IF, KF, sF = FF.length - 1,
        AF = "",
        uF = FF[0];
      if (sF > 0) {
        for (AF += uF, cF = 1; cF < sF; cF++)(IF = 7 - (KF = FF[cF] + "").length) && (AF += su(IF)), AF += KF;
        (IF = 7 - (KF = (uF = FF[cF]) + "").length) && (AF += su(IF))
      } else if (0 === uF) return "0";
      for (; uF % 10 === 0;) uF /= 10;
      return AF + uF
    }
    EA.absoluteValue = EA.abs = function() {
      var FF = new this.constructor(this);
      return FF.s && (FF.s = 1), FF
    }, EA.comparedTo = EA.cmp = function(FF) {
      var cF, IF, KF, sF, AF = this;
      if (FF = new AF.constructor(FF), AF.s !== FF.s) return AF.s || -FF.s;
      if (AF.e !== FF.e) return AF.e > FF.e ^ AF.s < 0 ? 1 : -1;
      for (cF = 0, IF = (KF = AF.d.length) < (sF = FF.d.length) ? KF : sF; cF < IF; ++cF)
        if (AF.d[cF] !== FF.d[cF]) return AF.d[cF] > FF.d[cF] ^ AF.s < 0 ? 1 : -1;
      return KF === sF ? 0 : KF > sF ^ AF.s < 0 ? 1 : -1
    }, EA.decimalPlaces = EA.dp = function() {
      var FF = this,
        cF = FF.d.length - 1,
        IF = 7 * (cF - FF.e);
      if (cF = FF.d[cF])
        for (; cF % 10 == 0; cF /= 10) IF--;
      return IF < 0 ? 0 : IF
    }, EA.dividedBy = EA.div = function(FF) {
      return Fu(this, new this.constructor(FF))
    }, EA.dividedToIntegerBy = EA.idiv = function(FF) {
      var cF = this.constructor;
      return iu(Fu(this, new cF(FF), 0, 1), cF.precision)
    }, EA.equals = EA.eq = function(FF) {
      return !this.cmp(FF)
    }, EA.exponent = function() {
      return Iu(this)
    }, EA.greaterThan = EA.gt = function(FF) {
      return this.cmp(FF) > 0
    }, EA.greaterThanOrEqualTo = EA.gte = function(FF) {
      return this.cmp(FF) >= 0
    }, EA.isInteger = EA.isint = function() {
      return this.e > this.d.length - 2
    }, EA.isNegative = EA.isneg = function() {
      return this.s < 0
    }, EA.isPositive = EA.ispos = function() {
      return this.s > 0
    }, EA.isZero = function() {
      return 0 === this.s
    }, EA.lessThan = EA.lt = function(FF) {
      return this.cmp(FF) < 0
    }, EA.lessThanOrEqualTo = EA.lte = function(FF) {
      return this.cmp(FF) < 1
    }, EA.logarithm = EA.log = function(FF) {
      var cF, IF = this,
        KF = IF.constructor,
        sF = KF.precision,
        AF = sF + 5;
      if (void 0 === FF) FF = new KF(10);
      else if ((FF = new KF(FF)).s < 1 || FF.eq(yA)) throw Error(OA + "NaN");
      if (IF.s < 1) throw Error(OA + (IF.s ? "NaN" : "-Infinity"));
      return IF.eq(yA) ? new KF(0) : (HA = !1, cF = Fu(Au(IF, AF), Au(FF, AF), AF), HA = !0, iu(cF, sF))
    }, EA.minus = EA.sub = function(FF) {
      var cF = this;
      return FF = new cF.constructor(FF), cF.s == FF.s ? bu(cF, FF) : gA(cF, (FF.s = -FF.s, FF))
    }, EA.modulo = EA.mod = function(FF) {
      var cF, IF = this,
        KF = IF.constructor,
        sF = KF.precision;
      if (!(FF = new KF(FF)).s) throw Error(OA + "NaN");
      return IF.s ? (HA = !1, cF = Fu(IF, FF, 0, 1).times(FF), HA = !0, IF.minus(cF)) : iu(new KF(IF), sF)
    }, EA.naturalExponential = EA.exp = function() {
      return cu(this)
    }, EA.naturalLogarithm = EA.ln = function() {
      return Au(this)
    }, EA.negated = EA.neg = function() {
      var FF = new this.constructor(this);
      return FF.s = -FF.s || 0, FF
    }, EA.plus = EA.add = function(FF) {
      var cF = this;
      return FF = new cF.constructor(FF), cF.s == FF.s ? gA(cF, FF) : bu(cF, (FF.s = -FF.s, FF))
    }, EA.precision = EA.sd = function(FF) {
      var cF, IF, KF, sF = this;
      if (void 0 !== FF && FF !== !!FF && 1 !== FF && 0 !== FF) throw Error(UA + FF);
      if (cF = Iu(sF) + 1, IF = 7 * (KF = sF.d.length - 1) + 1, KF = sF.d[KF]) {
        for (; KF % 10 == 0; KF /= 10) IF--;
        for (KF = sF.d[0]; KF >= 10; KF /= 10) IF++
      }
      return FF && cF > IF ? cF : IF
    }, EA.squareRoot = EA.sqrt = function() {
      var FF, cF, IF, KF, sF, AF, uF, iF = this,
        bF = iF.constructor;
      if (iF.s < 1) {
        if (!iF.s) return new bF(0);
        throw Error(OA + "NaN")
      }
      for (FF = Iu(iF), HA = !1, 0 == (sF = Math.sqrt(+iF)) || sF == 1 / 0 ? (((cF = vA(iF.d)).length + FF) % 2 == 0 && (cF += "0"), sF = Math.sqrt(cF), FF = mA((FF + 1) / 2) - (FF < 0 || FF % 2), KF = new bF(cF = sF == 1 / 0 ? "5e" + FF : (cF = sF.toExponential()).slice(0, cF.indexOf("e") + 1) + FF)) : KF = new bF(sF.toString()), sF = uF = (IF = bF.precision) + 3;;)
        if (KF = (AF = KF).plus(Fu(iF, AF, uF + 2)).times(.5), vA(AF.d).slice(0, uF) === (cF = vA(KF.d)).slice(0, uF)) {
          if (cF = cF.slice(uF - 3, uF + 1), sF == uF && "4999" == cF) {
            if (iu(AF, IF + 1, 0), AF.times(AF).eq(iF)) {
              KF = AF;
              break
            }
          } else if ("9999" != cF) break;
          uF += 4
        } return HA = !0, iu(KF, IF)
    }, EA.times = EA.mul = function(FF) {
      var cF, IF, KF, sF, AF, uF, iF, bF, oF, rF = this,
        GF = rF.constructor,
        kF = rF.d,
        QF = (FF = new GF(FF)).d;
      if (!rF.s || !FF.s) return new GF(0);
      for (FF.s *= rF.s, IF = rF.e + FF.e, (bF = kF.length) < (oF = QF.length) && (AF = kF, kF = QF, QF = AF, uF = bF, bF = oF, oF = uF), AF = [], KF = uF = bF + oF; KF--;) AF.push(0);
      for (KF = oF; --KF >= 0;) {
        for (cF = 0, sF = bF + KF; sF > KF;) iF = AF[sF] + QF[KF] * kF[sF - KF - 1] + cF, AF[sF--] = iF % jA | 0, cF = iF / jA | 0;
        AF[sF] = (AF[sF] + cF) % jA | 0
      }
      for (; !AF[--uF];) AF.pop();
      return cF ? ++IF : AF.shift(), FF.d = AF, FF.e = IF, HA ? iu(FF, GF.precision) : FF
    }, EA.toDecimalPlaces = EA.todp = function(FF, cF) {
      var IF = this,
        KF = IF.constructor;
      return IF = new KF(IF), void 0 === FF ? IF : (WA(FF, 0, lA), void 0 === cF ? cF = KF.rounding : WA(cF, 0, 8), iu(IF, FF + Iu(IF) + 1, cF))
    }, EA.toExponential = function(FF, cF) {
      var IF, KF = this,
        sF = KF.constructor;
      return void 0 === FF ? IF = ou(KF, !0) : (WA(FF, 0, lA), void 0 === cF ? cF = sF.rounding : WA(cF, 0, 8), IF = ou(KF = iu(new sF(KF), FF + 1, cF), !0, FF + 1)), IF
    }, EA.toFixed = function(FF, cF) {
      var IF, KF, sF = this,
        AF = sF.constructor;
      return void 0 === FF ? ou(sF) : (WA(FF, 0, lA), void 0 === cF ? cF = AF.rounding : WA(cF, 0, 8), IF = ou((KF = iu(new AF(sF), FF + Iu(sF) + 1, cF)).abs(), !1, FF + Iu(KF) + 1), sF.isneg() && !sF.isZero() ? "-" + IF : IF)
    }, EA.toInteger = EA.toint = function() {
      var FF = this,
        cF = FF.constructor;
      return iu(new cF(FF), Iu(FF) + 1, cF.rounding)
    }, EA.toNumber = function() {
      return +this
    }, EA.toPower = EA.pow = function(FF) {
      var cF, IF, KF, sF, AF, uF, iF = this,
        bF = iF.constructor,
        oF = +(FF = new bF(FF));
      if (!FF.s) return new bF(yA);
      if (!(iF = new bF(iF)).s) {
        if (FF.s < 1) throw Error(OA + "Infinity");
        return iF
      }
      if (iF.eq(yA)) return iF;
      if (KF = bF.precision, FF.eq(yA)) return iu(iF, KF);
      if (uF = (cF = FF.e) >= (IF = FF.d.length - 1), AF = iF.s, uF) {
        if ((IF = oF < 0 ? -oF : oF) <= NA) {
          for (sF = new bF(yA), cF = Math.ceil(KF / 7 + 4), HA = !1; IF % 2 && ru((sF = sF.times(iF)).d, cF), 0 !== (IF = mA(IF / 2));) ru((iF = iF.times(iF)).d, cF);
          return HA = !0, FF.s < 0 ? new bF(yA).div(sF) : iu(sF, KF)
        }
      } else if (AF < 0) throw Error(OA + "NaN");
      return AF = AF < 0 && 1 & FF.d[Math.max(cF, IF)] ? -1 : 1, iF.s = 1, HA = !1, sF = FF.times(Au(iF, KF + 12)), HA = !0, (sF = cu(sF)).s = AF, sF
    }, EA.toPrecision = function(FF, cF) {
      var IF, KF, sF = this,
        AF = sF.constructor;
      return void 0 === FF ? KF = ou(sF, (IF = Iu(sF)) <= AF.toExpNeg || IF >= AF.toExpPos) : (WA(FF, 1, lA), void 0 === cF ? cF = AF.rounding : WA(cF, 0, 8), KF = ou(sF = iu(new AF(sF), FF, cF), FF <= (IF = Iu(sF)) || IF <= AF.toExpNeg, FF)), KF
    }, EA.toSignificantDigits = EA.tosd = function(FF, cF) {
      var IF = this.constructor;
      return void 0 === FF ? (FF = IF.precision, cF = IF.rounding) : (WA(FF, 1, lA), void 0 === cF ? cF = IF.rounding : WA(cF, 0, 8)), iu(new IF(this), FF, cF)
    }, EA.toString = EA.valueOf = EA.val = EA.toJSON = EA[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var FF = this,
        cF = Iu(FF),
        IF = FF.constructor;
      return ou(FF, cF <= IF.toExpNeg || cF >= IF.toExpPos)
    };
    var Fu = function() {
      function FF(FF, cF) {
        var IF, KF = 0,
          sF = FF.length;
        for (FF = FF.slice(); sF--;) IF = FF[sF] * cF + KF, FF[sF] = IF % jA | 0, KF = IF / jA | 0;
        return KF && FF.unshift(KF), FF
      }

      function cF(FF, cF, IF, KF) {
        var sF, AF;
        if (IF != KF) AF = IF > KF ? 1 : -1;
        else
          for (sF = AF = 0; sF < IF; sF++)
            if (FF[sF] != cF[sF]) {
              AF = FF[sF] > cF[sF] ? 1 : -1;
              break
            } return AF
      }

      function IF(FF, cF, IF) {
        for (var KF = 0; IF--;) FF[IF] -= KF, KF = FF[IF] < cF[IF] ? 1 : 0, FF[IF] = KF * jA + FF[IF] - cF[IF];
        for (; !FF[0] && FF.length > 1;) FF.shift()
      }
      return function(KF, sF, AF, uF) {
        var iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF = KF.constructor,
          DF = KF.s == sF.s ? 1 : -1,
          LF = KF.d,
          CF = sF.d;
        if (!KF.s) return new eF(KF);
        if (!sF.s) throw Error(OA + "Division by zero");
        for (bF = KF.e - sF.e, fF = CF.length, RF = LF.length, YF = (QF = new eF(DF)).d = [], oF = 0; CF[oF] == (LF[oF] || 0);) ++oF;
        if (CF[oF] > (LF[oF] || 0) && --bF, (SF = null == AF ? AF = eF.precision : uF ? AF + (Iu(KF) - Iu(sF)) + 1 : AF) < 0) return new eF(0);
        if (SF = SF / 7 + 2 | 0, oF = 0, 1 == fF)
          for (rF = 0, CF = CF[0], SF++;
            (oF < RF || rF) && SF--; oF++) VF = rF * jA + (LF[oF] || 0), YF[oF] = VF / CF | 0, rF = VF % CF | 0;
        else {
          for ((rF = jA / (CF[0] + 1) | 0) > 1 && (CF = FF(CF, rF), LF = FF(LF, rF), fF = CF.length, RF = LF.length), tF = fF, BF = (zF = LF.slice(0, fF)).length; BF < fF;) zF[BF++] = 0;
          (MF = CF.slice()).unshift(0), pF = CF[0], CF[1] >= jA / 2 && ++pF;
          do {
            rF = 0, (iF = cF(CF, zF, fF, BF)) < 0 ? (JF = zF[0], fF != BF && (JF = JF * jA + (zF[1] || 0)), (rF = JF / pF | 0) > 1 ? (rF >= jA && (rF = jA - 1), 1 == (iF = cF(GF = FF(CF, rF), zF, kF = GF.length, BF = zF.length)) && (rF--, IF(GF, fF < kF ? MF : CF, kF))) : (0 == rF && (iF = rF = 1), GF = CF.slice()), (kF = GF.length) < BF && GF.unshift(0), IF(zF, GF, BF), -1 == iF && (iF = cF(CF, zF, fF, BF = zF.length)) < 1 && (rF++, IF(zF, fF < BF ? MF : CF, BF)), BF = zF.length) : 0 === iF && (rF++, zF = [0]), YF[oF++] = rF, iF && zF[0] ? zF[BF++] = LF[tF] || 0 : (zF = [LF[tF]], BF = 1)
          } while ((tF++ < RF || void 0 !== zF[0]) && SF--)
        }
        return YF[0] || YF.shift(), QF.e = bF, iu(QF, uF ? AF + Iu(QF) + 1 : AF)
      }
    }();

    function cu(FF, cF) {
      var IF, KF, sF, AF, uF, iF = 0,
        bF = 0,
        oF = FF.constructor,
        rF = oF.precision;
      if (Iu(FF) > 16) throw Error(hA + Iu(FF));
      if (!FF.s) return new oF(yA);
      for (null == cF ? (HA = !1, uF = rF) : uF = cF, AF = new oF(.03125); FF.abs().gte(.1);) FF = FF.times(AF), bF += 5;
      for (uF += Math.log(nA(2, bF)) / Math.LN10 * 2 + 5 | 0, IF = KF = sF = new oF(yA), oF.precision = uF;;) {
        if (KF = iu(KF.times(FF), uF), IF = IF.times(++iF), vA((AF = sF.plus(Fu(KF, IF, uF))).d).slice(0, uF) === vA(sF.d).slice(0, uF)) {
          for (; bF--;) sF = iu(sF.times(sF), uF);
          return oF.precision = rF, null == cF ? (HA = !0, iu(sF, rF)) : sF
        }
        sF = AF
      }
    }

    function Iu(FF) {
      for (var cF = 7 * FF.e, IF = FF.d[0]; IF >= 10; IF /= 10) cF++;
      return cF
    }

    function Ku(FF, cF, IF) {
      if (cF > FF.LN10.sd()) throw HA = !0, IF && (FF.precision = IF), Error(OA + "LN10 precision limit exceeded");
      return iu(new FF(FF.LN10), cF)
    }

    function su(FF) {
      for (var cF = ""; FF--;) cF += "0";
      return cF
    }

    function Au(FF, cF) {
      var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF = 1,
        kF = FF,
        QF = kF.d,
        YF = kF.constructor,
        zF = YF.precision;
      if (kF.s < 1) throw Error(OA + (kF.s ? "NaN" : "-Infinity"));
      if (kF.eq(yA)) return new YF(0);
      if (null == cF ? (HA = !1, oF = zF) : oF = cF, kF.eq(10)) return null == cF && (HA = !0), Ku(YF, oF);
      if (oF += 10, YF.precision = oF, KF = (IF = vA(QF)).charAt(0), AF = Iu(kF), !(Math.abs(AF) < 15e14)) return bF = Ku(YF, oF + 2, zF).times(AF + ""), kF = Au(new YF(KF + "." + IF.slice(1)), oF - 10).plus(bF), YF.precision = zF, null == cF ? (HA = !0, iu(kF, zF)) : kF;
      for (; KF < 7 && 1 != KF || 1 == KF && IF.charAt(1) > 3;) KF = (IF = vA((kF = kF.times(FF)).d)).charAt(0), GF++;
      for (AF = Iu(kF), KF > 1 ? (kF = new YF("0." + IF), AF++) : kF = new YF(KF + "." + IF.slice(1)), iF = uF = kF = Fu(kF.minus(yA), kF.plus(yA), oF), rF = iu(kF.times(kF), oF), sF = 3;;) {
        if (uF = iu(uF.times(rF), oF), vA((bF = iF.plus(Fu(uF, new YF(sF), oF))).d).slice(0, oF) === vA(iF.d).slice(0, oF)) return iF = iF.times(2), 0 !== AF && (iF = iF.plus(Ku(YF, oF + 2, zF).times(AF + ""))), iF = Fu(iF, new YF(GF), oF), YF.precision = zF, null == cF ? (HA = !0, iu(iF, zF)) : iF;
        iF = bF, sF += 2
      }
    }

    function uu(FF, cF) {
      var IF, KF, sF;
      for ((IF = cF.indexOf(".")) > -1 && (cF = cF.replace(".", "")), (KF = cF.search(/e/i)) > 0 ? (IF < 0 && (IF = KF), IF += +cF.slice(KF + 1), cF = cF.substring(0, KF)) : IF < 0 && (IF = cF.length), KF = 0; 48 === cF.charCodeAt(KF);) ++KF;
      for (sF = cF.length; 48 === cF.charCodeAt(sF - 1);) --sF;
      if (cF = cF.slice(KF, sF)) {
        if (sF -= KF, IF = IF - KF - 1, FF.e = mA(IF / 7), FF.d = [], KF = (IF + 1) % 7, IF < 0 && (KF += 7), KF < sF) {
          for (KF && FF.d.push(+cF.slice(0, KF)), sF -= 7; KF < sF;) FF.d.push(+cF.slice(KF, KF += 7));
          KF = 7 - (cF = cF.slice(KF)).length
        } else KF -= sF;
        for (; KF--;) cF += "0";
        if (FF.d.push(+cF), HA && (FF.e > wA || FF.e < -wA)) throw Error(hA + IF)
      } else FF.s = 0, FF.e = 0, FF.d = [0];
      return FF
    }

    function iu(FF, cF, IF) {
      var KF, sF, AF, uF, iF, bF, oF, rF, GF = FF.d;
      for (uF = 1, AF = GF[0]; AF >= 10; AF /= 10) uF++;
      if ((KF = cF - uF) < 0) KF += 7, sF = cF, oF = GF[rF = 0];
      else {
        if ((rF = Math.ceil((KF + 1) / 7)) >= (AF = GF.length)) return FF;
        for (oF = AF = GF[rF], uF = 1; AF >= 10; AF /= 10) uF++;
        sF = (KF %= 7) - 7 + uF
      }
      if (void 0 !== IF && (iF = oF / (AF = nA(10, uF - sF - 1)) % 10 | 0, bF = cF < 0 || void 0 !== GF[rF + 1] || oF % AF, bF = IF < 4 ? (iF || bF) && (0 == IF || IF == (FF.s < 0 ? 3 : 2)) : iF > 5 || 5 == iF && (4 == IF || bF || 6 == IF && (KF > 0 ? sF > 0 ? oF / nA(10, uF - sF) : 0 : GF[rF - 1]) % 10 & 1 || IF == (FF.s < 0 ? 8 : 7))), cF < 1 || !GF[0]) return bF ? (AF = Iu(FF), GF.length = 1, cF = cF - AF - 1, GF[0] = nA(10, (7 - cF % 7) % 7), FF.e = mA(-cF / 7) || 0) : (GF.length = 1, GF[0] = FF.e = FF.s = 0), FF;
      if (0 == KF ? (GF.length = rF, AF = 1, rF--) : (GF.length = rF + 1, AF = nA(10, 7 - KF), GF[rF] = sF > 0 ? (oF / nA(10, uF - sF) % nA(10, sF) | 0) * AF : 0), bF)
        for (;;) {
          if (0 == rF) {
            (GF[0] += AF) == jA && (GF[0] = 1, ++FF.e);
            break
          }
          if (GF[rF] += AF, GF[rF] != jA) break;
          GF[rF--] = 0, AF = 1
        }
      for (KF = GF.length; 0 === GF[--KF];) GF.pop();
      if (HA && (FF.e > wA || FF.e < -wA)) throw Error(hA + Iu(FF));
      return FF
    }

    function bu(FF, cF) {
      var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF = FF.constructor,
        QF = kF.precision;
      if (!FF.s || !cF.s) return cF.s ? cF.s = -cF.s : cF = new kF(FF), HA ? iu(cF, QF) : cF;
      if (bF = FF.d, GF = cF.d, KF = cF.e, oF = FF.e, bF = bF.slice(), uF = oF - KF) {
        for ((rF = uF < 0) ? (IF = bF, uF = -uF, iF = GF.length) : (IF = GF, KF = oF, iF = bF.length), uF > (sF = Math.max(Math.ceil(QF / 7), iF) + 2) && (uF = sF, IF.length = 1), IF.reverse(), sF = uF; sF--;) IF.push(0);
        IF.reverse()
      } else {
        for ((rF = (sF = bF.length) < (iF = GF.length)) && (iF = sF), sF = 0; sF < iF; sF++)
          if (bF[sF] != GF[sF]) {
            rF = bF[sF] < GF[sF];
            break
          } uF = 0
      }
      for (rF && (IF = bF, bF = GF, GF = IF, cF.s = -cF.s), iF = bF.length, sF = GF.length - iF; sF > 0; --sF) bF[iF++] = 0;
      for (sF = GF.length; sF > uF;) {
        if (bF[--sF] < GF[sF]) {
          for (AF = sF; AF && 0 === bF[--AF];) bF[AF] = jA - 1;
          --bF[AF], bF[sF] += jA
        }
        bF[sF] -= GF[sF]
      }
      for (; 0 === bF[--iF];) bF.pop();
      for (; 0 === bF[0]; bF.shift()) --KF;
      return bF[0] ? (cF.d = bF, cF.e = KF, HA ? iu(cF, QF) : cF) : new kF(0)
    }

    function ou(FF, cF, IF) {
      var KF, sF = Iu(FF),
        AF = vA(FF.d),
        uF = AF.length;
      return cF ? (IF && (KF = IF - uF) > 0 ? AF = AF.charAt(0) + "." + AF.slice(1) + su(KF) : uF > 1 && (AF = AF.charAt(0) + "." + AF.slice(1)), AF = AF + (sF < 0 ? "e" : "e+") + sF) : sF < 0 ? (AF = "0." + su(-sF - 1) + AF, IF && (KF = IF - uF) > 0 && (AF += su(KF))) : sF >= uF ? (AF += su(sF + 1 - uF), IF && (KF = IF - sF - 1) > 0 && (AF = AF + "." + su(KF))) : ((KF = sF + 1) < uF && (AF = AF.slice(0, KF) + "." + AF.slice(KF)), IF && (KF = IF - uF) > 0 && (sF + 1 === uF && (AF += "."), AF += su(KF))), FF.s < 0 ? "-" + AF : AF
    }

    function ru(FF, cF) {
      if (FF.length > cF) return FF.length = cF, !0
    }

    function Gu(FF) {
      if (!FF || "object" !== typeof FF) throw Error(OA + "Object expected");
      var cF, IF, KF, sF = ["precision", 1, lA, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (cF = 0; cF < sF.length; cF += 3)
        if (void 0 !== (KF = FF[IF = sF[cF]])) {
          if (!(mA(KF) === KF && KF >= sF[cF + 1] && KF <= sF[cF + 2])) throw Error(UA + IF + ": " + KF);
          this[IF] = KF
        } if (void 0 !== (KF = FF[IF = "LN10"])) {
        if (KF != Math.LN10) throw Error(UA + IF + ": " + KF);
        this[IF] = new this(KF)
      }
      return this
    }
    var ku = function FF(cF) {
      var IF, KF, sF;

      function AF(FF) {
        var cF = this;
        if (!(cF instanceof AF)) return new AF(FF);
        if (cF.constructor = AF, FF instanceof AF) return cF.s = FF.s, cF.e = FF.e, void(cF.d = (FF = FF.d) ? FF.slice() : FF);
        if ("number" === typeof FF) {
          if (0 * FF !== 0) throw Error(UA + FF);
          if (FF > 0) cF.s = 1;
          else {
            if (!(FF < 0)) return cF.s = 0, cF.e = 0, void(cF.d = [0]);
            FF = -FF, cF.s = -1
          }
          return FF === ~~FF && FF < 1e7 ? (cF.e = 0, void(cF.d = [FF])) : uu(cF, FF.toString())
        }
        if ("string" !== typeof FF) throw Error(UA + FF);
        if (45 === FF.charCodeAt(0) ? (FF = FF.slice(1), cF.s = -1) : cF.s = 1, !ZA.test(FF)) throw Error(UA + FF);
        uu(cF, FF)
      }
      if (AF.prototype = EA, AF.ROUND_UP = 0, AF.ROUND_DOWN = 1, AF.ROUND_CEIL = 2, AF.ROUND_FLOOR = 3, AF.ROUND_HALF_UP = 4, AF.ROUND_HALF_DOWN = 5, AF.ROUND_HALF_EVEN = 6, AF.ROUND_HALF_CEIL = 7, AF.ROUND_HALF_FLOOR = 8, AF.clone = FF, AF.config = AF.set = Gu, void 0 === cF && (cF = {}), cF)
        for (sF = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], IF = 0; IF < sF.length;) cF.hasOwnProperty(KF = sF[IF++]) || (cF[KF] = this[KF]);
      return AF.config(cF), AF
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    yA = new ku(1);
    var Qu;
    ! function(FF) {
      FF.AED = "aed", FF.AFN = "afn", FF.ALL = "all", FF.AMD = "amd", FF.ANG = "ang", FF.AOA = "aoa", FF.ARS = "ars", FF.AUD = "aud", FF.AWG = "awg", FF.AZN = "azn", FF.BAM = "bam", FF.BBD = "bbd", FF.BDT = "bdt", FF.BGN = "bgn", FF.BHD = "bhd", FF.BIF = "bif", FF.BMD = "bmd", FF.BND = "bnd", FF.BOB = "bob", FF.BOV = "bov", FF.BRL = "brl", FF.BSD = "bsd", FF.BTN = "btn", FF.BWP = "bwp", FF.BYN = "byn", FF.BYR = "byr", FF.BZD = "bzd", FF.CAD = "cad", FF.CDF = "cdf", FF.CHE = "che", FF.CHF = "chf", FF.CHW = "chw", FF.CLF = "clf", FF.CLP = "clp", FF.CNY = "cny", FF.COP = "cop", FF.COU = "cou", FF.CRC = "crc", FF.CUC = "cuc", FF.CUP = "cup", FF.CVE = "cve", FF.CZK = "czk", FF.DJF = "djf", FF.DKK = "dkk", FF.DOP = "dop", FF.DZD = "dzd", FF.EGP = "egp", FF.ERN = "ern", FF.ETB = "etb", FF.EUR = "eur", FF.FJD = "fjd", FF.FKP = "fkp", FF.GBP = "gbp", FF.GEL = "gel", FF.GHS = "ghs", FF.GIP = "gip", FF.GMD = "gmd", FF.GNF = "gnf", FF.GTQ = "gtq", FF.GYD = "gyd", FF.HKD = "hkd", FF.HNL = "hnl", FF.HRK = "hrk", FF.HTG = "htg", FF.HUF = "huf", FF.IDR = "idr", FF.ILS = "ils", FF.INR = "inr", FF.IQD = "iqd", FF.IRR = "irr", FF.ISK = "isk", FF.JMD = "jmd", FF.JOD = "jod", FF.JPY = "jpy", FF.KES = "kes", FF.KGS = "kgs", FF.KHR = "khr", FF.KMF = "kmf", FF.KPW = "kpw", FF.KRW = "krw", FF.KWD = "kwd", FF.KYD = "kyd", FF.KZT = "kzt", FF.LAK = "lak", FF.LBP = "lbp", FF.LKR = "lkr", FF.LRD = "lrd", FF.LSL = "lsl", FF.LTL = "ltl", FF.LVL = "lvl", FF.LYD = "lyd", FF.MAD = "mad", FF.MDL = "mdl", FF.MGA = "mga", FF.MKD = "mkd", FF.MMK = "mmk", FF.MNT = "mnt", FF.MOP = "mop", FF.MRO = "mro", FF.MUR = "mur", FF.MVR = "mvr", FF.MWK = "mwk", FF.MXN = "mxn", FF.MXV = "mxv", FF.MYR = "myr", FF.MZN = "mzn", FF.NAD = "nad", FF.NGN = "ngn", FF.NIO = "nio", FF.NOK = "nok", FF.NPR = "npr", FF.NZD = "nzd", FF.OMR = "omr", FF.PAB = "pab", FF.PEN = "pen", FF.PGK = "pgk", FF.PHP = "php", FF.PKR = "pkr", FF.PLN = "pln", FF.PYG = "pyg", FF.QAR = "qar", FF.RON = "ron", FF.RSD = "rsd", FF.RUB = "rub", FF.RWF = "rwf", FF.SAR = "sar", FF.SBD = "sbd", FF.SCR = "scr", FF.SDG = "sdg", FF.SEK = "sek", FF.SGD = "sgd", FF.SHP = "shp", FF.SLL = "sll", FF.SOS = "sos", FF.SRD = "srd", FF.SSP = "ssp", FF.STD = "std", FF.SVC = "svc", FF.SYP = "syp", FF.SZL = "szl", FF.THB = "thb", FF.TJS = "tjs", FF.TMT = "tmt", FF.TND = "tnd", FF.TOP = "top", FF.TRY = "try", FF.TTD = "ttd", FF.TWD = "twd", FF.TZS = "tzs", FF.UAH = "uah", FF.UGX = "ugx", FF.USD = "usd", FF.USN = "usn", FF.USS = "uss", FF.UYI = "uyi", FF.UYU = "uyu", FF.UZS = "uzs", FF.VEF = "vef", FF.VND = "vnd", FF.VUV = "vuv", FF.WST = "wst", FF.XAF = "xaf", FF.XAG = "xag", FF.XAU = "xau", FF.XBA = "xba", FF.XBB = "xbb", FF.XBC = "xbc", FF.XBD = "xbd", FF.XCD = "xcd", FF.XDR = "xdr", FF.XFU = "xfu", FF.XOF = "xof", FF.XPD = "xpd", FF.XPF = "xpf", FF.XPT = "xpt", FF.XSU = "xsu", FF.XTS = "xts", FF.XUA = "xua", FF.YER = "yer", FF.ZAR = "zar", FF.ZMW = "zmw", FF.ZWL = "zwl"
    }(Qu || (Qu = {}));
    Qu.AED, Qu.AFN, Qu.ALL, Qu.AMD, Qu.ANG, Qu.AOA, Qu.ARS, Qu.AUD, Qu.AWG, Qu.AZN, Qu.BAM, Qu.BBD, Qu.BDT, Qu.BGN, Qu.BHD, Qu.BIF, Qu.BMD, Qu.BND, Qu.BOB, Qu.BOV, Qu.BRL, Qu.BSD, Qu.BTN, Qu.BWP, Qu.BYR, Qu.BYN, Qu.BZD, Qu.CAD, Qu.CDF, Qu.CHE, Qu.CHF, Qu.CHW, Qu.CLF, Qu.CLP, Qu.CNY, Qu.COP, Qu.COU, Qu.CRC, Qu.CUC, Qu.CUP, Qu.CVE, Qu.CZK, Qu.DJF, Qu.DKK, Qu.DOP, Qu.DZD, Qu.EGP, Qu.ERN, Qu.ETB, Qu.EUR, Qu.FJD, Qu.FKP, Qu.GBP, Qu.GEL, Qu.GHS, Qu.GIP, Qu.GMD, Qu.GNF, Qu.GTQ, Qu.GYD, Qu.HKD, Qu.HNL, Qu.HRK, Qu.HTG, Qu.HUF, Qu.IDR, Qu.ILS, Qu.INR, Qu.IQD, Qu.IRR, Qu.ISK, Qu.JMD, Qu.JOD, Qu.JPY, Qu.KES, Qu.KGS, Qu.KHR, Qu.KMF, Qu.KPW, Qu.KRW, Qu.KWD, Qu.KYD, Qu.KZT, Qu.LAK, Qu.LBP, Qu.LKR, Qu.LRD, Qu.LSL, Qu.LTL, Qu.LVL, Qu.LYD, Qu.MAD, Qu.MDL, Qu.MGA, Qu.MKD, Qu.MMK, Qu.MNT, Qu.MOP, Qu.MRO, Qu.MUR, Qu.MVR, Qu.MWK, Qu.MXN, Qu.MXV, Qu.MYR, Qu.MZN, Qu.NAD, Qu.NGN, Qu.NIO, Qu.NOK, Qu.NPR, Qu.NZD, Qu.OMR, Qu.PAB, Qu.PEN, Qu.PGK, Qu.PHP, Qu.PKR, Qu.PLN, Qu.PYG, Qu.QAR, Qu.RON, Qu.RSD, Qu.RUB, Qu.RWF, Qu.SAR, Qu.SBD, Qu.SCR, Qu.SDG, Qu.SEK, Qu.SGD, Qu.SHP, Qu.SLL, Qu.SOS, Qu.SRD, Qu.SSP, Qu.STD, Qu.SVC, Qu.SYP, Qu.SZL, Qu.THB, Qu.TJS, Qu.TMT, Qu.TND, Qu.TOP, Qu.TRY, Qu.TTD, Qu.TWD, Qu.TZS, Qu.UAH, Qu.UGX, Qu.USD, Qu.USN, Qu.USS, Qu.UYI, Qu.UYU, Qu.UZS, Qu.VEF, Qu.VND, Qu.VUV, Qu.WST, Qu.XAF, Qu.XAG, Qu.XAU, Qu.XBA, Qu.XBB, Qu.XBC, Qu.XBD, Qu.XCD, Qu.XDR, Qu.XFU, Qu.XOF, Qu.XPD, Qu.XPF, Qu.XPT, Qu.XSU, Qu.XTS, Qu.XUA, Qu.YER, Qu.ZAR, Qu.ZMW, Qu.ZWL;
    var Yu, zu = {
      exports: {}
    };
    Yu || (Yu = 1, function(FF, cF) {
      var IF = "__lodash_hash_undefined__",
        KF = 9007199254740991,
        AF = "[object Arguments]",
        uF = "[object Array]",
        iF = "[object Boolean]",
        bF = "[object Date]",
        oF = "[object Error]",
        rF = "[object Function]",
        GF = "[object Map]",
        kF = "[object Number]",
        QF = "[object Object]",
        YF = "[object Promise]",
        zF = "[object RegExp]",
        BF = "[object Set]",
        JF = "[object String]",
        SF = "[object Symbol]",
        VF = "[object WeakMap]",
        tF = "[object ArrayBuffer]",
        RF = "[object DataView]",
        pF = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        fF = /^\w*$/,
        MF = /^\./,
        eF = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        DF = /\\(\\)?/g,
        LF = /^\[object .+?Constructor\]$/,
        CF = /^(?:0|[1-9]\d*)$/,
        xF = {};
      xF["[object Float32Array]"] = xF["[object Float64Array]"] = xF["[object Int8Array]"] = xF["[object Int16Array]"] = xF["[object Int32Array]"] = xF["[object Uint8Array]"] = xF["[object Uint8ClampedArray]"] = xF["[object Uint16Array]"] = xF["[object Uint32Array]"] = !0, xF[AF] = xF[uF] = xF[tF] = xF[iF] = xF[RF] = xF[bF] = xF[oF] = xF[rF] = xF[GF] = xF[kF] = xF[QF] = xF[zF] = xF[BF] = xF[JF] = xF[VF] = !1;
      var aF = "object" == typeof sF && sF && sF.Object === Object && sF,
        qF = "object" == typeof self && self && self.Object === Object && self,
        PF = aF || qF || Function("return this")(),
        TF = cF && !cF.nodeType && cF,
        dF = TF && FF && !FF.nodeType && FF,
        XF = dF && dF.exports === TF && aF.process,
        yF = function() {
          try {
            return XF && XF.binding("util")
          } catch (FF) {}
        }(),
        lF = yF && yF.isTypedArray;

      function HF(FF, cF) {
        for (var IF = -1, KF = FF ? FF.length : 0; ++IF < KF && !1 !== cF(FF[IF], IF, FF););
        return FF
      }

      function OF(FF, cF) {
        for (var IF = -1, KF = FF ? FF.length : 0; ++IF < KF;)
          if (cF(FF[IF], IF, FF)) return !0;
        return !1
      }

      function UF(FF) {
        var cF = !1;
        if (null != FF && "function" != typeof FF.toString) try {
          cF = !!(FF + "")
        } catch (IF) {}
        return cF
      }

      function hF(FF) {
        var cF = -1,
          IF = Array(FF.size);
        return FF.forEach((function(FF, KF) {
          IF[++cF] = [KF, FF]
        })), IF
      }

      function mF(FF, cF) {
        return function(IF) {
          return FF(cF(IF))
        }
      }

      function nF(FF) {
        var cF = -1,
          IF = Array(FF.size);
        return FF.forEach((function(FF) {
          IF[++cF] = FF
        })), IF
      }
      var ZF = Array.prototype,
        jF = Function.prototype,
        NF = Object.prototype,
        wF = PF["__core-js_shared__"],
        EF = function() {
          var FF = /[^.]+$/.exec(wF && wF.keys && wF.keys.IE_PROTO || "");
          return FF ? "Symbol(src)_1." + FF : ""
        }(),
        gF = jF.toString,
        WF = NF.hasOwnProperty,
        vF = NF.toString,
        Fc = RegExp("^" + gF.call(WF).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        cc = PF.Symbol,
        Ic = PF.Uint8Array,
        Kc = mF(Object.getPrototypeOf, Object),
        sc = Object.create,
        Ac = NF.propertyIsEnumerable,
        uc = ZF.splice,
        ic = mF(Object.keys, Object),
        bc = Uc(PF, "DataView"),
        oc = Uc(PF, "Map"),
        rc = Uc(PF, "Promise"),
        Gc = Uc(PF, "Set"),
        kc = Uc(PF, "WeakMap"),
        Qc = Uc(Object, "create"),
        Yc = Ec(bc),
        zc = Ec(oc),
        Bc = Ec(rc),
        Jc = Ec(Gc),
        Sc = Ec(kc),
        Vc = cc ? cc.prototype : void 0,
        tc = Vc ? Vc.valueOf : void 0,
        Rc = Vc ? Vc.toString : void 0;

      function pc(FF) {
        var cF = -1,
          IF = FF ? FF.length : 0;
        for (this.clear(); ++cF < IF;) {
          var KF = FF[cF];
          this.set(KF[0], KF[1])
        }
      }

      function fc(FF) {
        var cF = -1,
          IF = FF ? FF.length : 0;
        for (this.clear(); ++cF < IF;) {
          var KF = FF[cF];
          this.set(KF[0], KF[1])
        }
      }

      function Mc(FF) {
        var cF = -1,
          IF = FF ? FF.length : 0;
        for (this.clear(); ++cF < IF;) {
          var KF = FF[cF];
          this.set(KF[0], KF[1])
        }
      }

      function ec(FF) {
        var cF = -1,
          IF = FF ? FF.length : 0;
        for (this.__data__ = new Mc; ++cF < IF;) this.add(FF[cF])
      }

      function Dc(FF) {
        this.__data__ = new fc(FF)
      }

      function Lc(FF, cF) {
        var IF = FI(FF) || vc(FF) ? function(FF, cF) {
            for (var IF = -1, KF = Array(FF); ++IF < FF;) KF[IF] = cF(IF);
            return KF
          }(FF.length, String) : [],
          KF = IF.length,
          sF = !!KF;
        for (var AF in FF) !WF.call(FF, AF) || sF && ("length" == AF || mc(AF, KF)) || IF.push(AF);
        return IF
      }

      function Cc(FF, cF) {
        for (var IF = FF.length; IF--;)
          if (Wc(FF[IF][0], cF)) return IF;
        return -1
      }
      pc.prototype.clear = function() {
        this.__data__ = Qc ? Qc(null) : {}
      }, pc.prototype.delete = function(FF) {
        return this.has(FF) && delete this.__data__[FF]
      }, pc.prototype.get = function(FF) {
        var cF = this.__data__;
        if (Qc) {
          var KF = cF[FF];
          return KF === IF ? void 0 : KF
        }
        return WF.call(cF, FF) ? cF[FF] : void 0
      }, pc.prototype.has = function(FF) {
        var cF = this.__data__;
        return Qc ? void 0 !== cF[FF] : WF.call(cF, FF)
      }, pc.prototype.set = function(FF, cF) {
        return this.__data__[FF] = Qc && void 0 === cF ? IF : cF, this
      }, fc.prototype.clear = function() {
        this.__data__ = []
      }, fc.prototype.delete = function(FF) {
        var cF = this.__data__,
          IF = Cc(cF, FF);
        return !(IF < 0) && (IF == cF.length - 1 ? cF.pop() : uc.call(cF, IF, 1), !0)
      }, fc.prototype.get = function(FF) {
        var cF = this.__data__,
          IF = Cc(cF, FF);
        return IF < 0 ? void 0 : cF[IF][1]
      }, fc.prototype.has = function(FF) {
        return Cc(this.__data__, FF) > -1
      }, fc.prototype.set = function(FF, cF) {
        var IF = this.__data__,
          KF = Cc(IF, FF);
        return KF < 0 ? IF.push([FF, cF]) : IF[KF][1] = cF, this
      }, Mc.prototype.clear = function() {
        this.__data__ = {
          hash: new pc,
          map: new(oc || fc),
          string: new pc
        }
      }, Mc.prototype.delete = function(FF) {
        return Oc(this, FF).delete(FF)
      }, Mc.prototype.get = function(FF) {
        return Oc(this, FF).get(FF)
      }, Mc.prototype.has = function(FF) {
        return Oc(this, FF).has(FF)
      }, Mc.prototype.set = function(FF, cF) {
        return Oc(this, FF).set(FF, cF), this
      }, ec.prototype.add = ec.prototype.push = function(FF) {
        return this.__data__.set(FF, IF), this
      }, ec.prototype.has = function(FF) {
        return this.__data__.has(FF)
      }, Dc.prototype.clear = function() {
        this.__data__ = new fc
      }, Dc.prototype.delete = function(FF) {
        return this.__data__.delete(FF)
      }, Dc.prototype.get = function(FF) {
        return this.__data__.get(FF)
      }, Dc.prototype.has = function(FF) {
        return this.__data__.has(FF)
      }, Dc.prototype.set = function(FF, cF) {
        var IF = this.__data__;
        if (IF instanceof fc) {
          var KF = IF.__data__;
          if (!oc || KF.length < 199) return KF.push([FF, cF]), this;
          IF = this.__data__ = new Mc(KF)
        }
        return IF.set(FF, cF), this
      };
      var xc = function(FF, cF, IF) {
        for (var KF = -1, sF = Object(FF), AF = IF(FF), uF = AF.length; uF--;) {
          var iF = AF[++KF];
          if (!1 === cF(sF[iF], iF, sF)) break
        }
        return FF
      };

      function ac(FF, cF) {
        return FF && xc(FF, cF, oI)
      }

      function qc(FF, cF) {
        for (var IF = 0, KF = (cF = nc(cF, FF) ? [cF] : lc(cF)).length; null != FF && IF < KF;) FF = FF[wc(cF[IF++])];
        return IF && IF == KF ? FF : void 0
      }

      function Pc(FF, cF) {
        return null != FF && cF in Object(FF)
      }

      function Tc(FF, cF, IF, KF, sF) {
        return FF === cF || (null == FF || null == cF || !sI(FF) && !AI(cF) ? FF !== FF && cF !== cF : function(FF, cF, IF, KF, sF, rF) {
          var YF = FI(FF),
            VF = FI(cF),
            pF = uF,
            fF = uF;
          YF || (pF = (pF = hc(FF)) == AF ? QF : pF), VF || (fF = (fF = hc(cF)) == AF ? QF : fF);
          var MF = pF == QF && !UF(FF),
            eF = fF == QF && !UF(cF),
            DF = pF == fF;
          if (DF && !MF) return rF || (rF = new Dc), YF || bI(FF) ? Hc(FF, cF, IF, KF, sF, rF) : function(FF, cF, IF, KF, sF, AF, uF) {
            switch (IF) {
              case RF:
                if (FF.byteLength != cF.byteLength || FF.byteOffset != cF.byteOffset) return !1;
                FF = FF.buffer, cF = cF.buffer;
              case tF:
                return !(FF.byteLength != cF.byteLength || !KF(new Ic(FF), new Ic(cF)));
              case iF:
              case bF:
              case kF:
                return Wc(+FF, +cF);
              case oF:
                return FF.name == cF.name && FF.message == cF.message;
              case zF:
              case JF:
                return FF == cF + "";
              case GF:
                var rF = hF;
              case BF:
                var QF = 2 & AF;
                if (rF || (rF = nF), FF.size != cF.size && !QF) return !1;
                var YF = uF.get(FF);
                if (YF) return YF == cF;
                AF |= 1, uF.set(FF, cF);
                var VF = Hc(rF(FF), rF(cF), KF, sF, AF, uF);
                return uF.delete(FF), VF;
              case SF:
                if (tc) return tc.call(FF) == tc.call(cF)
            }
            return !1
          }(FF, cF, pF, IF, KF, sF, rF);
          if (!(2 & sF)) {
            var LF = MF && WF.call(FF, "__wrapped__"),
              CF = eF && WF.call(cF, "__wrapped__");
            if (LF || CF) {
              var xF = LF ? FF.value() : FF,
                aF = CF ? cF.value() : cF;
              return rF || (rF = new Dc), IF(xF, aF, KF, sF, rF)
            }
          }
          return !!DF && (rF || (rF = new Dc), function(FF, cF, IF, KF, sF, AF) {
            var uF = 2 & sF,
              iF = oI(FF),
              bF = iF.length,
              oF = oI(cF),
              rF = oF.length;
            if (bF != rF && !uF) return !1;
            for (var GF = bF; GF--;) {
              var kF = iF[GF];
              if (!(uF ? kF in cF : WF.call(cF, kF))) return !1
            }
            var QF = AF.get(FF);
            if (QF && AF.get(cF)) return QF == cF;
            var YF = !0;
            AF.set(FF, cF), AF.set(cF, FF);
            for (var zF = uF; ++GF < bF;) {
              var BF = FF[kF = iF[GF]],
                JF = cF[kF];
              if (KF) var SF = uF ? KF(JF, BF, kF, cF, FF, AF) : KF(BF, JF, kF, FF, cF, AF);
              if (!(void 0 === SF ? BF === JF || IF(BF, JF, KF, sF, AF) : SF)) {
                YF = !1;
                break
              }
              zF || (zF = "constructor" == kF)
            }
            if (YF && !zF) {
              var VF = FF.constructor,
                tF = cF.constructor;
              VF == tF || !("constructor" in FF) || !("constructor" in cF) || "function" == typeof VF && VF instanceof VF && "function" == typeof tF && tF instanceof tF || (YF = !1)
            }
            return AF.delete(FF), AF.delete(cF), YF
          }(FF, cF, IF, KF, sF, rF))
        }(FF, cF, Tc, IF, KF, sF))
      }

      function dc(FF) {
        return !(!sI(FF) || (cF = FF, EF && EF in cF)) && (II(FF) || UF(FF) ? Fc : LF).test(Ec(FF));
        var cF
      }

      function Xc(FF) {
        return "function" == typeof FF ? FF : null == FF ? rI : "object" == typeof FF ? FI(FF) ? (cF = FF[0], IF = FF[1], nc(cF) && Zc(IF) ? jc(wc(cF), IF) : function(FF) {
          var KF = function(FF, cF, IF) {
            var KF = null == FF ? void 0 : qc(FF, cF);
            return void 0 === KF ? IF : KF
          }(FF, cF);
          return void 0 === KF && KF === IF ? function(FF, cF) {
            return null != FF && function(FF, cF, IF) {
              cF = nc(cF, FF) ? [cF] : lc(cF);
              for (var KF, sF = -1, AF = cF.length; ++sF < AF;) {
                var uF = wc(cF[sF]);
                if (!(KF = null != FF && IF(FF, uF))) break;
                FF = FF[uF]
              }
              return KF || !!(AF = FF ? FF.length : 0) && KI(AF) && mc(uF, AF) && (FI(FF) || vc(FF))
            }(FF, cF, Pc)
          }(FF, cF) : Tc(IF, KF, void 0, 3)
        }) : function(FF) {
          var cF = function(FF) {
            for (var cF = oI(FF), IF = cF.length; IF--;) {
              var KF = cF[IF],
                sF = FF[KF];
              cF[IF] = [KF, sF, Zc(sF)]
            }
            return cF
          }(FF);
          return 1 == cF.length && cF[0][2] ? jc(cF[0][0], cF[0][1]) : function(IF) {
            return IF === FF || function(FF, cF, IF, KF) {
              var sF = IF.length,
                AF = sF;
              if (null == FF) return !AF;
              for (FF = Object(FF); sF--;) {
                var uF = IF[sF];
                if (uF[2] ? uF[1] !== FF[uF[0]] : !(uF[0] in FF)) return !1
              }
              for (; ++sF < AF;) {
                var iF = (uF = IF[sF])[0],
                  bF = FF[iF],
                  oF = uF[1];
                if (uF[2]) {
                  if (void 0 === bF && !(iF in FF)) return !1
                } else if (!Tc(oF, bF, KF, 3, new Dc)) return !1
              }
              return !0
            }(IF, 0, cF)
          }
        }(FF) : function(FF) {
          return nc(FF) ? (cF = wc(FF), function(FF) {
            return null == FF ? void 0 : FF[cF]
          }) : function(FF) {
            return function(cF) {
              return qc(cF, FF)
            }
          }(FF);
          var cF
        }(FF);
        var cF, IF
      }

      function yc(FF) {
        if (! function(FF) {
            var cF = FF && FF.constructor,
              IF = "function" == typeof cF && cF.prototype || NF;
            return FF === IF
          }(FF)) return ic(FF);
        var cF = [];
        for (var IF in Object(FF)) WF.call(FF, IF) && "constructor" != IF && cF.push(IF);
        return cF
      }

      function lc(FF) {
        return FI(FF) ? FF : Nc(FF)
      }

      function Hc(FF, cF, IF, KF, sF, AF) {
        var uF = 2 & sF,
          iF = FF.length,
          bF = cF.length;
        if (iF != bF && !(uF && bF > iF)) return !1;
        var oF = AF.get(FF);
        if (oF && AF.get(cF)) return oF == cF;
        var rF = -1,
          GF = !0,
          kF = 1 & sF ? new ec : void 0;
        for (AF.set(FF, cF), AF.set(cF, FF); ++rF < iF;) {
          var QF = FF[rF],
            YF = cF[rF];
          if (KF) var zF = uF ? KF(YF, QF, rF, cF, FF, AF) : KF(QF, YF, rF, FF, cF, AF);
          if (void 0 !== zF) {
            if (zF) continue;
            GF = !1;
            break
          }
          if (kF) {
            if (!OF(cF, (function(FF, cF) {
                if (!kF.has(cF) && (QF === FF || IF(QF, FF, KF, sF, AF))) return kF.add(cF)
              }))) {
              GF = !1;
              break
            }
          } else if (QF !== YF && !IF(QF, YF, KF, sF, AF)) {
            GF = !1;
            break
          }
        }
        return AF.delete(FF), AF.delete(cF), GF
      }

      function Oc(FF, cF) {
        var IF = FF.__data__;
        return function(FF) {
          var cF = typeof FF;
          return "string" == cF || "number" == cF || "symbol" == cF || "boolean" == cF ? "__proto__" !== FF : null === FF
        }(cF) ? IF["string" == typeof cF ? "string" : "hash"] : IF.map
      }

      function Uc(FF, cF) {
        var IF = function(FF, cF) {
          return null == FF ? void 0 : FF[cF]
        }(FF, cF);
        return dc(IF) ? IF : void 0
      }
      var hc = function(FF) {
        return vF.call(FF)
      };

      function mc(FF, cF) {
        return !!(cF = null == cF ? KF : cF) && ("number" == typeof FF || CF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < cF
      }

      function nc(FF, cF) {
        if (FI(FF)) return !1;
        var IF = typeof FF;
        return !("number" != IF && "symbol" != IF && "boolean" != IF && null != FF && !uI(FF)) || fF.test(FF) || !pF.test(FF) || null != cF && FF in Object(cF)
      }

      function Zc(FF) {
        return FF === FF && !sI(FF)
      }

      function jc(FF, cF) {
        return function(IF) {
          return null != IF && IF[FF] === cF && (void 0 !== cF || FF in Object(IF))
        }
      }(bc && hc(new bc(new ArrayBuffer(1))) != RF || oc && hc(new oc) != GF || rc && hc(rc.resolve()) != YF || Gc && hc(new Gc) != BF || kc && hc(new kc) != VF) && (hc = function(FF) {
        var cF = vF.call(FF),
          IF = cF == QF ? FF.constructor : void 0,
          KF = IF ? Ec(IF) : void 0;
        if (KF) switch (KF) {
          case Yc:
            return RF;
          case zc:
            return GF;
          case Bc:
            return YF;
          case Jc:
            return BF;
          case Sc:
            return VF
        }
        return cF
      });
      var Nc = gc((function(FF) {
        var cF;
        FF = null == (cF = FF) ? "" : function(FF) {
          if ("string" == typeof FF) return FF;
          if (uI(FF)) return Rc ? Rc.call(FF) : "";
          var cF = FF + "";
          return "0" == cF && 1 / FF == -1 / 0 ? "-0" : cF
        }(cF);
        var IF = [];
        return MF.test(FF) && IF.push(""), FF.replace(eF, (function(FF, cF, KF, sF) {
          IF.push(KF ? sF.replace(DF, "$1") : cF || FF)
        })), IF
      }));

      function wc(FF) {
        if ("string" == typeof FF || uI(FF)) return FF;
        var cF = FF + "";
        return "0" == cF && 1 / FF == -1 / 0 ? "-0" : cF
      }

      function Ec(FF) {
        if (null != FF) {
          try {
            return gF.call(FF)
          } catch (cF) {}
          try {
            return FF + ""
          } catch (cF) {}
        }
        return ""
      }

      function gc(FF, cF) {
        if ("function" != typeof FF || cF && "function" != typeof cF) throw new TypeError("Expected a function");
        var IF = function() {
          var KF = arguments,
            sF = cF ? cF.apply(this, KF) : KF[0],
            AF = IF.cache;
          if (AF.has(sF)) return AF.get(sF);
          var uF = FF.apply(this, KF);
          return IF.cache = AF.set(sF, uF), uF
        };
        return IF.cache = new(gc.Cache || Mc), IF
      }

      function Wc(FF, cF) {
        return FF === cF || FF !== FF && cF !== cF
      }

      function vc(FF) {
        return function(FF) {
          return AI(FF) && cI(FF)
        }(FF) && WF.call(FF, "callee") && (!Ac.call(FF, "callee") || vF.call(FF) == AF)
      }
      gc.Cache = Mc;
      var FI = Array.isArray;

      function cI(FF) {
        return null != FF && KI(FF.length) && !II(FF)
      }

      function II(FF) {
        var cF = sI(FF) ? vF.call(FF) : "";
        return cF == rF || "[object GeneratorFunction]" == cF
      }

      function KI(FF) {
        return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= KF
      }

      function sI(FF) {
        var cF = typeof FF;
        return !!FF && ("object" == cF || "function" == cF)
      }

      function AI(FF) {
        return !!FF && "object" == typeof FF
      }

      function uI(FF) {
        return "symbol" == typeof FF || AI(FF) && vF.call(FF) == SF
      }
      var iI, bI = lF ? (iI = lF, function(FF) {
        return iI(FF)
      }) : function(FF) {
        return AI(FF) && KI(FF.length) && !!xF[vF.call(FF)]
      };

      function oI(FF) {
        return cI(FF) ? Lc(FF) : yc(FF)
      }

      function rI(FF) {
        return FF
      }
      FF.exports = function(FF, cF, IF) {
        var KF, sF = FI(FF) || bI(FF);
        if (cF = Xc(cF), null == IF)
          if (sF || sI(FF)) {
            var AF = FF.constructor;
            IF = sF ? FI(FF) ? new AF : [] : II(AF) && sI(KF = Kc(FF)) ? sc(KF) : {}
          } else IF = {};
        return (sF ? HF : ac)(FF, (function(FF, KF, sF) {
          return cF(IF, FF, KF, sF)
        })), IF
      }
    }(zu, zu.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: Bu
    } = KF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);