export const id = 211;
export const ids = [211];
export const modules = {
  10258: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => XQ,
      d: () => Mj,
      g: () => bw,
      j: () => ej
    });
    var rk = {};
    jk.r(rk), jk.d(rk, {
      e: () => Nr,
      m: () => ir,
      i: () => fr,
      n: () => pr,
      p: () => ar,
      r: () => UY,
      w: () => Zr,
      u: () => or,
      z: () => EY,
      D: () => YY,
      H: () => CY,
      J: () => zr,
      N: () => Fr,
      P: () => wY,
      Q: () => yY,
      S: () => AY,
      V: () => Hr,
      T: () => xr,
      W: () => cY,
      _: () => TY
    });
    var Yk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Qk(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }
    var wk, Tk = {
      exports: {}
    };
    var ck, yk, Uk = (wk || (wk = 1, function(kk) {
        var Rk = Object.prototype.hasOwnProperty,
          jk = "~";

        function rk() {}

        function Yk(kk, Rk, jk) {
          this.dA = kk, this.context = Rk, this.once = jk || !1
        }

        function Qk(kk, Rk, rk, Qk, wk) {
          if ("function" !== typeof rk) throw new TypeError("The listener must be a function");
          var Tk = new Yk(rk, Qk || kk, wk),
            ck = jk ? jk + Rk : Rk;
          return kk._events[ck] ? kk._events[ck].dA ? kk._events[ck] = [kk._events[ck], Tk] : kk._events[ck].push(Tk) : (kk._events[ck] = Tk, kk._eventsCount++), kk
        }

        function wk(kk, Rk) {
          0 === --kk._eventsCount ? kk._events = new rk : delete kk._events[Rk]
        }

        function Tk() {
          this._events = new rk, this._eventsCount = 0
        }
        Object.create && (rk.prototype = Object.create(null), (new rk).__proto__ || (jk = !1)), Tk.prototype.eventNames = function() {
          var kk, rk, Yk = [];
          if (0 === this._eventsCount) return Yk;
          for (rk in kk = this._events) Rk.call(kk, rk) && Yk.push(jk ? rk.slice(1) : rk);
          return Object.getOwnPropertySymbols ? Yk.concat(Object.getOwnPropertySymbols(kk)) : Yk
        }, Tk.prototype.listeners = function(kk) {
          var Rk = jk ? jk + kk : kk,
            rk = this._events[Rk];
          if (!rk) return [];
          if (rk.dA) return [rk.dA];
          for (var Yk = 0, Qk = rk.length, wk = new Array(Qk); Yk < Qk; Yk++) wk[Yk] = rk[Yk].dA;
          return wk
        }, Tk.prototype.listenerCount = function(kk) {
          var Rk = jk ? jk + kk : kk,
            rk = this._events[Rk];
          return rk ? rk.dA ? 1 : rk.length : 0
        }, Tk.prototype.emit = function(kk, Rk, rk, Yk, Qk, wk) {
          var Tk = jk ? jk + kk : kk;
          if (!this._events[Tk]) return !1;
          var ck, yk, Uk = this._events[Tk],
            Ak = arguments.length;
          if (Uk.dA) {
            switch (Uk.once && this.removeListener(kk, Uk.dA, void 0, !0), Ak) {
              case 1:
                return Uk.dA.call(Uk.context), !0;
              case 2:
                return Uk.dA.call(Uk.context, Rk), !0;
              case 3:
                return Uk.dA.call(Uk.context, Rk, rk), !0;
              case 4:
                return Uk.dA.call(Uk.context, Rk, rk, Yk), !0;
              case 5:
                return Uk.dA.call(Uk.context, Rk, rk, Yk, Qk), !0;
              case 6:
                return Uk.dA.call(Uk.context, Rk, rk, Yk, Qk, wk), !0
            }
            for (yk = 1, ck = new Array(Ak - 1); yk < Ak; yk++) ck[yk - 1] = arguments[yk];
            Uk.dA.apply(Uk.context, ck)
          } else {
            var Ck, Ek = Uk.length;
            for (yk = 0; yk < Ek; yk++) switch (Uk[yk].once && this.removeListener(kk, Uk[yk].dA, void 0, !0), Ak) {
              case 1:
                Uk[yk].dA.call(Uk[yk].context);
                break;
              case 2:
                Uk[yk].dA.call(Uk[yk].context, Rk);
                break;
              case 3:
                Uk[yk].dA.call(Uk[yk].context, Rk, rk);
                break;
              case 4:
                Uk[yk].dA.call(Uk[yk].context, Rk, rk, Yk);
                break;
              default:
                if (!ck)
                  for (Ck = 1, ck = new Array(Ak - 1); Ck < Ak; Ck++) ck[Ck - 1] = arguments[Ck];
                Uk[yk].dA.apply(Uk[yk].context, ck)
            }
          }
          return !0
        }, Tk.prototype.on = function(kk, Rk, jk) {
          return Qk(this, kk, Rk, jk, !1)
        }, Tk.prototype.once = function(kk, Rk, jk) {
          return Qk(this, kk, Rk, jk, !0)
        }, Tk.prototype.removeListener = function(kk, Rk, rk, Yk) {
          var Qk = jk ? jk + kk : kk;
          if (!this._events[Qk]) return this;
          if (!Rk) return wk(this, Qk), this;
          var Tk = this._events[Qk];
          if (Tk.dA) Tk.dA !== Rk || Yk && !Tk.once || rk && Tk.context !== rk || wk(this, Qk);
          else {
            for (var ck = 0, yk = [], Uk = Tk.length; ck < Uk; ck++)(Tk[ck].dA !== Rk || Yk && !Tk[ck].once || rk && Tk[ck].context !== rk) && yk.push(Tk[ck]);
            yk.length ? this._events[Qk] = 1 === yk.length ? yk[0] : yk : wk(this, Qk)
          }
          return this
        }, Tk.prototype.CC = function(kk) {
          var Rk;
          return kk ? (Rk = jk ? jk + kk : kk, this._events[Rk] && wk(this, Rk)) : (this._events = new rk, this._eventsCount = 0), this
        }, Tk.prototype.off = Tk.prototype.removeListener, Tk.prototype.addListener = Tk.prototype.on, Tk.prefixed = jk, Tk.EventEmitter = Tk, kk.exports = Tk
      }(Tk)), Tk.exports),
      Ak = Qk(Uk);
    ! function(kk) {
      kk.assertEqual = kk => kk, kk.assertIs = function(kk) {}, kk.assertNever = function(kk) {
        throw new Error
      }, kk.arrayToEnum = kk => {
        const Rk = {};
        for (const jk of kk) Rk[jk] = jk;
        return Rk
      }, kk.getValidEnumValues = Rk => {
        const jk = kk.objectKeys(Rk).filter((kk => "number" !== typeof Rk[Rk[kk]])),
          rk = {};
        for (const kk of jk) rk[kk] = Rk[kk];
        return kk.objectValues(rk)
      }, kk.objectValues = Rk => kk.objectKeys(Rk).map((function(kk) {
        return Rk[kk]
      })), kk.objectKeys = "function" === typeof Object.keys ? kk => Object.keys(kk) : kk => {
        const Rk = [];
        for (const jk in kk) Object.prototype.hasOwnProperty.call(kk, jk) && Rk.push(jk);
        return Rk
      }, kk.find = (kk, Rk) => {
        for (const jk of kk)
          if (Rk(jk)) return jk
      }, kk.isInteger = "function" === typeof Number.isInteger ? kk => Number.isInteger(kk) : kk => "number" === typeof kk && isFinite(kk) && Math.floor(kk) === kk, kk.joinValues = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return kk.map((kk => "string" === typeof kk ? `'${kk}'` : kk)).join(Rk)
      }, kk.jsonStringifyReplacer = (kk, Rk) => "bigint" === typeof Rk ? Rk.toString() : Rk
    }(ck || (ck = {})),
    function(kk) {
      kk.mergeShapes = (kk, Rk) => ({
        ...kk,
        ...Rk
      })
    }(yk || (yk = {}));
    const Ck = ck.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Ek = kk => {
        switch (typeof kk) {
          case "undefined":
            return Ck.undefined;
          case "string":
            return Ck.string;
          case "number":
            return isNaN(kk) ? Ck.nan : Ck.number;
          case "boolean":
            return Ck.boolean;
          case "function":
            return Ck.function;
          case "bigint":
            return Ck.bigint;
          case "symbol":
            return Ck.symbol;
          case "object":
            return Array.isArray(kk) ? Ck.array : null === kk ? Ck.null : kk.then && "function" === typeof kk.then && kk.catch && "function" === typeof kk.catch ? Ck.promise : "undefined" !== typeof Map && kk instanceof Map ? Ck.map : "undefined" !== typeof Set && kk instanceof Set ? Ck.set : "undefined" !== typeof Date && kk instanceof Date ? Ck.date : Ck.object;
          default:
            return Ck.unknown
        }
      },
      Gk = ck.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Lk extends Error {
      constructor(kk) {
        var Rk;
        super(), Rk = this, this.issues = [], this.addIssue = kk => {
          this.issues = [...this.issues, kk]
        }, this.addIssues = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Rk.issues = [...Rk.issues, ...kk]
        };
        const jk = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, jk) : this.__proto__ = jk, this.name = "ZodError", this.issues = kk
      }
      get errors() {
        return this.issues
      }
      format(kk) {
        const Rk = kk || function(kk) {
            return kk.message
          },
          jk = {
            _errors: []
          },
          rk = kk => {
            for (const Yk of kk.issues)
              if ("invalid_union" === Yk.code) Yk.unionErrors.map(rk);
              else if ("invalid_return_type" === Yk.code) rk(Yk.returnTypeError);
            else if ("invalid_arguments" === Yk.code) rk(Yk.argumentsError);
            else if (0 === Yk.path.length) jk._errors.push(Rk(Yk));
            else {
              let kk = jk,
                rk = 0;
              for (; rk < Yk.path.length;) {
                const jk = Yk.path[rk];
                rk === Yk.path.length - 1 ? (kk[jk] = kk[jk] || {
                  _errors: []
                }, kk[jk]._errors.push(Rk(Yk))) : kk[jk] = kk[jk] || {
                  _errors: []
                }, kk = kk[jk], rk++
              }
            }
          };
        return rk(this), jk
      }
      static assert(kk) {
        if (!(kk instanceof Lk)) throw new Error(`Not a ZodError: ${kk}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, ck.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kk => kk.message;
        const Rk = {},
          jk = [];
        for (const rk of this.issues) rk.path.length > 0 ? (Rk[rk.path[0]] = Rk[rk.path[0]] || [], Rk[rk.path[0]].push(kk(rk))) : jk.push(kk(rk));
        return {
          formErrors: jk,
          fieldErrors: Rk
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Lk.create = kk => new Lk(kk);
    const Dk = (kk, Rk) => {
      let jk;
      switch (kk.code) {
        case Gk.invalid_type:
          jk = kk.received === Ck.undefined ? "Required" : `Expected ${kk.expected}, received ${kk.received}`;
          break;
        case Gk.invalid_literal:
          jk = `Invalid literal value, expected ${JSON.stringify(kk.expected,ck.jsonStringifyReplacer)}`;
          break;
        case Gk.unrecognized_keys:
          jk = `Unrecognized key(s) in object: ${ck.joinValues(kk.keys,", ")}`;
          break;
        case Gk.invalid_union:
          jk = "Invalid input";
          break;
        case Gk.invalid_union_discriminator:
          jk = `Invalid discriminator value. Expected ${ck.joinValues(kk.options)}`;
          break;
        case Gk.invalid_enum_value:
          jk = `Invalid enum value. Expected ${ck.joinValues(kk.options)}, received '${kk.received}'`;
          break;
        case Gk.invalid_arguments:
          jk = "Invalid function arguments";
          break;
        case Gk.invalid_return_type:
          jk = "Invalid function return type";
          break;
        case Gk.invalid_date:
          jk = "Invalid date";
          break;
        case Gk.invalid_string:
          "object" === typeof kk.validation ? "includes" in kk.validation ? (jk = `Invalid input: must include "${kk.validation.includes}"`, "number" === typeof kk.validation.position && (jk = `${jk} at one or more positions greater than or equal to ${kk.validation.position}`)) : "startsWith" in kk.validation ? jk = `Invalid input: must start with "${kk.validation.startsWith}"` : "endsWith" in kk.validation ? jk = `Invalid input: must end with "${kk.validation.endsWith}"` : ck.assertNever(kk.validation) : jk = "regex" !== kk.validation ? `Invalid ${kk.validation}` : "Invalid";
          break;
        case Gk.too_small:
          jk = "array" === kk.type ? `Array must contain ${kk.exact?"exactly":kk.inclusive?"at least":"more than"} ${kk.minimum} element(s)` : "string" === kk.type ? `String must contain ${kk.exact?"exactly":kk.inclusive?"at least":"over"} ${kk.minimum} character(s)` : "number" === kk.type ? `Number must be ${kk.exact?"exactly equal to ":kk.inclusive?"greater than or equal to ":"greater than "}${kk.minimum}` : "date" === kk.type ? `Date must be ${kk.exact?"exactly equal to ":kk.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(kk.minimum))}` : "Invalid input";
          break;
        case Gk.too_big:
          jk = "array" === kk.type ? `Array must contain ${kk.exact?"exactly":kk.inclusive?"at most":"less than"} ${kk.maximum} element(s)` : "string" === kk.type ? `String must contain ${kk.exact?"exactly":kk.inclusive?"at most":"under"} ${kk.maximum} character(s)` : "number" === kk.type ? `Number must be ${kk.exact?"exactly":kk.inclusive?"less than or equal to":"less than"} ${kk.maximum}` : "bigint" === kk.type ? `BigInt must be ${kk.exact?"exactly":kk.inclusive?"less than or equal to":"less than"} ${kk.maximum}` : "date" === kk.type ? `Date must be ${kk.exact?"exactly":kk.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(kk.maximum))}` : "Invalid input";
          break;
        case Gk.custom:
          jk = "Invalid input";
          break;
        case Gk.invalid_intersection_types:
          jk = "Intersection results could not be merged";
          break;
        case Gk.not_multiple_of:
          jk = `Number must be a multiple of ${kk.multipleOf}`;
          break;
        case Gk.not_finite:
          jk = "Number must be finite";
          break;
        default:
          jk = Rk.defaultError, ck.assertNever(kk)
      }
      return {
        message: jk
      }
    };
    let bk = Dk;

    function Bk() {
      return bk
    }
    const Ik = kk => {
      const {
        data: Rk,
        path: jk,
        errorMaps: rk,
        issueData: Yk
      } = kk, Qk = [...jk, ...Yk.path || []], wk = {
        ...Yk,
        path: Qk
      };
      if (void 0 !== Yk.message) return {
        ...Yk,
        path: Qk,
        message: Yk.message
      };
      let Tk = "";
      const ck = rk.filter((kk => !!kk)).slice().reverse();
      for (const yk of ck) Tk = yk(wk, {
        data: Rk,
        defaultError: Tk
      }).message;
      return {
        ...Yk,
        path: Qk,
        message: Tk
      }
    };

    function dk(kk, Rk) {
      const jk = Bk(),
        rk = Ik({
          issueData: Rk,
          data: kk.data,
          path: kk.path,
          errorMaps: [kk.common.contextualErrorMap, kk.schemaErrorMap, jk, jk === Dk ? void 0 : Dk].filter((kk => !!kk))
        });
      kk.common.issues.push(rk)
    }
    class lk {
      constructor() {
        this.value = "valid"
      }
      Cx() {
        "valid" === this.value && (this.value = "Cx")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(kk, Rk) {
        const jk = [];
        for (const rk of Rk) {
          if ("aborted" === rk.status) return Sk;
          "Cx" === rk.status && kk.Cx(), jk.push(rk.value)
        }
        return {
          status: kk.value,
          value: jk
        }
      }
      static async mergeObjectAsync(kk, Rk) {
        const jk = [];
        for (const rk of Rk) {
          const kk = await rk.key,
            Rk = await rk.value;
          jk.push({
            key: kk,
            value: Rk
          })
        }
        return lk.mergeObjectSync(kk, jk)
      }
      static mergeObjectSync(kk, Rk) {
        const jk = {};
        for (const rk of Rk) {
          const {
            key: Rk,
            value: Yk
          } = rk;
          if ("aborted" === Rk.status) return Sk;
          if ("aborted" === Yk.status) return Sk;
          "Cx" === Rk.status && kk.Cx(), "Cx" === Yk.status && kk.Cx(), "__proto__" === Rk.value || "undefined" === typeof Yk.value && !rk.alwaysSet || (jk[Rk.value] = Yk.value)
        }
        return {
          status: kk.value,
          value: jk
        }
      }
    }
    const Sk = Object.freeze({
        status: "aborted"
      }),
      qk = kk => ({
        status: "Cx",
        value: kk
      }),
      nk = kk => ({
        status: "valid",
        value: kk
      }),
      Kk = kk => "aborted" === kk.status,
      ak = kk => "Cx" === kk.status,
      pk = kk => "valid" === kk.status,
      zk = kk => "undefined" !== typeof Promise && kk instanceof Promise;

    function Fk(kk, Rk, jk, rk) {
      if ("function" === typeof Rk ? kk !== Rk || !rk : !Rk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Rk.get(kk)
    }

    function Hk(kk, Rk, jk, rk, Yk) {
      if ("function" === typeof Rk ? kk !== Rk || !Yk : !Rk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Rk.set(kk, jk), jk
    }
    var Zk, tk, Xk;
    "function" === typeof SuppressedError && SuppressedError,
      function(kk) {
        kk.errToObj = kk => "string" === typeof kk ? {
          message: kk
        } : kk || {}, kk.toString = kk => "string" === typeof kk ? kk : null === kk || void 0 === kk ? void 0 : kk.message
      }(Zk || (Zk = {}));
    class xk {
      constructor(kk, Rk, jk, rk) {
        this._cachedPath = [], this.parent = kk, this.data = Rk, this._path = jk, this._key = rk
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Jk = (kk, Rk) => {
      if (pk(Rk)) return {
        success: !0,
        data: Rk.value
      };
      if (!kk.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Rk = new Lk(kk.common.issues);
          return this._error = Rk, this._error
        }
      }
    };

    function Nk(kk) {
      if (!kk) return {};
      const {
        errorMap: Rk,
        invalid_type_error: jk,
        required_error: rk,
        description: Yk
      } = kk;
      if (Rk && (jk || rk)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Rk) return {
        errorMap: Rk,
        description: Yk
      };
      return {
        errorMap: (Rk, Yk) => {
          var Qk, wk;
          const {
            message: Tk
          } = kk;
          return "invalid_enum_value" === Rk.code ? {
            message: null !== Tk && void 0 !== Tk ? Tk : Yk.defaultError
          } : "undefined" === typeof Yk.data ? {
            message: null !== (Qk = null !== Tk && void 0 !== Tk ? Tk : rk) && void 0 !== Qk ? Qk : Yk.defaultError
          } : "invalid_type" !== Rk.code ? {
            message: Yk.defaultError
          } : {
            message: null !== (wk = null !== Tk && void 0 !== Tk ? Tk : jk) && void 0 !== wk ? wk : Yk.defaultError
          }
        },
        description: Yk
      }
    }
    class vk {
      constructor(kk) {
        this.spa = this.safeParseAsync, this._def = kk, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(kk) {
        return Ek(kk.data)
      }
      _getOrReturnCtx(kk, Rk) {
        return Rk || {
          common: kk.parent.common,
          data: kk.data,
          parsedType: Ek(kk.data),
          schemaErrorMap: this._def.errorMap,
          path: kk.path,
          parent: kk.parent
        }
      }
      _processInputParams(kk) {
        return {
          status: new lk,
          ctx: {
            common: kk.parent.common,
            data: kk.data,
            parsedType: Ek(kk.data),
            schemaErrorMap: this._def.errorMap,
            path: kk.path,
            parent: kk.parent
          }
        }
      }
      _parseSync(kk) {
        const Rk = this._parse(kk);
        if (zk(Rk)) throw new Error("Synchronous parse encountered promise.");
        return Rk
      }
      _parseAsync(kk) {
        const Rk = this._parse(kk);
        return Promise.resolve(Rk)
      }
      parse(kk, Rk) {
        const jk = this.safeParse(kk, Rk);
        if (jk.success) return jk.data;
        throw jk.error
      }
      safeParse(kk, Rk) {
        var jk;
        const rk = {
            common: {
              issues: [],
              async: null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.async) && void 0 !== jk && jk,
              contextualErrorMap: null === Rk || void 0 === Rk ? void 0 : Rk.errorMap
            },
            path: (null === Rk || void 0 === Rk ? void 0 : Rk.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: kk,
            parsedType: Ek(kk)
          },
          Yk = this._parseSync({
            data: kk,
            path: rk.path,
            parent: rk
          });
        return Jk(rk, Yk)
      }
      async parseAsync(kk, Rk) {
        const jk = await this.safeParseAsync(kk, Rk);
        if (jk.success) return jk.data;
        throw jk.error
      }
      async safeParseAsync(kk, Rk) {
        const jk = {
            common: {
              issues: [],
              contextualErrorMap: null === Rk || void 0 === Rk ? void 0 : Rk.errorMap,
              async: !0
            },
            path: (null === Rk || void 0 === Rk ? void 0 : Rk.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: kk,
            parsedType: Ek(kk)
          },
          rk = this._parse({
            data: kk,
            path: jk.path,
            parent: jk
          }),
          Yk = await (zk(rk) ? rk : Promise.resolve(rk));
        return Jk(jk, Yk)
      }
      refine(kk, Rk) {
        const jk = kk => "string" === typeof Rk || "undefined" === typeof Rk ? {
          message: Rk
        } : "function" === typeof Rk ? Rk(kk) : Rk;
        return this._refinement(((Rk, rk) => {
          const Yk = kk(Rk),
            Qk = () => rk.addIssue({
              code: Gk.custom,
              ...jk(Rk)
            });
          return "undefined" !== typeof Promise && Yk instanceof Promise ? Yk.then((kk => !!kk || (Qk(), !1))) : !!Yk || (Qk(), !1)
        }))
      }
      refinement(kk, Rk) {
        return this._refinement(((jk, rk) => !!kk(jk) || (rk.addIssue("function" === typeof Rk ? Rk(jk, rk) : Rk), !1)))
      }
      _refinement(kk) {
        return new xR({
          schema: this,
          typeName: gR.ZodEffects,
          effect: {
            type: "refinement",
            refinement: kk
          }
        })
      }
      superRefine(kk) {
        return this._refinement(kk)
      }
      optional() {
        return JR.create(this, this._def)
      }
      nullable() {
        return NR.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return DR.create(this, this._def)
      }
      promise() {
        return XR.create(this, this._def)
      }
      or(kk) {
        return IR.create([this, kk], this._def)
      }
      and(kk) {
        return qR.create(this, kk, this._def)
      }
      transform(kk) {
        return new xR({
          ...Nk(this._def),
          schema: this,
          typeName: gR.ZodEffects,
          effect: {
            type: "transform",
            transform: kk
          }
        })
      }
      default (kk) {
        const Rk = "function" === typeof kk ? kk : () => kk;
        return new vR({
          ...Nk(this._def),
          innerType: this,
          defaultValue: Rk,
          typeName: gR.ZodDefault
        })
      }
      brand() {
        return new sR({
          typeName: gR.ZodBranded,
          type: this,
          ...Nk(this._def)
        })
      } catch (kk) {
        const Rk = "function" === typeof kk ? kk : () => kk;
        return new fR({
          ...Nk(this._def),
          innerType: this,
          catchValue: Rk,
          typeName: gR.ZodCatch
        })
      }
      describe(kk) {
        return new(0, this.constructor)({
          ...this._def,
          description: kk
        })
      }
      pipe(kk) {
        return uR.create(this, kk)
      }
      readonly() {
        return PR.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const fk = /^c[^\s-]{8,}$/i,
      ik = /^[0-9a-z]+$/,
      Vk = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      sk = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      uk = /^[a-z0-9_-]{21}$/i,
      Pk = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      mk = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let hk;
    const gk = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ek = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Wk = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Ok = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Mk = new RegExp(`^${Ok}$`);

    function kR(kk) {
      let Rk = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return kk.precision ? Rk = `${Rk}\\.\\d{${kk.precision}}` : null == kk.precision && (Rk = `${Rk}(\\.\\d+)?`), Rk
    }

    function RR(kk) {
      let Rk = `${Ok}T${kR(kk)}`;
      const jk = [];
      return jk.push(kk.local ? "Z?" : "Z"), kk.offset && jk.push("([+-]\\d{2}:?\\d{2})"), Rk = `${Rk}(${jk.join("|")})`, new RegExp(`^${Rk}$`)
    }

    function jR(kk, Rk) {
      return !("v4" !== Rk && Rk || !gk.test(kk)) || !("v6" !== Rk && Rk || !ek.test(kk))
    }
    class rR extends vk {
      _parse(kk) {
        this._def.coerce && (kk.data = String(kk.data));
        if (this._getType(kk) !== Ck.string) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.string,
            received: Rk.parsedType
          }), Sk
        }
        const Rk = new lk;
        let jk;
        for (const Yk of this._def.checks)
          if ("min" === Yk.kind) kk.data.length < Yk.value && (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
            code: Gk.too_small,
            minimum: Yk.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Yk.message
          }), Rk.Cx());
          else if ("max" === Yk.kind) kk.data.length > Yk.value && (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          code: Gk.too_big,
          maximum: Yk.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Yk.message
        }), Rk.Cx());
        else if ("length" === Yk.kind) {
          const rk = kk.data.length > Yk.value,
            Qk = kk.data.length < Yk.value;
          (rk || Qk) && (jk = this._getOrReturnCtx(kk, jk), rk ? dk(jk, {
            code: Gk.too_big,
            maximum: Yk.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Yk.message
          }) : Qk && dk(jk, {
            code: Gk.too_small,
            minimum: Yk.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Yk.message
          }), Rk.Cx())
        } else if ("email" === Yk.kind) mk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "email",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("emoji" === Yk.kind) hk || (hk = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), hk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "emoji",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("uuid" === Yk.kind) sk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "uuid",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("nanoid" === Yk.kind) uk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "nanoid",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("cuid" === Yk.kind) fk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "cuid",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("cuid2" === Yk.kind) ik.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "cuid2",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("ulid" === Yk.kind) Vk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "ulid",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx());
        else if ("url" === Yk.kind) try {
          new URL(kk.data)
        } catch (rk) {
          jk = this._getOrReturnCtx(kk, jk), dk(jk, {
            validation: "url",
            code: Gk.invalid_string,
            message: Yk.message
          }), Rk.Cx()
        } else if ("regex" === Yk.kind) {
          Yk.regex.lastIndex = 0;
          Yk.regex.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
            validation: "regex",
            code: Gk.invalid_string,
            message: Yk.message
          }), Rk.Cx())
        } else if ("trim" === Yk.kind) kk.data = kk.data.trim();
        else if ("includes" === Yk.kind) kk.data.includes(Yk.value, Yk.position) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          code: Gk.invalid_string,
          validation: {
            includes: Yk.value,
            position: Yk.position
          },
          message: Yk.message
        }), Rk.Cx());
        else if ("toLowerCase" === Yk.kind) kk.data = kk.data.toLowerCase();
        else if ("toUpperCase" === Yk.kind) kk.data = kk.data.toUpperCase();
        else if ("startsWith" === Yk.kind) kk.data.startsWith(Yk.value) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          code: Gk.invalid_string,
          validation: {
            startsWith: Yk.value
          },
          message: Yk.message
        }), Rk.Cx());
        else if ("endsWith" === Yk.kind) kk.data.endsWith(Yk.value) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          code: Gk.invalid_string,
          validation: {
            endsWith: Yk.value
          },
          message: Yk.message
        }), Rk.Cx());
        else if ("datetime" === Yk.kind) {
          RR(Yk).test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
            code: Gk.invalid_string,
            validation: "datetime",
            message: Yk.message
          }), Rk.Cx())
        } else if ("date" === Yk.kind) {
          Mk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
            code: Gk.invalid_string,
            validation: "date",
            message: Yk.message
          }), Rk.Cx())
        } else if ("time" === Yk.kind) {
          new RegExp(`^${kR(Yk)}$`).test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
            code: Gk.invalid_string,
            validation: "time",
            message: Yk.message
          }), Rk.Cx())
        } else "duration" === Yk.kind ? Pk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "duration",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx()) : "ip" === Yk.kind ? jR(kk.data, Yk.version) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "ip",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx()) : "base64" === Yk.kind ? Wk.test(kk.data) || (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          validation: "base64",
          code: Gk.invalid_string,
          message: Yk.message
        }), Rk.Cx()) : ck.assertNever(Yk);
        return {
          status: Rk.value,
          value: kk.data
        }
      }
      _regex(kk, Rk, jk) {
        return this.refinement((Rk => kk.test(Rk)), {
          validation: Rk,
          code: Gk.invalid_string,
          ...Zk.errToObj(jk)
        })
      }
      _addCheck(kk) {
        return new rR({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      email(kk) {
        return this._addCheck({
          kind: "email",
          ...Zk.errToObj(kk)
        })
      }
      url(kk) {
        return this._addCheck({
          kind: "url",
          ...Zk.errToObj(kk)
        })
      }
      emoji(kk) {
        return this._addCheck({
          kind: "emoji",
          ...Zk.errToObj(kk)
        })
      }
      uuid(kk) {
        return this._addCheck({
          kind: "uuid",
          ...Zk.errToObj(kk)
        })
      }
      nanoid(kk) {
        return this._addCheck({
          kind: "nanoid",
          ...Zk.errToObj(kk)
        })
      }
      cuid(kk) {
        return this._addCheck({
          kind: "cuid",
          ...Zk.errToObj(kk)
        })
      }
      cuid2(kk) {
        return this._addCheck({
          kind: "cuid2",
          ...Zk.errToObj(kk)
        })
      }
      ulid(kk) {
        return this._addCheck({
          kind: "ulid",
          ...Zk.errToObj(kk)
        })
      }
      base64(kk) {
        return this._addCheck({
          kind: "base64",
          ...Zk.errToObj(kk)
        })
      }
      ip(kk) {
        return this._addCheck({
          kind: "ip",
          ...Zk.errToObj(kk)
        })
      }
      datetime(kk) {
        var Rk, jk;
        return "string" === typeof kk ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: kk
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === kk || void 0 === kk ? void 0 : kk.precision) ? null : null === kk || void 0 === kk ? void 0 : kk.precision,
          offset: null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.offset) && void 0 !== Rk && Rk,
          local: null !== (jk = null === kk || void 0 === kk ? void 0 : kk.local) && void 0 !== jk && jk,
          ...Zk.errToObj(null === kk || void 0 === kk ? void 0 : kk.message)
        })
      }
      date(kk) {
        return this._addCheck({
          kind: "date",
          message: kk
        })
      }
      time(kk) {
        return "string" === typeof kk ? this._addCheck({
          kind: "time",
          precision: null,
          message: kk
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === kk || void 0 === kk ? void 0 : kk.precision) ? null : null === kk || void 0 === kk ? void 0 : kk.precision,
          ...Zk.errToObj(null === kk || void 0 === kk ? void 0 : kk.message)
        })
      }
      duration(kk) {
        return this._addCheck({
          kind: "duration",
          ...Zk.errToObj(kk)
        })
      }
      regex(kk, Rk) {
        return this._addCheck({
          kind: "regex",
          regex: kk,
          ...Zk.errToObj(Rk)
        })
      }
      includes(kk, Rk) {
        return this._addCheck({
          kind: "includes",
          value: kk,
          position: null === Rk || void 0 === Rk ? void 0 : Rk.position,
          ...Zk.errToObj(null === Rk || void 0 === Rk ? void 0 : Rk.message)
        })
      }
      startsWith(kk, Rk) {
        return this._addCheck({
          kind: "startsWith",
          value: kk,
          ...Zk.errToObj(Rk)
        })
      }
      endsWith(kk, Rk) {
        return this._addCheck({
          kind: "endsWith",
          value: kk,
          ...Zk.errToObj(Rk)
        })
      }
      min(kk, Rk) {
        return this._addCheck({
          kind: "min",
          value: kk,
          ...Zk.errToObj(Rk)
        })
      }
      max(kk, Rk) {
        return this._addCheck({
          kind: "max",
          value: kk,
          ...Zk.errToObj(Rk)
        })
      }
      length(kk, Rk) {
        return this._addCheck({
          kind: "length",
          value: kk,
          ...Zk.errToObj(Rk)
        })
      }
      nonempty(kk) {
        return this.min(1, Zk.errToObj(kk))
      }
      trim() {
        return new rR({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new rR({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new rR({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((kk => "datetime" === kk.kind))
      }
      get isDate() {
        return !!this._def.checks.find((kk => "date" === kk.kind))
      }
      get isTime() {
        return !!this._def.checks.find((kk => "time" === kk.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((kk => "duration" === kk.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((kk => "email" === kk.kind))
      }
      get isURL() {
        return !!this._def.checks.find((kk => "url" === kk.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((kk => "emoji" === kk.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((kk => "uuid" === kk.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((kk => "nanoid" === kk.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((kk => "cuid" === kk.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((kk => "cuid2" === kk.kind))
      }
      get isULID() {
        return !!this._def.checks.find((kk => "ulid" === kk.kind))
      }
      get isIP() {
        return !!this._def.checks.find((kk => "ip" === kk.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((kk => "base64" === kk.kind))
      }
      get minLength() {
        let kk = null;
        for (const Rk of this._def.checks) "min" === Rk.kind && (null === kk || Rk.value > kk) && (kk = Rk.value);
        return kk
      }
      get maxLength() {
        let kk = null;
        for (const Rk of this._def.checks) "max" === Rk.kind && (null === kk || Rk.value < kk) && (kk = Rk.value);
        return kk
      }
    }

    function YR(kk, Rk) {
      const jk = (kk.toString().split(".")[1] || "").length,
        rk = (Rk.toString().split(".")[1] || "").length,
        Yk = jk > rk ? jk : rk;
      return parseInt(kk.toFixed(Yk).replace(".", "")) % parseInt(Rk.toFixed(Yk).replace(".", "")) / Math.pow(10, Yk)
    }
    rR.create = kk => {
      var Rk;
      return new rR({
        checks: [],
        typeName: gR.ZodString,
        coerce: null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.coerce) && void 0 !== Rk && Rk,
        ...Nk(kk)
      })
    };
    class QR extends vk {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(kk) {
        this._def.coerce && (kk.data = Number(kk.data));
        if (this._getType(kk) !== Ck.number) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.number,
            received: Rk.parsedType
          }), Sk
        }
        let Rk;
        const jk = new lk;
        for (const rk of this._def.checks)
          if ("int" === rk.kind) ck.isInteger(kk.data) || (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
            code: Gk.invalid_type,
            expected: "integer",
            received: "float",
            message: rk.message
          }), jk.Cx());
          else if ("min" === rk.kind) {
          (rk.inclusive ? kk.data < rk.value : kk.data <= rk.value) && (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
            code: Gk.too_small,
            minimum: rk.value,
            type: "number",
            inclusive: rk.inclusive,
            exact: !1,
            message: rk.message
          }), jk.Cx())
        } else if ("max" === rk.kind) {
          (rk.inclusive ? kk.data > rk.value : kk.data >= rk.value) && (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
            code: Gk.too_big,
            maximum: rk.value,
            type: "number",
            inclusive: rk.inclusive,
            exact: !1,
            message: rk.message
          }), jk.Cx())
        } else "multipleOf" === rk.kind ? 0 !== YR(kk.data, rk.value) && (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
          code: Gk.not_multiple_of,
          multipleOf: rk.value,
          message: rk.message
        }), jk.Cx()) : "finite" === rk.kind ? Number.isFinite(kk.data) || (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
          code: Gk.not_finite,
          message: rk.message
        }), jk.Cx()) : ck.assertNever(rk);
        return {
          status: jk.value,
          value: kk.data
        }
      }
      gte(kk, Rk) {
        return this.setLimit("min", kk, !0, Zk.toString(Rk))
      }
      gt(kk, Rk) {
        return this.setLimit("min", kk, !1, Zk.toString(Rk))
      }
      lte(kk, Rk) {
        return this.setLimit("max", kk, !0, Zk.toString(Rk))
      }
      lt(kk, Rk) {
        return this.setLimit("max", kk, !1, Zk.toString(Rk))
      }
      setLimit(kk, Rk, jk, rk) {
        return new QR({
          ...this._def,
          checks: [...this._def.checks, {
            kind: kk,
            value: Rk,
            inclusive: jk,
            message: Zk.toString(rk)
          }]
        })
      }
      _addCheck(kk) {
        return new QR({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      int(kk) {
        return this._addCheck({
          kind: "int",
          message: Zk.toString(kk)
        })
      }
      positive(kk) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Zk.toString(kk)
        })
      }
      negative(kk) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Zk.toString(kk)
        })
      }
      nonpositive(kk) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Zk.toString(kk)
        })
      }
      nonnegative(kk) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Zk.toString(kk)
        })
      }
      multipleOf(kk, Rk) {
        return this._addCheck({
          kind: "multipleOf",
          value: kk,
          message: Zk.toString(Rk)
        })
      }
      finite(kk) {
        return this._addCheck({
          kind: "finite",
          message: Zk.toString(kk)
        })
      }
      safe(kk) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Zk.toString(kk)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Zk.toString(kk)
        })
      }
      get minValue() {
        let kk = null;
        for (const Rk of this._def.checks) "min" === Rk.kind && (null === kk || Rk.value > kk) && (kk = Rk.value);
        return kk
      }
      get maxValue() {
        let kk = null;
        for (const Rk of this._def.checks) "max" === Rk.kind && (null === kk || Rk.value < kk) && (kk = Rk.value);
        return kk
      }
      get isInt() {
        return !!this._def.checks.find((kk => "int" === kk.kind || "multipleOf" === kk.kind && ck.isInteger(kk.value)))
      }
      get isFinite() {
        let kk = null,
          Rk = null;
        for (const jk of this._def.checks) {
          if ("finite" === jk.kind || "int" === jk.kind || "multipleOf" === jk.kind) return !0;
          "min" === jk.kind ? (null === Rk || jk.value > Rk) && (Rk = jk.value) : "max" === jk.kind && (null === kk || jk.value < kk) && (kk = jk.value)
        }
        return Number.isFinite(Rk) && Number.isFinite(kk)
      }
    }
    QR.create = kk => new QR({
      checks: [],
      typeName: gR.ZodNumber,
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      ...Nk(kk)
    });
    class wR extends vk {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(kk) {
        this._def.coerce && (kk.data = BigInt(kk.data));
        if (this._getType(kk) !== Ck.bigint) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.bigint,
            received: Rk.parsedType
          }), Sk
        }
        let Rk;
        const jk = new lk;
        for (const rk of this._def.checks)
          if ("min" === rk.kind) {
            (rk.inclusive ? kk.data < rk.value : kk.data <= rk.value) && (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
              code: Gk.too_small,
              type: "bigint",
              minimum: rk.value,
              inclusive: rk.inclusive,
              message: rk.message
            }), jk.Cx())
          } else if ("max" === rk.kind) {
          (rk.inclusive ? kk.data > rk.value : kk.data >= rk.value) && (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
            code: Gk.too_big,
            type: "bigint",
            maximum: rk.value,
            inclusive: rk.inclusive,
            message: rk.message
          }), jk.Cx())
        } else "multipleOf" === rk.kind ? kk.data % rk.value !== BigInt(0) && (Rk = this._getOrReturnCtx(kk, Rk), dk(Rk, {
          code: Gk.not_multiple_of,
          multipleOf: rk.value,
          message: rk.message
        }), jk.Cx()) : ck.assertNever(rk);
        return {
          status: jk.value,
          value: kk.data
        }
      }
      gte(kk, Rk) {
        return this.setLimit("min", kk, !0, Zk.toString(Rk))
      }
      gt(kk, Rk) {
        return this.setLimit("min", kk, !1, Zk.toString(Rk))
      }
      lte(kk, Rk) {
        return this.setLimit("max", kk, !0, Zk.toString(Rk))
      }
      lt(kk, Rk) {
        return this.setLimit("max", kk, !1, Zk.toString(Rk))
      }
      setLimit(kk, Rk, jk, rk) {
        return new wR({
          ...this._def,
          checks: [...this._def.checks, {
            kind: kk,
            value: Rk,
            inclusive: jk,
            message: Zk.toString(rk)
          }]
        })
      }
      _addCheck(kk) {
        return new wR({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      positive(kk) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Zk.toString(kk)
        })
      }
      negative(kk) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Zk.toString(kk)
        })
      }
      nonpositive(kk) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Zk.toString(kk)
        })
      }
      nonnegative(kk) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Zk.toString(kk)
        })
      }
      multipleOf(kk, Rk) {
        return this._addCheck({
          kind: "multipleOf",
          value: kk,
          message: Zk.toString(Rk)
        })
      }
      get minValue() {
        let kk = null;
        for (const Rk of this._def.checks) "min" === Rk.kind && (null === kk || Rk.value > kk) && (kk = Rk.value);
        return kk
      }
      get maxValue() {
        let kk = null;
        for (const Rk of this._def.checks) "max" === Rk.kind && (null === kk || Rk.value < kk) && (kk = Rk.value);
        return kk
      }
    }
    wR.create = kk => {
      var Rk;
      return new wR({
        checks: [],
        typeName: gR.ZodBigInt,
        coerce: null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.coerce) && void 0 !== Rk && Rk,
        ...Nk(kk)
      })
    };
    class TR extends vk {
      _parse(kk) {
        this._def.coerce && (kk.data = Boolean(kk.data));
        if (this._getType(kk) !== Ck.boolean) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.boolean,
            received: Rk.parsedType
          }), Sk
        }
        return nk(kk.data)
      }
    }
    TR.create = kk => new TR({
      typeName: gR.ZodBoolean,
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      ...Nk(kk)
    });
    class cR extends vk {
      _parse(kk) {
        this._def.coerce && (kk.data = new Date(kk.data));
        if (this._getType(kk) !== Ck.date) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.date,
            received: Rk.parsedType
          }), Sk
        }
        if (isNaN(kk.data.getTime())) {
          return dk(this._getOrReturnCtx(kk), {
            code: Gk.invalid_date
          }), Sk
        }
        const Rk = new lk;
        let jk;
        for (const rk of this._def.checks) "min" === rk.kind ? kk.data.getTime() < rk.value && (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          code: Gk.too_small,
          message: rk.message,
          inclusive: !0,
          exact: !1,
          minimum: rk.value,
          type: "date"
        }), Rk.Cx()) : "max" === rk.kind ? kk.data.getTime() > rk.value && (jk = this._getOrReturnCtx(kk, jk), dk(jk, {
          code: Gk.too_big,
          message: rk.message,
          inclusive: !0,
          exact: !1,
          maximum: rk.value,
          type: "date"
        }), Rk.Cx()) : ck.assertNever(rk);
        return {
          status: Rk.value,
          value: new Date(kk.data.getTime())
        }
      }
      _addCheck(kk) {
        return new cR({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      min(kk, Rk) {
        return this._addCheck({
          kind: "min",
          value: kk.getTime(),
          message: Zk.toString(Rk)
        })
      }
      max(kk, Rk) {
        return this._addCheck({
          kind: "max",
          value: kk.getTime(),
          message: Zk.toString(Rk)
        })
      }
      get minDate() {
        let kk = null;
        for (const Rk of this._def.checks) "min" === Rk.kind && (null === kk || Rk.value > kk) && (kk = Rk.value);
        return null != kk ? new Date(kk) : null
      }
      get maxDate() {
        let kk = null;
        for (const Rk of this._def.checks) "max" === Rk.kind && (null === kk || Rk.value < kk) && (kk = Rk.value);
        return null != kk ? new Date(kk) : null
      }
    }
    cR.create = kk => new cR({
      checks: [],
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      typeName: gR.ZodDate,
      ...Nk(kk)
    });
    class yR extends vk {
      _parse(kk) {
        if (this._getType(kk) !== Ck.symbol) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.symbol,
            received: Rk.parsedType
          }), Sk
        }
        return nk(kk.data)
      }
    }
    yR.create = kk => new yR({
      typeName: gR.ZodSymbol,
      ...Nk(kk)
    });
    class UR extends vk {
      _parse(kk) {
        if (this._getType(kk) !== Ck.undefined) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.undefined,
            received: Rk.parsedType
          }), Sk
        }
        return nk(kk.data)
      }
    }
    UR.create = kk => new UR({
      typeName: gR.ZodUndefined,
      ...Nk(kk)
    });
    class AR extends vk {
      _parse(kk) {
        if (this._getType(kk) !== Ck.null) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.null,
            received: Rk.parsedType
          }), Sk
        }
        return nk(kk.data)
      }
    }
    AR.create = kk => new AR({
      typeName: gR.ZodNull,
      ...Nk(kk)
    });
    class CR extends vk {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(kk) {
        return nk(kk.data)
      }
    }
    CR.create = kk => new CR({
      typeName: gR.ZodAny,
      ...Nk(kk)
    });
    class ER extends vk {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(kk) {
        return nk(kk.data)
      }
    }
    ER.create = kk => new ER({
      typeName: gR.ZodUnknown,
      ...Nk(kk)
    });
    class GR extends vk {
      _parse(kk) {
        const Rk = this._getOrReturnCtx(kk);
        return dk(Rk, {
          code: Gk.invalid_type,
          expected: Ck.never,
          received: Rk.parsedType
        }), Sk
      }
    }
    GR.create = kk => new GR({
      typeName: gR.ZodNever,
      ...Nk(kk)
    });
    class LR extends vk {
      _parse(kk) {
        if (this._getType(kk) !== Ck.undefined) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.void,
            received: Rk.parsedType
          }), Sk
        }
        return nk(kk.data)
      }
    }
    LR.create = kk => new LR({
      typeName: gR.ZodVoid,
      ...Nk(kk)
    });
    class DR extends vk {
      _parse(kk) {
        const {
          ctx: Rk,
          status: jk
        } = this._processInputParams(kk), rk = this._def;
        if (Rk.parsedType !== Ck.array) return dk(Rk, {
          code: Gk.invalid_type,
          expected: Ck.array,
          received: Rk.parsedType
        }), Sk;
        if (null !== rk.exactLength) {
          const kk = Rk.data.length > rk.exactLength.value,
            Yk = Rk.data.length < rk.exactLength.value;
          (kk || Yk) && (dk(Rk, {
            code: kk ? Gk.too_big : Gk.too_small,
            minimum: Yk ? rk.exactLength.value : void 0,
            maximum: kk ? rk.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: rk.exactLength.message
          }), jk.Cx())
        }
        if (null !== rk.minLength && Rk.data.length < rk.minLength.value && (dk(Rk, {
            code: Gk.too_small,
            minimum: rk.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: rk.minLength.message
          }), jk.Cx()), null !== rk.maxLength && Rk.data.length > rk.maxLength.value && (dk(Rk, {
            code: Gk.too_big,
            maximum: rk.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: rk.maxLength.message
          }), jk.Cx()), Rk.common.async) return Promise.all([...Rk.data].map(((kk, jk) => rk.type._parseAsync(new xk(Rk, kk, Rk.path, jk))))).then((kk => lk.mergeArray(jk, kk)));
        const Yk = [...Rk.data].map(((kk, jk) => rk.type._parseSync(new xk(Rk, kk, Rk.path, jk))));
        return lk.mergeArray(jk, Yk)
      }
      get element() {
        return this._def.type
      }
      min(kk, Rk) {
        return new DR({
          ...this._def,
          minLength: {
            value: kk,
            message: Zk.toString(Rk)
          }
        })
      }
      max(kk, Rk) {
        return new DR({
          ...this._def,
          maxLength: {
            value: kk,
            message: Zk.toString(Rk)
          }
        })
      }
      length(kk, Rk) {
        return new DR({
          ...this._def,
          exactLength: {
            value: kk,
            message: Zk.toString(Rk)
          }
        })
      }
      nonempty(kk) {
        return this.min(1, kk)
      }
    }

    function bR(kk) {
      if (kk instanceof BR) {
        const Rk = {};
        for (const jk in kk.shape) {
          const rk = kk.shape[jk];
          Rk[jk] = JR.create(bR(rk))
        }
        return new BR({
          ...kk._def,
          shape: () => Rk
        })
      }
      return kk instanceof DR ? new DR({
        ...kk._def,
        type: bR(kk.element)
      }) : kk instanceof JR ? JR.create(bR(kk.unwrap())) : kk instanceof NR ? NR.create(bR(kk.unwrap())) : kk instanceof nR ? nR.create(kk.items.map((kk => bR(kk)))) : kk
    }
    DR.create = (kk, Rk) => new DR({
      type: kk,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: gR.ZodArray,
      ...Nk(Rk)
    });
    class BR extends vk {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const kk = this._def.shape(),
          Rk = ck.objectKeys(kk);
        return this._cached = {
          shape: kk,
          keys: Rk
        }
      }
      _parse(kk) {
        if (this._getType(kk) !== Ck.object) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.object,
            received: Rk.parsedType
          }), Sk
        }
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk), {
          shape: rk,
          keys: Yk
        } = this._getCached(), Qk = [];
        if (!(this._def.catchall instanceof GR && "strip" === this._def.unknownKeys))
          for (const Tk in jk.data) Yk.includes(Tk) || Qk.push(Tk);
        const wk = [];
        for (const Tk of Yk) {
          const kk = rk[Tk],
            Rk = jk.data[Tk];
          wk.push({
            key: {
              status: "valid",
              value: Tk
            },
            value: kk._parse(new xk(jk, Rk, jk.path, Tk)),
            alwaysSet: Tk in jk.data
          })
        }
        if (this._def.catchall instanceof GR) {
          const kk = this._def.unknownKeys;
          if ("passthrough" === kk)
            for (const Rk of Qk) wk.push({
              key: {
                status: "valid",
                value: Rk
              },
              value: {
                status: "valid",
                value: jk.data[Rk]
              }
            });
          else if ("strict" === kk) Qk.length > 0 && (dk(jk, {
            code: Gk.unrecognized_keys,
            keys: Qk
          }), Rk.Cx());
          else if ("strip" !== kk) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const kk = this._def.catchall;
          for (const Rk of Qk) {
            const rk = jk.data[Rk];
            wk.push({
              key: {
                status: "valid",
                value: Rk
              },
              value: kk._parse(new xk(jk, rk, jk.path, Rk)),
              alwaysSet: Rk in jk.data
            })
          }
        }
        return jk.common.async ? Promise.resolve().then((async () => {
          const kk = [];
          for (const Rk of wk) {
            const jk = await Rk.key,
              rk = await Rk.value;
            kk.push({
              key: jk,
              value: rk,
              alwaysSet: Rk.alwaysSet
            })
          }
          return kk
        })).then((kk => lk.mergeObjectSync(Rk, kk))) : lk.mergeObjectSync(Rk, wk)
      }
      get shape() {
        return this._def.shape()
      }
      strict(kk) {
        return Zk.errToObj, new BR({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== kk ? {
            errorMap: (Rk, jk) => {
              var rk, Yk, Qk, wk;
              const Tk = null !== (Qk = null === (Yk = (rk = this._def).errorMap) || void 0 === Yk ? void 0 : Yk.call(rk, Rk, jk).message) && void 0 !== Qk ? Qk : jk.defaultError;
              return "unrecognized_keys" === Rk.code ? {
                message: null !== (wk = Zk.errToObj(kk).message) && void 0 !== wk ? wk : Tk
              } : {
                message: Tk
              }
            }
          } : {}
        })
      }
      strip() {
        return new BR({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new BR({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(kk) {
        return new BR({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...kk
          })
        })
      }
      merge(kk) {
        return new BR({
          unknownKeys: kk._def.unknownKeys,
          catchall: kk._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...kk._def.shape()
          }),
          typeName: gR.ZodObject
        })
      }
      setKey(kk, Rk) {
        return this.augment({
          [kk]: Rk
        })
      }
      catchall(kk) {
        return new BR({
          ...this._def,
          catchall: kk
        })
      }
      lE(kk) {
        const Rk = {};
        return ck.objectKeys(kk).forEach((jk => {
          kk[jk] && this.shape[jk] && (Rk[jk] = this.shape[jk])
        })), new BR({
          ...this._def,
          shape: () => Rk
        })
      }
      omit(kk) {
        const Rk = {};
        return ck.objectKeys(this.shape).forEach((jk => {
          kk[jk] || (Rk[jk] = this.shape[jk])
        })), new BR({
          ...this._def,
          shape: () => Rk
        })
      }
      deepPartial() {
        return bR(this)
      }
      partial(kk) {
        const Rk = {};
        return ck.objectKeys(this.shape).forEach((jk => {
          const rk = this.shape[jk];
          kk && !kk[jk] ? Rk[jk] = rk : Rk[jk] = rk.optional()
        })), new BR({
          ...this._def,
          shape: () => Rk
        })
      }
      required(kk) {
        const Rk = {};
        return ck.objectKeys(this.shape).forEach((jk => {
          if (kk && !kk[jk]) Rk[jk] = this.shape[jk];
          else {
            let kk = this.shape[jk];
            for (; kk instanceof JR;) kk = kk._def.innerType;
            Rk[jk] = kk
          }
        })), new BR({
          ...this._def,
          shape: () => Rk
        })
      }
      keyof() {
        return ZR(ck.objectKeys(this.shape))
      }
    }
    BR.create = (kk, Rk) => new BR({
      shape: () => kk,
      unknownKeys: "strip",
      catchall: GR.create(),
      typeName: gR.ZodObject,
      ...Nk(Rk)
    }), BR.strictCreate = (kk, Rk) => new BR({
      shape: () => kk,
      unknownKeys: "strict",
      catchall: GR.create(),
      typeName: gR.ZodObject,
      ...Nk(Rk)
    }), BR.lazycreate = (kk, Rk) => new BR({
      shape: kk,
      unknownKeys: "strip",
      catchall: GR.create(),
      typeName: gR.ZodObject,
      ...Nk(Rk)
    });
    class IR extends vk {
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk), jk = this._def.options;
        if (Rk.common.async) return Promise.all(jk.map((async kk => {
          const jk = {
            ...Rk,
            common: {
              ...Rk.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await kk._parseAsync({
              data: Rk.data,
              path: Rk.path,
              parent: jk
            }),
            ctx: jk
          }
        }))).then((function(kk) {
          for (const Rk of kk)
            if ("valid" === Rk.result.status) return Rk.result;
          for (const rk of kk)
            if ("Cx" === rk.result.status) return Rk.common.issues.push(...rk.ctx.common.issues), rk.result;
          const jk = kk.map((kk => new Lk(kk.ctx.common.issues)));
          return dk(Rk, {
            code: Gk.invalid_union,
            unionErrors: jk
          }), Sk
        }));
        {
          let kk;
          const rk = [];
          for (const Qk of jk) {
            const jk = {
                ...Rk,
                common: {
                  ...Rk.common,
                  issues: []
                },
                parent: null
              },
              Yk = Qk._parseSync({
                data: Rk.data,
                path: Rk.path,
                parent: jk
              });
            if ("valid" === Yk.status) return Yk;
            "Cx" !== Yk.status || kk || (kk = {
              result: Yk,
              ctx: jk
            }), jk.common.issues.length && rk.push(jk.common.issues)
          }
          if (kk) return Rk.common.issues.push(...kk.ctx.common.issues), kk.result;
          const Yk = rk.map((kk => new Lk(kk)));
          return dk(Rk, {
            code: Gk.invalid_union,
            unionErrors: Yk
          }), Sk
        }
      }
      get options() {
        return this._def.options
      }
    }
    IR.create = (kk, Rk) => new IR({
      options: kk,
      typeName: gR.ZodUnion,
      ...Nk(Rk)
    });
    const dR = kk => kk instanceof FR ? dR(kk.schema) : kk instanceof xR ? dR(kk.innerType()) : kk instanceof HR ? [kk.value] : kk instanceof oR ? kk.options : kk instanceof tR ? ck.objectValues(kk.enum) : kk instanceof vR ? dR(kk._def.innerType) : kk instanceof UR ? [void 0] : kk instanceof AR ? [null] : kk instanceof JR ? [void 0, ...dR(kk.unwrap())] : kk instanceof NR ? [null, ...dR(kk.unwrap())] : kk instanceof sR || kk instanceof PR ? dR(kk.unwrap()) : kk instanceof fR ? dR(kk._def.innerType) : [];
    class lR extends vk {
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk);
        if (Rk.parsedType !== Ck.object) return dk(Rk, {
          code: Gk.invalid_type,
          expected: Ck.object,
          received: Rk.parsedType
        }), Sk;
        const jk = this.discriminator,
          rk = Rk.data[jk],
          Yk = this.optionsMap.get(rk);
        return Yk ? Rk.common.async ? Yk._parseAsync({
          data: Rk.data,
          path: Rk.path,
          parent: Rk
        }) : Yk._parseSync({
          data: Rk.data,
          path: Rk.path,
          parent: Rk
        }) : (dk(Rk, {
          code: Gk.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [jk]
        }), Sk)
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
      static create(kk, Rk, jk) {
        const rk = new Map;
        for (const Yk of Rk) {
          const Rk = dR(Yk.shape[kk]);
          if (!Rk.length) throw new Error(`A discriminator value for key \`${kk}\` could not be extracted from all schema options`);
          for (const jk of Rk) {
            if (rk.has(jk)) throw new Error(`Discriminator property ${String(kk)} has duplicate value ${String(jk)}`);
            rk.set(jk, Yk)
          }
        }
        return new lR({
          typeName: gR.ZodDiscriminatedUnion,
          discriminator: kk,
          options: Rk,
          optionsMap: rk,
          ...Nk(jk)
        })
      }
    }

    function SR(kk, Rk) {
      const jk = Ek(kk),
        rk = Ek(Rk);
      if (kk === Rk) return {
        valid: !0,
        data: kk
      };
      if (jk === Ck.object && rk === Ck.object) {
        const jk = ck.objectKeys(Rk),
          rk = ck.objectKeys(kk).filter((kk => -1 !== jk.indexOf(kk))),
          Yk = {
            ...kk,
            ...Rk
          };
        for (const Qk of rk) {
          const jk = SR(kk[Qk], Rk[Qk]);
          if (!jk.valid) return {
            valid: !1
          };
          Yk[Qk] = jk.data
        }
        return {
          valid: !0,
          data: Yk
        }
      }
      if (jk === Ck.array && rk === Ck.array) {
        if (kk.length !== Rk.length) return {
          valid: !1
        };
        const jk = [];
        for (let rk = 0; rk < kk.length; rk++) {
          const Yk = SR(kk[rk], Rk[rk]);
          if (!Yk.valid) return {
            valid: !1
          };
          jk.push(Yk.data)
        }
        return {
          valid: !0,
          data: jk
        }
      }
      return jk === Ck.date && rk === Ck.date && +kk === +Rk ? {
        valid: !0,
        data: kk
      } : {
        valid: !1
      }
    }
    class qR extends vk {
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk), rk = (kk, rk) => {
          if (Kk(kk) || Kk(rk)) return Sk;
          const Yk = SR(kk.value, rk.value);
          return Yk.valid ? ((ak(kk) || ak(rk)) && Rk.Cx(), {
            status: Rk.value,
            value: Yk.data
          }) : (dk(jk, {
            code: Gk.invalid_intersection_types
          }), Sk)
        };
        return jk.common.async ? Promise.all([this._def.left._parseAsync({
          data: jk.data,
          path: jk.path,
          parent: jk
        }), this._def.right._parseAsync({
          data: jk.data,
          path: jk.path,
          parent: jk
        })]).then((kk => {
          let [Rk, jk] = kk;
          return rk(Rk, jk)
        })) : rk(this._def.left._parseSync({
          data: jk.data,
          path: jk.path,
          parent: jk
        }), this._def.right._parseSync({
          data: jk.data,
          path: jk.path,
          parent: jk
        }))
      }
    }
    qR.create = (kk, Rk, jk) => new qR({
      left: kk,
      right: Rk,
      typeName: gR.ZodIntersection,
      ...Nk(jk)
    });
    class nR extends vk {
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk);
        if (jk.parsedType !== Ck.array) return dk(jk, {
          code: Gk.invalid_type,
          expected: Ck.array,
          received: jk.parsedType
        }), Sk;
        if (jk.data.length < this._def.items.length) return dk(jk, {
          code: Gk.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Sk;
        !this._def.rest && jk.data.length > this._def.items.length && (dk(jk, {
          code: Gk.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Rk.Cx());
        const rk = [...jk.data].map(((kk, Rk) => {
          const rk = this._def.items[Rk] || this._def.rest;
          return rk ? rk._parse(new xk(jk, kk, jk.path, Rk)) : null
        })).filter((kk => !!kk));
        return jk.common.async ? Promise.all(rk).then((kk => lk.mergeArray(Rk, kk))) : lk.mergeArray(Rk, rk)
      }
      get items() {
        return this._def.items
      }
      rest(kk) {
        return new nR({
          ...this._def,
          rest: kk
        })
      }
    }
    nR.create = (kk, Rk) => {
      if (!Array.isArray(kk)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new nR({
        items: kk,
        typeName: gR.ZodTuple,
        rest: null,
        ...Nk(Rk)
      })
    };
    class KR extends vk {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk);
        if (jk.parsedType !== Ck.object) return dk(jk, {
          code: Gk.invalid_type,
          expected: Ck.object,
          received: jk.parsedType
        }), Sk;
        const rk = [],
          Yk = this._def.keyType,
          Qk = this._def.valueType;
        for (const wk in jk.data) rk.push({
          key: Yk._parse(new xk(jk, wk, jk.path, wk)),
          value: Qk._parse(new xk(jk, jk.data[wk], jk.path, wk)),
          alwaysSet: wk in jk.data
        });
        return jk.common.async ? lk.mergeObjectAsync(Rk, rk) : lk.mergeObjectSync(Rk, rk)
      }
      get element() {
        return this._def.valueType
      }
      static create(kk, Rk, jk) {
        return new KR(Rk instanceof vk ? {
          keyType: kk,
          valueType: Rk,
          typeName: gR.ZodRecord,
          ...Nk(jk)
        } : {
          keyType: rR.create(),
          valueType: kk,
          typeName: gR.ZodRecord,
          ...Nk(Rk)
        })
      }
    }
    class aR extends vk {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk);
        if (jk.parsedType !== Ck.map) return dk(jk, {
          code: Gk.invalid_type,
          expected: Ck.map,
          received: jk.parsedType
        }), Sk;
        const rk = this._def.keyType,
          Yk = this._def.valueType,
          Qk = [...jk.data.entries()].map(((kk, Rk) => {
            let [Qk, wk] = kk;
            return {
              key: rk._parse(new xk(jk, Qk, jk.path, [Rk, "key"])),
              value: Yk._parse(new xk(jk, wk, jk.path, [Rk, "value"]))
            }
          }));
        if (jk.common.async) {
          const kk = new Map;
          return Promise.resolve().then((async () => {
            for (const jk of Qk) {
              const rk = await jk.key,
                Yk = await jk.value;
              if ("aborted" === rk.status || "aborted" === Yk.status) return Sk;
              "Cx" !== rk.status && "Cx" !== Yk.status || Rk.Cx(), kk.set(rk.value, Yk.value)
            }
            return {
              status: Rk.value,
              value: kk
            }
          }))
        } {
          const kk = new Map;
          for (const jk of Qk) {
            const rk = jk.key,
              Yk = jk.value;
            if ("aborted" === rk.status || "aborted" === Yk.status) return Sk;
            "Cx" !== rk.status && "Cx" !== Yk.status || Rk.Cx(), kk.set(rk.value, Yk.value)
          }
          return {
            status: Rk.value,
            value: kk
          }
        }
      }
    }
    aR.create = (kk, Rk, jk) => new aR({
      valueType: Rk,
      keyType: kk,
      typeName: gR.ZodMap,
      ...Nk(jk)
    });
    class pR extends vk {
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk);
        if (jk.parsedType !== Ck.set) return dk(jk, {
          code: Gk.invalid_type,
          expected: Ck.set,
          received: jk.parsedType
        }), Sk;
        const rk = this._def;
        null !== rk.minSize && jk.data.size < rk.minSize.value && (dk(jk, {
          code: Gk.too_small,
          minimum: rk.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: rk.minSize.message
        }), Rk.Cx()), null !== rk.maxSize && jk.data.size > rk.maxSize.value && (dk(jk, {
          code: Gk.too_big,
          maximum: rk.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: rk.maxSize.message
        }), Rk.Cx());
        const Yk = this._def.valueType;

        function Qk(kk) {
          const jk = new Set;
          for (const rk of kk) {
            if ("aborted" === rk.status) return Sk;
            "Cx" === rk.status && Rk.Cx(), jk.add(rk.value)
          }
          return {
            status: Rk.value,
            value: jk
          }
        }
        const wk = [...jk.data.values()].map(((kk, Rk) => Yk._parse(new xk(jk, kk, jk.path, Rk))));
        return jk.common.async ? Promise.all(wk).then((kk => Qk(kk))) : Qk(wk)
      }
      min(kk, Rk) {
        return new pR({
          ...this._def,
          minSize: {
            value: kk,
            message: Zk.toString(Rk)
          }
        })
      }
      max(kk, Rk) {
        return new pR({
          ...this._def,
          maxSize: {
            value: kk,
            message: Zk.toString(Rk)
          }
        })
      }
      size(kk, Rk) {
        return this.min(kk, Rk).max(kk, Rk)
      }
      nonempty(kk) {
        return this.min(1, kk)
      }
    }
    pR.create = (kk, Rk) => new pR({
      valueType: kk,
      minSize: null,
      maxSize: null,
      typeName: gR.ZodSet,
      ...Nk(Rk)
    });
    class zR extends vk {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk);
        if (Rk.parsedType !== Ck.function) return dk(Rk, {
          code: Gk.invalid_type,
          expected: Ck.function,
          received: Rk.parsedType
        }), Sk;

        function jk(kk, jk) {
          return Ik({
            data: kk,
            path: Rk.path,
            errorMaps: [Rk.common.contextualErrorMap, Rk.schemaErrorMap, Bk(), Dk].filter((kk => !!kk)),
            issueData: {
              code: Gk.invalid_arguments,
              argumentsError: jk
            }
          })
        }

        function rk(kk, jk) {
          return Ik({
            data: kk,
            path: Rk.path,
            errorMaps: [Rk.common.contextualErrorMap, Rk.schemaErrorMap, Bk(), Dk].filter((kk => !!kk)),
            issueData: {
              code: Gk.invalid_return_type,
              returnTypeError: jk
            }
          })
        }
        const Yk = {
            errorMap: Rk.common.contextualErrorMap
          },
          Qk = Rk.data;
        if (this._def.returns instanceof XR) {
          const kk = this;
          return nk((async function() {
            for (var Rk = arguments.length, wk = new Array(Rk), Tk = 0; Tk < Rk; Tk++) wk[Tk] = arguments[Tk];
            const ck = new Lk([]),
              yk = await kk._def.args.parseAsync(wk, Yk).catch((kk => {
                throw ck.addIssue(jk(wk, kk)), ck
              })),
              Uk = await Reflect.apply(Qk, this, yk);
            return await kk._def.returns._def.type.parseAsync(Uk, Yk).catch((kk => {
              throw ck.addIssue(rk(Uk, kk)), ck
            }))
          }))
        } {
          const kk = this;
          return nk((function() {
            for (var Rk = arguments.length, wk = new Array(Rk), Tk = 0; Tk < Rk; Tk++) wk[Tk] = arguments[Tk];
            const ck = kk._def.args.safeParse(wk, Yk);
            if (!ck.success) throw new Lk([jk(wk, ck.error)]);
            const yk = Reflect.apply(Qk, this, ck.data),
              Uk = kk._def.returns.safeParse(yk, Yk);
            if (!Uk.success) throw new Lk([rk(yk, Uk.error)]);
            return Uk.data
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
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return new zR({
          ...this._def,
          args: nR.create(Rk).rest(ER.create())
        })
      }
      returns(kk) {
        return new zR({
          ...this._def,
          returns: kk
        })
      }
      implement(kk) {
        return this.parse(kk)
      }
      strictImplement(kk) {
        return this.parse(kk)
      }
      static create(kk, Rk, jk) {
        return new zR({
          args: kk || nR.create([]).rest(ER.create()),
          returns: Rk || ER.create(),
          typeName: gR.ZodFunction,
          ...Nk(jk)
        })
      }
    }
    class FR extends vk {
      get schema() {
        return this._def.getter()
      }
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk);
        return this._def.getter()._parse({
          data: Rk.data,
          path: Rk.path,
          parent: Rk
        })
      }
    }
    FR.create = (kk, Rk) => new FR({
      getter: kk,
      typeName: gR.ZodLazy,
      ...Nk(Rk)
    });
    class HR extends vk {
      _parse(kk) {
        if (kk.data !== this._def.value) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            received: Rk.data,
            code: Gk.invalid_literal,
            expected: this._def.value
          }), Sk
        }
        return {
          status: "valid",
          value: kk.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function ZR(kk, Rk) {
      return new oR({
        values: kk,
        typeName: gR.ZodEnum,
        ...Nk(Rk)
      })
    }
    HR.create = (kk, Rk) => new HR({
      value: kk,
      typeName: gR.ZodLiteral,
      ...Nk(Rk)
    });
    class oR extends vk {
      constructor() {
        super(...arguments), tk.set(this, void 0)
      }
      _parse(kk) {
        if ("string" !== typeof kk.data) {
          const Rk = this._getOrReturnCtx(kk),
            jk = this._def.values;
          return dk(Rk, {
            expected: ck.joinValues(jk),
            received: Rk.parsedType,
            code: Gk.invalid_type
          }), Sk
        }
        if (Fk(this, tk) || Hk(this, tk, new Set(this._def.values)), !Fk(this, tk).has(kk.data)) {
          const Rk = this._getOrReturnCtx(kk),
            jk = this._def.values;
          return dk(Rk, {
            received: Rk.data,
            code: Gk.invalid_enum_value,
            options: jk
          }), Sk
        }
        return nk(kk.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const kk = {};
        for (const Rk of this._def.values) kk[Rk] = Rk;
        return kk
      }
      get Values() {
        const kk = {};
        for (const Rk of this._def.values) kk[Rk] = Rk;
        return kk
      }
      get Enum() {
        const kk = {};
        for (const Rk of this._def.values) kk[Rk] = Rk;
        return kk
      }
      extract(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return oR.create(kk, {
          ...this._def,
          ...Rk
        })
      }
      exclude(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return oR.create(this.options.filter((Rk => !kk.includes(Rk))), {
          ...this._def,
          ...Rk
        })
      }
    }
    tk = new WeakMap, oR.create = ZR;
    class tR extends vk {
      constructor() {
        super(...arguments), Xk.set(this, void 0)
      }
      _parse(kk) {
        const Rk = ck.getValidEnumValues(this._def.values),
          jk = this._getOrReturnCtx(kk);
        if (jk.parsedType !== Ck.string && jk.parsedType !== Ck.number) {
          const kk = ck.objectValues(Rk);
          return dk(jk, {
            expected: ck.joinValues(kk),
            received: jk.parsedType,
            code: Gk.invalid_type
          }), Sk
        }
        if (Fk(this, Xk) || Hk(this, Xk, new Set(ck.getValidEnumValues(this._def.values))), !Fk(this, Xk).has(kk.data)) {
          const kk = ck.objectValues(Rk);
          return dk(jk, {
            received: jk.data,
            code: Gk.invalid_enum_value,
            options: kk
          }), Sk
        }
        return nk(kk.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Xk = new WeakMap, tR.create = (kk, Rk) => new tR({
      values: kk,
      typeName: gR.ZodNativeEnum,
      ...Nk(Rk)
    });
    class XR extends vk {
      unwrap() {
        return this._def.type
      }
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk);
        if (Rk.parsedType !== Ck.promise && !1 === Rk.common.async) return dk(Rk, {
          code: Gk.invalid_type,
          expected: Ck.promise,
          received: Rk.parsedType
        }), Sk;
        const jk = Rk.parsedType === Ck.promise ? Rk.data : Promise.resolve(Rk.data);
        return nk(jk.then((kk => this._def.type.parseAsync(kk, {
          path: Rk.path,
          errorMap: Rk.common.contextualErrorMap
        }))))
      }
    }
    XR.create = (kk, Rk) => new XR({
      type: kk,
      typeName: gR.ZodPromise,
      ...Nk(Rk)
    });
    class xR extends vk {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === gR.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk), rk = this._def.effect || null, Yk = {
          addIssue: kk => {
            dk(jk, kk), kk.fatal ? Rk.abort() : Rk.Cx()
          },
          get path() {
            return jk.path
          }
        };
        if (Yk.addIssue = Yk.addIssue.bind(Yk), "preprocess" === rk.type) {
          const kk = rk.transform(jk.data, Yk);
          if (jk.common.async) return Promise.resolve(kk).then((async kk => {
            if ("aborted" === Rk.value) return Sk;
            const rk = await this._def.schema._parseAsync({
              data: kk,
              path: jk.path,
              parent: jk
            });
            return "aborted" === rk.status ? Sk : "Cx" === rk.status || "Cx" === Rk.value ? qk(rk.value) : rk
          }));
          {
            if ("aborted" === Rk.value) return Sk;
            const rk = this._def.schema._parseSync({
              data: kk,
              path: jk.path,
              parent: jk
            });
            return "aborted" === rk.status ? Sk : "Cx" === rk.status || "Cx" === Rk.value ? qk(rk.value) : rk
          }
        }
        if ("refinement" === rk.type) {
          const kk = kk => {
            const Rk = rk.refinement(kk, Yk);
            if (jk.common.async) return Promise.resolve(Rk);
            if (Rk instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return kk
          };
          if (!1 === jk.common.async) {
            const rk = this._def.schema._parseSync({
              data: jk.data,
              path: jk.path,
              parent: jk
            });
            return "aborted" === rk.status ? Sk : ("Cx" === rk.status && Rk.Cx(), kk(rk.value), {
              status: Rk.value,
              value: rk.value
            })
          }
          return this._def.schema._parseAsync({
            data: jk.data,
            path: jk.path,
            parent: jk
          }).then((jk => "aborted" === jk.status ? Sk : ("Cx" === jk.status && Rk.Cx(), kk(jk.value).then((() => ({
            status: Rk.value,
            value: jk.value
          }))))))
        }
        if ("transform" === rk.type) {
          if (!1 === jk.common.async) {
            const kk = this._def.schema._parseSync({
              data: jk.data,
              path: jk.path,
              parent: jk
            });
            if (!pk(kk)) return kk;
            const Qk = rk.transform(kk.value, Yk);
            if (Qk instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Rk.value,
              value: Qk
            }
          }
          return this._def.schema._parseAsync({
            data: jk.data,
            path: jk.path,
            parent: jk
          }).then((kk => pk(kk) ? Promise.resolve(rk.transform(kk.value, Yk)).then((kk => ({
            status: Rk.value,
            value: kk
          }))) : kk))
        }
        ck.assertNever(rk)
      }
    }
    xR.create = (kk, Rk, jk) => new xR({
      schema: kk,
      typeName: gR.ZodEffects,
      effect: Rk,
      ...Nk(jk)
    }), xR.createWithPreprocess = (kk, Rk, jk) => new xR({
      schema: Rk,
      effect: {
        type: "preprocess",
        transform: kk
      },
      typeName: gR.ZodEffects,
      ...Nk(jk)
    });
    class JR extends vk {
      _parse(kk) {
        return this._getType(kk) === Ck.undefined ? nk(void 0) : this._def.innerType._parse(kk)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    JR.create = (kk, Rk) => new JR({
      innerType: kk,
      typeName: gR.ZodOptional,
      ...Nk(Rk)
    });
    class NR extends vk {
      _parse(kk) {
        return this._getType(kk) === Ck.null ? nk(null) : this._def.innerType._parse(kk)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    NR.create = (kk, Rk) => new NR({
      innerType: kk,
      typeName: gR.ZodNullable,
      ...Nk(Rk)
    });
    class vR extends vk {
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk);
        let jk = Rk.data;
        return Rk.parsedType === Ck.undefined && (jk = this._def.defaultValue()), this._def.innerType._parse({
          data: jk,
          path: Rk.path,
          parent: Rk
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    vR.create = (kk, Rk) => new vR({
      innerType: kk,
      typeName: gR.ZodDefault,
      defaultValue: "function" === typeof Rk.default ? Rk.default : () => Rk.default,
      ...Nk(Rk)
    });
    class fR extends vk {
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk), jk = {
          ...Rk,
          common: {
            ...Rk.common,
            issues: []
          }
        }, rk = this._def.innerType._parse({
          data: jk.data,
          path: jk.path,
          parent: {
            ...jk
          }
        });
        return zk(rk) ? rk.then((kk => ({
          status: "valid",
          value: "valid" === kk.status ? kk.value : this._def.catchValue({
            get error() {
              return new Lk(jk.common.issues)
            },
            input: jk.data
          })
        }))) : {
          status: "valid",
          value: "valid" === rk.status ? rk.value : this._def.catchValue({
            get error() {
              return new Lk(jk.common.issues)
            },
            input: jk.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    fR.create = (kk, Rk) => new fR({
      innerType: kk,
      typeName: gR.ZodCatch,
      catchValue: "function" === typeof Rk.catch ? Rk.catch : () => Rk.catch,
      ...Nk(Rk)
    });
    class iR extends vk {
      _parse(kk) {
        if (this._getType(kk) !== Ck.nan) {
          const Rk = this._getOrReturnCtx(kk);
          return dk(Rk, {
            code: Gk.invalid_type,
            expected: Ck.nan,
            received: Rk.parsedType
          }), Sk
        }
        return {
          status: "valid",
          value: kk.data
        }
      }
    }
    iR.create = kk => new iR({
      typeName: gR.ZodNaN,
      ...Nk(kk)
    });
    const VR = Symbol("zod_brand");
    class sR extends vk {
      _parse(kk) {
        const {
          ctx: Rk
        } = this._processInputParams(kk), jk = Rk.data;
        return this._def.type._parse({
          data: jk,
          path: Rk.path,
          parent: Rk
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class uR extends vk {
      _parse(kk) {
        const {
          status: Rk,
          ctx: jk
        } = this._processInputParams(kk);
        if (jk.common.async) {
          return (async () => {
            const kk = await this._def.in._parseAsync({
              data: jk.data,
              path: jk.path,
              parent: jk
            });
            return "aborted" === kk.status ? Sk : "Cx" === kk.status ? (Rk.Cx(), qk(kk.value)) : this._def.out._parseAsync({
              data: kk.value,
              path: jk.path,
              parent: jk
            })
          })()
        } {
          const kk = this._def.in._parseSync({
            data: jk.data,
            path: jk.path,
            parent: jk
          });
          return "aborted" === kk.status ? Sk : "Cx" === kk.status ? (Rk.Cx(), {
            status: "Cx",
            value: kk.value
          }) : this._def.out._parseSync({
            data: kk.value,
            path: jk.path,
            parent: jk
          })
        }
      }
      static create(kk, Rk) {
        return new uR({
          in: kk,
          out: Rk,
          typeName: gR.ZodPipeline
        })
      }
    }
    class PR extends vk {
      _parse(kk) {
        const Rk = this._def.innerType._parse(kk),
          jk = kk => (pk(kk) && (kk.value = Object.freeze(kk.value)), kk);
        return zk(Rk) ? Rk.then((kk => jk(kk))) : jk(Rk)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function mR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        jk = arguments.length > 2 ? arguments[2] : void 0;
      return kk ? CR.create().superRefine(((rk, Yk) => {
        var Qk, wk;
        if (!kk(rk)) {
          const kk = "function" === typeof Rk ? Rk(rk) : "string" === typeof Rk ? {
              message: Rk
            } : Rk,
            Tk = null === (wk = null !== (Qk = kk.fatal) && void 0 !== Qk ? Qk : jk) || void 0 === wk || wk,
            ck = "string" === typeof kk ? {
              message: kk
            } : kk;
          Yk.addIssue({
            code: "custom",
            ...ck,
            fatal: Tk
          })
        }
      })) : CR.create()
    }
    PR.create = (kk, Rk) => new PR({
      innerType: kk,
      typeName: gR.ZodReadonly,
      ...Nk(Rk)
    });
    const hR = {
      object: BR.lazycreate
    };
    var gR;
    ! function(kk) {
      kk.ZodString = "ZodString", kk.ZodNumber = "ZodNumber", kk.ZodNaN = "ZodNaN", kk.ZodBigInt = "ZodBigInt", kk.ZodBoolean = "ZodBoolean", kk.ZodDate = "ZodDate", kk.ZodSymbol = "ZodSymbol", kk.ZodUndefined = "ZodUndefined", kk.ZodNull = "ZodNull", kk.ZodAny = "ZodAny", kk.ZodUnknown = "ZodUnknown", kk.ZodNever = "ZodNever", kk.ZodVoid = "ZodVoid", kk.ZodArray = "ZodArray", kk.ZodObject = "ZodObject", kk.ZodUnion = "ZodUnion", kk.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", kk.ZodIntersection = "ZodIntersection", kk.ZodTuple = "ZodTuple", kk.ZodRecord = "ZodRecord", kk.ZodMap = "ZodMap", kk.ZodSet = "ZodSet", kk.ZodFunction = "ZodFunction", kk.ZodLazy = "ZodLazy", kk.ZodLiteral = "ZodLiteral", kk.ZodEnum = "ZodEnum", kk.ZodEffects = "ZodEffects", kk.ZodNativeEnum = "ZodNativeEnum", kk.ZodOptional = "ZodOptional", kk.ZodNullable = "ZodNullable", kk.ZodDefault = "ZodDefault", kk.ZodCatch = "ZodCatch", kk.ZodPromise = "ZodPromise", kk.ZodBranded = "ZodBranded", kk.ZodPipeline = "ZodPipeline", kk.ZodReadonly = "ZodReadonly"
    }(gR || (gR = {}));
    const eR = rR.create,
      WR = QR.create,
      OR = iR.create,
      MR = wR.create,
      kj = TR.create,
      Rj = cR.create,
      jj = yR.create,
      rj = UR.create,
      Yj = AR.create,
      Qj = CR.create,
      wj = ER.create,
      Tj = GR.create,
      cj = LR.create,
      yj = DR.create,
      Uj = BR.create,
      Aj = BR.strictCreate,
      Cj = IR.create,
      Ej = lR.create,
      Gj = qR.create,
      Lj = nR.create,
      Dj = KR.create,
      bj = aR.create,
      Bj = pR.create,
      Ij = zR.create,
      dj = FR.create,
      lj = HR.create,
      Sj = oR.create,
      qj = tR.create,
      nj = XR.create,
      Kj = xR.create,
      aj = JR.create,
      pj = NR.create,
      zj = xR.createWithPreprocess,
      Fj = uR.create,
      Hj = {
        string: kk => rR.create({
          ...kk,
          coerce: !0
        }),
        number: kk => QR.create({
          ...kk,
          coerce: !0
        }),
        boolean: kk => TR.create({
          ...kk,
          coerce: !0
        }),
        bigint: kk => wR.create({
          ...kk,
          coerce: !0
        }),
        date: kk => cR.create({
          ...kk,
          coerce: !0
        })
      },
      Zj = Sk;
    var oj, tj = Object.freeze({
        __proto__: null,
        defaultErrorMap: Dk,
        setErrorMap: function(kk) {
          bk = kk
        },
        getErrorMap: Bk,
        makeIssue: Ik,
        EMPTY_PATH: [],
        addIssueToContext: dk,
        ParseStatus: lk,
        INVALID: Sk,
        DIRTY: qk,
        OK: nk,
        isAborted: Kk,
        isDirty: ak,
        isValid: pk,
        isAsync: zk,
        get util() {
          return ck
        },
        get objectUtil() {
          return yk
        },
        ZodParsedType: Ck,
        getParsedType: Ek,
        ZodType: vk,
        datetimeRegex: RR,
        ZodString: rR,
        ZodNumber: QR,
        ZodBigInt: wR,
        ZodBoolean: TR,
        ZodDate: cR,
        ZodSymbol: yR,
        ZodUndefined: UR,
        ZodNull: AR,
        ZodAny: CR,
        ZodUnknown: ER,
        ZodNever: GR,
        ZodVoid: LR,
        ZodArray: DR,
        ZodObject: BR,
        ZodUnion: IR,
        ZodDiscriminatedUnion: lR,
        ZodIntersection: qR,
        ZodTuple: nR,
        ZodRecord: KR,
        ZodMap: aR,
        ZodSet: pR,
        ZodFunction: zR,
        ZodLazy: FR,
        ZodLiteral: HR,
        ZodEnum: oR,
        ZodNativeEnum: tR,
        ZodPromise: XR,
        ZodEffects: xR,
        ZodTransformer: xR,
        ZodOptional: JR,
        ZodNullable: NR,
        ZodDefault: vR,
        ZodCatch: fR,
        ZodNaN: iR,
        BRAND: VR,
        ZodBranded: sR,
        ZodPipeline: uR,
        ZodReadonly: PR,
        custom: mR,
        Schema: vk,
        ZodSchema: vk,
        late: hR,
        get ZodFirstPartyTypeKind() {
          return gR
        },
        coerce: Hj,
        any: Qj,
        array: yj,
        bigint: MR,
        boolean: kj,
        date: Rj,
        discriminatedUnion: Ej,
        effect: Kj,
        enum: Sj,
        function: Ij,
        instanceof: function(kk) {
          return mR((Rk => Rk instanceof kk), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${kk.name}`
          })
        },
        intersection: Gj,
        lazy: dj,
        literal: lj,
        map: bj,
        nan: OR,
        nativeEnum: qj,
        never: Tj,
        null: Yj,
        nullable: pj,
        number: WR,
        object: Uj,
        oboolean: () => kj().optional(),
        onumber: () => WR().optional(),
        optional: aj,
        ostring: () => eR().optional(),
        pipeline: Fj,
        preprocess: zj,
        promise: nj,
        record: Dj,
        set: Bj,
        strictObject: Aj,
        string: eR,
        symbol: jj,
        transformer: Kj,
        tuple: Lj,
        undefined: rj,
        union: Cj,
        unknown: wj,
        void: cj,
        NEVER: Zj,
        ZodIssueCode: Gk,
        quotelessJson: kk => JSON.stringify(kk, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Lk
      }),
      Xj = {
        exports: {}
      };
    var xj = (oj || (oj = 1, function(kk) {
        var Rk = function(kk) {
          var jk = 1e7,
            rk = 9007199254740992,
            Yk = Ck(rk),
            Qk = "0123456789abcdefghijklmnopqrstuvwxyz",
            wk = "function" === typeof BigInt;

          function Tk(kk, Rk, jk, rk) {
            return "undefined" === typeof kk ? Tk[0] : "undefined" === typeof Rk || 10 === +Rk && !jk ? Ok(kk) : mk(kk, Rk, jk, rk)
          }

          function ck(kk, Rk) {
            this.value = kk, this.sign = Rk, this.isSmall = !1
          }

          function yk(kk) {
            this.value = kk, this.sign = kk < 0, this.isSmall = !0
          }

          function Uk(kk) {
            this.value = kk
          }

          function Ak(kk) {
            return -rk < kk && kk < rk
          }

          function Ck(kk) {
            return kk < 1e7 ? [kk] : kk < 1e14 ? [kk % 1e7, Math.floor(kk / 1e7)] : [kk % 1e7, Math.floor(kk / 1e7) % 1e7, Math.floor(kk / 1e14)]
          }

          function Ek(kk) {
            Gk(kk);
            var Rk = kk.length;
            if (Rk < 4 && Hk(kk, Yk) < 0) switch (Rk) {
              case 0:
                return 0;
              case 1:
                return kk[0];
              case 2:
                return kk[0] + kk[1] * jk;
              default:
                return kk[0] + (kk[1] + kk[2] * jk) * jk
            }
            return kk
          }

          function Gk(kk) {
            for (var Rk = kk.length; 0 === kk[--Rk];);
            kk.length = Rk + 1
          }

          function Lk(kk) {
            for (var Rk = new Array(kk), jk = -1; ++jk < kk;) Rk[jk] = 0;
            return Rk
          }

          function Dk(kk) {
            return kk > 0 ? Math.floor(kk) : Math.ceil(kk)
          }

          function bk(kk, Rk) {
            var rk, Yk, Qk = kk.length,
              wk = Rk.length,
              Tk = new Array(Qk),
              ck = 0,
              yk = jk;
            for (Yk = 0; Yk < wk; Yk++) ck = (rk = kk[Yk] + Rk[Yk] + ck) >= yk ? 1 : 0, Tk[Yk] = rk - ck * yk;
            for (; Yk < Qk;) ck = (rk = kk[Yk] + ck) === yk ? 1 : 0, Tk[Yk++] = rk - ck * yk;
            return ck > 0 && Tk.push(ck), Tk
          }

          function Bk(kk, Rk) {
            return kk.length >= Rk.length ? bk(kk, Rk) : bk(Rk, kk)
          }

          function Ik(kk, Rk) {
            var rk, Yk, Qk = kk.length,
              wk = new Array(Qk),
              Tk = jk;
            for (Yk = 0; Yk < Qk; Yk++) rk = kk[Yk] - Tk + Rk, Rk = Math.floor(rk / Tk), wk[Yk] = rk - Rk * Tk, Rk += 1;
            for (; Rk > 0;) wk[Yk++] = Rk % Tk, Rk = Math.floor(Rk / Tk);
            return wk
          }

          function dk(kk, Rk) {
            var rk, Yk, Qk = kk.length,
              wk = Rk.length,
              Tk = new Array(Qk),
              ck = 0,
              yk = jk;
            for (rk = 0; rk < wk; rk++)(Yk = kk[rk] - ck - Rk[rk]) < 0 ? (Yk += yk, ck = 1) : ck = 0, Tk[rk] = Yk;
            for (rk = wk; rk < Qk; rk++) {
              if (!((Yk = kk[rk] - ck) < 0)) {
                Tk[rk++] = Yk;
                break
              }
              Yk += yk, Tk[rk] = Yk
            }
            for (; rk < Qk; rk++) Tk[rk] = kk[rk];
            return Gk(Tk), Tk
          }

          function lk(kk, Rk, rk) {
            var Yk, Qk, wk = kk.length,
              Tk = new Array(wk),
              Uk = -Rk,
              Ak = jk;
            for (Yk = 0; Yk < wk; Yk++) Qk = kk[Yk] + Uk, Uk = Math.floor(Qk / Ak), Qk %= Ak, Tk[Yk] = Qk < 0 ? Qk + Ak : Qk;
            return "number" === typeof(Tk = Ek(Tk)) ? (rk && (Tk = -Tk), new yk(Tk)) : new ck(Tk, rk)
          }

          function Sk(kk, Rk) {
            var rk, Yk, Qk, wk, Tk = kk.length,
              ck = Rk.length,
              yk = Lk(Tk + ck),
              Uk = jk;
            for (Qk = 0; Qk < Tk; ++Qk) {
              wk = kk[Qk];
              for (var Ak = 0; Ak < ck; ++Ak) rk = wk * Rk[Ak] + yk[Qk + Ak], Yk = Math.floor(rk / Uk), yk[Qk + Ak] = rk - Yk * Uk, yk[Qk + Ak + 1] += Yk
            }
            return Gk(yk), yk
          }

          function qk(kk, Rk) {
            var rk, Yk, Qk = kk.length,
              wk = new Array(Qk),
              Tk = jk,
              ck = 0;
            for (Yk = 0; Yk < Qk; Yk++) rk = kk[Yk] * Rk + ck, ck = Math.floor(rk / Tk), wk[Yk] = rk - ck * Tk;
            for (; ck > 0;) wk[Yk++] = ck % Tk, ck = Math.floor(ck / Tk);
            return wk
          }

          function nk(kk, Rk) {
            for (var jk = []; Rk-- > 0;) jk.push(0);
            return jk.concat(kk)
          }

          function Kk(kk, Rk) {
            var jk = Math.max(kk.length, Rk.length);
            if (jk <= 30) return Sk(kk, Rk);
            jk = Math.ceil(jk / 2);
            var rk = kk.slice(jk),
              Yk = kk.slice(0, jk),
              Qk = Rk.slice(jk),
              wk = Rk.slice(0, jk),
              Tk = Kk(Yk, wk),
              ck = Kk(rk, Qk),
              yk = Kk(Bk(Yk, rk), Bk(wk, Qk)),
              Uk = Bk(Bk(Tk, nk(dk(dk(yk, Tk), ck), jk)), nk(ck, 2 * jk));
            return Gk(Uk), Uk
          }

          function ak(kk, Rk, rk) {
            return new ck(kk < jk ? qk(Rk, kk) : Sk(Rk, Ck(kk)), rk)
          }

          function pk(kk) {
            var Rk, rk, Yk, Qk, wk = kk.length,
              Tk = Lk(wk + wk),
              ck = jk;
            for (Yk = 0; Yk < wk; Yk++) {
              rk = 0 - (Qk = kk[Yk]) * Qk;
              for (var yk = Yk; yk < wk; yk++) Rk = Qk * kk[yk] * 2 + Tk[Yk + yk] + rk, rk = Math.floor(Rk / ck), Tk[Yk + yk] = Rk - rk * ck;
              Tk[Yk + wk] = rk
            }
            return Gk(Tk), Tk
          }

          function zk(kk, Rk) {
            var rk, Yk, Qk, wk, Tk = kk.length,
              ck = Lk(Tk),
              yk = jk;
            for (Qk = 0, rk = Tk - 1; rk >= 0; --rk) Qk = (wk = Qk * yk + kk[rk]) - (Yk = Dk(wk / Rk)) * Rk, ck[rk] = 0 | Yk;
            return [ck, 0 | Qk]
          }

          function Fk(kk, Rk) {
            var rk, Yk = Ok(Rk);
            if (wk) return [new Uk(kk.value / Yk.value), new Uk(kk.value % Yk.value)];
            var Qk, Ak = kk.value,
              bk = Yk.value;
            if (0 === bk) throw new Error("Cannot divide by zero");
            if (kk.isSmall) return Yk.isSmall ? [new yk(Dk(Ak / bk)), new yk(Ak % bk)] : [Tk[0], kk];
            if (Yk.isSmall) {
              if (1 === bk) return [kk, Tk[0]];
              if (-1 == bk) return [kk.MC(), Tk[0]];
              var Bk = Math.abs(bk);
              if (Bk < jk) {
                Qk = Ek((rk = zk(Ak, Bk))[0]);
                var Ik = rk[1];
                return kk.sign && (Ik = -Ik), "number" === typeof Qk ? (kk.sign !== Yk.sign && (Qk = -Qk), [new yk(Qk), new yk(Ik)]) : [new ck(Qk, kk.sign !== Yk.sign), new yk(Ik)]
              }
              bk = Ck(Bk)
            }
            var lk = Hk(Ak, bk);
            if (-1 === lk) return [Tk[0], kk];
            if (0 === lk) return [Tk[kk.sign === Yk.sign ? 1 : -1], Tk[0]];
            rk = Ak.length + bk.length <= 200 ? function(kk, Rk) {
              var rk, Yk, Qk, wk, Tk, ck, yk, Uk = kk.length,
                Ak = Rk.length,
                Ck = jk,
                Gk = Lk(Rk.length),
                Dk = Rk[Ak - 1],
                bk = Math.ceil(Ck / (2 * Dk)),
                Bk = qk(kk, bk),
                Ik = qk(Rk, bk);
              for (Bk.length <= Uk && Bk.push(0), Ik.push(0), Dk = Ik[Ak - 1], Yk = Uk - Ak; Yk >= 0; Yk--) {
                for (rk = Ck - 1, Bk[Yk + Ak] !== Dk && (rk = Math.floor((Bk[Yk + Ak] * Ck + Bk[Yk + Ak - 1]) / Dk)), Qk = 0, wk = 0, ck = Ik.length, Tk = 0; Tk < ck; Tk++) Qk += rk * Ik[Tk], yk = Math.floor(Qk / Ck), wk += Bk[Yk + Tk] - (Qk - yk * Ck), Qk = yk, wk < 0 ? (Bk[Yk + Tk] = wk + Ck, wk = -1) : (Bk[Yk + Tk] = wk, wk = 0);
                for (; 0 !== wk;) {
                  for (rk -= 1, Qk = 0, Tk = 0; Tk < ck; Tk++)(Qk += Bk[Yk + Tk] - Ck + Ik[Tk]) < 0 ? (Bk[Yk + Tk] = Qk + Ck, Qk = 0) : (Bk[Yk + Tk] = Qk, Qk = 1);
                  wk += Qk
                }
                Gk[Yk] = rk
              }
              return Bk = zk(Bk, bk)[0], [Ek(Gk), Ek(Bk)]
            }(Ak, bk) : function(kk, Rk) {
              for (var rk, Yk, Qk, wk, Tk, ck = kk.length, yk = Rk.length, Uk = [], Ak = [], Ck = jk; ck;)
                if (Ak.unshift(kk[--ck]), Gk(Ak), Hk(Ak, Rk) < 0) Uk.push(0);
                else {
                  Qk = Ak[(Yk = Ak.length) - 1] * Ck + Ak[Yk - 2], wk = Rk[yk - 1] * Ck + Rk[yk - 2], Yk > yk && (Qk = (Qk + 1) * Ck), rk = Math.ceil(Qk / wk);
                  do {
                    if (Hk(Tk = qk(Rk, rk), Ak) <= 0) break;
                    rk--
                  } while (rk);
                  Uk.push(rk), Ak = dk(Ak, Tk)
                } return Uk.reverse(), [Ek(Uk), Ek(Ak)]
            }(Ak, bk), Qk = rk[0];
            var Sk = kk.sign !== Yk.sign,
              nk = rk[1],
              Kk = kk.sign;
            return "number" === typeof Qk ? (Sk && (Qk = -Qk), Qk = new yk(Qk)) : Qk = new ck(Qk, Sk), "number" === typeof nk ? (Kk && (nk = -nk), nk = new yk(nk)) : nk = new ck(nk, Kk), [Qk, nk]
          }

          function Hk(kk, Rk) {
            if (kk.length !== Rk.length) return kk.length > Rk.length ? 1 : -1;
            for (var jk = kk.length - 1; jk >= 0; jk--)
              if (kk[jk] !== Rk[jk]) return kk[jk] > Rk[jk] ? 1 : -1;
            return 0
          }

          function Zk(kk) {
            var Rk = kk.abs();
            return !Rk.isUnit() && (!!(Rk.equals(2) || Rk.equals(3) || Rk.equals(5)) || !(Rk.isEven() || Rk.isDivisibleBy(3) || Rk.isDivisibleBy(5)) && (!!Rk.lesser(49) || void 0))
          }

          function tk(kk, jk) {
            for (var rk, Yk, Qk, wk = kk.prev(), Tk = wk, ck = 0; Tk.isEven();) Tk = Tk.divide(2), ck++;
            kk: for (Yk = 0; Yk < jk.length; Yk++)
              if (!kk.lesser(jk[Yk]) && !(Qk = Rk(jk[Yk]).modPow(Tk, kk)).isUnit() && !Qk.equals(wk)) {
                for (rk = ck - 1; 0 != rk; rk--) {
                  if ((Qk = Qk.square().mod(kk)).isUnit()) return !1;
                  if (Qk.equals(wk)) continue kk
                }
                return !1
              }
            return !0
          }
          ck.prototype = Object.create(Tk.prototype), yk.prototype = Object.create(Tk.prototype), Uk.prototype = Object.create(Tk.prototype), ck.prototype.add = function(kk) {
            var Rk = Ok(kk);
            if (this.sign !== Rk.sign) return this.subtract(Rk.MC());
            var jk = this.value,
              rk = Rk.value;
            return Rk.isSmall ? new ck(Ik(jk, Math.abs(rk)), this.sign) : new ck(Bk(jk, rk), this.sign)
          }, ck.prototype.plus = ck.prototype.add, yk.prototype.add = function(kk) {
            var Rk = Ok(kk),
              jk = this.value;
            if (jk < 0 !== Rk.sign) return this.subtract(Rk.MC());
            var rk = Rk.value;
            if (Rk.isSmall) {
              if (Ak(jk + rk)) return new yk(jk + rk);
              rk = Ck(Math.abs(rk))
            }
            return new ck(Ik(rk, Math.abs(jk)), jk < 0)
          }, yk.prototype.plus = yk.prototype.add, Uk.prototype.add = function(kk) {
            return new Uk(this.value + Ok(kk).value)
          }, Uk.prototype.plus = Uk.prototype.add, ck.prototype.subtract = function(kk) {
            var Rk = Ok(kk);
            if (this.sign !== Rk.sign) return this.add(Rk.MC());
            var jk = this.value,
              rk = Rk.value;
            return Rk.isSmall ? lk(jk, Math.abs(rk), this.sign) : function(kk, Rk, jk) {
              var rk;
              return Hk(kk, Rk) >= 0 ? rk = dk(kk, Rk) : (rk = dk(Rk, kk), jk = !jk), "number" === typeof(rk = Ek(rk)) ? (jk && (rk = -rk), new yk(rk)) : new ck(rk, jk)
            }(jk, rk, this.sign)
          }, ck.prototype.minus = ck.prototype.subtract, yk.prototype.subtract = function(kk) {
            var Rk = Ok(kk),
              jk = this.value;
            if (jk < 0 !== Rk.sign) return this.add(Rk.MC());
            var rk = Rk.value;
            return Rk.isSmall ? new yk(jk - rk) : lk(rk, Math.abs(jk), jk >= 0)
          }, yk.prototype.minus = yk.prototype.subtract, Uk.prototype.subtract = function(kk) {
            return new Uk(this.value - Ok(kk).value)
          }, Uk.prototype.minus = Uk.prototype.subtract, ck.prototype.MC = function() {
            return new ck(this.value, !this.sign)
          }, yk.prototype.MC = function() {
            var kk = this.sign,
              Rk = new yk(-this.value);
            return Rk.sign = !kk, Rk
          }, Uk.prototype.MC = function() {
            return new Uk(-this.value)
          }, ck.prototype.abs = function() {
            return new ck(this.value, !1)
          }, yk.prototype.abs = function() {
            return new yk(Math.abs(this.value))
          }, Uk.prototype.abs = function() {
            return new Uk(this.value >= 0 ? this.value : -this.value)
          }, ck.prototype.multiply = function(kk) {
            var Rk, rk, Yk, Qk = Ok(kk),
              wk = this.value,
              yk = Qk.value,
              Uk = this.sign !== Qk.sign;
            if (Qk.isSmall) {
              if (0 === yk) return Tk[0];
              if (1 === yk) return this;
              if (-1 === yk) return this.MC();
              if ((Rk = Math.abs(yk)) < jk) return new ck(qk(wk, Rk), Uk);
              yk = Ck(Rk)
            }
            return rk = wk.length, Yk = yk.length, new ck(-.012 * rk - .012 * Yk + 15e-6 * rk * Yk > 0 ? Kk(wk, yk) : Sk(wk, yk), Uk)
          }, ck.prototype.times = ck.prototype.multiply, yk.prototype._multiplyBySmall = function(kk) {
            return Ak(kk.value * this.value) ? new yk(kk.value * this.value) : ak(Math.abs(kk.value), Ck(Math.abs(this.value)), this.sign !== kk.sign)
          }, ck.prototype._multiplyBySmall = function(kk) {
            return 0 === kk.value ? Tk[0] : 1 === kk.value ? this : -1 === kk.value ? this.MC() : ak(Math.abs(kk.value), this.value, this.sign !== kk.sign)
          }, yk.prototype.multiply = function(kk) {
            return Ok(kk)._multiplyBySmall(this)
          }, yk.prototype.times = yk.prototype.multiply, Uk.prototype.multiply = function(kk) {
            return new Uk(this.value * Ok(kk).value)
          }, Uk.prototype.times = Uk.prototype.multiply, ck.prototype.square = function() {
            return new ck(pk(this.value), !1)
          }, yk.prototype.square = function() {
            var kk = this.value * this.value;
            return Ak(kk) ? new yk(kk) : new ck(pk(Ck(Math.abs(this.value))), !1)
          }, Uk.prototype.square = function(kk) {
            return new Uk(this.value * this.value)
          }, ck.prototype.divmod = function(kk) {
            var Rk = Fk(this, kk);
            return {
              quotient: Rk[0],
              remainder: Rk[1]
            }
          }, Uk.prototype.divmod = yk.prototype.divmod = ck.prototype.divmod, ck.prototype.divide = function(kk) {
            return Fk(this, kk)[0]
          }, Uk.prototype.over = Uk.prototype.divide = function(kk) {
            return new Uk(this.value / Ok(kk).value)
          }, yk.prototype.over = yk.prototype.divide = ck.prototype.over = ck.prototype.divide, ck.prototype.mod = function(kk) {
            return Fk(this, kk)[1]
          }, Uk.prototype.mod = Uk.prototype.remainder = function(kk) {
            return new Uk(this.value % Ok(kk).value)
          }, yk.prototype.remainder = yk.prototype.mod = ck.prototype.remainder = ck.prototype.mod, ck.prototype.pow = function(kk) {
            var Rk, jk, rk, Yk = Ok(kk),
              Qk = this.value,
              wk = Yk.value;
            if (0 === wk) return Tk[1];
            if (0 === Qk) return Tk[0];
            if (1 === Qk) return Tk[1];
            if (-1 === Qk) return Yk.isEven() ? Tk[1] : Tk[-1];
            if (Yk.sign) return Tk[0];
            if (!Yk.isSmall) throw new Error("The exponent " + Yk.toString() + " is too large.");
            if (this.isSmall && Ak(Rk = Math.pow(Qk, wk))) return new yk(Dk(Rk));
            for (jk = this, rk = Tk[1]; !0 & wk && (rk = rk.times(jk), --wk), 0 !== wk;) wk /= 2, jk = jk.square();
            return rk
          }, yk.prototype.pow = ck.prototype.pow, Uk.prototype.pow = function(kk) {
            var Rk = Ok(kk),
              jk = this.value,
              rk = Rk.value,
              Yk = BigInt(0),
              Qk = BigInt(1),
              wk = BigInt(2);
            if (rk === Yk) return Tk[1];
            if (jk === Yk) return Tk[0];
            if (jk === Qk) return Tk[1];
            if (jk === BigInt(-1)) return Rk.isEven() ? Tk[1] : Tk[-1];
            if (Rk.isNegative()) return new Uk(Yk);
            for (var ck = this, yk = Tk[1];
              (rk & Qk) === Qk && (yk = yk.times(ck), --rk), rk !== Yk;) rk /= wk, ck = ck.square();
            return yk
          }, ck.prototype.modPow = function(kk, Rk) {
            if (kk = Ok(kk), (Rk = Ok(Rk)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var jk = Tk[1],
              rk = this.mod(Rk);
            for (kk.isNegative() && (kk = kk.multiply(Tk[-1]), rk = rk.modInv(Rk)); kk.isPositive();) {
              if (rk.isZero()) return Tk[0];
              kk.isOdd() && (jk = jk.multiply(rk).mod(Rk)), kk = kk.divide(2), rk = rk.square().mod(Rk)
            }
            return jk
          }, Uk.prototype.modPow = yk.prototype.modPow = ck.prototype.modPow, ck.prototype.compareAbs = function(kk) {
            var Rk = Ok(kk),
              jk = this.value,
              rk = Rk.value;
            return Rk.isSmall ? 1 : Hk(jk, rk)
          }, yk.prototype.compareAbs = function(kk) {
            var Rk = Ok(kk),
              jk = Math.abs(this.value),
              rk = Rk.value;
            return Rk.isSmall ? jk === (rk = Math.abs(rk)) ? 0 : jk > rk ? 1 : -1 : -1
          }, Uk.prototype.compareAbs = function(kk) {
            var Rk = this.value,
              jk = Ok(kk).value;
            return (Rk = Rk >= 0 ? Rk : -Rk) === (jk = jk >= 0 ? jk : -jk) ? 0 : Rk > jk ? 1 : -1
          }, ck.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var Rk = Ok(kk),
              jk = this.value,
              rk = Rk.value;
            return this.sign !== Rk.sign ? Rk.sign ? 1 : -1 : Rk.isSmall ? this.sign ? -1 : 1 : Hk(jk, rk) * (this.sign ? -1 : 1)
          }, ck.prototype.compareTo = ck.prototype.compare, yk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var Rk = Ok(kk),
              jk = this.value,
              rk = Rk.value;
            return Rk.isSmall ? jk == rk ? 0 : jk > rk ? 1 : -1 : jk < 0 !== Rk.sign ? jk < 0 ? -1 : 1 : jk < 0 ? 1 : -1
          }, yk.prototype.compareTo = yk.prototype.compare, Uk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var Rk = this.value,
              jk = Ok(kk).value;
            return Rk === jk ? 0 : Rk > jk ? 1 : -1
          }, Uk.prototype.compareTo = Uk.prototype.compare, ck.prototype.equals = function(kk) {
            return 0 === this.compare(kk)
          }, Uk.prototype.eq = Uk.prototype.equals = yk.prototype.eq = yk.prototype.equals = ck.prototype.eq = ck.prototype.equals, ck.prototype.notEquals = function(kk) {
            return 0 !== this.compare(kk)
          }, Uk.prototype.neq = Uk.prototype.notEquals = yk.prototype.neq = yk.prototype.notEquals = ck.prototype.neq = ck.prototype.notEquals, ck.prototype.greater = function(kk) {
            return this.compare(kk) > 0
          }, Uk.prototype.gt = Uk.prototype.greater = yk.prototype.gt = yk.prototype.greater = ck.prototype.gt = ck.prototype.greater, ck.prototype.lesser = function(kk) {
            return this.compare(kk) < 0
          }, Uk.prototype.lt = Uk.prototype.lesser = yk.prototype.lt = yk.prototype.lesser = ck.prototype.lt = ck.prototype.lesser, ck.prototype.greaterOrEquals = function(kk) {
            return this.compare(kk) >= 0
          }, Uk.prototype.geq = Uk.prototype.greaterOrEquals = yk.prototype.geq = yk.prototype.greaterOrEquals = ck.prototype.geq = ck.prototype.greaterOrEquals, ck.prototype.lesserOrEquals = function(kk) {
            return this.compare(kk) <= 0
          }, Uk.prototype.leq = Uk.prototype.lesserOrEquals = yk.prototype.leq = yk.prototype.lesserOrEquals = ck.prototype.leq = ck.prototype.lesserOrEquals, ck.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, yk.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Uk.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, ck.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, yk.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Uk.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, ck.prototype.isPositive = function() {
            return !this.sign
          }, yk.prototype.isPositive = function() {
            return this.value > 0
          }, Uk.prototype.isPositive = yk.prototype.isPositive, ck.prototype.isNegative = function() {
            return this.sign
          }, yk.prototype.isNegative = function() {
            return this.value < 0
          }, Uk.prototype.isNegative = yk.prototype.isNegative, ck.prototype.isUnit = function() {
            return !1
          }, yk.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Uk.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, ck.prototype.isZero = function() {
            return !1
          }, yk.prototype.isZero = function() {
            return 0 === this.value
          }, Uk.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, ck.prototype.isDivisibleBy = function(kk) {
            var Rk = Ok(kk);
            return !Rk.isZero() && (!!Rk.isUnit() || (0 === Rk.compareAbs(2) ? this.isEven() : this.mod(Rk).isZero()))
          }, Uk.prototype.isDivisibleBy = yk.prototype.isDivisibleBy = ck.prototype.isDivisibleBy, ck.prototype.isPrime = function(jk) {
            var rk = Zk(this);
            if (rk !== kk) return rk;
            var Yk = this.abs(),
              Qk = Yk.bitLength();
            if (Qk <= 64) return tk(Yk, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var wk = Math.log(2) * Qk.toJSNumber(), Tk = Math.ceil(!0 === jk ? 2 * Math.pow(wk, 2) : wk), ck = [], yk = 0; yk < Tk; yk++) ck.push(Rk(yk + 2));
            return tk(Yk, ck)
          }, Uk.prototype.isPrime = yk.prototype.isPrime = ck.prototype.isPrime, ck.prototype.isProbablePrime = function(jk, rk) {
            var Yk = Zk(this);
            if (Yk !== kk) return Yk;
            for (var Qk = this.abs(), wk = jk === kk ? 5 : jk, Tk = [], ck = 0; ck < wk; ck++) Tk.push(Rk.randBetween(2, Qk.minus(2), rk));
            return tk(Qk, Tk)
          }, Uk.prototype.isProbablePrime = yk.prototype.isProbablePrime = ck.prototype.isProbablePrime, ck.prototype.modInv = function(kk) {
            for (var jk, rk, Yk, Qk = Rk.zero, wk = Rk.one, Tk = Ok(kk), ck = this.abs(); !ck.isZero();) jk = Tk.divide(ck), rk = Qk, Yk = Tk, Qk = wk, Tk = ck, wk = rk.subtract(jk.multiply(wk)), ck = Yk.subtract(jk.multiply(ck));
            if (!Tk.isUnit()) throw new Error(this.toString() + " and " + kk.toString() + " are not co-prime");
            return -1 === Qk.compare(0) && (Qk = Qk.add(kk)), this.isNegative() ? Qk.MC() : Qk
          }, Uk.prototype.modInv = yk.prototype.modInv = ck.prototype.modInv, ck.prototype.next = function() {
            var kk = this.value;
            return this.sign ? lk(kk, 1, this.sign) : new ck(Ik(kk, 1), this.sign)
          }, yk.prototype.next = function() {
            var kk = this.value;
            return kk + 1 < rk ? new yk(kk + 1) : new ck(Yk, !1)
          }, Uk.prototype.next = function() {
            return new Uk(this.value + BigInt(1))
          }, ck.prototype.prev = function() {
            var kk = this.value;
            return this.sign ? new ck(Ik(kk, 1), !0) : lk(kk, 1, this.sign)
          }, yk.prototype.prev = function() {
            var kk = this.value;
            return kk - 1 > -rk ? new yk(kk - 1) : new ck(Yk, !0)
          }, Uk.prototype.prev = function() {
            return new Uk(this.value - BigInt(1))
          };
          for (var Xk = [1]; 2 * Xk[Xk.length - 1] <= jk;) Xk.push(2 * Xk[Xk.length - 1]);
          var xk = Xk.length,
            Jk = Xk[xk - 1];

          function Nk(kk) {
            return Math.abs(kk) <= jk
          }

          function vk(kk, jk, rk) {
            jk = Ok(jk);
            for (var Yk = kk.isNegative(), Qk = jk.isNegative(), wk = Yk ? kk.not() : kk, Tk = Qk ? jk.not() : jk, ck = 0, yk = 0, Uk = null, Ak = null, Ck = []; !wk.isZero() || !Tk.isZero();) ck = (Uk = Fk(wk, Jk))[1].toJSNumber(), Yk && (ck = Jk - 1 - ck), yk = (Ak = Fk(Tk, Jk))[1].toJSNumber(), Qk && (yk = Jk - 1 - yk), wk = Uk[0], Tk = Ak[0], Ck.push(rk(ck, yk));
            for (var Ek = 0 !== rk(Yk ? 1 : 0, Qk ? 1 : 0) ? Rk(-1) : Rk(0), Gk = Ck.length - 1; Gk >= 0; Gk -= 1) Ek = Ek.multiply(Jk).add(Rk(Ck[Gk]));
            return Ek
          }
          ck.prototype.shiftLeft = function(kk) {
            var Rk = Ok(kk).toJSNumber();
            if (!Nk(Rk)) throw new Error(String(Rk) + " is too large for shifting.");
            if (Rk < 0) return this.shiftRight(-Rk);
            var jk = this;
            if (jk.isZero()) return jk;
            for (; Rk >= xk;) jk = jk.multiply(Jk), Rk -= xk - 1;
            return jk.multiply(Xk[Rk])
          }, Uk.prototype.shiftLeft = yk.prototype.shiftLeft = ck.prototype.shiftLeft, ck.prototype.shiftRight = function(kk) {
            var Rk, jk = Ok(kk).toJSNumber();
            if (!Nk(jk)) throw new Error(String(jk) + " is too large for shifting.");
            if (jk < 0) return this.shiftLeft(-jk);
            for (var rk = this; jk >= xk;) {
              if (rk.isZero() || rk.isNegative() && rk.isUnit()) return rk;
              rk = (Rk = Fk(rk, Jk))[1].isNegative() ? Rk[0].prev() : Rk[0], jk -= xk - 1
            }
            return (Rk = Fk(rk, Xk[jk]))[1].isNegative() ? Rk[0].prev() : Rk[0]
          }, Uk.prototype.shiftRight = yk.prototype.shiftRight = ck.prototype.shiftRight, ck.prototype.not = function() {
            return this.MC().prev()
          }, Uk.prototype.not = yk.prototype.not = ck.prototype.not, ck.prototype.and = function(kk) {
            return vk(this, kk, (function(kk, Rk) {
              return kk & Rk
            }))
          }, Uk.prototype.and = yk.prototype.and = ck.prototype.and, ck.prototype.or = function(kk) {
            return vk(this, kk, (function(kk, Rk) {
              return kk | Rk
            }))
          }, Uk.prototype.or = yk.prototype.or = ck.prototype.or, ck.prototype.xor = function(kk) {
            return vk(this, kk, (function(kk, Rk) {
              return kk ^ Rk
            }))
          }, Uk.prototype.xor = yk.prototype.xor = ck.prototype.xor;
          var fk = 1 << 30;

          function ik(kk) {
            var Rk = kk.value,
              rk = "number" === typeof Rk ? Rk | fk : "bigint" === typeof Rk ? Rk | BigInt(fk) : Rk[0] + Rk[1] * jk | 1073758208;
            return rk & -rk
          }

          function Vk(kk, jk) {
            if (jk.compareTo(kk) <= 0) {
              var rk = Vk(kk, jk.square(jk)),
                Yk = rk.p,
                Qk = rk.e,
                wk = Yk.multiply(jk);
              return wk.compareTo(kk) <= 0 ? {
                p: wk,
                e: 2 * Qk + 1
              } : {
                p: Yk,
                e: 2 * Qk
              }
            }
            return {
              p: Rk(1),
              e: 0
            }
          }

          function sk(kk, Rk) {
            return kk = Ok(kk), Rk = Ok(Rk), kk.greater(Rk) ? kk : Rk
          }

          function uk(kk, Rk) {
            return kk = Ok(kk), Rk = Ok(Rk), kk.lesser(Rk) ? kk : Rk
          }

          function Pk(kk, Rk) {
            if (kk = Ok(kk).abs(), Rk = Ok(Rk).abs(), kk.equals(Rk)) return kk;
            if (kk.isZero()) return Rk;
            if (Rk.isZero()) return kk;
            for (var jk, rk, Yk = Tk[1]; kk.isEven() && Rk.isEven();) jk = uk(ik(kk), ik(Rk)), kk = kk.divide(jk), Rk = Rk.divide(jk), Yk = Yk.multiply(jk);
            for (; kk.isEven();) kk = kk.divide(ik(kk));
            do {
              for (; Rk.isEven();) Rk = Rk.divide(ik(Rk));
              kk.greater(Rk) && (rk = Rk, Rk = kk, kk = rk), Rk = Rk.subtract(kk)
            } while (!Rk.isZero());
            return Yk.isUnit() ? kk : kk.multiply(Yk)
          }
          ck.prototype.bitLength = function() {
            var kk = this;
            return kk.compareTo(Rk(0)) < 0 && (kk = kk.MC().subtract(Rk(1))), 0 === kk.compareTo(Rk(0)) ? Rk(0) : Rk(Vk(kk, Rk(2)).e).add(Rk(1))
          }, Uk.prototype.bitLength = yk.prototype.bitLength = ck.prototype.bitLength;
          var mk = function(kk, Rk, jk, rk) {
            jk = jk || Qk, kk = String(kk), rk || (kk = kk.toLowerCase(), jk = jk.toLowerCase());
            var Yk, wk = kk.length,
              Tk = Math.abs(Rk),
              ck = {};
            for (Yk = 0; Yk < jk.length; Yk++) ck[jk[Yk]] = Yk;
            for (Yk = 0; Yk < wk; Yk++)
              if ("-" !== (Ak = kk[Yk]) && Ak in ck && ck[Ak] >= Tk) {
                if ("1" === Ak && 1 === Tk) continue;
                throw new Error(Ak + " is not a valid digit in base " + Rk + ".")
              } Rk = Ok(Rk);
            var yk = [],
              Uk = "-" === kk[0];
            for (Yk = Uk ? 1 : 0; Yk < kk.length; Yk++) {
              var Ak;
              if ((Ak = kk[Yk]) in ck) yk.push(Ok(ck[Ak]));
              else {
                if ("<" !== Ak) throw new Error(Ak + " is not a valid character");
                var Ck = Yk;
                do {
                  Yk++
                } while (">" !== kk[Yk] && Yk < kk.length);
                yk.push(Ok(kk.slice(Ck + 1, Yk)))
              }
            }
            return hk(yk, Rk, Uk)
          };

          function hk(kk, Rk, jk) {
            var rk, Yk = Tk[0],
              Qk = Tk[1];
            for (rk = kk.length - 1; rk >= 0; rk--) Yk = Yk.add(kk[rk].times(Qk)), Qk = Qk.times(Rk);
            return jk ? Yk.MC() : Yk
          }

          function gk(kk, jk) {
            if ((jk = Rk(jk)).isZero()) {
              if (kk.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (jk.equals(-1)) {
              if (kk.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (kk.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-kk.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var rk = Array.apply(null, Array(kk.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return rk.unshift([1]), {
                value: [].concat.apply([], rk),
                isNegative: !1
              }
            }
            var Yk = !1;
            if (kk.isNegative() && jk.isPositive() && (Yk = !0, kk = kk.abs()), jk.isUnit()) return kk.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(kk.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Yk
            };
            for (var Qk, wk = [], Tk = kk; Tk.isNegative() || Tk.compareAbs(jk) >= 0;) {
              Qk = Tk.divmod(jk), Tk = Qk.quotient;
              var ck = Qk.remainder;
              ck.isNegative() && (ck = jk.minus(ck).abs(), Tk = Tk.next()), wk.push(ck.toJSNumber())
            }
            return wk.push(Tk.toJSNumber()), {
              value: wk.reverse(),
              isNegative: Yk
            }
          }

          function ek(kk, Rk, jk) {
            var rk = gk(kk, Rk);
            return (rk.isNegative ? "-" : "") + rk.value.map((function(kk) {
              return function(kk, Rk) {
                return kk < (Rk = Rk || Qk).length ? Rk[kk] : "<" + kk + ">"
              }(kk, jk)
            })).join("")
          }

          function Wk(kk) {
            if (Ak(+kk)) {
              var Rk = +kk;
              if (Rk === Dk(Rk)) return wk ? new Uk(BigInt(Rk)) : new yk(Rk);
              throw new Error("Invalid integer: " + kk)
            }
            var jk = "-" === kk[0];
            jk && (kk = kk.slice(1));
            var rk = kk.split(/e/i);
            if (rk.length > 2) throw new Error("Invalid integer: " + rk.join("e"));
            if (2 === rk.length) {
              var Yk = rk[1];
              if ("+" === Yk[0] && (Yk = Yk.slice(1)), (Yk = +Yk) !== Dk(Yk) || !Ak(Yk)) throw new Error("Invalid integer: " + Yk + " is not a valid exponent.");
              var Qk = rk[0],
                Tk = Qk.indexOf(".");
              if (Tk >= 0 && (Yk -= Qk.length - Tk - 1, Qk = Qk.slice(0, Tk) + Qk.slice(Tk + 1)), Yk < 0) throw new Error("Cannot include negative exponent part for integers");
              kk = Qk += new Array(Yk + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(kk)) throw new Error("Invalid integer: " + kk);
            if (wk) return new Uk(BigInt(jk ? "-" + kk : kk));
            for (var Ck = [], Ek = kk.length, Lk = Ek - 7; Ek > 0;) Ck.push(+kk.slice(Lk, Ek)), (Lk -= 7) < 0 && (Lk = 0), Ek -= 7;
            return Gk(Ck), new ck(Ck, jk)
          }

          function Ok(kk) {
            return "number" === typeof kk ? function(kk) {
              if (wk) return new Uk(BigInt(kk));
              if (Ak(kk)) {
                if (kk !== Dk(kk)) throw new Error(kk + " is not an integer.");
                return new yk(kk)
              }
              return Wk(kk.toString())
            }(kk) : "string" === typeof kk ? Wk(kk) : "bigint" === typeof kk ? new Uk(kk) : kk
          }
          ck.prototype.toArray = function(kk) {
            return gk(this, kk)
          }, yk.prototype.toArray = function(kk) {
            return gk(this, kk)
          }, Uk.prototype.toArray = function(kk) {
            return gk(this, kk)
          }, ck.prototype.toString = function(Rk, jk) {
            if (Rk === kk && (Rk = 10), 10 !== Rk || jk) return ek(this, Rk, jk);
            for (var rk, Yk = this.value, Qk = Yk.length, wk = String(Yk[--Qk]); --Qk >= 0;) rk = String(Yk[Qk]), wk += "0000000".slice(rk.length) + rk;
            return (this.sign ? "-" : "") + wk
          }, yk.prototype.toString = function(Rk, jk) {
            return Rk === kk && (Rk = 10), 10 != Rk || jk ? ek(this, Rk, jk) : String(this.value)
          }, Uk.prototype.toString = yk.prototype.toString, Uk.prototype.toJSON = ck.prototype.toJSON = yk.prototype.toJSON = function() {
            return this.toString()
          }, ck.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, ck.prototype.toJSNumber = ck.prototype.valueOf, yk.prototype.valueOf = function() {
            return this.value
          }, yk.prototype.toJSNumber = yk.prototype.valueOf, Uk.prototype.valueOf = Uk.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Mk = 0; Mk < 1e3; Mk++) Tk[Mk] = Ok(Mk), Mk > 0 && (Tk[-Mk] = Ok(-Mk));
          return Tk.one = Tk[1], Tk.zero = Tk[0], Tk.minusOne = Tk[-1], Tk.max = sk, Tk.min = uk, Tk.gcd = Pk, Tk.lcm = function(kk, Rk) {
            return kk = Ok(kk).abs(), Rk = Ok(Rk).abs(), kk.divide(Pk(kk, Rk)).multiply(Rk)
          }, Tk.isInstance = function(kk) {
            return kk instanceof ck || kk instanceof yk || kk instanceof Uk
          }, Tk.randBetween = function(kk, Rk, rk) {
            kk = Ok(kk), Rk = Ok(Rk);
            var Yk = rk || Math.random,
              Qk = uk(kk, Rk),
              wk = sk(kk, Rk).subtract(Qk).add(1);
            if (wk.isSmall) return Qk.add(Math.floor(Yk() * wk));
            for (var ck = gk(wk, jk).value, yk = [], Uk = !0, Ak = 0; Ak < ck.length; Ak++) {
              var Ck = Uk ? ck[Ak] + (Ak + 1 < ck.length ? ck[Ak + 1] / jk : 0) : jk,
                Ek = Dk(Yk() * Ck);
              yk.push(Ek), Ek < ck[Ak] && (Uk = !1)
            }
            return Qk.add(Tk.LA(yk, jk, !1))
          }, Tk.LA = function(kk, Rk, jk) {
            return hk(kk.map(Ok), Ok(Rk || 10), jk)
          }, Tk
        }();
        kk.hasOwnProperty("exports") && (kk.exports = Rk)
      }(Xj)), Xj.exports),
      Jj = Qk(xj);

    function Nj(kk, Rk, jk) {
      let rk = 0;
      for (let Yk = 0; Yk < jk; Yk++) {
        const jk = kk[Rk + Yk];
        if (void 0 === jk) break;
        rk += jk * 16 ** Yk
      }
      return rk
    }

    function vj(kk) {
      const Rk = [];
      for (let jk = 0; jk < kk.length; jk++) {
        let rk = Number(kk[jk]);
        for (let kk = 0; rk || kk < Rk.length; kk++) rk += 10 * (Rk[kk] || 0), Rk[kk] = rk % 16, rk = (rk - Rk[kk]) / 16
      }
      return Rk
    }
    class fj {
      static fromString(kk) {
        return new fj(function(kk) {
          const Rk = vj(kk),
            jk = Array(4);
          for (let rk = 0; rk < 4; rk++) jk[3 - rk] = Nj(Rk, 4 * rk, 4);
          return jk
        }(kk), kk)
      }
      static fromBit(kk) {
        const Rk = Array(4),
          jk = Math.floor(kk / 16);
        for (let rk = 0; rk < 4; rk++) Rk[3 - rk] = rk === jk ? 1 << kk - 16 * jk : 0;
        return new fj(Rk)
      }
      constructor(kk, Rk) {
        this.parts = kk, this.str = Rk
      }
      and(kk) {
        let {
          parts: Rk
        } = kk;
        return new fj(this.parts.map(((kk, jk) => kk & Rk[jk])))
      }
      or(kk) {
        let {
          parts: Rk
        } = kk;
        return new fj(this.parts.map(((kk, jk) => kk | Rk[jk])))
      }
      xor(kk) {
        let {
          parts: Rk
        } = kk;
        return new fj(this.parts.map(((kk, jk) => kk ^ Rk[jk])))
      }
      not() {
        return new fj(this.parts.map((kk => ~kk)))
      }
      equals(kk) {
        let {
          parts: Rk
        } = kk;
        return this.parts.every(((kk, jk) => kk === Rk[jk]))
      }
      toString() {
        if (null != this.str) return this.str;
        const kk = new Array(16);
        return this.parts.forEach(((Rk, jk) => {
          const rk = vj(Rk.toString());
          for (let Yk = 0; Yk < 4; Yk++) kk[Yk + 4 * jk] = rk[3 - Yk] || 0
        })), this.str = Jj.LA(kk, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const ij = function() {
      try {
        return BigInt, !0
      } catch (kk) {
        return !1
      }
    }();
    ij && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Vj = {},
      sj = ij ? function(kk) {
        return BigInt(kk)
      } : function(kk) {
        return kk instanceof fj ? kk : ("number" === typeof kk && (kk = kk.toString()), null != Vj[kk] || (Vj[kk] = fj.fromString(kk)), Vj[kk])
      },
      uj = sj(0),
      Pj = ij ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uj)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uj;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj).and(kk)
      },
      mj = ij ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uj)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uj;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj).or(kk)
      },
      hj = ij ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uj)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uj;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj).xor(kk)
      },
      gj = ij ? function(kk, Rk) {
        return kk === Rk
      } : function(kk, Rk) {
        return null == kk || null == Rk ? kk == Rk : kk.equals(Rk)
      };
    var ej, Wj, Oj, Mj, kr = {
      combine: function() {
        let kk = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Rk = 1; Rk < arguments.length; Rk++) kk = mj(kk, Rk < 0 || arguments.length <= Rk ? void 0 : arguments[Rk]);
        return kk
      },
      add: function(kk, Rk) {
        return Rk === uj ? kk : mj(kk, Rk)
      },
      remove: function(kk, Rk) {
        return Rk === uj ? kk : hj(kk, Pj(kk, Rk))
      },
      filter: Pj,
      invert: ij ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj).not()
      },
      has: function(kk, Rk) {
        return gj(Pj(kk, Rk), Rk)
      },
      hasAny: function(kk, Rk) {
        return !gj(Pj(kk, Rk), uj)
      },
      equals: gj,
      deserialize: sj,
      getFlag: ij ? function(kk) {
        return BigInt(1) << BigInt(kk)
      } : function(kk) {
        return fj.fromBit(kk)
      }
    };
    ! function(kk) {
      kk[kk.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", kk[kk.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", kk[kk.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", kk[kk.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", kk[kk.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", kk[kk.RATELIMITED = 4002] = "RATELIMITED", kk[kk.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", kk[kk.INVALID_VERSION = 4004] = "INVALID_VERSION", kk[kk.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(ej || (ej = {})),
    function(kk) {
      kk[kk.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", kk[kk.INVALID_COMMAND = 4002] = "INVALID_COMMAND", kk[kk.INVALID_GUILD = 4003] = "INVALID_GUILD", kk[kk.INVALID_EVENT = 4004] = "INVALID_EVENT", kk[kk.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", kk[kk.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", kk[kk.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", kk[kk.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", kk[kk.INVALID_TOKEN = 4009] = "INVALID_TOKEN", kk[kk.INVALID_USER = 4010] = "INVALID_USER"
    }(Wj || (Wj = {})),
    function(kk) {
      kk.LANDSCAPE = "landscape", kk.PORTRAIT = "portrait"
    }(Oj || (Oj = {})),
    function(kk) {
      kk.MOBILE = "mobile", kk.DESKTOP = "desktop"
    }(Mj || (Mj = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: kr.getFlag(0),
      KICK_MEMBERS: kr.getFlag(1),
      BAN_MEMBERS: kr.getFlag(2),
      ADMINISTRATOR: kr.getFlag(3),
      MANAGE_CHANNELS: kr.getFlag(4),
      MANAGE_GUILD: kr.getFlag(5),
      ADD_REACTIONS: kr.getFlag(6),
      VIEW_AUDIT_LOG: kr.getFlag(7),
      PRIORITY_SPEAKER: kr.getFlag(8),
      STREAM: kr.getFlag(9),
      VIEW_CHANNEL: kr.getFlag(10),
      SEND_MESSAGES: kr.getFlag(11),
      SEND_TTS_MESSAGES: kr.getFlag(12),
      MANAGE_MESSAGES: kr.getFlag(13),
      EMBED_LINKS: kr.getFlag(14),
      ATTACH_FILES: kr.getFlag(15),
      READ_MESSAGE_HISTORY: kr.getFlag(16),
      MENTION_EVERYONE: kr.getFlag(17),
      USE_EXTERNAL_EMOJIS: kr.getFlag(18),
      VIEW_GUILD_INSIGHTS: kr.getFlag(19),
      CONNECT: kr.getFlag(20),
      SPEAK: kr.getFlag(21),
      MUTE_MEMBERS: kr.getFlag(22),
      DEAFEN_MEMBERS: kr.getFlag(23),
      MOVE_MEMBERS: kr.getFlag(24),
      USE_VAD: kr.getFlag(25),
      CHANGE_NICKNAME: kr.getFlag(26),
      MANAGE_NICKNAMES: kr.getFlag(27),
      MANAGE_ROLES: kr.getFlag(28),
      MANAGE_WEBHOOKS: kr.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: kr.getFlag(30),
      USE_APPLICATION_COMMANDS: kr.getFlag(31),
      REQUEST_TO_SPEAK: kr.getFlag(32),
      MANAGE_EVENTS: kr.getFlag(33),
      MANAGE_THREADS: kr.getFlag(34),
      CREATE_PUBLIC_THREADS: kr.getFlag(35),
      CREATE_PRIVATE_THREADS: kr.getFlag(36),
      USE_EXTERNAL_STICKERS: kr.getFlag(37),
      SEND_MESSAGES_IN_THREADS: kr.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: kr.getFlag(39),
      MODERATE_MEMBERS: kr.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: kr.getFlag(41),
      USE_SOUNDBOARD: kr.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: kr.getFlag(43),
      CREATE_EVENTS: kr.getFlag(44),
      USE_EXTERNAL_SOUNDS: kr.getFlag(45),
      SEND_VOICE_MESSAGES: kr.getFlag(46),
      SEND_POLLS: kr.getFlag(49),
      USE_EXTERNAL_APPS: kr.getFlag(50)
    });

    function Rr(kk) {
      return zj((Rk => {
        var jk;
        const [rk] = null !== (jk = Object.entries(kk).find((kk => {
          let [, jk] = kk;
          return jk === Rk
        }))) && void 0 !== jk ? jk : [];
        return null != Rk && void 0 === rk ? kk.UNHANDLED : Rk
      }), eR().or(WR()))
    }

    function jr(kk) {
      const Rk = mR().transform((Rk => {
        const jk = kk.safeParse(Rk);
        return jk.success ? jk.data : kk._def.defaultValue()
      }));
      return Rk.overlayType = kk, Rk
    }
    const rr = tj.object({
        image_url: tj.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Yr = tj.object({
        mediaUrl: tj.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Qr = tj.object({
        access_token: tj.union([tj.string(), tj.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      wr = tj.object({
        access_token: tj.string(),
        user: tj.object({
          username: tj.string(),
          discriminator: tj.string(),
          id: tj.string(),
          avatar: tj.union([tj.string(), tj.null()]).optional(),
          public_flags: tj.number(),
          global_name: tj.union([tj.string(), tj.null()]).optional()
        }),
        scopes: tj.array(jr(tj.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(tj.literal(-1)).default(-1))),
        expires: tj.string(),
        application: tj.object({
          description: tj.string(),
          icon: tj.union([tj.string(), tj.null()]).optional(),
          id: tj.string(),
          rpc_origins: tj.array(tj.string()).optional(),
          name: tj.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Tr = tj.object({
        participants: tj.array(tj.object({
          id: tj.string(),
          username: tj.string(),
          global_name: tj.union([tj.string(), tj.null()]).optional(),
          discriminator: tj.string(),
          avatar: tj.union([tj.string(), tj.null()]).optional(),
          flags: tj.number(),
          bot: tj.boolean(),
          avatar_decoration_data: tj.union([tj.object({
            asset: tj.union([tj.string(), tj.null()]).optional(),
            skuId: tj.string().optional(),
            expiresAt: tj.number().optional()
          }), tj.null()]).optional(),
          premium_type: tj.union([tj.number(), tj.null()]).optional(),
          nickname: tj.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      cr = tj.object({
        command: tj.string(),
        options: tj.array(tj.object({
          name: tj.string(),
          value: tj.string()
        })).optional(),
        content: tj.string().max(2e3).optional(),
        require_launch_channel: tj.boolean().optional(),
        preview_image: tj.object({
          height: tj.number(),
          url: tj.string(),
          width: tj.number()
        }).optional(),
        components: tj.array(tj.object({
          type: tj.literal(1),
          components: tj.array(tj.object({
            type: tj.literal(2),
            style: tj.number().gte(1).lte(5),
            label: tj.string().max(80).optional(),
            custom_id: tj.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: tj.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      yr = tj.object({
        success: tj.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Ur = tj.object({
        custom_id: tj.string().max(64).optional(),
        message: tj.string().max(1e3),
        link_id: tj.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Ar = tj.object({
        success: tj.boolean(),
        didCopyLink: tj.boolean(),
        didSendMessage: tj.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Cr = tj.object({
        relationships: tj.array(tj.object({
          type: tj.number(),
          user: tj.object({
            id: tj.string(),
            username: tj.string(),
            global_name: tj.union([tj.string(), tj.null()]).optional(),
            discriminator: tj.string(),
            avatar: tj.union([tj.string(), tj.null()]).optional(),
            flags: tj.number(),
            bot: tj.boolean(),
            avatar_decoration_data: tj.union([tj.object({
              asset: tj.union([tj.string(), tj.null()]).optional(),
              skuId: tj.string().optional(),
              expiresAt: tj.number().optional()
            }), tj.null()]).optional(),
            premium_type: tj.union([tj.number(), tj.null()]).optional()
          }),
          presence: tj.object({
            status: tj.string(),
            activity: tj.union([tj.object({
              session_id: tj.string().optional(),
              type: tj.number().optional(),
              name: tj.string(),
              url: tj.union([tj.string(), tj.null()]).optional(),
              application_id: tj.string().optional(),
              status_display_type: tj.number().optional(),
              state: tj.string().optional(),
              state_url: tj.string().optional(),
              details: tj.string().optional(),
              details_url: tj.string().optional(),
              emoji: tj.union([tj.object({
                name: tj.string(),
                id: tj.union([tj.string(), tj.null()]).optional(),
                animated: tj.union([tj.boolean(), tj.null()]).optional()
              }), tj.null()]).optional(),
              assets: tj.object({
                large_image: tj.string().optional(),
                large_text: tj.string().optional(),
                large_url: tj.string().optional(),
                small_image: tj.string().optional(),
                small_text: tj.string().optional(),
                small_url: tj.string().optional()
              }).optional(),
              timestamps: tj.object({
                start: tj.number().optional(),
                end: tj.number().optional()
              }).optional(),
              party: tj.object({
                id: tj.string().optional(),
                size: tj.array(tj.number()).min(2).max(2).optional(),
                privacy: tj.number().optional()
              }).optional(),
              secrets: tj.object({
                match: tj.string().optional(),
                join: tj.string().optional()
              }).optional(),
              sync_id: tj.string().optional(),
              created_at: tj.number().optional(),
              instance: tj.boolean().optional(),
              flags: tj.number().optional(),
              metadata: tj.object({}).optional(),
              platform: tj.string().optional(),
              supported_platforms: tj.array(tj.string()).optional(),
              buttons: tj.array(tj.string()).optional(),
              hangStatus: tj.string().optional()
            }), tj.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Er = tj.object({
        user_id: tj.string(),
        content: tj.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Gr = tj.object({
        id: tj.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Lr = tj.union([tj.object({
        id: tj.string(),
        username: tj.string(),
        global_name: tj.union([tj.string(), tj.null()]).optional(),
        discriminator: tj.string(),
        avatar: tj.union([tj.string(), tj.null()]).optional(),
        flags: tj.number(),
        bot: tj.boolean(),
        avatar_decoration_data: tj.union([tj.object({
          asset: tj.union([tj.string(), tj.null()]).optional(),
          skuId: tj.string().optional(),
          expiresAt: tj.number().optional()
        }), tj.null()]).optional(),
        premium_type: tj.union([tj.number(), tj.null()]).optional()
      }), tj.null()]),
      Dr = tj.object({
        quest_id: tj.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      br = tj.object({
        quest_id: tj.string(),
        is_enrolled: tj.boolean(),
        enrolled_at: tj.union([tj.string(), tj.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Br = tj.object({
        quest_id: tj.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Ir = tj.object({
        success: tj.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      dr = tj.object({
        quest_id: tj.string(),
        enrolled_at: tj.union([tj.string(), tj.null()]).optional(),
        completed_at: tj.union([tj.string(), tj.null()]).optional(),
        external_cta_url: tj.string()
      }).describe('Response for "GET_QUEST" Command'),
      lr = tj.object({
        ticket: tj.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Sr;
    ! function(kk) {
      kk.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", kk.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", kk.AUTHENTICATE = "AUTHENTICATE", kk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", kk.SHARE_INTERACTION = "SHARE_INTERACTION", kk.SHARE_LINK = "SHARE_LINK", kk.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", kk.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", kk.GET_USER = "GET_USER", kk.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", kk.QUEST_START_TIMER = "QUEST_START_TIMER", kk.GET_QUEST = "GET_QUEST", kk.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Sr || (Sr = {}));
    const qr = tj.object({}).optional().nullable(),
      nr = tj.void(),
      Kr = {
        [Sr.INITIATE_IMAGE_UPLOAD]: {
          request: nr,
          response: rr
        },
        [Sr.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Yr,
          response: qr
        },
        [Sr.AUTHENTICATE]: {
          request: Qr,
          response: wr
        },
        [Sr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: nr,
          response: Tr
        },
        [Sr.SHARE_INTERACTION]: {
          request: cr,
          response: yr
        },
        [Sr.SHARE_LINK]: {
          request: Ur,
          response: Ar
        },
        [Sr.GET_RELATIONSHIPS]: {
          request: nr,
          response: Cr
        },
        [Sr.INVITE_USER_EMBEDDED]: {
          request: Er,
          response: qr
        },
        [Sr.GET_USER]: {
          request: Gr,
          response: Lr
        },
        [Sr.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Dr,
          response: br
        },
        [Sr.QUEST_START_TIMER]: {
          request: Br,
          response: Ir
        },
        [Sr.GET_QUEST]: {
          request: nr,
          response: dr
        },
        [Sr.REQUEST_PROXY_TICKET_REFRESH]: {
          request: nr,
          response: lr
        }
      },
      ar = "DISPATCH";
    var pr;
    ! function(kk) {
      kk.AUTHORIZE = "AUTHORIZE", kk.GET_GUILDS = "GET_GUILDS", kk.GET_GUILD = "GET_GUILD", kk.GET_CHANNEL = "GET_CHANNEL", kk.GET_CHANNELS = "GET_CHANNELS", kk.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", kk.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", kk.SUBSCRIBE = "SUBSCRIBE", kk.UNSUBSCRIBE = "UNSUBSCRIBE", kk.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", kk.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", kk.SET_ACTIVITY = "SET_ACTIVITY", kk.GET_SKUS = "GET_SKUS", kk.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", kk.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", kk.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", kk.START_PURCHASE = "START_PURCHASE", kk.SET_CONFIG = "SET_CONFIG", kk.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", kk.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", kk.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", kk.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", kk.CAPTURE_LOG = "CAPTURE_LOG", kk.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", kk.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", kk.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", kk.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", kk.AUTHENTICATE = "AUTHENTICATE", kk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", kk.GET_QUEST = "GET_QUEST", kk.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", kk.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", kk.GET_USER = "GET_USER", kk.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", kk.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", kk.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", kk.QUEST_START_TIMER = "QUEST_START_TIMER", kk.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", kk.SHARE_INTERACTION = "SHARE_INTERACTION", kk.SHARE_LINK = "SHARE_LINK"
    }(pr || (pr = {}));
    const zr = Uj({
        cmd: eR(),
        data: wj(),
        evt: Yj(),
        nonce: eR()
      }).passthrough(),
      Fr = (Rr(Object.assign(Object.assign({}, wr.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Cr.shape.relationships.element),
      Hr = Uj({
        id: eR(),
        username: eR(),
        discriminator: eR(),
        global_name: eR().optional().nullable(),
        avatar: eR().optional().nullable(),
        avatar_decoration_data: Uj({
          asset: eR(),
          sku_id: eR().optional()
        }).nullable(),
        bot: kj(),
        flags: WR().optional().nullable(),
        premium_type: WR().optional().nullable()
      }),
      Zr = Uj({
        user: Hr,
        nick: eR().optional().nullable(),
        roles: yj(eR()),
        joined_at: eR(),
        deaf: kj(),
        mute: kj()
      }),
      or = Uj({
        user_id: eR(),
        nick: eR().optional().nullable(),
        guild_id: eR(),
        avatar: eR().optional().nullable(),
        avatar_decoration_data: Uj({
          asset: eR(),
          sku_id: eR().optional().nullable()
        }).optional().nullable(),
        color_string: eR().optional().nullable()
      }),
      tr = Uj({
        id: eR(),
        name: eR().optional().nullable(),
        roles: yj(eR()).optional().nullable(),
        user: Hr.optional().nullable(),
        require_colons: kj().optional().nullable(),
        managed: kj().optional().nullable(),
        animated: kj().optional().nullable(),
        available: kj().optional().nullable()
      }),
      Xr = Uj({
        mute: kj(),
        deaf: kj(),
        self_mute: kj(),
        self_deaf: kj(),
        suppress: kj()
      }),
      xr = Uj({
        mute: kj(),
        nick: eR(),
        user: Hr,
        voice_state: Xr,
        volume: WR()
      }),
      Jr = Rr({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Nr = Uj({
        name: eR(),
        type: WR(),
        url: eR().optional().nullable(),
        created_at: WR().optional().nullable(),
        timestamps: Uj({
          start: WR(),
          end: WR()
        }).partial().optional().nullable(),
        application_id: eR().optional().nullable(),
        details: eR().optional().nullable(),
        details_url: eR().url().optional().nullable(),
        state: eR().optional().nullable(),
        state_url: eR().url().optional().nullable(),
        emoji: tr.optional().nullable(),
        party: Uj({
          id: eR().optional().nullable(),
          size: yj(WR()).optional().nullable()
        }).optional().nullable(),
        assets: Uj({
          large_image: eR().nullable(),
          large_text: eR().nullable(),
          large_url: eR().url().optional().nullable(),
          small_image: eR().nullable(),
          small_text: eR().nullable(),
          small_url: eR().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Uj({
          join: eR(),
          match: eR()
        }).partial().optional().nullable(),
        instance: kj().optional().nullable(),
        flags: WR().optional().nullable()
      }),
      vr = Uj({
        id: eR(),
        type: Rr({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: eR(),
        deny: eR()
      }),
      fr = {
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
      ir = Uj({
        id: eR(),
        type: Rr(fr),
        guild_id: eR().optional().nullable(),
        position: WR().optional().nullable(),
        permission_overwrites: yj(vr).optional().nullable(),
        name: eR().optional().nullable(),
        topic: eR().optional().nullable(),
        nsfw: kj().optional().nullable(),
        last_message_id: eR().optional().nullable(),
        bitrate: WR().optional().nullable(),
        user_limit: WR().optional().nullable(),
        rate_limit_per_user: WR().optional().nullable(),
        recipients: yj(Hr).optional().nullable(),
        icon: eR().optional().nullable(),
        owner_id: eR().optional().nullable(),
        application_id: eR().optional().nullable(),
        parent_id: eR().optional().nullable(),
        last_pin_timestamp: eR().optional().nullable()
      }),
      Vr = Uj({
        user: Hr,
        guild_id: eR(),
        status: Jr,
        activities: yj(Nr),
        client_status: Uj({
          desktop: Jr,
          mobile: Jr,
          web: Jr
        }).partial()
      }),
      sr = Uj({
        id: eR(),
        name: eR(),
        color: WR(),
        hoist: kj(),
        position: WR(),
        permissions: eR(),
        managed: kj(),
        mentionable: kj()
      }),
      ur = (Uj({
        id: eR(),
        name: eR(),
        owner_id: eR(),
        icon: eR().nullable(),
        icon_hash: eR().optional().nullable(),
        splash: eR().nullable(),
        discovery_splash: eR().nullable(),
        owner: kj().optional().nullable(),
        permissions: eR().optional().nullable(),
        region: eR(),
        afk_channel_id: eR().nullable(),
        afk_timeout: WR(),
        widget_enabled: kj().optional().nullable(),
        widget_channel_id: eR().optional().nullable(),
        verification_level: WR(),
        default_message_notifications: WR(),
        explicit_content_filter: WR(),
        roles: yj(sr),
        emojis: yj(tr),
        features: yj(eR()),
        mfa_level: WR(),
        application_id: eR().nullable(),
        system_channel_id: eR().nullable(),
        system_channel_flags: WR(),
        rules_channel_id: eR().nullable(),
        joined_at: eR().optional().nullable(),
        large: kj().optional().nullable(),
        unavailable: kj().optional().nullable(),
        member_count: WR().optional().nullable(),
        voice_states: yj(Xr).optional().nullable(),
        members: yj(Zr).optional().nullable(),
        channels: yj(ir).optional().nullable(),
        presences: yj(Vr).optional().nullable(),
        max_presences: WR().optional().nullable(),
        max_members: WR().optional().nullable(),
        vanity_url_code: eR().nullable(),
        description: eR().nullable(),
        banner: eR().nullable(),
        premium_tier: WR(),
        premium_subscription_count: WR().optional().nullable(),
        preferred_locale: eR(),
        public_updates_channel_id: eR().nullable(),
        max_video_channel_users: WR().optional().nullable(),
        approximate_member_count: WR().optional().nullable(),
        approximate_presence_count: WR().optional().nullable()
      }), Uj({
        id: eR(),
        guild_id: eR(),
        type: WR(),
        name: eR()
      })),
      Pr = Uj({
        id: eR(),
        filename: eR(),
        size: WR(),
        url: eR(),
        proxy_url: eR(),
        height: WR().optional().nullable(),
        width: WR().optional().nullable()
      }),
      mr = Uj({
        text: eR(),
        icon_url: eR().optional().nullable(),
        proxy_icon_url: eR().optional().nullable()
      }),
      hr = Uj({
        url: eR().optional().nullable(),
        proxy_url: eR().optional().nullable(),
        height: WR().optional().nullable(),
        width: WR().optional().nullable()
      }),
      gr = hr.omit({
        proxy_url: !0
      }),
      er = Uj({
        name: eR().optional().nullable(),
        url: eR().optional().nullable()
      }),
      Wr = Uj({
        name: eR().optional().nullable(),
        url: eR().optional().nullable(),
        icon_url: eR().optional().nullable(),
        proxy_icon_url: eR().optional().nullable()
      }),
      Or = Uj({
        name: eR(),
        value: eR(),
        inline: kj()
      }),
      Mr = Uj({
        title: eR().optional().nullable(),
        type: eR().optional().nullable(),
        description: eR().optional().nullable(),
        url: eR().optional().nullable(),
        timestamp: eR().optional().nullable(),
        color: WR().optional().nullable(),
        footer: mr.optional().nullable(),
        image: hr.optional().nullable(),
        thumbnail: hr.optional().nullable(),
        video: gr.optional().nullable(),
        provider: er.optional().nullable(),
        author: Wr.optional().nullable(),
        fields: yj(Or).optional().nullable()
      }),
      kY = Uj({
        count: WR(),
        me: kj(),
        emoji: tr
      }),
      RY = Uj({
        type: WR(),
        party_id: eR().optional().nullable()
      }),
      jY = Uj({
        id: eR(),
        cover_image: eR().optional().nullable(),
        description: eR(),
        icon: eR().optional().nullable(),
        name: eR()
      }),
      rY = Uj({
        message_id: eR().optional().nullable(),
        channel_id: eR().optional().nullable(),
        guild_id: eR().optional().nullable()
      }),
      YY = Uj({
        id: eR(),
        channel_id: eR(),
        guild_id: eR().optional().nullable(),
        author: Hr.optional().nullable(),
        member: Zr.optional().nullable(),
        content: eR(),
        timestamp: eR(),
        edited_timestamp: eR().optional().nullable(),
        tts: kj(),
        mention_everyone: kj(),
        mentions: yj(Hr),
        mention_roles: yj(eR()),
        mention_channels: yj(ur),
        attachments: yj(Pr),
        embeds: yj(Mr),
        reactions: yj(kY).optional().nullable(),
        nonce: Cj([eR(), WR()]).optional().nullable(),
        pinned: kj(),
        webhook_id: eR().optional().nullable(),
        type: WR(),
        activity: RY.optional().nullable(),
        application: jY.optional().nullable(),
        message_reference: rY.optional().nullable(),
        flags: WR().optional().nullable(),
        stickers: yj(wj()).optional().nullable(),
        referenced_message: wj().optional().nullable()
      }),
      QY = Uj({
        id: eR(),
        name: eR()
      }),
      wY = Uj({
        type: Rr({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: WR(),
        name: eR()
      }),
      TY = Uj({
        type: Rr({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: kj(),
        threshold: WR(),
        shortcut: yj(wY),
        delay: WR()
      }),
      cY = Uj({
        device_id: eR(),
        volume: WR(),
        available_devices: yj(QY)
      }),
      yY = (Uj({
        type: Rr({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: eR(),
        vendor: Uj({
          name: eR(),
          url: eR()
        }),
        model: Uj({
          name: eR(),
          url: eR()
        }),
        related: yj(eR()),
        echo_cancellation: kj().optional().nullable(),
        noise_suppression: kj().optional().nullable(),
        automatic_gain_control: kj().optional().nullable(),
        hardware_mute: kj().optional().nullable()
      }), Uj({
        id: eR(),
        name: eR(),
        type: Rr({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Uj({
          amount: WR(),
          currency: eR()
        }),
        application_id: eR(),
        flags: WR(),
        release_date: eR().nullable()
      })),
      UY = Uj({
        id: eR(),
        sku_id: eR(),
        application_id: eR(),
        user_id: eR(),
        gift_code_flags: WR(),
        type: Rr({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: eR().optional().nullable(),
        branches: yj(eR()).optional().nullable(),
        starts_at: eR().optional().nullable(),
        ends_at: eR().optional().nullable(),
        parent_id: eR().optional().nullable(),
        consumed: kj().optional().nullable(),
        deleted: kj().optional().nullable(),
        gift_code_batch_id: eR().optional().nullable()
      }),
      AY = (Rr({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Rr({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      CY = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      EY = (Rr(CY), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      GY = (Rr(EY), "ERROR");
    var LY;
    ! function(kk) {
      kk.READY = "READY", kk.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", kk.SPEAKING_START = "SPEAKING_START", kk.SPEAKING_STOP = "SPEAKING_STOP", kk.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", kk.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", kk.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", kk.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", kk.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", kk.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", kk.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", kk.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", kk.ACTIVITY_JOIN = "ACTIVITY_JOIN", kk.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(LY || (LY = {}));
    const DY = zr.extend({
        evt: qj(LY),
        nonce: eR().nullable(),
        cmd: lj(ar),
        data: Uj({}).passthrough()
      }),
      bY = zr.extend({
        evt: lj(GY),
        data: Uj({
          code: WR(),
          message: eR().optional()
        }).passthrough(),
        cmd: qj(pr),
        nonce: eR().nullable()
      }),
      BY = DY.extend({
        evt: eR()
      }),
      IY = Cj([DY, BY, bY]);
    const dY = {
      [LY.READY]: {
        payload: DY.extend({
          evt: lj(LY.READY),
          data: Uj({
            v: WR(),
            config: Uj({
              cdn_host: eR().optional(),
              api_endpoint: eR(),
              environment: eR()
            }),
            user: Uj({
              id: eR(),
              username: eR(),
              discriminator: eR(),
              avatar: eR().optional()
            }).optional()
          })
        })
      },
      [LY.VOICE_STATE_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.VOICE_STATE_UPDATE),
          data: xr
        }),
        subscribeArgs: Uj({
          channel_id: eR()
        })
      },
      [LY.SPEAKING_START]: {
        payload: DY.extend({
          evt: lj(LY.SPEAKING_START),
          data: Uj({
            lobby_id: eR().optional(),
            channel_id: eR().optional(),
            user_id: eR()
          })
        }),
        subscribeArgs: Uj({
          lobby_id: eR().nullable().optional(),
          channel_id: eR().nullable().optional()
        })
      },
      [LY.SPEAKING_STOP]: {
        payload: DY.extend({
          evt: lj(LY.SPEAKING_STOP),
          data: Uj({
            lobby_id: eR().optional(),
            channel_id: eR().optional(),
            user_id: eR()
          })
        }),
        subscribeArgs: Uj({
          lobby_id: eR().nullable().optional(),
          channel_id: eR().nullable().optional()
        })
      },
      [LY.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Uj({
            layout_mode: Rr(EY)
          })
        })
      },
      [LY.ORIENTATION_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.ORIENTATION_UPDATE),
          data: Uj({
            screen_orientation: Rr(CY),
            orientation: qj(Oj)
          })
        })
      },
      [LY.CURRENT_USER_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.CURRENT_USER_UPDATE),
          data: Hr
        })
      },
      [LY.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.CURRENT_GUILD_MEMBER_UPDATE),
          data: or
        }),
        subscribeArgs: Uj({
          guild_id: eR()
        })
      },
      [LY.ENTITLEMENT_CREATE]: {
        payload: DY.extend({
          evt: lj(LY.ENTITLEMENT_CREATE),
          data: Uj({
            entitlement: UY
          })
        })
      },
      [LY.THERMAL_STATE_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.THERMAL_STATE_UPDATE),
          data: Uj({
            thermal_state: AY
          })
        })
      },
      [LY.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Uj({
            participants: Tr.shape.participants
          })
        })
      },
      [LY.RELATIONSHIP_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.RELATIONSHIP_UPDATE),
          data: Fr
        })
      },
      [LY.ACTIVITY_JOIN]: {
        payload: DY.extend({
          evt: lj(LY.ACTIVITY_JOIN),
          data: Uj({
            applicationId: eR(),
            secret: eR()
          })
        })
      },
      [LY.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: DY.extend({
          evt: lj(LY.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Uj({
            quest_id: eR(),
            is_enrolled: kj(),
            enrolled_at: eR().date()
          })
        })
      }
    };
    const lY = Uj({}).nullable(),
      SY = Uj({
        code: eR()
      }),
      qY = Uj({
        guilds: yj(Uj({
          id: eR(),
          name: eR()
        }))
      }),
      nY = Uj({
        id: eR(),
        name: eR(),
        icon_url: eR().optional(),
        members: yj(Zr)
      }),
      KY = Uj({
        id: eR(),
        type: Rr(fr),
        guild_id: eR().optional().nullable(),
        name: eR().optional().nullable(),
        topic: eR().optional().nullable(),
        bitrate: WR().optional().nullable(),
        user_limit: WR().optional().nullable(),
        position: WR().optional().nullable(),
        voice_states: yj(xr),
        messages: yj(YY)
      }),
      aY = Uj({
        channels: yj(ir)
      }),
      pY = (KY.nullable(), KY.nullable()),
      zY = KY.nullable(),
      FY = (Uj({
        input: cY,
        output: cY,
        mode: TY,
        automatic_gain_control: kj(),
        echo_cancellation: kj(),
        noise_suppression: kj(),
        qos: kj(),
        silence_warning: kj(),
        deaf: kj(),
        mute: kj()
      }), Uj({
        evt: eR()
      })),
      HY = Uj({
        shortcut: wY
      }),
      ZY = Nr,
      oY = Uj({
        skus: yj(yY)
      }),
      tY = Uj({
        entitlements: yj(UY)
      }),
      XY = yj(UY).nullable(),
      xY = Uj({
        use_interactive_pip: kj()
      }),
      JY = Uj({
        locale: eR()
      }),
      NY = Uj({
        enabled: kj()
      }),
      vY = Uj({
        permissions: MR().or(eR())
      }),
      fY = jr(Uj({
        opened: kj().or(Yj())
      }).default({
        opened: null
      })),
      iY = Uj({
        iosKeyboardResizesView: aj(kj())
      }),
      VY = zr.extend({
        cmd: qj(pr),
        evt: Yj()
      });

    function sY(kk) {
      let {
        cmd: Rk,
        data: jk
      } = kk;
      switch (Rk) {
        case pr.AUTHORIZE:
          return SY.parse(jk);
        case pr.CAPTURE_SHORTCUT:
          return HY.parse(jk);
        case pr.ENCOURAGE_HW_ACCELERATION:
          return NY.parse(jk);
        case pr.GET_CHANNEL:
          return KY.parse(jk);
        case pr.GET_CHANNELS:
          return aY.parse(jk);
        case pr.GET_CHANNEL_PERMISSIONS:
          return vY.parse(jk);
        case pr.GET_GUILD:
          return nY.parse(jk);
        case pr.GET_GUILDS:
          return qY.parse(jk);
        case pr.GET_PLATFORM_BEHAVIORS:
          return iY.parse(jk);
        case pr.GET_CHANNEL:
          return KY.parse(jk);
        case pr.SELECT_TEXT_CHANNEL:
          return zY.parse(jk);
        case pr.SELECT_VOICE_CHANNEL:
          return pY.parse(jk);
        case pr.SET_ACTIVITY:
          return ZY.parse(jk);
        case pr.GET_SKUS_EMBEDDED:
          return oY.parse(jk);
        case pr.GET_ENTITLEMENTS_EMBEDDED:
          return tY.parse(jk);
        case pr.SET_CONFIG:
          return xY.parse(jk);
        case pr.START_PURCHASE:
          return XY.parse(jk);
        case pr.SUBSCRIBE:
        case pr.UNSUBSCRIBE:
          return FY.parse(jk);
        case pr.USER_SETTINGS_GET_LOCALE:
          return JY.parse(jk);
        case pr.OPEN_EXTERNAL_LINK:
          return fY.parse(jk);
        case pr.SET_ORIENTATION_LOCK_STATE:
        case pr.SET_CERTIFIED_DEVICES:
        case pr.SEND_ANALYTICS_EVENT:
        case pr.OPEN_INVITE_DIALOG:
        case pr.CAPTURE_LOG:
        case pr.GET_SKUS:
        case pr.GET_ENTITLEMENTS:
          return lY.parse(jk);
        case pr.AUTHENTICATE:
        case pr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case pr.GET_QUEST:
        case pr.GET_QUEST_ENROLLMENT_STATUS:
        case pr.GET_RELATIONSHIPS:
        case pr.GET_USER:
        case pr.INITIATE_IMAGE_UPLOAD:
        case pr.INVITE_USER_EMBEDDED:
        case pr.OPEN_SHARE_MOMENT_DIALOG:
        case pr.QUEST_START_TIMER:
        case pr.REQUEST_PROXY_TICKET_REFRESH:
        case pr.SHARE_INTERACTION:
        case pr.SHARE_LINK:
          const {
            response: kk
          } = Kr[Rk];
          return kk.parse(jk);
        default:
          ! function(kk, Rk) {
            throw Rk
          }(0, new Error(`Unrecognized command ${Rk}`))
      }
    }
    Uj({
      frame_id: eR(),
      platform: qj(Mj).optional().nullable()
    }), Uj({
      v: lj(1),
      encoding: lj("json").optional(),
      client_id: eR(),
      frame_id: eR()
    });
    const uY = Uj({
        code: WR(),
        message: eR().optional()
      }),
      PY = Uj({
        evt: eR().nullable(),
        nonce: eR().nullable(),
        data: wj().nullable(),
        cmd: eR()
      }).passthrough();

    function mY(kk) {
      const Rk = PY.parse(kk);
      return null != Rk.evt ? Rk.evt === GY ? bY.parse(Rk) : function(kk) {
        const Rk = kk.evt;
        if (!(Rk in LY)) throw new Error(`Unrecognized event type ${kk.evt}`);
        return dY[Rk].payload.parse(kk)
      }(IY.parse(Rk)) : function(kk) {
        return Object.assign(Object.assign({}, kk), {
          data: sY(kk)
        })
      }(VY.passthrough().parse(Rk))
    }

    function hY(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Yk = zr.extend({
        cmd: lj(Rk),
        data: jk
      });
      return async jk => {
        const Qk = await kk({
          cmd: Rk,
          args: jk,
          transfer: rk(jk)
        });
        return Yk.parse(Qk).data
      }
    }

    function gY(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const jk = Kr[kk].response,
        rk = zr.extend({
          cmd: lj(kk),
          data: jk
        });
      return jk => async Yk => {
        const Qk = await jk({
          cmd: kk,
          args: Yk,
          transfer: Rk(Yk)
        });
        return rk.parse(Qk).data
      }
    }
    const eY = kk => hY(kk, pr.AUTHORIZE, SY),
      WY = kk => hY(kk, pr.CAPTURE_LOG, lY),
      OY = kk => hY(kk, pr.ENCOURAGE_HW_ACCELERATION, NY),
      MY = kk => hY(kk, pr.GET_CHANNEL, KY),
      kQ = kk => hY(kk, pr.GET_ENTITLEMENTS_EMBEDDED, tY),
      RQ = kk => hY(kk, pr.GET_SKUS_EMBEDDED, oY),
      jQ = kk => hY(kk, pr.GET_CHANNEL_PERMISSIONS, vY),
      rQ = kk => hY(kk, pr.GET_PLATFORM_BEHAVIORS, iY),
      YQ = kk => hY(kk, pr.OPEN_EXTERNAL_LINK, fY),
      QQ = kk => hY(kk, pr.OPEN_INVITE_DIALOG, lY);
    Nr.lE({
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
      type: Nr.shape.type.optional(),
      instance: Nr.shape.instance.optional()
    }).nullable();
    const wQ = kk => hY(kk, pr.SET_ACTIVITY, ZY),
      TQ = kk => hY(kk, pr.SET_CONFIG, xY);
    const cQ = kk => ({
        lock_state: kk.lock_state,
        picture_in_picture_lock_state: kk.picture_in_picture_lock_state
      }),
      yQ = kk => function(kk) {
        let {
          sendCommand: Rk,
          cmd: jk,
          response: rk,
          fallbackTransform: Yk,
          transferTransform: Qk = () => {}
        } = kk;
        const wk = zr.extend({
          cmd: lj(jk),
          data: rk
        });
        return async kk => {
          try {
            const rk = await Rk({
              cmd: jk,
              args: kk,
              transfer: Qk(kk)
            });
            return wk.parse(rk).data
          } catch (rk) {
            if (rk.code === Wj.INVALID_PAYLOAD) {
              const rk = Yk(kk),
                Tk = await Rk({
                  cmd: jk,
                  args: rk,
                  transfer: Qk(rk)
                });
              return wk.parse(Tk).data
            }
            throw rk
          }
        }
      }({
        sendCommand: kk,
        cmd: pr.SET_ORIENTATION_LOCK_STATE,
        response: lY,
        fallbackTransform: cQ
      }),
      UQ = kk => hY(kk, pr.START_PURCHASE, XY),
      AQ = kk => hY(kk, pr.USER_SETTINGS_GET_LOCALE, JY),
      CQ = gY(Sr.AUTHENTICATE),
      EQ = gY(Sr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      GQ = gY(Sr.GET_QUEST),
      LQ = gY(Sr.GET_QUEST_ENROLLMENT_STATUS),
      DQ = gY(Sr.GET_RELATIONSHIPS),
      bQ = gY(Sr.GET_USER),
      BQ = gY(Sr.INITIATE_IMAGE_UPLOAD),
      IQ = gY(Sr.INVITE_USER_EMBEDDED),
      dQ = gY(Sr.OPEN_SHARE_MOMENT_DIALOG),
      lQ = gY(Sr.QUEST_START_TIMER),
      SQ = gY(Sr.REQUEST_PROXY_TICKET_REFRESH),
      qQ = gY(Sr.SHARE_INTERACTION),
      nQ = gY(Sr.SHARE_LINK);
    class KQ extends Error {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Rk), this.code = kk, this.message = Rk, this.name = "Discord SDK Error"
      }
    }
    const aQ = ["log", "warn", "debug", "info", "error"];
    var pQ = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let zQ;
    const FQ = new Uint8Array(16);
    const HQ = [];
    for (let dw = 0; dw < 256; ++dw) HQ.push((dw + 256).toString(16).slice(1));

    function ZQ(kk, Rk, jk) {
      if (pQ.randomUUID && !Rk && !kk) return pQ.randomUUID();
      const rk = (kk = kk || {}).random ?? kk.rng?.() ?? function() {
        if (!zQ) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          zQ = crypto.getRandomValues.bind(crypto)
        }
        return zQ(FQ)
      }();
      if (rk.length < 16) throw new Error("Random bytes length must be >= 16");
      return rk[6] = 15 & rk[6] | 64, rk[8] = 63 & rk[8] | 128,
        function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (HQ[kk[Rk + 0]] + HQ[kk[Rk + 1]] + HQ[kk[Rk + 2]] + HQ[kk[Rk + 3]] + "-" + HQ[kk[Rk + 4]] + HQ[kk[Rk + 5]] + "-" + HQ[kk[Rk + 6]] + HQ[kk[Rk + 7]] + "-" + HQ[kk[Rk + 8]] + HQ[kk[Rk + 9]] + "-" + HQ[kk[Rk + 10]] + HQ[kk[Rk + 11]] + HQ[kk[Rk + 12]] + HQ[kk[Rk + 13]] + HQ[kk[Rk + 14]] + HQ[kk[Rk + 15]]).toLowerCase()
        }(rk)
    }
    var oQ;
    ! function(kk) {
      kk[kk.HANDSHAKE = 0] = "HANDSHAKE", kk[kk.FRAME = 1] = "FRAME", kk[kk.CLOSE = 2] = "CLOSE", kk[kk.HELLO = 3] = "HELLO"
    }(oQ || (oQ = {}));
    const tQ = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class XQ {
      getTransfer(kk) {
        var Rk;
        switch (kk.cmd) {
          case pr.SUBSCRIBE:
          case pr.UNSUBSCRIBE:
            return;
          default:
            return null !== (Rk = kk.transfer) && void 0 !== Rk ? Rk : void 0
        }
      }
      constructor(kk, Rk) {
        var jk;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Ak, this.pendingCommands = new Map, this.sendCommand = kk => {
            var Rk;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const jk = ZQ();
            null === (Rk = this.source) || void 0 === Rk || Rk.postMessage([oQ.FRAME, Object.assign(Object.assign({}, kk), {
              nonce: jk
            })], this.sourceOrigin, this.getTransfer(kk));
            return new Promise(((kk, Rk) => {
              this.pendingCommands.set(jk, {
                resolve: kk,
                reject: Rk
              })
            }))
          }, this.commands = (jk = this.sendCommand, {
            authorize: eY(jk),
            captureLog: WY(jk),
            encourageHardwareAcceleration: OY(jk),
            getChannel: MY(jk),
            getChannelPermissions: jQ(jk),
            getEntitlements: kQ(jk),
            getPlatformBehaviors: rQ(jk),
            getSkus: RQ(jk),
            openExternalLink: YQ(jk),
            openInviteDialog: QQ(jk),
            setActivity: wQ(jk),
            setConfig: TQ(jk),
            setOrientationLockState: yQ(jk),
            startPurchase: UQ(jk),
            userSettingsGetLocale: AQ(jk),
            getInstanceConnectedParticipants: EQ(jk),
            authenticate: CQ(jk),
            getActivityInstanceConnectedParticipants: EQ(jk),
            getQuest: GQ(jk),
            getQuestEnrollmentStatus: LQ(jk),
            getRelationships: DQ(jk),
            getUser: bQ(jk),
            initiateImageUpload: BQ(jk),
            inviteUserEmbedded: IQ(jk),
            openShareMomentDialog: dQ(jk),
            questStartTimer: lQ(jk),
            requestProxyTicketRefresh: SQ(jk),
            shareInteraction: qQ(jk),
            shareLink: nQ(jk)
          }), this.handleMessage = kk => {
            if (!tQ.has(kk.origin)) return;
            const Rk = kk.data;
            if (!Array.isArray(Rk)) return;
            const [jk, rk] = Rk;
            switch (jk) {
              case oQ.HELLO:
                return;
              case oQ.CLOSE:
                return this.handleClose(rk);
              case oQ.HANDSHAKE:
                return this.handleHandshake();
              case oQ.FRAME:
                return this.handleFrame(rk);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = kk, this.configuration = null !== Rk && void 0 !== Rk ? Rk : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Mj.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const rk = new URLSearchParams(this._getSearch()),
          Yk = rk.get("frame_id");
        if (!Yk) throw new Error("frame_id query param is not defined");
        this.frameId = Yk;
        const Qk = rk.get("instance_id");
        if (!Qk) throw new Error("instance_id query param is not defined");
        this.instanceId = Qk;
        const wk = rk.get("platform");
        if (!wk) throw new Error("platform query param is not defined");
        if (wk !== Mj.DESKTOP && wk !== Mj.MOBILE) throw new Error(`Invalid query param "platform" of "${wk}". Valid values are "${Mj.DESKTOP}" or "${Mj.MOBILE}"`);
        this.platform = wk, this.customId = rk.get("custom_id"), this.referrerId = rk.get("referrer_id"), this.guildId = rk.get("guild_id"), this.channelId = rk.get("channel_id"), this.locationId = rk.get("location_id"), this.mobileAppVersion = rk.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var kk;
          return [null !== (kk = window.parent.opener) && void 0 !== kk ? kk : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(kk, Rk) {
        var jk;
        window.removeEventListener("message", this.handleMessage);
        const rk = ZQ();
        null === (jk = this.source) || void 0 === jk || jk.postMessage([oQ.CLOSE, {
          code: kk,
          message: Rk,
          nonce: rk
        }], this.sourceOrigin)
      }
      async subscribe(kk, Rk) {
        for (var jk = arguments.length, rk = new Array(jk > 2 ? jk - 2 : 0), Yk = 2; Yk < jk; Yk++) rk[Yk - 2] = arguments[Yk];
        const [Qk] = rk, wk = this.eventBus.listenerCount(kk), Tk = this.eventBus.on(kk, Rk);
        return Object.values(LY).includes(kk) && kk !== LY.READY && 0 === wk && await this.sendCommand({
          cmd: pr.SUBSCRIBE,
          args: Qk,
          evt: kk
        }), Tk
      }
      async unsubscribe(kk, Rk) {
        for (var jk = arguments.length, rk = new Array(jk > 2 ? jk - 2 : 0), Yk = 2; Yk < jk; Yk++) rk[Yk - 2] = arguments[Yk];
        const [Qk] = rk;
        return kk !== LY.READY && 1 === this.eventBus.listenerCount(kk) && await this.sendCommand({
          cmd: pr.UNSUBSCRIBE,
          evt: kk,
          args: Qk
        }), this.eventBus.off(kk, Rk)
      }
      async ready() {
        this.isReady || await new Promise((kk => {
          this.eventBus.once(LY.READY, kk)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (kk) {
          return -1
        }
        return -1
      }
      handshake() {
        var kk;
        const Rk = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          jk = this.parseMajorMobileVersion();
        (this.platform === Mj.DESKTOP || jk >= 250) && (Rk.sdk_version = this.sdkVersion), null === (kk = this.source) || void 0 === kk || kk.postMessage([oQ.HANDSHAKE, Rk], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(LY.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const kk = (kk, Rk) => {
          this.commands.captureLog({
            level: kk,
            message: Rk
          })
        };
        aQ.forEach((Rk => {
          ! function(kk, Rk, jk) {
            const rk = kk[Rk],
              Yk = kk;
            rk && (kk[Rk] = function() {
              const kk = [].slice.call(arguments),
                Qk = "" + kk.join(" ");
              jk(Rk, Qk), rk.apply(Yk, kk)
            })
          }(console, Rk, kk)
        }))
      }
      handleClose(kk) {
        uY.parse(kk)
      }
      handleHandshake() {}
      handleFrame(kk) {
        var Rk, jk;
        let rk;
        try {
          rk = mY(kk)
        } catch (Yk) {
          return console.error("Failed to parse", kk), void console.error(Yk)
        }
        if ("DISPATCH" === rk.cmd) this.eventBus.emit(rk.evt, rk.data);
        else {
          if (rk.evt === GY) {
            if (null != rk.nonce) return null === (Rk = this.pendingCommands.get(rk.nonce)) || void 0 === Rk || Rk.reject(rk.data), void this.pendingCommands.delete(rk.nonce);
            this.eventBus.emit("error", new KQ(rk.data.code, rk.data.message))
          }
          if (null == rk.nonce) return void console.error("Missing nonce", kk);
          null === (jk = this.pendingCommands.get(rk.nonce)) || void 0 === jk || jk.resolve(rk), this.pendingCommands.delete(rk.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var xQ, JQ = 1e9,
      NQ = !0,
      vQ = "[DecimalError] ",
      fQ = vQ + "Invalid argument: ",
      iQ = vQ + "Exponent out of range: ",
      VQ = Math.floor,
      sQ = Math.pow,
      uQ = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      PQ = 1e7,
      mQ = 9007199254740991,
      hQ = VQ(1286742750677284.5),
      gQ = {};

    function eQ(kk, Rk) {
      var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk = kk.constructor,
        Ak = Uk.precision;
      if (!kk.s || !Rk.s) return Rk.s || (Rk = new Uk(kk)), NQ ? ww(Rk, Ak) : Rk;
      if (ck = kk.d, yk = Rk.d, wk = kk.e, Yk = Rk.e, ck = ck.slice(), Qk = wk - Yk) {
        for (Qk < 0 ? (rk = ck, Qk = -Qk, Tk = yk.length) : (rk = yk, Yk = wk, Tk = ck.length), Qk > (Tk = (wk = Math.ceil(Ak / 7)) > Tk ? wk + 1 : Tk + 1) && (Qk = Tk, rk.length = 1), rk.reverse(); Qk--;) rk.push(0);
        rk.reverse()
      }
      for ((Tk = ck.length) - (Qk = yk.length) < 0 && (Qk = Tk, rk = yk, yk = ck, ck = rk), jk = 0; Qk;) jk = (ck[--Qk] = ck[Qk] + yk[Qk] + jk) / PQ | 0, ck[Qk] %= PQ;
      for (jk && (ck.unshift(jk), ++Yk), Tk = ck.length; 0 == ck[--Tk];) ck.pop();
      return Rk.d = ck, Rk.e = Yk, NQ ? ww(Rk, Ak) : Rk
    }

    function WQ(kk, Rk, jk) {
      if (kk !== ~~kk || kk < Rk || kk > jk) throw Error(fQ + kk)
    }

    function OQ(kk) {
      var Rk, jk, rk, Yk = kk.length - 1,
        Qk = "",
        wk = kk[0];
      if (Yk > 0) {
        for (Qk += wk, Rk = 1; Rk < Yk; Rk++)(jk = 7 - (rk = kk[Rk] + "").length) && (Qk += rw(jk)), Qk += rk;
        (jk = 7 - (rk = (wk = kk[Rk]) + "").length) && (Qk += rw(jk))
      } else if (0 === wk) return "0";
      for (; wk % 10 === 0;) wk /= 10;
      return Qk + wk
    }
    gQ.absoluteValue = gQ.abs = function() {
      var kk = new this.constructor(this);
      return kk.s && (kk.s = 1), kk
    }, gQ.comparedTo = gQ.cmp = function(kk) {
      var Rk, jk, rk, Yk, Qk = this;
      if (kk = new Qk.constructor(kk), Qk.s !== kk.s) return Qk.s || -kk.s;
      if (Qk.e !== kk.e) return Qk.e > kk.e ^ Qk.s < 0 ? 1 : -1;
      for (Rk = 0, jk = (rk = Qk.d.length) < (Yk = kk.d.length) ? rk : Yk; Rk < jk; ++Rk)
        if (Qk.d[Rk] !== kk.d[Rk]) return Qk.d[Rk] > kk.d[Rk] ^ Qk.s < 0 ? 1 : -1;
      return rk === Yk ? 0 : rk > Yk ^ Qk.s < 0 ? 1 : -1
    }, gQ.decimalPlaces = gQ.dp = function() {
      var kk = this,
        Rk = kk.d.length - 1,
        jk = 7 * (Rk - kk.e);
      if (Rk = kk.d[Rk])
        for (; Rk % 10 == 0; Rk /= 10) jk--;
      return jk < 0 ? 0 : jk
    }, gQ.dividedBy = gQ.div = function(kk) {
      return MQ(this, new this.constructor(kk))
    }, gQ.dividedToIntegerBy = gQ.idiv = function(kk) {
      var Rk = this.constructor;
      return ww(MQ(this, new Rk(kk), 0, 1), Rk.precision)
    }, gQ.equals = gQ.eq = function(kk) {
      return !this.cmp(kk)
    }, gQ.exponent = function() {
      return Rw(this)
    }, gQ.greaterThan = gQ.gt = function(kk) {
      return this.cmp(kk) > 0
    }, gQ.greaterThanOrEqualTo = gQ.gte = function(kk) {
      return this.cmp(kk) >= 0
    }, gQ.isInteger = gQ.isint = function() {
      return this.e > this.d.length - 2
    }, gQ.isNegative = gQ.isneg = function() {
      return this.s < 0
    }, gQ.isPositive = gQ.ispos = function() {
      return this.s > 0
    }, gQ.isZero = function() {
      return 0 === this.s
    }, gQ.lessThan = gQ.lt = function(kk) {
      return this.cmp(kk) < 0
    }, gQ.lessThanOrEqualTo = gQ.lte = function(kk) {
      return this.cmp(kk) < 1
    }, gQ.logarithm = gQ.log = function(kk) {
      var Rk, jk = this,
        rk = jk.constructor,
        Yk = rk.precision,
        Qk = Yk + 5;
      if (void 0 === kk) kk = new rk(10);
      else if ((kk = new rk(kk)).s < 1 || kk.eq(xQ)) throw Error(vQ + "NaN");
      if (jk.s < 1) throw Error(vQ + (jk.s ? "NaN" : "-Infinity"));
      return jk.eq(xQ) ? new rk(0) : (NQ = !1, Rk = MQ(Yw(jk, Qk), Yw(kk, Qk), Qk), NQ = !0, ww(Rk, Yk))
    }, gQ.minus = gQ.sub = function(kk) {
      var Rk = this;
      return kk = new Rk.constructor(kk), Rk.s == kk.s ? Tw(Rk, kk) : eQ(Rk, (kk.s = -kk.s, kk))
    }, gQ.modulo = gQ.mod = function(kk) {
      var Rk, jk = this,
        rk = jk.constructor,
        Yk = rk.precision;
      if (!(kk = new rk(kk)).s) throw Error(vQ + "NaN");
      return jk.s ? (NQ = !1, Rk = MQ(jk, kk, 0, 1).times(kk), NQ = !0, jk.minus(Rk)) : ww(new rk(jk), Yk)
    }, gQ.naturalExponential = gQ.exp = function() {
      return kw(this)
    }, gQ.naturalLogarithm = gQ.ln = function() {
      return Yw(this)
    }, gQ.negated = gQ.neg = function() {
      var kk = new this.constructor(this);
      return kk.s = -kk.s || 0, kk
    }, gQ.plus = gQ.add = function(kk) {
      var Rk = this;
      return kk = new Rk.constructor(kk), Rk.s == kk.s ? eQ(Rk, kk) : Tw(Rk, (kk.s = -kk.s, kk))
    }, gQ.precision = gQ.sd = function(kk) {
      var Rk, jk, rk, Yk = this;
      if (void 0 !== kk && kk !== !!kk && 1 !== kk && 0 !== kk) throw Error(fQ + kk);
      if (Rk = Rw(Yk) + 1, jk = 7 * (rk = Yk.d.length - 1) + 1, rk = Yk.d[rk]) {
        for (; rk % 10 == 0; rk /= 10) jk--;
        for (rk = Yk.d[0]; rk >= 10; rk /= 10) jk++
      }
      return kk && Rk > jk ? Rk : jk
    }, gQ.squareRoot = gQ.sqrt = function() {
      var kk, Rk, jk, rk, Yk, Qk, wk, Tk = this,
        ck = Tk.constructor;
      if (Tk.s < 1) {
        if (!Tk.s) return new ck(0);
        throw Error(vQ + "NaN")
      }
      for (kk = Rw(Tk), NQ = !1, 0 == (Yk = Math.sqrt(+Tk)) || Yk == 1 / 0 ? (((Rk = OQ(Tk.d)).length + kk) % 2 == 0 && (Rk += "0"), Yk = Math.sqrt(Rk), kk = VQ((kk + 1) / 2) - (kk < 0 || kk % 2), rk = new ck(Rk = Yk == 1 / 0 ? "5e" + kk : (Rk = Yk.toExponential()).slice(0, Rk.indexOf("e") + 1) + kk)) : rk = new ck(Yk.toString()), Yk = wk = (jk = ck.precision) + 3;;)
        if (rk = (Qk = rk).plus(MQ(Tk, Qk, wk + 2)).times(.5), OQ(Qk.d).slice(0, wk) === (Rk = OQ(rk.d)).slice(0, wk)) {
          if (Rk = Rk.slice(wk - 3, wk + 1), Yk == wk && "4999" == Rk) {
            if (ww(Qk, jk + 1, 0), Qk.times(Qk).eq(Tk)) {
              rk = Qk;
              break
            }
          } else if ("9999" != Rk) break;
          wk += 4
        } return NQ = !0, ww(rk, jk)
    }, gQ.times = gQ.mul = function(kk) {
      var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk = this,
        Ak = Uk.constructor,
        Ck = Uk.d,
        Ek = (kk = new Ak(kk)).d;
      if (!Uk.s || !kk.s) return new Ak(0);
      for (kk.s *= Uk.s, jk = Uk.e + kk.e, (ck = Ck.length) < (yk = Ek.length) && (Qk = Ck, Ck = Ek, Ek = Qk, wk = ck, ck = yk, yk = wk), Qk = [], rk = wk = ck + yk; rk--;) Qk.push(0);
      for (rk = yk; --rk >= 0;) {
        for (Rk = 0, Yk = ck + rk; Yk > rk;) Tk = Qk[Yk] + Ek[rk] * Ck[Yk - rk - 1] + Rk, Qk[Yk--] = Tk % PQ | 0, Rk = Tk / PQ | 0;
        Qk[Yk] = (Qk[Yk] + Rk) % PQ | 0
      }
      for (; !Qk[--wk];) Qk.pop();
      return Rk ? ++jk : Qk.shift(), kk.d = Qk, kk.e = jk, NQ ? ww(kk, Ak.precision) : kk
    }, gQ.toDecimalPlaces = gQ.todp = function(kk, Rk) {
      var jk = this,
        rk = jk.constructor;
      return jk = new rk(jk), void 0 === kk ? jk : (WQ(kk, 0, JQ), void 0 === Rk ? Rk = rk.rounding : WQ(Rk, 0, 8), ww(jk, kk + Rw(jk) + 1, Rk))
    }, gQ.toExponential = function(kk, Rk) {
      var jk, rk = this,
        Yk = rk.constructor;
      return void 0 === kk ? jk = yw(rk, !0) : (WQ(kk, 0, JQ), void 0 === Rk ? Rk = Yk.rounding : WQ(Rk, 0, 8), jk = yw(rk = ww(new Yk(rk), kk + 1, Rk), !0, kk + 1)), jk
    }, gQ.toFixed = function(kk, Rk) {
      var jk, rk, Yk = this,
        Qk = Yk.constructor;
      return void 0 === kk ? yw(Yk) : (WQ(kk, 0, JQ), void 0 === Rk ? Rk = Qk.rounding : WQ(Rk, 0, 8), jk = yw((rk = ww(new Qk(Yk), kk + Rw(Yk) + 1, Rk)).abs(), !1, kk + Rw(rk) + 1), Yk.isneg() && !Yk.isZero() ? "-" + jk : jk)
    }, gQ.toInteger = gQ.toint = function() {
      var kk = this,
        Rk = kk.constructor;
      return ww(new Rk(kk), Rw(kk) + 1, Rk.rounding)
    }, gQ.toNumber = function() {
      return +this
    }, gQ.toPower = gQ.pow = function(kk) {
      var Rk, jk, rk, Yk, Qk, wk, Tk = this,
        ck = Tk.constructor,
        yk = +(kk = new ck(kk));
      if (!kk.s) return new ck(xQ);
      if (!(Tk = new ck(Tk)).s) {
        if (kk.s < 1) throw Error(vQ + "Infinity");
        return Tk
      }
      if (Tk.eq(xQ)) return Tk;
      if (rk = ck.precision, kk.eq(xQ)) return ww(Tk, rk);
      if (wk = (Rk = kk.e) >= (jk = kk.d.length - 1), Qk = Tk.s, wk) {
        if ((jk = yk < 0 ? -yk : yk) <= mQ) {
          for (Yk = new ck(xQ), Rk = Math.ceil(rk / 7 + 4), NQ = !1; jk % 2 && Uw((Yk = Yk.times(Tk)).d, Rk), 0 !== (jk = VQ(jk / 2));) Uw((Tk = Tk.times(Tk)).d, Rk);
          return NQ = !0, kk.s < 0 ? new ck(xQ).div(Yk) : ww(Yk, rk)
        }
      } else if (Qk < 0) throw Error(vQ + "NaN");
      return Qk = Qk < 0 && 1 & kk.d[Math.max(Rk, jk)] ? -1 : 1, Tk.s = 1, NQ = !1, Yk = kk.times(Yw(Tk, rk + 12)), NQ = !0, (Yk = kw(Yk)).s = Qk, Yk
    }, gQ.toPrecision = function(kk, Rk) {
      var jk, rk, Yk = this,
        Qk = Yk.constructor;
      return void 0 === kk ? rk = yw(Yk, (jk = Rw(Yk)) <= Qk.toExpNeg || jk >= Qk.toExpPos) : (WQ(kk, 1, JQ), void 0 === Rk ? Rk = Qk.rounding : WQ(Rk, 0, 8), rk = yw(Yk = ww(new Qk(Yk), kk, Rk), kk <= (jk = Rw(Yk)) || jk <= Qk.toExpNeg, kk)), rk
    }, gQ.toSignificantDigits = gQ.tosd = function(kk, Rk) {
      var jk = this.constructor;
      return void 0 === kk ? (kk = jk.precision, Rk = jk.rounding) : (WQ(kk, 1, JQ), void 0 === Rk ? Rk = jk.rounding : WQ(Rk, 0, 8)), ww(new jk(this), kk, Rk)
    }, gQ.toString = gQ.valueOf = gQ.val = gQ.toJSON = gQ[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var kk = this,
        Rk = Rw(kk),
        jk = kk.constructor;
      return yw(kk, Rk <= jk.toExpNeg || Rk >= jk.toExpPos)
    };
    var MQ = function() {
      function kk(kk, Rk) {
        var jk, rk = 0,
          Yk = kk.length;
        for (kk = kk.slice(); Yk--;) jk = kk[Yk] * Rk + rk, kk[Yk] = jk % PQ | 0, rk = jk / PQ | 0;
        return rk && kk.unshift(rk), kk
      }

      function Rk(kk, Rk, jk, rk) {
        var Yk, Qk;
        if (jk != rk) Qk = jk > rk ? 1 : -1;
        else
          for (Yk = Qk = 0; Yk < jk; Yk++)
            if (kk[Yk] != Rk[Yk]) {
              Qk = kk[Yk] > Rk[Yk] ? 1 : -1;
              break
            } return Qk
      }

      function jk(kk, Rk, jk) {
        for (var rk = 0; jk--;) kk[jk] -= rk, rk = kk[jk] < Rk[jk] ? 1 : 0, kk[jk] = rk * PQ + kk[jk] - Rk[jk];
        for (; !kk[0] && kk.length > 1;) kk.shift()
      }
      return function(rk, Yk, Qk, wk) {
        var Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, nk, Kk = rk.constructor,
          ak = rk.s == Yk.s ? 1 : -1,
          pk = rk.d,
          zk = Yk.d;
        if (!rk.s) return new Kk(rk);
        if (!Yk.s) throw Error(vQ + "Division by zero");
        for (ck = rk.e - Yk.e, qk = zk.length, lk = pk.length, Gk = (Ek = new Kk(ak)).d = [], yk = 0; zk[yk] == (pk[yk] || 0);) ++yk;
        if (zk[yk] > (pk[yk] || 0) && --ck, (Bk = null == Qk ? Qk = Kk.precision : wk ? Qk + (Rw(rk) - Rw(Yk)) + 1 : Qk) < 0) return new Kk(0);
        if (Bk = Bk / 7 + 2 | 0, yk = 0, 1 == qk)
          for (Uk = 0, zk = zk[0], Bk++;
            (yk < lk || Uk) && Bk--; yk++) Ik = Uk * PQ + (pk[yk] || 0), Gk[yk] = Ik / zk | 0, Uk = Ik % zk | 0;
        else {
          for ((Uk = PQ / (zk[0] + 1) | 0) > 1 && (zk = kk(zk, Uk), pk = kk(pk, Uk), qk = zk.length, lk = pk.length), dk = qk, Dk = (Lk = pk.slice(0, qk)).length; Dk < qk;) Lk[Dk++] = 0;
          (nk = zk.slice()).unshift(0), Sk = zk[0], zk[1] >= PQ / 2 && ++Sk;
          do {
            Uk = 0, (Tk = Rk(zk, Lk, qk, Dk)) < 0 ? (bk = Lk[0], qk != Dk && (bk = bk * PQ + (Lk[1] || 0)), (Uk = bk / Sk | 0) > 1 ? (Uk >= PQ && (Uk = PQ - 1), 1 == (Tk = Rk(Ak = kk(zk, Uk), Lk, Ck = Ak.length, Dk = Lk.length)) && (Uk--, jk(Ak, qk < Ck ? nk : zk, Ck))) : (0 == Uk && (Tk = Uk = 1), Ak = zk.slice()), (Ck = Ak.length) < Dk && Ak.unshift(0), jk(Lk, Ak, Dk), -1 == Tk && (Tk = Rk(zk, Lk, qk, Dk = Lk.length)) < 1 && (Uk++, jk(Lk, qk < Dk ? nk : zk, Dk)), Dk = Lk.length) : 0 === Tk && (Uk++, Lk = [0]), Gk[yk++] = Uk, Tk && Lk[0] ? Lk[Dk++] = pk[dk] || 0 : (Lk = [pk[dk]], Dk = 1)
          } while ((dk++ < lk || void 0 !== Lk[0]) && Bk--)
        }
        return Gk[0] || Gk.shift(), Ek.e = ck, ww(Ek, wk ? Qk + Rw(Ek) + 1 : Qk)
      }
    }();

    function kw(kk, Rk) {
      var jk, rk, Yk, Qk, wk, Tk = 0,
        ck = 0,
        yk = kk.constructor,
        Uk = yk.precision;
      if (Rw(kk) > 16) throw Error(iQ + Rw(kk));
      if (!kk.s) return new yk(xQ);
      for (null == Rk ? (NQ = !1, wk = Uk) : wk = Rk, Qk = new yk(.03125); kk.abs().gte(.1);) kk = kk.times(Qk), ck += 5;
      for (wk += Math.log(sQ(2, ck)) / Math.LN10 * 2 + 5 | 0, jk = rk = Yk = new yk(xQ), yk.precision = wk;;) {
        if (rk = ww(rk.times(kk), wk), jk = jk.times(++Tk), OQ((Qk = Yk.plus(MQ(rk, jk, wk))).d).slice(0, wk) === OQ(Yk.d).slice(0, wk)) {
          for (; ck--;) Yk = ww(Yk.times(Yk), wk);
          return yk.precision = Uk, null == Rk ? (NQ = !0, ww(Yk, Uk)) : Yk
        }
        Yk = Qk
      }
    }

    function Rw(kk) {
      for (var Rk = 7 * kk.e, jk = kk.d[0]; jk >= 10; jk /= 10) Rk++;
      return Rk
    }

    function jw(kk, Rk, jk) {
      if (Rk > kk.LN10.sd()) throw NQ = !0, jk && (kk.precision = jk), Error(vQ + "LN10 precision limit exceeded");
      return ww(new kk(kk.LN10), Rk)
    }

    function rw(kk) {
      for (var Rk = ""; kk--;) Rk += "0";
      return Rk
    }

    function Yw(kk, Rk) {
      var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak = 1,
        Ck = kk,
        Ek = Ck.d,
        Gk = Ck.constructor,
        Lk = Gk.precision;
      if (Ck.s < 1) throw Error(vQ + (Ck.s ? "NaN" : "-Infinity"));
      if (Ck.eq(xQ)) return new Gk(0);
      if (null == Rk ? (NQ = !1, yk = Lk) : yk = Rk, Ck.eq(10)) return null == Rk && (NQ = !0), jw(Gk, yk);
      if (yk += 10, Gk.precision = yk, rk = (jk = OQ(Ek)).charAt(0), Qk = Rw(Ck), !(Math.abs(Qk) < 15e14)) return ck = jw(Gk, yk + 2, Lk).times(Qk + ""), Ck = Yw(new Gk(rk + "." + jk.slice(1)), yk - 10).plus(ck), Gk.precision = Lk, null == Rk ? (NQ = !0, ww(Ck, Lk)) : Ck;
      for (; rk < 7 && 1 != rk || 1 == rk && jk.charAt(1) > 3;) rk = (jk = OQ((Ck = Ck.times(kk)).d)).charAt(0), Ak++;
      for (Qk = Rw(Ck), rk > 1 ? (Ck = new Gk("0." + jk), Qk++) : Ck = new Gk(rk + "." + jk.slice(1)), Tk = wk = Ck = MQ(Ck.minus(xQ), Ck.plus(xQ), yk), Uk = ww(Ck.times(Ck), yk), Yk = 3;;) {
        if (wk = ww(wk.times(Uk), yk), OQ((ck = Tk.plus(MQ(wk, new Gk(Yk), yk))).d).slice(0, yk) === OQ(Tk.d).slice(0, yk)) return Tk = Tk.times(2), 0 !== Qk && (Tk = Tk.plus(jw(Gk, yk + 2, Lk).times(Qk + ""))), Tk = MQ(Tk, new Gk(Ak), yk), Gk.precision = Lk, null == Rk ? (NQ = !0, ww(Tk, Lk)) : Tk;
        Tk = ck, Yk += 2
      }
    }

    function Qw(kk, Rk) {
      var jk, rk, Yk;
      for ((jk = Rk.indexOf(".")) > -1 && (Rk = Rk.replace(".", "")), (rk = Rk.search(/e/i)) > 0 ? (jk < 0 && (jk = rk), jk += +Rk.slice(rk + 1), Rk = Rk.substring(0, rk)) : jk < 0 && (jk = Rk.length), rk = 0; 48 === Rk.charCodeAt(rk);) ++rk;
      for (Yk = Rk.length; 48 === Rk.charCodeAt(Yk - 1);) --Yk;
      if (Rk = Rk.slice(rk, Yk)) {
        if (Yk -= rk, jk = jk - rk - 1, kk.e = VQ(jk / 7), kk.d = [], rk = (jk + 1) % 7, jk < 0 && (rk += 7), rk < Yk) {
          for (rk && kk.d.push(+Rk.slice(0, rk)), Yk -= 7; rk < Yk;) kk.d.push(+Rk.slice(rk, rk += 7));
          rk = 7 - (Rk = Rk.slice(rk)).length
        } else rk -= Yk;
        for (; rk--;) Rk += "0";
        if (kk.d.push(+Rk), NQ && (kk.e > hQ || kk.e < -hQ)) throw Error(iQ + jk)
      } else kk.s = 0, kk.e = 0, kk.d = [0];
      return kk
    }

    function ww(kk, Rk, jk) {
      var rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak = kk.d;
      for (wk = 1, Qk = Ak[0]; Qk >= 10; Qk /= 10) wk++;
      if ((rk = Rk - wk) < 0) rk += 7, Yk = Rk, yk = Ak[Uk = 0];
      else {
        if ((Uk = Math.ceil((rk + 1) / 7)) >= (Qk = Ak.length)) return kk;
        for (yk = Qk = Ak[Uk], wk = 1; Qk >= 10; Qk /= 10) wk++;
        Yk = (rk %= 7) - 7 + wk
      }
      if (void 0 !== jk && (Tk = yk / (Qk = sQ(10, wk - Yk - 1)) % 10 | 0, ck = Rk < 0 || void 0 !== Ak[Uk + 1] || yk % Qk, ck = jk < 4 ? (Tk || ck) && (0 == jk || jk == (kk.s < 0 ? 3 : 2)) : Tk > 5 || 5 == Tk && (4 == jk || ck || 6 == jk && (rk > 0 ? Yk > 0 ? yk / sQ(10, wk - Yk) : 0 : Ak[Uk - 1]) % 10 & 1 || jk == (kk.s < 0 ? 8 : 7))), Rk < 1 || !Ak[0]) return ck ? (Qk = Rw(kk), Ak.length = 1, Rk = Rk - Qk - 1, Ak[0] = sQ(10, (7 - Rk % 7) % 7), kk.e = VQ(-Rk / 7) || 0) : (Ak.length = 1, Ak[0] = kk.e = kk.s = 0), kk;
      if (0 == rk ? (Ak.length = Uk, Qk = 1, Uk--) : (Ak.length = Uk + 1, Qk = sQ(10, 7 - rk), Ak[Uk] = Yk > 0 ? (yk / sQ(10, wk - Yk) % sQ(10, Yk) | 0) * Qk : 0), ck)
        for (;;) {
          if (0 == Uk) {
            (Ak[0] += Qk) == PQ && (Ak[0] = 1, ++kk.e);
            break
          }
          if (Ak[Uk] += Qk, Ak[Uk] != PQ) break;
          Ak[Uk--] = 0, Qk = 1
        }
      for (rk = Ak.length; 0 === Ak[--rk];) Ak.pop();
      if (NQ && (kk.e > hQ || kk.e < -hQ)) throw Error(iQ + Rw(kk));
      return kk
    }

    function Tw(kk, Rk) {
      var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck = kk.constructor,
        Ek = Ck.precision;
      if (!kk.s || !Rk.s) return Rk.s ? Rk.s = -Rk.s : Rk = new Ck(kk), NQ ? ww(Rk, Ek) : Rk;
      if (ck = kk.d, Ak = Rk.d, rk = Rk.e, yk = kk.e, ck = ck.slice(), wk = yk - rk) {
        for ((Uk = wk < 0) ? (jk = ck, wk = -wk, Tk = Ak.length) : (jk = Ak, rk = yk, Tk = ck.length), wk > (Yk = Math.max(Math.ceil(Ek / 7), Tk) + 2) && (wk = Yk, jk.length = 1), jk.reverse(), Yk = wk; Yk--;) jk.push(0);
        jk.reverse()
      } else {
        for ((Uk = (Yk = ck.length) < (Tk = Ak.length)) && (Tk = Yk), Yk = 0; Yk < Tk; Yk++)
          if (ck[Yk] != Ak[Yk]) {
            Uk = ck[Yk] < Ak[Yk];
            break
          } wk = 0
      }
      for (Uk && (jk = ck, ck = Ak, Ak = jk, Rk.s = -Rk.s), Tk = ck.length, Yk = Ak.length - Tk; Yk > 0; --Yk) ck[Tk++] = 0;
      for (Yk = Ak.length; Yk > wk;) {
        if (ck[--Yk] < Ak[Yk]) {
          for (Qk = Yk; Qk && 0 === ck[--Qk];) ck[Qk] = PQ - 1;
          --ck[Qk], ck[Yk] += PQ
        }
        ck[Yk] -= Ak[Yk]
      }
      for (; 0 === ck[--Tk];) ck.pop();
      for (; 0 === ck[0]; ck.shift()) --rk;
      return ck[0] ? (Rk.d = ck, Rk.e = rk, NQ ? ww(Rk, Ek) : Rk) : new Ck(0)
    }

    function yw(kk, Rk, jk) {
      var rk, Yk = Rw(kk),
        Qk = OQ(kk.d),
        wk = Qk.length;
      return Rk ? (jk && (rk = jk - wk) > 0 ? Qk = Qk.charAt(0) + "." + Qk.slice(1) + rw(rk) : wk > 1 && (Qk = Qk.charAt(0) + "." + Qk.slice(1)), Qk = Qk + (Yk < 0 ? "e" : "e+") + Yk) : Yk < 0 ? (Qk = "0." + rw(-Yk - 1) + Qk, jk && (rk = jk - wk) > 0 && (Qk += rw(rk))) : Yk >= wk ? (Qk += rw(Yk + 1 - wk), jk && (rk = jk - Yk - 1) > 0 && (Qk = Qk + "." + rw(rk))) : ((rk = Yk + 1) < wk && (Qk = Qk.slice(0, rk) + "." + Qk.slice(rk)), jk && (rk = jk - wk) > 0 && (Yk + 1 === wk && (Qk += "."), Qk += rw(rk))), kk.s < 0 ? "-" + Qk : Qk
    }

    function Uw(kk, Rk) {
      if (kk.length > Rk) return kk.length = Rk, !0
    }

    function Aw(kk) {
      if (!kk || "object" !== typeof kk) throw Error(vQ + "Object expected");
      var Rk, jk, rk, Yk = ["precision", 1, JQ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Rk = 0; Rk < Yk.length; Rk += 3)
        if (void 0 !== (rk = kk[jk = Yk[Rk]])) {
          if (!(VQ(rk) === rk && rk >= Yk[Rk + 1] && rk <= Yk[Rk + 2])) throw Error(fQ + jk + ": " + rk);
          this[jk] = rk
        } if (void 0 !== (rk = kk[jk = "LN10"])) {
        if (rk != Math.LN10) throw Error(fQ + jk + ": " + rk);
        this[jk] = new this(rk)
      }
      return this
    }
    var Cw = function kk(Rk) {
      var jk, rk, Yk;

      function Qk(kk) {
        var Rk = this;
        if (!(Rk instanceof Qk)) return new Qk(kk);
        if (Rk.constructor = Qk, kk instanceof Qk) return Rk.s = kk.s, Rk.e = kk.e, void(Rk.d = (kk = kk.d) ? kk.slice() : kk);
        if ("number" === typeof kk) {
          if (0 * kk !== 0) throw Error(fQ + kk);
          if (kk > 0) Rk.s = 1;
          else {
            if (!(kk < 0)) return Rk.s = 0, Rk.e = 0, void(Rk.d = [0]);
            kk = -kk, Rk.s = -1
          }
          return kk === ~~kk && kk < 1e7 ? (Rk.e = 0, void(Rk.d = [kk])) : Qw(Rk, kk.toString())
        }
        if ("string" !== typeof kk) throw Error(fQ + kk);
        if (45 === kk.charCodeAt(0) ? (kk = kk.slice(1), Rk.s = -1) : Rk.s = 1, !uQ.test(kk)) throw Error(fQ + kk);
        Qw(Rk, kk)
      }
      if (Qk.prototype = gQ, Qk.ROUND_UP = 0, Qk.ROUND_DOWN = 1, Qk.ROUND_CEIL = 2, Qk.ROUND_FLOOR = 3, Qk.ROUND_HALF_UP = 4, Qk.ROUND_HALF_DOWN = 5, Qk.ROUND_HALF_EVEN = 6, Qk.ROUND_HALF_CEIL = 7, Qk.ROUND_HALF_FLOOR = 8, Qk.clone = kk, Qk.config = Qk.set = Aw, void 0 === Rk && (Rk = {}), Rk)
        for (Yk = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], jk = 0; jk < Yk.length;) Rk.hasOwnProperty(rk = Yk[jk++]) || (Rk[rk] = this[rk]);
      return Qk.config(Rk), Qk
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    xQ = new Cw(1);
    var Ew, Gw = Cw;
    ! function(kk) {
      kk.AED = "aed", kk.AFN = "afn", kk.ALL = "all", kk.AMD = "amd", kk.ANG = "ang", kk.AOA = "aoa", kk.ARS = "ars", kk.AUD = "aud", kk.AWG = "awg", kk.AZN = "azn", kk.BAM = "bam", kk.BBD = "bbd", kk.BDT = "bdt", kk.BGN = "bgn", kk.BHD = "bhd", kk.BIF = "bif", kk.BMD = "bmd", kk.BND = "bnd", kk.BOB = "bob", kk.BOV = "bov", kk.BRL = "brl", kk.BSD = "bsd", kk.BTN = "btn", kk.BWP = "bwp", kk.BYN = "byn", kk.BYR = "byr", kk.BZD = "bzd", kk.CAD = "cad", kk.CDF = "cdf", kk.CHE = "che", kk.CHF = "chf", kk.CHW = "chw", kk.CLF = "clf", kk.CLP = "clp", kk.CNY = "cny", kk.COP = "cop", kk.COU = "cou", kk.CRC = "crc", kk.CUC = "cuc", kk.CUP = "cup", kk.CVE = "cve", kk.CZK = "czk", kk.DJF = "djf", kk.DKK = "dkk", kk.DOP = "dop", kk.DZD = "dzd", kk.EGP = "egp", kk.ERN = "ern", kk.ETB = "etb", kk.EUR = "eur", kk.FJD = "fjd", kk.FKP = "fkp", kk.GBP = "gbp", kk.GEL = "gel", kk.GHS = "ghs", kk.GIP = "gip", kk.GMD = "gmd", kk.GNF = "gnf", kk.GTQ = "gtq", kk.GYD = "gyd", kk.HKD = "hkd", kk.HNL = "hnl", kk.HRK = "hrk", kk.HTG = "htg", kk.HUF = "huf", kk.IDR = "idr", kk.ILS = "ils", kk.INR = "inr", kk.IQD = "iqd", kk.IRR = "irr", kk.ISK = "isk", kk.JMD = "jmd", kk.JOD = "jod", kk.JPY = "jpy", kk.KES = "kes", kk.KGS = "kgs", kk.KHR = "khr", kk.KMF = "kmf", kk.KPW = "kpw", kk.KRW = "krw", kk.KWD = "kwd", kk.KYD = "kyd", kk.KZT = "kzt", kk.LAK = "lak", kk.LBP = "lbp", kk.LKR = "lkr", kk.LRD = "lrd", kk.LSL = "lsl", kk.LTL = "ltl", kk.LVL = "lvl", kk.LYD = "lyd", kk.MAD = "mad", kk.MDL = "mdl", kk.MGA = "mga", kk.MKD = "mkd", kk.MMK = "mmk", kk.MNT = "mnt", kk.MOP = "mop", kk.MRO = "mro", kk.MUR = "mur", kk.MVR = "mvr", kk.MWK = "mwk", kk.MXN = "mxn", kk.MXV = "mxv", kk.MYR = "myr", kk.MZN = "mzn", kk.NAD = "nad", kk.NGN = "ngn", kk.NIO = "nio", kk.NOK = "nok", kk.NPR = "npr", kk.NZD = "nzd", kk.OMR = "omr", kk.PAB = "pab", kk.PEN = "pen", kk.PGK = "pgk", kk.PHP = "php", kk.PKR = "pkr", kk.PLN = "pln", kk.PYG = "pyg", kk.QAR = "qar", kk.RON = "ron", kk.RSD = "rsd", kk.RUB = "rub", kk.RWF = "rwf", kk.SAR = "sar", kk.SBD = "sbd", kk.SCR = "scr", kk.SDG = "sdg", kk.SEK = "sek", kk.SGD = "sgd", kk.SHP = "shp", kk.SLL = "sll", kk.SOS = "sos", kk.SRD = "srd", kk.SSP = "ssp", kk.STD = "std", kk.SVC = "svc", kk.SYP = "syp", kk.SZL = "szl", kk.THB = "thb", kk.TJS = "tjs", kk.TMT = "tmt", kk.TND = "tnd", kk.TOP = "top", kk.TRY = "try", kk.TTD = "ttd", kk.TWD = "twd", kk.TZS = "tzs", kk.UAH = "uah", kk.UGX = "ugx", kk.USD = "usd", kk.USN = "usn", kk.USS = "uss", kk.UYI = "uyi", kk.UYU = "uyu", kk.UZS = "uzs", kk.VEF = "vef", kk.VND = "vnd", kk.VUV = "vuv", kk.WST = "wst", kk.XAF = "xaf", kk.XAG = "xag", kk.XAU = "xau", kk.XBA = "xba", kk.XBB = "xbb", kk.XBC = "xbc", kk.XBD = "xbd", kk.XCD = "xcd", kk.XDR = "xdr", kk.XFU = "xfu", kk.XOF = "xof", kk.XPD = "xpd", kk.XPF = "xpf", kk.XPT = "xpt", kk.XSU = "xsu", kk.XTS = "xts", kk.XUA = "xua", kk.YER = "yer", kk.ZAR = "zar", kk.ZMW = "zmw", kk.ZWL = "zwl"
    }(Ew || (Ew = {}));
    const Lw = {
      [Ew.AED]: 2,
      [Ew.AFN]: 2,
      [Ew.ALL]: 2,
      [Ew.AMD]: 2,
      [Ew.ANG]: 2,
      [Ew.AOA]: 2,
      [Ew.ARS]: 2,
      [Ew.AUD]: 2,
      [Ew.AWG]: 2,
      [Ew.AZN]: 2,
      [Ew.BAM]: 2,
      [Ew.BBD]: 2,
      [Ew.BDT]: 2,
      [Ew.BGN]: 2,
      [Ew.BHD]: 3,
      [Ew.BIF]: 0,
      [Ew.BMD]: 2,
      [Ew.BND]: 2,
      [Ew.BOB]: 2,
      [Ew.BOV]: 2,
      [Ew.BRL]: 2,
      [Ew.BSD]: 2,
      [Ew.BTN]: 2,
      [Ew.BWP]: 2,
      [Ew.BYR]: 0,
      [Ew.BYN]: 2,
      [Ew.BZD]: 2,
      [Ew.CAD]: 2,
      [Ew.CDF]: 2,
      [Ew.CHE]: 2,
      [Ew.CHF]: 2,
      [Ew.CHW]: 2,
      [Ew.CLF]: 0,
      [Ew.CLP]: 0,
      [Ew.CNY]: 2,
      [Ew.COP]: 2,
      [Ew.COU]: 2,
      [Ew.CRC]: 2,
      [Ew.CUC]: 2,
      [Ew.CUP]: 2,
      [Ew.CVE]: 2,
      [Ew.CZK]: 2,
      [Ew.DJF]: 0,
      [Ew.DKK]: 2,
      [Ew.DOP]: 2,
      [Ew.DZD]: 2,
      [Ew.EGP]: 2,
      [Ew.ERN]: 2,
      [Ew.ETB]: 2,
      [Ew.EUR]: 2,
      [Ew.FJD]: 2,
      [Ew.FKP]: 2,
      [Ew.GBP]: 2,
      [Ew.GEL]: 2,
      [Ew.GHS]: 2,
      [Ew.GIP]: 2,
      [Ew.GMD]: 2,
      [Ew.GNF]: 0,
      [Ew.GTQ]: 2,
      [Ew.GYD]: 2,
      [Ew.HKD]: 2,
      [Ew.HNL]: 2,
      [Ew.HRK]: 2,
      [Ew.HTG]: 2,
      [Ew.HUF]: 2,
      [Ew.IDR]: 2,
      [Ew.ILS]: 2,
      [Ew.INR]: 2,
      [Ew.IQD]: 3,
      [Ew.IRR]: 2,
      [Ew.ISK]: 0,
      [Ew.JMD]: 2,
      [Ew.JOD]: 3,
      [Ew.JPY]: 0,
      [Ew.KES]: 2,
      [Ew.KGS]: 2,
      [Ew.KHR]: 2,
      [Ew.KMF]: 0,
      [Ew.KPW]: 2,
      [Ew.KRW]: 0,
      [Ew.KWD]: 3,
      [Ew.KYD]: 2,
      [Ew.KZT]: 2,
      [Ew.LAK]: 2,
      [Ew.LBP]: 2,
      [Ew.LKR]: 2,
      [Ew.LRD]: 2,
      [Ew.LSL]: 2,
      [Ew.LTL]: 2,
      [Ew.LVL]: 2,
      [Ew.LYD]: 3,
      [Ew.MAD]: 2,
      [Ew.MDL]: 2,
      [Ew.MGA]: 2,
      [Ew.MKD]: 2,
      [Ew.MMK]: 2,
      [Ew.MNT]: 2,
      [Ew.MOP]: 2,
      [Ew.MRO]: 2,
      [Ew.MUR]: 2,
      [Ew.MVR]: 2,
      [Ew.MWK]: 2,
      [Ew.MXN]: 2,
      [Ew.MXV]: 2,
      [Ew.MYR]: 2,
      [Ew.MZN]: 2,
      [Ew.NAD]: 2,
      [Ew.NGN]: 2,
      [Ew.NIO]: 2,
      [Ew.NOK]: 2,
      [Ew.NPR]: 2,
      [Ew.NZD]: 2,
      [Ew.OMR]: 3,
      [Ew.PAB]: 2,
      [Ew.PEN]: 2,
      [Ew.PGK]: 2,
      [Ew.PHP]: 2,
      [Ew.PKR]: 2,
      [Ew.PLN]: 2,
      [Ew.PYG]: 0,
      [Ew.QAR]: 2,
      [Ew.RON]: 2,
      [Ew.RSD]: 2,
      [Ew.RUB]: 2,
      [Ew.RWF]: 0,
      [Ew.SAR]: 2,
      [Ew.SBD]: 2,
      [Ew.SCR]: 2,
      [Ew.SDG]: 2,
      [Ew.SEK]: 2,
      [Ew.SGD]: 2,
      [Ew.SHP]: 2,
      [Ew.SLL]: 2,
      [Ew.SOS]: 2,
      [Ew.SRD]: 2,
      [Ew.SSP]: 2,
      [Ew.STD]: 2,
      [Ew.SVC]: 2,
      [Ew.SYP]: 2,
      [Ew.SZL]: 2,
      [Ew.THB]: 2,
      [Ew.TJS]: 2,
      [Ew.TMT]: 2,
      [Ew.TND]: 3,
      [Ew.TOP]: 2,
      [Ew.TRY]: 2,
      [Ew.TTD]: 2,
      [Ew.TWD]: 2,
      [Ew.TZS]: 2,
      [Ew.UAH]: 2,
      [Ew.UGX]: 0,
      [Ew.USD]: 2,
      [Ew.USN]: 2,
      [Ew.USS]: 2,
      [Ew.UYI]: 0,
      [Ew.UYU]: 2,
      [Ew.UZS]: 2,
      [Ew.VEF]: 2,
      [Ew.VND]: 0,
      [Ew.VUV]: 0,
      [Ew.WST]: 2,
      [Ew.XAF]: 0,
      [Ew.XAG]: 0,
      [Ew.XAU]: 0,
      [Ew.XBA]: 0,
      [Ew.XBB]: 0,
      [Ew.XBC]: 0,
      [Ew.XBD]: 0,
      [Ew.XCD]: 2,
      [Ew.XDR]: 0,
      [Ew.XFU]: 0,
      [Ew.XOF]: 0,
      [Ew.XPD]: 0,
      [Ew.XPF]: 0,
      [Ew.XPT]: 0,
      [Ew.XSU]: 0,
      [Ew.XTS]: 0,
      [Ew.XUA]: 0,
      [Ew.YER]: 2,
      [Ew.ZAR]: 2,
      [Ew.ZMW]: 2,
      [Ew.ZWL]: 2
    };
    var Dw, bw = {
        formatPrice: function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: jk,
            currency: rk
          } = kk;
          return Intl.NumberFormat(Rk, {
            style: "currency",
            currency: rk
          }).format(function(kk, Rk) {
            const jk = Lw[Rk];
            if (null == jk) return console.warn(`Unexpected currency ${Rk}`), kk;
            return new Gw(kk).dividedBy(10 ** jk).toNumber()
          }(jk, rk))
        }
      },
      Bw = {
        exports: {}
      };
    Dw || (Dw = 1, function(kk, Rk) {
      var jk = "__lodash_hash_undefined__",
        rk = 9007199254740991,
        Qk = "[object Arguments]",
        wk = "[object Array]",
        Tk = "[object Boolean]",
        ck = "[object Date]",
        yk = "[object Error]",
        Uk = "[object Function]",
        Ak = "[object Map]",
        Ck = "[object Number]",
        Ek = "[object Object]",
        Gk = "[object Promise]",
        Lk = "[object RegExp]",
        Dk = "[object Set]",
        bk = "[object String]",
        Bk = "[object Symbol]",
        Ik = "[object WeakMap]",
        dk = "[object ArrayBuffer]",
        lk = "[object DataView]",
        Sk = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        qk = /^\w*$/,
        nk = /^\./,
        Kk = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ak = /\\(\\)?/g,
        pk = /^\[object .+?Constructor\]$/,
        zk = /^(?:0|[1-9]\d*)$/,
        Fk = {};
      Fk["[object Float32Array]"] = Fk["[object Float64Array]"] = Fk["[object Int8Array]"] = Fk["[object Int16Array]"] = Fk["[object Int32Array]"] = Fk["[object Uint8Array]"] = Fk["[object Uint8ClampedArray]"] = Fk["[object Uint16Array]"] = Fk["[object Uint32Array]"] = !0, Fk[Qk] = Fk[wk] = Fk[dk] = Fk[Tk] = Fk[lk] = Fk[ck] = Fk[yk] = Fk[Uk] = Fk[Ak] = Fk[Ck] = Fk[Ek] = Fk[Lk] = Fk[Dk] = Fk[bk] = Fk[Ik] = !1;
      var Hk = "object" == typeof Yk && Yk && Yk.Object === Object && Yk,
        Zk = "object" == typeof self && self && self.Object === Object && self,
        tk = Hk || Zk || Function("return this")(),
        Xk = Rk && !Rk.nodeType && Rk,
        xk = Xk && kk && !kk.nodeType && kk,
        Jk = xk && xk.exports === Xk && Hk.process,
        Nk = function() {
          try {
            return Jk && Jk.binding("util")
          } catch (kk) {}
        }(),
        vk = Nk && Nk.isTypedArray;

      function fk(kk, Rk) {
        for (var jk = -1, rk = kk ? kk.length : 0; ++jk < rk && !1 !== Rk(kk[jk], jk, kk););
        return kk
      }

      function ik(kk, Rk) {
        for (var jk = -1, rk = kk ? kk.length : 0; ++jk < rk;)
          if (Rk(kk[jk], jk, kk)) return !0;
        return !1
      }

      function Vk(kk) {
        var Rk = !1;
        if (null != kk && "function" != typeof kk.toString) try {
          Rk = !!(kk + "")
        } catch (jk) {}
        return Rk
      }

      function sk(kk) {
        var Rk = -1,
          jk = Array(kk.size);
        return kk.forEach((function(kk, rk) {
          jk[++Rk] = [rk, kk]
        })), jk
      }

      function uk(kk, Rk) {
        return function(jk) {
          return kk(Rk(jk))
        }
      }

      function Pk(kk) {
        var Rk = -1,
          jk = Array(kk.size);
        return kk.forEach((function(kk) {
          jk[++Rk] = kk
        })), jk
      }
      var mk = Array.prototype,
        hk = Function.prototype,
        gk = Object.prototype,
        ek = tk["__core-js_shared__"],
        Wk = function() {
          var kk = /[^.]+$/.exec(ek && ek.keys && ek.keys.IE_PROTO || "");
          return kk ? "Symbol(src)_1." + kk : ""
        }(),
        Ok = hk.toString,
        Mk = gk.hasOwnProperty,
        kR = gk.toString,
        RR = RegExp("^" + Ok.call(Mk).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        jR = tk.Symbol,
        rR = tk.Uint8Array,
        YR = uk(Object.getPrototypeOf, Object),
        QR = Object.create,
        wR = gk.propertyIsEnumerable,
        TR = mk.splice,
        cR = uk(Object.keys, Object),
        yR = VR(tk, "DataView"),
        UR = VR(tk, "Map"),
        AR = VR(tk, "Promise"),
        CR = VR(tk, "Set"),
        ER = VR(tk, "WeakMap"),
        GR = VR(Object, "create"),
        LR = WR(yR),
        DR = WR(UR),
        bR = WR(AR),
        BR = WR(CR),
        IR = WR(ER),
        dR = jR ? jR.prototype : void 0,
        lR = dR ? dR.valueOf : void 0,
        SR = dR ? dR.toString : void 0;

      function qR(kk) {
        var Rk = -1,
          jk = kk ? kk.length : 0;
        for (this.clear(); ++Rk < jk;) {
          var rk = kk[Rk];
          this.set(rk[0], rk[1])
        }
      }

      function nR(kk) {
        var Rk = -1,
          jk = kk ? kk.length : 0;
        for (this.clear(); ++Rk < jk;) {
          var rk = kk[Rk];
          this.set(rk[0], rk[1])
        }
      }

      function KR(kk) {
        var Rk = -1,
          jk = kk ? kk.length : 0;
        for (this.clear(); ++Rk < jk;) {
          var rk = kk[Rk];
          this.set(rk[0], rk[1])
        }
      }

      function aR(kk) {
        var Rk = -1,
          jk = kk ? kk.length : 0;
        for (this.__data__ = new KR; ++Rk < jk;) this.add(kk[Rk])
      }

      function pR(kk) {
        this.__data__ = new nR(kk)
      }

      function zR(kk, Rk) {
        var jk = Rj(kk) || kj(kk) ? function(kk, Rk) {
            for (var jk = -1, rk = Array(kk); ++jk < kk;) rk[jk] = Rk(jk);
            return rk
          }(kk.length, String) : [],
          rk = jk.length,
          Yk = !!rk;
        for (var Qk in kk) !Mk.call(kk, Qk) || Yk && ("length" == Qk || uR(Qk, rk)) || jk.push(Qk);
        return jk
      }

      function FR(kk, Rk) {
        for (var jk = kk.length; jk--;)
          if (MR(kk[jk][0], Rk)) return jk;
        return -1
      }
      qR.prototype.clear = function() {
        this.__data__ = GR ? GR(null) : {}
      }, qR.prototype.delete = function(kk) {
        return this.has(kk) && delete this.__data__[kk]
      }, qR.prototype.get = function(kk) {
        var Rk = this.__data__;
        if (GR) {
          var rk = Rk[kk];
          return rk === jk ? void 0 : rk
        }
        return Mk.call(Rk, kk) ? Rk[kk] : void 0
      }, qR.prototype.has = function(kk) {
        var Rk = this.__data__;
        return GR ? void 0 !== Rk[kk] : Mk.call(Rk, kk)
      }, qR.prototype.set = function(kk, Rk) {
        return this.__data__[kk] = GR && void 0 === Rk ? jk : Rk, this
      }, nR.prototype.clear = function() {
        this.__data__ = []
      }, nR.prototype.delete = function(kk) {
        var Rk = this.__data__,
          jk = FR(Rk, kk);
        return !(jk < 0) && (jk == Rk.length - 1 ? Rk.pop() : TR.call(Rk, jk, 1), !0)
      }, nR.prototype.get = function(kk) {
        var Rk = this.__data__,
          jk = FR(Rk, kk);
        return jk < 0 ? void 0 : Rk[jk][1]
      }, nR.prototype.has = function(kk) {
        return FR(this.__data__, kk) > -1
      }, nR.prototype.set = function(kk, Rk) {
        var jk = this.__data__,
          rk = FR(jk, kk);
        return rk < 0 ? jk.push([kk, Rk]) : jk[rk][1] = Rk, this
      }, KR.prototype.clear = function() {
        this.__data__ = {
          hash: new qR,
          map: new(UR || nR),
          string: new qR
        }
      }, KR.prototype.delete = function(kk) {
        return iR(this, kk).delete(kk)
      }, KR.prototype.get = function(kk) {
        return iR(this, kk).get(kk)
      }, KR.prototype.has = function(kk) {
        return iR(this, kk).has(kk)
      }, KR.prototype.set = function(kk, Rk) {
        return iR(this, kk).set(kk, Rk), this
      }, aR.prototype.add = aR.prototype.push = function(kk) {
        return this.__data__.set(kk, jk), this
      }, aR.prototype.has = function(kk) {
        return this.__data__.has(kk)
      }, pR.prototype.clear = function() {
        this.__data__ = new nR
      }, pR.prototype.delete = function(kk) {
        return this.__data__.delete(kk)
      }, pR.prototype.get = function(kk) {
        return this.__data__.get(kk)
      }, pR.prototype.has = function(kk) {
        return this.__data__.has(kk)
      }, pR.prototype.set = function(kk, Rk) {
        var jk = this.__data__;
        if (jk instanceof nR) {
          var rk = jk.__data__;
          if (!UR || rk.length < 199) return rk.push([kk, Rk]), this;
          jk = this.__data__ = new KR(rk)
        }
        return jk.set(kk, Rk), this
      };
      var HR = function(kk, Rk, jk) {
        for (var rk = -1, Yk = Object(kk), Qk = jk(kk), wk = Qk.length; wk--;) {
          var Tk = Qk[++rk];
          if (!1 === Rk(Yk[Tk], Tk, Yk)) break
        }
        return kk
      };

      function ZR(kk, Rk) {
        return kk && HR(kk, Rk, Uj)
      }

      function oR(kk, Rk) {
        for (var jk = 0, rk = (Rk = PR(Rk, kk) ? [Rk] : vR(Rk)).length; null != kk && jk < rk;) kk = kk[eR(Rk[jk++])];
        return jk && jk == rk ? kk : void 0
      }

      function tR(kk, Rk) {
        return null != kk && Rk in Object(kk)
      }

      function XR(kk, Rk, jk, rk, Yk) {
        return kk === Rk || (null == kk || null == Rk || !Qj(kk) && !wj(Rk) ? kk !== kk && Rk !== Rk : function(kk, Rk, jk, rk, Yk, Uk) {
          var Gk = Rj(kk),
            Ik = Rj(Rk),
            Sk = wk,
            qk = wk;
          Gk || (Sk = (Sk = sR(kk)) == Qk ? Ek : Sk), Ik || (qk = (qk = sR(Rk)) == Qk ? Ek : qk);
          var nk = Sk == Ek && !Vk(kk),
            Kk = qk == Ek && !Vk(Rk),
            ak = Sk == qk;
          if (ak && !nk) return Uk || (Uk = new pR), Gk || yj(kk) ? fR(kk, Rk, jk, rk, Yk, Uk) : function(kk, Rk, jk, rk, Yk, Qk, wk) {
            switch (jk) {
              case lk:
                if (kk.byteLength != Rk.byteLength || kk.byteOffset != Rk.byteOffset) return !1;
                kk = kk.buffer, Rk = Rk.buffer;
              case dk:
                return !(kk.byteLength != Rk.byteLength || !rk(new rR(kk), new rR(Rk)));
              case Tk:
              case ck:
              case Ck:
                return MR(+kk, +Rk);
              case yk:
                return kk.name == Rk.name && kk.message == Rk.message;
              case Lk:
              case bk:
                return kk == Rk + "";
              case Ak:
                var Uk = sk;
              case Dk:
                var Ek = 2 & Qk;
                if (Uk || (Uk = Pk), kk.size != Rk.size && !Ek) return !1;
                var Gk = wk.get(kk);
                if (Gk) return Gk == Rk;
                Qk |= 1, wk.set(kk, Rk);
                var Ik = fR(Uk(kk), Uk(Rk), rk, Yk, Qk, wk);
                return wk.delete(kk), Ik;
              case Bk:
                if (lR) return lR.call(kk) == lR.call(Rk)
            }
            return !1
          }(kk, Rk, Sk, jk, rk, Yk, Uk);
          if (!(2 & Yk)) {
            var pk = nk && Mk.call(kk, "__wrapped__"),
              zk = Kk && Mk.call(Rk, "__wrapped__");
            if (pk || zk) {
              var Fk = pk ? kk.value() : kk,
                Hk = zk ? Rk.value() : Rk;
              return Uk || (Uk = new pR), jk(Fk, Hk, rk, Yk, Uk)
            }
          }
          return !!ak && (Uk || (Uk = new pR), function(kk, Rk, jk, rk, Yk, Qk) {
            var wk = 2 & Yk,
              Tk = Uj(kk),
              ck = Tk.length,
              yk = Uj(Rk),
              Uk = yk.length;
            if (ck != Uk && !wk) return !1;
            for (var Ak = ck; Ak--;) {
              var Ck = Tk[Ak];
              if (!(wk ? Ck in Rk : Mk.call(Rk, Ck))) return !1
            }
            var Ek = Qk.get(kk);
            if (Ek && Qk.get(Rk)) return Ek == Rk;
            var Gk = !0;
            Qk.set(kk, Rk), Qk.set(Rk, kk);
            for (var Lk = wk; ++Ak < ck;) {
              var Dk = kk[Ck = Tk[Ak]],
                bk = Rk[Ck];
              if (rk) var Bk = wk ? rk(bk, Dk, Ck, Rk, kk, Qk) : rk(Dk, bk, Ck, kk, Rk, Qk);
              if (!(void 0 === Bk ? Dk === bk || jk(Dk, bk, rk, Yk, Qk) : Bk)) {
                Gk = !1;
                break
              }
              Lk || (Lk = "constructor" == Ck)
            }
            if (Gk && !Lk) {
              var Ik = kk.constructor,
                dk = Rk.constructor;
              Ik == dk || !("constructor" in kk) || !("constructor" in Rk) || "function" == typeof Ik && Ik instanceof Ik && "function" == typeof dk && dk instanceof dk || (Gk = !1)
            }
            return Qk.delete(kk), Qk.delete(Rk), Gk
          }(kk, Rk, jk, rk, Yk, Uk))
        }(kk, Rk, XR, jk, rk, Yk))
      }

      function xR(kk) {
        return !(!Qj(kk) || (Rk = kk, Wk && Wk in Rk)) && (rj(kk) || Vk(kk) ? RR : pk).test(WR(kk));
        var Rk
      }

      function JR(kk) {
        return "function" == typeof kk ? kk : null == kk ? Aj : "object" == typeof kk ? Rj(kk) ? (Rk = kk[0], jk = kk[1], PR(Rk) && mR(jk) ? hR(eR(Rk), jk) : function(kk) {
          var rk = function(kk, Rk, jk) {
            var rk = null == kk ? void 0 : oR(kk, Rk);
            return void 0 === rk ? jk : rk
          }(kk, Rk);
          return void 0 === rk && rk === jk ? function(kk, Rk) {
            return null != kk && function(kk, Rk, jk) {
              Rk = PR(Rk, kk) ? [Rk] : vR(Rk);
              for (var rk, Yk = -1, Qk = Rk.length; ++Yk < Qk;) {
                var wk = eR(Rk[Yk]);
                if (!(rk = null != kk && jk(kk, wk))) break;
                kk = kk[wk]
              }
              return rk || !!(Qk = kk ? kk.length : 0) && Yj(Qk) && uR(wk, Qk) && (Rj(kk) || kj(kk))
            }(kk, Rk, tR)
          }(kk, Rk) : XR(jk, rk, void 0, 3)
        }) : function(kk) {
          var Rk = function(kk) {
            for (var Rk = Uj(kk), jk = Rk.length; jk--;) {
              var rk = Rk[jk],
                Yk = kk[rk];
              Rk[jk] = [rk, Yk, mR(Yk)]
            }
            return Rk
          }(kk);
          return 1 == Rk.length && Rk[0][2] ? hR(Rk[0][0], Rk[0][1]) : function(jk) {
            return jk === kk || function(kk, Rk, jk, rk) {
              var Yk = jk.length,
                Qk = Yk;
              if (null == kk) return !Qk;
              for (kk = Object(kk); Yk--;) {
                var wk = jk[Yk];
                if (wk[2] ? wk[1] !== kk[wk[0]] : !(wk[0] in kk)) return !1
              }
              for (; ++Yk < Qk;) {
                var Tk = (wk = jk[Yk])[0],
                  ck = kk[Tk],
                  yk = wk[1];
                if (wk[2]) {
                  if (void 0 === ck && !(Tk in kk)) return !1
                } else if (!XR(yk, ck, rk, 3, new pR)) return !1
              }
              return !0
            }(jk, 0, Rk)
          }
        }(kk) : function(kk) {
          return PR(kk) ? (Rk = eR(kk), function(kk) {
            return null == kk ? void 0 : kk[Rk]
          }) : function(kk) {
            return function(Rk) {
              return oR(Rk, kk)
            }
          }(kk);
          var Rk
        }(kk);
        var Rk, jk
      }

      function NR(kk) {
        if (! function(kk) {
            var Rk = kk && kk.constructor,
              jk = "function" == typeof Rk && Rk.prototype || gk;
            return kk === jk
          }(kk)) return cR(kk);
        var Rk = [];
        for (var jk in Object(kk)) Mk.call(kk, jk) && "constructor" != jk && Rk.push(jk);
        return Rk
      }

      function vR(kk) {
        return Rj(kk) ? kk : gR(kk)
      }

      function fR(kk, Rk, jk, rk, Yk, Qk) {
        var wk = 2 & Yk,
          Tk = kk.length,
          ck = Rk.length;
        if (Tk != ck && !(wk && ck > Tk)) return !1;
        var yk = Qk.get(kk);
        if (yk && Qk.get(Rk)) return yk == Rk;
        var Uk = -1,
          Ak = !0,
          Ck = 1 & Yk ? new aR : void 0;
        for (Qk.set(kk, Rk), Qk.set(Rk, kk); ++Uk < Tk;) {
          var Ek = kk[Uk],
            Gk = Rk[Uk];
          if (rk) var Lk = wk ? rk(Gk, Ek, Uk, Rk, kk, Qk) : rk(Ek, Gk, Uk, kk, Rk, Qk);
          if (void 0 !== Lk) {
            if (Lk) continue;
            Ak = !1;
            break
          }
          if (Ck) {
            if (!ik(Rk, (function(kk, Rk) {
                if (!Ck.has(Rk) && (Ek === kk || jk(Ek, kk, rk, Yk, Qk))) return Ck.add(Rk)
              }))) {
              Ak = !1;
              break
            }
          } else if (Ek !== Gk && !jk(Ek, Gk, rk, Yk, Qk)) {
            Ak = !1;
            break
          }
        }
        return Qk.delete(kk), Qk.delete(Rk), Ak
      }

      function iR(kk, Rk) {
        var jk = kk.__data__;
        return function(kk) {
          var Rk = typeof kk;
          return "string" == Rk || "number" == Rk || "symbol" == Rk || "boolean" == Rk ? "__proto__" !== kk : null === kk
        }(Rk) ? jk["string" == typeof Rk ? "string" : "hash"] : jk.map
      }

      function VR(kk, Rk) {
        var jk = function(kk, Rk) {
          return null == kk ? void 0 : kk[Rk]
        }(kk, Rk);
        return xR(jk) ? jk : void 0
      }
      var sR = function(kk) {
        return kR.call(kk)
      };

      function uR(kk, Rk) {
        return !!(Rk = null == Rk ? rk : Rk) && ("number" == typeof kk || zk.test(kk)) && kk > -1 && kk % 1 == 0 && kk < Rk
      }

      function PR(kk, Rk) {
        if (Rj(kk)) return !1;
        var jk = typeof kk;
        return !("number" != jk && "symbol" != jk && "boolean" != jk && null != kk && !Tj(kk)) || qk.test(kk) || !Sk.test(kk) || null != Rk && kk in Object(Rk)
      }

      function mR(kk) {
        return kk === kk && !Qj(kk)
      }

      function hR(kk, Rk) {
        return function(jk) {
          return null != jk && jk[kk] === Rk && (void 0 !== Rk || kk in Object(jk))
        }
      }(yR && sR(new yR(new ArrayBuffer(1))) != lk || UR && sR(new UR) != Ak || AR && sR(AR.resolve()) != Gk || CR && sR(new CR) != Dk || ER && sR(new ER) != Ik) && (sR = function(kk) {
        var Rk = kR.call(kk),
          jk = Rk == Ek ? kk.constructor : void 0,
          rk = jk ? WR(jk) : void 0;
        if (rk) switch (rk) {
          case LR:
            return lk;
          case DR:
            return Ak;
          case bR:
            return Gk;
          case BR:
            return Dk;
          case IR:
            return Ik
        }
        return Rk
      });
      var gR = OR((function(kk) {
        var Rk;
        kk = null == (Rk = kk) ? "" : function(kk) {
          if ("string" == typeof kk) return kk;
          if (Tj(kk)) return SR ? SR.call(kk) : "";
          var Rk = kk + "";
          return "0" == Rk && 1 / kk == -1 / 0 ? "-0" : Rk
        }(Rk);
        var jk = [];
        return nk.test(kk) && jk.push(""), kk.replace(Kk, (function(kk, Rk, rk, Yk) {
          jk.push(rk ? Yk.replace(ak, "$1") : Rk || kk)
        })), jk
      }));

      function eR(kk) {
        if ("string" == typeof kk || Tj(kk)) return kk;
        var Rk = kk + "";
        return "0" == Rk && 1 / kk == -1 / 0 ? "-0" : Rk
      }

      function WR(kk) {
        if (null != kk) {
          try {
            return Ok.call(kk)
          } catch (Rk) {}
          try {
            return kk + ""
          } catch (Rk) {}
        }
        return ""
      }

      function OR(kk, Rk) {
        if ("function" != typeof kk || Rk && "function" != typeof Rk) throw new TypeError("Expected a function");
        var jk = function() {
          var rk = arguments,
            Yk = Rk ? Rk.apply(this, rk) : rk[0],
            Qk = jk.cache;
          if (Qk.has(Yk)) return Qk.get(Yk);
          var wk = kk.apply(this, rk);
          return jk.cache = Qk.set(Yk, wk), wk
        };
        return jk.cache = new(OR.Cache || KR), jk
      }

      function MR(kk, Rk) {
        return kk === Rk || kk !== kk && Rk !== Rk
      }

      function kj(kk) {
        return function(kk) {
          return wj(kk) && jj(kk)
        }(kk) && Mk.call(kk, "callee") && (!wR.call(kk, "callee") || kR.call(kk) == Qk)
      }
      OR.Cache = KR;
      var Rj = Array.isArray;

      function jj(kk) {
        return null != kk && Yj(kk.length) && !rj(kk)
      }

      function rj(kk) {
        var Rk = Qj(kk) ? kR.call(kk) : "";
        return Rk == Uk || "[object GeneratorFunction]" == Rk
      }

      function Yj(kk) {
        return "number" == typeof kk && kk > -1 && kk % 1 == 0 && kk <= rk
      }

      function Qj(kk) {
        var Rk = typeof kk;
        return !!kk && ("object" == Rk || "function" == Rk)
      }

      function wj(kk) {
        return !!kk && "object" == typeof kk
      }

      function Tj(kk) {
        return "symbol" == typeof kk || wj(kk) && kR.call(kk) == Bk
      }
      var cj, yj = vk ? (cj = vk, function(kk) {
        return cj(kk)
      }) : function(kk) {
        return wj(kk) && Yj(kk.length) && !!Fk[kR.call(kk)]
      };

      function Uj(kk) {
        return jj(kk) ? zR(kk) : NR(kk)
      }

      function Aj(kk) {
        return kk
      }
      kk.exports = function(kk, Rk, jk) {
        var rk, Yk = Rj(kk) || yj(kk);
        if (Rk = JR(Rk), null == jk)
          if (Yk || Qj(kk)) {
            var Qk = kk.constructor;
            jk = Yk ? Rj(kk) ? new Qk : [] : rj(Qk) && Qj(rk = YR(kk)) ? QR(rk) : {}
          } else jk = {};
        return (Yk ? fk : ZR)(kk, (function(kk, rk, Yk) {
          return Rk(jk, kk, rk, Yk)
        })), jk
      }
    }(Bw, Bw.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      n: Iw
    } = rk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);