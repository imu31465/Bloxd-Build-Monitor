export const id = 172;
export const ids = [172];
export const modules = {
  9191: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => IV,
      f: () => nt,
      g: () => Xu,
      h: () => qe
    });
    var tN = {};
    eN.r(tN), eN.d(tN, {
      c: () => kt,
      h: () => lt,
      g: () => Qt,
      j: () => ct,
      k: () => st,
      o: () => LO,
      u: () => Mt,
      s: () => Dt,
      y: () => TO,
      z: () => KO,
      A: () => jO,
      D: () => ot,
      H: () => yt,
      L: () => FO,
      M: () => dO,
      O: () => BO,
      T: () => Ct,
      P: () => It,
      X: () => rO,
      _: () => fO
    });
    var ON = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function VN(NN) {
      return NN && NN.__esModule && Object.prototype.hasOwnProperty.call(NN, "default") ? NN.default : NN
    }
    var uN, KN = {
      exports: {}
    };
    var HN, FN, fN = (uN || (uN = 1, function(NN) {
        var nN = Object.prototype.hasOwnProperty,
          eN = "~";

        function tN() {}

        function ON(NN, nN, eN) {
          this.Xr = NN, this.context = nN, this.once = eN || !1
        }

        function VN(NN, nN, tN, VN, uN) {
          if ("function" !== typeof tN) throw new TypeError("The listener must be a function");
          var KN = new ON(tN, VN || NN, uN),
            HN = eN ? eN + nN : nN;
          return NN._events[HN] ? NN._events[HN].Xr ? NN._events[HN] = [NN._events[HN], KN] : NN._events[HN].push(KN) : (NN._events[HN] = KN, NN._eventsCount++), NN
        }

        function uN(NN, nN) {
          0 === --NN._eventsCount ? NN._events = new tN : delete NN._events[nN]
        }

        function KN() {
          this._events = new tN, this._eventsCount = 0
        }
        Object.create && (tN.prototype = Object.create(null), (new tN).__proto__ || (eN = !1)), KN.prototype.eventNames = function() {
          var NN, tN, ON = [];
          if (0 === this._eventsCount) return ON;
          for (tN in NN = this._events) nN.call(NN, tN) && ON.push(eN ? tN.slice(1) : tN);
          return Object.getOwnPropertySymbols ? ON.concat(Object.getOwnPropertySymbols(NN)) : ON
        }, KN.prototype.listeners = function(NN) {
          var nN = eN ? eN + NN : NN,
            tN = this._events[nN];
          if (!tN) return [];
          if (tN.Xr) return [tN.Xr];
          for (var ON = 0, VN = tN.length, uN = new Array(VN); ON < VN; ON++) uN[ON] = tN[ON].Xr;
          return uN
        }, KN.prototype.listenerCount = function(NN) {
          var nN = eN ? eN + NN : NN,
            tN = this._events[nN];
          return tN ? tN.Xr ? 1 : tN.length : 0
        }, KN.prototype.emit = function(NN, nN, tN, ON, VN, uN) {
          var KN = eN ? eN + NN : NN;
          if (!this._events[KN]) return !1;
          var HN, FN, fN = this._events[KN],
            rN = arguments.length;
          if (fN.Xr) {
            switch (fN.once && this.removeListener(NN, fN.Xr, void 0, !0), rN) {
              case 1:
                return fN.Xr.call(fN.context), !0;
              case 2:
                return fN.Xr.call(fN.context, nN), !0;
              case 3:
                return fN.Xr.call(fN.context, nN, tN), !0;
              case 4:
                return fN.Xr.call(fN.context, nN, tN, ON), !0;
              case 5:
                return fN.Xr.call(fN.context, nN, tN, ON, VN), !0;
              case 6:
                return fN.Xr.call(fN.context, nN, tN, ON, VN, uN), !0
            }
            for (FN = 1, HN = new Array(rN - 1); FN < rN; FN++) HN[FN - 1] = arguments[FN];
            fN.Xr.apply(fN.context, HN)
          } else {
            var dN, LN = fN.length;
            for (FN = 0; FN < LN; FN++) switch (fN[FN].once && this.removeListener(NN, fN[FN].Xr, void 0, !0), rN) {
              case 1:
                fN[FN].Xr.call(fN[FN].context);
                break;
              case 2:
                fN[FN].Xr.call(fN[FN].context, nN);
                break;
              case 3:
                fN[FN].Xr.call(fN[FN].context, nN, tN);
                break;
              case 4:
                fN[FN].Xr.call(fN[FN].context, nN, tN, ON);
                break;
              default:
                if (!HN)
                  for (dN = 1, HN = new Array(rN - 1); dN < rN; dN++) HN[dN - 1] = arguments[dN];
                fN[FN].Xr.apply(fN[FN].context, HN)
            }
          }
          return !0
        }, KN.prototype.on = function(NN, nN, eN) {
          return VN(this, NN, nN, eN, !1)
        }, KN.prototype.once = function(NN, nN, eN) {
          return VN(this, NN, nN, eN, !0)
        }, KN.prototype.removeListener = function(NN, nN, tN, ON) {
          var VN = eN ? eN + NN : NN;
          if (!this._events[VN]) return this;
          if (!nN) return uN(this, VN), this;
          var KN = this._events[VN];
          if (KN.Xr) KN.Xr !== nN || ON && !KN.once || tN && KN.context !== tN || uN(this, VN);
          else {
            for (var HN = 0, FN = [], fN = KN.length; HN < fN; HN++)(KN[HN].Xr !== nN || ON && !KN[HN].once || tN && KN[HN].context !== tN) && FN.push(KN[HN]);
            FN.length ? this._events[VN] = 1 === FN.length ? FN[0] : FN : uN(this, VN)
          }
          return this
        }, KN.prototype.mT = function(NN) {
          var nN;
          return NN ? (nN = eN ? eN + NN : NN, this._events[nN] && uN(this, nN)) : (this._events = new tN, this._eventsCount = 0), this
        }, KN.prototype.off = KN.prototype.removeListener, KN.prototype.addListener = KN.prototype.on, KN.prefixed = eN, KN.EventEmitter = KN, NN.exports = KN
      }(KN)), KN.exports),
      rN = VN(fN);
    ! function(NN) {
      NN.assertEqual = NN => NN, NN.assertIs = function(NN) {}, NN.assertNever = function(NN) {
        throw new Error
      }, NN.arrayToEnum = NN => {
        const nN = {};
        for (const eN of NN) nN[eN] = eN;
        return nN
      }, NN.getValidEnumValues = nN => {
        const eN = NN.objectKeys(nN).filter((NN => "number" !== typeof nN[nN[NN]])),
          tN = {};
        for (const NN of eN) tN[NN] = nN[NN];
        return NN.objectValues(tN)
      }, NN.objectValues = nN => NN.objectKeys(nN).map((function(NN) {
        return nN[NN]
      })), NN.objectKeys = "function" === typeof Object.keys ? NN => Object.keys(NN) : NN => {
        const nN = [];
        for (const eN in NN) Object.prototype.hasOwnProperty.call(NN, eN) && nN.push(eN);
        return nN
      }, NN.find = (NN, nN) => {
        for (const eN of NN)
          if (nN(eN)) return eN
      }, NN.isInteger = "function" === typeof Number.isInteger ? NN => Number.isInteger(NN) : NN => "number" === typeof NN && isFinite(NN) && Math.floor(NN) === NN, NN.joinValues = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return NN.map((NN => "string" === typeof NN ? `'${NN}'` : NN)).join(nN)
      }, NN.jsonStringifyReplacer = (NN, nN) => "bigint" === typeof nN ? nN.toString() : nN
    }(HN || (HN = {})),
    function(NN) {
      NN.mergeShapes = (NN, nN) => ({
        ...NN,
        ...nN
      })
    }(FN || (FN = {}));
    const dN = HN.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      LN = NN => {
        switch (typeof NN) {
          case "undefined":
            return dN.undefined;
          case "string":
            return dN.string;
          case "number":
            return isNaN(NN) ? dN.nan : dN.number;
          case "boolean":
            return dN.boolean;
          case "function":
            return dN.function;
          case "bigint":
            return dN.bigint;
          case "symbol":
            return dN.symbol;
          case "object":
            return Array.isArray(NN) ? dN.array : null === NN ? dN.null : NN.then && "function" === typeof NN.then && NN.catch && "function" === typeof NN.catch ? dN.promise : "undefined" !== typeof Map && NN instanceof Map ? dN.map : "undefined" !== typeof Set && NN instanceof Set ? dN.set : "undefined" !== typeof Date && NN instanceof Date ? dN.date : dN.object;
          default:
            return dN.unknown
        }
      },
      BN = HN.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class jN extends Error {
      constructor(NN) {
        var nN;
        super(), nN = this, this.issues = [], this.addIssue = NN => {
          this.issues = [...this.issues, NN]
        }, this.addIssues = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          nN.issues = [...nN.issues, ...NN]
        };
        const eN = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, eN) : this.__proto__ = eN, this.name = "ZodError", this.issues = NN
      }
      get errors() {
        return this.issues
      }
      format(NN) {
        const nN = NN || function(NN) {
            return NN.message
          },
          eN = {
            _errors: []
          },
          tN = NN => {
            for (const ON of NN.issues)
              if ("invalid_union" === ON.code) ON.unionErrors.map(tN);
              else if ("invalid_return_type" === ON.code) tN(ON.returnTypeError);
            else if ("invalid_arguments" === ON.code) tN(ON.argumentsError);
            else if (0 === ON.path.length) eN._errors.push(nN(ON));
            else {
              let NN = eN,
                tN = 0;
              for (; tN < ON.path.length;) {
                const eN = ON.path[tN];
                tN === ON.path.length - 1 ? (NN[eN] = NN[eN] || {
                  _errors: []
                }, NN[eN]._errors.push(nN(ON))) : NN[eN] = NN[eN] || {
                  _errors: []
                }, NN = NN[eN], tN++
              }
            }
          };
        return tN(this), eN
      }
      static assert(NN) {
        if (!(NN instanceof jN)) throw new Error(`Not a ZodError: ${NN}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, HN.jsonStringifyReplacer, 2)
      }
      get yr() {
        return 0 === this.issues.length
      }
      flatten() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NN => NN.message;
        const nN = {},
          eN = [];
        for (const tN of this.issues) tN.path.length > 0 ? (nN[tN.path[0]] = nN[tN.path[0]] || [], nN[tN.path[0]].push(NN(tN))) : eN.push(NN(tN));
        return {
          formErrors: eN,
          fieldErrors: nN
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    jN.create = NN => new jN(NN);
    const TN = (NN, nN) => {
      let eN;
      switch (NN.code) {
        case BN.invalid_type:
          eN = NN.received === dN.undefined ? "Required" : `Expected ${NN.expected}, received ${NN.received}`;
          break;
        case BN.invalid_literal:
          eN = `Invalid literal value, expected ${JSON.stringify(NN.expected,HN.jsonStringifyReplacer)}`;
          break;
        case BN.unrecognized_keys:
          eN = `Unrecognized key(s) in object: ${HN.joinValues(NN.keys,", ")}`;
          break;
        case BN.invalid_union:
          eN = "Invalid input";
          break;
        case BN.invalid_union_discriminator:
          eN = `Invalid discriminator value. Expected ${HN.joinValues(NN.options)}`;
          break;
        case BN.invalid_enum_value:
          eN = `Invalid enum value. Expected ${HN.joinValues(NN.options)}, received '${NN.received}'`;
          break;
        case BN.invalid_arguments:
          eN = "Invalid function arguments";
          break;
        case BN.invalid_return_type:
          eN = "Invalid function return type";
          break;
        case BN.invalid_date:
          eN = "Invalid date";
          break;
        case BN.invalid_string:
          "object" === typeof NN.validation ? "includes" in NN.validation ? (eN = `Invalid input: must include "${NN.validation.includes}"`, "number" === typeof NN.validation.position && (eN = `${eN} at one or more positions greater than or equal to ${NN.validation.position}`)) : "startsWith" in NN.validation ? eN = `Invalid input: must start with "${NN.validation.startsWith}"` : "endsWith" in NN.validation ? eN = `Invalid input: must end with "${NN.validation.endsWith}"` : HN.assertNever(NN.validation) : eN = "regex" !== NN.validation ? `Invalid ${NN.validation}` : "Invalid";
          break;
        case BN.too_small:
          eN = "array" === NN.type ? `Array must contain ${NN.exact?"exactly":NN.inclusive?"at least":"more than"} ${NN.minimum} element(s)` : "string" === NN.type ? `String must contain ${NN.exact?"exactly":NN.inclusive?"at least":"over"} ${NN.minimum} character(s)` : "number" === NN.type ? `Number must be ${NN.exact?"exactly equal to ":NN.inclusive?"greater than or equal to ":"greater than "}${NN.minimum}` : "date" === NN.type ? `Date must be ${NN.exact?"exactly equal to ":NN.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(NN.minimum))}` : "Invalid input";
          break;
        case BN.too_big:
          eN = "array" === NN.type ? `Array must contain ${NN.exact?"exactly":NN.inclusive?"at most":"less than"} ${NN.maximum} element(s)` : "string" === NN.type ? `String must contain ${NN.exact?"exactly":NN.inclusive?"at most":"under"} ${NN.maximum} character(s)` : "number" === NN.type ? `Number must be ${NN.exact?"exactly":NN.inclusive?"less than or equal to":"less than"} ${NN.maximum}` : "bigint" === NN.type ? `BigInt must be ${NN.exact?"exactly":NN.inclusive?"less than or equal to":"less than"} ${NN.maximum}` : "date" === NN.type ? `Date must be ${NN.exact?"exactly":NN.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(NN.maximum))}` : "Invalid input";
          break;
        case BN.custom:
          eN = "Invalid input";
          break;
        case BN.invalid_intersection_types:
          eN = "Intersection results could not be merged";
          break;
        case BN.not_multiple_of:
          eN = `Number must be a multiple of ${NN.multipleOf}`;
          break;
        case BN.not_finite:
          eN = "Number must be finite";
          break;
        default:
          eN = nN.defaultError, HN.assertNever(NN)
      }
      return {
        message: eN
      }
    };
    let hN = TN;

    function RN() {
      return hN
    }
    const XN = NN => {
      const {
        data: nN,
        path: eN,
        errorMaps: tN,
        issueData: ON
      } = NN, VN = [...eN, ...ON.path || []], uN = {
        ...ON,
        path: VN
      };
      if (void 0 !== ON.message) return {
        ...ON,
        path: VN,
        message: ON.message
      };
      let KN = "";
      const HN = tN.filter((NN => !!NN)).slice().reverse();
      for (const FN of HN) KN = FN(uN, {
        data: nN,
        defaultError: KN
      }).message;
      return {
        ...ON,
        path: VN,
        message: KN
      }
    };

    function YN(NN, nN) {
      const eN = RN(),
        tN = XN({
          issueData: nN,
          data: NN.data,
          path: NN.path,
          errorMaps: [NN.common.contextualErrorMap, NN.schemaErrorMap, eN, eN === TN ? void 0 : TN].filter((NN => !!NN))
        });
      NN.common.issues.push(tN)
    }
    class gN {
      constructor() {
        this.value = "valid"
      }
      Oj() {
        "valid" === this.value && (this.value = "Oj")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(NN, nN) {
        const eN = [];
        for (const tN of nN) {
          if ("aborted" === tN.status) return JN;
          "Oj" === tN.status && NN.Oj(), eN.push(tN.value)
        }
        return {
          status: NN.value,
          value: eN
        }
      }
      static async mergeObjectAsync(NN, nN) {
        const eN = [];
        for (const tN of nN) {
          const NN = await tN.key,
            nN = await tN.value;
          eN.push({
            key: NN,
            value: nN
          })
        }
        return gN.mergeObjectSync(NN, eN)
      }
      static mergeObjectSync(NN, nN) {
        const eN = {};
        for (const tN of nN) {
          const {
            key: nN,
            value: ON
          } = tN;
          if ("aborted" === nN.status) return JN;
          if ("aborted" === ON.status) return JN;
          "Oj" === nN.status && NN.Oj(), "Oj" === ON.status && NN.Oj(), "__proto__" === nN.value || "undefined" === typeof ON.value && !tN.alwaysSet || (eN[nN.value] = ON.value)
        }
        return {
          status: NN.value,
          value: eN
        }
      }
    }
    const JN = Object.freeze({
        status: "aborted"
      }),
      iN = NN => ({
        status: "Oj",
        value: NN
      }),
      wN = NN => ({
        status: "valid",
        value: NN
      }),
      ZN = NN => "aborted" === NN.status,
      bN = NN => "Oj" === NN.status,
      GN = NN => "valid" === NN.status,
      sN = NN => "undefined" !== typeof Promise && NN instanceof Promise;

    function cN(NN, nN, eN, tN) {
      if ("function" === typeof nN ? NN !== nN || !tN : !nN.has(NN)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return nN.get(NN)
    }

    function oN(NN, nN, eN, tN, ON) {
      if ("function" === typeof nN ? NN !== nN || !ON : !nN.has(NN)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return nN.set(NN, eN), eN
    }
    var yN, CN, MN;
    "function" === typeof SuppressedError && SuppressedError,
      function(NN) {
        NN.errToObj = NN => "string" === typeof NN ? {
          message: NN
        } : NN || {}, NN.toString = NN => "string" === typeof NN ? NN : null === NN || void 0 === NN ? void 0 : NN.message
      }(yN || (yN = {}));
    class DN {
      constructor(NN, nN, eN, tN) {
        this._cachedPath = [], this.parent = NN, this.data = nN, this._path = eN, this._key = tN
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const pN = (NN, nN) => {
      if (GN(nN)) return {
        success: !0,
        data: nN.value
      };
      if (!NN.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const nN = new jN(NN.common.issues);
          return this._error = nN, this._error
        }
      }
    };

    function vN(NN) {
      if (!NN) return {};
      const {
        errorMap: nN,
        invalid_type_error: eN,
        required_error: tN,
        description: ON
      } = NN;
      if (nN && (eN || tN)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (nN) return {
        errorMap: nN,
        description: ON
      };
      return {
        errorMap: (nN, ON) => {
          var VN, uN;
          const {
            message: KN
          } = NN;
          return "invalid_enum_value" === nN.code ? {
            message: null !== KN && void 0 !== KN ? KN : ON.defaultError
          } : "undefined" === typeof ON.data ? {
            message: null !== (VN = null !== KN && void 0 !== KN ? KN : tN) && void 0 !== VN ? VN : ON.defaultError
          } : "invalid_type" !== nN.code ? {
            message: ON.defaultError
          } : {
            message: null !== (uN = null !== KN && void 0 !== KN ? KN : eN) && void 0 !== uN ? uN : ON.defaultError
          }
        },
        description: ON
      }
    }
    class IN {
      constructor(NN) {
        this.spa = this.safeParseAsync, this._def = NN, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(NN) {
        return LN(NN.data)
      }
      _getOrReturnCtx(NN, nN) {
        return nN || {
          common: NN.parent.common,
          data: NN.data,
          parsedType: LN(NN.data),
          schemaErrorMap: this._def.errorMap,
          path: NN.path,
          parent: NN.parent
        }
      }
      _processInputParams(NN) {
        return {
          status: new gN,
          ctx: {
            common: NN.parent.common,
            data: NN.data,
            parsedType: LN(NN.data),
            schemaErrorMap: this._def.errorMap,
            path: NN.path,
            parent: NN.parent
          }
        }
      }
      _parseSync(NN) {
        const nN = this._parse(NN);
        if (sN(nN)) throw new Error("Synchronous parse encountered promise.");
        return nN
      }
      _parseAsync(NN) {
        const nN = this._parse(NN);
        return Promise.resolve(nN)
      }
      parse(NN, nN) {
        const eN = this.safeParse(NN, nN);
        if (eN.success) return eN.data;
        throw eN.error
      }
      safeParse(NN, nN) {
        var eN;
        const tN = {
            common: {
              issues: [],
              async: null !== (eN = null === nN || void 0 === nN ? void 0 : nN.async) && void 0 !== eN && eN,
              contextualErrorMap: null === nN || void 0 === nN ? void 0 : nN.errorMap
            },
            path: (null === nN || void 0 === nN ? void 0 : nN.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: NN,
            parsedType: LN(NN)
          },
          ON = this._parseSync({
            data: NN,
            path: tN.path,
            parent: tN
          });
        return pN(tN, ON)
      }
      async parseAsync(NN, nN) {
        const eN = await this.safeParseAsync(NN, nN);
        if (eN.success) return eN.data;
        throw eN.error
      }
      async safeParseAsync(NN, nN) {
        const eN = {
            common: {
              issues: [],
              contextualErrorMap: null === nN || void 0 === nN ? void 0 : nN.errorMap,
              async: !0
            },
            path: (null === nN || void 0 === nN ? void 0 : nN.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: NN,
            parsedType: LN(NN)
          },
          tN = this._parse({
            data: NN,
            path: eN.path,
            parent: eN
          }),
          ON = await (sN(tN) ? tN : Promise.resolve(tN));
        return pN(eN, ON)
      }
      refine(NN, nN) {
        const eN = NN => "string" === typeof nN || "undefined" === typeof nN ? {
          message: nN
        } : "function" === typeof nN ? nN(NN) : nN;
        return this._refinement(((nN, tN) => {
          const ON = NN(nN),
            VN = () => tN.addIssue({
              code: BN.custom,
              ...eN(nN)
            });
          return "undefined" !== typeof Promise && ON instanceof Promise ? ON.then((NN => !!NN || (VN(), !1))) : !!ON || (VN(), !1)
        }))
      }
      refinement(NN, nN) {
        return this._refinement(((eN, tN) => !!NN(eN) || (tN.addIssue("function" === typeof nN ? nN(eN, tN) : nN), !1)))
      }
      _refinement(NN) {
        return new vn({
          schema: this,
          typeName: zn.ZodEffects,
          effect: {
            type: "refinement",
            refinement: NN
          }
        })
      }
      superRefine(NN) {
        return this._refinement(NN)
      }
      optional() {
        return In.create(this, this._def)
      }
      nullable() {
        return Sn.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return jn.create(this, this._def)
      }
      promise() {
        return pn.create(this, this._def)
      }
      or(NN) {
        return Rn.create([this, NN], this._def)
      }
      and(NN) {
        return Jn.create(this, NN, this._def)
      }
      transform(NN) {
        return new vn({
          ...vN(this._def),
          schema: this,
          typeName: zn.ZodEffects,
          effect: {
            type: "transform",
            transform: NN
          }
        })
      }
      default (NN) {
        const nN = "function" === typeof NN ? NN : () => NN;
        return new kn({
          ...vN(this._def),
          innerType: this,
          defaultValue: nN,
          typeName: zn.ZodDefault
        })
      }
      brand() {
        return new an({
          typeName: zn.ZodBranded,
          type: this,
          ...vN(this._def)
        })
      } catch (NN) {
        const nN = "function" === typeof NN ? NN : () => NN;
        return new Un({
          ...vN(this._def),
          innerType: this,
          catchValue: nN,
          typeName: zn.ZodCatch
        })
      }
      describe(NN) {
        return new(0, this.constructor)({
          ...this._def,
          description: NN
        })
      }
      pipe(NN) {
        return Pn.create(this, NN)
      }
      readonly() {
        return En.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const SN = /^c[^\s-]{8,}$/i,
      kN = /^[0-9a-z]+$/,
      UN = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      QN = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      lN = /^[a-z0-9_-]{21}$/i,
      xN = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      aN = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let PN;
    const EN = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      mN = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      WN = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      zN = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      qN = new RegExp(`^${zN}$`);

    function AN(NN) {
      let nN = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return NN.precision ? nN = `${nN}\\.\\d{${NN.precision}}` : null == NN.precision && (nN = `${nN}(\\.\\d+)?`), nN
    }

    function Nn(NN) {
      let nN = `${zN}T${AN(NN)}`;
      const eN = [];
      return eN.push(NN.local ? "Z?" : "Z"), NN.offset && eN.push("([+-]\\d{2}:?\\d{2})"), nN = `${nN}(${eN.join("|")})`, new RegExp(`^${nN}$`)
    }

    function nn(NN, nN) {
      return !("v4" !== nN && nN || !EN.test(NN)) || !("v6" !== nN && nN || !mN.test(NN))
    }
    class en extends IN {
      _parse(NN) {
        this._def.coerce && (NN.data = String(NN.data));
        if (this._getType(NN) !== dN.string) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.string,
            received: nN.parsedType
          }), JN
        }
        const nN = new gN;
        let eN;
        for (const ON of this._def.checks)
          if ("min" === ON.kind) NN.data.length < ON.value && (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
            code: BN.too_small,
            minimum: ON.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: ON.message
          }), nN.Oj());
          else if ("max" === ON.kind) NN.data.length > ON.value && (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          code: BN.too_big,
          maximum: ON.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: ON.message
        }), nN.Oj());
        else if ("length" === ON.kind) {
          const tN = NN.data.length > ON.value,
            VN = NN.data.length < ON.value;
          (tN || VN) && (eN = this._getOrReturnCtx(NN, eN), tN ? YN(eN, {
            code: BN.too_big,
            maximum: ON.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: ON.message
          }) : VN && YN(eN, {
            code: BN.too_small,
            minimum: ON.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: ON.message
          }), nN.Oj())
        } else if ("email" === ON.kind) aN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "email",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("emoji" === ON.kind) PN || (PN = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), PN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "emoji",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("uuid" === ON.kind) QN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "uuid",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("nanoid" === ON.kind) lN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "nanoid",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("cuid" === ON.kind) SN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "cuid",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("cuid2" === ON.kind) kN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "cuid2",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("ulid" === ON.kind) UN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "ulid",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj());
        else if ("url" === ON.kind) try {
          new URL(NN.data)
        } catch (tN) {
          eN = this._getOrReturnCtx(NN, eN), YN(eN, {
            validation: "url",
            code: BN.invalid_string,
            message: ON.message
          }), nN.Oj()
        } else if ("regex" === ON.kind) {
          ON.regex.lastIndex = 0;
          ON.regex.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
            validation: "regex",
            code: BN.invalid_string,
            message: ON.message
          }), nN.Oj())
        } else if ("trim" === ON.kind) NN.data = NN.data.trim();
        else if ("includes" === ON.kind) NN.data.includes(ON.value, ON.position) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          code: BN.invalid_string,
          validation: {
            includes: ON.value,
            position: ON.position
          },
          message: ON.message
        }), nN.Oj());
        else if ("toLowerCase" === ON.kind) NN.data = NN.data.toLowerCase();
        else if ("toUpperCase" === ON.kind) NN.data = NN.data.toUpperCase();
        else if ("startsWith" === ON.kind) NN.data.startsWith(ON.value) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          code: BN.invalid_string,
          validation: {
            startsWith: ON.value
          },
          message: ON.message
        }), nN.Oj());
        else if ("endsWith" === ON.kind) NN.data.endsWith(ON.value) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          code: BN.invalid_string,
          validation: {
            endsWith: ON.value
          },
          message: ON.message
        }), nN.Oj());
        else if ("datetime" === ON.kind) {
          Nn(ON).test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
            code: BN.invalid_string,
            validation: "datetime",
            message: ON.message
          }), nN.Oj())
        } else if ("date" === ON.kind) {
          qN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
            code: BN.invalid_string,
            validation: "date",
            message: ON.message
          }), nN.Oj())
        } else if ("time" === ON.kind) {
          new RegExp(`^${AN(ON)}$`).test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
            code: BN.invalid_string,
            validation: "time",
            message: ON.message
          }), nN.Oj())
        } else "duration" === ON.kind ? xN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "duration",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj()) : "ip" === ON.kind ? nn(NN.data, ON.version) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "ip",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj()) : "base64" === ON.kind ? WN.test(NN.data) || (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          validation: "base64",
          code: BN.invalid_string,
          message: ON.message
        }), nN.Oj()) : HN.assertNever(ON);
        return {
          status: nN.value,
          value: NN.data
        }
      }
      _regex(NN, nN, eN) {
        return this.refinement((nN => NN.test(nN)), {
          validation: nN,
          code: BN.invalid_string,
          ...yN.errToObj(eN)
        })
      }
      _addCheck(NN) {
        return new en({
          ...this._def,
          checks: [...this._def.checks, NN]
        })
      }
      email(NN) {
        return this._addCheck({
          kind: "email",
          ...yN.errToObj(NN)
        })
      }
      url(NN) {
        return this._addCheck({
          kind: "url",
          ...yN.errToObj(NN)
        })
      }
      emoji(NN) {
        return this._addCheck({
          kind: "emoji",
          ...yN.errToObj(NN)
        })
      }
      uuid(NN) {
        return this._addCheck({
          kind: "uuid",
          ...yN.errToObj(NN)
        })
      }
      nanoid(NN) {
        return this._addCheck({
          kind: "nanoid",
          ...yN.errToObj(NN)
        })
      }
      cuid(NN) {
        return this._addCheck({
          kind: "cuid",
          ...yN.errToObj(NN)
        })
      }
      cuid2(NN) {
        return this._addCheck({
          kind: "cuid2",
          ...yN.errToObj(NN)
        })
      }
      ulid(NN) {
        return this._addCheck({
          kind: "ulid",
          ...yN.errToObj(NN)
        })
      }
      base64(NN) {
        return this._addCheck({
          kind: "base64",
          ...yN.errToObj(NN)
        })
      }
      ip(NN) {
        return this._addCheck({
          kind: "ip",
          ...yN.errToObj(NN)
        })
      }
      datetime(NN) {
        var nN, eN;
        return "string" === typeof NN ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: NN
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === NN || void 0 === NN ? void 0 : NN.precision) ? null : null === NN || void 0 === NN ? void 0 : NN.precision,
          offset: null !== (nN = null === NN || void 0 === NN ? void 0 : NN.offset) && void 0 !== nN && nN,
          local: null !== (eN = null === NN || void 0 === NN ? void 0 : NN.local) && void 0 !== eN && eN,
          ...yN.errToObj(null === NN || void 0 === NN ? void 0 : NN.message)
        })
      }
      date(NN) {
        return this._addCheck({
          kind: "date",
          message: NN
        })
      }
      time(NN) {
        return "string" === typeof NN ? this._addCheck({
          kind: "time",
          precision: null,
          message: NN
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === NN || void 0 === NN ? void 0 : NN.precision) ? null : null === NN || void 0 === NN ? void 0 : NN.precision,
          ...yN.errToObj(null === NN || void 0 === NN ? void 0 : NN.message)
        })
      }
      duration(NN) {
        return this._addCheck({
          kind: "duration",
          ...yN.errToObj(NN)
        })
      }
      regex(NN, nN) {
        return this._addCheck({
          kind: "regex",
          regex: NN,
          ...yN.errToObj(nN)
        })
      }
      includes(NN, nN) {
        return this._addCheck({
          kind: "includes",
          value: NN,
          position: null === nN || void 0 === nN ? void 0 : nN.position,
          ...yN.errToObj(null === nN || void 0 === nN ? void 0 : nN.message)
        })
      }
      startsWith(NN, nN) {
        return this._addCheck({
          kind: "startsWith",
          value: NN,
          ...yN.errToObj(nN)
        })
      }
      endsWith(NN, nN) {
        return this._addCheck({
          kind: "endsWith",
          value: NN,
          ...yN.errToObj(nN)
        })
      }
      min(NN, nN) {
        return this._addCheck({
          kind: "min",
          value: NN,
          ...yN.errToObj(nN)
        })
      }
      max(NN, nN) {
        return this._addCheck({
          kind: "max",
          value: NN,
          ...yN.errToObj(nN)
        })
      }
      length(NN, nN) {
        return this._addCheck({
          kind: "length",
          value: NN,
          ...yN.errToObj(nN)
        })
      }
      nonempty(NN) {
        return this.min(1, yN.errToObj(NN))
      }
      trim() {
        return new en({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new en({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new en({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((NN => "datetime" === NN.kind))
      }
      get isDate() {
        return !!this._def.checks.find((NN => "date" === NN.kind))
      }
      get isTime() {
        return !!this._def.checks.find((NN => "time" === NN.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((NN => "duration" === NN.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((NN => "email" === NN.kind))
      }
      get isURL() {
        return !!this._def.checks.find((NN => "url" === NN.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((NN => "emoji" === NN.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((NN => "uuid" === NN.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((NN => "nanoid" === NN.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((NN => "cuid" === NN.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((NN => "cuid2" === NN.kind))
      }
      get isULID() {
        return !!this._def.checks.find((NN => "ulid" === NN.kind))
      }
      get isIP() {
        return !!this._def.checks.find((NN => "ip" === NN.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((NN => "base64" === NN.kind))
      }
      get minLength() {
        let NN = null;
        for (const nN of this._def.checks) "min" === nN.kind && (null === NN || nN.value > NN) && (NN = nN.value);
        return NN
      }
      get maxLength() {
        let NN = null;
        for (const nN of this._def.checks) "max" === nN.kind && (null === NN || nN.value < NN) && (NN = nN.value);
        return NN
      }
    }

    function tn(NN, nN) {
      const eN = (NN.toString().split(".")[1] || "").length,
        tN = (nN.toString().split(".")[1] || "").length,
        ON = eN > tN ? eN : tN;
      return parseInt(NN.toFixed(ON).replace(".", "")) % parseInt(nN.toFixed(ON).replace(".", "")) / Math.pow(10, ON)
    }
    en.create = NN => {
      var nN;
      return new en({
        checks: [],
        typeName: zn.ZodString,
        coerce: null !== (nN = null === NN || void 0 === NN ? void 0 : NN.coerce) && void 0 !== nN && nN,
        ...vN(NN)
      })
    };
    class On extends IN {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(NN) {
        this._def.coerce && (NN.data = Number(NN.data));
        if (this._getType(NN) !== dN.number) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.number,
            received: nN.parsedType
          }), JN
        }
        let nN;
        const eN = new gN;
        for (const tN of this._def.checks)
          if ("int" === tN.kind) HN.isInteger(NN.data) || (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
            code: BN.invalid_type,
            expected: "integer",
            received: "float",
            message: tN.message
          }), eN.Oj());
          else if ("min" === tN.kind) {
          (tN.inclusive ? NN.data < tN.value : NN.data <= tN.value) && (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
            code: BN.too_small,
            minimum: tN.value,
            type: "number",
            inclusive: tN.inclusive,
            exact: !1,
            message: tN.message
          }), eN.Oj())
        } else if ("max" === tN.kind) {
          (tN.inclusive ? NN.data > tN.value : NN.data >= tN.value) && (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
            code: BN.too_big,
            maximum: tN.value,
            type: "number",
            inclusive: tN.inclusive,
            exact: !1,
            message: tN.message
          }), eN.Oj())
        } else "multipleOf" === tN.kind ? 0 !== tn(NN.data, tN.value) && (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
          code: BN.not_multiple_of,
          multipleOf: tN.value,
          message: tN.message
        }), eN.Oj()) : "finite" === tN.kind ? Number.isFinite(NN.data) || (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
          code: BN.not_finite,
          message: tN.message
        }), eN.Oj()) : HN.assertNever(tN);
        return {
          status: eN.value,
          value: NN.data
        }
      }
      gte(NN, nN) {
        return this.setLimit("min", NN, !0, yN.toString(nN))
      }
      gt(NN, nN) {
        return this.setLimit("min", NN, !1, yN.toString(nN))
      }
      lte(NN, nN) {
        return this.setLimit("max", NN, !0, yN.toString(nN))
      }
      lt(NN, nN) {
        return this.setLimit("max", NN, !1, yN.toString(nN))
      }
      setLimit(NN, nN, eN, tN) {
        return new On({
          ...this._def,
          checks: [...this._def.checks, {
            kind: NN,
            value: nN,
            inclusive: eN,
            message: yN.toString(tN)
          }]
        })
      }
      _addCheck(NN) {
        return new On({
          ...this._def,
          checks: [...this._def.checks, NN]
        })
      }
      int(NN) {
        return this._addCheck({
          kind: "int",
          message: yN.toString(NN)
        })
      }
      positive(NN) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: yN.toString(NN)
        })
      }
      negative(NN) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: yN.toString(NN)
        })
      }
      nonpositive(NN) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: yN.toString(NN)
        })
      }
      nonnegative(NN) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: yN.toString(NN)
        })
      }
      multipleOf(NN, nN) {
        return this._addCheck({
          kind: "multipleOf",
          value: NN,
          message: yN.toString(nN)
        })
      }
      finite(NN) {
        return this._addCheck({
          kind: "finite",
          message: yN.toString(NN)
        })
      }
      safe(NN) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: yN.toString(NN)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: yN.toString(NN)
        })
      }
      get minValue() {
        let NN = null;
        for (const nN of this._def.checks) "min" === nN.kind && (null === NN || nN.value > NN) && (NN = nN.value);
        return NN
      }
      get maxValue() {
        let NN = null;
        for (const nN of this._def.checks) "max" === nN.kind && (null === NN || nN.value < NN) && (NN = nN.value);
        return NN
      }
      get isInt() {
        return !!this._def.checks.find((NN => "int" === NN.kind || "multipleOf" === NN.kind && HN.isInteger(NN.value)))
      }
      get isFinite() {
        let NN = null,
          nN = null;
        for (const eN of this._def.checks) {
          if ("finite" === eN.kind || "int" === eN.kind || "multipleOf" === eN.kind) return !0;
          "min" === eN.kind ? (null === nN || eN.value > nN) && (nN = eN.value) : "max" === eN.kind && (null === NN || eN.value < NN) && (NN = eN.value)
        }
        return Number.isFinite(nN) && Number.isFinite(NN)
      }
    }
    On.create = NN => new On({
      checks: [],
      typeName: zn.ZodNumber,
      coerce: (null === NN || void 0 === NN ? void 0 : NN.coerce) || !1,
      ...vN(NN)
    });
    class Vn extends IN {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(NN) {
        this._def.coerce && (NN.data = BigInt(NN.data));
        if (this._getType(NN) !== dN.bigint) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.bigint,
            received: nN.parsedType
          }), JN
        }
        let nN;
        const eN = new gN;
        for (const tN of this._def.checks)
          if ("min" === tN.kind) {
            (tN.inclusive ? NN.data < tN.value : NN.data <= tN.value) && (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
              code: BN.too_small,
              type: "bigint",
              minimum: tN.value,
              inclusive: tN.inclusive,
              message: tN.message
            }), eN.Oj())
          } else if ("max" === tN.kind) {
          (tN.inclusive ? NN.data > tN.value : NN.data >= tN.value) && (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
            code: BN.too_big,
            type: "bigint",
            maximum: tN.value,
            inclusive: tN.inclusive,
            message: tN.message
          }), eN.Oj())
        } else "multipleOf" === tN.kind ? NN.data % tN.value !== BigInt(0) && (nN = this._getOrReturnCtx(NN, nN), YN(nN, {
          code: BN.not_multiple_of,
          multipleOf: tN.value,
          message: tN.message
        }), eN.Oj()) : HN.assertNever(tN);
        return {
          status: eN.value,
          value: NN.data
        }
      }
      gte(NN, nN) {
        return this.setLimit("min", NN, !0, yN.toString(nN))
      }
      gt(NN, nN) {
        return this.setLimit("min", NN, !1, yN.toString(nN))
      }
      lte(NN, nN) {
        return this.setLimit("max", NN, !0, yN.toString(nN))
      }
      lt(NN, nN) {
        return this.setLimit("max", NN, !1, yN.toString(nN))
      }
      setLimit(NN, nN, eN, tN) {
        return new Vn({
          ...this._def,
          checks: [...this._def.checks, {
            kind: NN,
            value: nN,
            inclusive: eN,
            message: yN.toString(tN)
          }]
        })
      }
      _addCheck(NN) {
        return new Vn({
          ...this._def,
          checks: [...this._def.checks, NN]
        })
      }
      positive(NN) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: yN.toString(NN)
        })
      }
      negative(NN) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: yN.toString(NN)
        })
      }
      nonpositive(NN) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: yN.toString(NN)
        })
      }
      nonnegative(NN) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: yN.toString(NN)
        })
      }
      multipleOf(NN, nN) {
        return this._addCheck({
          kind: "multipleOf",
          value: NN,
          message: yN.toString(nN)
        })
      }
      get minValue() {
        let NN = null;
        for (const nN of this._def.checks) "min" === nN.kind && (null === NN || nN.value > NN) && (NN = nN.value);
        return NN
      }
      get maxValue() {
        let NN = null;
        for (const nN of this._def.checks) "max" === nN.kind && (null === NN || nN.value < NN) && (NN = nN.value);
        return NN
      }
    }
    Vn.create = NN => {
      var nN;
      return new Vn({
        checks: [],
        typeName: zn.ZodBigInt,
        coerce: null !== (nN = null === NN || void 0 === NN ? void 0 : NN.coerce) && void 0 !== nN && nN,
        ...vN(NN)
      })
    };
    class un extends IN {
      _parse(NN) {
        this._def.coerce && (NN.data = Boolean(NN.data));
        if (this._getType(NN) !== dN.boolean) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.boolean,
            received: nN.parsedType
          }), JN
        }
        return wN(NN.data)
      }
    }
    un.create = NN => new un({
      typeName: zn.ZodBoolean,
      coerce: (null === NN || void 0 === NN ? void 0 : NN.coerce) || !1,
      ...vN(NN)
    });
    class Kn extends IN {
      _parse(NN) {
        this._def.coerce && (NN.data = new Date(NN.data));
        if (this._getType(NN) !== dN.date) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.date,
            received: nN.parsedType
          }), JN
        }
        if (isNaN(NN.data.getTime())) {
          return YN(this._getOrReturnCtx(NN), {
            code: BN.invalid_date
          }), JN
        }
        const nN = new gN;
        let eN;
        for (const tN of this._def.checks) "min" === tN.kind ? NN.data.getTime() < tN.value && (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          code: BN.too_small,
          message: tN.message,
          inclusive: !0,
          exact: !1,
          minimum: tN.value,
          type: "date"
        }), nN.Oj()) : "max" === tN.kind ? NN.data.getTime() > tN.value && (eN = this._getOrReturnCtx(NN, eN), YN(eN, {
          code: BN.too_big,
          message: tN.message,
          inclusive: !0,
          exact: !1,
          maximum: tN.value,
          type: "date"
        }), nN.Oj()) : HN.assertNever(tN);
        return {
          status: nN.value,
          value: new Date(NN.data.getTime())
        }
      }
      _addCheck(NN) {
        return new Kn({
          ...this._def,
          checks: [...this._def.checks, NN]
        })
      }
      min(NN, nN) {
        return this._addCheck({
          kind: "min",
          value: NN.getTime(),
          message: yN.toString(nN)
        })
      }
      max(NN, nN) {
        return this._addCheck({
          kind: "max",
          value: NN.getTime(),
          message: yN.toString(nN)
        })
      }
      get minDate() {
        let NN = null;
        for (const nN of this._def.checks) "min" === nN.kind && (null === NN || nN.value > NN) && (NN = nN.value);
        return null != NN ? new Date(NN) : null
      }
      get maxDate() {
        let NN = null;
        for (const nN of this._def.checks) "max" === nN.kind && (null === NN || nN.value < NN) && (NN = nN.value);
        return null != NN ? new Date(NN) : null
      }
    }
    Kn.create = NN => new Kn({
      checks: [],
      coerce: (null === NN || void 0 === NN ? void 0 : NN.coerce) || !1,
      typeName: zn.ZodDate,
      ...vN(NN)
    });
    class Hn extends IN {
      _parse(NN) {
        if (this._getType(NN) !== dN.symbol) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.symbol,
            received: nN.parsedType
          }), JN
        }
        return wN(NN.data)
      }
    }
    Hn.create = NN => new Hn({
      typeName: zn.ZodSymbol,
      ...vN(NN)
    });
    class Fn extends IN {
      _parse(NN) {
        if (this._getType(NN) !== dN.undefined) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.undefined,
            received: nN.parsedType
          }), JN
        }
        return wN(NN.data)
      }
    }
    Fn.create = NN => new Fn({
      typeName: zn.ZodUndefined,
      ...vN(NN)
    });
    class fn extends IN {
      _parse(NN) {
        if (this._getType(NN) !== dN.null) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.null,
            received: nN.parsedType
          }), JN
        }
        return wN(NN.data)
      }
    }
    fn.create = NN => new fn({
      typeName: zn.ZodNull,
      ...vN(NN)
    });
    class rn extends IN {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(NN) {
        return wN(NN.data)
      }
    }
    rn.create = NN => new rn({
      typeName: zn.ZodAny,
      ...vN(NN)
    });
    class dn extends IN {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(NN) {
        return wN(NN.data)
      }
    }
    dn.create = NN => new dn({
      typeName: zn.ZodUnknown,
      ...vN(NN)
    });
    class Ln extends IN {
      _parse(NN) {
        const nN = this._getOrReturnCtx(NN);
        return YN(nN, {
          code: BN.invalid_type,
          expected: dN.never,
          received: nN.parsedType
        }), JN
      }
    }
    Ln.create = NN => new Ln({
      typeName: zn.ZodNever,
      ...vN(NN)
    });
    class Bn extends IN {
      _parse(NN) {
        if (this._getType(NN) !== dN.undefined) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.void,
            received: nN.parsedType
          }), JN
        }
        return wN(NN.data)
      }
    }
    Bn.create = NN => new Bn({
      typeName: zn.ZodVoid,
      ...vN(NN)
    });
    class jn extends IN {
      _parse(NN) {
        const {
          ctx: nN,
          status: eN
        } = this._processInputParams(NN), tN = this._def;
        if (nN.parsedType !== dN.array) return YN(nN, {
          code: BN.invalid_type,
          expected: dN.array,
          received: nN.parsedType
        }), JN;
        if (null !== tN.exactLength) {
          const NN = nN.data.length > tN.exactLength.value,
            ON = nN.data.length < tN.exactLength.value;
          (NN || ON) && (YN(nN, {
            code: NN ? BN.too_big : BN.too_small,
            minimum: ON ? tN.exactLength.value : void 0,
            maximum: NN ? tN.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: tN.exactLength.message
          }), eN.Oj())
        }
        if (null !== tN.minLength && nN.data.length < tN.minLength.value && (YN(nN, {
            code: BN.too_small,
            minimum: tN.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: tN.minLength.message
          }), eN.Oj()), null !== tN.maxLength && nN.data.length > tN.maxLength.value && (YN(nN, {
            code: BN.too_big,
            maximum: tN.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: tN.maxLength.message
          }), eN.Oj()), nN.common.async) return Promise.all([...nN.data].map(((NN, eN) => tN.type._parseAsync(new DN(nN, NN, nN.path, eN))))).then((NN => gN.mergeArray(eN, NN)));
        const ON = [...nN.data].map(((NN, eN) => tN.type._parseSync(new DN(nN, NN, nN.path, eN))));
        return gN.mergeArray(eN, ON)
      }
      get element() {
        return this._def.type
      }
      min(NN, nN) {
        return new jn({
          ...this._def,
          minLength: {
            value: NN,
            message: yN.toString(nN)
          }
        })
      }
      max(NN, nN) {
        return new jn({
          ...this._def,
          maxLength: {
            value: NN,
            message: yN.toString(nN)
          }
        })
      }
      length(NN, nN) {
        return new jn({
          ...this._def,
          exactLength: {
            value: NN,
            message: yN.toString(nN)
          }
        })
      }
      nonempty(NN) {
        return this.min(1, NN)
      }
    }

    function Tn(NN) {
      if (NN instanceof hn) {
        const nN = {};
        for (const eN in NN.shape) {
          const tN = NN.shape[eN];
          nN[eN] = In.create(Tn(tN))
        }
        return new hn({
          ...NN._def,
          shape: () => nN
        })
      }
      return NN instanceof jn ? new jn({
        ...NN._def,
        type: Tn(NN.element)
      }) : NN instanceof In ? In.create(Tn(NN.unwrap())) : NN instanceof Sn ? Sn.create(Tn(NN.unwrap())) : NN instanceof wn ? wn.create(NN.items.map((NN => Tn(NN)))) : NN
    }
    jn.create = (NN, nN) => new jn({
      type: NN,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: zn.ZodArray,
      ...vN(nN)
    });
    class hn extends IN {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const NN = this._def.shape(),
          nN = HN.objectKeys(NN);
        return this._cached = {
          shape: NN,
          keys: nN
        }
      }
      _parse(NN) {
        if (this._getType(NN) !== dN.object) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.object,
            received: nN.parsedType
          }), JN
        }
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN), {
          shape: tN,
          keys: ON
        } = this._getCached(), VN = [];
        if (!(this._def.catchall instanceof Ln && "strip" === this._def.unknownKeys))
          for (const KN in eN.data) ON.includes(KN) || VN.push(KN);
        const uN = [];
        for (const KN of ON) {
          const NN = tN[KN],
            nN = eN.data[KN];
          uN.push({
            key: {
              status: "valid",
              value: KN
            },
            value: NN._parse(new DN(eN, nN, eN.path, KN)),
            alwaysSet: KN in eN.data
          })
        }
        if (this._def.catchall instanceof Ln) {
          const NN = this._def.unknownKeys;
          if ("passthrough" === NN)
            for (const nN of VN) uN.push({
              key: {
                status: "valid",
                value: nN
              },
              value: {
                status: "valid",
                value: eN.data[nN]
              }
            });
          else if ("strict" === NN) VN.length > 0 && (YN(eN, {
            code: BN.unrecognized_keys,
            keys: VN
          }), nN.Oj());
          else if ("strip" !== NN) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const NN = this._def.catchall;
          for (const nN of VN) {
            const tN = eN.data[nN];
            uN.push({
              key: {
                status: "valid",
                value: nN
              },
              value: NN._parse(new DN(eN, tN, eN.path, nN)),
              alwaysSet: nN in eN.data
            })
          }
        }
        return eN.common.async ? Promise.resolve().then((async () => {
          const NN = [];
          for (const nN of uN) {
            const eN = await nN.key,
              tN = await nN.value;
            NN.push({
              key: eN,
              value: tN,
              alwaysSet: nN.alwaysSet
            })
          }
          return NN
        })).then((NN => gN.mergeObjectSync(nN, NN))) : gN.mergeObjectSync(nN, uN)
      }
      get shape() {
        return this._def.shape()
      }
      strict(NN) {
        return yN.errToObj, new hn({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== NN ? {
            errorMap: (nN, eN) => {
              var tN, ON, VN, uN;
              const KN = null !== (VN = null === (ON = (tN = this._def).errorMap) || void 0 === ON ? void 0 : ON.call(tN, nN, eN).message) && void 0 !== VN ? VN : eN.defaultError;
              return "unrecognized_keys" === nN.code ? {
                message: null !== (uN = yN.errToObj(NN).message) && void 0 !== uN ? uN : KN
              } : {
                message: KN
              }
            }
          } : {}
        })
      }
      strip() {
        return new hn({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new hn({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(NN) {
        return new hn({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...NN
          })
        })
      }
      merge(NN) {
        return new hn({
          unknownKeys: NN._def.unknownKeys,
          catchall: NN._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...NN._def.shape()
          }),
          typeName: zn.ZodObject
        })
      }
      setKey(NN, nN) {
        return this.augment({
          [NN]: nN
        })
      }
      catchall(NN) {
        return new hn({
          ...this._def,
          catchall: NN
        })
      }
      oL(NN) {
        const nN = {};
        return HN.objectKeys(NN).forEach((eN => {
          NN[eN] && this.shape[eN] && (nN[eN] = this.shape[eN])
        })), new hn({
          ...this._def,
          shape: () => nN
        })
      }
      omit(NN) {
        const nN = {};
        return HN.objectKeys(this.shape).forEach((eN => {
          NN[eN] || (nN[eN] = this.shape[eN])
        })), new hn({
          ...this._def,
          shape: () => nN
        })
      }
      deepPartial() {
        return Tn(this)
      }
      partial(NN) {
        const nN = {};
        return HN.objectKeys(this.shape).forEach((eN => {
          const tN = this.shape[eN];
          NN && !NN[eN] ? nN[eN] = tN : nN[eN] = tN.optional()
        })), new hn({
          ...this._def,
          shape: () => nN
        })
      }
      required(NN) {
        const nN = {};
        return HN.objectKeys(this.shape).forEach((eN => {
          if (NN && !NN[eN]) nN[eN] = this.shape[eN];
          else {
            let NN = this.shape[eN];
            for (; NN instanceof In;) NN = NN._def.innerType;
            nN[eN] = NN
          }
        })), new hn({
          ...this._def,
          shape: () => nN
        })
      }
      keyof() {
        return Cn(HN.objectKeys(this.shape))
      }
    }
    hn.create = (NN, nN) => new hn({
      shape: () => NN,
      unknownKeys: "strip",
      catchall: Ln.create(),
      typeName: zn.ZodObject,
      ...vN(nN)
    }), hn.strictCreate = (NN, nN) => new hn({
      shape: () => NN,
      unknownKeys: "strict",
      catchall: Ln.create(),
      typeName: zn.ZodObject,
      ...vN(nN)
    }), hn.lazycreate = (NN, nN) => new hn({
      shape: NN,
      unknownKeys: "strip",
      catchall: Ln.create(),
      typeName: zn.ZodObject,
      ...vN(nN)
    });
    class Rn extends IN {
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN), eN = this._def.options;
        if (nN.common.async) return Promise.all(eN.map((async NN => {
          const eN = {
            ...nN,
            common: {
              ...nN.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await NN._parseAsync({
              data: nN.data,
              path: nN.path,
              parent: eN
            }),
            ctx: eN
          }
        }))).then((function(NN) {
          for (const nN of NN)
            if ("valid" === nN.result.status) return nN.result;
          for (const tN of NN)
            if ("Oj" === tN.result.status) return nN.common.issues.push(...tN.ctx.common.issues), tN.result;
          const eN = NN.map((NN => new jN(NN.ctx.common.issues)));
          return YN(nN, {
            code: BN.invalid_union,
            unionErrors: eN
          }), JN
        }));
        {
          let NN;
          const tN = [];
          for (const VN of eN) {
            const eN = {
                ...nN,
                common: {
                  ...nN.common,
                  issues: []
                },
                parent: null
              },
              ON = VN._parseSync({
                data: nN.data,
                path: nN.path,
                parent: eN
              });
            if ("valid" === ON.status) return ON;
            "Oj" !== ON.status || NN || (NN = {
              result: ON,
              ctx: eN
            }), eN.common.issues.length && tN.push(eN.common.issues)
          }
          if (NN) return nN.common.issues.push(...NN.ctx.common.issues), NN.result;
          const ON = tN.map((NN => new jN(NN)));
          return YN(nN, {
            code: BN.invalid_union,
            unionErrors: ON
          }), JN
        }
      }
      get options() {
        return this._def.options
      }
    }
    Rn.create = (NN, nN) => new Rn({
      options: NN,
      typeName: zn.ZodUnion,
      ...vN(nN)
    });
    const Xn = NN => NN instanceof cn ? Xn(NN.schema) : NN instanceof vn ? Xn(NN.innerType()) : NN instanceof yn ? [NN.value] : NN instanceof Mn ? NN.options : NN instanceof Dn ? HN.objectValues(NN.enum) : NN instanceof kn ? Xn(NN._def.innerType) : NN instanceof Fn ? [void 0] : NN instanceof fn ? [null] : NN instanceof In ? [void 0, ...Xn(NN.unwrap())] : NN instanceof Sn ? [null, ...Xn(NN.unwrap())] : NN instanceof an || NN instanceof En ? Xn(NN.unwrap()) : NN instanceof Un ? Xn(NN._def.innerType) : [];
    class Yn extends IN {
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN);
        if (nN.parsedType !== dN.object) return YN(nN, {
          code: BN.invalid_type,
          expected: dN.object,
          received: nN.parsedType
        }), JN;
        const eN = this.discriminator,
          tN = nN.data[eN],
          ON = this.optionsMap.get(tN);
        return ON ? nN.common.async ? ON._parseAsync({
          data: nN.data,
          path: nN.path,
          parent: nN
        }) : ON._parseSync({
          data: nN.data,
          path: nN.path,
          parent: nN
        }) : (YN(nN, {
          code: BN.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [eN]
        }), JN)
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
      static create(NN, nN, eN) {
        const tN = new Map;
        for (const ON of nN) {
          const nN = Xn(ON.shape[NN]);
          if (!nN.length) throw new Error(`A discriminator value for key \`${NN}\` could not be extracted from all schema options`);
          for (const eN of nN) {
            if (tN.has(eN)) throw new Error(`Discriminator property ${String(NN)} has duplicate value ${String(eN)}`);
            tN.set(eN, ON)
          }
        }
        return new Yn({
          typeName: zn.ZodDiscriminatedUnion,
          discriminator: NN,
          options: nN,
          optionsMap: tN,
          ...vN(eN)
        })
      }
    }

    function gn(NN, nN) {
      const eN = LN(NN),
        tN = LN(nN);
      if (NN === nN) return {
        valid: !0,
        data: NN
      };
      if (eN === dN.object && tN === dN.object) {
        const eN = HN.objectKeys(nN),
          tN = HN.objectKeys(NN).filter((NN => -1 !== eN.indexOf(NN))),
          ON = {
            ...NN,
            ...nN
          };
        for (const VN of tN) {
          const eN = gn(NN[VN], nN[VN]);
          if (!eN.valid) return {
            valid: !1
          };
          ON[VN] = eN.data
        }
        return {
          valid: !0,
          data: ON
        }
      }
      if (eN === dN.array && tN === dN.array) {
        if (NN.length !== nN.length) return {
          valid: !1
        };
        const eN = [];
        for (let tN = 0; tN < NN.length; tN++) {
          const ON = gn(NN[tN], nN[tN]);
          if (!ON.valid) return {
            valid: !1
          };
          eN.push(ON.data)
        }
        return {
          valid: !0,
          data: eN
        }
      }
      return eN === dN.date && tN === dN.date && +NN === +nN ? {
        valid: !0,
        data: NN
      } : {
        valid: !1
      }
    }
    class Jn extends IN {
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN), tN = (NN, tN) => {
          if (ZN(NN) || ZN(tN)) return JN;
          const ON = gn(NN.value, tN.value);
          return ON.valid ? ((bN(NN) || bN(tN)) && nN.Oj(), {
            status: nN.value,
            value: ON.data
          }) : (YN(eN, {
            code: BN.invalid_intersection_types
          }), JN)
        };
        return eN.common.async ? Promise.all([this._def.left._parseAsync({
          data: eN.data,
          path: eN.path,
          parent: eN
        }), this._def.right._parseAsync({
          data: eN.data,
          path: eN.path,
          parent: eN
        })]).then((NN => {
          let [nN, eN] = NN;
          return tN(nN, eN)
        })) : tN(this._def.left._parseSync({
          data: eN.data,
          path: eN.path,
          parent: eN
        }), this._def.right._parseSync({
          data: eN.data,
          path: eN.path,
          parent: eN
        }))
      }
    }
    Jn.create = (NN, nN, eN) => new Jn({
      left: NN,
      right: nN,
      typeName: zn.ZodIntersection,
      ...vN(eN)
    });
    class wn extends IN {
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN);
        if (eN.parsedType !== dN.array) return YN(eN, {
          code: BN.invalid_type,
          expected: dN.array,
          received: eN.parsedType
        }), JN;
        if (eN.data.length < this._def.items.length) return YN(eN, {
          code: BN.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), JN;
        !this._def.rest && eN.data.length > this._def.items.length && (YN(eN, {
          code: BN.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), nN.Oj());
        const tN = [...eN.data].map(((NN, nN) => {
          const tN = this._def.items[nN] || this._def.rest;
          return tN ? tN._parse(new DN(eN, NN, eN.path, nN)) : null
        })).filter((NN => !!NN));
        return eN.common.async ? Promise.all(tN).then((NN => gN.mergeArray(nN, NN))) : gN.mergeArray(nN, tN)
      }
      get items() {
        return this._def.items
      }
      rest(NN) {
        return new wn({
          ...this._def,
          rest: NN
        })
      }
    }
    wn.create = (NN, nN) => {
      if (!Array.isArray(NN)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new wn({
        items: NN,
        typeName: zn.ZodTuple,
        rest: null,
        ...vN(nN)
      })
    };
    class Zn extends IN {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN);
        if (eN.parsedType !== dN.object) return YN(eN, {
          code: BN.invalid_type,
          expected: dN.object,
          received: eN.parsedType
        }), JN;
        const tN = [],
          ON = this._def.keyType,
          VN = this._def.valueType;
        for (const uN in eN.data) tN.push({
          key: ON._parse(new DN(eN, uN, eN.path, uN)),
          value: VN._parse(new DN(eN, eN.data[uN], eN.path, uN)),
          alwaysSet: uN in eN.data
        });
        return eN.common.async ? gN.mergeObjectAsync(nN, tN) : gN.mergeObjectSync(nN, tN)
      }
      get element() {
        return this._def.valueType
      }
      static create(NN, nN, eN) {
        return new Zn(nN instanceof IN ? {
          keyType: NN,
          valueType: nN,
          typeName: zn.ZodRecord,
          ...vN(eN)
        } : {
          keyType: en.create(),
          valueType: NN,
          typeName: zn.ZodRecord,
          ...vN(nN)
        })
      }
    }
    class bn extends IN {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN);
        if (eN.parsedType !== dN.map) return YN(eN, {
          code: BN.invalid_type,
          expected: dN.map,
          received: eN.parsedType
        }), JN;
        const tN = this._def.keyType,
          ON = this._def.valueType,
          VN = [...eN.data.entries()].map(((NN, nN) => {
            let [VN, uN] = NN;
            return {
              key: tN._parse(new DN(eN, VN, eN.path, [nN, "key"])),
              value: ON._parse(new DN(eN, uN, eN.path, [nN, "value"]))
            }
          }));
        if (eN.common.async) {
          const NN = new Map;
          return Promise.resolve().then((async () => {
            for (const eN of VN) {
              const tN = await eN.key,
                ON = await eN.value;
              if ("aborted" === tN.status || "aborted" === ON.status) return JN;
              "Oj" !== tN.status && "Oj" !== ON.status || nN.Oj(), NN.set(tN.value, ON.value)
            }
            return {
              status: nN.value,
              value: NN
            }
          }))
        } {
          const NN = new Map;
          for (const eN of VN) {
            const tN = eN.key,
              ON = eN.value;
            if ("aborted" === tN.status || "aborted" === ON.status) return JN;
            "Oj" !== tN.status && "Oj" !== ON.status || nN.Oj(), NN.set(tN.value, ON.value)
          }
          return {
            status: nN.value,
            value: NN
          }
        }
      }
    }
    bn.create = (NN, nN, eN) => new bn({
      valueType: nN,
      keyType: NN,
      typeName: zn.ZodMap,
      ...vN(eN)
    });
    class Gn extends IN {
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN);
        if (eN.parsedType !== dN.set) return YN(eN, {
          code: BN.invalid_type,
          expected: dN.set,
          received: eN.parsedType
        }), JN;
        const tN = this._def;
        null !== tN.minSize && eN.data.size < tN.minSize.value && (YN(eN, {
          code: BN.too_small,
          minimum: tN.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: tN.minSize.message
        }), nN.Oj()), null !== tN.maxSize && eN.data.size > tN.maxSize.value && (YN(eN, {
          code: BN.too_big,
          maximum: tN.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: tN.maxSize.message
        }), nN.Oj());
        const ON = this._def.valueType;

        function VN(NN) {
          const eN = new Set;
          for (const tN of NN) {
            if ("aborted" === tN.status) return JN;
            "Oj" === tN.status && nN.Oj(), eN.add(tN.value)
          }
          return {
            status: nN.value,
            value: eN
          }
        }
        const uN = [...eN.data.values()].map(((NN, nN) => ON._parse(new DN(eN, NN, eN.path, nN))));
        return eN.common.async ? Promise.all(uN).then((NN => VN(NN))) : VN(uN)
      }
      min(NN, nN) {
        return new Gn({
          ...this._def,
          minSize: {
            value: NN,
            message: yN.toString(nN)
          }
        })
      }
      max(NN, nN) {
        return new Gn({
          ...this._def,
          maxSize: {
            value: NN,
            message: yN.toString(nN)
          }
        })
      }
      size(NN, nN) {
        return this.min(NN, nN).max(NN, nN)
      }
      nonempty(NN) {
        return this.min(1, NN)
      }
    }
    Gn.create = (NN, nN) => new Gn({
      valueType: NN,
      minSize: null,
      maxSize: null,
      typeName: zn.ZodSet,
      ...vN(nN)
    });
    class sn extends IN {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN);
        if (nN.parsedType !== dN.function) return YN(nN, {
          code: BN.invalid_type,
          expected: dN.function,
          received: nN.parsedType
        }), JN;

        function eN(NN, eN) {
          return XN({
            data: NN,
            path: nN.path,
            errorMaps: [nN.common.contextualErrorMap, nN.schemaErrorMap, RN(), TN].filter((NN => !!NN)),
            issueData: {
              code: BN.invalid_arguments,
              argumentsError: eN
            }
          })
        }

        function tN(NN, eN) {
          return XN({
            data: NN,
            path: nN.path,
            errorMaps: [nN.common.contextualErrorMap, nN.schemaErrorMap, RN(), TN].filter((NN => !!NN)),
            issueData: {
              code: BN.invalid_return_type,
              returnTypeError: eN
            }
          })
        }
        const ON = {
            errorMap: nN.common.contextualErrorMap
          },
          VN = nN.data;
        if (this._def.returns instanceof pn) {
          const NN = this;
          return wN((async function() {
            for (var nN = arguments.length, uN = new Array(nN), KN = 0; KN < nN; KN++) uN[KN] = arguments[KN];
            const HN = new jN([]),
              FN = await NN._def.args.parseAsync(uN, ON).catch((NN => {
                throw HN.addIssue(eN(uN, NN)), HN
              })),
              fN = await Reflect.apply(VN, this, FN);
            return await NN._def.returns._def.type.parseAsync(fN, ON).catch((NN => {
              throw HN.addIssue(tN(fN, NN)), HN
            }))
          }))
        } {
          const NN = this;
          return wN((function() {
            for (var nN = arguments.length, uN = new Array(nN), KN = 0; KN < nN; KN++) uN[KN] = arguments[KN];
            const HN = NN._def.args.safeParse(uN, ON);
            if (!HN.success) throw new jN([eN(uN, HN.error)]);
            const FN = Reflect.apply(VN, this, HN.data),
              fN = NN._def.returns.safeParse(FN, ON);
            if (!fN.success) throw new jN([tN(FN, fN.error)]);
            return fN.data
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
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return new sn({
          ...this._def,
          args: wn.create(nN).rest(dn.create())
        })
      }
      returns(NN) {
        return new sn({
          ...this._def,
          returns: NN
        })
      }
      implement(NN) {
        return this.parse(NN)
      }
      strictImplement(NN) {
        return this.parse(NN)
      }
      static create(NN, nN, eN) {
        return new sn({
          args: NN || wn.create([]).rest(dn.create()),
          returns: nN || dn.create(),
          typeName: zn.ZodFunction,
          ...vN(eN)
        })
      }
    }
    class cn extends IN {
      get schema() {
        return this._def.getter()
      }
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN);
        return this._def.getter()._parse({
          data: nN.data,
          path: nN.path,
          parent: nN
        })
      }
    }
    cn.create = (NN, nN) => new cn({
      getter: NN,
      typeName: zn.ZodLazy,
      ...vN(nN)
    });
    class yn extends IN {
      _parse(NN) {
        if (NN.data !== this._def.value) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            received: nN.data,
            code: BN.invalid_literal,
            expected: this._def.value
          }), JN
        }
        return {
          status: "valid",
          value: NN.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Cn(NN, nN) {
      return new Mn({
        values: NN,
        typeName: zn.ZodEnum,
        ...vN(nN)
      })
    }
    yn.create = (NN, nN) => new yn({
      value: NN,
      typeName: zn.ZodLiteral,
      ...vN(nN)
    });
    class Mn extends IN {
      constructor() {
        super(...arguments), CN.set(this, void 0)
      }
      _parse(NN) {
        if ("string" !== typeof NN.data) {
          const nN = this._getOrReturnCtx(NN),
            eN = this._def.values;
          return YN(nN, {
            expected: HN.joinValues(eN),
            received: nN.parsedType,
            code: BN.invalid_type
          }), JN
        }
        if (cN(this, CN) || oN(this, CN, new Set(this._def.values)), !cN(this, CN).has(NN.data)) {
          const nN = this._getOrReturnCtx(NN),
            eN = this._def.values;
          return YN(nN, {
            received: nN.data,
            code: BN.invalid_enum_value,
            options: eN
          }), JN
        }
        return wN(NN.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const NN = {};
        for (const nN of this._def.values) NN[nN] = nN;
        return NN
      }
      get Values() {
        const NN = {};
        for (const nN of this._def.values) NN[nN] = nN;
        return NN
      }
      get Enum() {
        const NN = {};
        for (const nN of this._def.values) NN[nN] = nN;
        return NN
      }
      extract(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Mn.create(NN, {
          ...this._def,
          ...nN
        })
      }
      exclude(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Mn.create(this.options.filter((nN => !NN.includes(nN))), {
          ...this._def,
          ...nN
        })
      }
    }
    CN = new WeakMap, Mn.create = Cn;
    class Dn extends IN {
      constructor() {
        super(...arguments), MN.set(this, void 0)
      }
      _parse(NN) {
        const nN = HN.getValidEnumValues(this._def.values),
          eN = this._getOrReturnCtx(NN);
        if (eN.parsedType !== dN.string && eN.parsedType !== dN.number) {
          const NN = HN.objectValues(nN);
          return YN(eN, {
            expected: HN.joinValues(NN),
            received: eN.parsedType,
            code: BN.invalid_type
          }), JN
        }
        if (cN(this, MN) || oN(this, MN, new Set(HN.getValidEnumValues(this._def.values))), !cN(this, MN).has(NN.data)) {
          const NN = HN.objectValues(nN);
          return YN(eN, {
            received: eN.data,
            code: BN.invalid_enum_value,
            options: NN
          }), JN
        }
        return wN(NN.data)
      }
      get enum() {
        return this._def.values
      }
    }
    MN = new WeakMap, Dn.create = (NN, nN) => new Dn({
      values: NN,
      typeName: zn.ZodNativeEnum,
      ...vN(nN)
    });
    class pn extends IN {
      unwrap() {
        return this._def.type
      }
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN);
        if (nN.parsedType !== dN.promise && !1 === nN.common.async) return YN(nN, {
          code: BN.invalid_type,
          expected: dN.promise,
          received: nN.parsedType
        }), JN;
        const eN = nN.parsedType === dN.promise ? nN.data : Promise.resolve(nN.data);
        return wN(eN.then((NN => this._def.type.parseAsync(NN, {
          path: nN.path,
          errorMap: nN.common.contextualErrorMap
        }))))
      }
    }
    pn.create = (NN, nN) => new pn({
      type: NN,
      typeName: zn.ZodPromise,
      ...vN(nN)
    });
    class vn extends IN {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === zn.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN), tN = this._def.effect || null, ON = {
          addIssue: NN => {
            YN(eN, NN), NN.fatal ? nN.abort() : nN.Oj()
          },
          get path() {
            return eN.path
          }
        };
        if (ON.addIssue = ON.addIssue.bind(ON), "preprocess" === tN.type) {
          const NN = tN.transform(eN.data, ON);
          if (eN.common.async) return Promise.resolve(NN).then((async NN => {
            if ("aborted" === nN.value) return JN;
            const tN = await this._def.schema._parseAsync({
              data: NN,
              path: eN.path,
              parent: eN
            });
            return "aborted" === tN.status ? JN : "Oj" === tN.status || "Oj" === nN.value ? iN(tN.value) : tN
          }));
          {
            if ("aborted" === nN.value) return JN;
            const tN = this._def.schema._parseSync({
              data: NN,
              path: eN.path,
              parent: eN
            });
            return "aborted" === tN.status ? JN : "Oj" === tN.status || "Oj" === nN.value ? iN(tN.value) : tN
          }
        }
        if ("refinement" === tN.type) {
          const NN = NN => {
            const nN = tN.refinement(NN, ON);
            if (eN.common.async) return Promise.resolve(nN);
            if (nN instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return NN
          };
          if (!1 === eN.common.async) {
            const tN = this._def.schema._parseSync({
              data: eN.data,
              path: eN.path,
              parent: eN
            });
            return "aborted" === tN.status ? JN : ("Oj" === tN.status && nN.Oj(), NN(tN.value), {
              status: nN.value,
              value: tN.value
            })
          }
          return this._def.schema._parseAsync({
            data: eN.data,
            path: eN.path,
            parent: eN
          }).then((eN => "aborted" === eN.status ? JN : ("Oj" === eN.status && nN.Oj(), NN(eN.value).then((() => ({
            status: nN.value,
            value: eN.value
          }))))))
        }
        if ("transform" === tN.type) {
          if (!1 === eN.common.async) {
            const NN = this._def.schema._parseSync({
              data: eN.data,
              path: eN.path,
              parent: eN
            });
            if (!GN(NN)) return NN;
            const VN = tN.transform(NN.value, ON);
            if (VN instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: nN.value,
              value: VN
            }
          }
          return this._def.schema._parseAsync({
            data: eN.data,
            path: eN.path,
            parent: eN
          }).then((NN => GN(NN) ? Promise.resolve(tN.transform(NN.value, ON)).then((NN => ({
            status: nN.value,
            value: NN
          }))) : NN))
        }
        HN.assertNever(tN)
      }
    }
    vn.create = (NN, nN, eN) => new vn({
      schema: NN,
      typeName: zn.ZodEffects,
      effect: nN,
      ...vN(eN)
    }), vn.createWithPreprocess = (NN, nN, eN) => new vn({
      schema: nN,
      effect: {
        type: "preprocess",
        transform: NN
      },
      typeName: zn.ZodEffects,
      ...vN(eN)
    });
    class In extends IN {
      _parse(NN) {
        return this._getType(NN) === dN.undefined ? wN(void 0) : this._def.innerType._parse(NN)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    In.create = (NN, nN) => new In({
      innerType: NN,
      typeName: zn.ZodOptional,
      ...vN(nN)
    });
    class Sn extends IN {
      _parse(NN) {
        return this._getType(NN) === dN.null ? wN(null) : this._def.innerType._parse(NN)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Sn.create = (NN, nN) => new Sn({
      innerType: NN,
      typeName: zn.ZodNullable,
      ...vN(nN)
    });
    class kn extends IN {
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN);
        let eN = nN.data;
        return nN.parsedType === dN.undefined && (eN = this._def.defaultValue()), this._def.innerType._parse({
          data: eN,
          path: nN.path,
          parent: nN
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    kn.create = (NN, nN) => new kn({
      innerType: NN,
      typeName: zn.ZodDefault,
      defaultValue: "function" === typeof nN.default ? nN.default : () => nN.default,
      ...vN(nN)
    });
    class Un extends IN {
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN), eN = {
          ...nN,
          common: {
            ...nN.common,
            issues: []
          }
        }, tN = this._def.innerType._parse({
          data: eN.data,
          path: eN.path,
          parent: {
            ...eN
          }
        });
        return sN(tN) ? tN.then((NN => ({
          status: "valid",
          value: "valid" === NN.status ? NN.value : this._def.catchValue({
            get error() {
              return new jN(eN.common.issues)
            },
            input: eN.data
          })
        }))) : {
          status: "valid",
          value: "valid" === tN.status ? tN.value : this._def.catchValue({
            get error() {
              return new jN(eN.common.issues)
            },
            input: eN.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Un.create = (NN, nN) => new Un({
      innerType: NN,
      typeName: zn.ZodCatch,
      catchValue: "function" === typeof nN.catch ? nN.catch : () => nN.catch,
      ...vN(nN)
    });
    class Qn extends IN {
      _parse(NN) {
        if (this._getType(NN) !== dN.nan) {
          const nN = this._getOrReturnCtx(NN);
          return YN(nN, {
            code: BN.invalid_type,
            expected: dN.nan,
            received: nN.parsedType
          }), JN
        }
        return {
          status: "valid",
          value: NN.data
        }
      }
    }
    Qn.create = NN => new Qn({
      typeName: zn.ZodNaN,
      ...vN(NN)
    });
    const xn = Symbol("zod_brand");
    class an extends IN {
      _parse(NN) {
        const {
          ctx: nN
        } = this._processInputParams(NN), eN = nN.data;
        return this._def.type._parse({
          data: eN,
          path: nN.path,
          parent: nN
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Pn extends IN {
      _parse(NN) {
        const {
          status: nN,
          ctx: eN
        } = this._processInputParams(NN);
        if (eN.common.async) {
          return (async () => {
            const NN = await this._def.in._parseAsync({
              data: eN.data,
              path: eN.path,
              parent: eN
            });
            return "aborted" === NN.status ? JN : "Oj" === NN.status ? (nN.Oj(), iN(NN.value)) : this._def.out._parseAsync({
              data: NN.value,
              path: eN.path,
              parent: eN
            })
          })()
        } {
          const NN = this._def.in._parseSync({
            data: eN.data,
            path: eN.path,
            parent: eN
          });
          return "aborted" === NN.status ? JN : "Oj" === NN.status ? (nN.Oj(), {
            status: "Oj",
            value: NN.value
          }) : this._def.out._parseSync({
            data: NN.value,
            path: eN.path,
            parent: eN
          })
        }
      }
      static create(NN, nN) {
        return new Pn({
          in: NN,
          out: nN,
          typeName: zn.ZodPipeline
        })
      }
    }
    class En extends IN {
      _parse(NN) {
        const nN = this._def.innerType._parse(NN),
          eN = NN => (GN(NN) && (NN.value = Object.freeze(NN.value)), NN);
        return sN(nN) ? nN.then((NN => eN(NN))) : eN(nN)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function mn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eN = arguments.length > 2 ? arguments[2] : void 0;
      return NN ? rn.create().superRefine(((tN, ON) => {
        var VN, uN;
        if (!NN(tN)) {
          const NN = "function" === typeof nN ? nN(tN) : "string" === typeof nN ? {
              message: nN
            } : nN,
            KN = null === (uN = null !== (VN = NN.fatal) && void 0 !== VN ? VN : eN) || void 0 === uN || uN,
            HN = "string" === typeof NN ? {
              message: NN
            } : NN;
          ON.addIssue({
            code: "custom",
            ...HN,
            fatal: KN
          })
        }
      })) : rn.create()
    }
    En.create = (NN, nN) => new En({
      innerType: NN,
      typeName: zn.ZodReadonly,
      ...vN(nN)
    });
    const Wn = {
      object: hn.lazycreate
    };
    var zn;
    ! function(NN) {
      NN.ZodString = "ZodString", NN.ZodNumber = "ZodNumber", NN.ZodNaN = "ZodNaN", NN.ZodBigInt = "ZodBigInt", NN.ZodBoolean = "ZodBoolean", NN.ZodDate = "ZodDate", NN.ZodSymbol = "ZodSymbol", NN.ZodUndefined = "ZodUndefined", NN.ZodNull = "ZodNull", NN.ZodAny = "ZodAny", NN.ZodUnknown = "ZodUnknown", NN.ZodNever = "ZodNever", NN.ZodVoid = "ZodVoid", NN.ZodArray = "ZodArray", NN.ZodObject = "ZodObject", NN.ZodUnion = "ZodUnion", NN.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", NN.ZodIntersection = "ZodIntersection", NN.ZodTuple = "ZodTuple", NN.ZodRecord = "ZodRecord", NN.ZodMap = "ZodMap", NN.ZodSet = "ZodSet", NN.ZodFunction = "ZodFunction", NN.ZodLazy = "ZodLazy", NN.ZodLiteral = "ZodLiteral", NN.ZodEnum = "ZodEnum", NN.ZodEffects = "ZodEffects", NN.ZodNativeEnum = "ZodNativeEnum", NN.ZodOptional = "ZodOptional", NN.ZodNullable = "ZodNullable", NN.ZodDefault = "ZodDefault", NN.ZodCatch = "ZodCatch", NN.ZodPromise = "ZodPromise", NN.ZodBranded = "ZodBranded", NN.ZodPipeline = "ZodPipeline", NN.ZodReadonly = "ZodReadonly"
    }(zn || (zn = {}));
    const qn = en.create,
      An = On.create,
      Ne = Qn.create,
      ne = Vn.create,
      ee = un.create,
      te = Kn.create,
      Oe = Hn.create,
      Ve = Fn.create,
      ue = fn.create,
      Ke = rn.create,
      He = dn.create,
      Fe = Ln.create,
      fe = Bn.create,
      re = jn.create,
      de = hn.create,
      Le = hn.strictCreate,
      Be = Rn.create,
      je = Yn.create,
      Te = Jn.create,
      he = wn.create,
      Re = Zn.create,
      Xe = bn.create,
      Ye = Gn.create,
      ge = sn.create,
      Je = cn.create,
      ie = yn.create,
      we = Mn.create,
      Ze = Dn.create,
      be = pn.create,
      Ge = vn.create,
      se = In.create,
      ce = Sn.create,
      oe = vn.createWithPreprocess,
      ye = Pn.create,
      Ce = {
        string: NN => en.create({
          ...NN,
          coerce: !0
        }),
        number: NN => On.create({
          ...NN,
          coerce: !0
        }),
        boolean: NN => un.create({
          ...NN,
          coerce: !0
        }),
        bigint: NN => Vn.create({
          ...NN,
          coerce: !0
        }),
        date: NN => Kn.create({
          ...NN,
          coerce: !0
        })
      },
      Me = JN;
    var De, pe = Object.freeze({
        __proto__: null,
        defaultErrorMap: TN,
        setErrorMap: function(NN) {
          hN = NN
        },
        getErrorMap: RN,
        makeIssue: XN,
        EMPTY_PATH: [],
        addIssueToContext: YN,
        ParseStatus: gN,
        INVALID: JN,
        DIRTY: iN,
        OK: wN,
        isAborted: ZN,
        isDirty: bN,
        isValid: GN,
        isAsync: sN,
        get util() {
          return HN
        },
        get objectUtil() {
          return FN
        },
        ZodParsedType: dN,
        getParsedType: LN,
        ZodType: IN,
        datetimeRegex: Nn,
        ZodString: en,
        ZodNumber: On,
        ZodBigInt: Vn,
        ZodBoolean: un,
        ZodDate: Kn,
        ZodSymbol: Hn,
        ZodUndefined: Fn,
        ZodNull: fn,
        ZodAny: rn,
        ZodUnknown: dn,
        ZodNever: Ln,
        ZodVoid: Bn,
        ZodArray: jn,
        ZodObject: hn,
        ZodUnion: Rn,
        ZodDiscriminatedUnion: Yn,
        ZodIntersection: Jn,
        ZodTuple: wn,
        ZodRecord: Zn,
        ZodMap: bn,
        ZodSet: Gn,
        ZodFunction: sn,
        ZodLazy: cn,
        ZodLiteral: yn,
        ZodEnum: Mn,
        ZodNativeEnum: Dn,
        ZodPromise: pn,
        ZodEffects: vn,
        ZodTransformer: vn,
        ZodOptional: In,
        ZodNullable: Sn,
        ZodDefault: kn,
        ZodCatch: Un,
        ZodNaN: Qn,
        BRAND: xn,
        ZodBranded: an,
        ZodPipeline: Pn,
        ZodReadonly: En,
        custom: mn,
        Schema: IN,
        ZodSchema: IN,
        late: Wn,
        get ZodFirstPartyTypeKind() {
          return zn
        },
        coerce: Ce,
        any: Ke,
        array: re,
        bigint: ne,
        boolean: ee,
        date: te,
        discriminatedUnion: je,
        effect: Ge,
        enum: we,
        function: ge,
        instanceof: function(NN) {
          return mn((nN => nN instanceof NN), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${NN.name}`
          })
        },
        intersection: Te,
        lazy: Je,
        literal: ie,
        map: Xe,
        nan: Ne,
        nativeEnum: Ze,
        never: Fe,
        null: ue,
        nullable: ce,
        number: An,
        object: de,
        oboolean: () => ee().optional(),
        onumber: () => An().optional(),
        optional: se,
        ostring: () => qn().optional(),
        pipeline: ye,
        preprocess: oe,
        promise: be,
        record: Re,
        set: Ye,
        strictObject: Le,
        string: qn,
        symbol: Oe,
        transformer: Ge,
        tuple: he,
        undefined: Ve,
        union: Be,
        unknown: He,
        void: fe,
        NEVER: Me,
        ZodIssueCode: BN,
        quotelessJson: NN => JSON.stringify(NN, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: jN
      }),
      ve = {
        exports: {}
      };
    var Ie = (De || (De = 1, function(NN) {
        var nN = function(NN) {
          var eN = 1e7,
            tN = 9007199254740992,
            ON = dN(tN),
            VN = "0123456789abcdefghijklmnopqrstuvwxyz",
            uN = "function" === typeof BigInt;

          function KN(NN, nN, eN, tN) {
            return "undefined" === typeof NN ? KN[0] : "undefined" === typeof nN || 10 === +nN && !eN ? zN(NN) : aN(NN, nN, eN, tN)
          }

          function HN(NN, nN) {
            this.value = NN, this.sign = nN, this.isSmall = !1
          }

          function FN(NN) {
            this.value = NN, this.sign = NN < 0, this.isSmall = !0
          }

          function fN(NN) {
            this.value = NN
          }

          function rN(NN) {
            return -tN < NN && NN < tN
          }

          function dN(NN) {
            return NN < 1e7 ? [NN] : NN < 1e14 ? [NN % 1e7, Math.floor(NN / 1e7)] : [NN % 1e7, Math.floor(NN / 1e7) % 1e7, Math.floor(NN / 1e14)]
          }

          function LN(NN) {
            BN(NN);
            var nN = NN.length;
            if (nN < 4 && oN(NN, ON) < 0) switch (nN) {
              case 0:
                return 0;
              case 1:
                return NN[0];
              case 2:
                return NN[0] + NN[1] * eN;
              default:
                return NN[0] + (NN[1] + NN[2] * eN) * eN
            }
            return NN
          }

          function BN(NN) {
            for (var nN = NN.length; 0 === NN[--nN];);
            NN.length = nN + 1
          }

          function jN(NN) {
            for (var nN = new Array(NN), eN = -1; ++eN < NN;) nN[eN] = 0;
            return nN
          }

          function TN(NN) {
            return NN > 0 ? Math.floor(NN) : Math.ceil(NN)
          }

          function hN(NN, nN) {
            var tN, ON, VN = NN.length,
              uN = nN.length,
              KN = new Array(VN),
              HN = 0,
              FN = eN;
            for (ON = 0; ON < uN; ON++) HN = (tN = NN[ON] + nN[ON] + HN) >= FN ? 1 : 0, KN[ON] = tN - HN * FN;
            for (; ON < VN;) HN = (tN = NN[ON] + HN) === FN ? 1 : 0, KN[ON++] = tN - HN * FN;
            return HN > 0 && KN.push(HN), KN
          }

          function RN(NN, nN) {
            return NN.length >= nN.length ? hN(NN, nN) : hN(nN, NN)
          }

          function XN(NN, nN) {
            var tN, ON, VN = NN.length,
              uN = new Array(VN),
              KN = eN;
            for (ON = 0; ON < VN; ON++) tN = NN[ON] - KN + nN, nN = Math.floor(tN / KN), uN[ON] = tN - nN * KN, nN += 1;
            for (; nN > 0;) uN[ON++] = nN % KN, nN = Math.floor(nN / KN);
            return uN
          }

          function YN(NN, nN) {
            var tN, ON, VN = NN.length,
              uN = nN.length,
              KN = new Array(VN),
              HN = 0,
              FN = eN;
            for (tN = 0; tN < uN; tN++)(ON = NN[tN] - HN - nN[tN]) < 0 ? (ON += FN, HN = 1) : HN = 0, KN[tN] = ON;
            for (tN = uN; tN < VN; tN++) {
              if (!((ON = NN[tN] - HN) < 0)) {
                KN[tN++] = ON;
                break
              }
              ON += FN, KN[tN] = ON
            }
            for (; tN < VN; tN++) KN[tN] = NN[tN];
            return BN(KN), KN
          }

          function gN(NN, nN, tN) {
            var ON, VN, uN = NN.length,
              KN = new Array(uN),
              fN = -nN,
              rN = eN;
            for (ON = 0; ON < uN; ON++) VN = NN[ON] + fN, fN = Math.floor(VN / rN), VN %= rN, KN[ON] = VN < 0 ? VN + rN : VN;
            return "number" === typeof(KN = LN(KN)) ? (tN && (KN = -KN), new FN(KN)) : new HN(KN, tN)
          }

          function JN(NN, nN) {
            var tN, ON, VN, uN, KN = NN.length,
              HN = nN.length,
              FN = jN(KN + HN),
              fN = eN;
            for (VN = 0; VN < KN; ++VN) {
              uN = NN[VN];
              for (var rN = 0; rN < HN; ++rN) tN = uN * nN[rN] + FN[VN + rN], ON = Math.floor(tN / fN), FN[VN + rN] = tN - ON * fN, FN[VN + rN + 1] += ON
            }
            return BN(FN), FN
          }

          function iN(NN, nN) {
            var tN, ON, VN = NN.length,
              uN = new Array(VN),
              KN = eN,
              HN = 0;
            for (ON = 0; ON < VN; ON++) tN = NN[ON] * nN + HN, HN = Math.floor(tN / KN), uN[ON] = tN - HN * KN;
            for (; HN > 0;) uN[ON++] = HN % KN, HN = Math.floor(HN / KN);
            return uN
          }

          function wN(NN, nN) {
            for (var eN = []; nN-- > 0;) eN.push(0);
            return eN.concat(NN)
          }

          function ZN(NN, nN) {
            var eN = Math.max(NN.length, nN.length);
            if (eN <= 30) return JN(NN, nN);
            eN = Math.ceil(eN / 2);
            var tN = NN.slice(eN),
              ON = NN.slice(0, eN),
              VN = nN.slice(eN),
              uN = nN.slice(0, eN),
              KN = ZN(ON, uN),
              HN = ZN(tN, VN),
              FN = ZN(RN(ON, tN), RN(uN, VN)),
              fN = RN(RN(KN, wN(YN(YN(FN, KN), HN), eN)), wN(HN, 2 * eN));
            return BN(fN), fN
          }

          function bN(NN, nN, tN) {
            return new HN(NN < eN ? iN(nN, NN) : JN(nN, dN(NN)), tN)
          }

          function GN(NN) {
            var nN, tN, ON, VN, uN = NN.length,
              KN = jN(uN + uN),
              HN = eN;
            for (ON = 0; ON < uN; ON++) {
              tN = 0 - (VN = NN[ON]) * VN;
              for (var FN = ON; FN < uN; FN++) nN = VN * NN[FN] * 2 + KN[ON + FN] + tN, tN = Math.floor(nN / HN), KN[ON + FN] = nN - tN * HN;
              KN[ON + uN] = tN
            }
            return BN(KN), KN
          }

          function sN(NN, nN) {
            var tN, ON, VN, uN, KN = NN.length,
              HN = jN(KN),
              FN = eN;
            for (VN = 0, tN = KN - 1; tN >= 0; --tN) VN = (uN = VN * FN + NN[tN]) - (ON = TN(uN / nN)) * nN, HN[tN] = 0 | ON;
            return [HN, 0 | VN]
          }

          function cN(NN, nN) {
            var tN, ON = zN(nN);
            if (uN) return [new fN(NN.value / ON.value), new fN(NN.value % ON.value)];
            var VN, rN = NN.value,
              hN = ON.value;
            if (0 === hN) throw new Error("Cannot divide by zero");
            if (NN.isSmall) return ON.isSmall ? [new FN(TN(rN / hN)), new FN(rN % hN)] : [KN[0], NN];
            if (ON.isSmall) {
              if (1 === hN) return [NN, KN[0]];
              if (-1 == hN) return [NN.TT(), KN[0]];
              var RN = Math.abs(hN);
              if (RN < eN) {
                VN = LN((tN = sN(rN, RN))[0]);
                var XN = tN[1];
                return NN.sign && (XN = -XN), "number" === typeof VN ? (NN.sign !== ON.sign && (VN = -VN), [new FN(VN), new FN(XN)]) : [new HN(VN, NN.sign !== ON.sign), new FN(XN)]
              }
              hN = dN(RN)
            }
            var gN = oN(rN, hN);
            if (-1 === gN) return [KN[0], NN];
            if (0 === gN) return [KN[NN.sign === ON.sign ? 1 : -1], KN[0]];
            tN = rN.length + hN.length <= 200 ? function(NN, nN) {
              var tN, ON, VN, uN, KN, HN, FN, fN = NN.length,
                rN = nN.length,
                dN = eN,
                BN = jN(nN.length),
                TN = nN[rN - 1],
                hN = Math.ceil(dN / (2 * TN)),
                RN = iN(NN, hN),
                XN = iN(nN, hN);
              for (RN.length <= fN && RN.push(0), XN.push(0), TN = XN[rN - 1], ON = fN - rN; ON >= 0; ON--) {
                for (tN = dN - 1, RN[ON + rN] !== TN && (tN = Math.floor((RN[ON + rN] * dN + RN[ON + rN - 1]) / TN)), VN = 0, uN = 0, HN = XN.length, KN = 0; KN < HN; KN++) VN += tN * XN[KN], FN = Math.floor(VN / dN), uN += RN[ON + KN] - (VN - FN * dN), VN = FN, uN < 0 ? (RN[ON + KN] = uN + dN, uN = -1) : (RN[ON + KN] = uN, uN = 0);
                for (; 0 !== uN;) {
                  for (tN -= 1, VN = 0, KN = 0; KN < HN; KN++)(VN += RN[ON + KN] - dN + XN[KN]) < 0 ? (RN[ON + KN] = VN + dN, VN = 0) : (RN[ON + KN] = VN, VN = 1);
                  uN += VN
                }
                BN[ON] = tN
              }
              return RN = sN(RN, hN)[0], [LN(BN), LN(RN)]
            }(rN, hN) : function(NN, nN) {
              for (var tN, ON, VN, uN, KN, HN = NN.length, FN = nN.length, fN = [], rN = [], dN = eN; HN;)
                if (rN.unshift(NN[--HN]), BN(rN), oN(rN, nN) < 0) fN.push(0);
                else {
                  VN = rN[(ON = rN.length) - 1] * dN + rN[ON - 2], uN = nN[FN - 1] * dN + nN[FN - 2], ON > FN && (VN = (VN + 1) * dN), tN = Math.ceil(VN / uN);
                  do {
                    if (oN(KN = iN(nN, tN), rN) <= 0) break;
                    tN--
                  } while (tN);
                  fN.push(tN), rN = YN(rN, KN)
                } return fN.reverse(), [LN(fN), LN(rN)]
            }(rN, hN), VN = tN[0];
            var JN = NN.sign !== ON.sign,
              wN = tN[1],
              ZN = NN.sign;
            return "number" === typeof VN ? (JN && (VN = -VN), VN = new FN(VN)) : VN = new HN(VN, JN), "number" === typeof wN ? (ZN && (wN = -wN), wN = new FN(wN)) : wN = new HN(wN, ZN), [VN, wN]
          }

          function oN(NN, nN) {
            if (NN.length !== nN.length) return NN.length > nN.length ? 1 : -1;
            for (var eN = NN.length - 1; eN >= 0; eN--)
              if (NN[eN] !== nN[eN]) return NN[eN] > nN[eN] ? 1 : -1;
            return 0
          }

          function yN(NN) {
            var nN = NN.abs();
            return !nN.isUnit() && (!!(nN.equals(2) || nN.equals(3) || nN.equals(5)) || !(nN.isEven() || nN.isDivisibleBy(3) || nN.isDivisibleBy(5)) && (!!nN.lesser(49) || void 0))
          }

          function CN(NN, eN) {
            for (var tN, ON, VN, uN = NN.prev(), KN = uN, HN = 0; KN.isEven();) KN = KN.divide(2), HN++;
            NN: for (ON = 0; ON < eN.length; ON++)
              if (!NN.lesser(eN[ON]) && !(VN = nN(eN[ON]).modPow(KN, NN)).isUnit() && !VN.equals(uN)) {
                for (tN = HN - 1; 0 != tN; tN--) {
                  if ((VN = VN.square().mod(NN)).isUnit()) return !1;
                  if (VN.equals(uN)) continue NN
                }
                return !1
              }
            return !0
          }
          HN.prototype = Object.create(KN.prototype), FN.prototype = Object.create(KN.prototype), fN.prototype = Object.create(KN.prototype), HN.prototype.add = function(NN) {
            var nN = zN(NN);
            if (this.sign !== nN.sign) return this.subtract(nN.TT());
            var eN = this.value,
              tN = nN.value;
            return nN.isSmall ? new HN(XN(eN, Math.abs(tN)), this.sign) : new HN(RN(eN, tN), this.sign)
          }, HN.prototype.plus = HN.prototype.add, FN.prototype.add = function(NN) {
            var nN = zN(NN),
              eN = this.value;
            if (eN < 0 !== nN.sign) return this.subtract(nN.TT());
            var tN = nN.value;
            if (nN.isSmall) {
              if (rN(eN + tN)) return new FN(eN + tN);
              tN = dN(Math.abs(tN))
            }
            return new HN(XN(tN, Math.abs(eN)), eN < 0)
          }, FN.prototype.plus = FN.prototype.add, fN.prototype.add = function(NN) {
            return new fN(this.value + zN(NN).value)
          }, fN.prototype.plus = fN.prototype.add, HN.prototype.subtract = function(NN) {
            var nN = zN(NN);
            if (this.sign !== nN.sign) return this.add(nN.TT());
            var eN = this.value,
              tN = nN.value;
            return nN.isSmall ? gN(eN, Math.abs(tN), this.sign) : function(NN, nN, eN) {
              var tN;
              return oN(NN, nN) >= 0 ? tN = YN(NN, nN) : (tN = YN(nN, NN), eN = !eN), "number" === typeof(tN = LN(tN)) ? (eN && (tN = -tN), new FN(tN)) : new HN(tN, eN)
            }(eN, tN, this.sign)
          }, HN.prototype.minus = HN.prototype.subtract, FN.prototype.subtract = function(NN) {
            var nN = zN(NN),
              eN = this.value;
            if (eN < 0 !== nN.sign) return this.add(nN.TT());
            var tN = nN.value;
            return nN.isSmall ? new FN(eN - tN) : gN(tN, Math.abs(eN), eN >= 0)
          }, FN.prototype.minus = FN.prototype.subtract, fN.prototype.subtract = function(NN) {
            return new fN(this.value - zN(NN).value)
          }, fN.prototype.minus = fN.prototype.subtract, HN.prototype.TT = function() {
            return new HN(this.value, !this.sign)
          }, FN.prototype.TT = function() {
            var NN = this.sign,
              nN = new FN(-this.value);
            return nN.sign = !NN, nN
          }, fN.prototype.TT = function() {
            return new fN(-this.value)
          }, HN.prototype.abs = function() {
            return new HN(this.value, !1)
          }, FN.prototype.abs = function() {
            return new FN(Math.abs(this.value))
          }, fN.prototype.abs = function() {
            return new fN(this.value >= 0 ? this.value : -this.value)
          }, HN.prototype.multiply = function(NN) {
            var nN, tN, ON, VN = zN(NN),
              uN = this.value,
              FN = VN.value,
              fN = this.sign !== VN.sign;
            if (VN.isSmall) {
              if (0 === FN) return KN[0];
              if (1 === FN) return this;
              if (-1 === FN) return this.TT();
              if ((nN = Math.abs(FN)) < eN) return new HN(iN(uN, nN), fN);
              FN = dN(nN)
            }
            return tN = uN.length, ON = FN.length, new HN(-.012 * tN - .012 * ON + 15e-6 * tN * ON > 0 ? ZN(uN, FN) : JN(uN, FN), fN)
          }, HN.prototype.times = HN.prototype.multiply, FN.prototype._multiplyBySmall = function(NN) {
            return rN(NN.value * this.value) ? new FN(NN.value * this.value) : bN(Math.abs(NN.value), dN(Math.abs(this.value)), this.sign !== NN.sign)
          }, HN.prototype._multiplyBySmall = function(NN) {
            return 0 === NN.value ? KN[0] : 1 === NN.value ? this : -1 === NN.value ? this.TT() : bN(Math.abs(NN.value), this.value, this.sign !== NN.sign)
          }, FN.prototype.multiply = function(NN) {
            return zN(NN)._multiplyBySmall(this)
          }, FN.prototype.times = FN.prototype.multiply, fN.prototype.multiply = function(NN) {
            return new fN(this.value * zN(NN).value)
          }, fN.prototype.times = fN.prototype.multiply, HN.prototype.square = function() {
            return new HN(GN(this.value), !1)
          }, FN.prototype.square = function() {
            var NN = this.value * this.value;
            return rN(NN) ? new FN(NN) : new HN(GN(dN(Math.abs(this.value))), !1)
          }, fN.prototype.square = function(NN) {
            return new fN(this.value * this.value)
          }, HN.prototype.divmod = function(NN) {
            var nN = cN(this, NN);
            return {
              quotient: nN[0],
              remainder: nN[1]
            }
          }, fN.prototype.divmod = FN.prototype.divmod = HN.prototype.divmod, HN.prototype.divide = function(NN) {
            return cN(this, NN)[0]
          }, fN.prototype.over = fN.prototype.divide = function(NN) {
            return new fN(this.value / zN(NN).value)
          }, FN.prototype.over = FN.prototype.divide = HN.prototype.over = HN.prototype.divide, HN.prototype.mod = function(NN) {
            return cN(this, NN)[1]
          }, fN.prototype.mod = fN.prototype.remainder = function(NN) {
            return new fN(this.value % zN(NN).value)
          }, FN.prototype.remainder = FN.prototype.mod = HN.prototype.remainder = HN.prototype.mod, HN.prototype.pow = function(NN) {
            var nN, eN, tN, ON = zN(NN),
              VN = this.value,
              uN = ON.value;
            if (0 === uN) return KN[1];
            if (0 === VN) return KN[0];
            if (1 === VN) return KN[1];
            if (-1 === VN) return ON.isEven() ? KN[1] : KN[-1];
            if (ON.sign) return KN[0];
            if (!ON.isSmall) throw new Error("The exponent " + ON.toString() + " is too large.");
            if (this.isSmall && rN(nN = Math.pow(VN, uN))) return new FN(TN(nN));
            for (eN = this, tN = KN[1]; !0 & uN && (tN = tN.times(eN), --uN), 0 !== uN;) uN /= 2, eN = eN.square();
            return tN
          }, FN.prototype.pow = HN.prototype.pow, fN.prototype.pow = function(NN) {
            var nN = zN(NN),
              eN = this.value,
              tN = nN.value,
              ON = BigInt(0),
              VN = BigInt(1),
              uN = BigInt(2);
            if (tN === ON) return KN[1];
            if (eN === ON) return KN[0];
            if (eN === VN) return KN[1];
            if (eN === BigInt(-1)) return nN.isEven() ? KN[1] : KN[-1];
            if (nN.isNegative()) return new fN(ON);
            for (var HN = this, FN = KN[1];
              (tN & VN) === VN && (FN = FN.times(HN), --tN), tN !== ON;) tN /= uN, HN = HN.square();
            return FN
          }, HN.prototype.modPow = function(NN, nN) {
            if (NN = zN(NN), (nN = zN(nN)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var eN = KN[1],
              tN = this.mod(nN);
            for (NN.isNegative() && (NN = NN.multiply(KN[-1]), tN = tN.modInv(nN)); NN.isPositive();) {
              if (tN.isZero()) return KN[0];
              NN.isOdd() && (eN = eN.multiply(tN).mod(nN)), NN = NN.divide(2), tN = tN.square().mod(nN)
            }
            return eN
          }, fN.prototype.modPow = FN.prototype.modPow = HN.prototype.modPow, HN.prototype.compareAbs = function(NN) {
            var nN = zN(NN),
              eN = this.value,
              tN = nN.value;
            return nN.isSmall ? 1 : oN(eN, tN)
          }, FN.prototype.compareAbs = function(NN) {
            var nN = zN(NN),
              eN = Math.abs(this.value),
              tN = nN.value;
            return nN.isSmall ? eN === (tN = Math.abs(tN)) ? 0 : eN > tN ? 1 : -1 : -1
          }, fN.prototype.compareAbs = function(NN) {
            var nN = this.value,
              eN = zN(NN).value;
            return (nN = nN >= 0 ? nN : -nN) === (eN = eN >= 0 ? eN : -eN) ? 0 : nN > eN ? 1 : -1
          }, HN.prototype.compare = function(NN) {
            if (NN === 1 / 0) return -1;
            if (NN === -1 / 0) return 1;
            var nN = zN(NN),
              eN = this.value,
              tN = nN.value;
            return this.sign !== nN.sign ? nN.sign ? 1 : -1 : nN.isSmall ? this.sign ? -1 : 1 : oN(eN, tN) * (this.sign ? -1 : 1)
          }, HN.prototype.compareTo = HN.prototype.compare, FN.prototype.compare = function(NN) {
            if (NN === 1 / 0) return -1;
            if (NN === -1 / 0) return 1;
            var nN = zN(NN),
              eN = this.value,
              tN = nN.value;
            return nN.isSmall ? eN == tN ? 0 : eN > tN ? 1 : -1 : eN < 0 !== nN.sign ? eN < 0 ? -1 : 1 : eN < 0 ? 1 : -1
          }, FN.prototype.compareTo = FN.prototype.compare, fN.prototype.compare = function(NN) {
            if (NN === 1 / 0) return -1;
            if (NN === -1 / 0) return 1;
            var nN = this.value,
              eN = zN(NN).value;
            return nN === eN ? 0 : nN > eN ? 1 : -1
          }, fN.prototype.compareTo = fN.prototype.compare, HN.prototype.equals = function(NN) {
            return 0 === this.compare(NN)
          }, fN.prototype.eq = fN.prototype.equals = FN.prototype.eq = FN.prototype.equals = HN.prototype.eq = HN.prototype.equals, HN.prototype.notEquals = function(NN) {
            return 0 !== this.compare(NN)
          }, fN.prototype.neq = fN.prototype.notEquals = FN.prototype.neq = FN.prototype.notEquals = HN.prototype.neq = HN.prototype.notEquals, HN.prototype.greater = function(NN) {
            return this.compare(NN) > 0
          }, fN.prototype.gt = fN.prototype.greater = FN.prototype.gt = FN.prototype.greater = HN.prototype.gt = HN.prototype.greater, HN.prototype.lesser = function(NN) {
            return this.compare(NN) < 0
          }, fN.prototype.lt = fN.prototype.lesser = FN.prototype.lt = FN.prototype.lesser = HN.prototype.lt = HN.prototype.lesser, HN.prototype.greaterOrEquals = function(NN) {
            return this.compare(NN) >= 0
          }, fN.prototype.geq = fN.prototype.greaterOrEquals = FN.prototype.geq = FN.prototype.greaterOrEquals = HN.prototype.geq = HN.prototype.greaterOrEquals, HN.prototype.lesserOrEquals = function(NN) {
            return this.compare(NN) <= 0
          }, fN.prototype.leq = fN.prototype.lesserOrEquals = FN.prototype.leq = FN.prototype.lesserOrEquals = HN.prototype.leq = HN.prototype.lesserOrEquals, HN.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, FN.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, fN.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, HN.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, FN.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, fN.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, HN.prototype.isPositive = function() {
            return !this.sign
          }, FN.prototype.isPositive = function() {
            return this.value > 0
          }, fN.prototype.isPositive = FN.prototype.isPositive, HN.prototype.isNegative = function() {
            return this.sign
          }, FN.prototype.isNegative = function() {
            return this.value < 0
          }, fN.prototype.isNegative = FN.prototype.isNegative, HN.prototype.isUnit = function() {
            return !1
          }, FN.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, fN.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, HN.prototype.isZero = function() {
            return !1
          }, FN.prototype.isZero = function() {
            return 0 === this.value
          }, fN.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, HN.prototype.isDivisibleBy = function(NN) {
            var nN = zN(NN);
            return !nN.isZero() && (!!nN.isUnit() || (0 === nN.compareAbs(2) ? this.isEven() : this.mod(nN).isZero()))
          }, fN.prototype.isDivisibleBy = FN.prototype.isDivisibleBy = HN.prototype.isDivisibleBy, HN.prototype.isPrime = function(eN) {
            var tN = yN(this);
            if (tN !== NN) return tN;
            var ON = this.abs(),
              VN = ON.bitLength();
            if (VN <= 64) return CN(ON, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var uN = Math.log(2) * VN.toJSNumber(), KN = Math.ceil(!0 === eN ? 2 * Math.pow(uN, 2) : uN), HN = [], FN = 0; FN < KN; FN++) HN.push(nN(FN + 2));
            return CN(ON, HN)
          }, fN.prototype.isPrime = FN.prototype.isPrime = HN.prototype.isPrime, HN.prototype.isProbablePrime = function(eN, tN) {
            var ON = yN(this);
            if (ON !== NN) return ON;
            for (var VN = this.abs(), uN = eN === NN ? 5 : eN, KN = [], HN = 0; HN < uN; HN++) KN.push(nN.randBetween(2, VN.minus(2), tN));
            return CN(VN, KN)
          }, fN.prototype.isProbablePrime = FN.prototype.isProbablePrime = HN.prototype.isProbablePrime, HN.prototype.modInv = function(NN) {
            for (var eN, tN, ON, VN = nN.zero, uN = nN.one, KN = zN(NN), HN = this.abs(); !HN.isZero();) eN = KN.divide(HN), tN = VN, ON = KN, VN = uN, KN = HN, uN = tN.subtract(eN.multiply(uN)), HN = ON.subtract(eN.multiply(HN));
            if (!KN.isUnit()) throw new Error(this.toString() + " and " + NN.toString() + " are not co-prime");
            return -1 === VN.compare(0) && (VN = VN.add(NN)), this.isNegative() ? VN.TT() : VN
          }, fN.prototype.modInv = FN.prototype.modInv = HN.prototype.modInv, HN.prototype.next = function() {
            var NN = this.value;
            return this.sign ? gN(NN, 1, this.sign) : new HN(XN(NN, 1), this.sign)
          }, FN.prototype.next = function() {
            var NN = this.value;
            return NN + 1 < tN ? new FN(NN + 1) : new HN(ON, !1)
          }, fN.prototype.next = function() {
            return new fN(this.value + BigInt(1))
          }, HN.prototype.prev = function() {
            var NN = this.value;
            return this.sign ? new HN(XN(NN, 1), !0) : gN(NN, 1, this.sign)
          }, FN.prototype.prev = function() {
            var NN = this.value;
            return NN - 1 > -tN ? new FN(NN - 1) : new HN(ON, !0)
          }, fN.prototype.prev = function() {
            return new fN(this.value - BigInt(1))
          };
          for (var MN = [1]; 2 * MN[MN.length - 1] <= eN;) MN.push(2 * MN[MN.length - 1]);
          var DN = MN.length,
            pN = MN[DN - 1];

          function vN(NN) {
            return Math.abs(NN) <= eN
          }

          function IN(NN, eN, tN) {
            eN = zN(eN);
            for (var ON = NN.isNegative(), VN = eN.isNegative(), uN = ON ? NN.not() : NN, KN = VN ? eN.not() : eN, HN = 0, FN = 0, fN = null, rN = null, dN = []; !uN.isZero() || !KN.isZero();) HN = (fN = cN(uN, pN))[1].toJSNumber(), ON && (HN = pN - 1 - HN), FN = (rN = cN(KN, pN))[1].toJSNumber(), VN && (FN = pN - 1 - FN), uN = fN[0], KN = rN[0], dN.push(tN(HN, FN));
            for (var LN = 0 !== tN(ON ? 1 : 0, VN ? 1 : 0) ? nN(-1) : nN(0), BN = dN.length - 1; BN >= 0; BN -= 1) LN = LN.multiply(pN).add(nN(dN[BN]));
            return LN
          }
          HN.prototype.shiftLeft = function(NN) {
            var nN = zN(NN).toJSNumber();
            if (!vN(nN)) throw new Error(String(nN) + " is too large for shifting.");
            if (nN < 0) return this.shiftRight(-nN);
            var eN = this;
            if (eN.isZero()) return eN;
            for (; nN >= DN;) eN = eN.multiply(pN), nN -= DN - 1;
            return eN.multiply(MN[nN])
          }, fN.prototype.shiftLeft = FN.prototype.shiftLeft = HN.prototype.shiftLeft, HN.prototype.shiftRight = function(NN) {
            var nN, eN = zN(NN).toJSNumber();
            if (!vN(eN)) throw new Error(String(eN) + " is too large for shifting.");
            if (eN < 0) return this.shiftLeft(-eN);
            for (var tN = this; eN >= DN;) {
              if (tN.isZero() || tN.isNegative() && tN.isUnit()) return tN;
              tN = (nN = cN(tN, pN))[1].isNegative() ? nN[0].prev() : nN[0], eN -= DN - 1
            }
            return (nN = cN(tN, MN[eN]))[1].isNegative() ? nN[0].prev() : nN[0]
          }, fN.prototype.shiftRight = FN.prototype.shiftRight = HN.prototype.shiftRight, HN.prototype.not = function() {
            return this.TT().prev()
          }, fN.prototype.not = FN.prototype.not = HN.prototype.not, HN.prototype.and = function(NN) {
            return IN(this, NN, (function(NN, nN) {
              return NN & nN
            }))
          }, fN.prototype.and = FN.prototype.and = HN.prototype.and, HN.prototype.or = function(NN) {
            return IN(this, NN, (function(NN, nN) {
              return NN | nN
            }))
          }, fN.prototype.or = FN.prototype.or = HN.prototype.or, HN.prototype.xor = function(NN) {
            return IN(this, NN, (function(NN, nN) {
              return NN ^ nN
            }))
          }, fN.prototype.xor = FN.prototype.xor = HN.prototype.xor;
          var SN = 1 << 30;

          function kN(NN) {
            var nN = NN.value,
              tN = "number" === typeof nN ? nN | SN : "bigint" === typeof nN ? nN | BigInt(SN) : nN[0] + nN[1] * eN | 1073758208;
            return tN & -tN
          }

          function UN(NN, eN) {
            if (eN.compareTo(NN) <= 0) {
              var tN = UN(NN, eN.square(eN)),
                ON = tN.p,
                VN = tN.e,
                uN = ON.multiply(eN);
              return uN.compareTo(NN) <= 0 ? {
                p: uN,
                e: 2 * VN + 1
              } : {
                p: ON,
                e: 2 * VN
              }
            }
            return {
              p: nN(1),
              e: 0
            }
          }

          function QN(NN, nN) {
            return NN = zN(NN), nN = zN(nN), NN.greater(nN) ? NN : nN
          }

          function lN(NN, nN) {
            return NN = zN(NN), nN = zN(nN), NN.lesser(nN) ? NN : nN
          }

          function xN(NN, nN) {
            if (NN = zN(NN).abs(), nN = zN(nN).abs(), NN.equals(nN)) return NN;
            if (NN.isZero()) return nN;
            if (nN.isZero()) return NN;
            for (var eN, tN, ON = KN[1]; NN.isEven() && nN.isEven();) eN = lN(kN(NN), kN(nN)), NN = NN.divide(eN), nN = nN.divide(eN), ON = ON.multiply(eN);
            for (; NN.isEven();) NN = NN.divide(kN(NN));
            do {
              for (; nN.isEven();) nN = nN.divide(kN(nN));
              NN.greater(nN) && (tN = nN, nN = NN, NN = tN), nN = nN.subtract(NN)
            } while (!nN.isZero());
            return ON.isUnit() ? NN : NN.multiply(ON)
          }
          HN.prototype.bitLength = function() {
            var NN = this;
            return NN.compareTo(nN(0)) < 0 && (NN = NN.TT().subtract(nN(1))), 0 === NN.compareTo(nN(0)) ? nN(0) : nN(UN(NN, nN(2)).e).add(nN(1))
          }, fN.prototype.bitLength = FN.prototype.bitLength = HN.prototype.bitLength;
          var aN = function(NN, nN, eN, tN) {
            eN = eN || VN, NN = String(NN), tN || (NN = NN.toLowerCase(), eN = eN.toLowerCase());
            var ON, uN = NN.length,
              KN = Math.abs(nN),
              HN = {};
            for (ON = 0; ON < eN.length; ON++) HN[eN[ON]] = ON;
            for (ON = 0; ON < uN; ON++)
              if ("-" !== (rN = NN[ON]) && rN in HN && HN[rN] >= KN) {
                if ("1" === rN && 1 === KN) continue;
                throw new Error(rN + " is not a valid digit in base " + nN + ".")
              } nN = zN(nN);
            var FN = [],
              fN = "-" === NN[0];
            for (ON = fN ? 1 : 0; ON < NN.length; ON++) {
              var rN;
              if ((rN = NN[ON]) in HN) FN.push(zN(HN[rN]));
              else {
                if ("<" !== rN) throw new Error(rN + " is not a valid character");
                var dN = ON;
                do {
                  ON++
                } while (">" !== NN[ON] && ON < NN.length);
                FN.push(zN(NN.slice(dN + 1, ON)))
              }
            }
            return PN(FN, nN, fN)
          };

          function PN(NN, nN, eN) {
            var tN, ON = KN[0],
              VN = KN[1];
            for (tN = NN.length - 1; tN >= 0; tN--) ON = ON.add(NN[tN].times(VN)), VN = VN.times(nN);
            return eN ? ON.TT() : ON
          }

          function EN(NN, eN) {
            if ((eN = nN(eN)).isZero()) {
              if (NN.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (eN.equals(-1)) {
              if (NN.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (NN.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-NN.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var tN = Array.apply(null, Array(NN.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return tN.unshift([1]), {
                value: [].concat.apply([], tN),
                isNegative: !1
              }
            }
            var ON = !1;
            if (NN.isNegative() && eN.isPositive() && (ON = !0, NN = NN.abs()), eN.isUnit()) return NN.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(NN.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: ON
            };
            for (var VN, uN = [], KN = NN; KN.isNegative() || KN.compareAbs(eN) >= 0;) {
              VN = KN.divmod(eN), KN = VN.quotient;
              var HN = VN.remainder;
              HN.isNegative() && (HN = eN.minus(HN).abs(), KN = KN.next()), uN.push(HN.toJSNumber())
            }
            return uN.push(KN.toJSNumber()), {
              value: uN.reverse(),
              isNegative: ON
            }
          }

          function mN(NN, nN, eN) {
            var tN = EN(NN, nN);
            return (tN.isNegative ? "-" : "") + tN.value.map((function(NN) {
              return function(NN, nN) {
                return NN < (nN = nN || VN).length ? nN[NN] : "<" + NN + ">"
              }(NN, eN)
            })).join("")
          }

          function WN(NN) {
            if (rN(+NN)) {
              var nN = +NN;
              if (nN === TN(nN)) return uN ? new fN(BigInt(nN)) : new FN(nN);
              throw new Error("Invalid integer: " + NN)
            }
            var eN = "-" === NN[0];
            eN && (NN = NN.slice(1));
            var tN = NN.split(/e/i);
            if (tN.length > 2) throw new Error("Invalid integer: " + tN.join("e"));
            if (2 === tN.length) {
              var ON = tN[1];
              if ("+" === ON[0] && (ON = ON.slice(1)), (ON = +ON) !== TN(ON) || !rN(ON)) throw new Error("Invalid integer: " + ON + " is not a valid exponent.");
              var VN = tN[0],
                KN = VN.indexOf(".");
              if (KN >= 0 && (ON -= VN.length - KN - 1, VN = VN.slice(0, KN) + VN.slice(KN + 1)), ON < 0) throw new Error("Cannot include negative exponent part for integers");
              NN = VN += new Array(ON + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(NN)) throw new Error("Invalid integer: " + NN);
            if (uN) return new fN(BigInt(eN ? "-" + NN : NN));
            for (var dN = [], LN = NN.length, jN = LN - 7; LN > 0;) dN.push(+NN.slice(jN, LN)), (jN -= 7) < 0 && (jN = 0), LN -= 7;
            return BN(dN), new HN(dN, eN)
          }

          function zN(NN) {
            return "number" === typeof NN ? function(NN) {
              if (uN) return new fN(BigInt(NN));
              if (rN(NN)) {
                if (NN !== TN(NN)) throw new Error(NN + " is not an integer.");
                return new FN(NN)
              }
              return WN(NN.toString())
            }(NN) : "string" === typeof NN ? WN(NN) : "bigint" === typeof NN ? new fN(NN) : NN
          }
          HN.prototype.toArray = function(NN) {
            return EN(this, NN)
          }, FN.prototype.toArray = function(NN) {
            return EN(this, NN)
          }, fN.prototype.toArray = function(NN) {
            return EN(this, NN)
          }, HN.prototype.toString = function(nN, eN) {
            if (nN === NN && (nN = 10), 10 !== nN || eN) return mN(this, nN, eN);
            for (var tN, ON = this.value, VN = ON.length, uN = String(ON[--VN]); --VN >= 0;) tN = String(ON[VN]), uN += "0000000".slice(tN.length) + tN;
            return (this.sign ? "-" : "") + uN
          }, FN.prototype.toString = function(nN, eN) {
            return nN === NN && (nN = 10), 10 != nN || eN ? mN(this, nN, eN) : String(this.value)
          }, fN.prototype.toString = FN.prototype.toString, fN.prototype.toJSON = HN.prototype.toJSON = FN.prototype.toJSON = function() {
            return this.toString()
          }, HN.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, HN.prototype.toJSNumber = HN.prototype.valueOf, FN.prototype.valueOf = function() {
            return this.value
          }, FN.prototype.toJSNumber = FN.prototype.valueOf, fN.prototype.valueOf = fN.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var qN = 0; qN < 1e3; qN++) KN[qN] = zN(qN), qN > 0 && (KN[-qN] = zN(-qN));
          return KN.one = KN[1], KN.zero = KN[0], KN.minusOne = KN[-1], KN.max = QN, KN.min = lN, KN.gcd = xN, KN.lcm = function(NN, nN) {
            return NN = zN(NN).abs(), nN = zN(nN).abs(), NN.divide(xN(NN, nN)).multiply(nN)
          }, KN.isInstance = function(NN) {
            return NN instanceof HN || NN instanceof FN || NN instanceof fN
          }, KN.randBetween = function(NN, nN, tN) {
            NN = zN(NN), nN = zN(nN);
            var ON = tN || Math.random,
              VN = lN(NN, nN),
              uN = QN(NN, nN).subtract(VN).add(1);
            if (uN.isSmall) return VN.add(Math.floor(ON() * uN));
            for (var HN = EN(uN, eN).value, FN = [], fN = !0, rN = 0; rN < HN.length; rN++) {
              var dN = fN ? HN[rN] + (rN + 1 < HN.length ? HN[rN + 1] / eN : 0) : eN,
                LN = TN(ON() * dN);
              FN.push(LN), LN < HN[rN] && (fN = !1)
            }
            return VN.add(KN.Br(FN, eN, !1))
          }, KN.Br = function(NN, nN, eN) {
            return PN(NN.map(zN), zN(nN || 10), eN)
          }, KN
        }();
        NN.hasOwnProperty("exports") && (NN.exports = nN)
      }(ve)), ve.exports),
      Se = VN(Ie);

    function ke(NN, nN, eN) {
      let tN = 0;
      for (let ON = 0; ON < eN; ON++) {
        const eN = NN[nN + ON];
        if (void 0 === eN) break;
        tN += eN * 16 ** ON
      }
      return tN
    }

    function Ue(NN) {
      const nN = [];
      for (let eN = 0; eN < NN.length; eN++) {
        let tN = Number(NN[eN]);
        for (let NN = 0; tN || NN < nN.length; NN++) tN += 10 * (nN[NN] || 0), nN[NN] = tN % 16, tN = (tN - nN[NN]) / 16
      }
      return nN
    }
    class Qe {
      static fromString(NN) {
        return new Qe(function(NN) {
          const nN = Ue(NN),
            eN = Array(4);
          for (let tN = 0; tN < 4; tN++) eN[3 - tN] = ke(nN, 4 * tN, 4);
          return eN
        }(NN), NN)
      }
      static fromBit(NN) {
        const nN = Array(4),
          eN = Math.floor(NN / 16);
        for (let tN = 0; tN < 4; tN++) nN[3 - tN] = tN === eN ? 1 << NN - 16 * eN : 0;
        return new Qe(nN)
      }
      constructor(NN, nN) {
        this.parts = NN, this.str = nN
      }
      and(NN) {
        let {
          parts: nN
        } = NN;
        return new Qe(this.parts.map(((NN, eN) => NN & nN[eN])))
      }
      or(NN) {
        let {
          parts: nN
        } = NN;
        return new Qe(this.parts.map(((NN, eN) => NN | nN[eN])))
      }
      xor(NN) {
        let {
          parts: nN
        } = NN;
        return new Qe(this.parts.map(((NN, eN) => NN ^ nN[eN])))
      }
      not() {
        return new Qe(this.parts.map((NN => ~NN)))
      }
      equals(NN) {
        let {
          parts: nN
        } = NN;
        return this.parts.every(((NN, eN) => NN === nN[eN]))
      }
      toString() {
        if (null != this.str) return this.str;
        const NN = new Array(16);
        return this.parts.forEach(((nN, eN) => {
          const tN = Ue(nN.toString());
          for (let ON = 0; ON < 4; ON++) NN[ON + 4 * eN] = tN[3 - ON] || 0
        })), this.str = Se.Br(NN, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const le = function() {
      try {
        return BigInt, !0
      } catch (NN) {
        return !1
      }
    }();
    le && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const xe = {},
      ae = le ? function(NN) {
        return BigInt(NN)
      } : function(NN) {
        return NN instanceof Qe ? NN : ("number" === typeof NN && (NN = NN.toString()), null != xe[NN] || (xe[NN] = Qe.fromString(NN)), xe[NN])
      },
      Pe = ae(0),
      Ee = le ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe)
      } : function() {
        let NN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe).and(NN)
      },
      me = le ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe)
      } : function() {
        let NN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe).or(NN)
      },
      We = le ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe)
      } : function() {
        let NN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe).xor(NN)
      },
      ze = le ? function(NN, nN) {
        return NN === nN
      } : function(NN, nN) {
        return null == NN || null == nN ? NN == nN : NN.equals(nN)
      };
    var qe, Ae, Nt, nt, et = {
      combine: function() {
        let NN = arguments.length <= 0 ? void 0 : arguments[0];
        for (let nN = 1; nN < arguments.length; nN++) NN = me(NN, nN < 0 || arguments.length <= nN ? void 0 : arguments[nN]);
        return NN
      },
      add: function(NN, nN) {
        return nN === Pe ? NN : me(NN, nN)
      },
      remove: function(NN, nN) {
        return nN === Pe ? NN : We(NN, Ee(NN, nN))
      },
      filter: Ee,
      invert: le ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe).not()
      },
      has: function(NN, nN) {
        return ze(Ee(NN, nN), nN)
      },
      hasAny: function(NN, nN) {
        return !ze(Ee(NN, nN), Pe)
      },
      equals: ze,
      deserialize: ae,
      getFlag: le ? function(NN) {
        return BigInt(1) << BigInt(NN)
      } : function(NN) {
        return Qe.fromBit(NN)
      }
    };
    ! function(NN) {
      NN[NN.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", NN[NN.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", NN[NN.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", NN[NN.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", NN[NN.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", NN[NN.RATELIMITED = 4002] = "RATELIMITED", NN[NN.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", NN[NN.INVALID_VERSION = 4004] = "INVALID_VERSION", NN[NN.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(qe || (qe = {})),
    function(NN) {
      NN[NN.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", NN[NN.INVALID_COMMAND = 4002] = "INVALID_COMMAND", NN[NN.INVALID_GUILD = 4003] = "INVALID_GUILD", NN[NN.INVALID_EVENT = 4004] = "INVALID_EVENT", NN[NN.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", NN[NN.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", NN[NN.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", NN[NN.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", NN[NN.INVALID_TOKEN = 4009] = "INVALID_TOKEN", NN[NN.INVALID_USER = 4010] = "INVALID_USER"
    }(Ae || (Ae = {})),
    function(NN) {
      NN.LANDSCAPE = "landscape", NN.PORTRAIT = "portrait"
    }(Nt || (Nt = {})),
    function(NN) {
      NN.MOBILE = "mobile", NN.DESKTOP = "desktop"
    }(nt || (nt = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: et.getFlag(0),
      KICK_MEMBERS: et.getFlag(1),
      BAN_MEMBERS: et.getFlag(2),
      ADMINISTRATOR: et.getFlag(3),
      MANAGE_CHANNELS: et.getFlag(4),
      MANAGE_GUILD: et.getFlag(5),
      ADD_REACTIONS: et.getFlag(6),
      VIEW_AUDIT_LOG: et.getFlag(7),
      PRIORITY_SPEAKER: et.getFlag(8),
      STREAM: et.getFlag(9),
      VIEW_CHANNEL: et.getFlag(10),
      SEND_MESSAGES: et.getFlag(11),
      SEND_TTS_MESSAGES: et.getFlag(12),
      MANAGE_MESSAGES: et.getFlag(13),
      EMBED_LINKS: et.getFlag(14),
      ATTACH_FILES: et.getFlag(15),
      READ_MESSAGE_HISTORY: et.getFlag(16),
      MENTION_EVERYONE: et.getFlag(17),
      USE_EXTERNAL_EMOJIS: et.getFlag(18),
      VIEW_GUILD_INSIGHTS: et.getFlag(19),
      CONNECT: et.getFlag(20),
      SPEAK: et.getFlag(21),
      MUTE_MEMBERS: et.getFlag(22),
      DEAFEN_MEMBERS: et.getFlag(23),
      MOVE_MEMBERS: et.getFlag(24),
      USE_VAD: et.getFlag(25),
      CHANGE_NICKNAME: et.getFlag(26),
      MANAGE_NICKNAMES: et.getFlag(27),
      MANAGE_ROLES: et.getFlag(28),
      MANAGE_WEBHOOKS: et.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: et.getFlag(30),
      USE_APPLICATION_COMMANDS: et.getFlag(31),
      REQUEST_TO_SPEAK: et.getFlag(32),
      MANAGE_EVENTS: et.getFlag(33),
      MANAGE_THREADS: et.getFlag(34),
      CREATE_PUBLIC_THREADS: et.getFlag(35),
      CREATE_PRIVATE_THREADS: et.getFlag(36),
      USE_EXTERNAL_STICKERS: et.getFlag(37),
      SEND_MESSAGES_IN_THREADS: et.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: et.getFlag(39),
      MODERATE_MEMBERS: et.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: et.getFlag(41),
      USE_SOUNDBOARD: et.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: et.getFlag(43),
      CREATE_EVENTS: et.getFlag(44),
      USE_EXTERNAL_SOUNDS: et.getFlag(45),
      SEND_VOICE_MESSAGES: et.getFlag(46),
      SEND_POLLS: et.getFlag(49),
      USE_EXTERNAL_APPS: et.getFlag(50)
    });

    function tt(NN) {
      return oe((nN => {
        var eN;
        const [tN] = null !== (eN = Object.entries(NN).find((NN => {
          let [, eN] = NN;
          return eN === nN
        }))) && void 0 !== eN ? eN : [];
        return null != nN && void 0 === tN ? NN.UNHANDLED : nN
      }), qn().or(An()))
    }

    function Ot(NN) {
      const nN = mn().transform((nN => {
        const eN = NN.safeParse(nN);
        return eN.success ? eN.data : NN._def.defaultValue()
      }));
      return nN.overlayType = NN, nN
    }
    const Vt = pe.object({
        image_url: pe.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      ut = pe.object({
        mediaUrl: pe.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Kt = pe.object({
        access_token: pe.union([pe.string(), pe.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      Ht = pe.object({
        access_token: pe.string(),
        user: pe.object({
          username: pe.string(),
          discriminator: pe.string(),
          id: pe.string(),
          avatar: pe.union([pe.string(), pe.null()]).optional(),
          public_flags: pe.number(),
          global_name: pe.union([pe.string(), pe.null()]).optional()
        }),
        scopes: pe.array(Ot(pe.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(pe.literal(-1)).default(-1))),
        expires: pe.string(),
        application: pe.object({
          description: pe.string(),
          icon: pe.union([pe.string(), pe.null()]).optional(),
          id: pe.string(),
          rpc_origins: pe.array(pe.string()).optional(),
          name: pe.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Ft = pe.object({
        participants: pe.array(pe.object({
          id: pe.string(),
          username: pe.string(),
          global_name: pe.union([pe.string(), pe.null()]).optional(),
          discriminator: pe.string(),
          avatar: pe.union([pe.string(), pe.null()]).optional(),
          flags: pe.number(),
          bot: pe.boolean(),
          avatar_decoration_data: pe.union([pe.object({
            asset: pe.union([pe.string(), pe.null()]).optional(),
            skuId: pe.string().optional(),
            expiresAt: pe.number().optional()
          }), pe.null()]).optional(),
          premium_type: pe.union([pe.number(), pe.null()]).optional(),
          nickname: pe.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      ft = pe.object({
        command: pe.string(),
        options: pe.array(pe.object({
          name: pe.string(),
          value: pe.string()
        })).optional(),
        content: pe.string().max(2e3).optional(),
        require_launch_channel: pe.boolean().optional(),
        preview_image: pe.object({
          height: pe.number(),
          url: pe.string(),
          width: pe.number()
        }).optional(),
        components: pe.array(pe.object({
          type: pe.literal(1),
          components: pe.array(pe.object({
            type: pe.literal(2),
            style: pe.number().gte(1).lte(5),
            label: pe.string().max(80).optional(),
            custom_id: pe.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: pe.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      rt = pe.object({
        success: pe.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      dt = pe.object({
        custom_id: pe.string().max(64).optional(),
        message: pe.string().max(1e3),
        link_id: pe.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Lt = pe.object({
        success: pe.boolean(),
        didCopyLink: pe.boolean(),
        didSendMessage: pe.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Bt = pe.object({
        relationships: pe.array(pe.object({
          type: pe.number(),
          user: pe.object({
            id: pe.string(),
            username: pe.string(),
            global_name: pe.union([pe.string(), pe.null()]).optional(),
            discriminator: pe.string(),
            avatar: pe.union([pe.string(), pe.null()]).optional(),
            flags: pe.number(),
            bot: pe.boolean(),
            avatar_decoration_data: pe.union([pe.object({
              asset: pe.union([pe.string(), pe.null()]).optional(),
              skuId: pe.string().optional(),
              expiresAt: pe.number().optional()
            }), pe.null()]).optional(),
            premium_type: pe.union([pe.number(), pe.null()]).optional()
          }),
          presence: pe.object({
            status: pe.string(),
            activity: pe.union([pe.object({
              session_id: pe.string().optional(),
              type: pe.number().optional(),
              name: pe.string(),
              url: pe.union([pe.string(), pe.null()]).optional(),
              application_id: pe.string().optional(),
              status_display_type: pe.number().optional(),
              state: pe.string().optional(),
              state_url: pe.string().optional(),
              details: pe.string().optional(),
              details_url: pe.string().optional(),
              emoji: pe.union([pe.object({
                name: pe.string(),
                id: pe.union([pe.string(), pe.null()]).optional(),
                animated: pe.union([pe.boolean(), pe.null()]).optional()
              }), pe.null()]).optional(),
              assets: pe.object({
                large_image: pe.string().optional(),
                large_text: pe.string().optional(),
                large_url: pe.string().optional(),
                small_image: pe.string().optional(),
                small_text: pe.string().optional(),
                small_url: pe.string().optional()
              }).optional(),
              timestamps: pe.object({
                start: pe.number().optional(),
                end: pe.number().optional()
              }).optional(),
              party: pe.object({
                id: pe.string().optional(),
                size: pe.array(pe.number()).min(2).max(2).optional(),
                privacy: pe.number().optional()
              }).optional(),
              secrets: pe.object({
                match: pe.string().optional(),
                join: pe.string().optional()
              }).optional(),
              sync_id: pe.string().optional(),
              created_at: pe.number().optional(),
              instance: pe.boolean().optional(),
              flags: pe.number().optional(),
              metadata: pe.object({}).optional(),
              platform: pe.string().optional(),
              supported_platforms: pe.array(pe.string()).optional(),
              buttons: pe.array(pe.string()).optional(),
              hangStatus: pe.string().optional()
            }), pe.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      jt = pe.object({
        user_id: pe.string(),
        content: pe.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Tt = pe.object({
        id: pe.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ht = pe.union([pe.object({
        id: pe.string(),
        username: pe.string(),
        global_name: pe.union([pe.string(), pe.null()]).optional(),
        discriminator: pe.string(),
        avatar: pe.union([pe.string(), pe.null()]).optional(),
        flags: pe.number(),
        bot: pe.boolean(),
        avatar_decoration_data: pe.union([pe.object({
          asset: pe.union([pe.string(), pe.null()]).optional(),
          skuId: pe.string().optional(),
          expiresAt: pe.number().optional()
        }), pe.null()]).optional(),
        premium_type: pe.union([pe.number(), pe.null()]).optional()
      }), pe.null()]),
      Rt = pe.object({
        quest_id: pe.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Xt = pe.object({
        quest_id: pe.string(),
        is_enrolled: pe.boolean(),
        enrolled_at: pe.union([pe.string(), pe.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Yt = pe.object({
        quest_id: pe.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      gt = pe.object({
        success: pe.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Jt = pe.object({
        quest_id: pe.string(),
        enrolled_at: pe.union([pe.string(), pe.null()]).optional(),
        completed_at: pe.union([pe.string(), pe.null()]).optional(),
        external_cta_url: pe.string()
      }).describe('Response for "GET_QUEST" Command'),
      it = pe.object({
        ticket: pe.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var wt;
    ! function(NN) {
      NN.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", NN.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", NN.AUTHENTICATE = "AUTHENTICATE", NN.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", NN.SHARE_INTERACTION = "SHARE_INTERACTION", NN.SHARE_LINK = "SHARE_LINK", NN.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", NN.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", NN.GET_USER = "GET_USER", NN.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", NN.QUEST_START_TIMER = "QUEST_START_TIMER", NN.GET_QUEST = "GET_QUEST", NN.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(wt || (wt = {}));
    const Zt = pe.object({}).optional().nullable(),
      bt = pe.void(),
      Gt = {
        [wt.INITIATE_IMAGE_UPLOAD]: {
          request: bt,
          response: Vt
        },
        [wt.OPEN_SHARE_MOMENT_DIALOG]: {
          request: ut,
          response: Zt
        },
        [wt.AUTHENTICATE]: {
          request: Kt,
          response: Ht
        },
        [wt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: bt,
          response: Ft
        },
        [wt.SHARE_INTERACTION]: {
          request: ft,
          response: rt
        },
        [wt.SHARE_LINK]: {
          request: dt,
          response: Lt
        },
        [wt.GET_RELATIONSHIPS]: {
          request: bt,
          response: Bt
        },
        [wt.INVITE_USER_EMBEDDED]: {
          request: jt,
          response: Zt
        },
        [wt.GET_USER]: {
          request: Tt,
          response: ht
        },
        [wt.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Rt,
          response: Xt
        },
        [wt.QUEST_START_TIMER]: {
          request: Yt,
          response: gt
        },
        [wt.GET_QUEST]: {
          request: bt,
          response: Jt
        },
        [wt.REQUEST_PROXY_TICKET_REFRESH]: {
          request: bt,
          response: it
        }
      },
      st = "DISPATCH";
    var ct;
    ! function(NN) {
      NN.AUTHORIZE = "AUTHORIZE", NN.GET_GUILDS = "GET_GUILDS", NN.GET_GUILD = "GET_GUILD", NN.GET_CHANNEL = "GET_CHANNEL", NN.GET_CHANNELS = "GET_CHANNELS", NN.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", NN.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", NN.SUBSCRIBE = "SUBSCRIBE", NN.UNSUBSCRIBE = "UNSUBSCRIBE", NN.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", NN.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", NN.SET_ACTIVITY = "SET_ACTIVITY", NN.GET_SKUS = "GET_SKUS", NN.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", NN.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", NN.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", NN.START_PURCHASE = "START_PURCHASE", NN.SET_CONFIG = "SET_CONFIG", NN.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", NN.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", NN.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", NN.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", NN.CAPTURE_LOG = "CAPTURE_LOG", NN.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", NN.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", NN.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", NN.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", NN.AUTHENTICATE = "AUTHENTICATE", NN.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", NN.GET_QUEST = "GET_QUEST", NN.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", NN.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", NN.GET_USER = "GET_USER", NN.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", NN.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", NN.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", NN.QUEST_START_TIMER = "QUEST_START_TIMER", NN.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", NN.SHARE_INTERACTION = "SHARE_INTERACTION", NN.SHARE_LINK = "SHARE_LINK"
    }(ct || (ct = {}));
    const ot = de({
        cmd: qn(),
        data: He(),
        evt: ue(),
        nonce: qn()
      }).passthrough(),
      yt = (tt(Object.assign(Object.assign({}, Ht.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Bt.shape.relationships.element),
      Ct = de({
        id: qn(),
        username: qn(),
        discriminator: qn(),
        global_name: qn().optional().nullable(),
        avatar: qn().optional().nullable(),
        avatar_decoration_data: de({
          asset: qn(),
          sku_id: qn().optional()
        }).nullable(),
        bot: ee(),
        flags: An().optional().nullable(),
        premium_type: An().optional().nullable()
      }),
      Mt = de({
        user: Ct,
        nick: qn().optional().nullable(),
        roles: re(qn()),
        joined_at: qn(),
        deaf: ee(),
        mute: ee()
      }),
      Dt = de({
        user_id: qn(),
        nick: qn().optional().nullable(),
        guild_id: qn(),
        avatar: qn().optional().nullable(),
        avatar_decoration_data: de({
          asset: qn(),
          sku_id: qn().optional().nullable()
        }).optional().nullable(),
        color_string: qn().optional().nullable()
      }),
      pt = de({
        id: qn(),
        name: qn().optional().nullable(),
        roles: re(qn()).optional().nullable(),
        user: Ct.optional().nullable(),
        require_colons: ee().optional().nullable(),
        managed: ee().optional().nullable(),
        animated: ee().optional().nullable(),
        available: ee().optional().nullable()
      }),
      vt = de({
        mute: ee(),
        deaf: ee(),
        self_mute: ee(),
        self_deaf: ee(),
        suppress: ee()
      }),
      It = de({
        mute: ee(),
        nick: qn(),
        user: Ct,
        voice_state: vt,
        volume: An()
      }),
      St = tt({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      kt = de({
        name: qn(),
        type: An(),
        url: qn().optional().nullable(),
        created_at: An().optional().nullable(),
        timestamps: de({
          start: An(),
          end: An()
        }).partial().optional().nullable(),
        application_id: qn().optional().nullable(),
        details: qn().optional().nullable(),
        details_url: qn().url().optional().nullable(),
        state: qn().optional().nullable(),
        state_url: qn().url().optional().nullable(),
        emoji: pt.optional().nullable(),
        party: de({
          id: qn().optional().nullable(),
          size: re(An()).optional().nullable()
        }).optional().nullable(),
        assets: de({
          large_image: qn().nullable(),
          large_text: qn().nullable(),
          large_url: qn().url().optional().nullable(),
          small_image: qn().nullable(),
          small_text: qn().nullable(),
          small_url: qn().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: de({
          join: qn(),
          match: qn()
        }).partial().optional().nullable(),
        instance: ee().optional().nullable(),
        flags: An().optional().nullable()
      }),
      Ut = de({
        id: qn(),
        type: tt({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: qn(),
        deny: qn()
      }),
      Qt = {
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
      lt = de({
        id: qn(),
        type: tt(Qt),
        guild_id: qn().optional().nullable(),
        position: An().optional().nullable(),
        permission_overwrites: re(Ut).optional().nullable(),
        name: qn().optional().nullable(),
        topic: qn().optional().nullable(),
        nsfw: ee().optional().nullable(),
        last_message_id: qn().optional().nullable(),
        bitrate: An().optional().nullable(),
        user_limit: An().optional().nullable(),
        rate_limit_per_user: An().optional().nullable(),
        recipients: re(Ct).optional().nullable(),
        icon: qn().optional().nullable(),
        owner_id: qn().optional().nullable(),
        application_id: qn().optional().nullable(),
        parent_id: qn().optional().nullable(),
        last_pin_timestamp: qn().optional().nullable()
      }),
      xt = de({
        user: Ct,
        guild_id: qn(),
        status: St,
        activities: re(kt),
        client_status: de({
          desktop: St,
          mobile: St,
          web: St
        }).partial()
      }),
      Pt = de({
        id: qn(),
        name: qn(),
        color: An(),
        hoist: ee(),
        position: An(),
        permissions: qn(),
        managed: ee(),
        mentionable: ee()
      }),
      Et = (de({
        id: qn(),
        name: qn(),
        owner_id: qn(),
        icon: qn().nullable(),
        icon_hash: qn().optional().nullable(),
        splash: qn().nullable(),
        discovery_splash: qn().nullable(),
        owner: ee().optional().nullable(),
        permissions: qn().optional().nullable(),
        region: qn(),
        afk_channel_id: qn().nullable(),
        afk_timeout: An(),
        widget_enabled: ee().optional().nullable(),
        widget_channel_id: qn().optional().nullable(),
        verification_level: An(),
        default_message_notifications: An(),
        explicit_content_filter: An(),
        roles: re(Pt),
        emojis: re(pt),
        features: re(qn()),
        mfa_level: An(),
        application_id: qn().nullable(),
        system_channel_id: qn().nullable(),
        system_channel_flags: An(),
        rules_channel_id: qn().nullable(),
        joined_at: qn().optional().nullable(),
        large: ee().optional().nullable(),
        unavailable: ee().optional().nullable(),
        member_count: An().optional().nullable(),
        voice_states: re(vt).optional().nullable(),
        members: re(Mt).optional().nullable(),
        channels: re(lt).optional().nullable(),
        presences: re(xt).optional().nullable(),
        max_presences: An().optional().nullable(),
        max_members: An().optional().nullable(),
        vanity_url_code: qn().nullable(),
        description: qn().nullable(),
        banner: qn().nullable(),
        premium_tier: An(),
        premium_subscription_count: An().optional().nullable(),
        preferred_locale: qn(),
        public_updates_channel_id: qn().nullable(),
        max_video_channel_users: An().optional().nullable(),
        approximate_member_count: An().optional().nullable(),
        approximate_presence_count: An().optional().nullable()
      }), de({
        id: qn(),
        guild_id: qn(),
        type: An(),
        name: qn()
      })),
      mt = de({
        id: qn(),
        filename: qn(),
        size: An(),
        url: qn(),
        proxy_url: qn(),
        height: An().optional().nullable(),
        width: An().optional().nullable()
      }),
      Wt = de({
        text: qn(),
        icon_url: qn().optional().nullable(),
        proxy_icon_url: qn().optional().nullable()
      }),
      zt = de({
        url: qn().optional().nullable(),
        proxy_url: qn().optional().nullable(),
        height: An().optional().nullable(),
        width: An().optional().nullable()
      }),
      qt = zt.omit({
        proxy_url: !0
      }),
      At = de({
        name: qn().optional().nullable(),
        url: qn().optional().nullable()
      }),
      NO = de({
        name: qn().optional().nullable(),
        url: qn().optional().nullable(),
        icon_url: qn().optional().nullable(),
        proxy_icon_url: qn().optional().nullable()
      }),
      nO = de({
        name: qn(),
        value: qn(),
        inline: ee()
      }),
      eO = de({
        title: qn().optional().nullable(),
        type: qn().optional().nullable(),
        description: qn().optional().nullable(),
        url: qn().optional().nullable(),
        timestamp: qn().optional().nullable(),
        color: An().optional().nullable(),
        footer: Wt.optional().nullable(),
        image: zt.optional().nullable(),
        thumbnail: zt.optional().nullable(),
        video: qt.optional().nullable(),
        provider: At.optional().nullable(),
        author: NO.optional().nullable(),
        fields: re(nO).optional().nullable()
      }),
      tO = de({
        count: An(),
        me: ee(),
        emoji: pt
      }),
      OO = de({
        type: An(),
        party_id: qn().optional().nullable()
      }),
      VO = de({
        id: qn(),
        cover_image: qn().optional().nullable(),
        description: qn(),
        icon: qn().optional().nullable(),
        name: qn()
      }),
      uO = de({
        message_id: qn().optional().nullable(),
        channel_id: qn().optional().nullable(),
        guild_id: qn().optional().nullable()
      }),
      KO = de({
        id: qn(),
        channel_id: qn(),
        guild_id: qn().optional().nullable(),
        author: Ct.optional().nullable(),
        member: Mt.optional().nullable(),
        content: qn(),
        timestamp: qn(),
        edited_timestamp: qn().optional().nullable(),
        tts: ee(),
        mention_everyone: ee(),
        mentions: re(Ct),
        mention_roles: re(qn()),
        mention_channels: re(Et),
        attachments: re(mt),
        embeds: re(eO),
        reactions: re(tO).optional().nullable(),
        nonce: Be([qn(), An()]).optional().nullable(),
        pinned: ee(),
        webhook_id: qn().optional().nullable(),
        type: An(),
        activity: OO.optional().nullable(),
        application: VO.optional().nullable(),
        message_reference: uO.optional().nullable(),
        flags: An().optional().nullable(),
        stickers: re(He()).optional().nullable(),
        referenced_message: He().optional().nullable()
      }),
      HO = de({
        id: qn(),
        name: qn()
      }),
      FO = de({
        type: tt({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: An(),
        name: qn()
      }),
      fO = de({
        type: tt({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: ee(),
        threshold: An(),
        shortcut: re(FO),
        delay: An()
      }),
      rO = de({
        device_id: qn(),
        volume: An(),
        available_devices: re(HO)
      }),
      dO = (de({
        type: tt({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: qn(),
        vendor: de({
          name: qn(),
          url: qn()
        }),
        model: de({
          name: qn(),
          url: qn()
        }),
        related: re(qn()),
        echo_cancellation: ee().optional().nullable(),
        noise_suppression: ee().optional().nullable(),
        automatic_gain_control: ee().optional().nullable(),
        hardware_mute: ee().optional().nullable()
      }), de({
        id: qn(),
        name: qn(),
        type: tt({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: de({
          amount: An(),
          currency: qn()
        }),
        application_id: qn(),
        flags: An(),
        release_date: qn().nullable()
      })),
      LO = de({
        id: qn(),
        sku_id: qn(),
        application_id: qn(),
        user_id: qn(),
        gift_code_flags: An(),
        type: tt({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: qn().optional().nullable(),
        branches: re(qn()).optional().nullable(),
        starts_at: qn().optional().nullable(),
        ends_at: qn().optional().nullable(),
        parent_id: qn().optional().nullable(),
        consumed: ee().optional().nullable(),
        deleted: ee().optional().nullable(),
        gift_code_batch_id: qn().optional().nullable()
      }),
      BO = (tt({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), tt({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      jO = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      TO = (tt(jO), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      hO = (tt(TO), "ERROR");
    var RO;
    ! function(NN) {
      NN.READY = "READY", NN.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", NN.SPEAKING_START = "SPEAKING_START", NN.SPEAKING_STOP = "SPEAKING_STOP", NN.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", NN.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", NN.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", NN.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", NN.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", NN.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", NN.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", NN.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", NN.ACTIVITY_JOIN = "ACTIVITY_JOIN", NN.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(RO || (RO = {}));
    const XO = ot.extend({
        evt: Ze(RO),
        nonce: qn().nullable(),
        cmd: ie(st),
        data: de({}).passthrough()
      }),
      YO = ot.extend({
        evt: ie(hO),
        data: de({
          code: An(),
          message: qn().optional()
        }).passthrough(),
        cmd: Ze(ct),
        nonce: qn().nullable()
      }),
      gO = XO.extend({
        evt: qn()
      }),
      JO = Be([XO, gO, YO]);
    const iO = {
      [RO.READY]: {
        payload: XO.extend({
          evt: ie(RO.READY),
          data: de({
            v: An(),
            config: de({
              cdn_host: qn().optional(),
              api_endpoint: qn(),
              environment: qn()
            }),
            user: de({
              id: qn(),
              username: qn(),
              discriminator: qn(),
              avatar: qn().optional()
            }).optional()
          })
        })
      },
      [RO.VOICE_STATE_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.VOICE_STATE_UPDATE),
          data: It
        }),
        subscribeArgs: de({
          channel_id: qn()
        })
      },
      [RO.SPEAKING_START]: {
        payload: XO.extend({
          evt: ie(RO.SPEAKING_START),
          data: de({
            lobby_id: qn().optional(),
            channel_id: qn().optional(),
            user_id: qn()
          })
        }),
        subscribeArgs: de({
          lobby_id: qn().nullable().optional(),
          channel_id: qn().nullable().optional()
        })
      },
      [RO.SPEAKING_STOP]: {
        payload: XO.extend({
          evt: ie(RO.SPEAKING_STOP),
          data: de({
            lobby_id: qn().optional(),
            channel_id: qn().optional(),
            user_id: qn()
          })
        }),
        subscribeArgs: de({
          lobby_id: qn().nullable().optional(),
          channel_id: qn().nullable().optional()
        })
      },
      [RO.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: de({
            layout_mode: tt(TO)
          })
        })
      },
      [RO.ORIENTATION_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.ORIENTATION_UPDATE),
          data: de({
            screen_orientation: tt(jO),
            orientation: Ze(Nt)
          })
        })
      },
      [RO.CURRENT_USER_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.CURRENT_USER_UPDATE),
          data: Ct
        })
      },
      [RO.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.CURRENT_GUILD_MEMBER_UPDATE),
          data: Dt
        }),
        subscribeArgs: de({
          guild_id: qn()
        })
      },
      [RO.ENTITLEMENT_CREATE]: {
        payload: XO.extend({
          evt: ie(RO.ENTITLEMENT_CREATE),
          data: de({
            entitlement: LO
          })
        })
      },
      [RO.THERMAL_STATE_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.THERMAL_STATE_UPDATE),
          data: de({
            thermal_state: BO
          })
        })
      },
      [RO.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: de({
            participants: Ft.shape.participants
          })
        })
      },
      [RO.RELATIONSHIP_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.RELATIONSHIP_UPDATE),
          data: yt
        })
      },
      [RO.ACTIVITY_JOIN]: {
        payload: XO.extend({
          evt: ie(RO.ACTIVITY_JOIN),
          data: de({
            applicationId: qn(),
            secret: qn()
          })
        })
      },
      [RO.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: XO.extend({
          evt: ie(RO.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: de({
            quest_id: qn(),
            is_enrolled: ee(),
            enrolled_at: qn().date()
          })
        })
      }
    };
    const wO = de({}).nullable(),
      ZO = de({
        code: qn()
      }),
      bO = de({
        guilds: re(de({
          id: qn(),
          name: qn()
        }))
      }),
      GO = de({
        id: qn(),
        name: qn(),
        icon_url: qn().optional(),
        members: re(Mt)
      }),
      sO = de({
        id: qn(),
        type: tt(Qt),
        guild_id: qn().optional().nullable(),
        name: qn().optional().nullable(),
        topic: qn().optional().nullable(),
        bitrate: An().optional().nullable(),
        user_limit: An().optional().nullable(),
        position: An().optional().nullable(),
        voice_states: re(It),
        messages: re(KO)
      }),
      cO = de({
        channels: re(lt)
      }),
      oO = (sO.nullable(), sO.nullable()),
      yO = sO.nullable(),
      CO = (de({
        input: rO,
        output: rO,
        mode: fO,
        automatic_gain_control: ee(),
        echo_cancellation: ee(),
        noise_suppression: ee(),
        qos: ee(),
        silence_warning: ee(),
        deaf: ee(),
        mute: ee()
      }), de({
        evt: qn()
      })),
      MO = de({
        shortcut: FO
      }),
      DO = kt,
      pO = de({
        skus: re(dO)
      }),
      vO = de({
        entitlements: re(LO)
      }),
      IO = re(LO).nullable(),
      SO = de({
        use_interactive_pip: ee()
      }),
      kO = de({
        locale: qn()
      }),
      UO = de({
        enabled: ee()
      }),
      QO = de({
        permissions: ne().or(qn())
      }),
      lO = Ot(de({
        opened: ee().or(ue())
      }).default({
        opened: null
      })),
      xO = de({
        iosKeyboardResizesView: se(ee())
      }),
      aO = ot.extend({
        cmd: Ze(ct),
        evt: ue()
      });

    function PO(NN) {
      let {
        cmd: nN,
        data: eN
      } = NN;
      switch (nN) {
        case ct.AUTHORIZE:
          return ZO.parse(eN);
        case ct.CAPTURE_SHORTCUT:
          return MO.parse(eN);
        case ct.ENCOURAGE_HW_ACCELERATION:
          return UO.parse(eN);
        case ct.GET_CHANNEL:
          return sO.parse(eN);
        case ct.GET_CHANNELS:
          return cO.parse(eN);
        case ct.GET_CHANNEL_PERMISSIONS:
          return QO.parse(eN);
        case ct.GET_GUILD:
          return GO.parse(eN);
        case ct.GET_GUILDS:
          return bO.parse(eN);
        case ct.GET_PLATFORM_BEHAVIORS:
          return xO.parse(eN);
        case ct.GET_CHANNEL:
          return sO.parse(eN);
        case ct.SELECT_TEXT_CHANNEL:
          return yO.parse(eN);
        case ct.SELECT_VOICE_CHANNEL:
          return oO.parse(eN);
        case ct.SET_ACTIVITY:
          return DO.parse(eN);
        case ct.GET_SKUS_EMBEDDED:
          return pO.parse(eN);
        case ct.GET_ENTITLEMENTS_EMBEDDED:
          return vO.parse(eN);
        case ct.SET_CONFIG:
          return SO.parse(eN);
        case ct.START_PURCHASE:
          return IO.parse(eN);
        case ct.SUBSCRIBE:
        case ct.UNSUBSCRIBE:
          return CO.parse(eN);
        case ct.USER_SETTINGS_GET_LOCALE:
          return kO.parse(eN);
        case ct.OPEN_EXTERNAL_LINK:
          return lO.parse(eN);
        case ct.SET_ORIENTATION_LOCK_STATE:
        case ct.SET_CERTIFIED_DEVICES:
        case ct.SEND_ANALYTICS_EVENT:
        case ct.OPEN_INVITE_DIALOG:
        case ct.CAPTURE_LOG:
        case ct.GET_SKUS:
        case ct.GET_ENTITLEMENTS:
          return wO.parse(eN);
        case ct.AUTHENTICATE:
        case ct.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case ct.GET_QUEST:
        case ct.GET_QUEST_ENROLLMENT_STATUS:
        case ct.GET_RELATIONSHIPS:
        case ct.GET_USER:
        case ct.INITIATE_IMAGE_UPLOAD:
        case ct.INVITE_USER_EMBEDDED:
        case ct.OPEN_SHARE_MOMENT_DIALOG:
        case ct.QUEST_START_TIMER:
        case ct.REQUEST_PROXY_TICKET_REFRESH:
        case ct.SHARE_INTERACTION:
        case ct.SHARE_LINK:
          const {
            response: NN
          } = Gt[nN];
          return NN.parse(eN);
        default:
          ! function(NN, nN) {
            throw nN
          }(0, new Error(`Unrecognized command ${nN}`))
      }
    }
    de({
      frame_id: qn(),
      platform: Ze(nt).optional().nullable()
    }), de({
      v: ie(1),
      encoding: ie("json").optional(),
      client_id: qn(),
      frame_id: qn()
    });
    const EO = de({
        code: An(),
        message: qn().optional()
      }),
      mO = de({
        evt: qn().nullable(),
        nonce: qn().nullable(),
        data: He().nullable(),
        cmd: qn()
      }).passthrough();

    function WO(NN) {
      const nN = mO.parse(NN);
      return null != nN.evt ? nN.evt === hO ? YO.parse(nN) : function(NN) {
        const nN = NN.evt;
        if (!(nN in RO)) throw new Error(`Unrecognized event type ${NN.evt}`);
        return iO[nN].payload.parse(NN)
      }(JO.parse(nN)) : function(NN) {
        return Object.assign(Object.assign({}, NN), {
          data: PO(NN)
        })
      }(aO.passthrough().parse(nN))
    }

    function zO(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const ON = ot.extend({
        cmd: ie(nN),
        data: eN
      });
      return async eN => {
        const VN = await NN({
          cmd: nN,
          args: eN,
          transfer: tN(eN)
        });
        return ON.parse(VN).data
      }
    }

    function qO(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const eN = Gt[NN].response,
        tN = ot.extend({
          cmd: ie(NN),
          data: eN
        });
      return eN => async ON => {
        const VN = await eN({
          cmd: NN,
          args: ON,
          transfer: nN(ON)
        });
        return tN.parse(VN).data
      }
    }
    const AO = NN => zO(NN, ct.AUTHORIZE, ZO),
      NV = NN => zO(NN, ct.CAPTURE_LOG, wO),
      nV = NN => zO(NN, ct.ENCOURAGE_HW_ACCELERATION, UO),
      eV = NN => zO(NN, ct.GET_CHANNEL, sO),
      tV = NN => zO(NN, ct.GET_ENTITLEMENTS_EMBEDDED, vO),
      OV = NN => zO(NN, ct.GET_SKUS_EMBEDDED, pO),
      VV = NN => zO(NN, ct.GET_CHANNEL_PERMISSIONS, QO),
      uV = NN => zO(NN, ct.GET_PLATFORM_BEHAVIORS, xO),
      KV = NN => zO(NN, ct.OPEN_EXTERNAL_LINK, lO),
      HV = NN => zO(NN, ct.OPEN_INVITE_DIALOG, wO);
    kt.oL({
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
      type: kt.shape.type.optional(),
      instance: kt.shape.instance.optional()
    }).nullable();
    const FV = NN => zO(NN, ct.SET_ACTIVITY, DO),
      fV = NN => zO(NN, ct.SET_CONFIG, SO);
    const rV = NN => ({
        lock_state: NN.lock_state,
        picture_in_picture_lock_state: NN.picture_in_picture_lock_state
      }),
      dV = NN => function(NN) {
        let {
          sendCommand: nN,
          cmd: eN,
          response: tN,
          fallbackTransform: ON,
          transferTransform: VN = () => {}
        } = NN;
        const uN = ot.extend({
          cmd: ie(eN),
          data: tN
        });
        return async NN => {
          try {
            const tN = await nN({
              cmd: eN,
              args: NN,
              transfer: VN(NN)
            });
            return uN.parse(tN).data
          } catch (tN) {
            if (tN.code === Ae.INVALID_PAYLOAD) {
              const tN = ON(NN),
                KN = await nN({
                  cmd: eN,
                  args: tN,
                  transfer: VN(tN)
                });
              return uN.parse(KN).data
            }
            throw tN
          }
        }
      }({
        sendCommand: NN,
        cmd: ct.SET_ORIENTATION_LOCK_STATE,
        response: wO,
        fallbackTransform: rV
      }),
      LV = NN => zO(NN, ct.START_PURCHASE, IO),
      BV = NN => zO(NN, ct.USER_SETTINGS_GET_LOCALE, kO),
      jV = qO(wt.AUTHENTICATE),
      TV = qO(wt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      hV = qO(wt.GET_QUEST),
      RV = qO(wt.GET_QUEST_ENROLLMENT_STATUS),
      XV = qO(wt.GET_RELATIONSHIPS),
      YV = qO(wt.GET_USER),
      gV = qO(wt.INITIATE_IMAGE_UPLOAD),
      JV = qO(wt.INVITE_USER_EMBEDDED),
      iV = qO(wt.OPEN_SHARE_MOMENT_DIALOG),
      wV = qO(wt.QUEST_START_TIMER),
      ZV = qO(wt.REQUEST_PROXY_TICKET_REFRESH),
      bV = qO(wt.SHARE_INTERACTION),
      GV = qO(wt.SHARE_LINK);
    class sV extends Error {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(nN), this.code = NN, this.message = nN, this.name = "Discord SDK Error"
      }
    }
    const cV = ["log", "warn", "debug", "info", "error"];
    var oV = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let yV;
    const CV = new Uint8Array(16);
    const MV = [];
    for (let Ju = 0; Ju < 256; ++Ju) MV.push((Ju + 256).toString(16).slice(1));

    function DV(NN, nN, eN) {
      if (oV.randomUUID && !nN && !NN) return oV.randomUUID();
      const tN = (NN = NN || {}).random ?? NN.rng?.() ?? function() {
        if (!yV) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          yV = crypto.getRandomValues.bind(crypto)
        }
        return yV(CV)
      }();
      if (tN.length < 16) throw new Error("Random bytes length must be >= 16");
      return tN[6] = 15 & tN[6] | 64, tN[8] = 63 & tN[8] | 128,
        function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (MV[NN[nN + 0]] + MV[NN[nN + 1]] + MV[NN[nN + 2]] + MV[NN[nN + 3]] + "-" + MV[NN[nN + 4]] + MV[NN[nN + 5]] + "-" + MV[NN[nN + 6]] + MV[NN[nN + 7]] + "-" + MV[NN[nN + 8]] + MV[NN[nN + 9]] + "-" + MV[NN[nN + 10]] + MV[NN[nN + 11]] + MV[NN[nN + 12]] + MV[NN[nN + 13]] + MV[NN[nN + 14]] + MV[NN[nN + 15]]).toLowerCase()
        }(tN)
    }
    var pV;
    ! function(NN) {
      NN[NN.HANDSHAKE = 0] = "HANDSHAKE", NN[NN.FRAME = 1] = "FRAME", NN[NN.CLOSE = 2] = "CLOSE", NN[NN.HELLO = 3] = "HELLO"
    }(pV || (pV = {}));
    const vV = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class IV {
      getTransfer(NN) {
        var nN;
        switch (NN.cmd) {
          case ct.SUBSCRIBE:
          case ct.UNSUBSCRIBE:
            return;
          default:
            return null !== (nN = NN.transfer) && void 0 !== nN ? nN : void 0
        }
      }
      constructor(NN, nN) {
        var eN;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new rN, this.pendingCommands = new Map, this.sendCommand = NN => {
            var nN;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const eN = DV();
            null === (nN = this.source) || void 0 === nN || nN.postMessage([pV.FRAME, Object.assign(Object.assign({}, NN), {
              nonce: eN
            })], this.sourceOrigin, this.getTransfer(NN));
            return new Promise(((NN, nN) => {
              this.pendingCommands.set(eN, {
                resolve: NN,
                reject: nN
              })
            }))
          }, this.commands = (eN = this.sendCommand, {
            authorize: AO(eN),
            captureLog: NV(eN),
            encourageHardwareAcceleration: nV(eN),
            getChannel: eV(eN),
            getChannelPermissions: VV(eN),
            getEntitlements: tV(eN),
            getPlatformBehaviors: uV(eN),
            getSkus: OV(eN),
            openExternalLink: KV(eN),
            openInviteDialog: HV(eN),
            setActivity: FV(eN),
            setConfig: fV(eN),
            setOrientationLockState: dV(eN),
            startPurchase: LV(eN),
            userSettingsGetLocale: BV(eN),
            getInstanceConnectedParticipants: TV(eN),
            authenticate: jV(eN),
            getActivityInstanceConnectedParticipants: TV(eN),
            getQuest: hV(eN),
            getQuestEnrollmentStatus: RV(eN),
            getRelationships: XV(eN),
            getUser: YV(eN),
            initiateImageUpload: gV(eN),
            inviteUserEmbedded: JV(eN),
            openShareMomentDialog: iV(eN),
            questStartTimer: wV(eN),
            requestProxyTicketRefresh: ZV(eN),
            shareInteraction: bV(eN),
            shareLink: GV(eN)
          }), this.handleMessage = NN => {
            if (!vV.has(NN.origin)) return;
            const nN = NN.data;
            if (!Array.isArray(nN)) return;
            const [eN, tN] = nN;
            switch (eN) {
              case pV.HELLO:
                return;
              case pV.CLOSE:
                return this.handleClose(tN);
              case pV.HANDSHAKE:
                return this.handleHandshake();
              case pV.FRAME:
                return this.handleFrame(tN);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = NN, this.configuration = null !== nN && void 0 !== nN ? nN : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = nt.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const tN = new URLSearchParams(this._getSearch()),
          ON = tN.get("frame_id");
        if (!ON) throw new Error("frame_id query param is not defined");
        this.frameId = ON;
        const VN = tN.get("instance_id");
        if (!VN) throw new Error("instance_id query param is not defined");
        this.instanceId = VN;
        const uN = tN.get("platform");
        if (!uN) throw new Error("platform query param is not defined");
        if (uN !== nt.DESKTOP && uN !== nt.MOBILE) throw new Error(`Invalid query param "platform" of "${uN}". Valid values are "${nt.DESKTOP}" or "${nt.MOBILE}"`);
        this.platform = uN, this.customId = tN.get("custom_id"), this.referrerId = tN.get("referrer_id"), this.guildId = tN.get("guild_id"), this.channelId = tN.get("channel_id"), this.locationId = tN.get("location_id"), this.mobileAppVersion = tN.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var NN;
          return [null !== (NN = window.parent.opener) && void 0 !== NN ? NN : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(NN, nN) {
        var eN;
        window.removeEventListener("message", this.handleMessage);
        const tN = DV();
        null === (eN = this.source) || void 0 === eN || eN.postMessage([pV.CLOSE, {
          code: NN,
          message: nN,
          nonce: tN
        }], this.sourceOrigin)
      }
      async subscribe(NN, nN) {
        for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
        const [VN] = tN, uN = this.eventBus.listenerCount(NN), KN = this.eventBus.on(NN, nN);
        return Object.values(RO).includes(NN) && NN !== RO.READY && 0 === uN && await this.sendCommand({
          cmd: ct.SUBSCRIBE,
          args: VN,
          evt: NN
        }), KN
      }
      async unsubscribe(NN, nN) {
        for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
        const [VN] = tN;
        return NN !== RO.READY && 1 === this.eventBus.listenerCount(NN) && await this.sendCommand({
          cmd: ct.UNSUBSCRIBE,
          evt: NN,
          args: VN
        }), this.eventBus.off(NN, nN)
      }
      async ready() {
        this.isReady || await new Promise((NN => {
          this.eventBus.once(RO.READY, NN)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (NN) {
          return -1
        }
        return -1
      }
      handshake() {
        var NN;
        const nN = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          eN = this.parseMajorMobileVersion();
        (this.platform === nt.DESKTOP || eN >= 250) && (nN.sdk_version = this.sdkVersion), null === (NN = this.source) || void 0 === NN || NN.postMessage([pV.HANDSHAKE, nN], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(RO.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const NN = (NN, nN) => {
          this.commands.captureLog({
            level: NN,
            message: nN
          })
        };
        cV.forEach((nN => {
          ! function(NN, nN, eN) {
            const tN = NN[nN],
              ON = NN;
            tN && (NN[nN] = function() {
              const NN = [].slice.call(arguments),
                VN = "" + NN.join(" ");
              eN(nN, VN), tN.apply(ON, NN)
            })
          }(console, nN, NN)
        }))
      }
      handleClose(NN) {
        EO.parse(NN)
      }
      handleHandshake() {}
      handleFrame(NN) {
        var nN, eN;
        let tN;
        try {
          tN = WO(NN)
        } catch (ON) {
          return console.error("Failed to parse", NN), void console.error(ON)
        }
        if ("DISPATCH" === tN.cmd) this.eventBus.emit(tN.evt, tN.data);
        else {
          if (tN.evt === hO) {
            if (null != tN.nonce) return null === (nN = this.pendingCommands.get(tN.nonce)) || void 0 === nN || nN.reject(tN.data), void this.pendingCommands.delete(tN.nonce);
            this.eventBus.emit("error", new sV(tN.data.code, tN.data.message))
          }
          if (null == tN.nonce) return void console.error("Missing nonce", NN);
          null === (eN = this.pendingCommands.get(tN.nonce)) || void 0 === eN || eN.resolve(tN), this.pendingCommands.delete(tN.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var SV, kV = 1e9,
      UV = !0,
      QV = "[DecimalError] ",
      lV = QV + "Invalid argument: ",
      xV = QV + "Exponent out of range: ",
      aV = Math.floor,
      PV = Math.pow,
      EV = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      mV = 1e7,
      WV = 9007199254740991,
      zV = aV(1286742750677284.5),
      qV = {};

    function AV(NN, nN) {
      var eN, tN, ON, VN, uN, KN, HN, FN, fN = NN.constructor,
        rN = fN.precision;
      if (!NN.s || !nN.s) return nN.s || (nN = new fN(NN)), UV ? Fu(nN, rN) : nN;
      if (HN = NN.d, FN = nN.d, uN = NN.e, ON = nN.e, HN = HN.slice(), VN = uN - ON) {
        for (VN < 0 ? (tN = HN, VN = -VN, KN = FN.length) : (tN = FN, ON = uN, KN = HN.length), VN > (KN = (uN = Math.ceil(rN / 7)) > KN ? uN + 1 : KN + 1) && (VN = KN, tN.length = 1), tN.reverse(); VN--;) tN.push(0);
        tN.reverse()
      }
      for ((KN = HN.length) - (VN = FN.length) < 0 && (VN = KN, tN = FN, FN = HN, HN = tN), eN = 0; VN;) eN = (HN[--VN] = HN[VN] + FN[VN] + eN) / mV | 0, HN[VN] %= mV;
      for (eN && (HN.unshift(eN), ++ON), KN = HN.length; 0 == HN[--KN];) HN.pop();
      return nN.d = HN, nN.e = ON, UV ? Fu(nN, rN) : nN
    }

    function Nu(NN, nN, eN) {
      if (NN !== ~~NN || NN < nN || NN > eN) throw Error(lV + NN)
    }

    function nu(NN) {
      var nN, eN, tN, ON = NN.length - 1,
        VN = "",
        uN = NN[0];
      if (ON > 0) {
        for (VN += uN, nN = 1; nN < ON; nN++)(eN = 7 - (tN = NN[nN] + "").length) && (VN += uu(eN)), VN += tN;
        (eN = 7 - (tN = (uN = NN[nN]) + "").length) && (VN += uu(eN))
      } else if (0 === uN) return "0";
      for (; uN % 10 === 0;) uN /= 10;
      return VN + uN
    }
    qV.absoluteValue = qV.abs = function() {
      var NN = new this.constructor(this);
      return NN.s && (NN.s = 1), NN
    }, qV.comparedTo = qV.cmp = function(NN) {
      var nN, eN, tN, ON, VN = this;
      if (NN = new VN.constructor(NN), VN.s !== NN.s) return VN.s || -NN.s;
      if (VN.e !== NN.e) return VN.e > NN.e ^ VN.s < 0 ? 1 : -1;
      for (nN = 0, eN = (tN = VN.d.length) < (ON = NN.d.length) ? tN : ON; nN < eN; ++nN)
        if (VN.d[nN] !== NN.d[nN]) return VN.d[nN] > NN.d[nN] ^ VN.s < 0 ? 1 : -1;
      return tN === ON ? 0 : tN > ON ^ VN.s < 0 ? 1 : -1
    }, qV.decimalPlaces = qV.dp = function() {
      var NN = this,
        nN = NN.d.length - 1,
        eN = 7 * (nN - NN.e);
      if (nN = NN.d[nN])
        for (; nN % 10 == 0; nN /= 10) eN--;
      return eN < 0 ? 0 : eN
    }, qV.dividedBy = qV.div = function(NN) {
      return eu(this, new this.constructor(NN))
    }, qV.dividedToIntegerBy = qV.idiv = function(NN) {
      var nN = this.constructor;
      return Fu(eu(this, new nN(NN), 0, 1), nN.precision)
    }, qV.equals = qV.eq = function(NN) {
      return !this.cmp(NN)
    }, qV.exponent = function() {
      return Ou(this)
    }, qV.greaterThan = qV.gt = function(NN) {
      return this.cmp(NN) > 0
    }, qV.greaterThanOrEqualTo = qV.gte = function(NN) {
      return this.cmp(NN) >= 0
    }, qV.isInteger = qV.isint = function() {
      return this.e > this.d.length - 2
    }, qV.isNegative = qV.isneg = function() {
      return this.s < 0
    }, qV.isPositive = qV.ispos = function() {
      return this.s > 0
    }, qV.isZero = function() {
      return 0 === this.s
    }, qV.lessThan = qV.lt = function(NN) {
      return this.cmp(NN) < 0
    }, qV.lessThanOrEqualTo = qV.lte = function(NN) {
      return this.cmp(NN) < 1
    }, qV.logarithm = qV.log = function(NN) {
      var nN, eN = this,
        tN = eN.constructor,
        ON = tN.precision,
        VN = ON + 5;
      if (void 0 === NN) NN = new tN(10);
      else if ((NN = new tN(NN)).s < 1 || NN.eq(SV)) throw Error(QV + "NaN");
      if (eN.s < 1) throw Error(QV + (eN.s ? "NaN" : "-Infinity"));
      return eN.eq(SV) ? new tN(0) : (UV = !1, nN = eu(Ku(eN, VN), Ku(NN, VN), VN), UV = !0, Fu(nN, ON))
    }, qV.minus = qV.sub = function(NN) {
      var nN = this;
      return NN = new nN.constructor(NN), nN.s == NN.s ? fu(nN, NN) : AV(nN, (NN.s = -NN.s, NN))
    }, qV.modulo = qV.mod = function(NN) {
      var nN, eN = this,
        tN = eN.constructor,
        ON = tN.precision;
      if (!(NN = new tN(NN)).s) throw Error(QV + "NaN");
      return eN.s ? (UV = !1, nN = eu(eN, NN, 0, 1).times(NN), UV = !0, eN.minus(nN)) : Fu(new tN(eN), ON)
    }, qV.naturalExponential = qV.exp = function() {
      return tu(this)
    }, qV.naturalLogarithm = qV.ln = function() {
      return Ku(this)
    }, qV.negated = qV.neg = function() {
      var NN = new this.constructor(this);
      return NN.s = -NN.s || 0, NN
    }, qV.plus = qV.add = function(NN) {
      var nN = this;
      return NN = new nN.constructor(NN), nN.s == NN.s ? AV(nN, NN) : fu(nN, (NN.s = -NN.s, NN))
    }, qV.precision = qV.sd = function(NN) {
      var nN, eN, tN, ON = this;
      if (void 0 !== NN && NN !== !!NN && 1 !== NN && 0 !== NN) throw Error(lV + NN);
      if (nN = Ou(ON) + 1, eN = 7 * (tN = ON.d.length - 1) + 1, tN = ON.d[tN]) {
        for (; tN % 10 == 0; tN /= 10) eN--;
        for (tN = ON.d[0]; tN >= 10; tN /= 10) eN++
      }
      return NN && nN > eN ? nN : eN
    }, qV.squareRoot = qV.sqrt = function() {
      var NN, nN, eN, tN, ON, VN, uN, KN = this,
        HN = KN.constructor;
      if (KN.s < 1) {
        if (!KN.s) return new HN(0);
        throw Error(QV + "NaN")
      }
      for (NN = Ou(KN), UV = !1, 0 == (ON = Math.sqrt(+KN)) || ON == 1 / 0 ? (((nN = nu(KN.d)).length + NN) % 2 == 0 && (nN += "0"), ON = Math.sqrt(nN), NN = aV((NN + 1) / 2) - (NN < 0 || NN % 2), tN = new HN(nN = ON == 1 / 0 ? "5e" + NN : (nN = ON.toExponential()).slice(0, nN.indexOf("e") + 1) + NN)) : tN = new HN(ON.toString()), ON = uN = (eN = HN.precision) + 3;;)
        if (tN = (VN = tN).plus(eu(KN, VN, uN + 2)).times(.5), nu(VN.d).slice(0, uN) === (nN = nu(tN.d)).slice(0, uN)) {
          if (nN = nN.slice(uN - 3, uN + 1), ON == uN && "4999" == nN) {
            if (Fu(VN, eN + 1, 0), VN.times(VN).eq(KN)) {
              tN = VN;
              break
            }
          } else if ("9999" != nN) break;
          uN += 4
        } return UV = !0, Fu(tN, eN)
    }, qV.times = qV.mul = function(NN) {
      var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN = this,
        rN = fN.constructor,
        dN = fN.d,
        LN = (NN = new rN(NN)).d;
      if (!fN.s || !NN.s) return new rN(0);
      for (NN.s *= fN.s, eN = fN.e + NN.e, (HN = dN.length) < (FN = LN.length) && (VN = dN, dN = LN, LN = VN, uN = HN, HN = FN, FN = uN), VN = [], tN = uN = HN + FN; tN--;) VN.push(0);
      for (tN = FN; --tN >= 0;) {
        for (nN = 0, ON = HN + tN; ON > tN;) KN = VN[ON] + LN[tN] * dN[ON - tN - 1] + nN, VN[ON--] = KN % mV | 0, nN = KN / mV | 0;
        VN[ON] = (VN[ON] + nN) % mV | 0
      }
      for (; !VN[--uN];) VN.pop();
      return nN ? ++eN : VN.shift(), NN.d = VN, NN.e = eN, UV ? Fu(NN, rN.precision) : NN
    }, qV.toDecimalPlaces = qV.todp = function(NN, nN) {
      var eN = this,
        tN = eN.constructor;
      return eN = new tN(eN), void 0 === NN ? eN : (Nu(NN, 0, kV), void 0 === nN ? nN = tN.rounding : Nu(nN, 0, 8), Fu(eN, NN + Ou(eN) + 1, nN))
    }, qV.toExponential = function(NN, nN) {
      var eN, tN = this,
        ON = tN.constructor;
      return void 0 === NN ? eN = ru(tN, !0) : (Nu(NN, 0, kV), void 0 === nN ? nN = ON.rounding : Nu(nN, 0, 8), eN = ru(tN = Fu(new ON(tN), NN + 1, nN), !0, NN + 1)), eN
    }, qV.toFixed = function(NN, nN) {
      var eN, tN, ON = this,
        VN = ON.constructor;
      return void 0 === NN ? ru(ON) : (Nu(NN, 0, kV), void 0 === nN ? nN = VN.rounding : Nu(nN, 0, 8), eN = ru((tN = Fu(new VN(ON), NN + Ou(ON) + 1, nN)).abs(), !1, NN + Ou(tN) + 1), ON.isneg() && !ON.isZero() ? "-" + eN : eN)
    }, qV.toInteger = qV.toint = function() {
      var NN = this,
        nN = NN.constructor;
      return Fu(new nN(NN), Ou(NN) + 1, nN.rounding)
    }, qV.toNumber = function() {
      return +this
    }, qV.toPower = qV.pow = function(NN) {
      var nN, eN, tN, ON, VN, uN, KN = this,
        HN = KN.constructor,
        FN = +(NN = new HN(NN));
      if (!NN.s) return new HN(SV);
      if (!(KN = new HN(KN)).s) {
        if (NN.s < 1) throw Error(QV + "Infinity");
        return KN
      }
      if (KN.eq(SV)) return KN;
      if (tN = HN.precision, NN.eq(SV)) return Fu(KN, tN);
      if (uN = (nN = NN.e) >= (eN = NN.d.length - 1), VN = KN.s, uN) {
        if ((eN = FN < 0 ? -FN : FN) <= WV) {
          for (ON = new HN(SV), nN = Math.ceil(tN / 7 + 4), UV = !1; eN % 2 && du((ON = ON.times(KN)).d, nN), 0 !== (eN = aV(eN / 2));) du((KN = KN.times(KN)).d, nN);
          return UV = !0, NN.s < 0 ? new HN(SV).div(ON) : Fu(ON, tN)
        }
      } else if (VN < 0) throw Error(QV + "NaN");
      return VN = VN < 0 && 1 & NN.d[Math.max(nN, eN)] ? -1 : 1, KN.s = 1, UV = !1, ON = NN.times(Ku(KN, tN + 12)), UV = !0, (ON = tu(ON)).s = VN, ON
    }, qV.toPrecision = function(NN, nN) {
      var eN, tN, ON = this,
        VN = ON.constructor;
      return void 0 === NN ? tN = ru(ON, (eN = Ou(ON)) <= VN.toExpNeg || eN >= VN.toExpPos) : (Nu(NN, 1, kV), void 0 === nN ? nN = VN.rounding : Nu(nN, 0, 8), tN = ru(ON = Fu(new VN(ON), NN, nN), NN <= (eN = Ou(ON)) || eN <= VN.toExpNeg, NN)), tN
    }, qV.toSignificantDigits = qV.tosd = function(NN, nN) {
      var eN = this.constructor;
      return void 0 === NN ? (NN = eN.precision, nN = eN.rounding) : (Nu(NN, 1, kV), void 0 === nN ? nN = eN.rounding : Nu(nN, 0, 8)), Fu(new eN(this), NN, nN)
    }, qV.toString = qV.valueOf = qV.val = qV.toJSON = qV[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var NN = this,
        nN = Ou(NN),
        eN = NN.constructor;
      return ru(NN, nN <= eN.toExpNeg || nN >= eN.toExpPos)
    };
    var eu = function() {
      function NN(NN, nN) {
        var eN, tN = 0,
          ON = NN.length;
        for (NN = NN.slice(); ON--;) eN = NN[ON] * nN + tN, NN[ON] = eN % mV | 0, tN = eN / mV | 0;
        return tN && NN.unshift(tN), NN
      }

      function nN(NN, nN, eN, tN) {
        var ON, VN;
        if (eN != tN) VN = eN > tN ? 1 : -1;
        else
          for (ON = VN = 0; ON < eN; ON++)
            if (NN[ON] != nN[ON]) {
              VN = NN[ON] > nN[ON] ? 1 : -1;
              break
            } return VN
      }

      function eN(NN, nN, eN) {
        for (var tN = 0; eN--;) NN[eN] -= tN, tN = NN[eN] < nN[eN] ? 1 : 0, NN[eN] = tN * mV + NN[eN] - nN[eN];
        for (; !NN[0] && NN.length > 1;) NN.shift()
      }
      return function(tN, ON, VN, uN) {
        var KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN = tN.constructor,
          bN = tN.s == ON.s ? 1 : -1,
          GN = tN.d,
          sN = ON.d;
        if (!tN.s) return new ZN(tN);
        if (!ON.s) throw Error(QV + "Division by zero");
        for (HN = tN.e - ON.e, iN = sN.length, gN = GN.length, BN = (LN = new ZN(bN)).d = [], FN = 0; sN[FN] == (GN[FN] || 0);) ++FN;
        if (sN[FN] > (GN[FN] || 0) && --HN, (RN = null == VN ? VN = ZN.precision : uN ? VN + (Ou(tN) - Ou(ON)) + 1 : VN) < 0) return new ZN(0);
        if (RN = RN / 7 + 2 | 0, FN = 0, 1 == iN)
          for (fN = 0, sN = sN[0], RN++;
            (FN < gN || fN) && RN--; FN++) XN = fN * mV + (GN[FN] || 0), BN[FN] = XN / sN | 0, fN = XN % sN | 0;
        else {
          for ((fN = mV / (sN[0] + 1) | 0) > 1 && (sN = NN(sN, fN), GN = NN(GN, fN), iN = sN.length, gN = GN.length), YN = iN, TN = (jN = GN.slice(0, iN)).length; TN < iN;) jN[TN++] = 0;
          (wN = sN.slice()).unshift(0), JN = sN[0], sN[1] >= mV / 2 && ++JN;
          do {
            fN = 0, (KN = nN(sN, jN, iN, TN)) < 0 ? (hN = jN[0], iN != TN && (hN = hN * mV + (jN[1] || 0)), (fN = hN / JN | 0) > 1 ? (fN >= mV && (fN = mV - 1), 1 == (KN = nN(rN = NN(sN, fN), jN, dN = rN.length, TN = jN.length)) && (fN--, eN(rN, iN < dN ? wN : sN, dN))) : (0 == fN && (KN = fN = 1), rN = sN.slice()), (dN = rN.length) < TN && rN.unshift(0), eN(jN, rN, TN), -1 == KN && (KN = nN(sN, jN, iN, TN = jN.length)) < 1 && (fN++, eN(jN, iN < TN ? wN : sN, TN)), TN = jN.length) : 0 === KN && (fN++, jN = [0]), BN[FN++] = fN, KN && jN[0] ? jN[TN++] = GN[YN] || 0 : (jN = [GN[YN]], TN = 1)
          } while ((YN++ < gN || void 0 !== jN[0]) && RN--)
        }
        return BN[0] || BN.shift(), LN.e = HN, Fu(LN, uN ? VN + Ou(LN) + 1 : VN)
      }
    }();

    function tu(NN, nN) {
      var eN, tN, ON, VN, uN, KN = 0,
        HN = 0,
        FN = NN.constructor,
        fN = FN.precision;
      if (Ou(NN) > 16) throw Error(xV + Ou(NN));
      if (!NN.s) return new FN(SV);
      for (null == nN ? (UV = !1, uN = fN) : uN = nN, VN = new FN(.03125); NN.abs().gte(.1);) NN = NN.times(VN), HN += 5;
      for (uN += Math.log(PV(2, HN)) / Math.LN10 * 2 + 5 | 0, eN = tN = ON = new FN(SV), FN.precision = uN;;) {
        if (tN = Fu(tN.times(NN), uN), eN = eN.times(++KN), nu((VN = ON.plus(eu(tN, eN, uN))).d).slice(0, uN) === nu(ON.d).slice(0, uN)) {
          for (; HN--;) ON = Fu(ON.times(ON), uN);
          return FN.precision = fN, null == nN ? (UV = !0, Fu(ON, fN)) : ON
        }
        ON = VN
      }
    }

    function Ou(NN) {
      for (var nN = 7 * NN.e, eN = NN.d[0]; eN >= 10; eN /= 10) nN++;
      return nN
    }

    function Vu(NN, nN, eN) {
      if (nN > NN.LN10.sd()) throw UV = !0, eN && (NN.precision = eN), Error(QV + "LN10 precision limit exceeded");
      return Fu(new NN(NN.LN10), nN)
    }

    function uu(NN) {
      for (var nN = ""; NN--;) nN += "0";
      return nN
    }

    function Ku(NN, nN) {
      var eN, tN, ON, VN, uN, KN, HN, FN, fN, rN = 1,
        dN = NN,
        LN = dN.d,
        BN = dN.constructor,
        jN = BN.precision;
      if (dN.s < 1) throw Error(QV + (dN.s ? "NaN" : "-Infinity"));
      if (dN.eq(SV)) return new BN(0);
      if (null == nN ? (UV = !1, FN = jN) : FN = nN, dN.eq(10)) return null == nN && (UV = !0), Vu(BN, FN);
      if (FN += 10, BN.precision = FN, tN = (eN = nu(LN)).charAt(0), VN = Ou(dN), !(Math.abs(VN) < 15e14)) return HN = Vu(BN, FN + 2, jN).times(VN + ""), dN = Ku(new BN(tN + "." + eN.slice(1)), FN - 10).plus(HN), BN.precision = jN, null == nN ? (UV = !0, Fu(dN, jN)) : dN;
      for (; tN < 7 && 1 != tN || 1 == tN && eN.charAt(1) > 3;) tN = (eN = nu((dN = dN.times(NN)).d)).charAt(0), rN++;
      for (VN = Ou(dN), tN > 1 ? (dN = new BN("0." + eN), VN++) : dN = new BN(tN + "." + eN.slice(1)), KN = uN = dN = eu(dN.minus(SV), dN.plus(SV), FN), fN = Fu(dN.times(dN), FN), ON = 3;;) {
        if (uN = Fu(uN.times(fN), FN), nu((HN = KN.plus(eu(uN, new BN(ON), FN))).d).slice(0, FN) === nu(KN.d).slice(0, FN)) return KN = KN.times(2), 0 !== VN && (KN = KN.plus(Vu(BN, FN + 2, jN).times(VN + ""))), KN = eu(KN, new BN(rN), FN), BN.precision = jN, null == nN ? (UV = !0, Fu(KN, jN)) : KN;
        KN = HN, ON += 2
      }
    }

    function Hu(NN, nN) {
      var eN, tN, ON;
      for ((eN = nN.indexOf(".")) > -1 && (nN = nN.replace(".", "")), (tN = nN.search(/e/i)) > 0 ? (eN < 0 && (eN = tN), eN += +nN.slice(tN + 1), nN = nN.substring(0, tN)) : eN < 0 && (eN = nN.length), tN = 0; 48 === nN.charCodeAt(tN);) ++tN;
      for (ON = nN.length; 48 === nN.charCodeAt(ON - 1);) --ON;
      if (nN = nN.slice(tN, ON)) {
        if (ON -= tN, eN = eN - tN - 1, NN.e = aV(eN / 7), NN.d = [], tN = (eN + 1) % 7, eN < 0 && (tN += 7), tN < ON) {
          for (tN && NN.d.push(+nN.slice(0, tN)), ON -= 7; tN < ON;) NN.d.push(+nN.slice(tN, tN += 7));
          tN = 7 - (nN = nN.slice(tN)).length
        } else tN -= ON;
        for (; tN--;) nN += "0";
        if (NN.d.push(+nN), UV && (NN.e > zV || NN.e < -zV)) throw Error(xV + eN)
      } else NN.s = 0, NN.e = 0, NN.d = [0];
      return NN
    }

    function Fu(NN, nN, eN) {
      var tN, ON, VN, uN, KN, HN, FN, fN, rN = NN.d;
      for (uN = 1, VN = rN[0]; VN >= 10; VN /= 10) uN++;
      if ((tN = nN - uN) < 0) tN += 7, ON = nN, FN = rN[fN = 0];
      else {
        if ((fN = Math.ceil((tN + 1) / 7)) >= (VN = rN.length)) return NN;
        for (FN = VN = rN[fN], uN = 1; VN >= 10; VN /= 10) uN++;
        ON = (tN %= 7) - 7 + uN
      }
      if (void 0 !== eN && (KN = FN / (VN = PV(10, uN - ON - 1)) % 10 | 0, HN = nN < 0 || void 0 !== rN[fN + 1] || FN % VN, HN = eN < 4 ? (KN || HN) && (0 == eN || eN == (NN.s < 0 ? 3 : 2)) : KN > 5 || 5 == KN && (4 == eN || HN || 6 == eN && (tN > 0 ? ON > 0 ? FN / PV(10, uN - ON) : 0 : rN[fN - 1]) % 10 & 1 || eN == (NN.s < 0 ? 8 : 7))), nN < 1 || !rN[0]) return HN ? (VN = Ou(NN), rN.length = 1, nN = nN - VN - 1, rN[0] = PV(10, (7 - nN % 7) % 7), NN.e = aV(-nN / 7) || 0) : (rN.length = 1, rN[0] = NN.e = NN.s = 0), NN;
      if (0 == tN ? (rN.length = fN, VN = 1, fN--) : (rN.length = fN + 1, VN = PV(10, 7 - tN), rN[fN] = ON > 0 ? (FN / PV(10, uN - ON) % PV(10, ON) | 0) * VN : 0), HN)
        for (;;) {
          if (0 == fN) {
            (rN[0] += VN) == mV && (rN[0] = 1, ++NN.e);
            break
          }
          if (rN[fN] += VN, rN[fN] != mV) break;
          rN[fN--] = 0, VN = 1
        }
      for (tN = rN.length; 0 === rN[--tN];) rN.pop();
      if (UV && (NN.e > zV || NN.e < -zV)) throw Error(xV + Ou(NN));
      return NN
    }

    function fu(NN, nN) {
      var eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN = NN.constructor,
        LN = dN.precision;
      if (!NN.s || !nN.s) return nN.s ? nN.s = -nN.s : nN = new dN(NN), UV ? Fu(nN, LN) : nN;
      if (HN = NN.d, rN = nN.d, tN = nN.e, FN = NN.e, HN = HN.slice(), uN = FN - tN) {
        for ((fN = uN < 0) ? (eN = HN, uN = -uN, KN = rN.length) : (eN = rN, tN = FN, KN = HN.length), uN > (ON = Math.max(Math.ceil(LN / 7), KN) + 2) && (uN = ON, eN.length = 1), eN.reverse(), ON = uN; ON--;) eN.push(0);
        eN.reverse()
      } else {
        for ((fN = (ON = HN.length) < (KN = rN.length)) && (KN = ON), ON = 0; ON < KN; ON++)
          if (HN[ON] != rN[ON]) {
            fN = HN[ON] < rN[ON];
            break
          } uN = 0
      }
      for (fN && (eN = HN, HN = rN, rN = eN, nN.s = -nN.s), KN = HN.length, ON = rN.length - KN; ON > 0; --ON) HN[KN++] = 0;
      for (ON = rN.length; ON > uN;) {
        if (HN[--ON] < rN[ON]) {
          for (VN = ON; VN && 0 === HN[--VN];) HN[VN] = mV - 1;
          --HN[VN], HN[ON] += mV
        }
        HN[ON] -= rN[ON]
      }
      for (; 0 === HN[--KN];) HN.pop();
      for (; 0 === HN[0]; HN.shift()) --tN;
      return HN[0] ? (nN.d = HN, nN.e = tN, UV ? Fu(nN, LN) : nN) : new dN(0)
    }

    function ru(NN, nN, eN) {
      var tN, ON = Ou(NN),
        VN = nu(NN.d),
        uN = VN.length;
      return nN ? (eN && (tN = eN - uN) > 0 ? VN = VN.charAt(0) + "." + VN.slice(1) + uu(tN) : uN > 1 && (VN = VN.charAt(0) + "." + VN.slice(1)), VN = VN + (ON < 0 ? "e" : "e+") + ON) : ON < 0 ? (VN = "0." + uu(-ON - 1) + VN, eN && (tN = eN - uN) > 0 && (VN += uu(tN))) : ON >= uN ? (VN += uu(ON + 1 - uN), eN && (tN = eN - ON - 1) > 0 && (VN = VN + "." + uu(tN))) : ((tN = ON + 1) < uN && (VN = VN.slice(0, tN) + "." + VN.slice(tN)), eN && (tN = eN - uN) > 0 && (ON + 1 === uN && (VN += "."), VN += uu(tN))), NN.s < 0 ? "-" + VN : VN
    }

    function du(NN, nN) {
      if (NN.length > nN) return NN.length = nN, !0
    }

    function Lu(NN) {
      if (!NN || "object" !== typeof NN) throw Error(QV + "Object expected");
      var nN, eN, tN, ON = ["precision", 1, kV, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (nN = 0; nN < ON.length; nN += 3)
        if (void 0 !== (tN = NN[eN = ON[nN]])) {
          if (!(aV(tN) === tN && tN >= ON[nN + 1] && tN <= ON[nN + 2])) throw Error(lV + eN + ": " + tN);
          this[eN] = tN
        } if (void 0 !== (tN = NN[eN = "LN10"])) {
        if (tN != Math.LN10) throw Error(lV + eN + ": " + tN);
        this[eN] = new this(tN)
      }
      return this
    }
    var Bu = function NN(nN) {
      var eN, tN, ON;

      function VN(NN) {
        var nN = this;
        if (!(nN instanceof VN)) return new VN(NN);
        if (nN.constructor = VN, NN instanceof VN) return nN.s = NN.s, nN.e = NN.e, void(nN.d = (NN = NN.d) ? NN.slice() : NN);
        if ("number" === typeof NN) {
          if (0 * NN !== 0) throw Error(lV + NN);
          if (NN > 0) nN.s = 1;
          else {
            if (!(NN < 0)) return nN.s = 0, nN.e = 0, void(nN.d = [0]);
            NN = -NN, nN.s = -1
          }
          return NN === ~~NN && NN < 1e7 ? (nN.e = 0, void(nN.d = [NN])) : Hu(nN, NN.toString())
        }
        if ("string" !== typeof NN) throw Error(lV + NN);
        if (45 === NN.charCodeAt(0) ? (NN = NN.slice(1), nN.s = -1) : nN.s = 1, !EV.test(NN)) throw Error(lV + NN);
        Hu(nN, NN)
      }
      if (VN.prototype = qV, VN.ROUND_UP = 0, VN.ROUND_DOWN = 1, VN.ROUND_CEIL = 2, VN.ROUND_FLOOR = 3, VN.ROUND_HALF_UP = 4, VN.ROUND_HALF_DOWN = 5, VN.ROUND_HALF_EVEN = 6, VN.ROUND_HALF_CEIL = 7, VN.ROUND_HALF_FLOOR = 8, VN.clone = NN, VN.config = VN.set = Lu, void 0 === nN && (nN = {}), nN)
        for (ON = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], eN = 0; eN < ON.length;) nN.hasOwnProperty(tN = ON[eN++]) || (nN[tN] = this[tN]);
      return VN.config(nN), VN
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    SV = new Bu(1);
    var ju, Tu = Bu;
    ! function(NN) {
      NN.AED = "aed", NN.AFN = "afn", NN.ALL = "all", NN.AMD = "amd", NN.ANG = "ang", NN.AOA = "aoa", NN.ARS = "ars", NN.AUD = "aud", NN.AWG = "awg", NN.AZN = "azn", NN.BAM = "bam", NN.BBD = "bbd", NN.BDT = "bdt", NN.BGN = "bgn", NN.BHD = "bhd", NN.BIF = "bif", NN.BMD = "bmd", NN.BND = "bnd", NN.BOB = "bob", NN.BOV = "bov", NN.BRL = "brl", NN.BSD = "bsd", NN.BTN = "btn", NN.BWP = "bwp", NN.BYN = "byn", NN.BYR = "byr", NN.BZD = "bzd", NN.CAD = "cad", NN.CDF = "cdf", NN.CHE = "che", NN.CHF = "chf", NN.CHW = "chw", NN.CLF = "clf", NN.CLP = "clp", NN.CNY = "cny", NN.COP = "cop", NN.COU = "cou", NN.CRC = "crc", NN.CUC = "cuc", NN.CUP = "cup", NN.CVE = "cve", NN.CZK = "czk", NN.DJF = "djf", NN.DKK = "dkk", NN.DOP = "dop", NN.DZD = "dzd", NN.EGP = "egp", NN.ERN = "ern", NN.ETB = "etb", NN.EUR = "eur", NN.FJD = "fjd", NN.FKP = "fkp", NN.GBP = "gbp", NN.GEL = "gel", NN.GHS = "ghs", NN.GIP = "gip", NN.GMD = "gmd", NN.GNF = "gnf", NN.GTQ = "gtq", NN.GYD = "gyd", NN.HKD = "hkd", NN.HNL = "hnl", NN.HRK = "hrk", NN.HTG = "htg", NN.HUF = "huf", NN.IDR = "idr", NN.ILS = "ils", NN.INR = "inr", NN.IQD = "iqd", NN.IRR = "irr", NN.ISK = "isk", NN.JMD = "jmd", NN.JOD = "jod", NN.JPY = "jpy", NN.KES = "kes", NN.KGS = "kgs", NN.KHR = "khr", NN.KMF = "kmf", NN.KPW = "kpw", NN.KRW = "krw", NN.KWD = "kwd", NN.KYD = "kyd", NN.KZT = "kzt", NN.LAK = "lak", NN.LBP = "lbp", NN.LKR = "lkr", NN.LRD = "lrd", NN.LSL = "lsl", NN.LTL = "ltl", NN.LVL = "lvl", NN.LYD = "lyd", NN.MAD = "mad", NN.MDL = "mdl", NN.MGA = "mga", NN.MKD = "mkd", NN.MMK = "mmk", NN.MNT = "mnt", NN.MOP = "mop", NN.MRO = "mro", NN.MUR = "mur", NN.MVR = "mvr", NN.MWK = "mwk", NN.MXN = "mxn", NN.MXV = "mxv", NN.MYR = "myr", NN.MZN = "mzn", NN.NAD = "nad", NN.NGN = "ngn", NN.NIO = "nio", NN.NOK = "nok", NN.NPR = "npr", NN.NZD = "nzd", NN.OMR = "omr", NN.PAB = "pab", NN.PEN = "pen", NN.PGK = "pgk", NN.PHP = "php", NN.PKR = "pkr", NN.PLN = "pln", NN.PYG = "pyg", NN.QAR = "qar", NN.RON = "ron", NN.RSD = "rsd", NN.RUB = "rub", NN.RWF = "rwf", NN.SAR = "sar", NN.SBD = "sbd", NN.SCR = "scr", NN.SDG = "sdg", NN.SEK = "sek", NN.SGD = "sgd", NN.SHP = "shp", NN.SLL = "sll", NN.SOS = "sos", NN.SRD = "srd", NN.SSP = "ssp", NN.STD = "std", NN.SVC = "svc", NN.SYP = "syp", NN.SZL = "szl", NN.THB = "thb", NN.TJS = "tjs", NN.TMT = "tmt", NN.TND = "tnd", NN.TOP = "top", NN.TRY = "try", NN.TTD = "ttd", NN.TWD = "twd", NN.TZS = "tzs", NN.UAH = "uah", NN.UGX = "ugx", NN.USD = "usd", NN.USN = "usn", NN.USS = "uss", NN.UYI = "uyi", NN.UYU = "uyu", NN.UZS = "uzs", NN.VEF = "vef", NN.VND = "vnd", NN.VUV = "vuv", NN.WST = "wst", NN.XAF = "xaf", NN.XAG = "xag", NN.XAU = "xau", NN.XBA = "xba", NN.XBB = "xbb", NN.XBC = "xbc", NN.XBD = "xbd", NN.XCD = "xcd", NN.XDR = "xdr", NN.XFU = "xfu", NN.XOF = "xof", NN.XPD = "xpd", NN.XPF = "xpf", NN.XPT = "xpt", NN.XSU = "xsu", NN.XTS = "xts", NN.XUA = "xua", NN.YER = "yer", NN.ZAR = "zar", NN.ZMW = "zmw", NN.ZWL = "zwl"
    }(ju || (ju = {}));
    const hu = {
      [ju.AED]: 2,
      [ju.AFN]: 2,
      [ju.ALL]: 2,
      [ju.AMD]: 2,
      [ju.ANG]: 2,
      [ju.AOA]: 2,
      [ju.ARS]: 2,
      [ju.AUD]: 2,
      [ju.AWG]: 2,
      [ju.AZN]: 2,
      [ju.BAM]: 2,
      [ju.BBD]: 2,
      [ju.BDT]: 2,
      [ju.BGN]: 2,
      [ju.BHD]: 3,
      [ju.BIF]: 0,
      [ju.BMD]: 2,
      [ju.BND]: 2,
      [ju.BOB]: 2,
      [ju.BOV]: 2,
      [ju.BRL]: 2,
      [ju.BSD]: 2,
      [ju.BTN]: 2,
      [ju.BWP]: 2,
      [ju.BYR]: 0,
      [ju.BYN]: 2,
      [ju.BZD]: 2,
      [ju.CAD]: 2,
      [ju.CDF]: 2,
      [ju.CHE]: 2,
      [ju.CHF]: 2,
      [ju.CHW]: 2,
      [ju.CLF]: 0,
      [ju.CLP]: 0,
      [ju.CNY]: 2,
      [ju.COP]: 2,
      [ju.COU]: 2,
      [ju.CRC]: 2,
      [ju.CUC]: 2,
      [ju.CUP]: 2,
      [ju.CVE]: 2,
      [ju.CZK]: 2,
      [ju.DJF]: 0,
      [ju.DKK]: 2,
      [ju.DOP]: 2,
      [ju.DZD]: 2,
      [ju.EGP]: 2,
      [ju.ERN]: 2,
      [ju.ETB]: 2,
      [ju.EUR]: 2,
      [ju.FJD]: 2,
      [ju.FKP]: 2,
      [ju.GBP]: 2,
      [ju.GEL]: 2,
      [ju.GHS]: 2,
      [ju.GIP]: 2,
      [ju.GMD]: 2,
      [ju.GNF]: 0,
      [ju.GTQ]: 2,
      [ju.GYD]: 2,
      [ju.HKD]: 2,
      [ju.HNL]: 2,
      [ju.HRK]: 2,
      [ju.HTG]: 2,
      [ju.HUF]: 2,
      [ju.IDR]: 2,
      [ju.ILS]: 2,
      [ju.INR]: 2,
      [ju.IQD]: 3,
      [ju.IRR]: 2,
      [ju.ISK]: 0,
      [ju.JMD]: 2,
      [ju.JOD]: 3,
      [ju.JPY]: 0,
      [ju.KES]: 2,
      [ju.KGS]: 2,
      [ju.KHR]: 2,
      [ju.KMF]: 0,
      [ju.KPW]: 2,
      [ju.KRW]: 0,
      [ju.KWD]: 3,
      [ju.KYD]: 2,
      [ju.KZT]: 2,
      [ju.LAK]: 2,
      [ju.LBP]: 2,
      [ju.LKR]: 2,
      [ju.LRD]: 2,
      [ju.LSL]: 2,
      [ju.LTL]: 2,
      [ju.LVL]: 2,
      [ju.LYD]: 3,
      [ju.MAD]: 2,
      [ju.MDL]: 2,
      [ju.MGA]: 2,
      [ju.MKD]: 2,
      [ju.MMK]: 2,
      [ju.MNT]: 2,
      [ju.MOP]: 2,
      [ju.MRO]: 2,
      [ju.MUR]: 2,
      [ju.MVR]: 2,
      [ju.MWK]: 2,
      [ju.MXN]: 2,
      [ju.MXV]: 2,
      [ju.MYR]: 2,
      [ju.MZN]: 2,
      [ju.NAD]: 2,
      [ju.NGN]: 2,
      [ju.NIO]: 2,
      [ju.NOK]: 2,
      [ju.NPR]: 2,
      [ju.NZD]: 2,
      [ju.OMR]: 3,
      [ju.PAB]: 2,
      [ju.PEN]: 2,
      [ju.PGK]: 2,
      [ju.PHP]: 2,
      [ju.PKR]: 2,
      [ju.PLN]: 2,
      [ju.PYG]: 0,
      [ju.QAR]: 2,
      [ju.RON]: 2,
      [ju.RSD]: 2,
      [ju.RUB]: 2,
      [ju.RWF]: 0,
      [ju.SAR]: 2,
      [ju.SBD]: 2,
      [ju.SCR]: 2,
      [ju.SDG]: 2,
      [ju.SEK]: 2,
      [ju.SGD]: 2,
      [ju.SHP]: 2,
      [ju.SLL]: 2,
      [ju.SOS]: 2,
      [ju.SRD]: 2,
      [ju.SSP]: 2,
      [ju.STD]: 2,
      [ju.SVC]: 2,
      [ju.SYP]: 2,
      [ju.SZL]: 2,
      [ju.THB]: 2,
      [ju.TJS]: 2,
      [ju.TMT]: 2,
      [ju.TND]: 3,
      [ju.TOP]: 2,
      [ju.TRY]: 2,
      [ju.TTD]: 2,
      [ju.TWD]: 2,
      [ju.TZS]: 2,
      [ju.UAH]: 2,
      [ju.UGX]: 0,
      [ju.USD]: 2,
      [ju.USN]: 2,
      [ju.USS]: 2,
      [ju.UYI]: 0,
      [ju.UYU]: 2,
      [ju.UZS]: 2,
      [ju.VEF]: 2,
      [ju.VND]: 0,
      [ju.VUV]: 0,
      [ju.WST]: 2,
      [ju.XAF]: 0,
      [ju.XAG]: 0,
      [ju.XAU]: 0,
      [ju.XBA]: 0,
      [ju.XBB]: 0,
      [ju.XBC]: 0,
      [ju.XBD]: 0,
      [ju.XCD]: 2,
      [ju.XDR]: 0,
      [ju.XFU]: 0,
      [ju.XOF]: 0,
      [ju.XPD]: 0,
      [ju.XPF]: 0,
      [ju.XPT]: 0,
      [ju.XSU]: 0,
      [ju.XTS]: 0,
      [ju.XUA]: 0,
      [ju.YER]: 2,
      [ju.ZAR]: 2,
      [ju.ZMW]: 2,
      [ju.ZWL]: 2
    };
    var Ru, Xu = {
        formatPrice: function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: eN,
            currency: tN
          } = NN;
          return Intl.NumberFormat(nN, {
            style: "currency",
            currency: tN
          }).format(function(NN, nN) {
            const eN = hu[nN];
            if (null == eN) return console.warn(`Unexpected currency ${nN}`), NN;
            return new Tu(NN).dividedBy(10 ** eN).toNumber()
          }(eN, tN))
        }
      },
      Yu = {
        exports: {}
      };
    Ru || (Ru = 1, function(NN, nN) {
      var eN = "__lodash_hash_undefined__",
        tN = 9007199254740991,
        VN = "[object Arguments]",
        uN = "[object Array]",
        KN = "[object Boolean]",
        HN = "[object Date]",
        FN = "[object Error]",
        fN = "[object Function]",
        rN = "[object Map]",
        dN = "[object Number]",
        LN = "[object Object]",
        BN = "[object Promise]",
        jN = "[object RegExp]",
        TN = "[object Set]",
        hN = "[object String]",
        RN = "[object Symbol]",
        XN = "[object WeakMap]",
        YN = "[object ArrayBuffer]",
        gN = "[object DataView]",
        JN = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        iN = /^\w*$/,
        wN = /^\./,
        ZN = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        bN = /\\(\\)?/g,
        GN = /^\[object .+?Constructor\]$/,
        sN = /^(?:0|[1-9]\d*)$/,
        cN = {};
      cN["[object Float32Array]"] = cN["[object Float64Array]"] = cN["[object Int8Array]"] = cN["[object Int16Array]"] = cN["[object Int32Array]"] = cN["[object Uint8Array]"] = cN["[object Uint8ClampedArray]"] = cN["[object Uint16Array]"] = cN["[object Uint32Array]"] = !0, cN[VN] = cN[uN] = cN[YN] = cN[KN] = cN[gN] = cN[HN] = cN[FN] = cN[fN] = cN[rN] = cN[dN] = cN[LN] = cN[jN] = cN[TN] = cN[hN] = cN[XN] = !1;
      var oN = "object" == typeof ON && ON && ON.Object === Object && ON,
        yN = "object" == typeof self && self && self.Object === Object && self,
        CN = oN || yN || Function("return this")(),
        MN = nN && !nN.nodeType && nN,
        DN = MN && NN && !NN.nodeType && NN,
        pN = DN && DN.exports === MN && oN.process,
        vN = function() {
          try {
            return pN && pN.binding("util")
          } catch (NN) {}
        }(),
        IN = vN && vN.isTypedArray;

      function SN(NN, nN) {
        for (var eN = -1, tN = NN ? NN.length : 0; ++eN < tN && !1 !== nN(NN[eN], eN, NN););
        return NN
      }

      function kN(NN, nN) {
        for (var eN = -1, tN = NN ? NN.length : 0; ++eN < tN;)
          if (nN(NN[eN], eN, NN)) return !0;
        return !1
      }

      function UN(NN) {
        var nN = !1;
        if (null != NN && "function" != typeof NN.toString) try {
          nN = !!(NN + "")
        } catch (eN) {}
        return nN
      }

      function QN(NN) {
        var nN = -1,
          eN = Array(NN.size);
        return NN.forEach((function(NN, tN) {
          eN[++nN] = [tN, NN]
        })), eN
      }

      function lN(NN, nN) {
        return function(eN) {
          return NN(nN(eN))
        }
      }

      function xN(NN) {
        var nN = -1,
          eN = Array(NN.size);
        return NN.forEach((function(NN) {
          eN[++nN] = NN
        })), eN
      }
      var aN = Array.prototype,
        PN = Function.prototype,
        EN = Object.prototype,
        mN = CN["__core-js_shared__"],
        WN = function() {
          var NN = /[^.]+$/.exec(mN && mN.keys && mN.keys.IE_PROTO || "");
          return NN ? "Symbol(src)_1." + NN : ""
        }(),
        zN = PN.toString,
        qN = EN.hasOwnProperty,
        AN = EN.toString,
        Nn = RegExp("^" + zN.call(qN).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        nn = CN.Symbol,
        en = CN.Uint8Array,
        tn = lN(Object.getPrototypeOf, Object),
        On = Object.create,
        Vn = EN.propertyIsEnumerable,
        un = aN.splice,
        Kn = lN(Object.keys, Object),
        Hn = xn(CN, "DataView"),
        Fn = xn(CN, "Map"),
        fn = xn(CN, "Promise"),
        rn = xn(CN, "Set"),
        dn = xn(CN, "WeakMap"),
        Ln = xn(Object, "create"),
        Bn = An(Hn),
        jn = An(Fn),
        Tn = An(fn),
        hn = An(rn),
        Rn = An(dn),
        Xn = nn ? nn.prototype : void 0,
        Yn = Xn ? Xn.valueOf : void 0,
        gn = Xn ? Xn.toString : void 0;

      function Jn(NN) {
        var nN = -1,
          eN = NN ? NN.length : 0;
        for (this.clear(); ++nN < eN;) {
          var tN = NN[nN];
          this.set(tN[0], tN[1])
        }
      }

      function wn(NN) {
        var nN = -1,
          eN = NN ? NN.length : 0;
        for (this.clear(); ++nN < eN;) {
          var tN = NN[nN];
          this.set(tN[0], tN[1])
        }
      }

      function Zn(NN) {
        var nN = -1,
          eN = NN ? NN.length : 0;
        for (this.clear(); ++nN < eN;) {
          var tN = NN[nN];
          this.set(tN[0], tN[1])
        }
      }

      function bn(NN) {
        var nN = -1,
          eN = NN ? NN.length : 0;
        for (this.__data__ = new Zn; ++nN < eN;) this.add(NN[nN])
      }

      function Gn(NN) {
        this.__data__ = new wn(NN)
      }

      function sn(NN, nN) {
        var eN = te(NN) || ee(NN) ? function(NN, nN) {
            for (var eN = -1, tN = Array(NN); ++eN < NN;) tN[eN] = nN(eN);
            return tN
          }(NN.length, String) : [],
          tN = eN.length,
          ON = !!tN;
        for (var VN in NN) !qN.call(NN, VN) || ON && ("length" == VN || Pn(VN, tN)) || eN.push(VN);
        return eN
      }

      function cn(NN, nN) {
        for (var eN = NN.length; eN--;)
          if (ne(NN[eN][0], nN)) return eN;
        return -1
      }
      Jn.prototype.clear = function() {
        this.__data__ = Ln ? Ln(null) : {}
      }, Jn.prototype.delete = function(NN) {
        return this.has(NN) && delete this.__data__[NN]
      }, Jn.prototype.get = function(NN) {
        var nN = this.__data__;
        if (Ln) {
          var tN = nN[NN];
          return tN === eN ? void 0 : tN
        }
        return qN.call(nN, NN) ? nN[NN] : void 0
      }, Jn.prototype.has = function(NN) {
        var nN = this.__data__;
        return Ln ? void 0 !== nN[NN] : qN.call(nN, NN)
      }, Jn.prototype.set = function(NN, nN) {
        return this.__data__[NN] = Ln && void 0 === nN ? eN : nN, this
      }, wn.prototype.clear = function() {
        this.__data__ = []
      }, wn.prototype.delete = function(NN) {
        var nN = this.__data__,
          eN = cn(nN, NN);
        return !(eN < 0) && (eN == nN.length - 1 ? nN.pop() : un.call(nN, eN, 1), !0)
      }, wn.prototype.get = function(NN) {
        var nN = this.__data__,
          eN = cn(nN, NN);
        return eN < 0 ? void 0 : nN[eN][1]
      }, wn.prototype.has = function(NN) {
        return cn(this.__data__, NN) > -1
      }, wn.prototype.set = function(NN, nN) {
        var eN = this.__data__,
          tN = cn(eN, NN);
        return tN < 0 ? eN.push([NN, nN]) : eN[tN][1] = nN, this
      }, Zn.prototype.clear = function() {
        this.__data__ = {
          hash: new Jn,
          map: new(Fn || wn),
          string: new Jn
        }
      }, Zn.prototype.delete = function(NN) {
        return Qn(this, NN).delete(NN)
      }, Zn.prototype.get = function(NN) {
        return Qn(this, NN).get(NN)
      }, Zn.prototype.has = function(NN) {
        return Qn(this, NN).has(NN)
      }, Zn.prototype.set = function(NN, nN) {
        return Qn(this, NN).set(NN, nN), this
      }, bn.prototype.add = bn.prototype.push = function(NN) {
        return this.__data__.set(NN, eN), this
      }, bn.prototype.has = function(NN) {
        return this.__data__.has(NN)
      }, Gn.prototype.clear = function() {
        this.__data__ = new wn
      }, Gn.prototype.delete = function(NN) {
        return this.__data__.delete(NN)
      }, Gn.prototype.get = function(NN) {
        return this.__data__.get(NN)
      }, Gn.prototype.has = function(NN) {
        return this.__data__.has(NN)
      }, Gn.prototype.set = function(NN, nN) {
        var eN = this.__data__;
        if (eN instanceof wn) {
          var tN = eN.__data__;
          if (!Fn || tN.length < 199) return tN.push([NN, nN]), this;
          eN = this.__data__ = new Zn(tN)
        }
        return eN.set(NN, nN), this
      };
      var yn = function(NN, nN, eN) {
        for (var tN = -1, ON = Object(NN), VN = eN(NN), uN = VN.length; uN--;) {
          var KN = VN[++tN];
          if (!1 === nN(ON[KN], KN, ON)) break
        }
        return NN
      };

      function Cn(NN, nN) {
        return NN && yn(NN, nN, de)
      }

      function Mn(NN, nN) {
        for (var eN = 0, tN = (nN = En(nN, NN) ? [nN] : kn(nN)).length; null != NN && eN < tN;) NN = NN[qn(nN[eN++])];
        return eN && eN == tN ? NN : void 0
      }

      function Dn(NN, nN) {
        return null != NN && nN in Object(NN)
      }

      function pn(NN, nN, eN, tN, ON) {
        return NN === nN || (null == NN || null == nN || !Ke(NN) && !He(nN) ? NN !== NN && nN !== nN : function(NN, nN, eN, tN, ON, fN) {
          var BN = te(NN),
            XN = te(nN),
            JN = uN,
            iN = uN;
          BN || (JN = (JN = an(NN)) == VN ? LN : JN), XN || (iN = (iN = an(nN)) == VN ? LN : iN);
          var wN = JN == LN && !UN(NN),
            ZN = iN == LN && !UN(nN),
            bN = JN == iN;
          if (bN && !wN) return fN || (fN = new Gn), BN || re(NN) ? Un(NN, nN, eN, tN, ON, fN) : function(NN, nN, eN, tN, ON, VN, uN) {
            switch (eN) {
              case gN:
                if (NN.byteLength != nN.byteLength || NN.byteOffset != nN.byteOffset) return !1;
                NN = NN.buffer, nN = nN.buffer;
              case YN:
                return !(NN.byteLength != nN.byteLength || !tN(new en(NN), new en(nN)));
              case KN:
              case HN:
              case dN:
                return ne(+NN, +nN);
              case FN:
                return NN.name == nN.name && NN.message == nN.message;
              case jN:
              case hN:
                return NN == nN + "";
              case rN:
                var fN = QN;
              case TN:
                var LN = 2 & VN;
                if (fN || (fN = xN), NN.size != nN.size && !LN) return !1;
                var BN = uN.get(NN);
                if (BN) return BN == nN;
                VN |= 1, uN.set(NN, nN);
                var XN = Un(fN(NN), fN(nN), tN, ON, VN, uN);
                return uN.delete(NN), XN;
              case RN:
                if (Yn) return Yn.call(NN) == Yn.call(nN)
            }
            return !1
          }(NN, nN, JN, eN, tN, ON, fN);
          if (!(2 & ON)) {
            var GN = wN && qN.call(NN, "__wrapped__"),
              sN = ZN && qN.call(nN, "__wrapped__");
            if (GN || sN) {
              var cN = GN ? NN.value() : NN,
                oN = sN ? nN.value() : nN;
              return fN || (fN = new Gn), eN(cN, oN, tN, ON, fN)
            }
          }
          return !!bN && (fN || (fN = new Gn), function(NN, nN, eN, tN, ON, VN) {
            var uN = 2 & ON,
              KN = de(NN),
              HN = KN.length,
              FN = de(nN),
              fN = FN.length;
            if (HN != fN && !uN) return !1;
            for (var rN = HN; rN--;) {
              var dN = KN[rN];
              if (!(uN ? dN in nN : qN.call(nN, dN))) return !1
            }
            var LN = VN.get(NN);
            if (LN && VN.get(nN)) return LN == nN;
            var BN = !0;
            VN.set(NN, nN), VN.set(nN, NN);
            for (var jN = uN; ++rN < HN;) {
              var TN = NN[dN = KN[rN]],
                hN = nN[dN];
              if (tN) var RN = uN ? tN(hN, TN, dN, nN, NN, VN) : tN(TN, hN, dN, NN, nN, VN);
              if (!(void 0 === RN ? TN === hN || eN(TN, hN, tN, ON, VN) : RN)) {
                BN = !1;
                break
              }
              jN || (jN = "constructor" == dN)
            }
            if (BN && !jN) {
              var XN = NN.constructor,
                YN = nN.constructor;
              XN == YN || !("constructor" in NN) || !("constructor" in nN) || "function" == typeof XN && XN instanceof XN && "function" == typeof YN && YN instanceof YN || (BN = !1)
            }
            return VN.delete(NN), VN.delete(nN), BN
          }(NN, nN, eN, tN, ON, fN))
        }(NN, nN, pn, eN, tN, ON))
      }

      function vn(NN) {
        return !(!Ke(NN) || (nN = NN, WN && WN in nN)) && (Ve(NN) || UN(NN) ? Nn : GN).test(An(NN));
        var nN
      }

      function In(NN) {
        return "function" == typeof NN ? NN : null == NN ? Le : "object" == typeof NN ? te(NN) ? (nN = NN[0], eN = NN[1], En(nN) && mn(eN) ? Wn(qn(nN), eN) : function(NN) {
          var tN = function(NN, nN, eN) {
            var tN = null == NN ? void 0 : Mn(NN, nN);
            return void 0 === tN ? eN : tN
          }(NN, nN);
          return void 0 === tN && tN === eN ? function(NN, nN) {
            return null != NN && function(NN, nN, eN) {
              nN = En(nN, NN) ? [nN] : kn(nN);
              for (var tN, ON = -1, VN = nN.length; ++ON < VN;) {
                var uN = qn(nN[ON]);
                if (!(tN = null != NN && eN(NN, uN))) break;
                NN = NN[uN]
              }
              return tN || !!(VN = NN ? NN.length : 0) && ue(VN) && Pn(uN, VN) && (te(NN) || ee(NN))
            }(NN, nN, Dn)
          }(NN, nN) : pn(eN, tN, void 0, 3)
        }) : function(NN) {
          var nN = function(NN) {
            for (var nN = de(NN), eN = nN.length; eN--;) {
              var tN = nN[eN],
                ON = NN[tN];
              nN[eN] = [tN, ON, mn(ON)]
            }
            return nN
          }(NN);
          return 1 == nN.length && nN[0][2] ? Wn(nN[0][0], nN[0][1]) : function(eN) {
            return eN === NN || function(NN, nN, eN, tN) {
              var ON = eN.length,
                VN = ON;
              if (null == NN) return !VN;
              for (NN = Object(NN); ON--;) {
                var uN = eN[ON];
                if (uN[2] ? uN[1] !== NN[uN[0]] : !(uN[0] in NN)) return !1
              }
              for (; ++ON < VN;) {
                var KN = (uN = eN[ON])[0],
                  HN = NN[KN],
                  FN = uN[1];
                if (uN[2]) {
                  if (void 0 === HN && !(KN in NN)) return !1
                } else if (!pn(FN, HN, tN, 3, new Gn)) return !1
              }
              return !0
            }(eN, 0, nN)
          }
        }(NN) : function(NN) {
          return En(NN) ? (nN = qn(NN), function(NN) {
            return null == NN ? void 0 : NN[nN]
          }) : function(NN) {
            return function(nN) {
              return Mn(nN, NN)
            }
          }(NN);
          var nN
        }(NN);
        var nN, eN
      }

      function Sn(NN) {
        if (! function(NN) {
            var nN = NN && NN.constructor,
              eN = "function" == typeof nN && nN.prototype || EN;
            return NN === eN
          }(NN)) return Kn(NN);
        var nN = [];
        for (var eN in Object(NN)) qN.call(NN, eN) && "constructor" != eN && nN.push(eN);
        return nN
      }

      function kn(NN) {
        return te(NN) ? NN : zn(NN)
      }

      function Un(NN, nN, eN, tN, ON, VN) {
        var uN = 2 & ON,
          KN = NN.length,
          HN = nN.length;
        if (KN != HN && !(uN && HN > KN)) return !1;
        var FN = VN.get(NN);
        if (FN && VN.get(nN)) return FN == nN;
        var fN = -1,
          rN = !0,
          dN = 1 & ON ? new bn : void 0;
        for (VN.set(NN, nN), VN.set(nN, NN); ++fN < KN;) {
          var LN = NN[fN],
            BN = nN[fN];
          if (tN) var jN = uN ? tN(BN, LN, fN, nN, NN, VN) : tN(LN, BN, fN, NN, nN, VN);
          if (void 0 !== jN) {
            if (jN) continue;
            rN = !1;
            break
          }
          if (dN) {
            if (!kN(nN, (function(NN, nN) {
                if (!dN.has(nN) && (LN === NN || eN(LN, NN, tN, ON, VN))) return dN.add(nN)
              }))) {
              rN = !1;
              break
            }
          } else if (LN !== BN && !eN(LN, BN, tN, ON, VN)) {
            rN = !1;
            break
          }
        }
        return VN.delete(NN), VN.delete(nN), rN
      }

      function Qn(NN, nN) {
        var eN = NN.__data__;
        return function(NN) {
          var nN = typeof NN;
          return "string" == nN || "number" == nN || "symbol" == nN || "boolean" == nN ? "__proto__" !== NN : null === NN
        }(nN) ? eN["string" == typeof nN ? "string" : "hash"] : eN.map
      }

      function xn(NN, nN) {
        var eN = function(NN, nN) {
          return null == NN ? void 0 : NN[nN]
        }(NN, nN);
        return vn(eN) ? eN : void 0
      }
      var an = function(NN) {
        return AN.call(NN)
      };

      function Pn(NN, nN) {
        return !!(nN = null == nN ? tN : nN) && ("number" == typeof NN || sN.test(NN)) && NN > -1 && NN % 1 == 0 && NN < nN
      }

      function En(NN, nN) {
        if (te(NN)) return !1;
        var eN = typeof NN;
        return !("number" != eN && "symbol" != eN && "boolean" != eN && null != NN && !Fe(NN)) || iN.test(NN) || !JN.test(NN) || null != nN && NN in Object(nN)
      }

      function mn(NN) {
        return NN === NN && !Ke(NN)
      }

      function Wn(NN, nN) {
        return function(eN) {
          return null != eN && eN[NN] === nN && (void 0 !== nN || NN in Object(eN))
        }
      }(Hn && an(new Hn(new ArrayBuffer(1))) != gN || Fn && an(new Fn) != rN || fn && an(fn.resolve()) != BN || rn && an(new rn) != TN || dn && an(new dn) != XN) && (an = function(NN) {
        var nN = AN.call(NN),
          eN = nN == LN ? NN.constructor : void 0,
          tN = eN ? An(eN) : void 0;
        if (tN) switch (tN) {
          case Bn:
            return gN;
          case jn:
            return rN;
          case Tn:
            return BN;
          case hn:
            return TN;
          case Rn:
            return XN
        }
        return nN
      });
      var zn = Ne((function(NN) {
        var nN;
        NN = null == (nN = NN) ? "" : function(NN) {
          if ("string" == typeof NN) return NN;
          if (Fe(NN)) return gn ? gn.call(NN) : "";
          var nN = NN + "";
          return "0" == nN && 1 / NN == -1 / 0 ? "-0" : nN
        }(nN);
        var eN = [];
        return wN.test(NN) && eN.push(""), NN.replace(ZN, (function(NN, nN, tN, ON) {
          eN.push(tN ? ON.replace(bN, "$1") : nN || NN)
        })), eN
      }));

      function qn(NN) {
        if ("string" == typeof NN || Fe(NN)) return NN;
        var nN = NN + "";
        return "0" == nN && 1 / NN == -1 / 0 ? "-0" : nN
      }

      function An(NN) {
        if (null != NN) {
          try {
            return zN.call(NN)
          } catch (nN) {}
          try {
            return NN + ""
          } catch (nN) {}
        }
        return ""
      }

      function Ne(NN, nN) {
        if ("function" != typeof NN || nN && "function" != typeof nN) throw new TypeError("Expected a function");
        var eN = function() {
          var tN = arguments,
            ON = nN ? nN.apply(this, tN) : tN[0],
            VN = eN.cache;
          if (VN.has(ON)) return VN.get(ON);
          var uN = NN.apply(this, tN);
          return eN.cache = VN.set(ON, uN), uN
        };
        return eN.cache = new(Ne.Cache || Zn), eN
      }

      function ne(NN, nN) {
        return NN === nN || NN !== NN && nN !== nN
      }

      function ee(NN) {
        return function(NN) {
          return He(NN) && Oe(NN)
        }(NN) && qN.call(NN, "callee") && (!Vn.call(NN, "callee") || AN.call(NN) == VN)
      }
      Ne.Cache = Zn;
      var te = Array.isArray;

      function Oe(NN) {
        return null != NN && ue(NN.length) && !Ve(NN)
      }

      function Ve(NN) {
        var nN = Ke(NN) ? AN.call(NN) : "";
        return nN == fN || "[object GeneratorFunction]" == nN
      }

      function ue(NN) {
        return "number" == typeof NN && NN > -1 && NN % 1 == 0 && NN <= tN
      }

      function Ke(NN) {
        var nN = typeof NN;
        return !!NN && ("object" == nN || "function" == nN)
      }

      function He(NN) {
        return !!NN && "object" == typeof NN
      }

      function Fe(NN) {
        return "symbol" == typeof NN || He(NN) && AN.call(NN) == RN
      }
      var fe, re = IN ? (fe = IN, function(NN) {
        return fe(NN)
      }) : function(NN) {
        return He(NN) && ue(NN.length) && !!cN[AN.call(NN)]
      };

      function de(NN) {
        return Oe(NN) ? sn(NN) : Sn(NN)
      }

      function Le(NN) {
        return NN
      }
      NN.exports = function(NN, nN, eN) {
        var tN, ON = te(NN) || re(NN);
        if (nN = In(nN), null == eN)
          if (ON || Ke(NN)) {
            var VN = NN.constructor;
            eN = ON ? te(NN) ? new VN : [] : Ve(VN) && Ke(tN = tn(NN)) ? On(tN) : {}
          } else eN = {};
        return (ON ? SN : Cn)(NN, (function(NN, tN, ON) {
          return nN(eN, NN, tN, ON)
        })), eN
      }
    }(Yu, Yu.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: gu
    } = tN
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);