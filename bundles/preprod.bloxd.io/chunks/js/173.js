export const id = 173;
export const ids = [173];
export const modules = {
  8812: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => ks,
      g: () => ER,
      k: () => HS,
      o: () => tR
    });
    var AP = {};
    RP.r(AP), RP.d(AP, {
      d: () => FA,
      h: () => eA,
      f: () => qA,
      j: () => YA,
      l: () => aA,
      p: () => wf,
      u: () => OA,
      r: () => rA,
      x: () => jf,
      B: () => Af,
      D: () => gf,
      E: () => iA,
      H: () => WA,
      J: () => sf,
      K: () => lf,
      N: () => If,
      Q: () => mA,
      P: () => NA,
      U: () => Gf,
      Y: () => Sf
    });
    var fP = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function sP(PP) {
      return PP && PP.__esModule && Object.prototype.hasOwnProperty.call(PP, "default") ? PP.default : PP
    }
    var SP, GP = {
      exports: {}
    };
    var lP, wP, IP = (SP || (SP = 1, function(PP) {
        var JP = Object.prototype.hasOwnProperty,
          RP = "~";

        function AP() {}

        function fP(PP, JP, RP) {
          this.pg = PP, this.context = JP, this.once = RP || !1
        }

        function sP(PP, JP, AP, sP, SP) {
          if ("function" !== typeof AP) throw new TypeError("The listener must be a function");
          var GP = new fP(AP, sP || PP, SP),
            lP = RP ? RP + JP : JP;
          return PP._events[lP] ? PP._events[lP].pg ? PP._events[lP] = [PP._events[lP], GP] : PP._events[lP].push(GP) : (PP._events[lP] = GP, PP._eventsCount++), PP
        }

        function SP(PP, JP) {
          0 === --PP._eventsCount ? PP._events = new AP : delete PP._events[JP]
        }

        function GP() {
          this._events = new AP, this._eventsCount = 0
        }
        Object.create && (AP.prototype = Object.create(null), (new AP).__proto__ || (RP = !1)), GP.prototype.eventNames = function() {
          var PP, AP, fP = [];
          if (0 === this._eventsCount) return fP;
          for (AP in PP = this._events) JP.call(PP, AP) && fP.push(RP ? AP.slice(1) : AP);
          return Object.getOwnPropertySymbols ? fP.concat(Object.getOwnPropertySymbols(PP)) : fP
        }, GP.prototype.listeners = function(PP) {
          var JP = RP ? RP + PP : PP,
            AP = this._events[JP];
          if (!AP) return [];
          if (AP.pg) return [AP.pg];
          for (var fP = 0, sP = AP.length, SP = new Array(sP); fP < sP; fP++) SP[fP] = AP[fP].pg;
          return SP
        }, GP.prototype.listenerCount = function(PP) {
          var JP = RP ? RP + PP : PP,
            AP = this._events[JP];
          return AP ? AP.pg ? 1 : AP.length : 0
        }, GP.prototype.emit = function(PP, JP, AP, fP, sP, SP) {
          var GP = RP ? RP + PP : PP;
          if (!this._events[GP]) return !1;
          var lP, wP, IP = this._events[GP],
            gP = arguments.length;
          if (IP.pg) {
            switch (IP.once && this.removeListener(PP, IP.pg, void 0, !0), gP) {
              case 1:
                return IP.pg.call(IP.context), !0;
              case 2:
                return IP.pg.call(IP.context, JP), !0;
              case 3:
                return IP.pg.call(IP.context, JP, AP), !0;
              case 4:
                return IP.pg.call(IP.context, JP, AP, fP), !0;
              case 5:
                return IP.pg.call(IP.context, JP, AP, fP, sP), !0;
              case 6:
                return IP.pg.call(IP.context, JP, AP, fP, sP, SP), !0
            }
            for (wP = 1, lP = new Array(gP - 1); wP < gP; wP++) lP[wP - 1] = arguments[wP];
            IP.pg.apply(IP.context, lP)
          } else {
            var jP, vP = IP.length;
            for (wP = 0; wP < vP; wP++) switch (IP[wP].once && this.removeListener(PP, IP[wP].pg, void 0, !0), gP) {
              case 1:
                IP[wP].pg.call(IP[wP].context);
                break;
              case 2:
                IP[wP].pg.call(IP[wP].context, JP);
                break;
              case 3:
                IP[wP].pg.call(IP[wP].context, JP, AP);
                break;
              case 4:
                IP[wP].pg.call(IP[wP].context, JP, AP, fP);
                break;
              default:
                if (!lP)
                  for (jP = 1, lP = new Array(gP - 1); jP < gP; jP++) lP[jP - 1] = arguments[jP];
                IP[wP].pg.apply(IP[wP].context, lP)
            }
          }
          return !0
        }, GP.prototype.on = function(PP, JP, RP) {
          return sP(this, PP, JP, RP, !1)
        }, GP.prototype.once = function(PP, JP, RP) {
          return sP(this, PP, JP, RP, !0)
        }, GP.prototype.removeListener = function(PP, JP, AP, fP) {
          var sP = RP ? RP + PP : PP;
          if (!this._events[sP]) return this;
          if (!JP) return SP(this, sP), this;
          var GP = this._events[sP];
          if (GP.pg) GP.pg !== JP || fP && !GP.once || AP && GP.context !== AP || SP(this, sP);
          else {
            for (var lP = 0, wP = [], IP = GP.length; lP < IP; lP++)(GP[lP].pg !== JP || fP && !GP[lP].once || AP && GP[lP].context !== AP) && wP.push(GP[lP]);
            wP.length ? this._events[sP] = 1 === wP.length ? wP[0] : wP : SP(this, sP)
          }
          return this
        }, GP.prototype.tp = function(PP) {
          var JP;
          return PP ? (JP = RP ? RP + PP : PP, this._events[JP] && SP(this, JP)) : (this._events = new AP, this._eventsCount = 0), this
        }, GP.prototype.off = GP.prototype.removeListener, GP.prototype.addListener = GP.prototype.on, GP.prefixed = RP, GP.EventEmitter = GP, PP.exports = GP
      }(GP)), GP.exports),
      gP = sP(IP);
    ! function(PP) {
      PP.assertEqual = PP => PP, PP.assertIs = function(PP) {}, PP.assertNever = function(PP) {
        throw new Error
      }, PP.arrayToEnum = PP => {
        const JP = {};
        for (const RP of PP) JP[RP] = RP;
        return JP
      }, PP.getValidEnumValues = JP => {
        const RP = PP.objectKeys(JP).filter((PP => "number" !== typeof JP[JP[PP]])),
          AP = {};
        for (const PP of RP) AP[PP] = JP[PP];
        return PP.objectValues(AP)
      }, PP.objectValues = JP => PP.objectKeys(JP).map((function(PP) {
        return JP[PP]
      })), PP.objectKeys = "function" === typeof Object.keys ? PP => Object.keys(PP) : PP => {
        const JP = [];
        for (const RP in PP) Object.prototype.hasOwnProperty.call(PP, RP) && JP.push(RP);
        return JP
      }, PP.find = (PP, JP) => {
        for (const RP of PP)
          if (JP(RP)) return RP
      }, PP.isInteger = "function" === typeof Number.isInteger ? PP => Number.isInteger(PP) : PP => "number" === typeof PP && isFinite(PP) && Math.floor(PP) === PP, PP.joinValues = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return PP.map((PP => "string" === typeof PP ? `'${PP}'` : PP)).join(JP)
      }, PP.jsonStringifyReplacer = (PP, JP) => "bigint" === typeof JP ? JP.toString() : JP
    }(lP || (lP = {})),
    function(PP) {
      PP.mergeShapes = (PP, JP) => ({
        ...PP,
        ...JP
      })
    }(wP || (wP = {}));
    const jP = lP.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      vP = PP => {
        switch (typeof PP) {
          case "undefined":
            return jP.undefined;
          case "string":
            return jP.string;
          case "number":
            return isNaN(PP) ? jP.nan : jP.number;
          case "boolean":
            return jP.boolean;
          case "function":
            return jP.function;
          case "bigint":
            return jP.bigint;
          case "symbol":
            return jP.symbol;
          case "object":
            return Array.isArray(PP) ? jP.array : null === PP ? jP.null : PP.then && "function" === typeof PP.then && PP.catch && "function" === typeof PP.catch ? jP.promise : "undefined" !== typeof Map && PP instanceof Map ? jP.map : "undefined" !== typeof Set && PP instanceof Set ? jP.set : "undefined" !== typeof Date && PP instanceof Date ? jP.date : jP.object;
          default:
            return jP.unknown
        }
      },
      yP = lP.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class zP extends Error {
      constructor(PP) {
        var JP;
        super(), JP = this, this.issues = [], this.addIssue = PP => {
          this.issues = [...this.issues, PP]
        }, this.addIssues = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          JP.issues = [...JP.issues, ...PP]
        };
        const RP = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, RP) : this.__proto__ = RP, this.name = "ZodError", this.issues = PP
      }
      get errors() {
        return this.issues
      }
      format(PP) {
        const JP = PP || function(PP) {
            return PP.message
          },
          RP = {
            _errors: []
          },
          AP = PP => {
            for (const fP of PP.issues)
              if ("invalid_union" === fP.code) fP.unionErrors.map(AP);
              else if ("invalid_return_type" === fP.code) AP(fP.returnTypeError);
            else if ("invalid_arguments" === fP.code) AP(fP.argumentsError);
            else if (0 === fP.path.length) RP._errors.push(JP(fP));
            else {
              let PP = RP,
                AP = 0;
              for (; AP < fP.path.length;) {
                const RP = fP.path[AP];
                AP === fP.path.length - 1 ? (PP[RP] = PP[RP] || {
                  _errors: []
                }, PP[RP]._errors.push(JP(fP))) : PP[RP] = PP[RP] || {
                  _errors: []
                }, PP = PP[RP], AP++
              }
            }
          };
        return AP(this), RP
      }
      static assert(PP) {
        if (!(PP instanceof zP)) throw new Error(`Not a ZodError: ${PP}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, lP.jsonStringifyReplacer, 2)
      }
      get ig() {
        return 0 === this.issues.length
      }
      flatten() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PP => PP.message;
        const JP = {},
          RP = [];
        for (const AP of this.issues) AP.path.length > 0 ? (JP[AP.path[0]] = JP[AP.path[0]] || [], JP[AP.path[0]].push(PP(AP))) : RP.push(PP(AP));
        return {
          formErrors: RP,
          fieldErrors: JP
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    zP.create = PP => new zP(PP);
    const pP = (PP, JP) => {
      let RP;
      switch (PP.code) {
        case yP.invalid_type:
          RP = PP.received === jP.undefined ? "Required" : `Expected ${PP.expected}, received ${PP.received}`;
          break;
        case yP.invalid_literal:
          RP = `Invalid literal value, expected ${JSON.stringify(PP.expected,lP.jsonStringifyReplacer)}`;
          break;
        case yP.unrecognized_keys:
          RP = `Unrecognized key(s) in object: ${lP.joinValues(PP.keys,", ")}`;
          break;
        case yP.invalid_union:
          RP = "Invalid input";
          break;
        case yP.invalid_union_discriminator:
          RP = `Invalid discriminator value. Expected ${lP.joinValues(PP.options)}`;
          break;
        case yP.invalid_enum_value:
          RP = `Invalid enum value. Expected ${lP.joinValues(PP.options)}, received '${PP.received}'`;
          break;
        case yP.invalid_arguments:
          RP = "Invalid function arguments";
          break;
        case yP.invalid_return_type:
          RP = "Invalid function return type";
          break;
        case yP.invalid_date:
          RP = "Invalid date";
          break;
        case yP.invalid_string:
          "object" === typeof PP.validation ? "includes" in PP.validation ? (RP = `Invalid input: must include "${PP.validation.includes}"`, "number" === typeof PP.validation.position && (RP = `${RP} at one or more positions greater than or equal to ${PP.validation.position}`)) : "startsWith" in PP.validation ? RP = `Invalid input: must start with "${PP.validation.startsWith}"` : "endsWith" in PP.validation ? RP = `Invalid input: must end with "${PP.validation.endsWith}"` : lP.assertNever(PP.validation) : RP = "regex" !== PP.validation ? `Invalid ${PP.validation}` : "Invalid";
          break;
        case yP.too_small:
          RP = "array" === PP.type ? `Array must contain ${PP.exact?"exactly":PP.inclusive?"at least":"more than"} ${PP.minimum} element(s)` : "string" === PP.type ? `String must contain ${PP.exact?"exactly":PP.inclusive?"at least":"over"} ${PP.minimum} character(s)` : "number" === PP.type ? `Number must be ${PP.exact?"exactly equal to ":PP.inclusive?"greater than or equal to ":"greater than "}${PP.minimum}` : "date" === PP.type ? `Date must be ${PP.exact?"exactly equal to ":PP.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(PP.minimum))}` : "Invalid input";
          break;
        case yP.too_big:
          RP = "array" === PP.type ? `Array must contain ${PP.exact?"exactly":PP.inclusive?"at most":"less than"} ${PP.maximum} element(s)` : "string" === PP.type ? `String must contain ${PP.exact?"exactly":PP.inclusive?"at most":"under"} ${PP.maximum} character(s)` : "number" === PP.type ? `Number must be ${PP.exact?"exactly":PP.inclusive?"less than or equal to":"less than"} ${PP.maximum}` : "bigint" === PP.type ? `BigInt must be ${PP.exact?"exactly":PP.inclusive?"less than or equal to":"less than"} ${PP.maximum}` : "date" === PP.type ? `Date must be ${PP.exact?"exactly":PP.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(PP.maximum))}` : "Invalid input";
          break;
        case yP.custom:
          RP = "Invalid input";
          break;
        case yP.invalid_intersection_types:
          RP = "Intersection results could not be merged";
          break;
        case yP.not_multiple_of:
          RP = `Number must be a multiple of ${PP.multipleOf}`;
          break;
        case yP.not_finite:
          RP = "Number must be finite";
          break;
        default:
          RP = JP.defaultError, lP.assertNever(PP)
      }
      return {
        message: RP
      }
    };
    let xP = pP;

    function LP() {
      return xP
    }
    const HP = PP => {
      const {
        data: JP,
        path: RP,
        errorMaps: AP,
        issueData: fP
      } = PP, sP = [...RP, ...fP.path || []], SP = {
        ...fP,
        path: sP
      };
      if (void 0 !== fP.message) return {
        ...fP,
        path: sP,
        message: fP.message
      };
      let GP = "";
      const lP = AP.filter((PP => !!PP)).slice().reverse();
      for (const wP of lP) GP = wP(SP, {
        data: JP,
        defaultError: GP
      }).message;
      return {
        ...fP,
        path: sP,
        message: GP
      }
    };

    function ZP(PP, JP) {
      const RP = LP(),
        AP = HP({
          issueData: JP,
          data: PP.data,
          path: PP.path,
          errorMaps: [PP.common.contextualErrorMap, PP.schemaErrorMap, RP, RP === pP ? void 0 : pP].filter((PP => !!PP))
        });
      PP.common.issues.push(AP)
    }
    class nP {
      constructor() {
        this.value = "valid"
      }
      Ey() {
        "valid" === this.value && (this.value = "Ey")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(PP, JP) {
        const RP = [];
        for (const AP of JP) {
          if ("aborted" === AP.status) return DP;
          "Ey" === AP.status && PP.Ey(), RP.push(AP.value)
        }
        return {
          status: PP.value,
          value: RP
        }
      }
      static async mergeObjectAsync(PP, JP) {
        const RP = [];
        for (const AP of JP) {
          const PP = await AP.key,
            JP = await AP.value;
          RP.push({
            key: PP,
            value: JP
          })
        }
        return nP.mergeObjectSync(PP, RP)
      }
      static mergeObjectSync(PP, JP) {
        const RP = {};
        for (const AP of JP) {
          const {
            key: JP,
            value: fP
          } = AP;
          if ("aborted" === JP.status) return DP;
          if ("aborted" === fP.status) return DP;
          "Ey" === JP.status && PP.Ey(), "Ey" === fP.status && PP.Ey(), "__proto__" === JP.value || "undefined" === typeof fP.value && !AP.alwaysSet || (RP[JP.value] = fP.value)
        }
        return {
          status: PP.value,
          value: RP
        }
      }
    }
    const DP = Object.freeze({
        status: "aborted"
      }),
      TP = PP => ({
        status: "Ey",
        value: PP
      }),
      hP = PP => ({
        status: "valid",
        value: PP
      }),
      aP = PP => "aborted" === PP.status,
      YP = PP => "Ey" === PP.status,
      iP = PP => "valid" === PP.status,
      WP = PP => "undefined" !== typeof Promise && PP instanceof Promise;

    function mP(PP, JP, RP, AP) {
      if ("function" === typeof JP ? PP !== JP || !AP : !JP.has(PP)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return JP.get(PP)
    }

    function OP(PP, JP, RP, AP, fP) {
      if ("function" === typeof JP ? PP !== JP || !fP : !JP.has(PP)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return JP.set(PP, RP), RP
    }
    var rP, XP, oP;
    "function" === typeof SuppressedError && SuppressedError,
      function(PP) {
        PP.errToObj = PP => "string" === typeof PP ? {
          message: PP
        } : PP || {}, PP.toString = PP => "string" === typeof PP ? PP : null === PP || void 0 === PP ? void 0 : PP.message
      }(rP || (rP = {}));
    class NP {
      constructor(PP, JP, RP, AP) {
        this._cachedPath = [], this.parent = PP, this.data = JP, this._path = RP, this._key = AP
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const cP = (PP, JP) => {
      if (iP(JP)) return {
        success: !0,
        data: JP.value
      };
      if (!PP.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const JP = new zP(PP.common.issues);
          return this._error = JP, this._error
        }
      }
    };

    function FP(PP) {
      if (!PP) return {};
      const {
        errorMap: JP,
        invalid_type_error: RP,
        required_error: AP,
        description: fP
      } = PP;
      if (JP && (RP || AP)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (JP) return {
        errorMap: JP,
        description: fP
      };
      return {
        errorMap: (JP, fP) => {
          var sP, SP;
          const {
            message: GP
          } = PP;
          return "invalid_enum_value" === JP.code ? {
            message: null !== GP && void 0 !== GP ? GP : fP.defaultError
          } : "undefined" === typeof fP.data ? {
            message: null !== (sP = null !== GP && void 0 !== GP ? GP : AP) && void 0 !== sP ? sP : fP.defaultError
          } : "invalid_type" !== JP.code ? {
            message: fP.defaultError
          } : {
            message: null !== (SP = null !== GP && void 0 !== GP ? GP : RP) && void 0 !== SP ? SP : fP.defaultError
          }
        },
        description: fP
      }
    }
    class kP {
      constructor(PP) {
        this.spa = this.safeParseAsync, this._def = PP, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(PP) {
        return vP(PP.data)
      }
      _getOrReturnCtx(PP, JP) {
        return JP || {
          common: PP.parent.common,
          data: PP.data,
          parsedType: vP(PP.data),
          schemaErrorMap: this._def.errorMap,
          path: PP.path,
          parent: PP.parent
        }
      }
      _processInputParams(PP) {
        return {
          status: new nP,
          ctx: {
            common: PP.parent.common,
            data: PP.data,
            parsedType: vP(PP.data),
            schemaErrorMap: this._def.errorMap,
            path: PP.path,
            parent: PP.parent
          }
        }
      }
      _parseSync(PP) {
        const JP = this._parse(PP);
        if (WP(JP)) throw new Error("Synchronous parse encountered promise.");
        return JP
      }
      _parseAsync(PP) {
        const JP = this._parse(PP);
        return Promise.resolve(JP)
      }
      parse(PP, JP) {
        const RP = this.safeParse(PP, JP);
        if (RP.success) return RP.data;
        throw RP.error
      }
      safeParse(PP, JP) {
        var RP;
        const AP = {
            common: {
              issues: [],
              async: null !== (RP = null === JP || void 0 === JP ? void 0 : JP.async) && void 0 !== RP && RP,
              contextualErrorMap: null === JP || void 0 === JP ? void 0 : JP.errorMap
            },
            path: (null === JP || void 0 === JP ? void 0 : JP.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: PP,
            parsedType: vP(PP)
          },
          fP = this._parseSync({
            data: PP,
            path: AP.path,
            parent: AP
          });
        return cP(AP, fP)
      }
      async parseAsync(PP, JP) {
        const RP = await this.safeParseAsync(PP, JP);
        if (RP.success) return RP.data;
        throw RP.error
      }
      async safeParseAsync(PP, JP) {
        const RP = {
            common: {
              issues: [],
              contextualErrorMap: null === JP || void 0 === JP ? void 0 : JP.errorMap,
              async: !0
            },
            path: (null === JP || void 0 === JP ? void 0 : JP.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: PP,
            parsedType: vP(PP)
          },
          AP = this._parse({
            data: PP,
            path: RP.path,
            parent: RP
          }),
          fP = await (WP(AP) ? AP : Promise.resolve(AP));
        return cP(RP, fP)
      }
      refine(PP, JP) {
        const RP = PP => "string" === typeof JP || "undefined" === typeof JP ? {
          message: JP
        } : "function" === typeof JP ? JP(PP) : JP;
        return this._refinement(((JP, AP) => {
          const fP = PP(JP),
            sP = () => AP.addIssue({
              code: yP.custom,
              ...RP(JP)
            });
          return "undefined" !== typeof Promise && fP instanceof Promise ? fP.then((PP => !!PP || (sP(), !1))) : !!fP || (sP(), !1)
        }))
      }
      refinement(PP, JP) {
        return this._refinement(((RP, AP) => !!PP(RP) || (AP.addIssue("function" === typeof JP ? JP(RP, AP) : JP), !1)))
      }
      _refinement(PP) {
        return new NJ({
          schema: this,
          typeName: UJ.ZodEffects,
          effect: {
            type: "refinement",
            refinement: PP
          }
        })
      }
      superRefine(PP) {
        return this._refinement(PP)
      }
      optional() {
        return cJ.create(this, this._def)
      }
      nullable() {
        return FJ.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return zJ.create(this, this._def)
      }
      promise() {
        return oJ.create(this, this._def)
      }
      or(PP) {
        return LJ.create([this, PP], this._def)
      }
      and(PP) {
        return DJ.create(this, PP, this._def)
      }
      transform(PP) {
        return new NJ({
          ...FP(this._def),
          schema: this,
          typeName: UJ.ZodEffects,
          effect: {
            type: "transform",
            transform: PP
          }
        })
      }
      default (PP) {
        const JP = "function" === typeof PP ? PP : () => PP;
        return new kJ({
          ...FP(this._def),
          innerType: this,
          defaultValue: JP,
          typeName: UJ.ZodDefault
        })
      }
      brand() {
        return new KJ({
          typeName: UJ.ZodBranded,
          type: this,
          ...FP(this._def)
        })
      } catch (PP) {
        const JP = "function" === typeof PP ? PP : () => PP;
        return new qJ({
          ...FP(this._def),
          innerType: this,
          catchValue: JP,
          typeName: UJ.ZodCatch
        })
      }
      describe(PP) {
        return new(0, this.constructor)({
          ...this._def,
          description: PP
        })
      }
      pipe(PP) {
        return BJ.create(this, PP)
      }
      readonly() {
        return QJ.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const qP = /^c[^\s-]{8,}$/i,
      eP = /^[0-9a-z]+$/,
      dP = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      KP = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      BP = /^[a-z0-9_-]{21}$/i,
      QP = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      CP = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let MP;
    const UP = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      tP = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      bP = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      VP = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      EP = new RegExp(`^${VP}$`);

    function uP(PP) {
      let JP = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return PP.precision ? JP = `${JP}\\.\\d{${PP.precision}}` : null == PP.precision && (JP = `${JP}(\\.\\d+)?`), JP
    }

    function PJ(PP) {
      let JP = `${VP}T${uP(PP)}`;
      const RP = [];
      return RP.push(PP.local ? "Z?" : "Z"), PP.offset && RP.push("([+-]\\d{2}:?\\d{2})"), JP = `${JP}(${RP.join("|")})`, new RegExp(`^${JP}$`)
    }

    function JJ(PP, JP) {
      return !("v4" !== JP && JP || !UP.test(PP)) || !("v6" !== JP && JP || !tP.test(PP))
    }
    class RJ extends kP {
      _parse(PP) {
        this._def.coerce && (PP.data = String(PP.data));
        if (this._getType(PP) !== jP.string) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.string,
            received: JP.parsedType
          }), DP
        }
        const JP = new nP;
        let RP;
        for (const fP of this._def.checks)
          if ("min" === fP.kind) PP.data.length < fP.value && (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
            code: yP.too_small,
            minimum: fP.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: fP.message
          }), JP.Ey());
          else if ("max" === fP.kind) PP.data.length > fP.value && (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          code: yP.too_big,
          maximum: fP.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: fP.message
        }), JP.Ey());
        else if ("length" === fP.kind) {
          const AP = PP.data.length > fP.value,
            sP = PP.data.length < fP.value;
          (AP || sP) && (RP = this._getOrReturnCtx(PP, RP), AP ? ZP(RP, {
            code: yP.too_big,
            maximum: fP.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: fP.message
          }) : sP && ZP(RP, {
            code: yP.too_small,
            minimum: fP.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: fP.message
          }), JP.Ey())
        } else if ("email" === fP.kind) CP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "email",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("emoji" === fP.kind) MP || (MP = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), MP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "emoji",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("uuid" === fP.kind) KP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "uuid",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("nanoid" === fP.kind) BP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "nanoid",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("cuid" === fP.kind) qP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "cuid",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("cuid2" === fP.kind) eP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "cuid2",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("ulid" === fP.kind) dP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "ulid",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey());
        else if ("url" === fP.kind) try {
          new URL(PP.data)
        } catch (AP) {
          RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
            validation: "url",
            code: yP.invalid_string,
            message: fP.message
          }), JP.Ey()
        } else if ("regex" === fP.kind) {
          fP.regex.lastIndex = 0;
          fP.regex.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
            validation: "regex",
            code: yP.invalid_string,
            message: fP.message
          }), JP.Ey())
        } else if ("trim" === fP.kind) PP.data = PP.data.trim();
        else if ("includes" === fP.kind) PP.data.includes(fP.value, fP.position) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          code: yP.invalid_string,
          validation: {
            includes: fP.value,
            position: fP.position
          },
          message: fP.message
        }), JP.Ey());
        else if ("toLowerCase" === fP.kind) PP.data = PP.data.toLowerCase();
        else if ("toUpperCase" === fP.kind) PP.data = PP.data.toUpperCase();
        else if ("startsWith" === fP.kind) PP.data.startsWith(fP.value) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          code: yP.invalid_string,
          validation: {
            startsWith: fP.value
          },
          message: fP.message
        }), JP.Ey());
        else if ("endsWith" === fP.kind) PP.data.endsWith(fP.value) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          code: yP.invalid_string,
          validation: {
            endsWith: fP.value
          },
          message: fP.message
        }), JP.Ey());
        else if ("datetime" === fP.kind) {
          PJ(fP).test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
            code: yP.invalid_string,
            validation: "datetime",
            message: fP.message
          }), JP.Ey())
        } else if ("date" === fP.kind) {
          EP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
            code: yP.invalid_string,
            validation: "date",
            message: fP.message
          }), JP.Ey())
        } else if ("time" === fP.kind) {
          new RegExp(`^${uP(fP)}$`).test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
            code: yP.invalid_string,
            validation: "time",
            message: fP.message
          }), JP.Ey())
        } else "duration" === fP.kind ? QP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "duration",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey()) : "ip" === fP.kind ? JJ(PP.data, fP.version) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "ip",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey()) : "base64" === fP.kind ? bP.test(PP.data) || (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          validation: "base64",
          code: yP.invalid_string,
          message: fP.message
        }), JP.Ey()) : lP.assertNever(fP);
        return {
          status: JP.value,
          value: PP.data
        }
      }
      _regex(PP, JP, RP) {
        return this.refinement((JP => PP.test(JP)), {
          validation: JP,
          code: yP.invalid_string,
          ...rP.errToObj(RP)
        })
      }
      _addCheck(PP) {
        return new RJ({
          ...this._def,
          checks: [...this._def.checks, PP]
        })
      }
      email(PP) {
        return this._addCheck({
          kind: "email",
          ...rP.errToObj(PP)
        })
      }
      url(PP) {
        return this._addCheck({
          kind: "url",
          ...rP.errToObj(PP)
        })
      }
      emoji(PP) {
        return this._addCheck({
          kind: "emoji",
          ...rP.errToObj(PP)
        })
      }
      uuid(PP) {
        return this._addCheck({
          kind: "uuid",
          ...rP.errToObj(PP)
        })
      }
      nanoid(PP) {
        return this._addCheck({
          kind: "nanoid",
          ...rP.errToObj(PP)
        })
      }
      cuid(PP) {
        return this._addCheck({
          kind: "cuid",
          ...rP.errToObj(PP)
        })
      }
      cuid2(PP) {
        return this._addCheck({
          kind: "cuid2",
          ...rP.errToObj(PP)
        })
      }
      ulid(PP) {
        return this._addCheck({
          kind: "ulid",
          ...rP.errToObj(PP)
        })
      }
      base64(PP) {
        return this._addCheck({
          kind: "base64",
          ...rP.errToObj(PP)
        })
      }
      ip(PP) {
        return this._addCheck({
          kind: "ip",
          ...rP.errToObj(PP)
        })
      }
      datetime(PP) {
        var JP, RP;
        return "string" === typeof PP ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: PP
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === PP || void 0 === PP ? void 0 : PP.precision) ? null : null === PP || void 0 === PP ? void 0 : PP.precision,
          offset: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.offset) && void 0 !== JP && JP,
          local: null !== (RP = null === PP || void 0 === PP ? void 0 : PP.local) && void 0 !== RP && RP,
          ...rP.errToObj(null === PP || void 0 === PP ? void 0 : PP.message)
        })
      }
      date(PP) {
        return this._addCheck({
          kind: "date",
          message: PP
        })
      }
      time(PP) {
        return "string" === typeof PP ? this._addCheck({
          kind: "time",
          precision: null,
          message: PP
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === PP || void 0 === PP ? void 0 : PP.precision) ? null : null === PP || void 0 === PP ? void 0 : PP.precision,
          ...rP.errToObj(null === PP || void 0 === PP ? void 0 : PP.message)
        })
      }
      duration(PP) {
        return this._addCheck({
          kind: "duration",
          ...rP.errToObj(PP)
        })
      }
      regex(PP, JP) {
        return this._addCheck({
          kind: "regex",
          regex: PP,
          ...rP.errToObj(JP)
        })
      }
      includes(PP, JP) {
        return this._addCheck({
          kind: "includes",
          value: PP,
          position: null === JP || void 0 === JP ? void 0 : JP.position,
          ...rP.errToObj(null === JP || void 0 === JP ? void 0 : JP.message)
        })
      }
      startsWith(PP, JP) {
        return this._addCheck({
          kind: "startsWith",
          value: PP,
          ...rP.errToObj(JP)
        })
      }
      endsWith(PP, JP) {
        return this._addCheck({
          kind: "endsWith",
          value: PP,
          ...rP.errToObj(JP)
        })
      }
      min(PP, JP) {
        return this._addCheck({
          kind: "min",
          value: PP,
          ...rP.errToObj(JP)
        })
      }
      max(PP, JP) {
        return this._addCheck({
          kind: "max",
          value: PP,
          ...rP.errToObj(JP)
        })
      }
      length(PP, JP) {
        return this._addCheck({
          kind: "length",
          value: PP,
          ...rP.errToObj(JP)
        })
      }
      nonempty(PP) {
        return this.min(1, rP.errToObj(PP))
      }
      trim() {
        return new RJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new RJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new RJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((PP => "datetime" === PP.kind))
      }
      get isDate() {
        return !!this._def.checks.find((PP => "date" === PP.kind))
      }
      get isTime() {
        return !!this._def.checks.find((PP => "time" === PP.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((PP => "duration" === PP.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((PP => "email" === PP.kind))
      }
      get isURL() {
        return !!this._def.checks.find((PP => "url" === PP.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((PP => "emoji" === PP.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((PP => "uuid" === PP.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((PP => "nanoid" === PP.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((PP => "cuid" === PP.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((PP => "cuid2" === PP.kind))
      }
      get isULID() {
        return !!this._def.checks.find((PP => "ulid" === PP.kind))
      }
      get isIP() {
        return !!this._def.checks.find((PP => "ip" === PP.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((PP => "base64" === PP.kind))
      }
      get minLength() {
        let PP = null;
        for (const JP of this._def.checks) "min" === JP.kind && (null === PP || JP.value > PP) && (PP = JP.value);
        return PP
      }
      get maxLength() {
        let PP = null;
        for (const JP of this._def.checks) "max" === JP.kind && (null === PP || JP.value < PP) && (PP = JP.value);
        return PP
      }
    }

    function AJ(PP, JP) {
      const RP = (PP.toString().split(".")[1] || "").length,
        AP = (JP.toString().split(".")[1] || "").length,
        fP = RP > AP ? RP : AP;
      return parseInt(PP.toFixed(fP).replace(".", "")) % parseInt(JP.toFixed(fP).replace(".", "")) / Math.pow(10, fP)
    }
    RJ.create = PP => {
      var JP;
      return new RJ({
        checks: [],
        typeName: UJ.ZodString,
        coerce: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.coerce) && void 0 !== JP && JP,
        ...FP(PP)
      })
    };
    class fJ extends kP {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(PP) {
        this._def.coerce && (PP.data = Number(PP.data));
        if (this._getType(PP) !== jP.number) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.number,
            received: JP.parsedType
          }), DP
        }
        let JP;
        const RP = new nP;
        for (const AP of this._def.checks)
          if ("int" === AP.kind) lP.isInteger(PP.data) || (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
            code: yP.invalid_type,
            expected: "integer",
            received: "float",
            message: AP.message
          }), RP.Ey());
          else if ("min" === AP.kind) {
          (AP.inclusive ? PP.data < AP.value : PP.data <= AP.value) && (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
            code: yP.too_small,
            minimum: AP.value,
            type: "number",
            inclusive: AP.inclusive,
            exact: !1,
            message: AP.message
          }), RP.Ey())
        } else if ("max" === AP.kind) {
          (AP.inclusive ? PP.data > AP.value : PP.data >= AP.value) && (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
            code: yP.too_big,
            maximum: AP.value,
            type: "number",
            inclusive: AP.inclusive,
            exact: !1,
            message: AP.message
          }), RP.Ey())
        } else "multipleOf" === AP.kind ? 0 !== AJ(PP.data, AP.value) && (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
          code: yP.not_multiple_of,
          multipleOf: AP.value,
          message: AP.message
        }), RP.Ey()) : "finite" === AP.kind ? Number.isFinite(PP.data) || (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
          code: yP.not_finite,
          message: AP.message
        }), RP.Ey()) : lP.assertNever(AP);
        return {
          status: RP.value,
          value: PP.data
        }
      }
      gte(PP, JP) {
        return this.setLimit("min", PP, !0, rP.toString(JP))
      }
      gt(PP, JP) {
        return this.setLimit("min", PP, !1, rP.toString(JP))
      }
      lte(PP, JP) {
        return this.setLimit("max", PP, !0, rP.toString(JP))
      }
      lt(PP, JP) {
        return this.setLimit("max", PP, !1, rP.toString(JP))
      }
      setLimit(PP, JP, RP, AP) {
        return new fJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: PP,
            value: JP,
            inclusive: RP,
            message: rP.toString(AP)
          }]
        })
      }
      _addCheck(PP) {
        return new fJ({
          ...this._def,
          checks: [...this._def.checks, PP]
        })
      }
      int(PP) {
        return this._addCheck({
          kind: "int",
          message: rP.toString(PP)
        })
      }
      positive(PP) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: rP.toString(PP)
        })
      }
      negative(PP) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: rP.toString(PP)
        })
      }
      nonpositive(PP) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: rP.toString(PP)
        })
      }
      nonnegative(PP) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: rP.toString(PP)
        })
      }
      multipleOf(PP, JP) {
        return this._addCheck({
          kind: "multipleOf",
          value: PP,
          message: rP.toString(JP)
        })
      }
      finite(PP) {
        return this._addCheck({
          kind: "finite",
          message: rP.toString(PP)
        })
      }
      safe(PP) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: rP.toString(PP)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: rP.toString(PP)
        })
      }
      get minValue() {
        let PP = null;
        for (const JP of this._def.checks) "min" === JP.kind && (null === PP || JP.value > PP) && (PP = JP.value);
        return PP
      }
      get maxValue() {
        let PP = null;
        for (const JP of this._def.checks) "max" === JP.kind && (null === PP || JP.value < PP) && (PP = JP.value);
        return PP
      }
      get isInt() {
        return !!this._def.checks.find((PP => "int" === PP.kind || "multipleOf" === PP.kind && lP.isInteger(PP.value)))
      }
      get isFinite() {
        let PP = null,
          JP = null;
        for (const RP of this._def.checks) {
          if ("finite" === RP.kind || "int" === RP.kind || "multipleOf" === RP.kind) return !0;
          "min" === RP.kind ? (null === JP || RP.value > JP) && (JP = RP.value) : "max" === RP.kind && (null === PP || RP.value < PP) && (PP = RP.value)
        }
        return Number.isFinite(JP) && Number.isFinite(PP)
      }
    }
    fJ.create = PP => new fJ({
      checks: [],
      typeName: UJ.ZodNumber,
      coerce: (null === PP || void 0 === PP ? void 0 : PP.coerce) || !1,
      ...FP(PP)
    });
    class sJ extends kP {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(PP) {
        this._def.coerce && (PP.data = BigInt(PP.data));
        if (this._getType(PP) !== jP.bigint) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.bigint,
            received: JP.parsedType
          }), DP
        }
        let JP;
        const RP = new nP;
        for (const AP of this._def.checks)
          if ("min" === AP.kind) {
            (AP.inclusive ? PP.data < AP.value : PP.data <= AP.value) && (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
              code: yP.too_small,
              type: "bigint",
              minimum: AP.value,
              inclusive: AP.inclusive,
              message: AP.message
            }), RP.Ey())
          } else if ("max" === AP.kind) {
          (AP.inclusive ? PP.data > AP.value : PP.data >= AP.value) && (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
            code: yP.too_big,
            type: "bigint",
            maximum: AP.value,
            inclusive: AP.inclusive,
            message: AP.message
          }), RP.Ey())
        } else "multipleOf" === AP.kind ? PP.data % AP.value !== BigInt(0) && (JP = this._getOrReturnCtx(PP, JP), ZP(JP, {
          code: yP.not_multiple_of,
          multipleOf: AP.value,
          message: AP.message
        }), RP.Ey()) : lP.assertNever(AP);
        return {
          status: RP.value,
          value: PP.data
        }
      }
      gte(PP, JP) {
        return this.setLimit("min", PP, !0, rP.toString(JP))
      }
      gt(PP, JP) {
        return this.setLimit("min", PP, !1, rP.toString(JP))
      }
      lte(PP, JP) {
        return this.setLimit("max", PP, !0, rP.toString(JP))
      }
      lt(PP, JP) {
        return this.setLimit("max", PP, !1, rP.toString(JP))
      }
      setLimit(PP, JP, RP, AP) {
        return new sJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: PP,
            value: JP,
            inclusive: RP,
            message: rP.toString(AP)
          }]
        })
      }
      _addCheck(PP) {
        return new sJ({
          ...this._def,
          checks: [...this._def.checks, PP]
        })
      }
      positive(PP) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: rP.toString(PP)
        })
      }
      negative(PP) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: rP.toString(PP)
        })
      }
      nonpositive(PP) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: rP.toString(PP)
        })
      }
      nonnegative(PP) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: rP.toString(PP)
        })
      }
      multipleOf(PP, JP) {
        return this._addCheck({
          kind: "multipleOf",
          value: PP,
          message: rP.toString(JP)
        })
      }
      get minValue() {
        let PP = null;
        for (const JP of this._def.checks) "min" === JP.kind && (null === PP || JP.value > PP) && (PP = JP.value);
        return PP
      }
      get maxValue() {
        let PP = null;
        for (const JP of this._def.checks) "max" === JP.kind && (null === PP || JP.value < PP) && (PP = JP.value);
        return PP
      }
    }
    sJ.create = PP => {
      var JP;
      return new sJ({
        checks: [],
        typeName: UJ.ZodBigInt,
        coerce: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.coerce) && void 0 !== JP && JP,
        ...FP(PP)
      })
    };
    class SJ extends kP {
      _parse(PP) {
        this._def.coerce && (PP.data = Boolean(PP.data));
        if (this._getType(PP) !== jP.boolean) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.boolean,
            received: JP.parsedType
          }), DP
        }
        return hP(PP.data)
      }
    }
    SJ.create = PP => new SJ({
      typeName: UJ.ZodBoolean,
      coerce: (null === PP || void 0 === PP ? void 0 : PP.coerce) || !1,
      ...FP(PP)
    });
    class GJ extends kP {
      _parse(PP) {
        this._def.coerce && (PP.data = new Date(PP.data));
        if (this._getType(PP) !== jP.date) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.date,
            received: JP.parsedType
          }), DP
        }
        if (isNaN(PP.data.getTime())) {
          return ZP(this._getOrReturnCtx(PP), {
            code: yP.invalid_date
          }), DP
        }
        const JP = new nP;
        let RP;
        for (const AP of this._def.checks) "min" === AP.kind ? PP.data.getTime() < AP.value && (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          code: yP.too_small,
          message: AP.message,
          inclusive: !0,
          exact: !1,
          minimum: AP.value,
          type: "date"
        }), JP.Ey()) : "max" === AP.kind ? PP.data.getTime() > AP.value && (RP = this._getOrReturnCtx(PP, RP), ZP(RP, {
          code: yP.too_big,
          message: AP.message,
          inclusive: !0,
          exact: !1,
          maximum: AP.value,
          type: "date"
        }), JP.Ey()) : lP.assertNever(AP);
        return {
          status: JP.value,
          value: new Date(PP.data.getTime())
        }
      }
      _addCheck(PP) {
        return new GJ({
          ...this._def,
          checks: [...this._def.checks, PP]
        })
      }
      min(PP, JP) {
        return this._addCheck({
          kind: "min",
          value: PP.getTime(),
          message: rP.toString(JP)
        })
      }
      max(PP, JP) {
        return this._addCheck({
          kind: "max",
          value: PP.getTime(),
          message: rP.toString(JP)
        })
      }
      get minDate() {
        let PP = null;
        for (const JP of this._def.checks) "min" === JP.kind && (null === PP || JP.value > PP) && (PP = JP.value);
        return null != PP ? new Date(PP) : null
      }
      get maxDate() {
        let PP = null;
        for (const JP of this._def.checks) "max" === JP.kind && (null === PP || JP.value < PP) && (PP = JP.value);
        return null != PP ? new Date(PP) : null
      }
    }
    GJ.create = PP => new GJ({
      checks: [],
      coerce: (null === PP || void 0 === PP ? void 0 : PP.coerce) || !1,
      typeName: UJ.ZodDate,
      ...FP(PP)
    });
    class lJ extends kP {
      _parse(PP) {
        if (this._getType(PP) !== jP.symbol) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.symbol,
            received: JP.parsedType
          }), DP
        }
        return hP(PP.data)
      }
    }
    lJ.create = PP => new lJ({
      typeName: UJ.ZodSymbol,
      ...FP(PP)
    });
    class wJ extends kP {
      _parse(PP) {
        if (this._getType(PP) !== jP.undefined) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.undefined,
            received: JP.parsedType
          }), DP
        }
        return hP(PP.data)
      }
    }
    wJ.create = PP => new wJ({
      typeName: UJ.ZodUndefined,
      ...FP(PP)
    });
    class IJ extends kP {
      _parse(PP) {
        if (this._getType(PP) !== jP.null) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.null,
            received: JP.parsedType
          }), DP
        }
        return hP(PP.data)
      }
    }
    IJ.create = PP => new IJ({
      typeName: UJ.ZodNull,
      ...FP(PP)
    });
    class gJ extends kP {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(PP) {
        return hP(PP.data)
      }
    }
    gJ.create = PP => new gJ({
      typeName: UJ.ZodAny,
      ...FP(PP)
    });
    class jJ extends kP {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(PP) {
        return hP(PP.data)
      }
    }
    jJ.create = PP => new jJ({
      typeName: UJ.ZodUnknown,
      ...FP(PP)
    });
    class vJ extends kP {
      _parse(PP) {
        const JP = this._getOrReturnCtx(PP);
        return ZP(JP, {
          code: yP.invalid_type,
          expected: jP.never,
          received: JP.parsedType
        }), DP
      }
    }
    vJ.create = PP => new vJ({
      typeName: UJ.ZodNever,
      ...FP(PP)
    });
    class yJ extends kP {
      _parse(PP) {
        if (this._getType(PP) !== jP.undefined) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.void,
            received: JP.parsedType
          }), DP
        }
        return hP(PP.data)
      }
    }
    yJ.create = PP => new yJ({
      typeName: UJ.ZodVoid,
      ...FP(PP)
    });
    class zJ extends kP {
      _parse(PP) {
        const {
          ctx: JP,
          status: RP
        } = this._processInputParams(PP), AP = this._def;
        if (JP.parsedType !== jP.array) return ZP(JP, {
          code: yP.invalid_type,
          expected: jP.array,
          received: JP.parsedType
        }), DP;
        if (null !== AP.exactLength) {
          const PP = JP.data.length > AP.exactLength.value,
            fP = JP.data.length < AP.exactLength.value;
          (PP || fP) && (ZP(JP, {
            code: PP ? yP.too_big : yP.too_small,
            minimum: fP ? AP.exactLength.value : void 0,
            maximum: PP ? AP.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: AP.exactLength.message
          }), RP.Ey())
        }
        if (null !== AP.minLength && JP.data.length < AP.minLength.value && (ZP(JP, {
            code: yP.too_small,
            minimum: AP.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: AP.minLength.message
          }), RP.Ey()), null !== AP.maxLength && JP.data.length > AP.maxLength.value && (ZP(JP, {
            code: yP.too_big,
            maximum: AP.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: AP.maxLength.message
          }), RP.Ey()), JP.common.async) return Promise.all([...JP.data].map(((PP, RP) => AP.type._parseAsync(new NP(JP, PP, JP.path, RP))))).then((PP => nP.mergeArray(RP, PP)));
        const fP = [...JP.data].map(((PP, RP) => AP.type._parseSync(new NP(JP, PP, JP.path, RP))));
        return nP.mergeArray(RP, fP)
      }
      get element() {
        return this._def.type
      }
      min(PP, JP) {
        return new zJ({
          ...this._def,
          minLength: {
            value: PP,
            message: rP.toString(JP)
          }
        })
      }
      max(PP, JP) {
        return new zJ({
          ...this._def,
          maxLength: {
            value: PP,
            message: rP.toString(JP)
          }
        })
      }
      length(PP, JP) {
        return new zJ({
          ...this._def,
          exactLength: {
            value: PP,
            message: rP.toString(JP)
          }
        })
      }
      nonempty(PP) {
        return this.min(1, PP)
      }
    }

    function pJ(PP) {
      if (PP instanceof xJ) {
        const JP = {};
        for (const RP in PP.shape) {
          const AP = PP.shape[RP];
          JP[RP] = cJ.create(pJ(AP))
        }
        return new xJ({
          ...PP._def,
          shape: () => JP
        })
      }
      return PP instanceof zJ ? new zJ({
        ...PP._def,
        type: pJ(PP.element)
      }) : PP instanceof cJ ? cJ.create(pJ(PP.unwrap())) : PP instanceof FJ ? FJ.create(pJ(PP.unwrap())) : PP instanceof TJ ? TJ.create(PP.items.map((PP => pJ(PP)))) : PP
    }
    zJ.create = (PP, JP) => new zJ({
      type: PP,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: UJ.ZodArray,
      ...FP(JP)
    });
    class xJ extends kP {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const PP = this._def.shape(),
          JP = lP.objectKeys(PP);
        return this._cached = {
          shape: PP,
          keys: JP
        }
      }
      _parse(PP) {
        if (this._getType(PP) !== jP.object) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.object,
            received: JP.parsedType
          }), DP
        }
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP), {
          shape: AP,
          keys: fP
        } = this._getCached(), sP = [];
        if (!(this._def.catchall instanceof vJ && "strip" === this._def.unknownKeys))
          for (const GP in RP.data) fP.includes(GP) || sP.push(GP);
        const SP = [];
        for (const GP of fP) {
          const PP = AP[GP],
            JP = RP.data[GP];
          SP.push({
            key: {
              status: "valid",
              value: GP
            },
            value: PP._parse(new NP(RP, JP, RP.path, GP)),
            alwaysSet: GP in RP.data
          })
        }
        if (this._def.catchall instanceof vJ) {
          const PP = this._def.unknownKeys;
          if ("passthrough" === PP)
            for (const JP of sP) SP.push({
              key: {
                status: "valid",
                value: JP
              },
              value: {
                status: "valid",
                value: RP.data[JP]
              }
            });
          else if ("strict" === PP) sP.length > 0 && (ZP(RP, {
            code: yP.unrecognized_keys,
            keys: sP
          }), JP.Ey());
          else if ("strip" !== PP) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const PP = this._def.catchall;
          for (const JP of sP) {
            const AP = RP.data[JP];
            SP.push({
              key: {
                status: "valid",
                value: JP
              },
              value: PP._parse(new NP(RP, AP, RP.path, JP)),
              alwaysSet: JP in RP.data
            })
          }
        }
        return RP.common.async ? Promise.resolve().then((async () => {
          const PP = [];
          for (const JP of SP) {
            const RP = await JP.key,
              AP = await JP.value;
            PP.push({
              key: RP,
              value: AP,
              alwaysSet: JP.alwaysSet
            })
          }
          return PP
        })).then((PP => nP.mergeObjectSync(JP, PP))) : nP.mergeObjectSync(JP, SP)
      }
      get shape() {
        return this._def.shape()
      }
      strict(PP) {
        return rP.errToObj, new xJ({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== PP ? {
            errorMap: (JP, RP) => {
              var AP, fP, sP, SP;
              const GP = null !== (sP = null === (fP = (AP = this._def).errorMap) || void 0 === fP ? void 0 : fP.call(AP, JP, RP).message) && void 0 !== sP ? sP : RP.defaultError;
              return "unrecognized_keys" === JP.code ? {
                message: null !== (SP = rP.errToObj(PP).message) && void 0 !== SP ? SP : GP
              } : {
                message: GP
              }
            }
          } : {}
        })
      }
      strip() {
        return new xJ({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new xJ({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(PP) {
        return new xJ({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...PP
          })
        })
      }
      merge(PP) {
        return new xJ({
          unknownKeys: PP._def.unknownKeys,
          catchall: PP._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...PP._def.shape()
          }),
          typeName: UJ.ZodObject
        })
      }
      setKey(PP, JP) {
        return this.augment({
          [PP]: JP
        })
      }
      catchall(PP) {
        return new xJ({
          ...this._def,
          catchall: PP
        })
      }
      pv(PP) {
        const JP = {};
        return lP.objectKeys(PP).forEach((RP => {
          PP[RP] && this.shape[RP] && (JP[RP] = this.shape[RP])
        })), new xJ({
          ...this._def,
          shape: () => JP
        })
      }
      omit(PP) {
        const JP = {};
        return lP.objectKeys(this.shape).forEach((RP => {
          PP[RP] || (JP[RP] = this.shape[RP])
        })), new xJ({
          ...this._def,
          shape: () => JP
        })
      }
      deepPartial() {
        return pJ(this)
      }
      partial(PP) {
        const JP = {};
        return lP.objectKeys(this.shape).forEach((RP => {
          const AP = this.shape[RP];
          PP && !PP[RP] ? JP[RP] = AP : JP[RP] = AP.optional()
        })), new xJ({
          ...this._def,
          shape: () => JP
        })
      }
      required(PP) {
        const JP = {};
        return lP.objectKeys(this.shape).forEach((RP => {
          if (PP && !PP[RP]) JP[RP] = this.shape[RP];
          else {
            let PP = this.shape[RP];
            for (; PP instanceof cJ;) PP = PP._def.innerType;
            JP[RP] = PP
          }
        })), new xJ({
          ...this._def,
          shape: () => JP
        })
      }
      keyof() {
        return OJ(lP.objectKeys(this.shape))
      }
    }
    xJ.create = (PP, JP) => new xJ({
      shape: () => PP,
      unknownKeys: "strip",
      catchall: vJ.create(),
      typeName: UJ.ZodObject,
      ...FP(JP)
    }), xJ.strictCreate = (PP, JP) => new xJ({
      shape: () => PP,
      unknownKeys: "strict",
      catchall: vJ.create(),
      typeName: UJ.ZodObject,
      ...FP(JP)
    }), xJ.lazycreate = (PP, JP) => new xJ({
      shape: PP,
      unknownKeys: "strip",
      catchall: vJ.create(),
      typeName: UJ.ZodObject,
      ...FP(JP)
    });
    class LJ extends kP {
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP), RP = this._def.options;
        if (JP.common.async) return Promise.all(RP.map((async PP => {
          const RP = {
            ...JP,
            common: {
              ...JP.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await PP._parseAsync({
              data: JP.data,
              path: JP.path,
              parent: RP
            }),
            ctx: RP
          }
        }))).then((function(PP) {
          for (const JP of PP)
            if ("valid" === JP.result.status) return JP.result;
          for (const AP of PP)
            if ("Ey" === AP.result.status) return JP.common.issues.push(...AP.ctx.common.issues), AP.result;
          const RP = PP.map((PP => new zP(PP.ctx.common.issues)));
          return ZP(JP, {
            code: yP.invalid_union,
            unionErrors: RP
          }), DP
        }));
        {
          let PP;
          const AP = [];
          for (const sP of RP) {
            const RP = {
                ...JP,
                common: {
                  ...JP.common,
                  issues: []
                },
                parent: null
              },
              fP = sP._parseSync({
                data: JP.data,
                path: JP.path,
                parent: RP
              });
            if ("valid" === fP.status) return fP;
            "Ey" !== fP.status || PP || (PP = {
              result: fP,
              ctx: RP
            }), RP.common.issues.length && AP.push(RP.common.issues)
          }
          if (PP) return JP.common.issues.push(...PP.ctx.common.issues), PP.result;
          const fP = AP.map((PP => new zP(PP)));
          return ZP(JP, {
            code: yP.invalid_union,
            unionErrors: fP
          }), DP
        }
      }
      get options() {
        return this._def.options
      }
    }
    LJ.create = (PP, JP) => new LJ({
      options: PP,
      typeName: UJ.ZodUnion,
      ...FP(JP)
    });
    const HJ = PP => PP instanceof WJ ? HJ(PP.schema) : PP instanceof NJ ? HJ(PP.innerType()) : PP instanceof mJ ? [PP.value] : PP instanceof rJ ? PP.options : PP instanceof XJ ? lP.objectValues(PP.enum) : PP instanceof kJ ? HJ(PP._def.innerType) : PP instanceof wJ ? [void 0] : PP instanceof IJ ? [null] : PP instanceof cJ ? [void 0, ...HJ(PP.unwrap())] : PP instanceof FJ ? [null, ...HJ(PP.unwrap())] : PP instanceof KJ || PP instanceof QJ ? HJ(PP.unwrap()) : PP instanceof qJ ? HJ(PP._def.innerType) : [];
    class ZJ extends kP {
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP);
        if (JP.parsedType !== jP.object) return ZP(JP, {
          code: yP.invalid_type,
          expected: jP.object,
          received: JP.parsedType
        }), DP;
        const RP = this.discriminator,
          AP = JP.data[RP],
          fP = this.optionsMap.get(AP);
        return fP ? JP.common.async ? fP._parseAsync({
          data: JP.data,
          path: JP.path,
          parent: JP
        }) : fP._parseSync({
          data: JP.data,
          path: JP.path,
          parent: JP
        }) : (ZP(JP, {
          code: yP.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [RP]
        }), DP)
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
      static create(PP, JP, RP) {
        const AP = new Map;
        for (const fP of JP) {
          const JP = HJ(fP.shape[PP]);
          if (!JP.length) throw new Error(`A discriminator value for key \`${PP}\` could not be extracted from all schema options`);
          for (const RP of JP) {
            if (AP.has(RP)) throw new Error(`Discriminator property ${String(PP)} has duplicate value ${String(RP)}`);
            AP.set(RP, fP)
          }
        }
        return new ZJ({
          typeName: UJ.ZodDiscriminatedUnion,
          discriminator: PP,
          options: JP,
          optionsMap: AP,
          ...FP(RP)
        })
      }
    }

    function nJ(PP, JP) {
      const RP = vP(PP),
        AP = vP(JP);
      if (PP === JP) return {
        valid: !0,
        data: PP
      };
      if (RP === jP.object && AP === jP.object) {
        const RP = lP.objectKeys(JP),
          AP = lP.objectKeys(PP).filter((PP => -1 !== RP.indexOf(PP))),
          fP = {
            ...PP,
            ...JP
          };
        for (const sP of AP) {
          const RP = nJ(PP[sP], JP[sP]);
          if (!RP.valid) return {
            valid: !1
          };
          fP[sP] = RP.data
        }
        return {
          valid: !0,
          data: fP
        }
      }
      if (RP === jP.array && AP === jP.array) {
        if (PP.length !== JP.length) return {
          valid: !1
        };
        const RP = [];
        for (let AP = 0; AP < PP.length; AP++) {
          const fP = nJ(PP[AP], JP[AP]);
          if (!fP.valid) return {
            valid: !1
          };
          RP.push(fP.data)
        }
        return {
          valid: !0,
          data: RP
        }
      }
      return RP === jP.date && AP === jP.date && +PP === +JP ? {
        valid: !0,
        data: PP
      } : {
        valid: !1
      }
    }
    class DJ extends kP {
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP), AP = (PP, AP) => {
          if (aP(PP) || aP(AP)) return DP;
          const fP = nJ(PP.value, AP.value);
          return fP.valid ? ((YP(PP) || YP(AP)) && JP.Ey(), {
            status: JP.value,
            value: fP.data
          }) : (ZP(RP, {
            code: yP.invalid_intersection_types
          }), DP)
        };
        return RP.common.async ? Promise.all([this._def.left._parseAsync({
          data: RP.data,
          path: RP.path,
          parent: RP
        }), this._def.right._parseAsync({
          data: RP.data,
          path: RP.path,
          parent: RP
        })]).then((PP => {
          let [JP, RP] = PP;
          return AP(JP, RP)
        })) : AP(this._def.left._parseSync({
          data: RP.data,
          path: RP.path,
          parent: RP
        }), this._def.right._parseSync({
          data: RP.data,
          path: RP.path,
          parent: RP
        }))
      }
    }
    DJ.create = (PP, JP, RP) => new DJ({
      left: PP,
      right: JP,
      typeName: UJ.ZodIntersection,
      ...FP(RP)
    });
    class TJ extends kP {
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP);
        if (RP.parsedType !== jP.array) return ZP(RP, {
          code: yP.invalid_type,
          expected: jP.array,
          received: RP.parsedType
        }), DP;
        if (RP.data.length < this._def.items.length) return ZP(RP, {
          code: yP.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), DP;
        !this._def.rest && RP.data.length > this._def.items.length && (ZP(RP, {
          code: yP.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), JP.Ey());
        const AP = [...RP.data].map(((PP, JP) => {
          const AP = this._def.items[JP] || this._def.rest;
          return AP ? AP._parse(new NP(RP, PP, RP.path, JP)) : null
        })).filter((PP => !!PP));
        return RP.common.async ? Promise.all(AP).then((PP => nP.mergeArray(JP, PP))) : nP.mergeArray(JP, AP)
      }
      get items() {
        return this._def.items
      }
      rest(PP) {
        return new TJ({
          ...this._def,
          rest: PP
        })
      }
    }
    TJ.create = (PP, JP) => {
      if (!Array.isArray(PP)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new TJ({
        items: PP,
        typeName: UJ.ZodTuple,
        rest: null,
        ...FP(JP)
      })
    };
    class hJ extends kP {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP);
        if (RP.parsedType !== jP.object) return ZP(RP, {
          code: yP.invalid_type,
          expected: jP.object,
          received: RP.parsedType
        }), DP;
        const AP = [],
          fP = this._def.keyType,
          sP = this._def.valueType;
        for (const SP in RP.data) AP.push({
          key: fP._parse(new NP(RP, SP, RP.path, SP)),
          value: sP._parse(new NP(RP, RP.data[SP], RP.path, SP)),
          alwaysSet: SP in RP.data
        });
        return RP.common.async ? nP.mergeObjectAsync(JP, AP) : nP.mergeObjectSync(JP, AP)
      }
      get element() {
        return this._def.valueType
      }
      static create(PP, JP, RP) {
        return new hJ(JP instanceof kP ? {
          keyType: PP,
          valueType: JP,
          typeName: UJ.ZodRecord,
          ...FP(RP)
        } : {
          keyType: RJ.create(),
          valueType: PP,
          typeName: UJ.ZodRecord,
          ...FP(JP)
        })
      }
    }
    class aJ extends kP {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP);
        if (RP.parsedType !== jP.map) return ZP(RP, {
          code: yP.invalid_type,
          expected: jP.map,
          received: RP.parsedType
        }), DP;
        const AP = this._def.keyType,
          fP = this._def.valueType,
          sP = [...RP.data.entries()].map(((PP, JP) => {
            let [sP, SP] = PP;
            return {
              key: AP._parse(new NP(RP, sP, RP.path, [JP, "key"])),
              value: fP._parse(new NP(RP, SP, RP.path, [JP, "value"]))
            }
          }));
        if (RP.common.async) {
          const PP = new Map;
          return Promise.resolve().then((async () => {
            for (const RP of sP) {
              const AP = await RP.key,
                fP = await RP.value;
              if ("aborted" === AP.status || "aborted" === fP.status) return DP;
              "Ey" !== AP.status && "Ey" !== fP.status || JP.Ey(), PP.set(AP.value, fP.value)
            }
            return {
              status: JP.value,
              value: PP
            }
          }))
        } {
          const PP = new Map;
          for (const RP of sP) {
            const AP = RP.key,
              fP = RP.value;
            if ("aborted" === AP.status || "aborted" === fP.status) return DP;
            "Ey" !== AP.status && "Ey" !== fP.status || JP.Ey(), PP.set(AP.value, fP.value)
          }
          return {
            status: JP.value,
            value: PP
          }
        }
      }
    }
    aJ.create = (PP, JP, RP) => new aJ({
      valueType: JP,
      keyType: PP,
      typeName: UJ.ZodMap,
      ...FP(RP)
    });
    class YJ extends kP {
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP);
        if (RP.parsedType !== jP.set) return ZP(RP, {
          code: yP.invalid_type,
          expected: jP.set,
          received: RP.parsedType
        }), DP;
        const AP = this._def;
        null !== AP.minSize && RP.data.size < AP.minSize.value && (ZP(RP, {
          code: yP.too_small,
          minimum: AP.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: AP.minSize.message
        }), JP.Ey()), null !== AP.maxSize && RP.data.size > AP.maxSize.value && (ZP(RP, {
          code: yP.too_big,
          maximum: AP.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: AP.maxSize.message
        }), JP.Ey());
        const fP = this._def.valueType;

        function sP(PP) {
          const RP = new Set;
          for (const AP of PP) {
            if ("aborted" === AP.status) return DP;
            "Ey" === AP.status && JP.Ey(), RP.add(AP.value)
          }
          return {
            status: JP.value,
            value: RP
          }
        }
        const SP = [...RP.data.values()].map(((PP, JP) => fP._parse(new NP(RP, PP, RP.path, JP))));
        return RP.common.async ? Promise.all(SP).then((PP => sP(PP))) : sP(SP)
      }
      min(PP, JP) {
        return new YJ({
          ...this._def,
          minSize: {
            value: PP,
            message: rP.toString(JP)
          }
        })
      }
      max(PP, JP) {
        return new YJ({
          ...this._def,
          maxSize: {
            value: PP,
            message: rP.toString(JP)
          }
        })
      }
      size(PP, JP) {
        return this.min(PP, JP).max(PP, JP)
      }
      nonempty(PP) {
        return this.min(1, PP)
      }
    }
    YJ.create = (PP, JP) => new YJ({
      valueType: PP,
      minSize: null,
      maxSize: null,
      typeName: UJ.ZodSet,
      ...FP(JP)
    });
    class iJ extends kP {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP);
        if (JP.parsedType !== jP.function) return ZP(JP, {
          code: yP.invalid_type,
          expected: jP.function,
          received: JP.parsedType
        }), DP;

        function RP(PP, RP) {
          return HP({
            data: PP,
            path: JP.path,
            errorMaps: [JP.common.contextualErrorMap, JP.schemaErrorMap, LP(), pP].filter((PP => !!PP)),
            issueData: {
              code: yP.invalid_arguments,
              argumentsError: RP
            }
          })
        }

        function AP(PP, RP) {
          return HP({
            data: PP,
            path: JP.path,
            errorMaps: [JP.common.contextualErrorMap, JP.schemaErrorMap, LP(), pP].filter((PP => !!PP)),
            issueData: {
              code: yP.invalid_return_type,
              returnTypeError: RP
            }
          })
        }
        const fP = {
            errorMap: JP.common.contextualErrorMap
          },
          sP = JP.data;
        if (this._def.returns instanceof oJ) {
          const PP = this;
          return hP((async function() {
            for (var JP = arguments.length, SP = new Array(JP), GP = 0; GP < JP; GP++) SP[GP] = arguments[GP];
            const lP = new zP([]),
              wP = await PP._def.args.parseAsync(SP, fP).catch((PP => {
                throw lP.addIssue(RP(SP, PP)), lP
              })),
              IP = await Reflect.apply(sP, this, wP);
            return await PP._def.returns._def.type.parseAsync(IP, fP).catch((PP => {
              throw lP.addIssue(AP(IP, PP)), lP
            }))
          }))
        } {
          const PP = this;
          return hP((function() {
            for (var JP = arguments.length, SP = new Array(JP), GP = 0; GP < JP; GP++) SP[GP] = arguments[GP];
            const lP = PP._def.args.safeParse(SP, fP);
            if (!lP.success) throw new zP([RP(SP, lP.error)]);
            const wP = Reflect.apply(sP, this, lP.data),
              IP = PP._def.returns.safeParse(wP, fP);
            if (!IP.success) throw new zP([AP(wP, IP.error)]);
            return IP.data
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
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return new iJ({
          ...this._def,
          args: TJ.create(JP).rest(jJ.create())
        })
      }
      returns(PP) {
        return new iJ({
          ...this._def,
          returns: PP
        })
      }
      implement(PP) {
        return this.parse(PP)
      }
      strictImplement(PP) {
        return this.parse(PP)
      }
      static create(PP, JP, RP) {
        return new iJ({
          args: PP || TJ.create([]).rest(jJ.create()),
          returns: JP || jJ.create(),
          typeName: UJ.ZodFunction,
          ...FP(RP)
        })
      }
    }
    class WJ extends kP {
      get schema() {
        return this._def.getter()
      }
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP);
        return this._def.getter()._parse({
          data: JP.data,
          path: JP.path,
          parent: JP
        })
      }
    }
    WJ.create = (PP, JP) => new WJ({
      getter: PP,
      typeName: UJ.ZodLazy,
      ...FP(JP)
    });
    class mJ extends kP {
      _parse(PP) {
        if (PP.data !== this._def.value) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            received: JP.data,
            code: yP.invalid_literal,
            expected: this._def.value
          }), DP
        }
        return {
          status: "valid",
          value: PP.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function OJ(PP, JP) {
      return new rJ({
        values: PP,
        typeName: UJ.ZodEnum,
        ...FP(JP)
      })
    }
    mJ.create = (PP, JP) => new mJ({
      value: PP,
      typeName: UJ.ZodLiteral,
      ...FP(JP)
    });
    class rJ extends kP {
      constructor() {
        super(...arguments), XP.set(this, void 0)
      }
      _parse(PP) {
        if ("string" !== typeof PP.data) {
          const JP = this._getOrReturnCtx(PP),
            RP = this._def.values;
          return ZP(JP, {
            expected: lP.joinValues(RP),
            received: JP.parsedType,
            code: yP.invalid_type
          }), DP
        }
        if (mP(this, XP) || OP(this, XP, new Set(this._def.values)), !mP(this, XP).has(PP.data)) {
          const JP = this._getOrReturnCtx(PP),
            RP = this._def.values;
          return ZP(JP, {
            received: JP.data,
            code: yP.invalid_enum_value,
            options: RP
          }), DP
        }
        return hP(PP.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const PP = {};
        for (const JP of this._def.values) PP[JP] = JP;
        return PP
      }
      get Values() {
        const PP = {};
        for (const JP of this._def.values) PP[JP] = JP;
        return PP
      }
      get Enum() {
        const PP = {};
        for (const JP of this._def.values) PP[JP] = JP;
        return PP
      }
      extract(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return rJ.create(PP, {
          ...this._def,
          ...JP
        })
      }
      exclude(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return rJ.create(this.options.filter((JP => !PP.includes(JP))), {
          ...this._def,
          ...JP
        })
      }
    }
    XP = new WeakMap, rJ.create = OJ;
    class XJ extends kP {
      constructor() {
        super(...arguments), oP.set(this, void 0)
      }
      _parse(PP) {
        const JP = lP.getValidEnumValues(this._def.values),
          RP = this._getOrReturnCtx(PP);
        if (RP.parsedType !== jP.string && RP.parsedType !== jP.number) {
          const PP = lP.objectValues(JP);
          return ZP(RP, {
            expected: lP.joinValues(PP),
            received: RP.parsedType,
            code: yP.invalid_type
          }), DP
        }
        if (mP(this, oP) || OP(this, oP, new Set(lP.getValidEnumValues(this._def.values))), !mP(this, oP).has(PP.data)) {
          const PP = lP.objectValues(JP);
          return ZP(RP, {
            received: RP.data,
            code: yP.invalid_enum_value,
            options: PP
          }), DP
        }
        return hP(PP.data)
      }
      get enum() {
        return this._def.values
      }
    }
    oP = new WeakMap, XJ.create = (PP, JP) => new XJ({
      values: PP,
      typeName: UJ.ZodNativeEnum,
      ...FP(JP)
    });
    class oJ extends kP {
      unwrap() {
        return this._def.type
      }
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP);
        if (JP.parsedType !== jP.promise && !1 === JP.common.async) return ZP(JP, {
          code: yP.invalid_type,
          expected: jP.promise,
          received: JP.parsedType
        }), DP;
        const RP = JP.parsedType === jP.promise ? JP.data : Promise.resolve(JP.data);
        return hP(RP.then((PP => this._def.type.parseAsync(PP, {
          path: JP.path,
          errorMap: JP.common.contextualErrorMap
        }))))
      }
    }
    oJ.create = (PP, JP) => new oJ({
      type: PP,
      typeName: UJ.ZodPromise,
      ...FP(JP)
    });
    class NJ extends kP {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === UJ.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP), AP = this._def.effect || null, fP = {
          addIssue: PP => {
            ZP(RP, PP), PP.fatal ? JP.abort() : JP.Ey()
          },
          get path() {
            return RP.path
          }
        };
        if (fP.addIssue = fP.addIssue.bind(fP), "preprocess" === AP.type) {
          const PP = AP.transform(RP.data, fP);
          if (RP.common.async) return Promise.resolve(PP).then((async PP => {
            if ("aborted" === JP.value) return DP;
            const AP = await this._def.schema._parseAsync({
              data: PP,
              path: RP.path,
              parent: RP
            });
            return "aborted" === AP.status ? DP : "Ey" === AP.status || "Ey" === JP.value ? TP(AP.value) : AP
          }));
          {
            if ("aborted" === JP.value) return DP;
            const AP = this._def.schema._parseSync({
              data: PP,
              path: RP.path,
              parent: RP
            });
            return "aborted" === AP.status ? DP : "Ey" === AP.status || "Ey" === JP.value ? TP(AP.value) : AP
          }
        }
        if ("refinement" === AP.type) {
          const PP = PP => {
            const JP = AP.refinement(PP, fP);
            if (RP.common.async) return Promise.resolve(JP);
            if (JP instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return PP
          };
          if (!1 === RP.common.async) {
            const AP = this._def.schema._parseSync({
              data: RP.data,
              path: RP.path,
              parent: RP
            });
            return "aborted" === AP.status ? DP : ("Ey" === AP.status && JP.Ey(), PP(AP.value), {
              status: JP.value,
              value: AP.value
            })
          }
          return this._def.schema._parseAsync({
            data: RP.data,
            path: RP.path,
            parent: RP
          }).then((RP => "aborted" === RP.status ? DP : ("Ey" === RP.status && JP.Ey(), PP(RP.value).then((() => ({
            status: JP.value,
            value: RP.value
          }))))))
        }
        if ("transform" === AP.type) {
          if (!1 === RP.common.async) {
            const PP = this._def.schema._parseSync({
              data: RP.data,
              path: RP.path,
              parent: RP
            });
            if (!iP(PP)) return PP;
            const sP = AP.transform(PP.value, fP);
            if (sP instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: JP.value,
              value: sP
            }
          }
          return this._def.schema._parseAsync({
            data: RP.data,
            path: RP.path,
            parent: RP
          }).then((PP => iP(PP) ? Promise.resolve(AP.transform(PP.value, fP)).then((PP => ({
            status: JP.value,
            value: PP
          }))) : PP))
        }
        lP.assertNever(AP)
      }
    }
    NJ.create = (PP, JP, RP) => new NJ({
      schema: PP,
      typeName: UJ.ZodEffects,
      effect: JP,
      ...FP(RP)
    }), NJ.createWithPreprocess = (PP, JP, RP) => new NJ({
      schema: JP,
      effect: {
        type: "preprocess",
        transform: PP
      },
      typeName: UJ.ZodEffects,
      ...FP(RP)
    });
    class cJ extends kP {
      _parse(PP) {
        return this._getType(PP) === jP.undefined ? hP(void 0) : this._def.innerType._parse(PP)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    cJ.create = (PP, JP) => new cJ({
      innerType: PP,
      typeName: UJ.ZodOptional,
      ...FP(JP)
    });
    class FJ extends kP {
      _parse(PP) {
        return this._getType(PP) === jP.null ? hP(null) : this._def.innerType._parse(PP)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    FJ.create = (PP, JP) => new FJ({
      innerType: PP,
      typeName: UJ.ZodNullable,
      ...FP(JP)
    });
    class kJ extends kP {
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP);
        let RP = JP.data;
        return JP.parsedType === jP.undefined && (RP = this._def.defaultValue()), this._def.innerType._parse({
          data: RP,
          path: JP.path,
          parent: JP
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    kJ.create = (PP, JP) => new kJ({
      innerType: PP,
      typeName: UJ.ZodDefault,
      defaultValue: "function" === typeof JP.default ? JP.default : () => JP.default,
      ...FP(JP)
    });
    class qJ extends kP {
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP), RP = {
          ...JP,
          common: {
            ...JP.common,
            issues: []
          }
        }, AP = this._def.innerType._parse({
          data: RP.data,
          path: RP.path,
          parent: {
            ...RP
          }
        });
        return WP(AP) ? AP.then((PP => ({
          status: "valid",
          value: "valid" === PP.status ? PP.value : this._def.catchValue({
            get error() {
              return new zP(RP.common.issues)
            },
            input: RP.data
          })
        }))) : {
          status: "valid",
          value: "valid" === AP.status ? AP.value : this._def.catchValue({
            get error() {
              return new zP(RP.common.issues)
            },
            input: RP.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    qJ.create = (PP, JP) => new qJ({
      innerType: PP,
      typeName: UJ.ZodCatch,
      catchValue: "function" === typeof JP.catch ? JP.catch : () => JP.catch,
      ...FP(JP)
    });
    class eJ extends kP {
      _parse(PP) {
        if (this._getType(PP) !== jP.nan) {
          const JP = this._getOrReturnCtx(PP);
          return ZP(JP, {
            code: yP.invalid_type,
            expected: jP.nan,
            received: JP.parsedType
          }), DP
        }
        return {
          status: "valid",
          value: PP.data
        }
      }
    }
    eJ.create = PP => new eJ({
      typeName: UJ.ZodNaN,
      ...FP(PP)
    });
    const dJ = Symbol("zod_brand");
    class KJ extends kP {
      _parse(PP) {
        const {
          ctx: JP
        } = this._processInputParams(PP), RP = JP.data;
        return this._def.type._parse({
          data: RP,
          path: JP.path,
          parent: JP
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class BJ extends kP {
      _parse(PP) {
        const {
          status: JP,
          ctx: RP
        } = this._processInputParams(PP);
        if (RP.common.async) {
          return (async () => {
            const PP = await this._def.in._parseAsync({
              data: RP.data,
              path: RP.path,
              parent: RP
            });
            return "aborted" === PP.status ? DP : "Ey" === PP.status ? (JP.Ey(), TP(PP.value)) : this._def.out._parseAsync({
              data: PP.value,
              path: RP.path,
              parent: RP
            })
          })()
        } {
          const PP = this._def.in._parseSync({
            data: RP.data,
            path: RP.path,
            parent: RP
          });
          return "aborted" === PP.status ? DP : "Ey" === PP.status ? (JP.Ey(), {
            status: "Ey",
            value: PP.value
          }) : this._def.out._parseSync({
            data: PP.value,
            path: RP.path,
            parent: RP
          })
        }
      }
      static create(PP, JP) {
        return new BJ({
          in: PP,
          out: JP,
          typeName: UJ.ZodPipeline
        })
      }
    }
    class QJ extends kP {
      _parse(PP) {
        const JP = this._def.innerType._parse(PP),
          RP = PP => (iP(PP) && (PP.value = Object.freeze(PP.value)), PP);
        return WP(JP) ? JP.then((PP => RP(PP))) : RP(JP)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function CJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        RP = arguments.length > 2 ? arguments[2] : void 0;
      return PP ? gJ.create().superRefine(((AP, fP) => {
        var sP, SP;
        if (!PP(AP)) {
          const PP = "function" === typeof JP ? JP(AP) : "string" === typeof JP ? {
              message: JP
            } : JP,
            GP = null === (SP = null !== (sP = PP.fatal) && void 0 !== sP ? sP : RP) || void 0 === SP || SP,
            lP = "string" === typeof PP ? {
              message: PP
            } : PP;
          fP.addIssue({
            code: "custom",
            ...lP,
            fatal: GP
          })
        }
      })) : gJ.create()
    }
    QJ.create = (PP, JP) => new QJ({
      innerType: PP,
      typeName: UJ.ZodReadonly,
      ...FP(JP)
    });
    const MJ = {
      object: xJ.lazycreate
    };
    var UJ;
    ! function(PP) {
      PP.ZodString = "ZodString", PP.ZodNumber = "ZodNumber", PP.ZodNaN = "ZodNaN", PP.ZodBigInt = "ZodBigInt", PP.ZodBoolean = "ZodBoolean", PP.ZodDate = "ZodDate", PP.ZodSymbol = "ZodSymbol", PP.ZodUndefined = "ZodUndefined", PP.ZodNull = "ZodNull", PP.ZodAny = "ZodAny", PP.ZodUnknown = "ZodUnknown", PP.ZodNever = "ZodNever", PP.ZodVoid = "ZodVoid", PP.ZodArray = "ZodArray", PP.ZodObject = "ZodObject", PP.ZodUnion = "ZodUnion", PP.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", PP.ZodIntersection = "ZodIntersection", PP.ZodTuple = "ZodTuple", PP.ZodRecord = "ZodRecord", PP.ZodMap = "ZodMap", PP.ZodSet = "ZodSet", PP.ZodFunction = "ZodFunction", PP.ZodLazy = "ZodLazy", PP.ZodLiteral = "ZodLiteral", PP.ZodEnum = "ZodEnum", PP.ZodEffects = "ZodEffects", PP.ZodNativeEnum = "ZodNativeEnum", PP.ZodOptional = "ZodOptional", PP.ZodNullable = "ZodNullable", PP.ZodDefault = "ZodDefault", PP.ZodCatch = "ZodCatch", PP.ZodPromise = "ZodPromise", PP.ZodBranded = "ZodBranded", PP.ZodPipeline = "ZodPipeline", PP.ZodReadonly = "ZodReadonly"
    }(UJ || (UJ = {}));
    const tJ = RJ.create,
      bJ = fJ.create,
      VJ = eJ.create,
      EJ = sJ.create,
      uJ = SJ.create,
      PR = GJ.create,
      JR = lJ.create,
      RR = wJ.create,
      AR = IJ.create,
      fR = gJ.create,
      sR = jJ.create,
      SR = vJ.create,
      GR = yJ.create,
      lR = zJ.create,
      wR = xJ.create,
      IR = xJ.strictCreate,
      gR = LJ.create,
      jR = ZJ.create,
      vR = DJ.create,
      yR = TJ.create,
      zR = hJ.create,
      pR = aJ.create,
      xR = YJ.create,
      LR = iJ.create,
      HR = WJ.create,
      ZR = mJ.create,
      nR = rJ.create,
      DR = XJ.create,
      TR = oJ.create,
      hR = NJ.create,
      aR = cJ.create,
      YR = FJ.create,
      iR = NJ.createWithPreprocess,
      WR = BJ.create,
      mR = {
        string: PP => RJ.create({
          ...PP,
          coerce: !0
        }),
        number: PP => fJ.create({
          ...PP,
          coerce: !0
        }),
        boolean: PP => SJ.create({
          ...PP,
          coerce: !0
        }),
        bigint: PP => sJ.create({
          ...PP,
          coerce: !0
        }),
        date: PP => GJ.create({
          ...PP,
          coerce: !0
        })
      },
      OR = DP;
    var rR, XR = Object.freeze({
        __proto__: null,
        defaultErrorMap: pP,
        setErrorMap: function(PP) {
          xP = PP
        },
        getErrorMap: LP,
        makeIssue: HP,
        EMPTY_PATH: [],
        addIssueToContext: ZP,
        ParseStatus: nP,
        INVALID: DP,
        DIRTY: TP,
        OK: hP,
        isAborted: aP,
        isDirty: YP,
        isValid: iP,
        isAsync: WP,
        get util() {
          return lP
        },
        get objectUtil() {
          return wP
        },
        ZodParsedType: jP,
        getParsedType: vP,
        ZodType: kP,
        datetimeRegex: PJ,
        ZodString: RJ,
        ZodNumber: fJ,
        ZodBigInt: sJ,
        ZodBoolean: SJ,
        ZodDate: GJ,
        ZodSymbol: lJ,
        ZodUndefined: wJ,
        ZodNull: IJ,
        ZodAny: gJ,
        ZodUnknown: jJ,
        ZodNever: vJ,
        ZodVoid: yJ,
        ZodArray: zJ,
        ZodObject: xJ,
        ZodUnion: LJ,
        ZodDiscriminatedUnion: ZJ,
        ZodIntersection: DJ,
        ZodTuple: TJ,
        ZodRecord: hJ,
        ZodMap: aJ,
        ZodSet: YJ,
        ZodFunction: iJ,
        ZodLazy: WJ,
        ZodLiteral: mJ,
        ZodEnum: rJ,
        ZodNativeEnum: XJ,
        ZodPromise: oJ,
        ZodEffects: NJ,
        ZodTransformer: NJ,
        ZodOptional: cJ,
        ZodNullable: FJ,
        ZodDefault: kJ,
        ZodCatch: qJ,
        ZodNaN: eJ,
        BRAND: dJ,
        ZodBranded: KJ,
        ZodPipeline: BJ,
        ZodReadonly: QJ,
        custom: CJ,
        Schema: kP,
        ZodSchema: kP,
        late: MJ,
        get ZodFirstPartyTypeKind() {
          return UJ
        },
        coerce: mR,
        any: fR,
        array: lR,
        bigint: EJ,
        boolean: uJ,
        date: PR,
        discriminatedUnion: jR,
        effect: hR,
        enum: nR,
        function: LR,
        instanceof: function(PP) {
          return CJ((JP => JP instanceof PP), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${PP.name}`
          })
        },
        intersection: vR,
        lazy: HR,
        literal: ZR,
        map: pR,
        nan: VJ,
        nativeEnum: DR,
        never: SR,
        null: AR,
        nullable: YR,
        number: bJ,
        object: wR,
        oboolean: () => uJ().optional(),
        onumber: () => bJ().optional(),
        optional: aR,
        ostring: () => tJ().optional(),
        pipeline: WR,
        preprocess: iR,
        promise: TR,
        record: zR,
        set: xR,
        strictObject: IR,
        string: tJ,
        symbol: JR,
        transformer: hR,
        tuple: yR,
        undefined: RR,
        union: gR,
        unknown: sR,
        void: GR,
        NEVER: OR,
        ZodIssueCode: yP,
        quotelessJson: PP => JSON.stringify(PP, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: zP
      }),
      oR = {
        exports: {}
      };
    var NR = (rR || (rR = 1, function(PP) {
        var JP = function(PP) {
          var RP = 1e7,
            AP = 9007199254740992,
            fP = jP(AP),
            sP = "0123456789abcdefghijklmnopqrstuvwxyz",
            SP = "function" === typeof BigInt;

          function GP(PP, JP, RP, AP) {
            return "undefined" === typeof PP ? GP[0] : "undefined" === typeof JP || 10 === +JP && !RP ? VP(PP) : CP(PP, JP, RP, AP)
          }

          function lP(PP, JP) {
            this.value = PP, this.sign = JP, this.isSmall = !1
          }

          function wP(PP) {
            this.value = PP, this.sign = PP < 0, this.isSmall = !0
          }

          function IP(PP) {
            this.value = PP
          }

          function gP(PP) {
            return -AP < PP && PP < AP
          }

          function jP(PP) {
            return PP < 1e7 ? [PP] : PP < 1e14 ? [PP % 1e7, Math.floor(PP / 1e7)] : [PP % 1e7, Math.floor(PP / 1e7) % 1e7, Math.floor(PP / 1e14)]
          }

          function vP(PP) {
            yP(PP);
            var JP = PP.length;
            if (JP < 4 && OP(PP, fP) < 0) switch (JP) {
              case 0:
                return 0;
              case 1:
                return PP[0];
              case 2:
                return PP[0] + PP[1] * RP;
              default:
                return PP[0] + (PP[1] + PP[2] * RP) * RP
            }
            return PP
          }

          function yP(PP) {
            for (var JP = PP.length; 0 === PP[--JP];);
            PP.length = JP + 1
          }

          function zP(PP) {
            for (var JP = new Array(PP), RP = -1; ++RP < PP;) JP[RP] = 0;
            return JP
          }

          function pP(PP) {
            return PP > 0 ? Math.floor(PP) : Math.ceil(PP)
          }

          function xP(PP, JP) {
            var AP, fP, sP = PP.length,
              SP = JP.length,
              GP = new Array(sP),
              lP = 0,
              wP = RP;
            for (fP = 0; fP < SP; fP++) lP = (AP = PP[fP] + JP[fP] + lP) >= wP ? 1 : 0, GP[fP] = AP - lP * wP;
            for (; fP < sP;) lP = (AP = PP[fP] + lP) === wP ? 1 : 0, GP[fP++] = AP - lP * wP;
            return lP > 0 && GP.push(lP), GP
          }

          function LP(PP, JP) {
            return PP.length >= JP.length ? xP(PP, JP) : xP(JP, PP)
          }

          function HP(PP, JP) {
            var AP, fP, sP = PP.length,
              SP = new Array(sP),
              GP = RP;
            for (fP = 0; fP < sP; fP++) AP = PP[fP] - GP + JP, JP = Math.floor(AP / GP), SP[fP] = AP - JP * GP, JP += 1;
            for (; JP > 0;) SP[fP++] = JP % GP, JP = Math.floor(JP / GP);
            return SP
          }

          function ZP(PP, JP) {
            var AP, fP, sP = PP.length,
              SP = JP.length,
              GP = new Array(sP),
              lP = 0,
              wP = RP;
            for (AP = 0; AP < SP; AP++)(fP = PP[AP] - lP - JP[AP]) < 0 ? (fP += wP, lP = 1) : lP = 0, GP[AP] = fP;
            for (AP = SP; AP < sP; AP++) {
              if (!((fP = PP[AP] - lP) < 0)) {
                GP[AP++] = fP;
                break
              }
              fP += wP, GP[AP] = fP
            }
            for (; AP < sP; AP++) GP[AP] = PP[AP];
            return yP(GP), GP
          }

          function nP(PP, JP, AP) {
            var fP, sP, SP = PP.length,
              GP = new Array(SP),
              IP = -JP,
              gP = RP;
            for (fP = 0; fP < SP; fP++) sP = PP[fP] + IP, IP = Math.floor(sP / gP), sP %= gP, GP[fP] = sP < 0 ? sP + gP : sP;
            return "number" === typeof(GP = vP(GP)) ? (AP && (GP = -GP), new wP(GP)) : new lP(GP, AP)
          }

          function DP(PP, JP) {
            var AP, fP, sP, SP, GP = PP.length,
              lP = JP.length,
              wP = zP(GP + lP),
              IP = RP;
            for (sP = 0; sP < GP; ++sP) {
              SP = PP[sP];
              for (var gP = 0; gP < lP; ++gP) AP = SP * JP[gP] + wP[sP + gP], fP = Math.floor(AP / IP), wP[sP + gP] = AP - fP * IP, wP[sP + gP + 1] += fP
            }
            return yP(wP), wP
          }

          function TP(PP, JP) {
            var AP, fP, sP = PP.length,
              SP = new Array(sP),
              GP = RP,
              lP = 0;
            for (fP = 0; fP < sP; fP++) AP = PP[fP] * JP + lP, lP = Math.floor(AP / GP), SP[fP] = AP - lP * GP;
            for (; lP > 0;) SP[fP++] = lP % GP, lP = Math.floor(lP / GP);
            return SP
          }

          function hP(PP, JP) {
            for (var RP = []; JP-- > 0;) RP.push(0);
            return RP.concat(PP)
          }

          function aP(PP, JP) {
            var RP = Math.max(PP.length, JP.length);
            if (RP <= 30) return DP(PP, JP);
            RP = Math.ceil(RP / 2);
            var AP = PP.slice(RP),
              fP = PP.slice(0, RP),
              sP = JP.slice(RP),
              SP = JP.slice(0, RP),
              GP = aP(fP, SP),
              lP = aP(AP, sP),
              wP = aP(LP(fP, AP), LP(SP, sP)),
              IP = LP(LP(GP, hP(ZP(ZP(wP, GP), lP), RP)), hP(lP, 2 * RP));
            return yP(IP), IP
          }

          function YP(PP, JP, AP) {
            return new lP(PP < RP ? TP(JP, PP) : DP(JP, jP(PP)), AP)
          }

          function iP(PP) {
            var JP, AP, fP, sP, SP = PP.length,
              GP = zP(SP + SP),
              lP = RP;
            for (fP = 0; fP < SP; fP++) {
              AP = 0 - (sP = PP[fP]) * sP;
              for (var wP = fP; wP < SP; wP++) JP = sP * PP[wP] * 2 + GP[fP + wP] + AP, AP = Math.floor(JP / lP), GP[fP + wP] = JP - AP * lP;
              GP[fP + SP] = AP
            }
            return yP(GP), GP
          }

          function WP(PP, JP) {
            var AP, fP, sP, SP, GP = PP.length,
              lP = zP(GP),
              wP = RP;
            for (sP = 0, AP = GP - 1; AP >= 0; --AP) sP = (SP = sP * wP + PP[AP]) - (fP = pP(SP / JP)) * JP, lP[AP] = 0 | fP;
            return [lP, 0 | sP]
          }

          function mP(PP, JP) {
            var AP, fP = VP(JP);
            if (SP) return [new IP(PP.value / fP.value), new IP(PP.value % fP.value)];
            var sP, gP = PP.value,
              xP = fP.value;
            if (0 === xP) throw new Error("Cannot divide by zero");
            if (PP.isSmall) return fP.isSmall ? [new wP(pP(gP / xP)), new wP(gP % xP)] : [GP[0], PP];
            if (fP.isSmall) {
              if (1 === xP) return [PP, GP[0]];
              if (-1 == xP) return [PP.By(), GP[0]];
              var LP = Math.abs(xP);
              if (LP < RP) {
                sP = vP((AP = WP(gP, LP))[0]);
                var HP = AP[1];
                return PP.sign && (HP = -HP), "number" === typeof sP ? (PP.sign !== fP.sign && (sP = -sP), [new wP(sP), new wP(HP)]) : [new lP(sP, PP.sign !== fP.sign), new wP(HP)]
              }
              xP = jP(LP)
            }
            var nP = OP(gP, xP);
            if (-1 === nP) return [GP[0], PP];
            if (0 === nP) return [GP[PP.sign === fP.sign ? 1 : -1], GP[0]];
            AP = gP.length + xP.length <= 200 ? function(PP, JP) {
              var AP, fP, sP, SP, GP, lP, wP, IP = PP.length,
                gP = JP.length,
                jP = RP,
                yP = zP(JP.length),
                pP = JP[gP - 1],
                xP = Math.ceil(jP / (2 * pP)),
                LP = TP(PP, xP),
                HP = TP(JP, xP);
              for (LP.length <= IP && LP.push(0), HP.push(0), pP = HP[gP - 1], fP = IP - gP; fP >= 0; fP--) {
                for (AP = jP - 1, LP[fP + gP] !== pP && (AP = Math.floor((LP[fP + gP] * jP + LP[fP + gP - 1]) / pP)), sP = 0, SP = 0, lP = HP.length, GP = 0; GP < lP; GP++) sP += AP * HP[GP], wP = Math.floor(sP / jP), SP += LP[fP + GP] - (sP - wP * jP), sP = wP, SP < 0 ? (LP[fP + GP] = SP + jP, SP = -1) : (LP[fP + GP] = SP, SP = 0);
                for (; 0 !== SP;) {
                  for (AP -= 1, sP = 0, GP = 0; GP < lP; GP++)(sP += LP[fP + GP] - jP + HP[GP]) < 0 ? (LP[fP + GP] = sP + jP, sP = 0) : (LP[fP + GP] = sP, sP = 1);
                  SP += sP
                }
                yP[fP] = AP
              }
              return LP = WP(LP, xP)[0], [vP(yP), vP(LP)]
            }(gP, xP) : function(PP, JP) {
              for (var AP, fP, sP, SP, GP, lP = PP.length, wP = JP.length, IP = [], gP = [], jP = RP; lP;)
                if (gP.unshift(PP[--lP]), yP(gP), OP(gP, JP) < 0) IP.push(0);
                else {
                  sP = gP[(fP = gP.length) - 1] * jP + gP[fP - 2], SP = JP[wP - 1] * jP + JP[wP - 2], fP > wP && (sP = (sP + 1) * jP), AP = Math.ceil(sP / SP);
                  do {
                    if (OP(GP = TP(JP, AP), gP) <= 0) break;
                    AP--
                  } while (AP);
                  IP.push(AP), gP = ZP(gP, GP)
                } return IP.reverse(), [vP(IP), vP(gP)]
            }(gP, xP), sP = AP[0];
            var DP = PP.sign !== fP.sign,
              hP = AP[1],
              aP = PP.sign;
            return "number" === typeof sP ? (DP && (sP = -sP), sP = new wP(sP)) : sP = new lP(sP, DP), "number" === typeof hP ? (aP && (hP = -hP), hP = new wP(hP)) : hP = new lP(hP, aP), [sP, hP]
          }

          function OP(PP, JP) {
            if (PP.length !== JP.length) return PP.length > JP.length ? 1 : -1;
            for (var RP = PP.length - 1; RP >= 0; RP--)
              if (PP[RP] !== JP[RP]) return PP[RP] > JP[RP] ? 1 : -1;
            return 0
          }

          function rP(PP) {
            var JP = PP.abs();
            return !JP.isUnit() && (!!(JP.equals(2) || JP.equals(3) || JP.equals(5)) || !(JP.isEven() || JP.isDivisibleBy(3) || JP.isDivisibleBy(5)) && (!!JP.lesser(49) || void 0))
          }

          function XP(PP, RP) {
            for (var AP, fP, sP, SP = PP.prev(), GP = SP, lP = 0; GP.isEven();) GP = GP.divide(2), lP++;
            PP: for (fP = 0; fP < RP.length; fP++)
              if (!PP.lesser(RP[fP]) && !(sP = JP(RP[fP]).modPow(GP, PP)).isUnit() && !sP.equals(SP)) {
                for (AP = lP - 1; 0 != AP; AP--) {
                  if ((sP = sP.square().mod(PP)).isUnit()) return !1;
                  if (sP.equals(SP)) continue PP
                }
                return !1
              }
            return !0
          }
          lP.prototype = Object.create(GP.prototype), wP.prototype = Object.create(GP.prototype), IP.prototype = Object.create(GP.prototype), lP.prototype.add = function(PP) {
            var JP = VP(PP);
            if (this.sign !== JP.sign) return this.subtract(JP.By());
            var RP = this.value,
              AP = JP.value;
            return JP.isSmall ? new lP(HP(RP, Math.abs(AP)), this.sign) : new lP(LP(RP, AP), this.sign)
          }, lP.prototype.plus = lP.prototype.add, wP.prototype.add = function(PP) {
            var JP = VP(PP),
              RP = this.value;
            if (RP < 0 !== JP.sign) return this.subtract(JP.By());
            var AP = JP.value;
            if (JP.isSmall) {
              if (gP(RP + AP)) return new wP(RP + AP);
              AP = jP(Math.abs(AP))
            }
            return new lP(HP(AP, Math.abs(RP)), RP < 0)
          }, wP.prototype.plus = wP.prototype.add, IP.prototype.add = function(PP) {
            return new IP(this.value + VP(PP).value)
          }, IP.prototype.plus = IP.prototype.add, lP.prototype.subtract = function(PP) {
            var JP = VP(PP);
            if (this.sign !== JP.sign) return this.add(JP.By());
            var RP = this.value,
              AP = JP.value;
            return JP.isSmall ? nP(RP, Math.abs(AP), this.sign) : function(PP, JP, RP) {
              var AP;
              return OP(PP, JP) >= 0 ? AP = ZP(PP, JP) : (AP = ZP(JP, PP), RP = !RP), "number" === typeof(AP = vP(AP)) ? (RP && (AP = -AP), new wP(AP)) : new lP(AP, RP)
            }(RP, AP, this.sign)
          }, lP.prototype.minus = lP.prototype.subtract, wP.prototype.subtract = function(PP) {
            var JP = VP(PP),
              RP = this.value;
            if (RP < 0 !== JP.sign) return this.add(JP.By());
            var AP = JP.value;
            return JP.isSmall ? new wP(RP - AP) : nP(AP, Math.abs(RP), RP >= 0)
          }, wP.prototype.minus = wP.prototype.subtract, IP.prototype.subtract = function(PP) {
            return new IP(this.value - VP(PP).value)
          }, IP.prototype.minus = IP.prototype.subtract, lP.prototype.By = function() {
            return new lP(this.value, !this.sign)
          }, wP.prototype.By = function() {
            var PP = this.sign,
              JP = new wP(-this.value);
            return JP.sign = !PP, JP
          }, IP.prototype.By = function() {
            return new IP(-this.value)
          }, lP.prototype.abs = function() {
            return new lP(this.value, !1)
          }, wP.prototype.abs = function() {
            return new wP(Math.abs(this.value))
          }, IP.prototype.abs = function() {
            return new IP(this.value >= 0 ? this.value : -this.value)
          }, lP.prototype.multiply = function(PP) {
            var JP, AP, fP, sP = VP(PP),
              SP = this.value,
              wP = sP.value,
              IP = this.sign !== sP.sign;
            if (sP.isSmall) {
              if (0 === wP) return GP[0];
              if (1 === wP) return this;
              if (-1 === wP) return this.By();
              if ((JP = Math.abs(wP)) < RP) return new lP(TP(SP, JP), IP);
              wP = jP(JP)
            }
            return AP = SP.length, fP = wP.length, new lP(-.012 * AP - .012 * fP + 15e-6 * AP * fP > 0 ? aP(SP, wP) : DP(SP, wP), IP)
          }, lP.prototype.times = lP.prototype.multiply, wP.prototype._multiplyBySmall = function(PP) {
            return gP(PP.value * this.value) ? new wP(PP.value * this.value) : YP(Math.abs(PP.value), jP(Math.abs(this.value)), this.sign !== PP.sign)
          }, lP.prototype._multiplyBySmall = function(PP) {
            return 0 === PP.value ? GP[0] : 1 === PP.value ? this : -1 === PP.value ? this.By() : YP(Math.abs(PP.value), this.value, this.sign !== PP.sign)
          }, wP.prototype.multiply = function(PP) {
            return VP(PP)._multiplyBySmall(this)
          }, wP.prototype.times = wP.prototype.multiply, IP.prototype.multiply = function(PP) {
            return new IP(this.value * VP(PP).value)
          }, IP.prototype.times = IP.prototype.multiply, lP.prototype.square = function() {
            return new lP(iP(this.value), !1)
          }, wP.prototype.square = function() {
            var PP = this.value * this.value;
            return gP(PP) ? new wP(PP) : new lP(iP(jP(Math.abs(this.value))), !1)
          }, IP.prototype.square = function(PP) {
            return new IP(this.value * this.value)
          }, lP.prototype.divmod = function(PP) {
            var JP = mP(this, PP);
            return {
              quotient: JP[0],
              remainder: JP[1]
            }
          }, IP.prototype.divmod = wP.prototype.divmod = lP.prototype.divmod, lP.prototype.divide = function(PP) {
            return mP(this, PP)[0]
          }, IP.prototype.over = IP.prototype.divide = function(PP) {
            return new IP(this.value / VP(PP).value)
          }, wP.prototype.over = wP.prototype.divide = lP.prototype.over = lP.prototype.divide, lP.prototype.mod = function(PP) {
            return mP(this, PP)[1]
          }, IP.prototype.mod = IP.prototype.remainder = function(PP) {
            return new IP(this.value % VP(PP).value)
          }, wP.prototype.remainder = wP.prototype.mod = lP.prototype.remainder = lP.prototype.mod, lP.prototype.pow = function(PP) {
            var JP, RP, AP, fP = VP(PP),
              sP = this.value,
              SP = fP.value;
            if (0 === SP) return GP[1];
            if (0 === sP) return GP[0];
            if (1 === sP) return GP[1];
            if (-1 === sP) return fP.isEven() ? GP[1] : GP[-1];
            if (fP.sign) return GP[0];
            if (!fP.isSmall) throw new Error("The exponent " + fP.toString() + " is too large.");
            if (this.isSmall && gP(JP = Math.pow(sP, SP))) return new wP(pP(JP));
            for (RP = this, AP = GP[1]; !0 & SP && (AP = AP.times(RP), --SP), 0 !== SP;) SP /= 2, RP = RP.square();
            return AP
          }, wP.prototype.pow = lP.prototype.pow, IP.prototype.pow = function(PP) {
            var JP = VP(PP),
              RP = this.value,
              AP = JP.value,
              fP = BigInt(0),
              sP = BigInt(1),
              SP = BigInt(2);
            if (AP === fP) return GP[1];
            if (RP === fP) return GP[0];
            if (RP === sP) return GP[1];
            if (RP === BigInt(-1)) return JP.isEven() ? GP[1] : GP[-1];
            if (JP.isNegative()) return new IP(fP);
            for (var lP = this, wP = GP[1];
              (AP & sP) === sP && (wP = wP.times(lP), --AP), AP !== fP;) AP /= SP, lP = lP.square();
            return wP
          }, lP.prototype.modPow = function(PP, JP) {
            if (PP = VP(PP), (JP = VP(JP)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var RP = GP[1],
              AP = this.mod(JP);
            for (PP.isNegative() && (PP = PP.multiply(GP[-1]), AP = AP.modInv(JP)); PP.isPositive();) {
              if (AP.isZero()) return GP[0];
              PP.isOdd() && (RP = RP.multiply(AP).mod(JP)), PP = PP.divide(2), AP = AP.square().mod(JP)
            }
            return RP
          }, IP.prototype.modPow = wP.prototype.modPow = lP.prototype.modPow, lP.prototype.compareAbs = function(PP) {
            var JP = VP(PP),
              RP = this.value,
              AP = JP.value;
            return JP.isSmall ? 1 : OP(RP, AP)
          }, wP.prototype.compareAbs = function(PP) {
            var JP = VP(PP),
              RP = Math.abs(this.value),
              AP = JP.value;
            return JP.isSmall ? RP === (AP = Math.abs(AP)) ? 0 : RP > AP ? 1 : -1 : -1
          }, IP.prototype.compareAbs = function(PP) {
            var JP = this.value,
              RP = VP(PP).value;
            return (JP = JP >= 0 ? JP : -JP) === (RP = RP >= 0 ? RP : -RP) ? 0 : JP > RP ? 1 : -1
          }, lP.prototype.compare = function(PP) {
            if (PP === 1 / 0) return -1;
            if (PP === -1 / 0) return 1;
            var JP = VP(PP),
              RP = this.value,
              AP = JP.value;
            return this.sign !== JP.sign ? JP.sign ? 1 : -1 : JP.isSmall ? this.sign ? -1 : 1 : OP(RP, AP) * (this.sign ? -1 : 1)
          }, lP.prototype.compareTo = lP.prototype.compare, wP.prototype.compare = function(PP) {
            if (PP === 1 / 0) return -1;
            if (PP === -1 / 0) return 1;
            var JP = VP(PP),
              RP = this.value,
              AP = JP.value;
            return JP.isSmall ? RP == AP ? 0 : RP > AP ? 1 : -1 : RP < 0 !== JP.sign ? RP < 0 ? -1 : 1 : RP < 0 ? 1 : -1
          }, wP.prototype.compareTo = wP.prototype.compare, IP.prototype.compare = function(PP) {
            if (PP === 1 / 0) return -1;
            if (PP === -1 / 0) return 1;
            var JP = this.value,
              RP = VP(PP).value;
            return JP === RP ? 0 : JP > RP ? 1 : -1
          }, IP.prototype.compareTo = IP.prototype.compare, lP.prototype.equals = function(PP) {
            return 0 === this.compare(PP)
          }, IP.prototype.eq = IP.prototype.equals = wP.prototype.eq = wP.prototype.equals = lP.prototype.eq = lP.prototype.equals, lP.prototype.notEquals = function(PP) {
            return 0 !== this.compare(PP)
          }, IP.prototype.neq = IP.prototype.notEquals = wP.prototype.neq = wP.prototype.notEquals = lP.prototype.neq = lP.prototype.notEquals, lP.prototype.greater = function(PP) {
            return this.compare(PP) > 0
          }, IP.prototype.gt = IP.prototype.greater = wP.prototype.gt = wP.prototype.greater = lP.prototype.gt = lP.prototype.greater, lP.prototype.lesser = function(PP) {
            return this.compare(PP) < 0
          }, IP.prototype.lt = IP.prototype.lesser = wP.prototype.lt = wP.prototype.lesser = lP.prototype.lt = lP.prototype.lesser, lP.prototype.greaterOrEquals = function(PP) {
            return this.compare(PP) >= 0
          }, IP.prototype.geq = IP.prototype.greaterOrEquals = wP.prototype.geq = wP.prototype.greaterOrEquals = lP.prototype.geq = lP.prototype.greaterOrEquals, lP.prototype.lesserOrEquals = function(PP) {
            return this.compare(PP) <= 0
          }, IP.prototype.leq = IP.prototype.lesserOrEquals = wP.prototype.leq = wP.prototype.lesserOrEquals = lP.prototype.leq = lP.prototype.lesserOrEquals, lP.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, wP.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, IP.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, lP.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, wP.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, IP.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, lP.prototype.isPositive = function() {
            return !this.sign
          }, wP.prototype.isPositive = function() {
            return this.value > 0
          }, IP.prototype.isPositive = wP.prototype.isPositive, lP.prototype.isNegative = function() {
            return this.sign
          }, wP.prototype.isNegative = function() {
            return this.value < 0
          }, IP.prototype.isNegative = wP.prototype.isNegative, lP.prototype.isUnit = function() {
            return !1
          }, wP.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, IP.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, lP.prototype.isZero = function() {
            return !1
          }, wP.prototype.isZero = function() {
            return 0 === this.value
          }, IP.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, lP.prototype.isDivisibleBy = function(PP) {
            var JP = VP(PP);
            return !JP.isZero() && (!!JP.isUnit() || (0 === JP.compareAbs(2) ? this.isEven() : this.mod(JP).isZero()))
          }, IP.prototype.isDivisibleBy = wP.prototype.isDivisibleBy = lP.prototype.isDivisibleBy, lP.prototype.isPrime = function(RP) {
            var AP = rP(this);
            if (AP !== PP) return AP;
            var fP = this.abs(),
              sP = fP.bitLength();
            if (sP <= 64) return XP(fP, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var SP = Math.log(2) * sP.toJSNumber(), GP = Math.ceil(!0 === RP ? 2 * Math.pow(SP, 2) : SP), lP = [], wP = 0; wP < GP; wP++) lP.push(JP(wP + 2));
            return XP(fP, lP)
          }, IP.prototype.isPrime = wP.prototype.isPrime = lP.prototype.isPrime, lP.prototype.isProbablePrime = function(RP, AP) {
            var fP = rP(this);
            if (fP !== PP) return fP;
            for (var sP = this.abs(), SP = RP === PP ? 5 : RP, GP = [], lP = 0; lP < SP; lP++) GP.push(JP.randBetween(2, sP.minus(2), AP));
            return XP(sP, GP)
          }, IP.prototype.isProbablePrime = wP.prototype.isProbablePrime = lP.prototype.isProbablePrime, lP.prototype.modInv = function(PP) {
            for (var RP, AP, fP, sP = JP.zero, SP = JP.one, GP = VP(PP), lP = this.abs(); !lP.isZero();) RP = GP.divide(lP), AP = sP, fP = GP, sP = SP, GP = lP, SP = AP.subtract(RP.multiply(SP)), lP = fP.subtract(RP.multiply(lP));
            if (!GP.isUnit()) throw new Error(this.toString() + " and " + PP.toString() + " are not co-prime");
            return -1 === sP.compare(0) && (sP = sP.add(PP)), this.isNegative() ? sP.By() : sP
          }, IP.prototype.modInv = wP.prototype.modInv = lP.prototype.modInv, lP.prototype.next = function() {
            var PP = this.value;
            return this.sign ? nP(PP, 1, this.sign) : new lP(HP(PP, 1), this.sign)
          }, wP.prototype.next = function() {
            var PP = this.value;
            return PP + 1 < AP ? new wP(PP + 1) : new lP(fP, !1)
          }, IP.prototype.next = function() {
            return new IP(this.value + BigInt(1))
          }, lP.prototype.prev = function() {
            var PP = this.value;
            return this.sign ? new lP(HP(PP, 1), !0) : nP(PP, 1, this.sign)
          }, wP.prototype.prev = function() {
            var PP = this.value;
            return PP - 1 > -AP ? new wP(PP - 1) : new lP(fP, !0)
          }, IP.prototype.prev = function() {
            return new IP(this.value - BigInt(1))
          };
          for (var oP = [1]; 2 * oP[oP.length - 1] <= RP;) oP.push(2 * oP[oP.length - 1]);
          var NP = oP.length,
            cP = oP[NP - 1];

          function FP(PP) {
            return Math.abs(PP) <= RP
          }

          function kP(PP, RP, AP) {
            RP = VP(RP);
            for (var fP = PP.isNegative(), sP = RP.isNegative(), SP = fP ? PP.not() : PP, GP = sP ? RP.not() : RP, lP = 0, wP = 0, IP = null, gP = null, jP = []; !SP.isZero() || !GP.isZero();) lP = (IP = mP(SP, cP))[1].toJSNumber(), fP && (lP = cP - 1 - lP), wP = (gP = mP(GP, cP))[1].toJSNumber(), sP && (wP = cP - 1 - wP), SP = IP[0], GP = gP[0], jP.push(AP(lP, wP));
            for (var vP = 0 !== AP(fP ? 1 : 0, sP ? 1 : 0) ? JP(-1) : JP(0), yP = jP.length - 1; yP >= 0; yP -= 1) vP = vP.multiply(cP).add(JP(jP[yP]));
            return vP
          }
          lP.prototype.shiftLeft = function(PP) {
            var JP = VP(PP).toJSNumber();
            if (!FP(JP)) throw new Error(String(JP) + " is too large for shifting.");
            if (JP < 0) return this.shiftRight(-JP);
            var RP = this;
            if (RP.isZero()) return RP;
            for (; JP >= NP;) RP = RP.multiply(cP), JP -= NP - 1;
            return RP.multiply(oP[JP])
          }, IP.prototype.shiftLeft = wP.prototype.shiftLeft = lP.prototype.shiftLeft, lP.prototype.shiftRight = function(PP) {
            var JP, RP = VP(PP).toJSNumber();
            if (!FP(RP)) throw new Error(String(RP) + " is too large for shifting.");
            if (RP < 0) return this.shiftLeft(-RP);
            for (var AP = this; RP >= NP;) {
              if (AP.isZero() || AP.isNegative() && AP.isUnit()) return AP;
              AP = (JP = mP(AP, cP))[1].isNegative() ? JP[0].prev() : JP[0], RP -= NP - 1
            }
            return (JP = mP(AP, oP[RP]))[1].isNegative() ? JP[0].prev() : JP[0]
          }, IP.prototype.shiftRight = wP.prototype.shiftRight = lP.prototype.shiftRight, lP.prototype.not = function() {
            return this.By().prev()
          }, IP.prototype.not = wP.prototype.not = lP.prototype.not, lP.prototype.and = function(PP) {
            return kP(this, PP, (function(PP, JP) {
              return PP & JP
            }))
          }, IP.prototype.and = wP.prototype.and = lP.prototype.and, lP.prototype.or = function(PP) {
            return kP(this, PP, (function(PP, JP) {
              return PP | JP
            }))
          }, IP.prototype.or = wP.prototype.or = lP.prototype.or, lP.prototype.xor = function(PP) {
            return kP(this, PP, (function(PP, JP) {
              return PP ^ JP
            }))
          }, IP.prototype.xor = wP.prototype.xor = lP.prototype.xor;
          var qP = 1 << 30;

          function eP(PP) {
            var JP = PP.value,
              AP = "number" === typeof JP ? JP | qP : "bigint" === typeof JP ? JP | BigInt(qP) : JP[0] + JP[1] * RP | 1073758208;
            return AP & -AP
          }

          function dP(PP, RP) {
            if (RP.compareTo(PP) <= 0) {
              var AP = dP(PP, RP.square(RP)),
                fP = AP.p,
                sP = AP.e,
                SP = fP.multiply(RP);
              return SP.compareTo(PP) <= 0 ? {
                p: SP,
                e: 2 * sP + 1
              } : {
                p: fP,
                e: 2 * sP
              }
            }
            return {
              p: JP(1),
              e: 0
            }
          }

          function KP(PP, JP) {
            return PP = VP(PP), JP = VP(JP), PP.greater(JP) ? PP : JP
          }

          function BP(PP, JP) {
            return PP = VP(PP), JP = VP(JP), PP.lesser(JP) ? PP : JP
          }

          function QP(PP, JP) {
            if (PP = VP(PP).abs(), JP = VP(JP).abs(), PP.equals(JP)) return PP;
            if (PP.isZero()) return JP;
            if (JP.isZero()) return PP;
            for (var RP, AP, fP = GP[1]; PP.isEven() && JP.isEven();) RP = BP(eP(PP), eP(JP)), PP = PP.divide(RP), JP = JP.divide(RP), fP = fP.multiply(RP);
            for (; PP.isEven();) PP = PP.divide(eP(PP));
            do {
              for (; JP.isEven();) JP = JP.divide(eP(JP));
              PP.greater(JP) && (AP = JP, JP = PP, PP = AP), JP = JP.subtract(PP)
            } while (!JP.isZero());
            return fP.isUnit() ? PP : PP.multiply(fP)
          }
          lP.prototype.bitLength = function() {
            var PP = this;
            return PP.compareTo(JP(0)) < 0 && (PP = PP.By().subtract(JP(1))), 0 === PP.compareTo(JP(0)) ? JP(0) : JP(dP(PP, JP(2)).e).add(JP(1))
          }, IP.prototype.bitLength = wP.prototype.bitLength = lP.prototype.bitLength;
          var CP = function(PP, JP, RP, AP) {
            RP = RP || sP, PP = String(PP), AP || (PP = PP.toLowerCase(), RP = RP.toLowerCase());
            var fP, SP = PP.length,
              GP = Math.abs(JP),
              lP = {};
            for (fP = 0; fP < RP.length; fP++) lP[RP[fP]] = fP;
            for (fP = 0; fP < SP; fP++)
              if ("-" !== (gP = PP[fP]) && gP in lP && lP[gP] >= GP) {
                if ("1" === gP && 1 === GP) continue;
                throw new Error(gP + " is not a valid digit in base " + JP + ".")
              } JP = VP(JP);
            var wP = [],
              IP = "-" === PP[0];
            for (fP = IP ? 1 : 0; fP < PP.length; fP++) {
              var gP;
              if ((gP = PP[fP]) in lP) wP.push(VP(lP[gP]));
              else {
                if ("<" !== gP) throw new Error(gP + " is not a valid character");
                var jP = fP;
                do {
                  fP++
                } while (">" !== PP[fP] && fP < PP.length);
                wP.push(VP(PP.slice(jP + 1, fP)))
              }
            }
            return MP(wP, JP, IP)
          };

          function MP(PP, JP, RP) {
            var AP, fP = GP[0],
              sP = GP[1];
            for (AP = PP.length - 1; AP >= 0; AP--) fP = fP.add(PP[AP].times(sP)), sP = sP.times(JP);
            return RP ? fP.By() : fP
          }

          function UP(PP, RP) {
            if ((RP = JP(RP)).isZero()) {
              if (PP.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (RP.equals(-1)) {
              if (PP.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (PP.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-PP.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var AP = Array.apply(null, Array(PP.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return AP.unshift([1]), {
                value: [].concat.apply([], AP),
                isNegative: !1
              }
            }
            var fP = !1;
            if (PP.isNegative() && RP.isPositive() && (fP = !0, PP = PP.abs()), RP.isUnit()) return PP.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(PP.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: fP
            };
            for (var sP, SP = [], GP = PP; GP.isNegative() || GP.compareAbs(RP) >= 0;) {
              sP = GP.divmod(RP), GP = sP.quotient;
              var lP = sP.remainder;
              lP.isNegative() && (lP = RP.minus(lP).abs(), GP = GP.next()), SP.push(lP.toJSNumber())
            }
            return SP.push(GP.toJSNumber()), {
              value: SP.reverse(),
              isNegative: fP
            }
          }

          function tP(PP, JP, RP) {
            var AP = UP(PP, JP);
            return (AP.isNegative ? "-" : "") + AP.value.map((function(PP) {
              return function(PP, JP) {
                return PP < (JP = JP || sP).length ? JP[PP] : "<" + PP + ">"
              }(PP, RP)
            })).join("")
          }

          function bP(PP) {
            if (gP(+PP)) {
              var JP = +PP;
              if (JP === pP(JP)) return SP ? new IP(BigInt(JP)) : new wP(JP);
              throw new Error("Invalid integer: " + PP)
            }
            var RP = "-" === PP[0];
            RP && (PP = PP.slice(1));
            var AP = PP.split(/e/i);
            if (AP.length > 2) throw new Error("Invalid integer: " + AP.join("e"));
            if (2 === AP.length) {
              var fP = AP[1];
              if ("+" === fP[0] && (fP = fP.slice(1)), (fP = +fP) !== pP(fP) || !gP(fP)) throw new Error("Invalid integer: " + fP + " is not a valid exponent.");
              var sP = AP[0],
                GP = sP.indexOf(".");
              if (GP >= 0 && (fP -= sP.length - GP - 1, sP = sP.slice(0, GP) + sP.slice(GP + 1)), fP < 0) throw new Error("Cannot include negative exponent part for integers");
              PP = sP += new Array(fP + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(PP)) throw new Error("Invalid integer: " + PP);
            if (SP) return new IP(BigInt(RP ? "-" + PP : PP));
            for (var jP = [], vP = PP.length, zP = vP - 7; vP > 0;) jP.push(+PP.slice(zP, vP)), (zP -= 7) < 0 && (zP = 0), vP -= 7;
            return yP(jP), new lP(jP, RP)
          }

          function VP(PP) {
            return "number" === typeof PP ? function(PP) {
              if (SP) return new IP(BigInt(PP));
              if (gP(PP)) {
                if (PP !== pP(PP)) throw new Error(PP + " is not an integer.");
                return new wP(PP)
              }
              return bP(PP.toString())
            }(PP) : "string" === typeof PP ? bP(PP) : "bigint" === typeof PP ? new IP(PP) : PP
          }
          lP.prototype.toArray = function(PP) {
            return UP(this, PP)
          }, wP.prototype.toArray = function(PP) {
            return UP(this, PP)
          }, IP.prototype.toArray = function(PP) {
            return UP(this, PP)
          }, lP.prototype.toString = function(JP, RP) {
            if (JP === PP && (JP = 10), 10 !== JP || RP) return tP(this, JP, RP);
            for (var AP, fP = this.value, sP = fP.length, SP = String(fP[--sP]); --sP >= 0;) AP = String(fP[sP]), SP += "0000000".slice(AP.length) + AP;
            return (this.sign ? "-" : "") + SP
          }, wP.prototype.toString = function(JP, RP) {
            return JP === PP && (JP = 10), 10 != JP || RP ? tP(this, JP, RP) : String(this.value)
          }, IP.prototype.toString = wP.prototype.toString, IP.prototype.toJSON = lP.prototype.toJSON = wP.prototype.toJSON = function() {
            return this.toString()
          }, lP.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, lP.prototype.toJSNumber = lP.prototype.valueOf, wP.prototype.valueOf = function() {
            return this.value
          }, wP.prototype.toJSNumber = wP.prototype.valueOf, IP.prototype.valueOf = IP.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var EP = 0; EP < 1e3; EP++) GP[EP] = VP(EP), EP > 0 && (GP[-EP] = VP(-EP));
          return GP.one = GP[1], GP.zero = GP[0], GP.minusOne = GP[-1], GP.max = KP, GP.min = BP, GP.gcd = QP, GP.lcm = function(PP, JP) {
            return PP = VP(PP).abs(), JP = VP(JP).abs(), PP.divide(QP(PP, JP)).multiply(JP)
          }, GP.isInstance = function(PP) {
            return PP instanceof lP || PP instanceof wP || PP instanceof IP
          }, GP.randBetween = function(PP, JP, AP) {
            PP = VP(PP), JP = VP(JP);
            var fP = AP || Math.random,
              sP = BP(PP, JP),
              SP = KP(PP, JP).subtract(sP).add(1);
            if (SP.isSmall) return sP.add(Math.floor(fP() * SP));
            for (var lP = UP(SP, RP).value, wP = [], IP = !0, gP = 0; gP < lP.length; gP++) {
              var jP = IP ? lP[gP] + (gP + 1 < lP.length ? lP[gP + 1] / RP : 0) : RP,
                vP = pP(fP() * jP);
              wP.push(vP), vP < lP[gP] && (IP = !1)
            }
            return sP.add(GP.gg(wP, RP, !1))
          }, GP.gg = function(PP, JP, RP) {
            return MP(PP.map(VP), VP(JP || 10), RP)
          }, GP
        }();
        PP.hasOwnProperty("exports") && (PP.exports = JP)
      }(oR)), oR.exports),
      cR = sP(NR);

    function FR(PP, JP, RP) {
      let AP = 0;
      for (let fP = 0; fP < RP; fP++) {
        const RP = PP[JP + fP];
        if (void 0 === RP) break;
        AP += RP * 16 ** fP
      }
      return AP
    }

    function kR(PP) {
      const JP = [];
      for (let RP = 0; RP < PP.length; RP++) {
        let AP = Number(PP[RP]);
        for (let PP = 0; AP || PP < JP.length; PP++) AP += 10 * (JP[PP] || 0), JP[PP] = AP % 16, AP = (AP - JP[PP]) / 16
      }
      return JP
    }
    class qR {
      static fromString(PP) {
        return new qR(function(PP) {
          const JP = kR(PP),
            RP = Array(4);
          for (let AP = 0; AP < 4; AP++) RP[3 - AP] = FR(JP, 4 * AP, 4);
          return RP
        }(PP), PP)
      }
      static fromBit(PP) {
        const JP = Array(4),
          RP = Math.floor(PP / 16);
        for (let AP = 0; AP < 4; AP++) JP[3 - AP] = AP === RP ? 1 << PP - 16 * RP : 0;
        return new qR(JP)
      }
      constructor(PP, JP) {
        this.parts = PP, this.str = JP
      }
      and(PP) {
        let {
          parts: JP
        } = PP;
        return new qR(this.parts.map(((PP, RP) => PP & JP[RP])))
      }
      or(PP) {
        let {
          parts: JP
        } = PP;
        return new qR(this.parts.map(((PP, RP) => PP | JP[RP])))
      }
      xor(PP) {
        let {
          parts: JP
        } = PP;
        return new qR(this.parts.map(((PP, RP) => PP ^ JP[RP])))
      }
      not() {
        return new qR(this.parts.map((PP => ~PP)))
      }
      equals(PP) {
        let {
          parts: JP
        } = PP;
        return this.parts.every(((PP, RP) => PP === JP[RP]))
      }
      toString() {
        if (null != this.str) return this.str;
        const PP = new Array(16);
        return this.parts.forEach(((JP, RP) => {
          const AP = kR(JP.toString());
          for (let fP = 0; fP < 4; fP++) PP[fP + 4 * RP] = AP[3 - fP] || 0
        })), this.str = cR.gg(PP, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const eR = function() {
      try {
        return BigInt, !0
      } catch (PP) {
        return !1
      }
    }();
    eR && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const dR = {},
      KR = eR ? function(PP) {
        return BigInt(PP)
      } : function(PP) {
        return PP instanceof qR ? PP : ("number" === typeof PP && (PP = PP.toString()), null != dR[PP] || (dR[PP] = qR.fromString(PP)), dR[PP])
      },
      BR = KR(0),
      QR = eR ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BR)
      } : function() {
        let PP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BR;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR).and(PP)
      },
      CR = eR ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BR)
      } : function() {
        let PP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BR;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR).or(PP)
      },
      MR = eR ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BR)
      } : function() {
        let PP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BR;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR).xor(PP)
      },
      UR = eR ? function(PP, JP) {
        return PP === JP
      } : function(PP, JP) {
        return null == PP || null == JP ? PP == JP : PP.equals(JP)
      };
    var tR, bR, VR, ER, uR = {
      combine: function() {
        let PP = arguments.length <= 0 ? void 0 : arguments[0];
        for (let JP = 1; JP < arguments.length; JP++) PP = CR(PP, JP < 0 || arguments.length <= JP ? void 0 : arguments[JP]);
        return PP
      },
      add: function(PP, JP) {
        return JP === BR ? PP : CR(PP, JP)
      },
      remove: function(PP, JP) {
        return JP === BR ? PP : MR(PP, QR(PP, JP))
      },
      filter: QR,
      invert: eR ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BR).not()
      },
      has: function(PP, JP) {
        return UR(QR(PP, JP), JP)
      },
      hasAny: function(PP, JP) {
        return !UR(QR(PP, JP), BR)
      },
      equals: UR,
      deserialize: KR,
      getFlag: eR ? function(PP) {
        return BigInt(1) << BigInt(PP)
      } : function(PP) {
        return qR.fromBit(PP)
      }
    };
    ! function(PP) {
      PP[PP.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", PP[PP.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", PP[PP.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", PP[PP.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", PP[PP.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", PP[PP.RATELIMITED = 4002] = "RATELIMITED", PP[PP.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", PP[PP.INVALID_VERSION = 4004] = "INVALID_VERSION", PP[PP.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(tR || (tR = {})),
    function(PP) {
      PP[PP.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", PP[PP.INVALID_COMMAND = 4002] = "INVALID_COMMAND", PP[PP.INVALID_GUILD = 4003] = "INVALID_GUILD", PP[PP.INVALID_EVENT = 4004] = "INVALID_EVENT", PP[PP.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", PP[PP.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", PP[PP.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", PP[PP.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", PP[PP.INVALID_TOKEN = 4009] = "INVALID_TOKEN", PP[PP.INVALID_USER = 4010] = "INVALID_USER"
    }(bR || (bR = {})),
    function(PP) {
      PP.LANDSCAPE = "landscape", PP.PORTRAIT = "portrait"
    }(VR || (VR = {})),
    function(PP) {
      PP.MOBILE = "mobile", PP.DESKTOP = "desktop"
    }(ER || (ER = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: uR.getFlag(0),
      KICK_MEMBERS: uR.getFlag(1),
      BAN_MEMBERS: uR.getFlag(2),
      ADMINISTRATOR: uR.getFlag(3),
      MANAGE_CHANNELS: uR.getFlag(4),
      MANAGE_GUILD: uR.getFlag(5),
      ADD_REACTIONS: uR.getFlag(6),
      VIEW_AUDIT_LOG: uR.getFlag(7),
      PRIORITY_SPEAKER: uR.getFlag(8),
      STREAM: uR.getFlag(9),
      VIEW_CHANNEL: uR.getFlag(10),
      SEND_MESSAGES: uR.getFlag(11),
      SEND_TTS_MESSAGES: uR.getFlag(12),
      MANAGE_MESSAGES: uR.getFlag(13),
      EMBED_LINKS: uR.getFlag(14),
      ATTACH_FILES: uR.getFlag(15),
      READ_MESSAGE_HISTORY: uR.getFlag(16),
      MENTION_EVERYONE: uR.getFlag(17),
      USE_EXTERNAL_EMOJIS: uR.getFlag(18),
      VIEW_GUILD_INSIGHTS: uR.getFlag(19),
      CONNECT: uR.getFlag(20),
      SPEAK: uR.getFlag(21),
      MUTE_MEMBERS: uR.getFlag(22),
      DEAFEN_MEMBERS: uR.getFlag(23),
      MOVE_MEMBERS: uR.getFlag(24),
      USE_VAD: uR.getFlag(25),
      CHANGE_NICKNAME: uR.getFlag(26),
      MANAGE_NICKNAMES: uR.getFlag(27),
      MANAGE_ROLES: uR.getFlag(28),
      MANAGE_WEBHOOKS: uR.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: uR.getFlag(30),
      USE_APPLICATION_COMMANDS: uR.getFlag(31),
      REQUEST_TO_SPEAK: uR.getFlag(32),
      MANAGE_EVENTS: uR.getFlag(33),
      MANAGE_THREADS: uR.getFlag(34),
      CREATE_PUBLIC_THREADS: uR.getFlag(35),
      CREATE_PRIVATE_THREADS: uR.getFlag(36),
      USE_EXTERNAL_STICKERS: uR.getFlag(37),
      SEND_MESSAGES_IN_THREADS: uR.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: uR.getFlag(39),
      MODERATE_MEMBERS: uR.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: uR.getFlag(41),
      USE_SOUNDBOARD: uR.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: uR.getFlag(43),
      CREATE_EVENTS: uR.getFlag(44),
      USE_EXTERNAL_SOUNDS: uR.getFlag(45),
      SEND_VOICE_MESSAGES: uR.getFlag(46),
      SEND_POLLS: uR.getFlag(49),
      USE_EXTERNAL_APPS: uR.getFlag(50)
    });

    function PA(PP) {
      return iR((JP => {
        var RP;
        const [AP] = null !== (RP = Object.entries(PP).find((PP => {
          let [, RP] = PP;
          return RP === JP
        }))) && void 0 !== RP ? RP : [];
        return null != JP && void 0 === AP ? PP.UNHANDLED : JP
      }), tJ().or(bJ()))
    }

    function JA(PP) {
      const JP = CJ().transform((JP => {
        const RP = PP.safeParse(JP);
        return RP.success ? RP.data : PP._def.defaultValue()
      }));
      return JP.overlayType = PP, JP
    }
    const RA = XR.object({
        image_url: XR.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      AA = XR.object({
        mediaUrl: XR.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      fA = XR.object({
        access_token: XR.union([XR.string(), XR.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      sA = XR.object({
        access_token: XR.string(),
        user: XR.object({
          username: XR.string(),
          discriminator: XR.string(),
          id: XR.string(),
          avatar: XR.union([XR.string(), XR.null()]).optional(),
          public_flags: XR.number(),
          global_name: XR.union([XR.string(), XR.null()]).optional()
        }),
        scopes: XR.array(JA(XR.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(XR.literal(-1)).default(-1))),
        expires: XR.string(),
        application: XR.object({
          description: XR.string(),
          icon: XR.union([XR.string(), XR.null()]).optional(),
          id: XR.string(),
          rpc_origins: XR.array(XR.string()).optional(),
          name: XR.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      SA = XR.object({
        participants: XR.array(XR.object({
          id: XR.string(),
          username: XR.string(),
          global_name: XR.union([XR.string(), XR.null()]).optional(),
          discriminator: XR.string(),
          avatar: XR.union([XR.string(), XR.null()]).optional(),
          flags: XR.number(),
          bot: XR.boolean(),
          avatar_decoration_data: XR.union([XR.object({
            asset: XR.union([XR.string(), XR.null()]).optional(),
            skuId: XR.string().optional(),
            expiresAt: XR.number().optional()
          }), XR.null()]).optional(),
          premium_type: XR.union([XR.number(), XR.null()]).optional(),
          nickname: XR.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      GA = XR.object({
        command: XR.string(),
        options: XR.array(XR.object({
          name: XR.string(),
          value: XR.string()
        })).optional(),
        content: XR.string().max(2e3).optional(),
        require_launch_channel: XR.boolean().optional(),
        preview_image: XR.object({
          height: XR.number(),
          url: XR.string(),
          width: XR.number()
        }).optional(),
        components: XR.array(XR.object({
          type: XR.literal(1),
          components: XR.array(XR.object({
            type: XR.literal(2),
            style: XR.number().gte(1).lte(5),
            label: XR.string().max(80).optional(),
            custom_id: XR.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: XR.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      lA = XR.object({
        success: XR.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      wA = XR.object({
        custom_id: XR.string().max(64).optional(),
        message: XR.string().max(1e3),
        link_id: XR.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      IA = XR.object({
        success: XR.boolean(),
        didCopyLink: XR.boolean(),
        didSendMessage: XR.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      gA = XR.object({
        relationships: XR.array(XR.object({
          type: XR.number(),
          user: XR.object({
            id: XR.string(),
            username: XR.string(),
            global_name: XR.union([XR.string(), XR.null()]).optional(),
            discriminator: XR.string(),
            avatar: XR.union([XR.string(), XR.null()]).optional(),
            flags: XR.number(),
            bot: XR.boolean(),
            avatar_decoration_data: XR.union([XR.object({
              asset: XR.union([XR.string(), XR.null()]).optional(),
              skuId: XR.string().optional(),
              expiresAt: XR.number().optional()
            }), XR.null()]).optional(),
            premium_type: XR.union([XR.number(), XR.null()]).optional()
          }),
          presence: XR.object({
            status: XR.string(),
            activity: XR.union([XR.object({
              session_id: XR.string().optional(),
              type: XR.number().optional(),
              name: XR.string(),
              url: XR.union([XR.string(), XR.null()]).optional(),
              application_id: XR.string().optional(),
              status_display_type: XR.number().optional(),
              state: XR.string().optional(),
              state_url: XR.string().optional(),
              details: XR.string().optional(),
              details_url: XR.string().optional(),
              emoji: XR.union([XR.object({
                name: XR.string(),
                id: XR.union([XR.string(), XR.null()]).optional(),
                animated: XR.union([XR.boolean(), XR.null()]).optional()
              }), XR.null()]).optional(),
              assets: XR.object({
                large_image: XR.string().optional(),
                large_text: XR.string().optional(),
                large_url: XR.string().optional(),
                small_image: XR.string().optional(),
                small_text: XR.string().optional(),
                small_url: XR.string().optional()
              }).optional(),
              timestamps: XR.object({
                start: XR.number().optional(),
                end: XR.number().optional()
              }).optional(),
              party: XR.object({
                id: XR.string().optional(),
                size: XR.array(XR.number()).min(2).max(2).optional(),
                privacy: XR.number().optional()
              }).optional(),
              secrets: XR.object({
                match: XR.string().optional(),
                join: XR.string().optional()
              }).optional(),
              sync_id: XR.string().optional(),
              created_at: XR.number().optional(),
              instance: XR.boolean().optional(),
              flags: XR.number().optional(),
              metadata: XR.object({}).optional(),
              platform: XR.string().optional(),
              supported_platforms: XR.array(XR.string()).optional(),
              buttons: XR.array(XR.string()).optional(),
              hangStatus: XR.string().optional()
            }), XR.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      jA = XR.object({
        user_id: XR.string(),
        content: XR.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      vA = XR.object({
        id: XR.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      yA = XR.union([XR.object({
        id: XR.string(),
        username: XR.string(),
        global_name: XR.union([XR.string(), XR.null()]).optional(),
        discriminator: XR.string(),
        avatar: XR.union([XR.string(), XR.null()]).optional(),
        flags: XR.number(),
        bot: XR.boolean(),
        avatar_decoration_data: XR.union([XR.object({
          asset: XR.union([XR.string(), XR.null()]).optional(),
          skuId: XR.string().optional(),
          expiresAt: XR.number().optional()
        }), XR.null()]).optional(),
        premium_type: XR.union([XR.number(), XR.null()]).optional()
      }), XR.null()]),
      zA = XR.object({
        quest_id: XR.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      pA = XR.object({
        quest_id: XR.string(),
        is_enrolled: XR.boolean(),
        enrolled_at: XR.union([XR.string(), XR.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      xA = XR.object({
        quest_id: XR.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      LA = XR.object({
        success: XR.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      HA = XR.object({
        quest_id: XR.string(),
        enrolled_at: XR.union([XR.string(), XR.null()]).optional(),
        completed_at: XR.union([XR.string(), XR.null()]).optional(),
        external_cta_url: XR.string()
      }).describe('Response for "GET_QUEST" Command'),
      ZA = XR.object({
        ticket: XR.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var nA;
    ! function(PP) {
      PP.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", PP.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", PP.AUTHENTICATE = "AUTHENTICATE", PP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", PP.SHARE_INTERACTION = "SHARE_INTERACTION", PP.SHARE_LINK = "SHARE_LINK", PP.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", PP.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", PP.GET_USER = "GET_USER", PP.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", PP.QUEST_START_TIMER = "QUEST_START_TIMER", PP.GET_QUEST = "GET_QUEST", PP.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(nA || (nA = {}));
    const DA = XR.object({}).optional().nullable(),
      TA = XR.void(),
      hA = {
        [nA.INITIATE_IMAGE_UPLOAD]: {
          request: TA,
          response: RA
        },
        [nA.OPEN_SHARE_MOMENT_DIALOG]: {
          request: AA,
          response: DA
        },
        [nA.AUTHENTICATE]: {
          request: fA,
          response: sA
        },
        [nA.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: TA,
          response: SA
        },
        [nA.SHARE_INTERACTION]: {
          request: GA,
          response: lA
        },
        [nA.SHARE_LINK]: {
          request: wA,
          response: IA
        },
        [nA.GET_RELATIONSHIPS]: {
          request: TA,
          response: gA
        },
        [nA.INVITE_USER_EMBEDDED]: {
          request: jA,
          response: DA
        },
        [nA.GET_USER]: {
          request: vA,
          response: yA
        },
        [nA.GET_QUEST_ENROLLMENT_STATUS]: {
          request: zA,
          response: pA
        },
        [nA.QUEST_START_TIMER]: {
          request: xA,
          response: LA
        },
        [nA.GET_QUEST]: {
          request: TA,
          response: HA
        },
        [nA.REQUEST_PROXY_TICKET_REFRESH]: {
          request: TA,
          response: ZA
        }
      },
      aA = "DISPATCH";
    var YA;
    ! function(PP) {
      PP.AUTHORIZE = "AUTHORIZE", PP.GET_GUILDS = "GET_GUILDS", PP.GET_GUILD = "GET_GUILD", PP.GET_CHANNEL = "GET_CHANNEL", PP.GET_CHANNELS = "GET_CHANNELS", PP.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", PP.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", PP.SUBSCRIBE = "SUBSCRIBE", PP.UNSUBSCRIBE = "UNSUBSCRIBE", PP.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", PP.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", PP.SET_ACTIVITY = "SET_ACTIVITY", PP.GET_SKUS = "GET_SKUS", PP.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", PP.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", PP.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", PP.START_PURCHASE = "START_PURCHASE", PP.SET_CONFIG = "SET_CONFIG", PP.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", PP.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", PP.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", PP.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", PP.CAPTURE_LOG = "CAPTURE_LOG", PP.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", PP.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", PP.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", PP.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", PP.AUTHENTICATE = "AUTHENTICATE", PP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", PP.GET_QUEST = "GET_QUEST", PP.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", PP.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", PP.GET_USER = "GET_USER", PP.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", PP.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", PP.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", PP.QUEST_START_TIMER = "QUEST_START_TIMER", PP.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", PP.SHARE_INTERACTION = "SHARE_INTERACTION", PP.SHARE_LINK = "SHARE_LINK"
    }(YA || (YA = {}));
    const iA = wR({
        cmd: tJ(),
        data: sR(),
        evt: AR(),
        nonce: tJ()
      }).passthrough(),
      WA = (PA(Object.assign(Object.assign({}, sA.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), gA.shape.relationships.element),
      mA = wR({
        id: tJ(),
        username: tJ(),
        discriminator: tJ(),
        global_name: tJ().optional().nullable(),
        avatar: tJ().optional().nullable(),
        avatar_decoration_data: wR({
          asset: tJ(),
          sku_id: tJ().optional()
        }).nullable(),
        bot: uJ(),
        flags: bJ().optional().nullable(),
        premium_type: bJ().optional().nullable()
      }),
      OA = wR({
        user: mA,
        nick: tJ().optional().nullable(),
        roles: lR(tJ()),
        joined_at: tJ(),
        deaf: uJ(),
        mute: uJ()
      }),
      rA = wR({
        user_id: tJ(),
        nick: tJ().optional().nullable(),
        guild_id: tJ(),
        avatar: tJ().optional().nullable(),
        avatar_decoration_data: wR({
          asset: tJ(),
          sku_id: tJ().optional().nullable()
        }).optional().nullable(),
        color_string: tJ().optional().nullable()
      }),
      XA = wR({
        id: tJ(),
        name: tJ().optional().nullable(),
        roles: lR(tJ()).optional().nullable(),
        user: mA.optional().nullable(),
        require_colons: uJ().optional().nullable(),
        managed: uJ().optional().nullable(),
        animated: uJ().optional().nullable(),
        available: uJ().optional().nullable()
      }),
      oA = wR({
        mute: uJ(),
        deaf: uJ(),
        self_mute: uJ(),
        self_deaf: uJ(),
        suppress: uJ()
      }),
      NA = wR({
        mute: uJ(),
        nick: tJ(),
        user: mA,
        voice_state: oA,
        volume: bJ()
      }),
      cA = PA({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      FA = wR({
        name: tJ(),
        type: bJ(),
        url: tJ().optional().nullable(),
        created_at: bJ().optional().nullable(),
        timestamps: wR({
          start: bJ(),
          end: bJ()
        }).partial().optional().nullable(),
        application_id: tJ().optional().nullable(),
        details: tJ().optional().nullable(),
        details_url: tJ().url().optional().nullable(),
        state: tJ().optional().nullable(),
        state_url: tJ().url().optional().nullable(),
        emoji: XA.optional().nullable(),
        party: wR({
          id: tJ().optional().nullable(),
          size: lR(bJ()).optional().nullable()
        }).optional().nullable(),
        assets: wR({
          large_image: tJ().nullable(),
          large_text: tJ().nullable(),
          large_url: tJ().url().optional().nullable(),
          small_image: tJ().nullable(),
          small_text: tJ().nullable(),
          small_url: tJ().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: wR({
          join: tJ(),
          match: tJ()
        }).partial().optional().nullable(),
        instance: uJ().optional().nullable(),
        flags: bJ().optional().nullable()
      }),
      kA = wR({
        id: tJ(),
        type: PA({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: tJ(),
        deny: tJ()
      }),
      qA = {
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
      eA = wR({
        id: tJ(),
        type: PA(qA),
        guild_id: tJ().optional().nullable(),
        position: bJ().optional().nullable(),
        permission_overwrites: lR(kA).optional().nullable(),
        name: tJ().optional().nullable(),
        topic: tJ().optional().nullable(),
        nsfw: uJ().optional().nullable(),
        last_message_id: tJ().optional().nullable(),
        bitrate: bJ().optional().nullable(),
        user_limit: bJ().optional().nullable(),
        rate_limit_per_user: bJ().optional().nullable(),
        recipients: lR(mA).optional().nullable(),
        icon: tJ().optional().nullable(),
        owner_id: tJ().optional().nullable(),
        application_id: tJ().optional().nullable(),
        parent_id: tJ().optional().nullable(),
        last_pin_timestamp: tJ().optional().nullable()
      }),
      dA = wR({
        user: mA,
        guild_id: tJ(),
        status: cA,
        activities: lR(FA),
        client_status: wR({
          desktop: cA,
          mobile: cA,
          web: cA
        }).partial()
      }),
      KA = wR({
        id: tJ(),
        name: tJ(),
        color: bJ(),
        hoist: uJ(),
        position: bJ(),
        permissions: tJ(),
        managed: uJ(),
        mentionable: uJ()
      }),
      BA = (wR({
        id: tJ(),
        name: tJ(),
        owner_id: tJ(),
        icon: tJ().nullable(),
        icon_hash: tJ().optional().nullable(),
        splash: tJ().nullable(),
        discovery_splash: tJ().nullable(),
        owner: uJ().optional().nullable(),
        permissions: tJ().optional().nullable(),
        region: tJ(),
        afk_channel_id: tJ().nullable(),
        afk_timeout: bJ(),
        widget_enabled: uJ().optional().nullable(),
        widget_channel_id: tJ().optional().nullable(),
        verification_level: bJ(),
        default_message_notifications: bJ(),
        explicit_content_filter: bJ(),
        roles: lR(KA),
        emojis: lR(XA),
        features: lR(tJ()),
        mfa_level: bJ(),
        application_id: tJ().nullable(),
        system_channel_id: tJ().nullable(),
        system_channel_flags: bJ(),
        rules_channel_id: tJ().nullable(),
        joined_at: tJ().optional().nullable(),
        large: uJ().optional().nullable(),
        unavailable: uJ().optional().nullable(),
        member_count: bJ().optional().nullable(),
        voice_states: lR(oA).optional().nullable(),
        members: lR(OA).optional().nullable(),
        channels: lR(eA).optional().nullable(),
        presences: lR(dA).optional().nullable(),
        max_presences: bJ().optional().nullable(),
        max_members: bJ().optional().nullable(),
        vanity_url_code: tJ().nullable(),
        description: tJ().nullable(),
        banner: tJ().nullable(),
        premium_tier: bJ(),
        premium_subscription_count: bJ().optional().nullable(),
        preferred_locale: tJ(),
        public_updates_channel_id: tJ().nullable(),
        max_video_channel_users: bJ().optional().nullable(),
        approximate_member_count: bJ().optional().nullable(),
        approximate_presence_count: bJ().optional().nullable()
      }), wR({
        id: tJ(),
        guild_id: tJ(),
        type: bJ(),
        name: tJ()
      })),
      QA = wR({
        id: tJ(),
        filename: tJ(),
        size: bJ(),
        url: tJ(),
        proxy_url: tJ(),
        height: bJ().optional().nullable(),
        width: bJ().optional().nullable()
      }),
      CA = wR({
        text: tJ(),
        icon_url: tJ().optional().nullable(),
        proxy_icon_url: tJ().optional().nullable()
      }),
      MA = wR({
        url: tJ().optional().nullable(),
        proxy_url: tJ().optional().nullable(),
        height: bJ().optional().nullable(),
        width: bJ().optional().nullable()
      }),
      UA = MA.omit({
        proxy_url: !0
      }),
      tA = wR({
        name: tJ().optional().nullable(),
        url: tJ().optional().nullable()
      }),
      bA = wR({
        name: tJ().optional().nullable(),
        url: tJ().optional().nullable(),
        icon_url: tJ().optional().nullable(),
        proxy_icon_url: tJ().optional().nullable()
      }),
      VA = wR({
        name: tJ(),
        value: tJ(),
        inline: uJ()
      }),
      EA = wR({
        title: tJ().optional().nullable(),
        type: tJ().optional().nullable(),
        description: tJ().optional().nullable(),
        url: tJ().optional().nullable(),
        timestamp: tJ().optional().nullable(),
        color: bJ().optional().nullable(),
        footer: CA.optional().nullable(),
        image: MA.optional().nullable(),
        thumbnail: MA.optional().nullable(),
        video: UA.optional().nullable(),
        provider: tA.optional().nullable(),
        author: bA.optional().nullable(),
        fields: lR(VA).optional().nullable()
      }),
      uA = wR({
        count: bJ(),
        me: uJ(),
        emoji: XA
      }),
      Pf = wR({
        type: bJ(),
        party_id: tJ().optional().nullable()
      }),
      Jf = wR({
        id: tJ(),
        cover_image: tJ().optional().nullable(),
        description: tJ(),
        icon: tJ().optional().nullable(),
        name: tJ()
      }),
      Rf = wR({
        message_id: tJ().optional().nullable(),
        channel_id: tJ().optional().nullable(),
        guild_id: tJ().optional().nullable()
      }),
      Af = wR({
        id: tJ(),
        channel_id: tJ(),
        guild_id: tJ().optional().nullable(),
        author: mA.optional().nullable(),
        member: OA.optional().nullable(),
        content: tJ(),
        timestamp: tJ(),
        edited_timestamp: tJ().optional().nullable(),
        tts: uJ(),
        mention_everyone: uJ(),
        mentions: lR(mA),
        mention_roles: lR(tJ()),
        mention_channels: lR(BA),
        attachments: lR(QA),
        embeds: lR(EA),
        reactions: lR(uA).optional().nullable(),
        nonce: gR([tJ(), bJ()]).optional().nullable(),
        pinned: uJ(),
        webhook_id: tJ().optional().nullable(),
        type: bJ(),
        activity: Pf.optional().nullable(),
        application: Jf.optional().nullable(),
        message_reference: Rf.optional().nullable(),
        flags: bJ().optional().nullable(),
        stickers: lR(sR()).optional().nullable(),
        referenced_message: sR().optional().nullable()
      }),
      ff = wR({
        id: tJ(),
        name: tJ()
      }),
      sf = wR({
        type: PA({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: bJ(),
        name: tJ()
      }),
      Sf = wR({
        type: PA({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: uJ(),
        threshold: bJ(),
        shortcut: lR(sf),
        delay: bJ()
      }),
      Gf = wR({
        device_id: tJ(),
        volume: bJ(),
        available_devices: lR(ff)
      }),
      lf = (wR({
        type: PA({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: tJ(),
        vendor: wR({
          name: tJ(),
          url: tJ()
        }),
        model: wR({
          name: tJ(),
          url: tJ()
        }),
        related: lR(tJ()),
        echo_cancellation: uJ().optional().nullable(),
        noise_suppression: uJ().optional().nullable(),
        automatic_gain_control: uJ().optional().nullable(),
        hardware_mute: uJ().optional().nullable()
      }), wR({
        id: tJ(),
        name: tJ(),
        type: PA({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: wR({
          amount: bJ(),
          currency: tJ()
        }),
        application_id: tJ(),
        flags: bJ(),
        release_date: tJ().nullable()
      })),
      wf = wR({
        id: tJ(),
        sku_id: tJ(),
        application_id: tJ(),
        user_id: tJ(),
        gift_code_flags: bJ(),
        type: PA({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: tJ().optional().nullable(),
        branches: lR(tJ()).optional().nullable(),
        starts_at: tJ().optional().nullable(),
        ends_at: tJ().optional().nullable(),
        parent_id: tJ().optional().nullable(),
        consumed: uJ().optional().nullable(),
        deleted: uJ().optional().nullable(),
        gift_code_batch_id: tJ().optional().nullable()
      }),
      If = (PA({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), PA({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      gf = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      jf = (PA(gf), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      vf = (PA(jf), "ERROR");
    var yf;
    ! function(PP) {
      PP.READY = "READY", PP.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", PP.SPEAKING_START = "SPEAKING_START", PP.SPEAKING_STOP = "SPEAKING_STOP", PP.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", PP.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", PP.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", PP.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", PP.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", PP.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", PP.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", PP.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", PP.ACTIVITY_JOIN = "ACTIVITY_JOIN", PP.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(yf || (yf = {}));
    const zf = iA.extend({
        evt: DR(yf),
        nonce: tJ().nullable(),
        cmd: ZR(aA),
        data: wR({}).passthrough()
      }),
      pf = iA.extend({
        evt: ZR(vf),
        data: wR({
          code: bJ(),
          message: tJ().optional()
        }).passthrough(),
        cmd: DR(YA),
        nonce: tJ().nullable()
      }),
      xf = zf.extend({
        evt: tJ()
      }),
      Lf = gR([zf, xf, pf]);
    const Hf = {
      [yf.READY]: {
        payload: zf.extend({
          evt: ZR(yf.READY),
          data: wR({
            v: bJ(),
            config: wR({
              cdn_host: tJ().optional(),
              api_endpoint: tJ(),
              environment: tJ()
            }),
            user: wR({
              id: tJ(),
              username: tJ(),
              discriminator: tJ(),
              avatar: tJ().optional()
            }).optional()
          })
        })
      },
      [yf.VOICE_STATE_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.VOICE_STATE_UPDATE),
          data: NA
        }),
        subscribeArgs: wR({
          channel_id: tJ()
        })
      },
      [yf.SPEAKING_START]: {
        payload: zf.extend({
          evt: ZR(yf.SPEAKING_START),
          data: wR({
            lobby_id: tJ().optional(),
            channel_id: tJ().optional(),
            user_id: tJ()
          })
        }),
        subscribeArgs: wR({
          lobby_id: tJ().nullable().optional(),
          channel_id: tJ().nullable().optional()
        })
      },
      [yf.SPEAKING_STOP]: {
        payload: zf.extend({
          evt: ZR(yf.SPEAKING_STOP),
          data: wR({
            lobby_id: tJ().optional(),
            channel_id: tJ().optional(),
            user_id: tJ()
          })
        }),
        subscribeArgs: wR({
          lobby_id: tJ().nullable().optional(),
          channel_id: tJ().nullable().optional()
        })
      },
      [yf.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: wR({
            layout_mode: PA(jf)
          })
        })
      },
      [yf.ORIENTATION_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.ORIENTATION_UPDATE),
          data: wR({
            screen_orientation: PA(gf),
            orientation: DR(VR)
          })
        })
      },
      [yf.CURRENT_USER_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.CURRENT_USER_UPDATE),
          data: mA
        })
      },
      [yf.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.CURRENT_GUILD_MEMBER_UPDATE),
          data: rA
        }),
        subscribeArgs: wR({
          guild_id: tJ()
        })
      },
      [yf.ENTITLEMENT_CREATE]: {
        payload: zf.extend({
          evt: ZR(yf.ENTITLEMENT_CREATE),
          data: wR({
            entitlement: wf
          })
        })
      },
      [yf.THERMAL_STATE_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.THERMAL_STATE_UPDATE),
          data: wR({
            thermal_state: If
          })
        })
      },
      [yf.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: wR({
            participants: SA.shape.participants
          })
        })
      },
      [yf.RELATIONSHIP_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.RELATIONSHIP_UPDATE),
          data: WA
        })
      },
      [yf.ACTIVITY_JOIN]: {
        payload: zf.extend({
          evt: ZR(yf.ACTIVITY_JOIN),
          data: wR({
            applicationId: tJ(),
            secret: tJ()
          })
        })
      },
      [yf.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: zf.extend({
          evt: ZR(yf.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: wR({
            quest_id: tJ(),
            is_enrolled: uJ(),
            enrolled_at: tJ().date()
          })
        })
      }
    };
    const Zf = wR({}).nullable(),
      nf = wR({
        code: tJ()
      }),
      Df = wR({
        guilds: lR(wR({
          id: tJ(),
          name: tJ()
        }))
      }),
      Tf = wR({
        id: tJ(),
        name: tJ(),
        icon_url: tJ().optional(),
        members: lR(OA)
      }),
      hf = wR({
        id: tJ(),
        type: PA(qA),
        guild_id: tJ().optional().nullable(),
        name: tJ().optional().nullable(),
        topic: tJ().optional().nullable(),
        bitrate: bJ().optional().nullable(),
        user_limit: bJ().optional().nullable(),
        position: bJ().optional().nullable(),
        voice_states: lR(NA),
        messages: lR(Af)
      }),
      af = wR({
        channels: lR(eA)
      }),
      Yf = (hf.nullable(), hf.nullable()),
      Wf = hf.nullable(),
      mf = (wR({
        input: Gf,
        output: Gf,
        mode: Sf,
        automatic_gain_control: uJ(),
        echo_cancellation: uJ(),
        noise_suppression: uJ(),
        qos: uJ(),
        silence_warning: uJ(),
        deaf: uJ(),
        mute: uJ()
      }), wR({
        evt: tJ()
      })),
      Of = wR({
        shortcut: sf
      }),
      rf = FA,
      Xf = wR({
        skus: lR(lf)
      }),
      of = wR({
        entitlements: lR(wf)
      }),
      Nf = lR(wf).nullable(),
      Ff = wR({
        use_interactive_pip: uJ()
      }),
      kf = wR({
        locale: tJ()
      }),
      qf = wR({
        enabled: uJ()
      }),
      ef = wR({
        permissions: EJ().or(tJ())
      }),
      df = JA(wR({
        opened: uJ().or(AR())
      }).default({
        opened: null
      })),
      Kf = wR({
        iosKeyboardResizesView: aR(uJ())
      }),
      Bf = iA.extend({
        cmd: DR(YA),
        evt: AR()
      });

    function Qf(PP) {
      let {
        cmd: JP,
        data: RP
      } = PP;
      switch (JP) {
        case YA.AUTHORIZE:
          return nf.parse(RP);
        case YA.CAPTURE_SHORTCUT:
          return Of.parse(RP);
        case YA.ENCOURAGE_HW_ACCELERATION:
          return qf.parse(RP);
        case YA.GET_CHANNEL:
          return hf.parse(RP);
        case YA.GET_CHANNELS:
          return af.parse(RP);
        case YA.GET_CHANNEL_PERMISSIONS:
          return ef.parse(RP);
        case YA.GET_GUILD:
          return Tf.parse(RP);
        case YA.GET_GUILDS:
          return Df.parse(RP);
        case YA.GET_PLATFORM_BEHAVIORS:
          return Kf.parse(RP);
        case YA.GET_CHANNEL:
          return hf.parse(RP);
        case YA.SELECT_TEXT_CHANNEL:
          return Wf.parse(RP);
        case YA.SELECT_VOICE_CHANNEL:
          return Yf.parse(RP);
        case YA.SET_ACTIVITY:
          return rf.parse(RP);
        case YA.GET_SKUS_EMBEDDED:
          return Xf.parse(RP);
        case YA.GET_ENTITLEMENTS_EMBEDDED:
          return of.parse(RP);
        case YA.SET_CONFIG:
          return Ff.parse(RP);
        case YA.START_PURCHASE:
          return Nf.parse(RP);
        case YA.SUBSCRIBE:
        case YA.UNSUBSCRIBE:
          return mf.parse(RP);
        case YA.USER_SETTINGS_GET_LOCALE:
          return kf.parse(RP);
        case YA.OPEN_EXTERNAL_LINK:
          return df.parse(RP);
        case YA.SET_ORIENTATION_LOCK_STATE:
        case YA.SET_CERTIFIED_DEVICES:
        case YA.SEND_ANALYTICS_EVENT:
        case YA.OPEN_INVITE_DIALOG:
        case YA.CAPTURE_LOG:
        case YA.GET_SKUS:
        case YA.GET_ENTITLEMENTS:
          return Zf.parse(RP);
        case YA.AUTHENTICATE:
        case YA.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case YA.GET_QUEST:
        case YA.GET_QUEST_ENROLLMENT_STATUS:
        case YA.GET_RELATIONSHIPS:
        case YA.GET_USER:
        case YA.INITIATE_IMAGE_UPLOAD:
        case YA.INVITE_USER_EMBEDDED:
        case YA.OPEN_SHARE_MOMENT_DIALOG:
        case YA.QUEST_START_TIMER:
        case YA.REQUEST_PROXY_TICKET_REFRESH:
        case YA.SHARE_INTERACTION:
        case YA.SHARE_LINK:
          const {
            response: PP
          } = hA[JP];
          return PP.parse(RP);
        default:
          ! function(PP, JP) {
            throw JP
          }(0, new Error(`Unrecognized command ${JP}`))
      }
    }
    wR({
      frame_id: tJ(),
      platform: DR(ER).optional().nullable()
    }), wR({
      v: ZR(1),
      encoding: ZR("json").optional(),
      client_id: tJ(),
      frame_id: tJ()
    });
    const Cf = wR({
        code: bJ(),
        message: tJ().optional()
      }),
      Mf = wR({
        evt: tJ().nullable(),
        nonce: tJ().nullable(),
        data: sR().nullable(),
        cmd: tJ()
      }).passthrough();

    function Uf(PP) {
      const JP = Mf.parse(PP);
      return null != JP.evt ? JP.evt === vf ? pf.parse(JP) : function(PP) {
        const JP = PP.evt;
        if (!(JP in yf)) throw new Error(`Unrecognized event type ${PP.evt}`);
        return Hf[JP].payload.parse(PP)
      }(Lf.parse(JP)) : function(PP) {
        return Object.assign(Object.assign({}, PP), {
          data: Qf(PP)
        })
      }(Bf.passthrough().parse(JP))
    }

    function tf(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const fP = iA.extend({
        cmd: ZR(JP),
        data: RP
      });
      return async RP => {
        const sP = await PP({
          cmd: JP,
          args: RP,
          transfer: AP(RP)
        });
        return fP.parse(sP).data
      }
    }

    function bf(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const RP = hA[PP].response,
        AP = iA.extend({
          cmd: ZR(PP),
          data: RP
        });
      return RP => async fP => {
        const sP = await RP({
          cmd: PP,
          args: fP,
          transfer: JP(fP)
        });
        return AP.parse(sP).data
      }
    }
    const Vf = PP => tf(PP, YA.AUTHORIZE, nf),
      Ef = PP => tf(PP, YA.CAPTURE_LOG, Zf),
      uf = PP => tf(PP, YA.ENCOURAGE_HW_ACCELERATION, qf),
      Ps = PP => tf(PP, YA.GET_CHANNEL, hf),
      Rs = PP => tf(PP, YA.GET_ENTITLEMENTS_EMBEDDED, of),
      As = PP => tf(PP, YA.GET_SKUS_EMBEDDED, Xf),
      fs = PP => tf(PP, YA.GET_CHANNEL_PERMISSIONS, ef),
      ss = PP => tf(PP, YA.GET_PLATFORM_BEHAVIORS, Kf),
      Ss = PP => tf(PP, YA.OPEN_EXTERNAL_LINK, df),
      Gs = PP => tf(PP, YA.OPEN_INVITE_DIALOG, Zf);
    FA.pv({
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
      type: FA.shape.type.optional(),
      instance: FA.shape.instance.optional()
    }).nullable();
    const ls = PP => tf(PP, YA.SET_ACTIVITY, rf),
      ws = PP => tf(PP, YA.SET_CONFIG, Ff);
    const Is = PP => ({
        lock_state: PP.lock_state,
        picture_in_picture_lock_state: PP.picture_in_picture_lock_state
      }),
      gs = PP => function(PP) {
        let {
          sendCommand: JP,
          cmd: RP,
          response: AP,
          fallbackTransform: fP,
          transferTransform: sP = () => {}
        } = PP;
        const SP = iA.extend({
          cmd: ZR(RP),
          data: AP
        });
        return async PP => {
          try {
            const AP = await JP({
              cmd: RP,
              args: PP,
              transfer: sP(PP)
            });
            return SP.parse(AP).data
          } catch (AP) {
            if (AP.code === bR.INVALID_PAYLOAD) {
              const AP = fP(PP),
                GP = await JP({
                  cmd: RP,
                  args: AP,
                  transfer: sP(AP)
                });
              return SP.parse(GP).data
            }
            throw AP
          }
        }
      }({
        sendCommand: PP,
        cmd: YA.SET_ORIENTATION_LOCK_STATE,
        response: Zf,
        fallbackTransform: Is
      }),
      vs = PP => tf(PP, YA.START_PURCHASE, Nf),
      ys = PP => tf(PP, YA.USER_SETTINGS_GET_LOCALE, kf),
      zs = bf(nA.AUTHENTICATE),
      ps = bf(nA.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      xs = bf(nA.GET_QUEST),
      Ls = bf(nA.GET_QUEST_ENROLLMENT_STATUS),
      Hs = bf(nA.GET_RELATIONSHIPS),
      Zs = bf(nA.GET_USER),
      ns = bf(nA.INITIATE_IMAGE_UPLOAD),
      Ds = bf(nA.INVITE_USER_EMBEDDED),
      Ts = bf(nA.OPEN_SHARE_MOMENT_DIALOG),
      hs = bf(nA.QUEST_START_TIMER),
      as = bf(nA.REQUEST_PROXY_TICKET_REFRESH),
      Ys = bf(nA.SHARE_INTERACTION),
      is = bf(nA.SHARE_LINK);
    class Ws extends Error {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(JP), this.code = PP, this.message = JP, this.name = "Discord SDK Error"
      }
    }
    const ms = ["log", "warn", "debug", "info", "error"];
    var Os = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let rs;
    const Xs = new Uint8Array(16);
    const os = [];
    for (let DS = 0; DS < 256; ++DS) os.push((DS + 256).toString(16).slice(1));

    function Ns(PP, JP, RP) {
      if (Os.randomUUID && !JP && !PP) return Os.randomUUID();
      const AP = (PP = PP || {}).random ?? PP.rng?.() ?? function() {
        if (!rs) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          rs = crypto.getRandomValues.bind(crypto)
        }
        return rs(Xs)
      }();
      if (AP.length < 16) throw new Error("Random bytes length must be >= 16");
      return AP[6] = 15 & AP[6] | 64, AP[8] = 63 & AP[8] | 128,
        function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (os[PP[JP + 0]] + os[PP[JP + 1]] + os[PP[JP + 2]] + os[PP[JP + 3]] + "-" + os[PP[JP + 4]] + os[PP[JP + 5]] + "-" + os[PP[JP + 6]] + os[PP[JP + 7]] + "-" + os[PP[JP + 8]] + os[PP[JP + 9]] + "-" + os[PP[JP + 10]] + os[PP[JP + 11]] + os[PP[JP + 12]] + os[PP[JP + 13]] + os[PP[JP + 14]] + os[PP[JP + 15]]).toLowerCase()
        }(AP)
    }
    var cs;
    ! function(PP) {
      PP[PP.HANDSHAKE = 0] = "HANDSHAKE", PP[PP.FRAME = 1] = "FRAME", PP[PP.CLOSE = 2] = "CLOSE", PP[PP.HELLO = 3] = "HELLO"
    }(cs || (cs = {}));
    const Fs = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class ks {
      getTransfer(PP) {
        var JP;
        switch (PP.cmd) {
          case YA.SUBSCRIBE:
          case YA.UNSUBSCRIBE:
            return;
          default:
            return null !== (JP = PP.transfer) && void 0 !== JP ? JP : void 0
        }
      }
      constructor(PP, JP) {
        var RP;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new gP, this.pendingCommands = new Map, this.sendCommand = PP => {
            var JP;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const RP = Ns();
            null === (JP = this.source) || void 0 === JP || JP.postMessage([cs.FRAME, Object.assign(Object.assign({}, PP), {
              nonce: RP
            })], this.sourceOrigin, this.getTransfer(PP));
            return new Promise(((PP, JP) => {
              this.pendingCommands.set(RP, {
                resolve: PP,
                reject: JP
              })
            }))
          }, this.commands = (RP = this.sendCommand, {
            authorize: Vf(RP),
            captureLog: Ef(RP),
            encourageHardwareAcceleration: uf(RP),
            getChannel: Ps(RP),
            getChannelPermissions: fs(RP),
            getEntitlements: Rs(RP),
            getPlatformBehaviors: ss(RP),
            getSkus: As(RP),
            openExternalLink: Ss(RP),
            openInviteDialog: Gs(RP),
            setActivity: ls(RP),
            setConfig: ws(RP),
            setOrientationLockState: gs(RP),
            startPurchase: vs(RP),
            userSettingsGetLocale: ys(RP),
            getInstanceConnectedParticipants: ps(RP),
            authenticate: zs(RP),
            getActivityInstanceConnectedParticipants: ps(RP),
            getQuest: xs(RP),
            getQuestEnrollmentStatus: Ls(RP),
            getRelationships: Hs(RP),
            getUser: Zs(RP),
            initiateImageUpload: ns(RP),
            inviteUserEmbedded: Ds(RP),
            openShareMomentDialog: Ts(RP),
            questStartTimer: hs(RP),
            requestProxyTicketRefresh: as(RP),
            shareInteraction: Ys(RP),
            shareLink: is(RP)
          }), this.handleMessage = PP => {
            if (!Fs.has(PP.origin)) return;
            const JP = PP.data;
            if (!Array.isArray(JP)) return;
            const [RP, AP] = JP;
            switch (RP) {
              case cs.HELLO:
                return;
              case cs.CLOSE:
                return this.handleClose(AP);
              case cs.HANDSHAKE:
                return this.handleHandshake();
              case cs.FRAME:
                return this.handleFrame(AP);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = PP, this.configuration = null !== JP && void 0 !== JP ? JP : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = ER.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const AP = new URLSearchParams(this._getSearch()),
          fP = AP.get("frame_id");
        if (!fP) throw new Error("frame_id query param is not defined");
        this.frameId = fP;
        const sP = AP.get("instance_id");
        if (!sP) throw new Error("instance_id query param is not defined");
        this.instanceId = sP;
        const SP = AP.get("platform");
        if (!SP) throw new Error("platform query param is not defined");
        if (SP !== ER.DESKTOP && SP !== ER.MOBILE) throw new Error(`Invalid query param "platform" of "${SP}". Valid values are "${ER.DESKTOP}" or "${ER.MOBILE}"`);
        this.platform = SP, this.customId = AP.get("custom_id"), this.referrerId = AP.get("referrer_id"), this.guildId = AP.get("guild_id"), this.channelId = AP.get("channel_id"), this.locationId = AP.get("location_id"), this.mobileAppVersion = AP.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var PP;
          return [null !== (PP = window.parent.opener) && void 0 !== PP ? PP : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(PP, JP) {
        var RP;
        window.removeEventListener("message", this.handleMessage);
        const AP = Ns();
        null === (RP = this.source) || void 0 === RP || RP.postMessage([cs.CLOSE, {
          code: PP,
          message: JP,
          nonce: AP
        }], this.sourceOrigin)
      }
      async subscribe(PP, JP) {
        for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
        const [sP] = AP, SP = this.eventBus.listenerCount(PP), GP = this.eventBus.on(PP, JP);
        return Object.values(yf).includes(PP) && PP !== yf.READY && 0 === SP && await this.sendCommand({
          cmd: YA.SUBSCRIBE,
          args: sP,
          evt: PP
        }), GP
      }
      async unsubscribe(PP, JP) {
        for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
        const [sP] = AP;
        return PP !== yf.READY && 1 === this.eventBus.listenerCount(PP) && await this.sendCommand({
          cmd: YA.UNSUBSCRIBE,
          evt: PP,
          args: sP
        }), this.eventBus.off(PP, JP)
      }
      async ready() {
        this.isReady || await new Promise((PP => {
          this.eventBus.once(yf.READY, PP)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (PP) {
          return -1
        }
        return -1
      }
      handshake() {
        var PP;
        const JP = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          RP = this.parseMajorMobileVersion();
        (this.platform === ER.DESKTOP || RP >= 250) && (JP.sdk_version = this.sdkVersion), null === (PP = this.source) || void 0 === PP || PP.postMessage([cs.HANDSHAKE, JP], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(yf.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const PP = (PP, JP) => {
          this.commands.captureLog({
            level: PP,
            message: JP
          })
        };
        ms.forEach((JP => {
          ! function(PP, JP, RP) {
            const AP = PP[JP],
              fP = PP;
            AP && (PP[JP] = function() {
              const PP = [].slice.call(arguments),
                sP = "" + PP.join(" ");
              RP(JP, sP), AP.apply(fP, PP)
            })
          }(console, JP, PP)
        }))
      }
      handleClose(PP) {
        Cf.parse(PP)
      }
      handleHandshake() {}
      handleFrame(PP) {
        var JP, RP;
        let AP;
        try {
          AP = Uf(PP)
        } catch (fP) {
          return console.error("Failed to parse", PP), void console.error(fP)
        }
        if ("DISPATCH" === AP.cmd) this.eventBus.emit(AP.evt, AP.data);
        else {
          if (AP.evt === vf) {
            if (null != AP.nonce) return null === (JP = this.pendingCommands.get(AP.nonce)) || void 0 === JP || JP.reject(AP.data), void this.pendingCommands.delete(AP.nonce);
            this.eventBus.emit("error", new Ws(AP.data.code, AP.data.message))
          }
          if (null == AP.nonce) return void console.error("Missing nonce", PP);
          null === (RP = this.pendingCommands.get(AP.nonce)) || void 0 === RP || RP.resolve(AP), this.pendingCommands.delete(AP.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var qs, es = 1e9,
      ds = !0,
      Ks = "[DecimalError] ",
      Bs = Ks + "Invalid argument: ",
      Qs = Ks + "Exponent out of range: ",
      Cs = Math.floor,
      Ms = Math.pow,
      Us = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      ts = 1e7,
      bs = 9007199254740991,
      Vs = Cs(1286742750677284.5),
      Es = {};

    function us(PP, JP) {
      var RP, AP, fP, sP, SP, GP, lP, wP, IP = PP.constructor,
        gP = IP.precision;
      if (!PP.s || !JP.s) return JP.s || (JP = new IP(PP)), ds ? wS(JP, gP) : JP;
      if (lP = PP.d, wP = JP.d, SP = PP.e, fP = JP.e, lP = lP.slice(), sP = SP - fP) {
        for (sP < 0 ? (AP = lP, sP = -sP, GP = wP.length) : (AP = wP, fP = SP, GP = lP.length), sP > (GP = (SP = Math.ceil(gP / 7)) > GP ? SP + 1 : GP + 1) && (sP = GP, AP.length = 1), AP.reverse(); sP--;) AP.push(0);
        AP.reverse()
      }
      for ((GP = lP.length) - (sP = wP.length) < 0 && (sP = GP, AP = wP, wP = lP, lP = AP), RP = 0; sP;) RP = (lP[--sP] = lP[sP] + wP[sP] + RP) / ts | 0, lP[sP] %= ts;
      for (RP && (lP.unshift(RP), ++fP), GP = lP.length; 0 == lP[--GP];) lP.pop();
      return JP.d = lP, JP.e = fP, ds ? wS(JP, gP) : JP
    }

    function PS(PP, JP, RP) {
      if (PP !== ~~PP || PP < JP || PP > RP) throw Error(Bs + PP)
    }

    function JS(PP) {
      var JP, RP, AP, fP = PP.length - 1,
        sP = "",
        SP = PP[0];
      if (fP > 0) {
        for (sP += SP, JP = 1; JP < fP; JP++)(RP = 7 - (AP = PP[JP] + "").length) && (sP += SS(RP)), sP += AP;
        (RP = 7 - (AP = (SP = PP[JP]) + "").length) && (sP += SS(RP))
      } else if (0 === SP) return "0";
      for (; SP % 10 === 0;) SP /= 10;
      return sP + SP
    }
    Es.absoluteValue = Es.abs = function() {
      var PP = new this.constructor(this);
      return PP.s && (PP.s = 1), PP
    }, Es.comparedTo = Es.cmp = function(PP) {
      var JP, RP, AP, fP, sP = this;
      if (PP = new sP.constructor(PP), sP.s !== PP.s) return sP.s || -PP.s;
      if (sP.e !== PP.e) return sP.e > PP.e ^ sP.s < 0 ? 1 : -1;
      for (JP = 0, RP = (AP = sP.d.length) < (fP = PP.d.length) ? AP : fP; JP < RP; ++JP)
        if (sP.d[JP] !== PP.d[JP]) return sP.d[JP] > PP.d[JP] ^ sP.s < 0 ? 1 : -1;
      return AP === fP ? 0 : AP > fP ^ sP.s < 0 ? 1 : -1
    }, Es.decimalPlaces = Es.dp = function() {
      var PP = this,
        JP = PP.d.length - 1,
        RP = 7 * (JP - PP.e);
      if (JP = PP.d[JP])
        for (; JP % 10 == 0; JP /= 10) RP--;
      return RP < 0 ? 0 : RP
    }, Es.dividedBy = Es.div = function(PP) {
      return RS(this, new this.constructor(PP))
    }, Es.dividedToIntegerBy = Es.idiv = function(PP) {
      var JP = this.constructor;
      return wS(RS(this, new JP(PP), 0, 1), JP.precision)
    }, Es.equals = Es.eq = function(PP) {
      return !this.cmp(PP)
    }, Es.exponent = function() {
      return fS(this)
    }, Es.greaterThan = Es.gt = function(PP) {
      return this.cmp(PP) > 0
    }, Es.greaterThanOrEqualTo = Es.gte = function(PP) {
      return this.cmp(PP) >= 0
    }, Es.isInteger = Es.isint = function() {
      return this.e > this.d.length - 2
    }, Es.isNegative = Es.isneg = function() {
      return this.s < 0
    }, Es.isPositive = Es.ispos = function() {
      return this.s > 0
    }, Es.isZero = function() {
      return 0 === this.s
    }, Es.lessThan = Es.lt = function(PP) {
      return this.cmp(PP) < 0
    }, Es.lessThanOrEqualTo = Es.lte = function(PP) {
      return this.cmp(PP) < 1
    }, Es.logarithm = Es.log = function(PP) {
      var JP, RP = this,
        AP = RP.constructor,
        fP = AP.precision,
        sP = fP + 5;
      if (void 0 === PP) PP = new AP(10);
      else if ((PP = new AP(PP)).s < 1 || PP.eq(qs)) throw Error(Ks + "NaN");
      if (RP.s < 1) throw Error(Ks + (RP.s ? "NaN" : "-Infinity"));
      return RP.eq(qs) ? new AP(0) : (ds = !1, JP = RS(GS(RP, sP), GS(PP, sP), sP), ds = !0, wS(JP, fP))
    }, Es.minus = Es.sub = function(PP) {
      var JP = this;
      return PP = new JP.constructor(PP), JP.s == PP.s ? IS(JP, PP) : us(JP, (PP.s = -PP.s, PP))
    }, Es.modulo = Es.mod = function(PP) {
      var JP, RP = this,
        AP = RP.constructor,
        fP = AP.precision;
      if (!(PP = new AP(PP)).s) throw Error(Ks + "NaN");
      return RP.s ? (ds = !1, JP = RS(RP, PP, 0, 1).times(PP), ds = !0, RP.minus(JP)) : wS(new AP(RP), fP)
    }, Es.naturalExponential = Es.exp = function() {
      return AS(this)
    }, Es.naturalLogarithm = Es.ln = function() {
      return GS(this)
    }, Es.negated = Es.neg = function() {
      var PP = new this.constructor(this);
      return PP.s = -PP.s || 0, PP
    }, Es.plus = Es.add = function(PP) {
      var JP = this;
      return PP = new JP.constructor(PP), JP.s == PP.s ? us(JP, PP) : IS(JP, (PP.s = -PP.s, PP))
    }, Es.precision = Es.sd = function(PP) {
      var JP, RP, AP, fP = this;
      if (void 0 !== PP && PP !== !!PP && 1 !== PP && 0 !== PP) throw Error(Bs + PP);
      if (JP = fS(fP) + 1, RP = 7 * (AP = fP.d.length - 1) + 1, AP = fP.d[AP]) {
        for (; AP % 10 == 0; AP /= 10) RP--;
        for (AP = fP.d[0]; AP >= 10; AP /= 10) RP++
      }
      return PP && JP > RP ? JP : RP
    }, Es.squareRoot = Es.sqrt = function() {
      var PP, JP, RP, AP, fP, sP, SP, GP = this,
        lP = GP.constructor;
      if (GP.s < 1) {
        if (!GP.s) return new lP(0);
        throw Error(Ks + "NaN")
      }
      for (PP = fS(GP), ds = !1, 0 == (fP = Math.sqrt(+GP)) || fP == 1 / 0 ? (((JP = JS(GP.d)).length + PP) % 2 == 0 && (JP += "0"), fP = Math.sqrt(JP), PP = Cs((PP + 1) / 2) - (PP < 0 || PP % 2), AP = new lP(JP = fP == 1 / 0 ? "5e" + PP : (JP = fP.toExponential()).slice(0, JP.indexOf("e") + 1) + PP)) : AP = new lP(fP.toString()), fP = SP = (RP = lP.precision) + 3;;)
        if (AP = (sP = AP).plus(RS(GP, sP, SP + 2)).times(.5), JS(sP.d).slice(0, SP) === (JP = JS(AP.d)).slice(0, SP)) {
          if (JP = JP.slice(SP - 3, SP + 1), fP == SP && "4999" == JP) {
            if (wS(sP, RP + 1, 0), sP.times(sP).eq(GP)) {
              AP = sP;
              break
            }
          } else if ("9999" != JP) break;
          SP += 4
        } return ds = !0, wS(AP, RP)
    }, Es.times = Es.mul = function(PP) {
      var JP, RP, AP, fP, sP, SP, GP, lP, wP, IP = this,
        gP = IP.constructor,
        jP = IP.d,
        vP = (PP = new gP(PP)).d;
      if (!IP.s || !PP.s) return new gP(0);
      for (PP.s *= IP.s, RP = IP.e + PP.e, (lP = jP.length) < (wP = vP.length) && (sP = jP, jP = vP, vP = sP, SP = lP, lP = wP, wP = SP), sP = [], AP = SP = lP + wP; AP--;) sP.push(0);
      for (AP = wP; --AP >= 0;) {
        for (JP = 0, fP = lP + AP; fP > AP;) GP = sP[fP] + vP[AP] * jP[fP - AP - 1] + JP, sP[fP--] = GP % ts | 0, JP = GP / ts | 0;
        sP[fP] = (sP[fP] + JP) % ts | 0
      }
      for (; !sP[--SP];) sP.pop();
      return JP ? ++RP : sP.shift(), PP.d = sP, PP.e = RP, ds ? wS(PP, gP.precision) : PP
    }, Es.toDecimalPlaces = Es.todp = function(PP, JP) {
      var RP = this,
        AP = RP.constructor;
      return RP = new AP(RP), void 0 === PP ? RP : (PS(PP, 0, es), void 0 === JP ? JP = AP.rounding : PS(JP, 0, 8), wS(RP, PP + fS(RP) + 1, JP))
    }, Es.toExponential = function(PP, JP) {
      var RP, AP = this,
        fP = AP.constructor;
      return void 0 === PP ? RP = gS(AP, !0) : (PS(PP, 0, es), void 0 === JP ? JP = fP.rounding : PS(JP, 0, 8), RP = gS(AP = wS(new fP(AP), PP + 1, JP), !0, PP + 1)), RP
    }, Es.toFixed = function(PP, JP) {
      var RP, AP, fP = this,
        sP = fP.constructor;
      return void 0 === PP ? gS(fP) : (PS(PP, 0, es), void 0 === JP ? JP = sP.rounding : PS(JP, 0, 8), RP = gS((AP = wS(new sP(fP), PP + fS(fP) + 1, JP)).abs(), !1, PP + fS(AP) + 1), fP.isneg() && !fP.isZero() ? "-" + RP : RP)
    }, Es.toInteger = Es.toint = function() {
      var PP = this,
        JP = PP.constructor;
      return wS(new JP(PP), fS(PP) + 1, JP.rounding)
    }, Es.toNumber = function() {
      return +this
    }, Es.toPower = Es.pow = function(PP) {
      var JP, RP, AP, fP, sP, SP, GP = this,
        lP = GP.constructor,
        wP = +(PP = new lP(PP));
      if (!PP.s) return new lP(qs);
      if (!(GP = new lP(GP)).s) {
        if (PP.s < 1) throw Error(Ks + "Infinity");
        return GP
      }
      if (GP.eq(qs)) return GP;
      if (AP = lP.precision, PP.eq(qs)) return wS(GP, AP);
      if (SP = (JP = PP.e) >= (RP = PP.d.length - 1), sP = GP.s, SP) {
        if ((RP = wP < 0 ? -wP : wP) <= bs) {
          for (fP = new lP(qs), JP = Math.ceil(AP / 7 + 4), ds = !1; RP % 2 && jS((fP = fP.times(GP)).d, JP), 0 !== (RP = Cs(RP / 2));) jS((GP = GP.times(GP)).d, JP);
          return ds = !0, PP.s < 0 ? new lP(qs).div(fP) : wS(fP, AP)
        }
      } else if (sP < 0) throw Error(Ks + "NaN");
      return sP = sP < 0 && 1 & PP.d[Math.max(JP, RP)] ? -1 : 1, GP.s = 1, ds = !1, fP = PP.times(GS(GP, AP + 12)), ds = !0, (fP = AS(fP)).s = sP, fP
    }, Es.toPrecision = function(PP, JP) {
      var RP, AP, fP = this,
        sP = fP.constructor;
      return void 0 === PP ? AP = gS(fP, (RP = fS(fP)) <= sP.toExpNeg || RP >= sP.toExpPos) : (PS(PP, 1, es), void 0 === JP ? JP = sP.rounding : PS(JP, 0, 8), AP = gS(fP = wS(new sP(fP), PP, JP), PP <= (RP = fS(fP)) || RP <= sP.toExpNeg, PP)), AP
    }, Es.toSignificantDigits = Es.tosd = function(PP, JP) {
      var RP = this.constructor;
      return void 0 === PP ? (PP = RP.precision, JP = RP.rounding) : (PS(PP, 1, es), void 0 === JP ? JP = RP.rounding : PS(JP, 0, 8)), wS(new RP(this), PP, JP)
    }, Es.toString = Es.valueOf = Es.val = Es.toJSON = Es[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var PP = this,
        JP = fS(PP),
        RP = PP.constructor;
      return gS(PP, JP <= RP.toExpNeg || JP >= RP.toExpPos)
    };
    var RS = function() {
      function PP(PP, JP) {
        var RP, AP = 0,
          fP = PP.length;
        for (PP = PP.slice(); fP--;) RP = PP[fP] * JP + AP, PP[fP] = RP % ts | 0, AP = RP / ts | 0;
        return AP && PP.unshift(AP), PP
      }

      function JP(PP, JP, RP, AP) {
        var fP, sP;
        if (RP != AP) sP = RP > AP ? 1 : -1;
        else
          for (fP = sP = 0; fP < RP; fP++)
            if (PP[fP] != JP[fP]) {
              sP = PP[fP] > JP[fP] ? 1 : -1;
              break
            } return sP
      }

      function RP(PP, JP, RP) {
        for (var AP = 0; RP--;) PP[RP] -= AP, AP = PP[RP] < JP[RP] ? 1 : 0, PP[RP] = AP * ts + PP[RP] - JP[RP];
        for (; !PP[0] && PP.length > 1;) PP.shift()
      }
      return function(AP, fP, sP, SP) {
        var GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP = AP.constructor,
          YP = AP.s == fP.s ? 1 : -1,
          iP = AP.d,
          WP = fP.d;
        if (!AP.s) return new aP(AP);
        if (!fP.s) throw Error(Ks + "Division by zero");
        for (lP = AP.e - fP.e, TP = WP.length, nP = iP.length, yP = (vP = new aP(YP)).d = [], wP = 0; WP[wP] == (iP[wP] || 0);) ++wP;
        if (WP[wP] > (iP[wP] || 0) && --lP, (LP = null == sP ? sP = aP.precision : SP ? sP + (fS(AP) - fS(fP)) + 1 : sP) < 0) return new aP(0);
        if (LP = LP / 7 + 2 | 0, wP = 0, 1 == TP)
          for (IP = 0, WP = WP[0], LP++;
            (wP < nP || IP) && LP--; wP++) HP = IP * ts + (iP[wP] || 0), yP[wP] = HP / WP | 0, IP = HP % WP | 0;
        else {
          for ((IP = ts / (WP[0] + 1) | 0) > 1 && (WP = PP(WP, IP), iP = PP(iP, IP), TP = WP.length, nP = iP.length), ZP = TP, pP = (zP = iP.slice(0, TP)).length; pP < TP;) zP[pP++] = 0;
          (hP = WP.slice()).unshift(0), DP = WP[0], WP[1] >= ts / 2 && ++DP;
          do {
            IP = 0, (GP = JP(WP, zP, TP, pP)) < 0 ? (xP = zP[0], TP != pP && (xP = xP * ts + (zP[1] || 0)), (IP = xP / DP | 0) > 1 ? (IP >= ts && (IP = ts - 1), 1 == (GP = JP(gP = PP(WP, IP), zP, jP = gP.length, pP = zP.length)) && (IP--, RP(gP, TP < jP ? hP : WP, jP))) : (0 == IP && (GP = IP = 1), gP = WP.slice()), (jP = gP.length) < pP && gP.unshift(0), RP(zP, gP, pP), -1 == GP && (GP = JP(WP, zP, TP, pP = zP.length)) < 1 && (IP++, RP(zP, TP < pP ? hP : WP, pP)), pP = zP.length) : 0 === GP && (IP++, zP = [0]), yP[wP++] = IP, GP && zP[0] ? zP[pP++] = iP[ZP] || 0 : (zP = [iP[ZP]], pP = 1)
          } while ((ZP++ < nP || void 0 !== zP[0]) && LP--)
        }
        return yP[0] || yP.shift(), vP.e = lP, wS(vP, SP ? sP + fS(vP) + 1 : sP)
      }
    }();

    function AS(PP, JP) {
      var RP, AP, fP, sP, SP, GP = 0,
        lP = 0,
        wP = PP.constructor,
        IP = wP.precision;
      if (fS(PP) > 16) throw Error(Qs + fS(PP));
      if (!PP.s) return new wP(qs);
      for (null == JP ? (ds = !1, SP = IP) : SP = JP, sP = new wP(.03125); PP.abs().gte(.1);) PP = PP.times(sP), lP += 5;
      for (SP += Math.log(Ms(2, lP)) / Math.LN10 * 2 + 5 | 0, RP = AP = fP = new wP(qs), wP.precision = SP;;) {
        if (AP = wS(AP.times(PP), SP), RP = RP.times(++GP), JS((sP = fP.plus(RS(AP, RP, SP))).d).slice(0, SP) === JS(fP.d).slice(0, SP)) {
          for (; lP--;) fP = wS(fP.times(fP), SP);
          return wP.precision = IP, null == JP ? (ds = !0, wS(fP, IP)) : fP
        }
        fP = sP
      }
    }

    function fS(PP) {
      for (var JP = 7 * PP.e, RP = PP.d[0]; RP >= 10; RP /= 10) JP++;
      return JP
    }

    function sS(PP, JP, RP) {
      if (JP > PP.LN10.sd()) throw ds = !0, RP && (PP.precision = RP), Error(Ks + "LN10 precision limit exceeded");
      return wS(new PP(PP.LN10), JP)
    }

    function SS(PP) {
      for (var JP = ""; PP--;) JP += "0";
      return JP
    }

    function GS(PP, JP) {
      var RP, AP, fP, sP, SP, GP, lP, wP, IP, gP = 1,
        jP = PP,
        vP = jP.d,
        yP = jP.constructor,
        zP = yP.precision;
      if (jP.s < 1) throw Error(Ks + (jP.s ? "NaN" : "-Infinity"));
      if (jP.eq(qs)) return new yP(0);
      if (null == JP ? (ds = !1, wP = zP) : wP = JP, jP.eq(10)) return null == JP && (ds = !0), sS(yP, wP);
      if (wP += 10, yP.precision = wP, AP = (RP = JS(vP)).charAt(0), sP = fS(jP), !(Math.abs(sP) < 15e14)) return lP = sS(yP, wP + 2, zP).times(sP + ""), jP = GS(new yP(AP + "." + RP.slice(1)), wP - 10).plus(lP), yP.precision = zP, null == JP ? (ds = !0, wS(jP, zP)) : jP;
      for (; AP < 7 && 1 != AP || 1 == AP && RP.charAt(1) > 3;) AP = (RP = JS((jP = jP.times(PP)).d)).charAt(0), gP++;
      for (sP = fS(jP), AP > 1 ? (jP = new yP("0." + RP), sP++) : jP = new yP(AP + "." + RP.slice(1)), GP = SP = jP = RS(jP.minus(qs), jP.plus(qs), wP), IP = wS(jP.times(jP), wP), fP = 3;;) {
        if (SP = wS(SP.times(IP), wP), JS((lP = GP.plus(RS(SP, new yP(fP), wP))).d).slice(0, wP) === JS(GP.d).slice(0, wP)) return GP = GP.times(2), 0 !== sP && (GP = GP.plus(sS(yP, wP + 2, zP).times(sP + ""))), GP = RS(GP, new yP(gP), wP), yP.precision = zP, null == JP ? (ds = !0, wS(GP, zP)) : GP;
        GP = lP, fP += 2
      }
    }

    function lS(PP, JP) {
      var RP, AP, fP;
      for ((RP = JP.indexOf(".")) > -1 && (JP = JP.replace(".", "")), (AP = JP.search(/e/i)) > 0 ? (RP < 0 && (RP = AP), RP += +JP.slice(AP + 1), JP = JP.substring(0, AP)) : RP < 0 && (RP = JP.length), AP = 0; 48 === JP.charCodeAt(AP);) ++AP;
      for (fP = JP.length; 48 === JP.charCodeAt(fP - 1);) --fP;
      if (JP = JP.slice(AP, fP)) {
        if (fP -= AP, RP = RP - AP - 1, PP.e = Cs(RP / 7), PP.d = [], AP = (RP + 1) % 7, RP < 0 && (AP += 7), AP < fP) {
          for (AP && PP.d.push(+JP.slice(0, AP)), fP -= 7; AP < fP;) PP.d.push(+JP.slice(AP, AP += 7));
          AP = 7 - (JP = JP.slice(AP)).length
        } else AP -= fP;
        for (; AP--;) JP += "0";
        if (PP.d.push(+JP), ds && (PP.e > Vs || PP.e < -Vs)) throw Error(Qs + RP)
      } else PP.s = 0, PP.e = 0, PP.d = [0];
      return PP
    }

    function wS(PP, JP, RP) {
      var AP, fP, sP, SP, GP, lP, wP, IP, gP = PP.d;
      for (SP = 1, sP = gP[0]; sP >= 10; sP /= 10) SP++;
      if ((AP = JP - SP) < 0) AP += 7, fP = JP, wP = gP[IP = 0];
      else {
        if ((IP = Math.ceil((AP + 1) / 7)) >= (sP = gP.length)) return PP;
        for (wP = sP = gP[IP], SP = 1; sP >= 10; sP /= 10) SP++;
        fP = (AP %= 7) - 7 + SP
      }
      if (void 0 !== RP && (GP = wP / (sP = Ms(10, SP - fP - 1)) % 10 | 0, lP = JP < 0 || void 0 !== gP[IP + 1] || wP % sP, lP = RP < 4 ? (GP || lP) && (0 == RP || RP == (PP.s < 0 ? 3 : 2)) : GP > 5 || 5 == GP && (4 == RP || lP || 6 == RP && (AP > 0 ? fP > 0 ? wP / Ms(10, SP - fP) : 0 : gP[IP - 1]) % 10 & 1 || RP == (PP.s < 0 ? 8 : 7))), JP < 1 || !gP[0]) return lP ? (sP = fS(PP), gP.length = 1, JP = JP - sP - 1, gP[0] = Ms(10, (7 - JP % 7) % 7), PP.e = Cs(-JP / 7) || 0) : (gP.length = 1, gP[0] = PP.e = PP.s = 0), PP;
      if (0 == AP ? (gP.length = IP, sP = 1, IP--) : (gP.length = IP + 1, sP = Ms(10, 7 - AP), gP[IP] = fP > 0 ? (wP / Ms(10, SP - fP) % Ms(10, fP) | 0) * sP : 0), lP)
        for (;;) {
          if (0 == IP) {
            (gP[0] += sP) == ts && (gP[0] = 1, ++PP.e);
            break
          }
          if (gP[IP] += sP, gP[IP] != ts) break;
          gP[IP--] = 0, sP = 1
        }
      for (AP = gP.length; 0 === gP[--AP];) gP.pop();
      if (ds && (PP.e > Vs || PP.e < -Vs)) throw Error(Qs + fS(PP));
      return PP
    }

    function IS(PP, JP) {
      var RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP = PP.constructor,
        vP = jP.precision;
      if (!PP.s || !JP.s) return JP.s ? JP.s = -JP.s : JP = new jP(PP), ds ? wS(JP, vP) : JP;
      if (lP = PP.d, gP = JP.d, AP = JP.e, wP = PP.e, lP = lP.slice(), SP = wP - AP) {
        for ((IP = SP < 0) ? (RP = lP, SP = -SP, GP = gP.length) : (RP = gP, AP = wP, GP = lP.length), SP > (fP = Math.max(Math.ceil(vP / 7), GP) + 2) && (SP = fP, RP.length = 1), RP.reverse(), fP = SP; fP--;) RP.push(0);
        RP.reverse()
      } else {
        for ((IP = (fP = lP.length) < (GP = gP.length)) && (GP = fP), fP = 0; fP < GP; fP++)
          if (lP[fP] != gP[fP]) {
            IP = lP[fP] < gP[fP];
            break
          } SP = 0
      }
      for (IP && (RP = lP, lP = gP, gP = RP, JP.s = -JP.s), GP = lP.length, fP = gP.length - GP; fP > 0; --fP) lP[GP++] = 0;
      for (fP = gP.length; fP > SP;) {
        if (lP[--fP] < gP[fP]) {
          for (sP = fP; sP && 0 === lP[--sP];) lP[sP] = ts - 1;
          --lP[sP], lP[fP] += ts
        }
        lP[fP] -= gP[fP]
      }
      for (; 0 === lP[--GP];) lP.pop();
      for (; 0 === lP[0]; lP.shift()) --AP;
      return lP[0] ? (JP.d = lP, JP.e = AP, ds ? wS(JP, vP) : JP) : new jP(0)
    }

    function gS(PP, JP, RP) {
      var AP, fP = fS(PP),
        sP = JS(PP.d),
        SP = sP.length;
      return JP ? (RP && (AP = RP - SP) > 0 ? sP = sP.charAt(0) + "." + sP.slice(1) + SS(AP) : SP > 1 && (sP = sP.charAt(0) + "." + sP.slice(1)), sP = sP + (fP < 0 ? "e" : "e+") + fP) : fP < 0 ? (sP = "0." + SS(-fP - 1) + sP, RP && (AP = RP - SP) > 0 && (sP += SS(AP))) : fP >= SP ? (sP += SS(fP + 1 - SP), RP && (AP = RP - fP - 1) > 0 && (sP = sP + "." + SS(AP))) : ((AP = fP + 1) < SP && (sP = sP.slice(0, AP) + "." + sP.slice(AP)), RP && (AP = RP - SP) > 0 && (fP + 1 === SP && (sP += "."), sP += SS(AP))), PP.s < 0 ? "-" + sP : sP
    }

    function jS(PP, JP) {
      if (PP.length > JP) return PP.length = JP, !0
    }

    function vS(PP) {
      if (!PP || "object" !== typeof PP) throw Error(Ks + "Object expected");
      var JP, RP, AP, fP = ["precision", 1, es, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (JP = 0; JP < fP.length; JP += 3)
        if (void 0 !== (AP = PP[RP = fP[JP]])) {
          if (!(Cs(AP) === AP && AP >= fP[JP + 1] && AP <= fP[JP + 2])) throw Error(Bs + RP + ": " + AP);
          this[RP] = AP
        } if (void 0 !== (AP = PP[RP = "LN10"])) {
        if (AP != Math.LN10) throw Error(Bs + RP + ": " + AP);
        this[RP] = new this(AP)
      }
      return this
    }
    var yS = function PP(JP) {
      var RP, AP, fP;

      function sP(PP) {
        var JP = this;
        if (!(JP instanceof sP)) return new sP(PP);
        if (JP.constructor = sP, PP instanceof sP) return JP.s = PP.s, JP.e = PP.e, void(JP.d = (PP = PP.d) ? PP.slice() : PP);
        if ("number" === typeof PP) {
          if (0 * PP !== 0) throw Error(Bs + PP);
          if (PP > 0) JP.s = 1;
          else {
            if (!(PP < 0)) return JP.s = 0, JP.e = 0, void(JP.d = [0]);
            PP = -PP, JP.s = -1
          }
          return PP === ~~PP && PP < 1e7 ? (JP.e = 0, void(JP.d = [PP])) : lS(JP, PP.toString())
        }
        if ("string" !== typeof PP) throw Error(Bs + PP);
        if (45 === PP.charCodeAt(0) ? (PP = PP.slice(1), JP.s = -1) : JP.s = 1, !Us.test(PP)) throw Error(Bs + PP);
        lS(JP, PP)
      }
      if (sP.prototype = Es, sP.ROUND_UP = 0, sP.ROUND_DOWN = 1, sP.ROUND_CEIL = 2, sP.ROUND_FLOOR = 3, sP.ROUND_HALF_UP = 4, sP.ROUND_HALF_DOWN = 5, sP.ROUND_HALF_EVEN = 6, sP.ROUND_HALF_CEIL = 7, sP.ROUND_HALF_FLOOR = 8, sP.clone = PP, sP.config = sP.set = vS, void 0 === JP && (JP = {}), JP)
        for (fP = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], RP = 0; RP < fP.length;) JP.hasOwnProperty(AP = fP[RP++]) || (JP[AP] = this[AP]);
      return sP.config(JP), sP
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    qs = new yS(1);
    var zS, pS = yS;
    ! function(PP) {
      PP.AED = "aed", PP.AFN = "afn", PP.ALL = "all", PP.AMD = "amd", PP.ANG = "ang", PP.AOA = "aoa", PP.ARS = "ars", PP.AUD = "aud", PP.AWG = "awg", PP.AZN = "azn", PP.BAM = "bam", PP.BBD = "bbd", PP.BDT = "bdt", PP.BGN = "bgn", PP.BHD = "bhd", PP.BIF = "bif", PP.BMD = "bmd", PP.BND = "bnd", PP.BOB = "bob", PP.BOV = "bov", PP.BRL = "brl", PP.BSD = "bsd", PP.BTN = "btn", PP.BWP = "bwp", PP.BYN = "byn", PP.BYR = "byr", PP.BZD = "bzd", PP.CAD = "cad", PP.CDF = "cdf", PP.CHE = "che", PP.CHF = "chf", PP.CHW = "chw", PP.CLF = "clf", PP.CLP = "clp", PP.CNY = "cny", PP.COP = "cop", PP.COU = "cou", PP.CRC = "crc", PP.CUC = "cuc", PP.CUP = "cup", PP.CVE = "cve", PP.CZK = "czk", PP.DJF = "djf", PP.DKK = "dkk", PP.DOP = "dop", PP.DZD = "dzd", PP.EGP = "egp", PP.ERN = "ern", PP.ETB = "etb", PP.EUR = "eur", PP.FJD = "fjd", PP.FKP = "fkp", PP.GBP = "gbp", PP.GEL = "gel", PP.GHS = "ghs", PP.GIP = "gip", PP.GMD = "gmd", PP.GNF = "gnf", PP.GTQ = "gtq", PP.GYD = "gyd", PP.HKD = "hkd", PP.HNL = "hnl", PP.HRK = "hrk", PP.HTG = "htg", PP.HUF = "huf", PP.IDR = "idr", PP.ILS = "ils", PP.INR = "inr", PP.IQD = "iqd", PP.IRR = "irr", PP.ISK = "isk", PP.JMD = "jmd", PP.JOD = "jod", PP.JPY = "jpy", PP.KES = "kes", PP.KGS = "kgs", PP.KHR = "khr", PP.KMF = "kmf", PP.KPW = "kpw", PP.KRW = "krw", PP.KWD = "kwd", PP.KYD = "kyd", PP.KZT = "kzt", PP.LAK = "lak", PP.LBP = "lbp", PP.LKR = "lkr", PP.LRD = "lrd", PP.LSL = "lsl", PP.LTL = "ltl", PP.LVL = "lvl", PP.LYD = "lyd", PP.MAD = "mad", PP.MDL = "mdl", PP.MGA = "mga", PP.MKD = "mkd", PP.MMK = "mmk", PP.MNT = "mnt", PP.MOP = "mop", PP.MRO = "mro", PP.MUR = "mur", PP.MVR = "mvr", PP.MWK = "mwk", PP.MXN = "mxn", PP.MXV = "mxv", PP.MYR = "myr", PP.MZN = "mzn", PP.NAD = "nad", PP.NGN = "ngn", PP.NIO = "nio", PP.NOK = "nok", PP.NPR = "npr", PP.NZD = "nzd", PP.OMR = "omr", PP.PAB = "pab", PP.PEN = "pen", PP.PGK = "pgk", PP.PHP = "php", PP.PKR = "pkr", PP.PLN = "pln", PP.PYG = "pyg", PP.QAR = "qar", PP.RON = "ron", PP.RSD = "rsd", PP.RUB = "rub", PP.RWF = "rwf", PP.SAR = "sar", PP.SBD = "sbd", PP.SCR = "scr", PP.SDG = "sdg", PP.SEK = "sek", PP.SGD = "sgd", PP.SHP = "shp", PP.SLL = "sll", PP.SOS = "sos", PP.SRD = "srd", PP.SSP = "ssp", PP.STD = "std", PP.SVC = "svc", PP.SYP = "syp", PP.SZL = "szl", PP.THB = "thb", PP.TJS = "tjs", PP.TMT = "tmt", PP.TND = "tnd", PP.TOP = "top", PP.TRY = "try", PP.TTD = "ttd", PP.TWD = "twd", PP.TZS = "tzs", PP.UAH = "uah", PP.UGX = "ugx", PP.USD = "usd", PP.USN = "usn", PP.USS = "uss", PP.UYI = "uyi", PP.UYU = "uyu", PP.UZS = "uzs", PP.VEF = "vef", PP.VND = "vnd", PP.VUV = "vuv", PP.WST = "wst", PP.XAF = "xaf", PP.XAG = "xag", PP.XAU = "xau", PP.XBA = "xba", PP.XBB = "xbb", PP.XBC = "xbc", PP.XBD = "xbd", PP.XCD = "xcd", PP.XDR = "xdr", PP.XFU = "xfu", PP.XOF = "xof", PP.XPD = "xpd", PP.XPF = "xpf", PP.XPT = "xpt", PP.XSU = "xsu", PP.XTS = "xts", PP.XUA = "xua", PP.YER = "yer", PP.ZAR = "zar", PP.ZMW = "zmw", PP.ZWL = "zwl"
    }(zS || (zS = {}));
    const xS = {
      [zS.AED]: 2,
      [zS.AFN]: 2,
      [zS.ALL]: 2,
      [zS.AMD]: 2,
      [zS.ANG]: 2,
      [zS.AOA]: 2,
      [zS.ARS]: 2,
      [zS.AUD]: 2,
      [zS.AWG]: 2,
      [zS.AZN]: 2,
      [zS.BAM]: 2,
      [zS.BBD]: 2,
      [zS.BDT]: 2,
      [zS.BGN]: 2,
      [zS.BHD]: 3,
      [zS.BIF]: 0,
      [zS.BMD]: 2,
      [zS.BND]: 2,
      [zS.BOB]: 2,
      [zS.BOV]: 2,
      [zS.BRL]: 2,
      [zS.BSD]: 2,
      [zS.BTN]: 2,
      [zS.BWP]: 2,
      [zS.BYR]: 0,
      [zS.BYN]: 2,
      [zS.BZD]: 2,
      [zS.CAD]: 2,
      [zS.CDF]: 2,
      [zS.CHE]: 2,
      [zS.CHF]: 2,
      [zS.CHW]: 2,
      [zS.CLF]: 0,
      [zS.CLP]: 0,
      [zS.CNY]: 2,
      [zS.COP]: 2,
      [zS.COU]: 2,
      [zS.CRC]: 2,
      [zS.CUC]: 2,
      [zS.CUP]: 2,
      [zS.CVE]: 2,
      [zS.CZK]: 2,
      [zS.DJF]: 0,
      [zS.DKK]: 2,
      [zS.DOP]: 2,
      [zS.DZD]: 2,
      [zS.EGP]: 2,
      [zS.ERN]: 2,
      [zS.ETB]: 2,
      [zS.EUR]: 2,
      [zS.FJD]: 2,
      [zS.FKP]: 2,
      [zS.GBP]: 2,
      [zS.GEL]: 2,
      [zS.GHS]: 2,
      [zS.GIP]: 2,
      [zS.GMD]: 2,
      [zS.GNF]: 0,
      [zS.GTQ]: 2,
      [zS.GYD]: 2,
      [zS.HKD]: 2,
      [zS.HNL]: 2,
      [zS.HRK]: 2,
      [zS.HTG]: 2,
      [zS.HUF]: 2,
      [zS.IDR]: 2,
      [zS.ILS]: 2,
      [zS.INR]: 2,
      [zS.IQD]: 3,
      [zS.IRR]: 2,
      [zS.ISK]: 0,
      [zS.JMD]: 2,
      [zS.JOD]: 3,
      [zS.JPY]: 0,
      [zS.KES]: 2,
      [zS.KGS]: 2,
      [zS.KHR]: 2,
      [zS.KMF]: 0,
      [zS.KPW]: 2,
      [zS.KRW]: 0,
      [zS.KWD]: 3,
      [zS.KYD]: 2,
      [zS.KZT]: 2,
      [zS.LAK]: 2,
      [zS.LBP]: 2,
      [zS.LKR]: 2,
      [zS.LRD]: 2,
      [zS.LSL]: 2,
      [zS.LTL]: 2,
      [zS.LVL]: 2,
      [zS.LYD]: 3,
      [zS.MAD]: 2,
      [zS.MDL]: 2,
      [zS.MGA]: 2,
      [zS.MKD]: 2,
      [zS.MMK]: 2,
      [zS.MNT]: 2,
      [zS.MOP]: 2,
      [zS.MRO]: 2,
      [zS.MUR]: 2,
      [zS.MVR]: 2,
      [zS.MWK]: 2,
      [zS.MXN]: 2,
      [zS.MXV]: 2,
      [zS.MYR]: 2,
      [zS.MZN]: 2,
      [zS.NAD]: 2,
      [zS.NGN]: 2,
      [zS.NIO]: 2,
      [zS.NOK]: 2,
      [zS.NPR]: 2,
      [zS.NZD]: 2,
      [zS.OMR]: 3,
      [zS.PAB]: 2,
      [zS.PEN]: 2,
      [zS.PGK]: 2,
      [zS.PHP]: 2,
      [zS.PKR]: 2,
      [zS.PLN]: 2,
      [zS.PYG]: 0,
      [zS.QAR]: 2,
      [zS.RON]: 2,
      [zS.RSD]: 2,
      [zS.RUB]: 2,
      [zS.RWF]: 0,
      [zS.SAR]: 2,
      [zS.SBD]: 2,
      [zS.SCR]: 2,
      [zS.SDG]: 2,
      [zS.SEK]: 2,
      [zS.SGD]: 2,
      [zS.SHP]: 2,
      [zS.SLL]: 2,
      [zS.SOS]: 2,
      [zS.SRD]: 2,
      [zS.SSP]: 2,
      [zS.STD]: 2,
      [zS.SVC]: 2,
      [zS.SYP]: 2,
      [zS.SZL]: 2,
      [zS.THB]: 2,
      [zS.TJS]: 2,
      [zS.TMT]: 2,
      [zS.TND]: 3,
      [zS.TOP]: 2,
      [zS.TRY]: 2,
      [zS.TTD]: 2,
      [zS.TWD]: 2,
      [zS.TZS]: 2,
      [zS.UAH]: 2,
      [zS.UGX]: 0,
      [zS.USD]: 2,
      [zS.USN]: 2,
      [zS.USS]: 2,
      [zS.UYI]: 0,
      [zS.UYU]: 2,
      [zS.UZS]: 2,
      [zS.VEF]: 2,
      [zS.VND]: 0,
      [zS.VUV]: 0,
      [zS.WST]: 2,
      [zS.XAF]: 0,
      [zS.XAG]: 0,
      [zS.XAU]: 0,
      [zS.XBA]: 0,
      [zS.XBB]: 0,
      [zS.XBC]: 0,
      [zS.XBD]: 0,
      [zS.XCD]: 2,
      [zS.XDR]: 0,
      [zS.XFU]: 0,
      [zS.XOF]: 0,
      [zS.XPD]: 0,
      [zS.XPF]: 0,
      [zS.XPT]: 0,
      [zS.XSU]: 0,
      [zS.XTS]: 0,
      [zS.XUA]: 0,
      [zS.YER]: 2,
      [zS.ZAR]: 2,
      [zS.ZMW]: 2,
      [zS.ZWL]: 2
    };
    var LS, HS = {
        formatPrice: function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: RP,
            currency: AP
          } = PP;
          return Intl.NumberFormat(JP, {
            style: "currency",
            currency: AP
          }).format(function(PP, JP) {
            const RP = xS[JP];
            if (null == RP) return console.warn(`Unexpected currency ${JP}`), PP;
            return new pS(PP).dividedBy(10 ** RP).toNumber()
          }(RP, AP))
        }
      },
      ZS = {
        exports: {}
      };
    LS || (LS = 1, function(PP, JP) {
      var RP = "__lodash_hash_undefined__",
        AP = 9007199254740991,
        sP = "[object Arguments]",
        SP = "[object Array]",
        GP = "[object Boolean]",
        lP = "[object Date]",
        wP = "[object Error]",
        IP = "[object Function]",
        gP = "[object Map]",
        jP = "[object Number]",
        vP = "[object Object]",
        yP = "[object Promise]",
        zP = "[object RegExp]",
        pP = "[object Set]",
        xP = "[object String]",
        LP = "[object Symbol]",
        HP = "[object WeakMap]",
        ZP = "[object ArrayBuffer]",
        nP = "[object DataView]",
        DP = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        TP = /^\w*$/,
        hP = /^\./,
        aP = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        YP = /\\(\\)?/g,
        iP = /^\[object .+?Constructor\]$/,
        WP = /^(?:0|[1-9]\d*)$/,
        mP = {};
      mP["[object Float32Array]"] = mP["[object Float64Array]"] = mP["[object Int8Array]"] = mP["[object Int16Array]"] = mP["[object Int32Array]"] = mP["[object Uint8Array]"] = mP["[object Uint8ClampedArray]"] = mP["[object Uint16Array]"] = mP["[object Uint32Array]"] = !0, mP[sP] = mP[SP] = mP[ZP] = mP[GP] = mP[nP] = mP[lP] = mP[wP] = mP[IP] = mP[gP] = mP[jP] = mP[vP] = mP[zP] = mP[pP] = mP[xP] = mP[HP] = !1;
      var OP = "object" == typeof fP && fP && fP.Object === Object && fP,
        rP = "object" == typeof self && self && self.Object === Object && self,
        XP = OP || rP || Function("return this")(),
        oP = JP && !JP.nodeType && JP,
        NP = oP && PP && !PP.nodeType && PP,
        cP = NP && NP.exports === oP && OP.process,
        FP = function() {
          try {
            return cP && cP.binding("util")
          } catch (PP) {}
        }(),
        kP = FP && FP.isTypedArray;

      function qP(PP, JP) {
        for (var RP = -1, AP = PP ? PP.length : 0; ++RP < AP && !1 !== JP(PP[RP], RP, PP););
        return PP
      }

      function eP(PP, JP) {
        for (var RP = -1, AP = PP ? PP.length : 0; ++RP < AP;)
          if (JP(PP[RP], RP, PP)) return !0;
        return !1
      }

      function dP(PP) {
        var JP = !1;
        if (null != PP && "function" != typeof PP.toString) try {
          JP = !!(PP + "")
        } catch (RP) {}
        return JP
      }

      function KP(PP) {
        var JP = -1,
          RP = Array(PP.size);
        return PP.forEach((function(PP, AP) {
          RP[++JP] = [AP, PP]
        })), RP
      }

      function BP(PP, JP) {
        return function(RP) {
          return PP(JP(RP))
        }
      }

      function QP(PP) {
        var JP = -1,
          RP = Array(PP.size);
        return PP.forEach((function(PP) {
          RP[++JP] = PP
        })), RP
      }
      var CP = Array.prototype,
        MP = Function.prototype,
        UP = Object.prototype,
        tP = XP["__core-js_shared__"],
        bP = function() {
          var PP = /[^.]+$/.exec(tP && tP.keys && tP.keys.IE_PROTO || "");
          return PP ? "Symbol(src)_1." + PP : ""
        }(),
        VP = MP.toString,
        EP = UP.hasOwnProperty,
        uP = UP.toString,
        PJ = RegExp("^" + VP.call(EP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        JJ = XP.Symbol,
        RJ = XP.Uint8Array,
        AJ = BP(Object.getPrototypeOf, Object),
        fJ = Object.create,
        sJ = UP.propertyIsEnumerable,
        SJ = CP.splice,
        GJ = BP(Object.keys, Object),
        lJ = dJ(XP, "DataView"),
        wJ = dJ(XP, "Map"),
        IJ = dJ(XP, "Promise"),
        gJ = dJ(XP, "Set"),
        jJ = dJ(XP, "WeakMap"),
        vJ = dJ(Object, "create"),
        yJ = bJ(lJ),
        zJ = bJ(wJ),
        pJ = bJ(IJ),
        xJ = bJ(gJ),
        LJ = bJ(jJ),
        HJ = JJ ? JJ.prototype : void 0,
        ZJ = HJ ? HJ.valueOf : void 0,
        nJ = HJ ? HJ.toString : void 0;

      function DJ(PP) {
        var JP = -1,
          RP = PP ? PP.length : 0;
        for (this.clear(); ++JP < RP;) {
          var AP = PP[JP];
          this.set(AP[0], AP[1])
        }
      }

      function TJ(PP) {
        var JP = -1,
          RP = PP ? PP.length : 0;
        for (this.clear(); ++JP < RP;) {
          var AP = PP[JP];
          this.set(AP[0], AP[1])
        }
      }

      function hJ(PP) {
        var JP = -1,
          RP = PP ? PP.length : 0;
        for (this.clear(); ++JP < RP;) {
          var AP = PP[JP];
          this.set(AP[0], AP[1])
        }
      }

      function aJ(PP) {
        var JP = -1,
          RP = PP ? PP.length : 0;
        for (this.__data__ = new hJ; ++JP < RP;) this.add(PP[JP])
      }

      function YJ(PP) {
        this.__data__ = new TJ(PP)
      }

      function iJ(PP, JP) {
        var RP = PR(PP) || uJ(PP) ? function(PP, JP) {
            for (var RP = -1, AP = Array(PP); ++RP < PP;) AP[RP] = JP(RP);
            return AP
          }(PP.length, String) : [],
          AP = RP.length,
          fP = !!AP;
        for (var sP in PP) !EP.call(PP, sP) || fP && ("length" == sP || BJ(sP, AP)) || RP.push(sP);
        return RP
      }

      function WJ(PP, JP) {
        for (var RP = PP.length; RP--;)
          if (EJ(PP[RP][0], JP)) return RP;
        return -1
      }
      DJ.prototype.clear = function() {
        this.__data__ = vJ ? vJ(null) : {}
      }, DJ.prototype.delete = function(PP) {
        return this.has(PP) && delete this.__data__[PP]
      }, DJ.prototype.get = function(PP) {
        var JP = this.__data__;
        if (vJ) {
          var AP = JP[PP];
          return AP === RP ? void 0 : AP
        }
        return EP.call(JP, PP) ? JP[PP] : void 0
      }, DJ.prototype.has = function(PP) {
        var JP = this.__data__;
        return vJ ? void 0 !== JP[PP] : EP.call(JP, PP)
      }, DJ.prototype.set = function(PP, JP) {
        return this.__data__[PP] = vJ && void 0 === JP ? RP : JP, this
      }, TJ.prototype.clear = function() {
        this.__data__ = []
      }, TJ.prototype.delete = function(PP) {
        var JP = this.__data__,
          RP = WJ(JP, PP);
        return !(RP < 0) && (RP == JP.length - 1 ? JP.pop() : SJ.call(JP, RP, 1), !0)
      }, TJ.prototype.get = function(PP) {
        var JP = this.__data__,
          RP = WJ(JP, PP);
        return RP < 0 ? void 0 : JP[RP][1]
      }, TJ.prototype.has = function(PP) {
        return WJ(this.__data__, PP) > -1
      }, TJ.prototype.set = function(PP, JP) {
        var RP = this.__data__,
          AP = WJ(RP, PP);
        return AP < 0 ? RP.push([PP, JP]) : RP[AP][1] = JP, this
      }, hJ.prototype.clear = function() {
        this.__data__ = {
          hash: new DJ,
          map: new(wJ || TJ),
          string: new DJ
        }
      }, hJ.prototype.delete = function(PP) {
        return eJ(this, PP).delete(PP)
      }, hJ.prototype.get = function(PP) {
        return eJ(this, PP).get(PP)
      }, hJ.prototype.has = function(PP) {
        return eJ(this, PP).has(PP)
      }, hJ.prototype.set = function(PP, JP) {
        return eJ(this, PP).set(PP, JP), this
      }, aJ.prototype.add = aJ.prototype.push = function(PP) {
        return this.__data__.set(PP, RP), this
      }, aJ.prototype.has = function(PP) {
        return this.__data__.has(PP)
      }, YJ.prototype.clear = function() {
        this.__data__ = new TJ
      }, YJ.prototype.delete = function(PP) {
        return this.__data__.delete(PP)
      }, YJ.prototype.get = function(PP) {
        return this.__data__.get(PP)
      }, YJ.prototype.has = function(PP) {
        return this.__data__.has(PP)
      }, YJ.prototype.set = function(PP, JP) {
        var RP = this.__data__;
        if (RP instanceof TJ) {
          var AP = RP.__data__;
          if (!wJ || AP.length < 199) return AP.push([PP, JP]), this;
          RP = this.__data__ = new hJ(AP)
        }
        return RP.set(PP, JP), this
      };
      var mJ = function(PP, JP, RP) {
        for (var AP = -1, fP = Object(PP), sP = RP(PP), SP = sP.length; SP--;) {
          var GP = sP[++AP];
          if (!1 === JP(fP[GP], GP, fP)) break
        }
        return PP
      };

      function OJ(PP, JP) {
        return PP && mJ(PP, JP, wR)
      }

      function rJ(PP, JP) {
        for (var RP = 0, AP = (JP = QJ(JP, PP) ? [JP] : kJ(JP)).length; null != PP && RP < AP;) PP = PP[tJ(JP[RP++])];
        return RP && RP == AP ? PP : void 0
      }

      function XJ(PP, JP) {
        return null != PP && JP in Object(PP)
      }

      function oJ(PP, JP, RP, AP, fP) {
        return PP === JP || (null == PP || null == JP || !fR(PP) && !sR(JP) ? PP !== PP && JP !== JP : function(PP, JP, RP, AP, fP, IP) {
          var yP = PR(PP),
            HP = PR(JP),
            DP = SP,
            TP = SP;
          yP || (DP = (DP = KJ(PP)) == sP ? vP : DP), HP || (TP = (TP = KJ(JP)) == sP ? vP : TP);
          var hP = DP == vP && !dP(PP),
            aP = TP == vP && !dP(JP),
            YP = DP == TP;
          if (YP && !hP) return IP || (IP = new YJ), yP || lR(PP) ? qJ(PP, JP, RP, AP, fP, IP) : function(PP, JP, RP, AP, fP, sP, SP) {
            switch (RP) {
              case nP:
                if (PP.byteLength != JP.byteLength || PP.byteOffset != JP.byteOffset) return !1;
                PP = PP.buffer, JP = JP.buffer;
              case ZP:
                return !(PP.byteLength != JP.byteLength || !AP(new RJ(PP), new RJ(JP)));
              case GP:
              case lP:
              case jP:
                return EJ(+PP, +JP);
              case wP:
                return PP.name == JP.name && PP.message == JP.message;
              case zP:
              case xP:
                return PP == JP + "";
              case gP:
                var IP = KP;
              case pP:
                var vP = 2 & sP;
                if (IP || (IP = QP), PP.size != JP.size && !vP) return !1;
                var yP = SP.get(PP);
                if (yP) return yP == JP;
                sP |= 1, SP.set(PP, JP);
                var HP = qJ(IP(PP), IP(JP), AP, fP, sP, SP);
                return SP.delete(PP), HP;
              case LP:
                if (ZJ) return ZJ.call(PP) == ZJ.call(JP)
            }
            return !1
          }(PP, JP, DP, RP, AP, fP, IP);
          if (!(2 & fP)) {
            var iP = hP && EP.call(PP, "__wrapped__"),
              WP = aP && EP.call(JP, "__wrapped__");
            if (iP || WP) {
              var mP = iP ? PP.value() : PP,
                OP = WP ? JP.value() : JP;
              return IP || (IP = new YJ), RP(mP, OP, AP, fP, IP)
            }
          }
          return !!YP && (IP || (IP = new YJ), function(PP, JP, RP, AP, fP, sP) {
            var SP = 2 & fP,
              GP = wR(PP),
              lP = GP.length,
              wP = wR(JP),
              IP = wP.length;
            if (lP != IP && !SP) return !1;
            for (var gP = lP; gP--;) {
              var jP = GP[gP];
              if (!(SP ? jP in JP : EP.call(JP, jP))) return !1
            }
            var vP = sP.get(PP);
            if (vP && sP.get(JP)) return vP == JP;
            var yP = !0;
            sP.set(PP, JP), sP.set(JP, PP);
            for (var zP = SP; ++gP < lP;) {
              var pP = PP[jP = GP[gP]],
                xP = JP[jP];
              if (AP) var LP = SP ? AP(xP, pP, jP, JP, PP, sP) : AP(pP, xP, jP, PP, JP, sP);
              if (!(void 0 === LP ? pP === xP || RP(pP, xP, AP, fP, sP) : LP)) {
                yP = !1;
                break
              }
              zP || (zP = "constructor" == jP)
            }
            if (yP && !zP) {
              var HP = PP.constructor,
                ZP = JP.constructor;
              HP == ZP || !("constructor" in PP) || !("constructor" in JP) || "function" == typeof HP && HP instanceof HP && "function" == typeof ZP && ZP instanceof ZP || (yP = !1)
            }
            return sP.delete(PP), sP.delete(JP), yP
          }(PP, JP, RP, AP, fP, IP))
        }(PP, JP, oJ, RP, AP, fP))
      }

      function NJ(PP) {
        return !(!fR(PP) || (JP = PP, bP && bP in JP)) && (RR(PP) || dP(PP) ? PJ : iP).test(bJ(PP));
        var JP
      }

      function cJ(PP) {
        return "function" == typeof PP ? PP : null == PP ? IR : "object" == typeof PP ? PR(PP) ? (JP = PP[0], RP = PP[1], QJ(JP) && CJ(RP) ? MJ(tJ(JP), RP) : function(PP) {
          var AP = function(PP, JP, RP) {
            var AP = null == PP ? void 0 : rJ(PP, JP);
            return void 0 === AP ? RP : AP
          }(PP, JP);
          return void 0 === AP && AP === RP ? function(PP, JP) {
            return null != PP && function(PP, JP, RP) {
              JP = QJ(JP, PP) ? [JP] : kJ(JP);
              for (var AP, fP = -1, sP = JP.length; ++fP < sP;) {
                var SP = tJ(JP[fP]);
                if (!(AP = null != PP && RP(PP, SP))) break;
                PP = PP[SP]
              }
              return AP || !!(sP = PP ? PP.length : 0) && AR(sP) && BJ(SP, sP) && (PR(PP) || uJ(PP))
            }(PP, JP, XJ)
          }(PP, JP) : oJ(RP, AP, void 0, 3)
        }) : function(PP) {
          var JP = function(PP) {
            for (var JP = wR(PP), RP = JP.length; RP--;) {
              var AP = JP[RP],
                fP = PP[AP];
              JP[RP] = [AP, fP, CJ(fP)]
            }
            return JP
          }(PP);
          return 1 == JP.length && JP[0][2] ? MJ(JP[0][0], JP[0][1]) : function(RP) {
            return RP === PP || function(PP, JP, RP, AP) {
              var fP = RP.length,
                sP = fP;
              if (null == PP) return !sP;
              for (PP = Object(PP); fP--;) {
                var SP = RP[fP];
                if (SP[2] ? SP[1] !== PP[SP[0]] : !(SP[0] in PP)) return !1
              }
              for (; ++fP < sP;) {
                var GP = (SP = RP[fP])[0],
                  lP = PP[GP],
                  wP = SP[1];
                if (SP[2]) {
                  if (void 0 === lP && !(GP in PP)) return !1
                } else if (!oJ(wP, lP, AP, 3, new YJ)) return !1
              }
              return !0
            }(RP, 0, JP)
          }
        }(PP) : function(PP) {
          return QJ(PP) ? (JP = tJ(PP), function(PP) {
            return null == PP ? void 0 : PP[JP]
          }) : function(PP) {
            return function(JP) {
              return rJ(JP, PP)
            }
          }(PP);
          var JP
        }(PP);
        var JP, RP
      }

      function FJ(PP) {
        if (! function(PP) {
            var JP = PP && PP.constructor,
              RP = "function" == typeof JP && JP.prototype || UP;
            return PP === RP
          }(PP)) return GJ(PP);
        var JP = [];
        for (var RP in Object(PP)) EP.call(PP, RP) && "constructor" != RP && JP.push(RP);
        return JP
      }

      function kJ(PP) {
        return PR(PP) ? PP : UJ(PP)
      }

      function qJ(PP, JP, RP, AP, fP, sP) {
        var SP = 2 & fP,
          GP = PP.length,
          lP = JP.length;
        if (GP != lP && !(SP && lP > GP)) return !1;
        var wP = sP.get(PP);
        if (wP && sP.get(JP)) return wP == JP;
        var IP = -1,
          gP = !0,
          jP = 1 & fP ? new aJ : void 0;
        for (sP.set(PP, JP), sP.set(JP, PP); ++IP < GP;) {
          var vP = PP[IP],
            yP = JP[IP];
          if (AP) var zP = SP ? AP(yP, vP, IP, JP, PP, sP) : AP(vP, yP, IP, PP, JP, sP);
          if (void 0 !== zP) {
            if (zP) continue;
            gP = !1;
            break
          }
          if (jP) {
            if (!eP(JP, (function(PP, JP) {
                if (!jP.has(JP) && (vP === PP || RP(vP, PP, AP, fP, sP))) return jP.add(JP)
              }))) {
              gP = !1;
              break
            }
          } else if (vP !== yP && !RP(vP, yP, AP, fP, sP)) {
            gP = !1;
            break
          }
        }
        return sP.delete(PP), sP.delete(JP), gP
      }

      function eJ(PP, JP) {
        var RP = PP.__data__;
        return function(PP) {
          var JP = typeof PP;
          return "string" == JP || "number" == JP || "symbol" == JP || "boolean" == JP ? "__proto__" !== PP : null === PP
        }(JP) ? RP["string" == typeof JP ? "string" : "hash"] : RP.map
      }

      function dJ(PP, JP) {
        var RP = function(PP, JP) {
          return null == PP ? void 0 : PP[JP]
        }(PP, JP);
        return NJ(RP) ? RP : void 0
      }
      var KJ = function(PP) {
        return uP.call(PP)
      };

      function BJ(PP, JP) {
        return !!(JP = null == JP ? AP : JP) && ("number" == typeof PP || WP.test(PP)) && PP > -1 && PP % 1 == 0 && PP < JP
      }

      function QJ(PP, JP) {
        if (PR(PP)) return !1;
        var RP = typeof PP;
        return !("number" != RP && "symbol" != RP && "boolean" != RP && null != PP && !SR(PP)) || TP.test(PP) || !DP.test(PP) || null != JP && PP in Object(JP)
      }

      function CJ(PP) {
        return PP === PP && !fR(PP)
      }

      function MJ(PP, JP) {
        return function(RP) {
          return null != RP && RP[PP] === JP && (void 0 !== JP || PP in Object(RP))
        }
      }(lJ && KJ(new lJ(new ArrayBuffer(1))) != nP || wJ && KJ(new wJ) != gP || IJ && KJ(IJ.resolve()) != yP || gJ && KJ(new gJ) != pP || jJ && KJ(new jJ) != HP) && (KJ = function(PP) {
        var JP = uP.call(PP),
          RP = JP == vP ? PP.constructor : void 0,
          AP = RP ? bJ(RP) : void 0;
        if (AP) switch (AP) {
          case yJ:
            return nP;
          case zJ:
            return gP;
          case pJ:
            return yP;
          case xJ:
            return pP;
          case LJ:
            return HP
        }
        return JP
      });
      var UJ = VJ((function(PP) {
        var JP;
        PP = null == (JP = PP) ? "" : function(PP) {
          if ("string" == typeof PP) return PP;
          if (SR(PP)) return nJ ? nJ.call(PP) : "";
          var JP = PP + "";
          return "0" == JP && 1 / PP == -1 / 0 ? "-0" : JP
        }(JP);
        var RP = [];
        return hP.test(PP) && RP.push(""), PP.replace(aP, (function(PP, JP, AP, fP) {
          RP.push(AP ? fP.replace(YP, "$1") : JP || PP)
        })), RP
      }));

      function tJ(PP) {
        if ("string" == typeof PP || SR(PP)) return PP;
        var JP = PP + "";
        return "0" == JP && 1 / PP == -1 / 0 ? "-0" : JP
      }

      function bJ(PP) {
        if (null != PP) {
          try {
            return VP.call(PP)
          } catch (JP) {}
          try {
            return PP + ""
          } catch (JP) {}
        }
        return ""
      }

      function VJ(PP, JP) {
        if ("function" != typeof PP || JP && "function" != typeof JP) throw new TypeError("Expected a function");
        var RP = function() {
          var AP = arguments,
            fP = JP ? JP.apply(this, AP) : AP[0],
            sP = RP.cache;
          if (sP.has(fP)) return sP.get(fP);
          var SP = PP.apply(this, AP);
          return RP.cache = sP.set(fP, SP), SP
        };
        return RP.cache = new(VJ.Cache || hJ), RP
      }

      function EJ(PP, JP) {
        return PP === JP || PP !== PP && JP !== JP
      }

      function uJ(PP) {
        return function(PP) {
          return sR(PP) && JR(PP)
        }(PP) && EP.call(PP, "callee") && (!sJ.call(PP, "callee") || uP.call(PP) == sP)
      }
      VJ.Cache = hJ;
      var PR = Array.isArray;

      function JR(PP) {
        return null != PP && AR(PP.length) && !RR(PP)
      }

      function RR(PP) {
        var JP = fR(PP) ? uP.call(PP) : "";
        return JP == IP || "[object GeneratorFunction]" == JP
      }

      function AR(PP) {
        return "number" == typeof PP && PP > -1 && PP % 1 == 0 && PP <= AP
      }

      function fR(PP) {
        var JP = typeof PP;
        return !!PP && ("object" == JP || "function" == JP)
      }

      function sR(PP) {
        return !!PP && "object" == typeof PP
      }

      function SR(PP) {
        return "symbol" == typeof PP || sR(PP) && uP.call(PP) == LP
      }
      var GR, lR = kP ? (GR = kP, function(PP) {
        return GR(PP)
      }) : function(PP) {
        return sR(PP) && AR(PP.length) && !!mP[uP.call(PP)]
      };

      function wR(PP) {
        return JR(PP) ? iJ(PP) : FJ(PP)
      }

      function IR(PP) {
        return PP
      }
      PP.exports = function(PP, JP, RP) {
        var AP, fP = PR(PP) || lR(PP);
        if (JP = cJ(JP), null == RP)
          if (fP || fR(PP)) {
            var sP = PP.constructor;
            RP = fP ? PR(PP) ? new sP : [] : RR(sP) && fR(AP = AJ(PP)) ? fJ(AP) : {}
          } else RP = {};
        return (fP ? qP : OJ)(PP, (function(PP, AP, fP) {
          return JP(RP, PP, AP, fP)
        })), RP
      }
    }(ZS, ZS.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: nS
    } = AP
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);