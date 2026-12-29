export const id = 218;
export const ids = [218];
export const modules = {
  11311: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => zo,
      g: () => FC,
      k: () => xT,
      m: () => gC
    });
    var Xk = {};
    Ck.r(Xk), Ck.d(Xk, {
      b: () => hX,
      e: () => sX,
      d: () => EX,
      f: () => fX,
      h: () => nX,
      j: () => VS,
      o: () => bX,
      n: () => rX,
      s: () => uS,
      v: () => SS,
      w: () => dS,
      y: () => ZX,
      B: () => aX,
      D: () => TS,
      G: () => GS,
      I: () => YS,
      N: () => qX,
      J: () => LX,
      O: () => iS,
      S: () => wS
    });
    var Sk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Tk(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }
    var wk, ik = {
      exports: {}
    };
    var Gk, Vk, Yk = (wk || (wk = 1, function(kk) {
        var ek = Object.prototype.hasOwnProperty,
          Ck = "~";

        function Xk() {}

        function Sk(kk, ek, Ck) {
          this.fn = kk, this.context = ek, this.once = Ck || !1
        }

        function Tk(kk, ek, Xk, Tk, wk) {
          if ("function" !== typeof Xk) throw new TypeError("The listener must be a function");
          var ik = new Sk(Xk, Tk || kk, wk),
            Gk = Ck ? Ck + ek : ek;
          return kk._events[Gk] ? kk._events[Gk].fn ? kk._events[Gk] = [kk._events[Gk], ik] : kk._events[Gk].push(ik) : (kk._events[Gk] = ik, kk._eventsCount++), kk
        }

        function wk(kk, ek) {
          0 === --kk._eventsCount ? kk._events = new Xk : delete kk._events[ek]
        }

        function ik() {
          this._events = new Xk, this._eventsCount = 0
        }
        Object.create && (Xk.prototype = Object.create(null), (new Xk).__proto__ || (Ck = !1)), ik.prototype.eventNames = function() {
          var kk, Xk, Sk = [];
          if (0 === this._eventsCount) return Sk;
          for (Xk in kk = this._events) ek.call(kk, Xk) && Sk.push(Ck ? Xk.slice(1) : Xk);
          return Object.getOwnPropertySymbols ? Sk.concat(Object.getOwnPropertySymbols(kk)) : Sk
        }, ik.prototype.listeners = function(kk) {
          var ek = Ck ? Ck + kk : kk,
            Xk = this._events[ek];
          if (!Xk) return [];
          if (Xk.fn) return [Xk.fn];
          for (var Sk = 0, Tk = Xk.length, wk = new Array(Tk); Sk < Tk; Sk++) wk[Sk] = Xk[Sk].fn;
          return wk
        }, ik.prototype.listenerCount = function(kk) {
          var ek = Ck ? Ck + kk : kk,
            Xk = this._events[ek];
          return Xk ? Xk.fn ? 1 : Xk.length : 0
        }, ik.prototype.emit = function(kk, ek, Xk, Sk, Tk, wk) {
          var ik = Ck ? Ck + kk : kk;
          if (!this._events[ik]) return !1;
          var Gk, Vk, Yk = this._events[ik],
            dk = arguments.length;
          if (Yk.fn) {
            switch (Yk.once && this.removeListener(kk, Yk.fn, void 0, !0), dk) {
              case 1:
                return Yk.fn.call(Yk.context), !0;
              case 2:
                return Yk.fn.call(Yk.context, ek), !0;
              case 3:
                return Yk.fn.call(Yk.context, ek, Xk), !0;
              case 4:
                return Yk.fn.call(Yk.context, ek, Xk, Sk), !0;
              case 5:
                return Yk.fn.call(Yk.context, ek, Xk, Sk, Tk), !0;
              case 6:
                return Yk.fn.call(Yk.context, ek, Xk, Sk, Tk, wk), !0
            }
            for (Vk = 1, Gk = new Array(dk - 1); Vk < dk; Vk++) Gk[Vk - 1] = arguments[Vk];
            Yk.fn.apply(Yk.context, Gk)
          } else {
            var uk, Kk = Yk.length;
            for (Vk = 0; Vk < Kk; Vk++) switch (Yk[Vk].once && this.removeListener(kk, Yk[Vk].fn, void 0, !0), dk) {
              case 1:
                Yk[Vk].fn.call(Yk[Vk].context);
                break;
              case 2:
                Yk[Vk].fn.call(Yk[Vk].context, ek);
                break;
              case 3:
                Yk[Vk].fn.call(Yk[Vk].context, ek, Xk);
                break;
              case 4:
                Yk[Vk].fn.call(Yk[Vk].context, ek, Xk, Sk);
                break;
              default:
                if (!Gk)
                  for (uk = 1, Gk = new Array(dk - 1); uk < dk; uk++) Gk[uk - 1] = arguments[uk];
                Yk[Vk].fn.apply(Yk[Vk].context, Gk)
            }
          }
          return !0
        }, ik.prototype.on = function(kk, ek, Ck) {
          return Tk(this, kk, ek, Ck, !1)
        }, ik.prototype.once = function(kk, ek, Ck) {
          return Tk(this, kk, ek, Ck, !0)
        }, ik.prototype.removeListener = function(kk, ek, Xk, Sk) {
          var Tk = Ck ? Ck + kk : kk;
          if (!this._events[Tk]) return this;
          if (!ek) return wk(this, Tk), this;
          var ik = this._events[Tk];
          if (ik.fn) ik.fn !== ek || Sk && !ik.once || Xk && ik.context !== Xk || wk(this, Tk);
          else {
            for (var Gk = 0, Vk = [], Yk = ik.length; Gk < Yk; Gk++)(ik[Gk].fn !== ek || Sk && !ik[Gk].once || Xk && ik[Gk].context !== Xk) && Vk.push(ik[Gk]);
            Vk.length ? this._events[Tk] = 1 === Vk.length ? Vk[0] : Vk : wk(this, Tk)
          }
          return this
        }, ik.prototype.zd = function(kk) {
          var ek;
          return kk ? (ek = Ck ? Ck + kk : kk, this._events[ek] && wk(this, ek)) : (this._events = new Xk, this._eventsCount = 0), this
        }, ik.prototype.off = ik.prototype.removeListener, ik.prototype.addListener = ik.prototype.on, ik.prefixed = Ck, ik.EventEmitter = ik, kk.exports = ik
      }(ik)), ik.exports),
      dk = Tk(Yk);
    ! function(kk) {
      kk.assertEqual = kk => kk, kk.assertIs = function(kk) {}, kk.assertNever = function(kk) {
        throw new Error
      }, kk.arrayToEnum = kk => {
        const ek = {};
        for (const Ck of kk) ek[Ck] = Ck;
        return ek
      }, kk.getValidEnumValues = ek => {
        const Ck = kk.objectKeys(ek).filter((kk => "number" !== typeof ek[ek[kk]])),
          Xk = {};
        for (const kk of Ck) Xk[kk] = ek[kk];
        return kk.objectValues(Xk)
      }, kk.objectValues = ek => kk.objectKeys(ek).map((function(kk) {
        return ek[kk]
      })), kk.objectKeys = "function" === typeof Object.keys ? kk => Object.keys(kk) : kk => {
        const ek = [];
        for (const Ck in kk) Object.prototype.hasOwnProperty.call(kk, Ck) && ek.push(Ck);
        return ek
      }, kk.find = (kk, ek) => {
        for (const Ck of kk)
          if (ek(Ck)) return Ck
      }, kk.isInteger = "function" === typeof Number.isInteger ? kk => Number.isInteger(kk) : kk => "number" === typeof kk && isFinite(kk) && Math.floor(kk) === kk, kk.joinValues = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return kk.map((kk => "string" === typeof kk ? `'${kk}'` : kk)).join(ek)
      }, kk.jsonStringifyReplacer = (kk, ek) => "bigint" === typeof ek ? ek.toString() : ek
    }(Gk || (Gk = {})),
    function(kk) {
      kk.mergeShapes = (kk, ek) => ({
        ...kk,
        ...ek
      })
    }(Vk || (Vk = {}));
    const uk = Gk.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Kk = kk => {
        switch (typeof kk) {
          case "undefined":
            return uk.undefined;
          case "string":
            return uk.string;
          case "number":
            return isNaN(kk) ? uk.nan : uk.number;
          case "boolean":
            return uk.boolean;
          case "function":
            return uk.function;
          case "bigint":
            return uk.bigint;
          case "symbol":
            return uk.symbol;
          case "object":
            return Array.isArray(kk) ? uk.array : null === kk ? uk.null : kk.then && "function" === typeof kk.then && kk.catch && "function" === typeof kk.catch ? uk.promise : "undefined" !== typeof Map && kk instanceof Map ? uk.map : "undefined" !== typeof Set && kk instanceof Set ? uk.set : "undefined" !== typeof Date && kk instanceof Date ? uk.date : uk.object;
          default:
            return uk.unknown
        }
      },
      Qk = Gk.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Jk extends Error {
      constructor(kk) {
        var ek;
        super(), ek = this, this.issues = [], this.addIssue = kk => {
          this.issues = [...this.issues, kk]
        }, this.addIssues = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          ek.issues = [...ek.issues, ...kk]
        };
        const Ck = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Ck) : this.__proto__ = Ck, this.name = "ZodError", this.issues = kk
      }
      get errors() {
        return this.issues
      }
      format(kk) {
        const ek = kk || function(kk) {
            return kk.message
          },
          Ck = {
            _errors: []
          },
          Xk = kk => {
            for (const Sk of kk.issues)
              if ("invalid_union" === Sk.code) Sk.unionErrors.map(Xk);
              else if ("invalid_return_type" === Sk.code) Xk(Sk.returnTypeError);
            else if ("invalid_arguments" === Sk.code) Xk(Sk.argumentsError);
            else if (0 === Sk.path.length) Ck._errors.push(ek(Sk));
            else {
              let kk = Ck,
                Xk = 0;
              for (; Xk < Sk.path.length;) {
                const Ck = Sk.path[Xk];
                Xk === Sk.path.length - 1 ? (kk[Ck] = kk[Ck] || {
                  _errors: []
                }, kk[Ck]._errors.push(ek(Sk))) : kk[Ck] = kk[Ck] || {
                  _errors: []
                }, kk = kk[Ck], Xk++
              }
            }
          };
        return Xk(this), Ck
      }
      static assert(kk) {
        if (!(kk instanceof Jk)) throw new Error(`Not a ZodError: ${kk}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Gk.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kk => kk.message;
        const ek = {},
          Ck = [];
        for (const Xk of this.issues) Xk.path.length > 0 ? (ek[Xk.path[0]] = ek[Xk.path[0]] || [], ek[Xk.path[0]].push(kk(Xk))) : Ck.push(kk(Xk));
        return {
          formErrors: Ck,
          fieldErrors: ek
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Jk.create = kk => new Jk(kk);
    const Pk = (kk, ek) => {
      let Ck;
      switch (kk.code) {
        case Qk.invalid_type:
          Ck = kk.received === uk.undefined ? "Required" : `Expected ${kk.expected}, received ${kk.received}`;
          break;
        case Qk.invalid_literal:
          Ck = `Invalid literal value, expected ${JSON.stringify(kk.expected,Gk.jsonStringifyReplacer)}`;
          break;
        case Qk.unrecognized_keys:
          Ck = `Unrecognized key(s) in object: ${Gk.joinValues(kk.keys,", ")}`;
          break;
        case Qk.invalid_union:
          Ck = "Invalid input";
          break;
        case Qk.invalid_union_discriminator:
          Ck = `Invalid discriminator value. Expected ${Gk.joinValues(kk.options)}`;
          break;
        case Qk.invalid_enum_value:
          Ck = `Invalid enum value. Expected ${Gk.joinValues(kk.options)}, received '${kk.received}'`;
          break;
        case Qk.invalid_arguments:
          Ck = "Invalid function arguments";
          break;
        case Qk.invalid_return_type:
          Ck = "Invalid function return type";
          break;
        case Qk.invalid_date:
          Ck = "Invalid date";
          break;
        case Qk.invalid_string:
          "object" === typeof kk.validation ? "includes" in kk.validation ? (Ck = `Invalid input: must include "${kk.validation.includes}"`, "number" === typeof kk.validation.position && (Ck = `${Ck} at one or more positions greater than or equal to ${kk.validation.position}`)) : "startsWith" in kk.validation ? Ck = `Invalid input: must start with "${kk.validation.startsWith}"` : "endsWith" in kk.validation ? Ck = `Invalid input: must end with "${kk.validation.endsWith}"` : Gk.assertNever(kk.validation) : Ck = "regex" !== kk.validation ? `Invalid ${kk.validation}` : "Invalid";
          break;
        case Qk.too_small:
          Ck = "array" === kk.type ? `Array must contain ${kk.exact?"exactly":kk.inclusive?"at least":"more than"} ${kk.minimum} element(s)` : "string" === kk.type ? `String must contain ${kk.exact?"exactly":kk.inclusive?"at least":"over"} ${kk.minimum} character(s)` : "number" === kk.type ? `Number must be ${kk.exact?"exactly equal to ":kk.inclusive?"greater than or equal to ":"greater than "}${kk.minimum}` : "date" === kk.type ? `Date must be ${kk.exact?"exactly equal to ":kk.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(kk.minimum))}` : "Invalid input";
          break;
        case Qk.too_big:
          Ck = "array" === kk.type ? `Array must contain ${kk.exact?"exactly":kk.inclusive?"at most":"less than"} ${kk.maximum} element(s)` : "string" === kk.type ? `String must contain ${kk.exact?"exactly":kk.inclusive?"at most":"under"} ${kk.maximum} character(s)` : "number" === kk.type ? `Number must be ${kk.exact?"exactly":kk.inclusive?"less than or equal to":"less than"} ${kk.maximum}` : "bigint" === kk.type ? `BigInt must be ${kk.exact?"exactly":kk.inclusive?"less than or equal to":"less than"} ${kk.maximum}` : "date" === kk.type ? `Date must be ${kk.exact?"exactly":kk.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(kk.maximum))}` : "Invalid input";
          break;
        case Qk.custom:
          Ck = "Invalid input";
          break;
        case Qk.invalid_intersection_types:
          Ck = "Intersection results could not be merged";
          break;
        case Qk.not_multiple_of:
          Ck = `Number must be a multiple of ${kk.multipleOf}`;
          break;
        case Qk.not_finite:
          Ck = "Number must be finite";
          break;
        default:
          Ck = ek.defaultError, Gk.assertNever(kk)
      }
      return {
        message: Ck
      }
    };
    let xk = Pk;

    function ck() {
      return xk
    }
    const Ak = kk => {
      const {
        data: ek,
        path: Ck,
        errorMaps: Xk,
        issueData: Sk
      } = kk, Tk = [...Ck, ...Sk.path || []], wk = {
        ...Sk,
        path: Tk
      };
      if (void 0 !== Sk.message) return {
        ...Sk,
        path: Tk,
        message: Sk.message
      };
      let ik = "";
      const Gk = Xk.filter((kk => !!kk)).slice().reverse();
      for (const Vk of Gk) ik = Vk(wk, {
        data: ek,
        defaultError: ik
      }).message;
      return {
        ...Sk,
        path: Tk,
        message: ik
      }
    };

    function yk(kk, ek) {
      const Ck = ck(),
        Xk = Ak({
          issueData: ek,
          data: kk.data,
          path: kk.path,
          errorMaps: [kk.common.contextualErrorMap, kk.schemaErrorMap, Ck, Ck === Pk ? void 0 : Pk].filter((kk => !!kk))
        });
      kk.common.issues.push(Xk)
    }
    class Uk {
      constructor() {
        this.value = "valid"
      }
      qL() {
        "valid" === this.value && (this.value = "qL")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(kk, ek) {
        const Ck = [];
        for (const Xk of ek) {
          if ("aborted" === Xk.status) return Rk;
          "qL" === Xk.status && kk.qL(), Ck.push(Xk.value)
        }
        return {
          status: kk.value,
          value: Ck
        }
      }
      static async mergeObjectAsync(kk, ek) {
        const Ck = [];
        for (const Xk of ek) {
          const kk = await Xk.key,
            ek = await Xk.value;
          Ck.push({
            key: kk,
            value: ek
          })
        }
        return Uk.mergeObjectSync(kk, Ck)
      }
      static mergeObjectSync(kk, ek) {
        const Ck = {};
        for (const Xk of ek) {
          const {
            key: ek,
            value: Sk
          } = Xk;
          if ("aborted" === ek.status) return Rk;
          if ("aborted" === Sk.status) return Rk;
          "qL" === ek.status && kk.qL(), "qL" === Sk.status && kk.qL(), "__proto__" === ek.value || "undefined" === typeof Sk.value && !Xk.alwaysSet || (Ck[ek.value] = Sk.value)
        }
        return {
          status: kk.value,
          value: Ck
        }
      }
    }
    const Rk = Object.freeze({
        status: "aborted"
      }),
      lk = kk => ({
        status: "qL",
        value: kk
      }),
      pk = kk => ({
        status: "valid",
        value: kk
      }),
      nk = kk => "aborted" === kk.status,
      fk = kk => "qL" === kk.status,
      Zk = kk => "valid" === kk.status,
      ak = kk => "undefined" !== typeof Promise && kk instanceof Promise;

    function qk(kk, ek, Ck, Xk) {
      if ("function" === typeof ek ? kk !== ek || !Xk : !ek.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return ek.get(kk)
    }

    function bk(kk, ek, Ck, Xk, Sk) {
      if ("function" === typeof ek ? kk !== ek || !Sk : !ek.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return ek.set(kk, Ck), Ck
    }
    var rk, Mk, jk;
    "function" === typeof SuppressedError && SuppressedError,
      function(kk) {
        kk.errToObj = kk => "string" === typeof kk ? {
          message: kk
        } : kk || {}, kk.toString = kk => "string" === typeof kk ? kk : null === kk || void 0 === kk ? void 0 : kk.message
      }(rk || (rk = {}));
    class Lk {
      constructor(kk, ek, Ck, Xk) {
        this._cachedPath = [], this.parent = kk, this.data = ek, this._path = Ck, this._key = Xk
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const zk = (kk, ek) => {
      if (Zk(ek)) return {
        success: !0,
        data: ek.value
      };
      if (!kk.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const ek = new Jk(kk.common.issues);
          return this._error = ek, this._error
        }
      }
    };

    function hk(kk) {
      if (!kk) return {};
      const {
        errorMap: ek,
        invalid_type_error: Ck,
        required_error: Xk,
        description: Sk
      } = kk;
      if (ek && (Ck || Xk)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (ek) return {
        errorMap: ek,
        description: Sk
      };
      return {
        errorMap: (ek, Sk) => {
          var Tk, wk;
          const {
            message: ik
          } = kk;
          return "invalid_enum_value" === ek.code ? {
            message: null !== ik && void 0 !== ik ? ik : Sk.defaultError
          } : "undefined" === typeof Sk.data ? {
            message: null !== (Tk = null !== ik && void 0 !== ik ? ik : Xk) && void 0 !== Tk ? Tk : Sk.defaultError
          } : "invalid_type" !== ek.code ? {
            message: Sk.defaultError
          } : {
            message: null !== (wk = null !== ik && void 0 !== ik ? ik : Ck) && void 0 !== wk ? wk : Sk.defaultError
          }
        },
        description: Sk
      }
    }
    class Dk {
      constructor(kk) {
        this.spa = this.safeParseAsync, this._def = kk, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(kk) {
        return Kk(kk.data)
      }
      _getOrReturnCtx(kk, ek) {
        return ek || {
          common: kk.parent.common,
          data: kk.data,
          parsedType: Kk(kk.data),
          schemaErrorMap: this._def.errorMap,
          path: kk.path,
          parent: kk.parent
        }
      }
      _processInputParams(kk) {
        return {
          status: new Uk,
          ctx: {
            common: kk.parent.common,
            data: kk.data,
            parsedType: Kk(kk.data),
            schemaErrorMap: this._def.errorMap,
            path: kk.path,
            parent: kk.parent
          }
        }
      }
      _parseSync(kk) {
        const ek = this._parse(kk);
        if (ak(ek)) throw new Error("Synchronous parse encountered promise.");
        return ek
      }
      _parseAsync(kk) {
        const ek = this._parse(kk);
        return Promise.resolve(ek)
      }
      parse(kk, ek) {
        const Ck = this.safeParse(kk, ek);
        if (Ck.success) return Ck.data;
        throw Ck.error
      }
      safeParse(kk, ek) {
        var Ck;
        const Xk = {
            common: {
              issues: [],
              async: null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.async) && void 0 !== Ck && Ck,
              contextualErrorMap: null === ek || void 0 === ek ? void 0 : ek.errorMap
            },
            path: (null === ek || void 0 === ek ? void 0 : ek.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: kk,
            parsedType: Kk(kk)
          },
          Sk = this._parseSync({
            data: kk,
            path: Xk.path,
            parent: Xk
          });
        return zk(Xk, Sk)
      }
      async parseAsync(kk, ek) {
        const Ck = await this.safeParseAsync(kk, ek);
        if (Ck.success) return Ck.data;
        throw Ck.error
      }
      async safeParseAsync(kk, ek) {
        const Ck = {
            common: {
              issues: [],
              contextualErrorMap: null === ek || void 0 === ek ? void 0 : ek.errorMap,
              async: !0
            },
            path: (null === ek || void 0 === ek ? void 0 : ek.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: kk,
            parsedType: Kk(kk)
          },
          Xk = this._parse({
            data: kk,
            path: Ck.path,
            parent: Ck
          }),
          Sk = await (ak(Xk) ? Xk : Promise.resolve(Xk));
        return zk(Ck, Sk)
      }
      refine(kk, ek) {
        const Ck = kk => "string" === typeof ek || "undefined" === typeof ek ? {
          message: ek
        } : "function" === typeof ek ? ek(kk) : ek;
        return this._refinement(((ek, Xk) => {
          const Sk = kk(ek),
            Tk = () => Xk.addIssue({
              code: Qk.custom,
              ...Ck(ek)
            });
          return "undefined" !== typeof Promise && Sk instanceof Promise ? Sk.then((kk => !!kk || (Tk(), !1))) : !!Sk || (Tk(), !1)
        }))
      }
      refinement(kk, ek) {
        return this._refinement(((Ck, Xk) => !!kk(Ck) || (Xk.addIssue("function" === typeof ek ? ek(Ck, Xk) : ek), !1)))
      }
      _refinement(kk) {
        return new Le({
          schema: this,
          typeName: Oe.ZodEffects,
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
        return ze.create(this, this._def)
      }
      nullable() {
        return he.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Je.create(this, this._def)
      }
      promise() {
        return je.create(this, this._def)
      }
      or(kk) {
        return ce.create([this, kk], this._def)
      }
      and(kk) {
        return Re.create(this, kk, this._def)
      }
      transform(kk) {
        return new Le({
          ...hk(this._def),
          schema: this,
          typeName: Oe.ZodEffects,
          effect: {
            type: "transform",
            transform: kk
          }
        })
      }
      default (kk) {
        const ek = "function" === typeof kk ? kk : () => kk;
        return new De({
          ...hk(this._def),
          innerType: this,
          defaultValue: ek,
          typeName: Oe.ZodDefault
        })
      }
      brand() {
        return new te({
          typeName: Oe.ZodBranded,
          type: this,
          ...hk(this._def)
        })
      } catch (kk) {
        const ek = "function" === typeof kk ? kk : () => kk;
        return new Ee({
          ...hk(this._def),
          innerType: this,
          catchValue: ek,
          typeName: Oe.ZodCatch
        })
      }
      describe(kk) {
        return new(0, this.constructor)({
          ...this._def,
          description: kk
        })
      }
      pipe(kk) {
        return We.create(this, kk)
      }
      readonly() {
        return He.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Ek = /^c[^\s-]{8,}$/i,
      sk = /^[0-9a-z]+$/,
      Ik = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      tk = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Wk = /^[a-z0-9_-]{21}$/i,
      Hk = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      vk = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let mk;
    const Ok = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      gk = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Nk = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Bk = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Fk = new RegExp(`^${Bk}$`);

    function ke(kk) {
      let ek = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return kk.precision ? ek = `${ek}\\.\\d{${kk.precision}}` : null == kk.precision && (ek = `${ek}(\\.\\d+)?`), ek
    }

    function ee(kk) {
      let ek = `${Bk}T${ke(kk)}`;
      const Ck = [];
      return Ck.push(kk.local ? "Z?" : "Z"), kk.offset && Ck.push("([+-]\\d{2}:?\\d{2})"), ek = `${ek}(${Ck.join("|")})`, new RegExp(`^${ek}$`)
    }

    function Ce(kk, ek) {
      return !("v4" !== ek && ek || !Ok.test(kk)) || !("v6" !== ek && ek || !gk.test(kk))
    }
    class Xe extends Dk {
      _parse(kk) {
        this._def.coerce && (kk.data = String(kk.data));
        if (this._getType(kk) !== uk.string) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.string,
            received: ek.parsedType
          }), Rk
        }
        const ek = new Uk;
        let Ck;
        for (const Sk of this._def.checks)
          if ("min" === Sk.kind) kk.data.length < Sk.value && (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
            code: Qk.too_small,
            minimum: Sk.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Sk.message
          }), ek.qL());
          else if ("max" === Sk.kind) kk.data.length > Sk.value && (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          code: Qk.too_big,
          maximum: Sk.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Sk.message
        }), ek.qL());
        else if ("length" === Sk.kind) {
          const Xk = kk.data.length > Sk.value,
            Tk = kk.data.length < Sk.value;
          (Xk || Tk) && (Ck = this._getOrReturnCtx(kk, Ck), Xk ? yk(Ck, {
            code: Qk.too_big,
            maximum: Sk.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Sk.message
          }) : Tk && yk(Ck, {
            code: Qk.too_small,
            minimum: Sk.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Sk.message
          }), ek.qL())
        } else if ("email" === Sk.kind) vk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "email",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("emoji" === Sk.kind) mk || (mk = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), mk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "emoji",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("uuid" === Sk.kind) tk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "uuid",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("nanoid" === Sk.kind) Wk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "nanoid",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("cuid" === Sk.kind) Ek.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "cuid",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("cuid2" === Sk.kind) sk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "cuid2",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("ulid" === Sk.kind) Ik.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "ulid",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL());
        else if ("url" === Sk.kind) try {
          new URL(kk.data)
        } catch (Xk) {
          Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
            validation: "url",
            code: Qk.invalid_string,
            message: Sk.message
          }), ek.qL()
        } else if ("regex" === Sk.kind) {
          Sk.regex.lastIndex = 0;
          Sk.regex.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
            validation: "regex",
            code: Qk.invalid_string,
            message: Sk.message
          }), ek.qL())
        } else if ("trim" === Sk.kind) kk.data = kk.data.trim();
        else if ("includes" === Sk.kind) kk.data.includes(Sk.value, Sk.position) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          code: Qk.invalid_string,
          validation: {
            includes: Sk.value,
            position: Sk.position
          },
          message: Sk.message
        }), ek.qL());
        else if ("toLowerCase" === Sk.kind) kk.data = kk.data.toLowerCase();
        else if ("toUpperCase" === Sk.kind) kk.data = kk.data.toUpperCase();
        else if ("startsWith" === Sk.kind) kk.data.startsWith(Sk.value) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          code: Qk.invalid_string,
          validation: {
            startsWith: Sk.value
          },
          message: Sk.message
        }), ek.qL());
        else if ("endsWith" === Sk.kind) kk.data.endsWith(Sk.value) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          code: Qk.invalid_string,
          validation: {
            endsWith: Sk.value
          },
          message: Sk.message
        }), ek.qL());
        else if ("datetime" === Sk.kind) {
          ee(Sk).test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
            code: Qk.invalid_string,
            validation: "datetime",
            message: Sk.message
          }), ek.qL())
        } else if ("date" === Sk.kind) {
          Fk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
            code: Qk.invalid_string,
            validation: "date",
            message: Sk.message
          }), ek.qL())
        } else if ("time" === Sk.kind) {
          new RegExp(`^${ke(Sk)}$`).test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
            code: Qk.invalid_string,
            validation: "time",
            message: Sk.message
          }), ek.qL())
        } else "duration" === Sk.kind ? Hk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "duration",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL()) : "ip" === Sk.kind ? Ce(kk.data, Sk.version) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "ip",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL()) : "base64" === Sk.kind ? Nk.test(kk.data) || (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          validation: "base64",
          code: Qk.invalid_string,
          message: Sk.message
        }), ek.qL()) : Gk.assertNever(Sk);
        return {
          status: ek.value,
          value: kk.data
        }
      }
      _regex(kk, ek, Ck) {
        return this.refinement((ek => kk.test(ek)), {
          validation: ek,
          code: Qk.invalid_string,
          ...rk.errToObj(Ck)
        })
      }
      _addCheck(kk) {
        return new Xe({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      email(kk) {
        return this._addCheck({
          kind: "email",
          ...rk.errToObj(kk)
        })
      }
      url(kk) {
        return this._addCheck({
          kind: "url",
          ...rk.errToObj(kk)
        })
      }
      emoji(kk) {
        return this._addCheck({
          kind: "emoji",
          ...rk.errToObj(kk)
        })
      }
      uuid(kk) {
        return this._addCheck({
          kind: "uuid",
          ...rk.errToObj(kk)
        })
      }
      nanoid(kk) {
        return this._addCheck({
          kind: "nanoid",
          ...rk.errToObj(kk)
        })
      }
      cuid(kk) {
        return this._addCheck({
          kind: "cuid",
          ...rk.errToObj(kk)
        })
      }
      cuid2(kk) {
        return this._addCheck({
          kind: "cuid2",
          ...rk.errToObj(kk)
        })
      }
      ulid(kk) {
        return this._addCheck({
          kind: "ulid",
          ...rk.errToObj(kk)
        })
      }
      base64(kk) {
        return this._addCheck({
          kind: "base64",
          ...rk.errToObj(kk)
        })
      }
      ip(kk) {
        return this._addCheck({
          kind: "ip",
          ...rk.errToObj(kk)
        })
      }
      datetime(kk) {
        var ek, Ck;
        return "string" === typeof kk ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: kk
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === kk || void 0 === kk ? void 0 : kk.precision) ? null : null === kk || void 0 === kk ? void 0 : kk.precision,
          offset: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.offset) && void 0 !== ek && ek,
          local: null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.local) && void 0 !== Ck && Ck,
          ...rk.errToObj(null === kk || void 0 === kk ? void 0 : kk.message)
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
          ...rk.errToObj(null === kk || void 0 === kk ? void 0 : kk.message)
        })
      }
      duration(kk) {
        return this._addCheck({
          kind: "duration",
          ...rk.errToObj(kk)
        })
      }
      regex(kk, ek) {
        return this._addCheck({
          kind: "regex",
          regex: kk,
          ...rk.errToObj(ek)
        })
      }
      includes(kk, ek) {
        return this._addCheck({
          kind: "includes",
          value: kk,
          position: null === ek || void 0 === ek ? void 0 : ek.position,
          ...rk.errToObj(null === ek || void 0 === ek ? void 0 : ek.message)
        })
      }
      startsWith(kk, ek) {
        return this._addCheck({
          kind: "startsWith",
          value: kk,
          ...rk.errToObj(ek)
        })
      }
      endsWith(kk, ek) {
        return this._addCheck({
          kind: "endsWith",
          value: kk,
          ...rk.errToObj(ek)
        })
      }
      min(kk, ek) {
        return this._addCheck({
          kind: "min",
          value: kk,
          ...rk.errToObj(ek)
        })
      }
      max(kk, ek) {
        return this._addCheck({
          kind: "max",
          value: kk,
          ...rk.errToObj(ek)
        })
      }
      length(kk, ek) {
        return this._addCheck({
          kind: "length",
          value: kk,
          ...rk.errToObj(ek)
        })
      }
      nonempty(kk) {
        return this.min(1, rk.errToObj(kk))
      }
      trim() {
        return new Xe({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Xe({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Xe({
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
        for (const ek of this._def.checks) "min" === ek.kind && (null === kk || ek.value > kk) && (kk = ek.value);
        return kk
      }
      get maxLength() {
        let kk = null;
        for (const ek of this._def.checks) "max" === ek.kind && (null === kk || ek.value < kk) && (kk = ek.value);
        return kk
      }
    }

    function Se(kk, ek) {
      const Ck = (kk.toString().split(".")[1] || "").length,
        Xk = (ek.toString().split(".")[1] || "").length,
        Sk = Ck > Xk ? Ck : Xk;
      return parseInt(kk.toFixed(Sk).replace(".", "")) % parseInt(ek.toFixed(Sk).replace(".", "")) / Math.pow(10, Sk)
    }
    Xe.create = kk => {
      var ek;
      return new Xe({
        checks: [],
        typeName: Oe.ZodString,
        coerce: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.coerce) && void 0 !== ek && ek,
        ...hk(kk)
      })
    };
    class oe extends Dk {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(kk) {
        this._def.coerce && (kk.data = Number(kk.data));
        if (this._getType(kk) !== uk.number) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.number,
            received: ek.parsedType
          }), Rk
        }
        let ek;
        const Ck = new Uk;
        for (const Xk of this._def.checks)
          if ("int" === Xk.kind) Gk.isInteger(kk.data) || (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
            code: Qk.invalid_type,
            expected: "integer",
            received: "float",
            message: Xk.message
          }), Ck.qL());
          else if ("min" === Xk.kind) {
          (Xk.inclusive ? kk.data < Xk.value : kk.data <= Xk.value) && (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
            code: Qk.too_small,
            minimum: Xk.value,
            type: "number",
            inclusive: Xk.inclusive,
            exact: !1,
            message: Xk.message
          }), Ck.qL())
        } else if ("max" === Xk.kind) {
          (Xk.inclusive ? kk.data > Xk.value : kk.data >= Xk.value) && (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
            code: Qk.too_big,
            maximum: Xk.value,
            type: "number",
            inclusive: Xk.inclusive,
            exact: !1,
            message: Xk.message
          }), Ck.qL())
        } else "multipleOf" === Xk.kind ? 0 !== Se(kk.data, Xk.value) && (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
          code: Qk.not_multiple_of,
          multipleOf: Xk.value,
          message: Xk.message
        }), Ck.qL()) : "finite" === Xk.kind ? Number.isFinite(kk.data) || (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
          code: Qk.not_finite,
          message: Xk.message
        }), Ck.qL()) : Gk.assertNever(Xk);
        return {
          status: Ck.value,
          value: kk.data
        }
      }
      gte(kk, ek) {
        return this.setLimit("min", kk, !0, rk.toString(ek))
      }
      gt(kk, ek) {
        return this.setLimit("min", kk, !1, rk.toString(ek))
      }
      lte(kk, ek) {
        return this.setLimit("max", kk, !0, rk.toString(ek))
      }
      lt(kk, ek) {
        return this.setLimit("max", kk, !1, rk.toString(ek))
      }
      setLimit(kk, ek, Ck, Xk) {
        return new oe({
          ...this._def,
          checks: [...this._def.checks, {
            kind: kk,
            value: ek,
            inclusive: Ck,
            message: rk.toString(Xk)
          }]
        })
      }
      _addCheck(kk) {
        return new oe({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      int(kk) {
        return this._addCheck({
          kind: "int",
          message: rk.toString(kk)
        })
      }
      positive(kk) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: rk.toString(kk)
        })
      }
      negative(kk) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: rk.toString(kk)
        })
      }
      nonpositive(kk) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: rk.toString(kk)
        })
      }
      nonnegative(kk) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: rk.toString(kk)
        })
      }
      multipleOf(kk, ek) {
        return this._addCheck({
          kind: "multipleOf",
          value: kk,
          message: rk.toString(ek)
        })
      }
      finite(kk) {
        return this._addCheck({
          kind: "finite",
          message: rk.toString(kk)
        })
      }
      safe(kk) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: rk.toString(kk)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: rk.toString(kk)
        })
      }
      get minValue() {
        let kk = null;
        for (const ek of this._def.checks) "min" === ek.kind && (null === kk || ek.value > kk) && (kk = ek.value);
        return kk
      }
      get maxValue() {
        let kk = null;
        for (const ek of this._def.checks) "max" === ek.kind && (null === kk || ek.value < kk) && (kk = ek.value);
        return kk
      }
      get isInt() {
        return !!this._def.checks.find((kk => "int" === kk.kind || "multipleOf" === kk.kind && Gk.isInteger(kk.value)))
      }
      get isFinite() {
        let kk = null,
          ek = null;
        for (const Ck of this._def.checks) {
          if ("finite" === Ck.kind || "int" === Ck.kind || "multipleOf" === Ck.kind) return !0;
          "min" === Ck.kind ? (null === ek || Ck.value > ek) && (ek = Ck.value) : "max" === Ck.kind && (null === kk || Ck.value < kk) && (kk = Ck.value)
        }
        return Number.isFinite(ek) && Number.isFinite(kk)
      }
    }
    oe.create = kk => new oe({
      checks: [],
      typeName: Oe.ZodNumber,
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      ...hk(kk)
    });
    class Te extends Dk {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(kk) {
        this._def.coerce && (kk.data = BigInt(kk.data));
        if (this._getType(kk) !== uk.bigint) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.bigint,
            received: ek.parsedType
          }), Rk
        }
        let ek;
        const Ck = new Uk;
        for (const Xk of this._def.checks)
          if ("min" === Xk.kind) {
            (Xk.inclusive ? kk.data < Xk.value : kk.data <= Xk.value) && (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
              code: Qk.too_small,
              type: "bigint",
              minimum: Xk.value,
              inclusive: Xk.inclusive,
              message: Xk.message
            }), Ck.qL())
          } else if ("max" === Xk.kind) {
          (Xk.inclusive ? kk.data > Xk.value : kk.data >= Xk.value) && (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
            code: Qk.too_big,
            type: "bigint",
            maximum: Xk.value,
            inclusive: Xk.inclusive,
            message: Xk.message
          }), Ck.qL())
        } else "multipleOf" === Xk.kind ? kk.data % Xk.value !== BigInt(0) && (ek = this._getOrReturnCtx(kk, ek), yk(ek, {
          code: Qk.not_multiple_of,
          multipleOf: Xk.value,
          message: Xk.message
        }), Ck.qL()) : Gk.assertNever(Xk);
        return {
          status: Ck.value,
          value: kk.data
        }
      }
      gte(kk, ek) {
        return this.setLimit("min", kk, !0, rk.toString(ek))
      }
      gt(kk, ek) {
        return this.setLimit("min", kk, !1, rk.toString(ek))
      }
      lte(kk, ek) {
        return this.setLimit("max", kk, !0, rk.toString(ek))
      }
      lt(kk, ek) {
        return this.setLimit("max", kk, !1, rk.toString(ek))
      }
      setLimit(kk, ek, Ck, Xk) {
        return new Te({
          ...this._def,
          checks: [...this._def.checks, {
            kind: kk,
            value: ek,
            inclusive: Ck,
            message: rk.toString(Xk)
          }]
        })
      }
      _addCheck(kk) {
        return new Te({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      positive(kk) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: rk.toString(kk)
        })
      }
      negative(kk) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: rk.toString(kk)
        })
      }
      nonpositive(kk) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: rk.toString(kk)
        })
      }
      nonnegative(kk) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: rk.toString(kk)
        })
      }
      multipleOf(kk, ek) {
        return this._addCheck({
          kind: "multipleOf",
          value: kk,
          message: rk.toString(ek)
        })
      }
      get minValue() {
        let kk = null;
        for (const ek of this._def.checks) "min" === ek.kind && (null === kk || ek.value > kk) && (kk = ek.value);
        return kk
      }
      get maxValue() {
        let kk = null;
        for (const ek of this._def.checks) "max" === ek.kind && (null === kk || ek.value < kk) && (kk = ek.value);
        return kk
      }
    }
    Te.create = kk => {
      var ek;
      return new Te({
        checks: [],
        typeName: Oe.ZodBigInt,
        coerce: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.coerce) && void 0 !== ek && ek,
        ...hk(kk)
      })
    };
    class we extends Dk {
      _parse(kk) {
        this._def.coerce && (kk.data = Boolean(kk.data));
        if (this._getType(kk) !== uk.boolean) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.boolean,
            received: ek.parsedType
          }), Rk
        }
        return pk(kk.data)
      }
    }
    we.create = kk => new we({
      typeName: Oe.ZodBoolean,
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      ...hk(kk)
    });
    class ie extends Dk {
      _parse(kk) {
        this._def.coerce && (kk.data = new Date(kk.data));
        if (this._getType(kk) !== uk.date) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.date,
            received: ek.parsedType
          }), Rk
        }
        if (isNaN(kk.data.getTime())) {
          return yk(this._getOrReturnCtx(kk), {
            code: Qk.invalid_date
          }), Rk
        }
        const ek = new Uk;
        let Ck;
        for (const Xk of this._def.checks) "min" === Xk.kind ? kk.data.getTime() < Xk.value && (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          code: Qk.too_small,
          message: Xk.message,
          inclusive: !0,
          exact: !1,
          minimum: Xk.value,
          type: "date"
        }), ek.qL()) : "max" === Xk.kind ? kk.data.getTime() > Xk.value && (Ck = this._getOrReturnCtx(kk, Ck), yk(Ck, {
          code: Qk.too_big,
          message: Xk.message,
          inclusive: !0,
          exact: !1,
          maximum: Xk.value,
          type: "date"
        }), ek.qL()) : Gk.assertNever(Xk);
        return {
          status: ek.value,
          value: new Date(kk.data.getTime())
        }
      }
      _addCheck(kk) {
        return new ie({
          ...this._def,
          checks: [...this._def.checks, kk]
        })
      }
      min(kk, ek) {
        return this._addCheck({
          kind: "min",
          value: kk.getTime(),
          message: rk.toString(ek)
        })
      }
      max(kk, ek) {
        return this._addCheck({
          kind: "max",
          value: kk.getTime(),
          message: rk.toString(ek)
        })
      }
      get minDate() {
        let kk = null;
        for (const ek of this._def.checks) "min" === ek.kind && (null === kk || ek.value > kk) && (kk = ek.value);
        return null != kk ? new Date(kk) : null
      }
      get maxDate() {
        let kk = null;
        for (const ek of this._def.checks) "max" === ek.kind && (null === kk || ek.value < kk) && (kk = ek.value);
        return null != kk ? new Date(kk) : null
      }
    }
    ie.create = kk => new ie({
      checks: [],
      coerce: (null === kk || void 0 === kk ? void 0 : kk.coerce) || !1,
      typeName: Oe.ZodDate,
      ...hk(kk)
    });
    class Ge extends Dk {
      _parse(kk) {
        if (this._getType(kk) !== uk.symbol) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.symbol,
            received: ek.parsedType
          }), Rk
        }
        return pk(kk.data)
      }
    }
    Ge.create = kk => new Ge({
      typeName: Oe.ZodSymbol,
      ...hk(kk)
    });
    class Ve extends Dk {
      _parse(kk) {
        if (this._getType(kk) !== uk.undefined) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.undefined,
            received: ek.parsedType
          }), Rk
        }
        return pk(kk.data)
      }
    }
    Ve.create = kk => new Ve({
      typeName: Oe.ZodUndefined,
      ...hk(kk)
    });
    class Ye extends Dk {
      _parse(kk) {
        if (this._getType(kk) !== uk.null) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.null,
            received: ek.parsedType
          }), Rk
        }
        return pk(kk.data)
      }
    }
    Ye.create = kk => new Ye({
      typeName: Oe.ZodNull,
      ...hk(kk)
    });
    class de extends Dk {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(kk) {
        return pk(kk.data)
      }
    }
    de.create = kk => new de({
      typeName: Oe.ZodAny,
      ...hk(kk)
    });
    class ue extends Dk {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(kk) {
        return pk(kk.data)
      }
    }
    ue.create = kk => new ue({
      typeName: Oe.ZodUnknown,
      ...hk(kk)
    });
    class Ke extends Dk {
      _parse(kk) {
        const ek = this._getOrReturnCtx(kk);
        return yk(ek, {
          code: Qk.invalid_type,
          expected: uk.never,
          received: ek.parsedType
        }), Rk
      }
    }
    Ke.create = kk => new Ke({
      typeName: Oe.ZodNever,
      ...hk(kk)
    });
    class Qe extends Dk {
      _parse(kk) {
        if (this._getType(kk) !== uk.undefined) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.void,
            received: ek.parsedType
          }), Rk
        }
        return pk(kk.data)
      }
    }
    Qe.create = kk => new Qe({
      typeName: Oe.ZodVoid,
      ...hk(kk)
    });
    class Je extends Dk {
      _parse(kk) {
        const {
          ctx: ek,
          status: Ck
        } = this._processInputParams(kk), Xk = this._def;
        if (ek.parsedType !== uk.array) return yk(ek, {
          code: Qk.invalid_type,
          expected: uk.array,
          received: ek.parsedType
        }), Rk;
        if (null !== Xk.exactLength) {
          const kk = ek.data.length > Xk.exactLength.value,
            Sk = ek.data.length < Xk.exactLength.value;
          (kk || Sk) && (yk(ek, {
            code: kk ? Qk.too_big : Qk.too_small,
            minimum: Sk ? Xk.exactLength.value : void 0,
            maximum: kk ? Xk.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Xk.exactLength.message
          }), Ck.qL())
        }
        if (null !== Xk.minLength && ek.data.length < Xk.minLength.value && (yk(ek, {
            code: Qk.too_small,
            minimum: Xk.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Xk.minLength.message
          }), Ck.qL()), null !== Xk.maxLength && ek.data.length > Xk.maxLength.value && (yk(ek, {
            code: Qk.too_big,
            maximum: Xk.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Xk.maxLength.message
          }), Ck.qL()), ek.common.async) return Promise.all([...ek.data].map(((kk, Ck) => Xk.type._parseAsync(new Lk(ek, kk, ek.path, Ck))))).then((kk => Uk.mergeArray(Ck, kk)));
        const Sk = [...ek.data].map(((kk, Ck) => Xk.type._parseSync(new Lk(ek, kk, ek.path, Ck))));
        return Uk.mergeArray(Ck, Sk)
      }
      get element() {
        return this._def.type
      }
      min(kk, ek) {
        return new Je({
          ...this._def,
          minLength: {
            value: kk,
            message: rk.toString(ek)
          }
        })
      }
      max(kk, ek) {
        return new Je({
          ...this._def,
          maxLength: {
            value: kk,
            message: rk.toString(ek)
          }
        })
      }
      length(kk, ek) {
        return new Je({
          ...this._def,
          exactLength: {
            value: kk,
            message: rk.toString(ek)
          }
        })
      }
      nonempty(kk) {
        return this.min(1, kk)
      }
    }

    function Pe(kk) {
      if (kk instanceof xe) {
        const ek = {};
        for (const Ck in kk.shape) {
          const Xk = kk.shape[Ck];
          ek[Ck] = ze.create(Pe(Xk))
        }
        return new xe({
          ...kk._def,
          shape: () => ek
        })
      }
      return kk instanceof Je ? new Je({
        ...kk._def,
        type: Pe(kk.element)
      }) : kk instanceof ze ? ze.create(Pe(kk.unwrap())) : kk instanceof he ? he.create(Pe(kk.unwrap())) : kk instanceof le ? le.create(kk.items.map((kk => Pe(kk)))) : kk
    }
    Je.create = (kk, ek) => new Je({
      type: kk,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Oe.ZodArray,
      ...hk(ek)
    });
    class xe extends Dk {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const kk = this._def.shape(),
          ek = Gk.objectKeys(kk);
        return this._cached = {
          shape: kk,
          keys: ek
        }
      }
      _parse(kk) {
        if (this._getType(kk) !== uk.object) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.object,
            received: ek.parsedType
          }), Rk
        }
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk), {
          shape: Xk,
          keys: Sk
        } = this._getCached(), Tk = [];
        if (!(this._def.catchall instanceof Ke && "strip" === this._def.unknownKeys))
          for (const ik in Ck.data) Sk.includes(ik) || Tk.push(ik);
        const wk = [];
        for (const ik of Sk) {
          const kk = Xk[ik],
            ek = Ck.data[ik];
          wk.push({
            key: {
              status: "valid",
              value: ik
            },
            value: kk._parse(new Lk(Ck, ek, Ck.path, ik)),
            alwaysSet: ik in Ck.data
          })
        }
        if (this._def.catchall instanceof Ke) {
          const kk = this._def.unknownKeys;
          if ("passthrough" === kk)
            for (const ek of Tk) wk.push({
              key: {
                status: "valid",
                value: ek
              },
              value: {
                status: "valid",
                value: Ck.data[ek]
              }
            });
          else if ("strict" === kk) Tk.length > 0 && (yk(Ck, {
            code: Qk.unrecognized_keys,
            keys: Tk
          }), ek.qL());
          else if ("strip" !== kk) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const kk = this._def.catchall;
          for (const ek of Tk) {
            const Xk = Ck.data[ek];
            wk.push({
              key: {
                status: "valid",
                value: ek
              },
              value: kk._parse(new Lk(Ck, Xk, Ck.path, ek)),
              alwaysSet: ek in Ck.data
            })
          }
        }
        return Ck.common.async ? Promise.resolve().then((async () => {
          const kk = [];
          for (const ek of wk) {
            const Ck = await ek.key,
              Xk = await ek.value;
            kk.push({
              key: Ck,
              value: Xk,
              alwaysSet: ek.alwaysSet
            })
          }
          return kk
        })).then((kk => Uk.mergeObjectSync(ek, kk))) : Uk.mergeObjectSync(ek, wk)
      }
      get shape() {
        return this._def.shape()
      }
      strict(kk) {
        return rk.errToObj, new xe({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== kk ? {
            errorMap: (ek, Ck) => {
              var Xk, Sk, Tk, wk;
              const ik = null !== (Tk = null === (Sk = (Xk = this._def).errorMap) || void 0 === Sk ? void 0 : Sk.call(Xk, ek, Ck).message) && void 0 !== Tk ? Tk : Ck.defaultError;
              return "unrecognized_keys" === ek.code ? {
                message: null !== (wk = rk.errToObj(kk).message) && void 0 !== wk ? wk : ik
              } : {
                message: ik
              }
            }
          } : {}
        })
      }
      strip() {
        return new xe({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new xe({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(kk) {
        return new xe({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...kk
          })
        })
      }
      merge(kk) {
        return new xe({
          unknownKeys: kk._def.unknownKeys,
          catchall: kk._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...kk._def.shape()
          }),
          typeName: Oe.ZodObject
        })
      }
      setKey(kk, ek) {
        return this.augment({
          [kk]: ek
        })
      }
      catchall(kk) {
        return new xe({
          ...this._def,
          catchall: kk
        })
      }
      nK(kk) {
        const ek = {};
        return Gk.objectKeys(kk).forEach((Ck => {
          kk[Ck] && this.shape[Ck] && (ek[Ck] = this.shape[Ck])
        })), new xe({
          ...this._def,
          shape: () => ek
        })
      }
      omit(kk) {
        const ek = {};
        return Gk.objectKeys(this.shape).forEach((Ck => {
          kk[Ck] || (ek[Ck] = this.shape[Ck])
        })), new xe({
          ...this._def,
          shape: () => ek
        })
      }
      deepPartial() {
        return Pe(this)
      }
      partial(kk) {
        const ek = {};
        return Gk.objectKeys(this.shape).forEach((Ck => {
          const Xk = this.shape[Ck];
          kk && !kk[Ck] ? ek[Ck] = Xk : ek[Ck] = Xk.optional()
        })), new xe({
          ...this._def,
          shape: () => ek
        })
      }
      required(kk) {
        const ek = {};
        return Gk.objectKeys(this.shape).forEach((Ck => {
          if (kk && !kk[Ck]) ek[Ck] = this.shape[Ck];
          else {
            let kk = this.shape[Ck];
            for (; kk instanceof ze;) kk = kk._def.innerType;
            ek[Ck] = kk
          }
        })), new xe({
          ...this._def,
          shape: () => ek
        })
      }
      keyof() {
        return be(Gk.objectKeys(this.shape))
      }
    }
    xe.create = (kk, ek) => new xe({
      shape: () => kk,
      unknownKeys: "strip",
      catchall: Ke.create(),
      typeName: Oe.ZodObject,
      ...hk(ek)
    }), xe.strictCreate = (kk, ek) => new xe({
      shape: () => kk,
      unknownKeys: "strict",
      catchall: Ke.create(),
      typeName: Oe.ZodObject,
      ...hk(ek)
    }), xe.lazycreate = (kk, ek) => new xe({
      shape: kk,
      unknownKeys: "strip",
      catchall: Ke.create(),
      typeName: Oe.ZodObject,
      ...hk(ek)
    });
    class ce extends Dk {
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk), Ck = this._def.options;
        if (ek.common.async) return Promise.all(Ck.map((async kk => {
          const Ck = {
            ...ek,
            common: {
              ...ek.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await kk._parseAsync({
              data: ek.data,
              path: ek.path,
              parent: Ck
            }),
            ctx: Ck
          }
        }))).then((function(kk) {
          for (const ek of kk)
            if ("valid" === ek.result.status) return ek.result;
          for (const Xk of kk)
            if ("qL" === Xk.result.status) return ek.common.issues.push(...Xk.ctx.common.issues), Xk.result;
          const Ck = kk.map((kk => new Jk(kk.ctx.common.issues)));
          return yk(ek, {
            code: Qk.invalid_union,
            unionErrors: Ck
          }), Rk
        }));
        {
          let kk;
          const Xk = [];
          for (const Tk of Ck) {
            const Ck = {
                ...ek,
                common: {
                  ...ek.common,
                  issues: []
                },
                parent: null
              },
              Sk = Tk._parseSync({
                data: ek.data,
                path: ek.path,
                parent: Ck
              });
            if ("valid" === Sk.status) return Sk;
            "qL" !== Sk.status || kk || (kk = {
              result: Sk,
              ctx: Ck
            }), Ck.common.issues.length && Xk.push(Ck.common.issues)
          }
          if (kk) return ek.common.issues.push(...kk.ctx.common.issues), kk.result;
          const Sk = Xk.map((kk => new Jk(kk)));
          return yk(ek, {
            code: Qk.invalid_union,
            unionErrors: Sk
          }), Rk
        }
      }
      get options() {
        return this._def.options
      }
    }
    ce.create = (kk, ek) => new ce({
      options: kk,
      typeName: Oe.ZodUnion,
      ...hk(ek)
    });
    const Ae = kk => kk instanceof ae ? Ae(kk.schema) : kk instanceof Le ? Ae(kk.innerType()) : kk instanceof qe ? [kk.value] : kk instanceof re ? kk.options : kk instanceof Me ? Gk.objectValues(kk.enum) : kk instanceof De ? Ae(kk._def.innerType) : kk instanceof Ve ? [void 0] : kk instanceof Ye ? [null] : kk instanceof ze ? [void 0, ...Ae(kk.unwrap())] : kk instanceof he ? [null, ...Ae(kk.unwrap())] : kk instanceof te || kk instanceof He ? Ae(kk.unwrap()) : kk instanceof Ee ? Ae(kk._def.innerType) : [];
    class ye extends Dk {
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk);
        if (ek.parsedType !== uk.object) return yk(ek, {
          code: Qk.invalid_type,
          expected: uk.object,
          received: ek.parsedType
        }), Rk;
        const Ck = this.discriminator,
          Xk = ek.data[Ck],
          Sk = this.optionsMap.get(Xk);
        return Sk ? ek.common.async ? Sk._parseAsync({
          data: ek.data,
          path: ek.path,
          parent: ek
        }) : Sk._parseSync({
          data: ek.data,
          path: ek.path,
          parent: ek
        }) : (yk(ek, {
          code: Qk.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Ck]
        }), Rk)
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
      static create(kk, ek, Ck) {
        const Xk = new Map;
        for (const Sk of ek) {
          const ek = Ae(Sk.shape[kk]);
          if (!ek.length) throw new Error(`A discriminator value for key \`${kk}\` could not be extracted from all schema options`);
          for (const Ck of ek) {
            if (Xk.has(Ck)) throw new Error(`Discriminator property ${String(kk)} has duplicate value ${String(Ck)}`);
            Xk.set(Ck, Sk)
          }
        }
        return new ye({
          typeName: Oe.ZodDiscriminatedUnion,
          discriminator: kk,
          options: ek,
          optionsMap: Xk,
          ...hk(Ck)
        })
      }
    }

    function Ue(kk, ek) {
      const Ck = Kk(kk),
        Xk = Kk(ek);
      if (kk === ek) return {
        valid: !0,
        data: kk
      };
      if (Ck === uk.object && Xk === uk.object) {
        const Ck = Gk.objectKeys(ek),
          Xk = Gk.objectKeys(kk).filter((kk => -1 !== Ck.indexOf(kk))),
          Sk = {
            ...kk,
            ...ek
          };
        for (const Tk of Xk) {
          const Ck = Ue(kk[Tk], ek[Tk]);
          if (!Ck.valid) return {
            valid: !1
          };
          Sk[Tk] = Ck.data
        }
        return {
          valid: !0,
          data: Sk
        }
      }
      if (Ck === uk.array && Xk === uk.array) {
        if (kk.length !== ek.length) return {
          valid: !1
        };
        const Ck = [];
        for (let Xk = 0; Xk < kk.length; Xk++) {
          const Sk = Ue(kk[Xk], ek[Xk]);
          if (!Sk.valid) return {
            valid: !1
          };
          Ck.push(Sk.data)
        }
        return {
          valid: !0,
          data: Ck
        }
      }
      return Ck === uk.date && Xk === uk.date && +kk === +ek ? {
        valid: !0,
        data: kk
      } : {
        valid: !1
      }
    }
    class Re extends Dk {
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk), Xk = (kk, Xk) => {
          if (nk(kk) || nk(Xk)) return Rk;
          const Sk = Ue(kk.value, Xk.value);
          return Sk.valid ? ((fk(kk) || fk(Xk)) && ek.qL(), {
            status: ek.value,
            value: Sk.data
          }) : (yk(Ck, {
            code: Qk.invalid_intersection_types
          }), Rk)
        };
        return Ck.common.async ? Promise.all([this._def.left._parseAsync({
          data: Ck.data,
          path: Ck.path,
          parent: Ck
        }), this._def.right._parseAsync({
          data: Ck.data,
          path: Ck.path,
          parent: Ck
        })]).then((kk => {
          let [ek, Ck] = kk;
          return Xk(ek, Ck)
        })) : Xk(this._def.left._parseSync({
          data: Ck.data,
          path: Ck.path,
          parent: Ck
        }), this._def.right._parseSync({
          data: Ck.data,
          path: Ck.path,
          parent: Ck
        }))
      }
    }
    Re.create = (kk, ek, Ck) => new Re({
      left: kk,
      right: ek,
      typeName: Oe.ZodIntersection,
      ...hk(Ck)
    });
    class le extends Dk {
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk);
        if (Ck.parsedType !== uk.array) return yk(Ck, {
          code: Qk.invalid_type,
          expected: uk.array,
          received: Ck.parsedType
        }), Rk;
        if (Ck.data.length < this._def.items.length) return yk(Ck, {
          code: Qk.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Rk;
        !this._def.rest && Ck.data.length > this._def.items.length && (yk(Ck, {
          code: Qk.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ek.qL());
        const Xk = [...Ck.data].map(((kk, ek) => {
          const Xk = this._def.items[ek] || this._def.rest;
          return Xk ? Xk._parse(new Lk(Ck, kk, Ck.path, ek)) : null
        })).filter((kk => !!kk));
        return Ck.common.async ? Promise.all(Xk).then((kk => Uk.mergeArray(ek, kk))) : Uk.mergeArray(ek, Xk)
      }
      get items() {
        return this._def.items
      }
      rest(kk) {
        return new le({
          ...this._def,
          rest: kk
        })
      }
    }
    le.create = (kk, ek) => {
      if (!Array.isArray(kk)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new le({
        items: kk,
        typeName: Oe.ZodTuple,
        rest: null,
        ...hk(ek)
      })
    };
    class pe extends Dk {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk);
        if (Ck.parsedType !== uk.object) return yk(Ck, {
          code: Qk.invalid_type,
          expected: uk.object,
          received: Ck.parsedType
        }), Rk;
        const Xk = [],
          Sk = this._def.keyType,
          Tk = this._def.valueType;
        for (const wk in Ck.data) Xk.push({
          key: Sk._parse(new Lk(Ck, wk, Ck.path, wk)),
          value: Tk._parse(new Lk(Ck, Ck.data[wk], Ck.path, wk)),
          alwaysSet: wk in Ck.data
        });
        return Ck.common.async ? Uk.mergeObjectAsync(ek, Xk) : Uk.mergeObjectSync(ek, Xk)
      }
      get element() {
        return this._def.valueType
      }
      static create(kk, ek, Ck) {
        return new pe(ek instanceof Dk ? {
          keyType: kk,
          valueType: ek,
          typeName: Oe.ZodRecord,
          ...hk(Ck)
        } : {
          keyType: Xe.create(),
          valueType: kk,
          typeName: Oe.ZodRecord,
          ...hk(ek)
        })
      }
    }
    class ne extends Dk {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk);
        if (Ck.parsedType !== uk.map) return yk(Ck, {
          code: Qk.invalid_type,
          expected: uk.map,
          received: Ck.parsedType
        }), Rk;
        const Xk = this._def.keyType,
          Sk = this._def.valueType,
          Tk = [...Ck.data.entries()].map(((kk, ek) => {
            let [Tk, wk] = kk;
            return {
              key: Xk._parse(new Lk(Ck, Tk, Ck.path, [ek, "key"])),
              value: Sk._parse(new Lk(Ck, wk, Ck.path, [ek, "value"]))
            }
          }));
        if (Ck.common.async) {
          const kk = new Map;
          return Promise.resolve().then((async () => {
            for (const Ck of Tk) {
              const Xk = await Ck.key,
                Sk = await Ck.value;
              if ("aborted" === Xk.status || "aborted" === Sk.status) return Rk;
              "qL" !== Xk.status && "qL" !== Sk.status || ek.qL(), kk.set(Xk.value, Sk.value)
            }
            return {
              status: ek.value,
              value: kk
            }
          }))
        } {
          const kk = new Map;
          for (const Ck of Tk) {
            const Xk = Ck.key,
              Sk = Ck.value;
            if ("aborted" === Xk.status || "aborted" === Sk.status) return Rk;
            "qL" !== Xk.status && "qL" !== Sk.status || ek.qL(), kk.set(Xk.value, Sk.value)
          }
          return {
            status: ek.value,
            value: kk
          }
        }
      }
    }
    ne.create = (kk, ek, Ck) => new ne({
      valueType: ek,
      keyType: kk,
      typeName: Oe.ZodMap,
      ...hk(Ck)
    });
    class fe extends Dk {
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk);
        if (Ck.parsedType !== uk.set) return yk(Ck, {
          code: Qk.invalid_type,
          expected: uk.set,
          received: Ck.parsedType
        }), Rk;
        const Xk = this._def;
        null !== Xk.minSize && Ck.data.size < Xk.minSize.value && (yk(Ck, {
          code: Qk.too_small,
          minimum: Xk.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Xk.minSize.message
        }), ek.qL()), null !== Xk.maxSize && Ck.data.size > Xk.maxSize.value && (yk(Ck, {
          code: Qk.too_big,
          maximum: Xk.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Xk.maxSize.message
        }), ek.qL());
        const Sk = this._def.valueType;

        function Tk(kk) {
          const Ck = new Set;
          for (const Xk of kk) {
            if ("aborted" === Xk.status) return Rk;
            "qL" === Xk.status && ek.qL(), Ck.add(Xk.value)
          }
          return {
            status: ek.value,
            value: Ck
          }
        }
        const wk = [...Ck.data.values()].map(((kk, ek) => Sk._parse(new Lk(Ck, kk, Ck.path, ek))));
        return Ck.common.async ? Promise.all(wk).then((kk => Tk(kk))) : Tk(wk)
      }
      min(kk, ek) {
        return new fe({
          ...this._def,
          minSize: {
            value: kk,
            message: rk.toString(ek)
          }
        })
      }
      max(kk, ek) {
        return new fe({
          ...this._def,
          maxSize: {
            value: kk,
            message: rk.toString(ek)
          }
        })
      }
      size(kk, ek) {
        return this.min(kk, ek).max(kk, ek)
      }
      nonempty(kk) {
        return this.min(1, kk)
      }
    }
    fe.create = (kk, ek) => new fe({
      valueType: kk,
      minSize: null,
      maxSize: null,
      typeName: Oe.ZodSet,
      ...hk(ek)
    });
    class Ze extends Dk {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk);
        if (ek.parsedType !== uk.function) return yk(ek, {
          code: Qk.invalid_type,
          expected: uk.function,
          received: ek.parsedType
        }), Rk;

        function Ck(kk, Ck) {
          return Ak({
            data: kk,
            path: ek.path,
            errorMaps: [ek.common.contextualErrorMap, ek.schemaErrorMap, ck(), Pk].filter((kk => !!kk)),
            issueData: {
              code: Qk.invalid_arguments,
              argumentsError: Ck
            }
          })
        }

        function Xk(kk, Ck) {
          return Ak({
            data: kk,
            path: ek.path,
            errorMaps: [ek.common.contextualErrorMap, ek.schemaErrorMap, ck(), Pk].filter((kk => !!kk)),
            issueData: {
              code: Qk.invalid_return_type,
              returnTypeError: Ck
            }
          })
        }
        const Sk = {
            errorMap: ek.common.contextualErrorMap
          },
          Tk = ek.data;
        if (this._def.returns instanceof je) {
          const kk = this;
          return pk((async function() {
            for (var ek = arguments.length, wk = new Array(ek), ik = 0; ik < ek; ik++) wk[ik] = arguments[ik];
            const Gk = new Jk([]),
              Vk = await kk._def.args.parseAsync(wk, Sk).catch((kk => {
                throw Gk.addIssue(Ck(wk, kk)), Gk
              })),
              Yk = await Reflect.apply(Tk, this, Vk);
            return await kk._def.returns._def.type.parseAsync(Yk, Sk).catch((kk => {
              throw Gk.addIssue(Xk(Yk, kk)), Gk
            }))
          }))
        } {
          const kk = this;
          return pk((function() {
            for (var ek = arguments.length, wk = new Array(ek), ik = 0; ik < ek; ik++) wk[ik] = arguments[ik];
            const Gk = kk._def.args.safeParse(wk, Sk);
            if (!Gk.success) throw new Jk([Ck(wk, Gk.error)]);
            const Vk = Reflect.apply(Tk, this, Gk.data),
              Yk = kk._def.returns.safeParse(Vk, Sk);
            if (!Yk.success) throw new Jk([Xk(Vk, Yk.error)]);
            return Yk.data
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
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return new Ze({
          ...this._def,
          args: le.create(ek).rest(ue.create())
        })
      }
      returns(kk) {
        return new Ze({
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
      static create(kk, ek, Ck) {
        return new Ze({
          args: kk || le.create([]).rest(ue.create()),
          returns: ek || ue.create(),
          typeName: Oe.ZodFunction,
          ...hk(Ck)
        })
      }
    }
    class ae extends Dk {
      get schema() {
        return this._def.getter()
      }
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk);
        return this._def.getter()._parse({
          data: ek.data,
          path: ek.path,
          parent: ek
        })
      }
    }
    ae.create = (kk, ek) => new ae({
      getter: kk,
      typeName: Oe.ZodLazy,
      ...hk(ek)
    });
    class qe extends Dk {
      _parse(kk) {
        if (kk.data !== this._def.value) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            received: ek.data,
            code: Qk.invalid_literal,
            expected: this._def.value
          }), Rk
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

    function be(kk, ek) {
      return new re({
        values: kk,
        typeName: Oe.ZodEnum,
        ...hk(ek)
      })
    }
    qe.create = (kk, ek) => new qe({
      value: kk,
      typeName: Oe.ZodLiteral,
      ...hk(ek)
    });
    class re extends Dk {
      constructor() {
        super(...arguments), Mk.set(this, void 0)
      }
      _parse(kk) {
        if ("string" !== typeof kk.data) {
          const ek = this._getOrReturnCtx(kk),
            Ck = this._def.values;
          return yk(ek, {
            expected: Gk.joinValues(Ck),
            received: ek.parsedType,
            code: Qk.invalid_type
          }), Rk
        }
        if (qk(this, Mk) || bk(this, Mk, new Set(this._def.values)), !qk(this, Mk).has(kk.data)) {
          const ek = this._getOrReturnCtx(kk),
            Ck = this._def.values;
          return yk(ek, {
            received: ek.data,
            code: Qk.invalid_enum_value,
            options: Ck
          }), Rk
        }
        return pk(kk.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const kk = {};
        for (const ek of this._def.values) kk[ek] = ek;
        return kk
      }
      get Values() {
        const kk = {};
        for (const ek of this._def.values) kk[ek] = ek;
        return kk
      }
      get Enum() {
        const kk = {};
        for (const ek of this._def.values) kk[ek] = ek;
        return kk
      }
      extract(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return re.create(kk, {
          ...this._def,
          ...ek
        })
      }
      exclude(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return re.create(this.options.filter((ek => !kk.includes(ek))), {
          ...this._def,
          ...ek
        })
      }
    }
    Mk = new WeakMap, re.create = be;
    class Me extends Dk {
      constructor() {
        super(...arguments), jk.set(this, void 0)
      }
      _parse(kk) {
        const ek = Gk.getValidEnumValues(this._def.values),
          Ck = this._getOrReturnCtx(kk);
        if (Ck.parsedType !== uk.string && Ck.parsedType !== uk.number) {
          const kk = Gk.objectValues(ek);
          return yk(Ck, {
            expected: Gk.joinValues(kk),
            received: Ck.parsedType,
            code: Qk.invalid_type
          }), Rk
        }
        if (qk(this, jk) || bk(this, jk, new Set(Gk.getValidEnumValues(this._def.values))), !qk(this, jk).has(kk.data)) {
          const kk = Gk.objectValues(ek);
          return yk(Ck, {
            received: Ck.data,
            code: Qk.invalid_enum_value,
            options: kk
          }), Rk
        }
        return pk(kk.data)
      }
      get enum() {
        return this._def.values
      }
    }
    jk = new WeakMap, Me.create = (kk, ek) => new Me({
      values: kk,
      typeName: Oe.ZodNativeEnum,
      ...hk(ek)
    });
    class je extends Dk {
      unwrap() {
        return this._def.type
      }
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk);
        if (ek.parsedType !== uk.promise && !1 === ek.common.async) return yk(ek, {
          code: Qk.invalid_type,
          expected: uk.promise,
          received: ek.parsedType
        }), Rk;
        const Ck = ek.parsedType === uk.promise ? ek.data : Promise.resolve(ek.data);
        return pk(Ck.then((kk => this._def.type.parseAsync(kk, {
          path: ek.path,
          errorMap: ek.common.contextualErrorMap
        }))))
      }
    }
    je.create = (kk, ek) => new je({
      type: kk,
      typeName: Oe.ZodPromise,
      ...hk(ek)
    });
    class Le extends Dk {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Oe.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk), Xk = this._def.effect || null, Sk = {
          addIssue: kk => {
            yk(Ck, kk), kk.fatal ? ek.abort() : ek.qL()
          },
          get path() {
            return Ck.path
          }
        };
        if (Sk.addIssue = Sk.addIssue.bind(Sk), "preprocess" === Xk.type) {
          const kk = Xk.transform(Ck.data, Sk);
          if (Ck.common.async) return Promise.resolve(kk).then((async kk => {
            if ("aborted" === ek.value) return Rk;
            const Xk = await this._def.schema._parseAsync({
              data: kk,
              path: Ck.path,
              parent: Ck
            });
            return "aborted" === Xk.status ? Rk : "qL" === Xk.status || "qL" === ek.value ? lk(Xk.value) : Xk
          }));
          {
            if ("aborted" === ek.value) return Rk;
            const Xk = this._def.schema._parseSync({
              data: kk,
              path: Ck.path,
              parent: Ck
            });
            return "aborted" === Xk.status ? Rk : "qL" === Xk.status || "qL" === ek.value ? lk(Xk.value) : Xk
          }
        }
        if ("refinement" === Xk.type) {
          const kk = kk => {
            const ek = Xk.refinement(kk, Sk);
            if (Ck.common.async) return Promise.resolve(ek);
            if (ek instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return kk
          };
          if (!1 === Ck.common.async) {
            const Xk = this._def.schema._parseSync({
              data: Ck.data,
              path: Ck.path,
              parent: Ck
            });
            return "aborted" === Xk.status ? Rk : ("qL" === Xk.status && ek.qL(), kk(Xk.value), {
              status: ek.value,
              value: Xk.value
            })
          }
          return this._def.schema._parseAsync({
            data: Ck.data,
            path: Ck.path,
            parent: Ck
          }).then((Ck => "aborted" === Ck.status ? Rk : ("qL" === Ck.status && ek.qL(), kk(Ck.value).then((() => ({
            status: ek.value,
            value: Ck.value
          }))))))
        }
        if ("transform" === Xk.type) {
          if (!1 === Ck.common.async) {
            const kk = this._def.schema._parseSync({
              data: Ck.data,
              path: Ck.path,
              parent: Ck
            });
            if (!Zk(kk)) return kk;
            const Tk = Xk.transform(kk.value, Sk);
            if (Tk instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: ek.value,
              value: Tk
            }
          }
          return this._def.schema._parseAsync({
            data: Ck.data,
            path: Ck.path,
            parent: Ck
          }).then((kk => Zk(kk) ? Promise.resolve(Xk.transform(kk.value, Sk)).then((kk => ({
            status: ek.value,
            value: kk
          }))) : kk))
        }
        Gk.assertNever(Xk)
      }
    }
    Le.create = (kk, ek, Ck) => new Le({
      schema: kk,
      typeName: Oe.ZodEffects,
      effect: ek,
      ...hk(Ck)
    }), Le.createWithPreprocess = (kk, ek, Ck) => new Le({
      schema: ek,
      effect: {
        type: "preprocess",
        transform: kk
      },
      typeName: Oe.ZodEffects,
      ...hk(Ck)
    });
    class ze extends Dk {
      _parse(kk) {
        return this._getType(kk) === uk.undefined ? pk(void 0) : this._def.innerType._parse(kk)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    ze.create = (kk, ek) => new ze({
      innerType: kk,
      typeName: Oe.ZodOptional,
      ...hk(ek)
    });
    class he extends Dk {
      _parse(kk) {
        return this._getType(kk) === uk.null ? pk(null) : this._def.innerType._parse(kk)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    he.create = (kk, ek) => new he({
      innerType: kk,
      typeName: Oe.ZodNullable,
      ...hk(ek)
    });
    class De extends Dk {
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk);
        let Ck = ek.data;
        return ek.parsedType === uk.undefined && (Ck = this._def.defaultValue()), this._def.innerType._parse({
          data: Ck,
          path: ek.path,
          parent: ek
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    De.create = (kk, ek) => new De({
      innerType: kk,
      typeName: Oe.ZodDefault,
      defaultValue: "function" === typeof ek.default ? ek.default : () => ek.default,
      ...hk(ek)
    });
    class Ee extends Dk {
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk), Ck = {
          ...ek,
          common: {
            ...ek.common,
            issues: []
          }
        }, Xk = this._def.innerType._parse({
          data: Ck.data,
          path: Ck.path,
          parent: {
            ...Ck
          }
        });
        return ak(Xk) ? Xk.then((kk => ({
          status: "valid",
          value: "valid" === kk.status ? kk.value : this._def.catchValue({
            get error() {
              return new Jk(Ck.common.issues)
            },
            input: Ck.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Xk.status ? Xk.value : this._def.catchValue({
            get error() {
              return new Jk(Ck.common.issues)
            },
            input: Ck.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Ee.create = (kk, ek) => new Ee({
      innerType: kk,
      typeName: Oe.ZodCatch,
      catchValue: "function" === typeof ek.catch ? ek.catch : () => ek.catch,
      ...hk(ek)
    });
    class se extends Dk {
      _parse(kk) {
        if (this._getType(kk) !== uk.nan) {
          const ek = this._getOrReturnCtx(kk);
          return yk(ek, {
            code: Qk.invalid_type,
            expected: uk.nan,
            received: ek.parsedType
          }), Rk
        }
        return {
          status: "valid",
          value: kk.data
        }
      }
    }
    se.create = kk => new se({
      typeName: Oe.ZodNaN,
      ...hk(kk)
    });
    const Ie = Symbol("zod_brand");
    class te extends Dk {
      _parse(kk) {
        const {
          ctx: ek
        } = this._processInputParams(kk), Ck = ek.data;
        return this._def.type._parse({
          data: Ck,
          path: ek.path,
          parent: ek
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class We extends Dk {
      _parse(kk) {
        const {
          status: ek,
          ctx: Ck
        } = this._processInputParams(kk);
        if (Ck.common.async) {
          return (async () => {
            const kk = await this._def.in._parseAsync({
              data: Ck.data,
              path: Ck.path,
              parent: Ck
            });
            return "aborted" === kk.status ? Rk : "qL" === kk.status ? (ek.qL(), lk(kk.value)) : this._def.out._parseAsync({
              data: kk.value,
              path: Ck.path,
              parent: Ck
            })
          })()
        } {
          const kk = this._def.in._parseSync({
            data: Ck.data,
            path: Ck.path,
            parent: Ck
          });
          return "aborted" === kk.status ? Rk : "qL" === kk.status ? (ek.qL(), {
            status: "qL",
            value: kk.value
          }) : this._def.out._parseSync({
            data: kk.value,
            path: Ck.path,
            parent: Ck
          })
        }
      }
      static create(kk, ek) {
        return new We({
          in: kk,
          out: ek,
          typeName: Oe.ZodPipeline
        })
      }
    }
    class He extends Dk {
      _parse(kk) {
        const ek = this._def.innerType._parse(kk),
          Ck = kk => (Zk(kk) && (kk.value = Object.freeze(kk.value)), kk);
        return ak(ek) ? ek.then((kk => Ck(kk))) : Ck(ek)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function ve(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ck = arguments.length > 2 ? arguments[2] : void 0;
      return kk ? de.create().superRefine(((Xk, Sk) => {
        var Tk, wk;
        if (!kk(Xk)) {
          const kk = "function" === typeof ek ? ek(Xk) : "string" === typeof ek ? {
              message: ek
            } : ek,
            ik = null === (wk = null !== (Tk = kk.fatal) && void 0 !== Tk ? Tk : Ck) || void 0 === wk || wk,
            Gk = "string" === typeof kk ? {
              message: kk
            } : kk;
          Sk.addIssue({
            code: "custom",
            ...Gk,
            fatal: ik
          })
        }
      })) : de.create()
    }
    He.create = (kk, ek) => new He({
      innerType: kk,
      typeName: Oe.ZodReadonly,
      ...hk(ek)
    });
    const me = {
      object: xe.lazycreate
    };
    var Oe;
    ! function(kk) {
      kk.ZodString = "ZodString", kk.ZodNumber = "ZodNumber", kk.ZodNaN = "ZodNaN", kk.ZodBigInt = "ZodBigInt", kk.ZodBoolean = "ZodBoolean", kk.ZodDate = "ZodDate", kk.ZodSymbol = "ZodSymbol", kk.ZodUndefined = "ZodUndefined", kk.ZodNull = "ZodNull", kk.ZodAny = "ZodAny", kk.ZodUnknown = "ZodUnknown", kk.ZodNever = "ZodNever", kk.ZodVoid = "ZodVoid", kk.ZodArray = "ZodArray", kk.ZodObject = "ZodObject", kk.ZodUnion = "ZodUnion", kk.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", kk.ZodIntersection = "ZodIntersection", kk.ZodTuple = "ZodTuple", kk.ZodRecord = "ZodRecord", kk.ZodMap = "ZodMap", kk.ZodSet = "ZodSet", kk.ZodFunction = "ZodFunction", kk.ZodLazy = "ZodLazy", kk.ZodLiteral = "ZodLiteral", kk.ZodEnum = "ZodEnum", kk.ZodEffects = "ZodEffects", kk.ZodNativeEnum = "ZodNativeEnum", kk.ZodOptional = "ZodOptional", kk.ZodNullable = "ZodNullable", kk.ZodDefault = "ZodDefault", kk.ZodCatch = "ZodCatch", kk.ZodPromise = "ZodPromise", kk.ZodBranded = "ZodBranded", kk.ZodPipeline = "ZodPipeline", kk.ZodReadonly = "ZodReadonly"
    }(Oe || (Oe = {}));
    const ge = Xe.create,
      Ne = oe.create,
      Be = se.create,
      Fe = Te.create,
      kC = we.create,
      eC = ie.create,
      CC = Ge.create,
      XC = Ve.create,
      SC = Ye.create,
      oC = de.create,
      TC = ue.create,
      wC = Ke.create,
      iC = Qe.create,
      GC = Je.create,
      VC = xe.create,
      YC = xe.strictCreate,
      dC = ce.create,
      uC = ye.create,
      KC = Re.create,
      QC = le.create,
      JC = pe.create,
      PC = ne.create,
      xC = fe.create,
      cC = Ze.create,
      AC = ae.create,
      yC = qe.create,
      UC = re.create,
      RC = Me.create,
      lC = je.create,
      pC = Le.create,
      nC = ze.create,
      fC = he.create,
      ZC = Le.createWithPreprocess,
      aC = We.create,
      qC = {
        string: kk => Xe.create({
          ...kk,
          coerce: !0
        }),
        number: kk => oe.create({
          ...kk,
          coerce: !0
        }),
        boolean: kk => we.create({
          ...kk,
          coerce: !0
        }),
        bigint: kk => Te.create({
          ...kk,
          coerce: !0
        }),
        date: kk => ie.create({
          ...kk,
          coerce: !0
        })
      },
      bC = Rk;
    var rC, MC = Object.freeze({
        __proto__: null,
        defaultErrorMap: Pk,
        setErrorMap: function(kk) {
          xk = kk
        },
        getErrorMap: ck,
        makeIssue: Ak,
        EMPTY_PATH: [],
        addIssueToContext: yk,
        ParseStatus: Uk,
        INVALID: Rk,
        DIRTY: lk,
        OK: pk,
        isAborted: nk,
        isDirty: fk,
        isValid: Zk,
        isAsync: ak,
        get util() {
          return Gk
        },
        get objectUtil() {
          return Vk
        },
        ZodParsedType: uk,
        getParsedType: Kk,
        ZodType: Dk,
        datetimeRegex: ee,
        ZodString: Xe,
        ZodNumber: oe,
        ZodBigInt: Te,
        ZodBoolean: we,
        ZodDate: ie,
        ZodSymbol: Ge,
        ZodUndefined: Ve,
        ZodNull: Ye,
        ZodAny: de,
        ZodUnknown: ue,
        ZodNever: Ke,
        ZodVoid: Qe,
        ZodArray: Je,
        ZodObject: xe,
        ZodUnion: ce,
        ZodDiscriminatedUnion: ye,
        ZodIntersection: Re,
        ZodTuple: le,
        ZodRecord: pe,
        ZodMap: ne,
        ZodSet: fe,
        ZodFunction: Ze,
        ZodLazy: ae,
        ZodLiteral: qe,
        ZodEnum: re,
        ZodNativeEnum: Me,
        ZodPromise: je,
        ZodEffects: Le,
        ZodTransformer: Le,
        ZodOptional: ze,
        ZodNullable: he,
        ZodDefault: De,
        ZodCatch: Ee,
        ZodNaN: se,
        BRAND: Ie,
        ZodBranded: te,
        ZodPipeline: We,
        ZodReadonly: He,
        custom: ve,
        Schema: Dk,
        ZodSchema: Dk,
        late: me,
        get ZodFirstPartyTypeKind() {
          return Oe
        },
        coerce: qC,
        any: oC,
        array: GC,
        bigint: Fe,
        boolean: kC,
        date: eC,
        discriminatedUnion: uC,
        effect: pC,
        enum: UC,
        function: cC,
        instanceof: function(kk) {
          return ve((ek => ek instanceof kk), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${kk.name}`
          })
        },
        intersection: KC,
        lazy: AC,
        literal: yC,
        map: PC,
        nan: Be,
        nativeEnum: RC,
        never: wC,
        null: SC,
        nullable: fC,
        number: Ne,
        object: VC,
        oboolean: () => kC().optional(),
        onumber: () => Ne().optional(),
        optional: nC,
        ostring: () => ge().optional(),
        pipeline: aC,
        preprocess: ZC,
        promise: lC,
        record: JC,
        set: xC,
        strictObject: YC,
        string: ge,
        symbol: CC,
        transformer: pC,
        tuple: QC,
        undefined: XC,
        union: dC,
        unknown: TC,
        void: iC,
        NEVER: bC,
        ZodIssueCode: Qk,
        quotelessJson: kk => JSON.stringify(kk, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Jk
      }),
      jC = {
        exports: {}
      };
    var LC = (rC || (rC = 1, function(kk) {
        var ek = function(kk) {
          var Ck = 1e7,
            Xk = 9007199254740992,
            Sk = uk(Xk),
            Tk = "0123456789abcdefghijklmnopqrstuvwxyz",
            wk = "function" === typeof BigInt;

          function ik(kk, ek, Ck, Xk) {
            return "undefined" === typeof kk ? ik[0] : "undefined" === typeof ek || 10 === +ek && !Ck ? Bk(kk) : vk(kk, ek, Ck, Xk)
          }

          function Gk(kk, ek) {
            this.value = kk, this.sign = ek, this.isSmall = !1
          }

          function Vk(kk) {
            this.value = kk, this.sign = kk < 0, this.isSmall = !0
          }

          function Yk(kk) {
            this.value = kk
          }

          function dk(kk) {
            return -Xk < kk && kk < Xk
          }

          function uk(kk) {
            return kk < 1e7 ? [kk] : kk < 1e14 ? [kk % 1e7, Math.floor(kk / 1e7)] : [kk % 1e7, Math.floor(kk / 1e7) % 1e7, Math.floor(kk / 1e14)]
          }

          function Kk(kk) {
            Qk(kk);
            var ek = kk.length;
            if (ek < 4 && bk(kk, Sk) < 0) switch (ek) {
              case 0:
                return 0;
              case 1:
                return kk[0];
              case 2:
                return kk[0] + kk[1] * Ck;
              default:
                return kk[0] + (kk[1] + kk[2] * Ck) * Ck
            }
            return kk
          }

          function Qk(kk) {
            for (var ek = kk.length; 0 === kk[--ek];);
            kk.length = ek + 1
          }

          function Jk(kk) {
            for (var ek = new Array(kk), Ck = -1; ++Ck < kk;) ek[Ck] = 0;
            return ek
          }

          function Pk(kk) {
            return kk > 0 ? Math.floor(kk) : Math.ceil(kk)
          }

          function xk(kk, ek) {
            var Xk, Sk, Tk = kk.length,
              wk = ek.length,
              ik = new Array(Tk),
              Gk = 0,
              Vk = Ck;
            for (Sk = 0; Sk < wk; Sk++) Gk = (Xk = kk[Sk] + ek[Sk] + Gk) >= Vk ? 1 : 0, ik[Sk] = Xk - Gk * Vk;
            for (; Sk < Tk;) Gk = (Xk = kk[Sk] + Gk) === Vk ? 1 : 0, ik[Sk++] = Xk - Gk * Vk;
            return Gk > 0 && ik.push(Gk), ik
          }

          function ck(kk, ek) {
            return kk.length >= ek.length ? xk(kk, ek) : xk(ek, kk)
          }

          function Ak(kk, ek) {
            var Xk, Sk, Tk = kk.length,
              wk = new Array(Tk),
              ik = Ck;
            for (Sk = 0; Sk < Tk; Sk++) Xk = kk[Sk] - ik + ek, ek = Math.floor(Xk / ik), wk[Sk] = Xk - ek * ik, ek += 1;
            for (; ek > 0;) wk[Sk++] = ek % ik, ek = Math.floor(ek / ik);
            return wk
          }

          function yk(kk, ek) {
            var Xk, Sk, Tk = kk.length,
              wk = ek.length,
              ik = new Array(Tk),
              Gk = 0,
              Vk = Ck;
            for (Xk = 0; Xk < wk; Xk++)(Sk = kk[Xk] - Gk - ek[Xk]) < 0 ? (Sk += Vk, Gk = 1) : Gk = 0, ik[Xk] = Sk;
            for (Xk = wk; Xk < Tk; Xk++) {
              if (!((Sk = kk[Xk] - Gk) < 0)) {
                ik[Xk++] = Sk;
                break
              }
              Sk += Vk, ik[Xk] = Sk
            }
            for (; Xk < Tk; Xk++) ik[Xk] = kk[Xk];
            return Qk(ik), ik
          }

          function Uk(kk, ek, Xk) {
            var Sk, Tk, wk = kk.length,
              ik = new Array(wk),
              Yk = -ek,
              dk = Ck;
            for (Sk = 0; Sk < wk; Sk++) Tk = kk[Sk] + Yk, Yk = Math.floor(Tk / dk), Tk %= dk, ik[Sk] = Tk < 0 ? Tk + dk : Tk;
            return "number" === typeof(ik = Kk(ik)) ? (Xk && (ik = -ik), new Vk(ik)) : new Gk(ik, Xk)
          }

          function Rk(kk, ek) {
            var Xk, Sk, Tk, wk, ik = kk.length,
              Gk = ek.length,
              Vk = Jk(ik + Gk),
              Yk = Ck;
            for (Tk = 0; Tk < ik; ++Tk) {
              wk = kk[Tk];
              for (var dk = 0; dk < Gk; ++dk) Xk = wk * ek[dk] + Vk[Tk + dk], Sk = Math.floor(Xk / Yk), Vk[Tk + dk] = Xk - Sk * Yk, Vk[Tk + dk + 1] += Sk
            }
            return Qk(Vk), Vk
          }

          function lk(kk, ek) {
            var Xk, Sk, Tk = kk.length,
              wk = new Array(Tk),
              ik = Ck,
              Gk = 0;
            for (Sk = 0; Sk < Tk; Sk++) Xk = kk[Sk] * ek + Gk, Gk = Math.floor(Xk / ik), wk[Sk] = Xk - Gk * ik;
            for (; Gk > 0;) wk[Sk++] = Gk % ik, Gk = Math.floor(Gk / ik);
            return wk
          }

          function pk(kk, ek) {
            for (var Ck = []; ek-- > 0;) Ck.push(0);
            return Ck.concat(kk)
          }

          function nk(kk, ek) {
            var Ck = Math.max(kk.length, ek.length);
            if (Ck <= 30) return Rk(kk, ek);
            Ck = Math.ceil(Ck / 2);
            var Xk = kk.slice(Ck),
              Sk = kk.slice(0, Ck),
              Tk = ek.slice(Ck),
              wk = ek.slice(0, Ck),
              ik = nk(Sk, wk),
              Gk = nk(Xk, Tk),
              Vk = nk(ck(Sk, Xk), ck(wk, Tk)),
              Yk = ck(ck(ik, pk(yk(yk(Vk, ik), Gk), Ck)), pk(Gk, 2 * Ck));
            return Qk(Yk), Yk
          }

          function fk(kk, ek, Xk) {
            return new Gk(kk < Ck ? lk(ek, kk) : Rk(ek, uk(kk)), Xk)
          }

          function Zk(kk) {
            var ek, Xk, Sk, Tk, wk = kk.length,
              ik = Jk(wk + wk),
              Gk = Ck;
            for (Sk = 0; Sk < wk; Sk++) {
              Xk = 0 - (Tk = kk[Sk]) * Tk;
              for (var Vk = Sk; Vk < wk; Vk++) ek = Tk * kk[Vk] * 2 + ik[Sk + Vk] + Xk, Xk = Math.floor(ek / Gk), ik[Sk + Vk] = ek - Xk * Gk;
              ik[Sk + wk] = Xk
            }
            return Qk(ik), ik
          }

          function ak(kk, ek) {
            var Xk, Sk, Tk, wk, ik = kk.length,
              Gk = Jk(ik),
              Vk = Ck;
            for (Tk = 0, Xk = ik - 1; Xk >= 0; --Xk) Tk = (wk = Tk * Vk + kk[Xk]) - (Sk = Pk(wk / ek)) * ek, Gk[Xk] = 0 | Sk;
            return [Gk, 0 | Tk]
          }

          function qk(kk, ek) {
            var Xk, Sk = Bk(ek);
            if (wk) return [new Yk(kk.value / Sk.value), new Yk(kk.value % Sk.value)];
            var Tk, dk = kk.value,
              xk = Sk.value;
            if (0 === xk) throw new Error("Cannot divide by zero");
            if (kk.isSmall) return Sk.isSmall ? [new Vk(Pk(dk / xk)), new Vk(dk % xk)] : [ik[0], kk];
            if (Sk.isSmall) {
              if (1 === xk) return [kk, ik[0]];
              if (-1 == xk) return [kk.negate(), ik[0]];
              var ck = Math.abs(xk);
              if (ck < Ck) {
                Tk = Kk((Xk = ak(dk, ck))[0]);
                var Ak = Xk[1];
                return kk.sign && (Ak = -Ak), "number" === typeof Tk ? (kk.sign !== Sk.sign && (Tk = -Tk), [new Vk(Tk), new Vk(Ak)]) : [new Gk(Tk, kk.sign !== Sk.sign), new Vk(Ak)]
              }
              xk = uk(ck)
            }
            var Uk = bk(dk, xk);
            if (-1 === Uk) return [ik[0], kk];
            if (0 === Uk) return [ik[kk.sign === Sk.sign ? 1 : -1], ik[0]];
            Xk = dk.length + xk.length <= 200 ? function(kk, ek) {
              var Xk, Sk, Tk, wk, ik, Gk, Vk, Yk = kk.length,
                dk = ek.length,
                uk = Ck,
                Qk = Jk(ek.length),
                Pk = ek[dk - 1],
                xk = Math.ceil(uk / (2 * Pk)),
                ck = lk(kk, xk),
                Ak = lk(ek, xk);
              for (ck.length <= Yk && ck.push(0), Ak.push(0), Pk = Ak[dk - 1], Sk = Yk - dk; Sk >= 0; Sk--) {
                for (Xk = uk - 1, ck[Sk + dk] !== Pk && (Xk = Math.floor((ck[Sk + dk] * uk + ck[Sk + dk - 1]) / Pk)), Tk = 0, wk = 0, Gk = Ak.length, ik = 0; ik < Gk; ik++) Tk += Xk * Ak[ik], Vk = Math.floor(Tk / uk), wk += ck[Sk + ik] - (Tk - Vk * uk), Tk = Vk, wk < 0 ? (ck[Sk + ik] = wk + uk, wk = -1) : (ck[Sk + ik] = wk, wk = 0);
                for (; 0 !== wk;) {
                  for (Xk -= 1, Tk = 0, ik = 0; ik < Gk; ik++)(Tk += ck[Sk + ik] - uk + Ak[ik]) < 0 ? (ck[Sk + ik] = Tk + uk, Tk = 0) : (ck[Sk + ik] = Tk, Tk = 1);
                  wk += Tk
                }
                Qk[Sk] = Xk
              }
              return ck = ak(ck, xk)[0], [Kk(Qk), Kk(ck)]
            }(dk, xk) : function(kk, ek) {
              for (var Xk, Sk, Tk, wk, ik, Gk = kk.length, Vk = ek.length, Yk = [], dk = [], uk = Ck; Gk;)
                if (dk.unshift(kk[--Gk]), Qk(dk), bk(dk, ek) < 0) Yk.push(0);
                else {
                  Tk = dk[(Sk = dk.length) - 1] * uk + dk[Sk - 2], wk = ek[Vk - 1] * uk + ek[Vk - 2], Sk > Vk && (Tk = (Tk + 1) * uk), Xk = Math.ceil(Tk / wk);
                  do {
                    if (bk(ik = lk(ek, Xk), dk) <= 0) break;
                    Xk--
                  } while (Xk);
                  Yk.push(Xk), dk = yk(dk, ik)
                } return Yk.reverse(), [Kk(Yk), Kk(dk)]
            }(dk, xk), Tk = Xk[0];
            var Rk = kk.sign !== Sk.sign,
              pk = Xk[1],
              nk = kk.sign;
            return "number" === typeof Tk ? (Rk && (Tk = -Tk), Tk = new Vk(Tk)) : Tk = new Gk(Tk, Rk), "number" === typeof pk ? (nk && (pk = -pk), pk = new Vk(pk)) : pk = new Gk(pk, nk), [Tk, pk]
          }

          function bk(kk, ek) {
            if (kk.length !== ek.length) return kk.length > ek.length ? 1 : -1;
            for (var Ck = kk.length - 1; Ck >= 0; Ck--)
              if (kk[Ck] !== ek[Ck]) return kk[Ck] > ek[Ck] ? 1 : -1;
            return 0
          }

          function rk(kk) {
            var ek = kk.abs();
            return !ek.isUnit() && (!!(ek.equals(2) || ek.equals(3) || ek.equals(5)) || !(ek.isEven() || ek.isDivisibleBy(3) || ek.isDivisibleBy(5)) && (!!ek.lesser(49) || void 0))
          }

          function Mk(kk, Ck) {
            for (var Xk, Sk, Tk, wk = kk.prev(), ik = wk, Gk = 0; ik.isEven();) ik = ik.divide(2), Gk++;
            kk: for (Sk = 0; Sk < Ck.length; Sk++)
              if (!kk.lesser(Ck[Sk]) && !(Tk = ek(Ck[Sk]).modPow(ik, kk)).isUnit() && !Tk.equals(wk)) {
                for (Xk = Gk - 1; 0 != Xk; Xk--) {
                  if ((Tk = Tk.square().mod(kk)).isUnit()) return !1;
                  if (Tk.equals(wk)) continue kk
                }
                return !1
              }
            return !0
          }
          Gk.prototype = Object.create(ik.prototype), Vk.prototype = Object.create(ik.prototype), Yk.prototype = Object.create(ik.prototype), Gk.prototype.add = function(kk) {
            var ek = Bk(kk);
            if (this.sign !== ek.sign) return this.subtract(ek.negate());
            var Ck = this.value,
              Xk = ek.value;
            return ek.isSmall ? new Gk(Ak(Ck, Math.abs(Xk)), this.sign) : new Gk(ck(Ck, Xk), this.sign)
          }, Gk.prototype.plus = Gk.prototype.add, Vk.prototype.add = function(kk) {
            var ek = Bk(kk),
              Ck = this.value;
            if (Ck < 0 !== ek.sign) return this.subtract(ek.negate());
            var Xk = ek.value;
            if (ek.isSmall) {
              if (dk(Ck + Xk)) return new Vk(Ck + Xk);
              Xk = uk(Math.abs(Xk))
            }
            return new Gk(Ak(Xk, Math.abs(Ck)), Ck < 0)
          }, Vk.prototype.plus = Vk.prototype.add, Yk.prototype.add = function(kk) {
            return new Yk(this.value + Bk(kk).value)
          }, Yk.prototype.plus = Yk.prototype.add, Gk.prototype.subtract = function(kk) {
            var ek = Bk(kk);
            if (this.sign !== ek.sign) return this.add(ek.negate());
            var Ck = this.value,
              Xk = ek.value;
            return ek.isSmall ? Uk(Ck, Math.abs(Xk), this.sign) : function(kk, ek, Ck) {
              var Xk;
              return bk(kk, ek) >= 0 ? Xk = yk(kk, ek) : (Xk = yk(ek, kk), Ck = !Ck), "number" === typeof(Xk = Kk(Xk)) ? (Ck && (Xk = -Xk), new Vk(Xk)) : new Gk(Xk, Ck)
            }(Ck, Xk, this.sign)
          }, Gk.prototype.minus = Gk.prototype.subtract, Vk.prototype.subtract = function(kk) {
            var ek = Bk(kk),
              Ck = this.value;
            if (Ck < 0 !== ek.sign) return this.add(ek.negate());
            var Xk = ek.value;
            return ek.isSmall ? new Vk(Ck - Xk) : Uk(Xk, Math.abs(Ck), Ck >= 0)
          }, Vk.prototype.minus = Vk.prototype.subtract, Yk.prototype.subtract = function(kk) {
            return new Yk(this.value - Bk(kk).value)
          }, Yk.prototype.minus = Yk.prototype.subtract, Gk.prototype.negate = function() {
            return new Gk(this.value, !this.sign)
          }, Vk.prototype.negate = function() {
            var kk = this.sign,
              ek = new Vk(-this.value);
            return ek.sign = !kk, ek
          }, Yk.prototype.negate = function() {
            return new Yk(-this.value)
          }, Gk.prototype.abs = function() {
            return new Gk(this.value, !1)
          }, Vk.prototype.abs = function() {
            return new Vk(Math.abs(this.value))
          }, Yk.prototype.abs = function() {
            return new Yk(this.value >= 0 ? this.value : -this.value)
          }, Gk.prototype.multiply = function(kk) {
            var ek, Xk, Sk, Tk = Bk(kk),
              wk = this.value,
              Vk = Tk.value,
              Yk = this.sign !== Tk.sign;
            if (Tk.isSmall) {
              if (0 === Vk) return ik[0];
              if (1 === Vk) return this;
              if (-1 === Vk) return this.negate();
              if ((ek = Math.abs(Vk)) < Ck) return new Gk(lk(wk, ek), Yk);
              Vk = uk(ek)
            }
            return Xk = wk.length, Sk = Vk.length, new Gk(-.012 * Xk - .012 * Sk + 15e-6 * Xk * Sk > 0 ? nk(wk, Vk) : Rk(wk, Vk), Yk)
          }, Gk.prototype.times = Gk.prototype.multiply, Vk.prototype._multiplyBySmall = function(kk) {
            return dk(kk.value * this.value) ? new Vk(kk.value * this.value) : fk(Math.abs(kk.value), uk(Math.abs(this.value)), this.sign !== kk.sign)
          }, Gk.prototype._multiplyBySmall = function(kk) {
            return 0 === kk.value ? ik[0] : 1 === kk.value ? this : -1 === kk.value ? this.negate() : fk(Math.abs(kk.value), this.value, this.sign !== kk.sign)
          }, Vk.prototype.multiply = function(kk) {
            return Bk(kk)._multiplyBySmall(this)
          }, Vk.prototype.times = Vk.prototype.multiply, Yk.prototype.multiply = function(kk) {
            return new Yk(this.value * Bk(kk).value)
          }, Yk.prototype.times = Yk.prototype.multiply, Gk.prototype.square = function() {
            return new Gk(Zk(this.value), !1)
          }, Vk.prototype.square = function() {
            var kk = this.value * this.value;
            return dk(kk) ? new Vk(kk) : new Gk(Zk(uk(Math.abs(this.value))), !1)
          }, Yk.prototype.square = function(kk) {
            return new Yk(this.value * this.value)
          }, Gk.prototype.divmod = function(kk) {
            var ek = qk(this, kk);
            return {
              quotient: ek[0],
              remainder: ek[1]
            }
          }, Yk.prototype.divmod = Vk.prototype.divmod = Gk.prototype.divmod, Gk.prototype.divide = function(kk) {
            return qk(this, kk)[0]
          }, Yk.prototype.over = Yk.prototype.divide = function(kk) {
            return new Yk(this.value / Bk(kk).value)
          }, Vk.prototype.over = Vk.prototype.divide = Gk.prototype.over = Gk.prototype.divide, Gk.prototype.mod = function(kk) {
            return qk(this, kk)[1]
          }, Yk.prototype.mod = Yk.prototype.remainder = function(kk) {
            return new Yk(this.value % Bk(kk).value)
          }, Vk.prototype.remainder = Vk.prototype.mod = Gk.prototype.remainder = Gk.prototype.mod, Gk.prototype.pow = function(kk) {
            var ek, Ck, Xk, Sk = Bk(kk),
              Tk = this.value,
              wk = Sk.value;
            if (0 === wk) return ik[1];
            if (0 === Tk) return ik[0];
            if (1 === Tk) return ik[1];
            if (-1 === Tk) return Sk.isEven() ? ik[1] : ik[-1];
            if (Sk.sign) return ik[0];
            if (!Sk.isSmall) throw new Error("The exponent " + Sk.toString() + " is too large.");
            if (this.isSmall && dk(ek = Math.pow(Tk, wk))) return new Vk(Pk(ek));
            for (Ck = this, Xk = ik[1]; !0 & wk && (Xk = Xk.times(Ck), --wk), 0 !== wk;) wk /= 2, Ck = Ck.square();
            return Xk
          }, Vk.prototype.pow = Gk.prototype.pow, Yk.prototype.pow = function(kk) {
            var ek = Bk(kk),
              Ck = this.value,
              Xk = ek.value,
              Sk = BigInt(0),
              Tk = BigInt(1),
              wk = BigInt(2);
            if (Xk === Sk) return ik[1];
            if (Ck === Sk) return ik[0];
            if (Ck === Tk) return ik[1];
            if (Ck === BigInt(-1)) return ek.isEven() ? ik[1] : ik[-1];
            if (ek.isNegative()) return new Yk(Sk);
            for (var Gk = this, Vk = ik[1];
              (Xk & Tk) === Tk && (Vk = Vk.times(Gk), --Xk), Xk !== Sk;) Xk /= wk, Gk = Gk.square();
            return Vk
          }, Gk.prototype.modPow = function(kk, ek) {
            if (kk = Bk(kk), (ek = Bk(ek)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Ck = ik[1],
              Xk = this.mod(ek);
            for (kk.isNegative() && (kk = kk.multiply(ik[-1]), Xk = Xk.modInv(ek)); kk.isPositive();) {
              if (Xk.isZero()) return ik[0];
              kk.isOdd() && (Ck = Ck.multiply(Xk).mod(ek)), kk = kk.divide(2), Xk = Xk.square().mod(ek)
            }
            return Ck
          }, Yk.prototype.modPow = Vk.prototype.modPow = Gk.prototype.modPow, Gk.prototype.compareAbs = function(kk) {
            var ek = Bk(kk),
              Ck = this.value,
              Xk = ek.value;
            return ek.isSmall ? 1 : bk(Ck, Xk)
          }, Vk.prototype.compareAbs = function(kk) {
            var ek = Bk(kk),
              Ck = Math.abs(this.value),
              Xk = ek.value;
            return ek.isSmall ? Ck === (Xk = Math.abs(Xk)) ? 0 : Ck > Xk ? 1 : -1 : -1
          }, Yk.prototype.compareAbs = function(kk) {
            var ek = this.value,
              Ck = Bk(kk).value;
            return (ek = ek >= 0 ? ek : -ek) === (Ck = Ck >= 0 ? Ck : -Ck) ? 0 : ek > Ck ? 1 : -1
          }, Gk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var ek = Bk(kk),
              Ck = this.value,
              Xk = ek.value;
            return this.sign !== ek.sign ? ek.sign ? 1 : -1 : ek.isSmall ? this.sign ? -1 : 1 : bk(Ck, Xk) * (this.sign ? -1 : 1)
          }, Gk.prototype.compareTo = Gk.prototype.compare, Vk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var ek = Bk(kk),
              Ck = this.value,
              Xk = ek.value;
            return ek.isSmall ? Ck == Xk ? 0 : Ck > Xk ? 1 : -1 : Ck < 0 !== ek.sign ? Ck < 0 ? -1 : 1 : Ck < 0 ? 1 : -1
          }, Vk.prototype.compareTo = Vk.prototype.compare, Yk.prototype.compare = function(kk) {
            if (kk === 1 / 0) return -1;
            if (kk === -1 / 0) return 1;
            var ek = this.value,
              Ck = Bk(kk).value;
            return ek === Ck ? 0 : ek > Ck ? 1 : -1
          }, Yk.prototype.compareTo = Yk.prototype.compare, Gk.prototype.equals = function(kk) {
            return 0 === this.compare(kk)
          }, Yk.prototype.eq = Yk.prototype.equals = Vk.prototype.eq = Vk.prototype.equals = Gk.prototype.eq = Gk.prototype.equals, Gk.prototype.notEquals = function(kk) {
            return 0 !== this.compare(kk)
          }, Yk.prototype.neq = Yk.prototype.notEquals = Vk.prototype.neq = Vk.prototype.notEquals = Gk.prototype.neq = Gk.prototype.notEquals, Gk.prototype.greater = function(kk) {
            return this.compare(kk) > 0
          }, Yk.prototype.gt = Yk.prototype.greater = Vk.prototype.gt = Vk.prototype.greater = Gk.prototype.gt = Gk.prototype.greater, Gk.prototype.lesser = function(kk) {
            return this.compare(kk) < 0
          }, Yk.prototype.lt = Yk.prototype.lesser = Vk.prototype.lt = Vk.prototype.lesser = Gk.prototype.lt = Gk.prototype.lesser, Gk.prototype.greaterOrEquals = function(kk) {
            return this.compare(kk) >= 0
          }, Yk.prototype.geq = Yk.prototype.greaterOrEquals = Vk.prototype.geq = Vk.prototype.greaterOrEquals = Gk.prototype.geq = Gk.prototype.greaterOrEquals, Gk.prototype.lesserOrEquals = function(kk) {
            return this.compare(kk) <= 0
          }, Yk.prototype.leq = Yk.prototype.lesserOrEquals = Vk.prototype.leq = Vk.prototype.lesserOrEquals = Gk.prototype.leq = Gk.prototype.lesserOrEquals, Gk.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Vk.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Yk.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Gk.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Vk.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Yk.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Gk.prototype.isPositive = function() {
            return !this.sign
          }, Vk.prototype.isPositive = function() {
            return this.value > 0
          }, Yk.prototype.isPositive = Vk.prototype.isPositive, Gk.prototype.isNegative = function() {
            return this.sign
          }, Vk.prototype.isNegative = function() {
            return this.value < 0
          }, Yk.prototype.isNegative = Vk.prototype.isNegative, Gk.prototype.isUnit = function() {
            return !1
          }, Vk.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Yk.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Gk.prototype.isZero = function() {
            return !1
          }, Vk.prototype.isZero = function() {
            return 0 === this.value
          }, Yk.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Gk.prototype.isDivisibleBy = function(kk) {
            var ek = Bk(kk);
            return !ek.isZero() && (!!ek.isUnit() || (0 === ek.compareAbs(2) ? this.isEven() : this.mod(ek).isZero()))
          }, Yk.prototype.isDivisibleBy = Vk.prototype.isDivisibleBy = Gk.prototype.isDivisibleBy, Gk.prototype.isPrime = function(Ck) {
            var Xk = rk(this);
            if (Xk !== kk) return Xk;
            var Sk = this.abs(),
              Tk = Sk.bitLength();
            if (Tk <= 64) return Mk(Sk, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var wk = Math.log(2) * Tk.toJSNumber(), ik = Math.ceil(!0 === Ck ? 2 * Math.pow(wk, 2) : wk), Gk = [], Vk = 0; Vk < ik; Vk++) Gk.push(ek(Vk + 2));
            return Mk(Sk, Gk)
          }, Yk.prototype.isPrime = Vk.prototype.isPrime = Gk.prototype.isPrime, Gk.prototype.isProbablePrime = function(Ck, Xk) {
            var Sk = rk(this);
            if (Sk !== kk) return Sk;
            for (var Tk = this.abs(), wk = Ck === kk ? 5 : Ck, ik = [], Gk = 0; Gk < wk; Gk++) ik.push(ek.randBetween(2, Tk.minus(2), Xk));
            return Mk(Tk, ik)
          }, Yk.prototype.isProbablePrime = Vk.prototype.isProbablePrime = Gk.prototype.isProbablePrime, Gk.prototype.modInv = function(kk) {
            for (var Ck, Xk, Sk, Tk = ek.zero, wk = ek.one, ik = Bk(kk), Gk = this.abs(); !Gk.isZero();) Ck = ik.divide(Gk), Xk = Tk, Sk = ik, Tk = wk, ik = Gk, wk = Xk.subtract(Ck.multiply(wk)), Gk = Sk.subtract(Ck.multiply(Gk));
            if (!ik.isUnit()) throw new Error(this.toString() + " and " + kk.toString() + " are not co-prime");
            return -1 === Tk.compare(0) && (Tk = Tk.add(kk)), this.isNegative() ? Tk.negate() : Tk
          }, Yk.prototype.modInv = Vk.prototype.modInv = Gk.prototype.modInv, Gk.prototype.next = function() {
            var kk = this.value;
            return this.sign ? Uk(kk, 1, this.sign) : new Gk(Ak(kk, 1), this.sign)
          }, Vk.prototype.next = function() {
            var kk = this.value;
            return kk + 1 < Xk ? new Vk(kk + 1) : new Gk(Sk, !1)
          }, Yk.prototype.next = function() {
            return new Yk(this.value + BigInt(1))
          }, Gk.prototype.prev = function() {
            var kk = this.value;
            return this.sign ? new Gk(Ak(kk, 1), !0) : Uk(kk, 1, this.sign)
          }, Vk.prototype.prev = function() {
            var kk = this.value;
            return kk - 1 > -Xk ? new Vk(kk - 1) : new Gk(Sk, !0)
          }, Yk.prototype.prev = function() {
            return new Yk(this.value - BigInt(1))
          };
          for (var jk = [1]; 2 * jk[jk.length - 1] <= Ck;) jk.push(2 * jk[jk.length - 1]);
          var Lk = jk.length,
            zk = jk[Lk - 1];

          function hk(kk) {
            return Math.abs(kk) <= Ck
          }

          function Dk(kk, Ck, Xk) {
            Ck = Bk(Ck);
            for (var Sk = kk.isNegative(), Tk = Ck.isNegative(), wk = Sk ? kk.not() : kk, ik = Tk ? Ck.not() : Ck, Gk = 0, Vk = 0, Yk = null, dk = null, uk = []; !wk.isZero() || !ik.isZero();) Gk = (Yk = qk(wk, zk))[1].toJSNumber(), Sk && (Gk = zk - 1 - Gk), Vk = (dk = qk(ik, zk))[1].toJSNumber(), Tk && (Vk = zk - 1 - Vk), wk = Yk[0], ik = dk[0], uk.push(Xk(Gk, Vk));
            for (var Kk = 0 !== Xk(Sk ? 1 : 0, Tk ? 1 : 0) ? ek(-1) : ek(0), Qk = uk.length - 1; Qk >= 0; Qk -= 1) Kk = Kk.multiply(zk).add(ek(uk[Qk]));
            return Kk
          }
          Gk.prototype.shiftLeft = function(kk) {
            var ek = Bk(kk).toJSNumber();
            if (!hk(ek)) throw new Error(String(ek) + " is too large for shifting.");
            if (ek < 0) return this.shiftRight(-ek);
            var Ck = this;
            if (Ck.isZero()) return Ck;
            for (; ek >= Lk;) Ck = Ck.multiply(zk), ek -= Lk - 1;
            return Ck.multiply(jk[ek])
          }, Yk.prototype.shiftLeft = Vk.prototype.shiftLeft = Gk.prototype.shiftLeft, Gk.prototype.shiftRight = function(kk) {
            var ek, Ck = Bk(kk).toJSNumber();
            if (!hk(Ck)) throw new Error(String(Ck) + " is too large for shifting.");
            if (Ck < 0) return this.shiftLeft(-Ck);
            for (var Xk = this; Ck >= Lk;) {
              if (Xk.isZero() || Xk.isNegative() && Xk.isUnit()) return Xk;
              Xk = (ek = qk(Xk, zk))[1].isNegative() ? ek[0].prev() : ek[0], Ck -= Lk - 1
            }
            return (ek = qk(Xk, jk[Ck]))[1].isNegative() ? ek[0].prev() : ek[0]
          }, Yk.prototype.shiftRight = Vk.prototype.shiftRight = Gk.prototype.shiftRight, Gk.prototype.not = function() {
            return this.negate().prev()
          }, Yk.prototype.not = Vk.prototype.not = Gk.prototype.not, Gk.prototype.and = function(kk) {
            return Dk(this, kk, (function(kk, ek) {
              return kk & ek
            }))
          }, Yk.prototype.and = Vk.prototype.and = Gk.prototype.and, Gk.prototype.or = function(kk) {
            return Dk(this, kk, (function(kk, ek) {
              return kk | ek
            }))
          }, Yk.prototype.or = Vk.prototype.or = Gk.prototype.or, Gk.prototype.xor = function(kk) {
            return Dk(this, kk, (function(kk, ek) {
              return kk ^ ek
            }))
          }, Yk.prototype.xor = Vk.prototype.xor = Gk.prototype.xor;
          var Ek = 1 << 30;

          function sk(kk) {
            var ek = kk.value,
              Xk = "number" === typeof ek ? ek | Ek : "bigint" === typeof ek ? ek | BigInt(Ek) : ek[0] + ek[1] * Ck | 1073758208;
            return Xk & -Xk
          }

          function Ik(kk, Ck) {
            if (Ck.compareTo(kk) <= 0) {
              var Xk = Ik(kk, Ck.square(Ck)),
                Sk = Xk.p,
                Tk = Xk.e,
                wk = Sk.multiply(Ck);
              return wk.compareTo(kk) <= 0 ? {
                p: wk,
                e: 2 * Tk + 1
              } : {
                p: Sk,
                e: 2 * Tk
              }
            }
            return {
              p: ek(1),
              e: 0
            }
          }

          function tk(kk, ek) {
            return kk = Bk(kk), ek = Bk(ek), kk.greater(ek) ? kk : ek
          }

          function Wk(kk, ek) {
            return kk = Bk(kk), ek = Bk(ek), kk.lesser(ek) ? kk : ek
          }

          function Hk(kk, ek) {
            if (kk = Bk(kk).abs(), ek = Bk(ek).abs(), kk.equals(ek)) return kk;
            if (kk.isZero()) return ek;
            if (ek.isZero()) return kk;
            for (var Ck, Xk, Sk = ik[1]; kk.isEven() && ek.isEven();) Ck = Wk(sk(kk), sk(ek)), kk = kk.divide(Ck), ek = ek.divide(Ck), Sk = Sk.multiply(Ck);
            for (; kk.isEven();) kk = kk.divide(sk(kk));
            do {
              for (; ek.isEven();) ek = ek.divide(sk(ek));
              kk.greater(ek) && (Xk = ek, ek = kk, kk = Xk), ek = ek.subtract(kk)
            } while (!ek.isZero());
            return Sk.isUnit() ? kk : kk.multiply(Sk)
          }
          Gk.prototype.bitLength = function() {
            var kk = this;
            return kk.compareTo(ek(0)) < 0 && (kk = kk.negate().subtract(ek(1))), 0 === kk.compareTo(ek(0)) ? ek(0) : ek(Ik(kk, ek(2)).e).add(ek(1))
          }, Yk.prototype.bitLength = Vk.prototype.bitLength = Gk.prototype.bitLength;
          var vk = function(kk, ek, Ck, Xk) {
            Ck = Ck || Tk, kk = String(kk), Xk || (kk = kk.toLowerCase(), Ck = Ck.toLowerCase());
            var Sk, wk = kk.length,
              ik = Math.abs(ek),
              Gk = {};
            for (Sk = 0; Sk < Ck.length; Sk++) Gk[Ck[Sk]] = Sk;
            for (Sk = 0; Sk < wk; Sk++)
              if ("-" !== (dk = kk[Sk]) && dk in Gk && Gk[dk] >= ik) {
                if ("1" === dk && 1 === ik) continue;
                throw new Error(dk + " is not a valid digit in base " + ek + ".")
              } ek = Bk(ek);
            var Vk = [],
              Yk = "-" === kk[0];
            for (Sk = Yk ? 1 : 0; Sk < kk.length; Sk++) {
              var dk;
              if ((dk = kk[Sk]) in Gk) Vk.push(Bk(Gk[dk]));
              else {
                if ("<" !== dk) throw new Error(dk + " is not a valid character");
                var uk = Sk;
                do {
                  Sk++
                } while (">" !== kk[Sk] && Sk < kk.length);
                Vk.push(Bk(kk.slice(uk + 1, Sk)))
              }
            }
            return mk(Vk, ek, Yk)
          };

          function mk(kk, ek, Ck) {
            var Xk, Sk = ik[0],
              Tk = ik[1];
            for (Xk = kk.length - 1; Xk >= 0; Xk--) Sk = Sk.add(kk[Xk].times(Tk)), Tk = Tk.times(ek);
            return Ck ? Sk.negate() : Sk
          }

          function Ok(kk, Ck) {
            if ((Ck = ek(Ck)).isZero()) {
              if (kk.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Ck.equals(-1)) {
              if (kk.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (kk.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-kk.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Xk = Array.apply(null, Array(kk.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Xk.unshift([1]), {
                value: [].concat.apply([], Xk),
                isNegative: !1
              }
            }
            var Sk = !1;
            if (kk.isNegative() && Ck.isPositive() && (Sk = !0, kk = kk.abs()), Ck.isUnit()) return kk.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(kk.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Sk
            };
            for (var Tk, wk = [], ik = kk; ik.isNegative() || ik.compareAbs(Ck) >= 0;) {
              Tk = ik.divmod(Ck), ik = Tk.quotient;
              var Gk = Tk.remainder;
              Gk.isNegative() && (Gk = Ck.minus(Gk).abs(), ik = ik.next()), wk.push(Gk.toJSNumber())
            }
            return wk.push(ik.toJSNumber()), {
              value: wk.reverse(),
              isNegative: Sk
            }
          }

          function gk(kk, ek, Ck) {
            var Xk = Ok(kk, ek);
            return (Xk.isNegative ? "-" : "") + Xk.value.map((function(kk) {
              return function(kk, ek) {
                return kk < (ek = ek || Tk).length ? ek[kk] : "<" + kk + ">"
              }(kk, Ck)
            })).join("")
          }

          function Nk(kk) {
            if (dk(+kk)) {
              var ek = +kk;
              if (ek === Pk(ek)) return wk ? new Yk(BigInt(ek)) : new Vk(ek);
              throw new Error("Invalid integer: " + kk)
            }
            var Ck = "-" === kk[0];
            Ck && (kk = kk.slice(1));
            var Xk = kk.split(/e/i);
            if (Xk.length > 2) throw new Error("Invalid integer: " + Xk.join("e"));
            if (2 === Xk.length) {
              var Sk = Xk[1];
              if ("+" === Sk[0] && (Sk = Sk.slice(1)), (Sk = +Sk) !== Pk(Sk) || !dk(Sk)) throw new Error("Invalid integer: " + Sk + " is not a valid exponent.");
              var Tk = Xk[0],
                ik = Tk.indexOf(".");
              if (ik >= 0 && (Sk -= Tk.length - ik - 1, Tk = Tk.slice(0, ik) + Tk.slice(ik + 1)), Sk < 0) throw new Error("Cannot include negative exponent part for integers");
              kk = Tk += new Array(Sk + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(kk)) throw new Error("Invalid integer: " + kk);
            if (wk) return new Yk(BigInt(Ck ? "-" + kk : kk));
            for (var uk = [], Kk = kk.length, Jk = Kk - 7; Kk > 0;) uk.push(+kk.slice(Jk, Kk)), (Jk -= 7) < 0 && (Jk = 0), Kk -= 7;
            return Qk(uk), new Gk(uk, Ck)
          }

          function Bk(kk) {
            return "number" === typeof kk ? function(kk) {
              if (wk) return new Yk(BigInt(kk));
              if (dk(kk)) {
                if (kk !== Pk(kk)) throw new Error(kk + " is not an integer.");
                return new Vk(kk)
              }
              return Nk(kk.toString())
            }(kk) : "string" === typeof kk ? Nk(kk) : "bigint" === typeof kk ? new Yk(kk) : kk
          }
          Gk.prototype.toArray = function(kk) {
            return Ok(this, kk)
          }, Vk.prototype.toArray = function(kk) {
            return Ok(this, kk)
          }, Yk.prototype.toArray = function(kk) {
            return Ok(this, kk)
          }, Gk.prototype.toString = function(ek, Ck) {
            if (ek === kk && (ek = 10), 10 !== ek || Ck) return gk(this, ek, Ck);
            for (var Xk, Sk = this.value, Tk = Sk.length, wk = String(Sk[--Tk]); --Tk >= 0;) Xk = String(Sk[Tk]), wk += "0000000".slice(Xk.length) + Xk;
            return (this.sign ? "-" : "") + wk
          }, Vk.prototype.toString = function(ek, Ck) {
            return ek === kk && (ek = 10), 10 != ek || Ck ? gk(this, ek, Ck) : String(this.value)
          }, Yk.prototype.toString = Vk.prototype.toString, Yk.prototype.toJSON = Gk.prototype.toJSON = Vk.prototype.toJSON = function() {
            return this.toString()
          }, Gk.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Gk.prototype.toJSNumber = Gk.prototype.valueOf, Vk.prototype.valueOf = function() {
            return this.value
          }, Vk.prototype.toJSNumber = Vk.prototype.valueOf, Yk.prototype.valueOf = Yk.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Fk = 0; Fk < 1e3; Fk++) ik[Fk] = Bk(Fk), Fk > 0 && (ik[-Fk] = Bk(-Fk));
          return ik.one = ik[1], ik.zero = ik[0], ik.minusOne = ik[-1], ik.max = tk, ik.min = Wk, ik.gcd = Hk, ik.lcm = function(kk, ek) {
            return kk = Bk(kk).abs(), ek = Bk(ek).abs(), kk.divide(Hk(kk, ek)).multiply(ek)
          }, ik.isInstance = function(kk) {
            return kk instanceof Gk || kk instanceof Vk || kk instanceof Yk
          }, ik.randBetween = function(kk, ek, Xk) {
            kk = Bk(kk), ek = Bk(ek);
            var Sk = Xk || Math.random,
              Tk = Wk(kk, ek),
              wk = tk(kk, ek).subtract(Tk).add(1);
            if (wk.isSmall) return Tk.add(Math.floor(Sk() * wk));
            for (var Gk = Ok(wk, Ck).value, Vk = [], Yk = !0, dk = 0; dk < Gk.length; dk++) {
              var uk = Yk ? Gk[dk] + (dk + 1 < Gk.length ? Gk[dk + 1] / Ck : 0) : Ck,
                Kk = Pk(Sk() * uk);
              Vk.push(Kk), Kk < Gk[dk] && (Yk = !1)
            }
            return Tk.add(ik.fromArray(Vk, Ck, !1))
          }, ik.fromArray = function(kk, ek, Ck) {
            return mk(kk.map(Bk), Bk(ek || 10), Ck)
          }, ik
        }();
        kk.hasOwnProperty("exports") && (kk.exports = ek)
      }(jC)), jC.exports),
      zC = Tk(LC);

    function hC(kk, ek, Ck) {
      let Xk = 0;
      for (let Sk = 0; Sk < Ck; Sk++) {
        const Ck = kk[ek + Sk];
        if (void 0 === Ck) break;
        Xk += Ck * 16 ** Sk
      }
      return Xk
    }

    function DC(kk) {
      const ek = [];
      for (let Ck = 0; Ck < kk.length; Ck++) {
        let Xk = Number(kk[Ck]);
        for (let kk = 0; Xk || kk < ek.length; kk++) Xk += 10 * (ek[kk] || 0), ek[kk] = Xk % 16, Xk = (Xk - ek[kk]) / 16
      }
      return ek
    }
    class EC {
      static fromString(kk) {
        return new EC(function(kk) {
          const ek = DC(kk),
            Ck = Array(4);
          for (let Xk = 0; Xk < 4; Xk++) Ck[3 - Xk] = hC(ek, 4 * Xk, 4);
          return Ck
        }(kk), kk)
      }
      static fromBit(kk) {
        const ek = Array(4),
          Ck = Math.floor(kk / 16);
        for (let Xk = 0; Xk < 4; Xk++) ek[3 - Xk] = Xk === Ck ? 1 << kk - 16 * Ck : 0;
        return new EC(ek)
      }
      constructor(kk, ek) {
        this.parts = kk, this.str = ek
      }
      and(kk) {
        let {
          parts: ek
        } = kk;
        return new EC(this.parts.map(((kk, Ck) => kk & ek[Ck])))
      }
      or(kk) {
        let {
          parts: ek
        } = kk;
        return new EC(this.parts.map(((kk, Ck) => kk | ek[Ck])))
      }
      xor(kk) {
        let {
          parts: ek
        } = kk;
        return new EC(this.parts.map(((kk, Ck) => kk ^ ek[Ck])))
      }
      not() {
        return new EC(this.parts.map((kk => ~kk)))
      }
      equals(kk) {
        let {
          parts: ek
        } = kk;
        return this.parts.every(((kk, Ck) => kk === ek[Ck]))
      }
      toString() {
        if (null != this.str) return this.str;
        const kk = new Array(16);
        return this.parts.forEach(((ek, Ck) => {
          const Xk = DC(ek.toString());
          for (let Sk = 0; Sk < 4; Sk++) kk[Sk + 4 * Ck] = Xk[3 - Sk] || 0
        })), this.str = zC.fromArray(kk, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const sC = function() {
      try {
        return BigInt, !0
      } catch (kk) {
        return !1
      }
    }();
    sC && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const IC = {},
      tC = sC ? function(kk) {
        return BigInt(kk)
      } : function(kk) {
        return kk instanceof EC ? kk : ("number" === typeof kk && (kk = kk.toString()), null != IC[kk] || (IC[kk] = EC.fromString(kk)), IC[kk])
      },
      WC = tC(0),
      HC = sC ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC).and(kk)
      },
      vC = sC ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC).or(kk)
      },
      mC = sC ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC)
      } : function() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC).xor(kk)
      },
      OC = sC ? function(kk, ek) {
        return kk === ek
      } : function(kk, ek) {
        return null == kk || null == ek ? kk == ek : kk.equals(ek)
      };
    var gC, NC, BC, FC, kX = {
      combine: function() {
        let kk = arguments.length <= 0 ? void 0 : arguments[0];
        for (let ek = 1; ek < arguments.length; ek++) kk = vC(kk, ek < 0 || arguments.length <= ek ? void 0 : arguments[ek]);
        return kk
      },
      add: function(kk, ek) {
        return ek === WC ? kk : vC(kk, ek)
      },
      remove: function(kk, ek) {
        return ek === WC ? kk : mC(kk, HC(kk, ek))
      },
      filter: HC,
      invert: sC ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WC).not()
      },
      has: function(kk, ek) {
        return OC(HC(kk, ek), ek)
      },
      hasAny: function(kk, ek) {
        return !OC(HC(kk, ek), WC)
      },
      equals: OC,
      deserialize: tC,
      getFlag: sC ? function(kk) {
        return BigInt(1) << BigInt(kk)
      } : function(kk) {
        return EC.fromBit(kk)
      }
    };
    ! function(kk) {
      kk[kk.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", kk[kk.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", kk[kk.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", kk[kk.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", kk[kk.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", kk[kk.RATELIMITED = 4002] = "RATELIMITED", kk[kk.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", kk[kk.INVALID_VERSION = 4004] = "INVALID_VERSION", kk[kk.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(gC || (gC = {})),
    function(kk) {
      kk[kk.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", kk[kk.INVALID_COMMAND = 4002] = "INVALID_COMMAND", kk[kk.INVALID_GUILD = 4003] = "INVALID_GUILD", kk[kk.INVALID_EVENT = 4004] = "INVALID_EVENT", kk[kk.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", kk[kk.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", kk[kk.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", kk[kk.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", kk[kk.INVALID_TOKEN = 4009] = "INVALID_TOKEN", kk[kk.INVALID_USER = 4010] = "INVALID_USER"
    }(NC || (NC = {})),
    function(kk) {
      kk.LANDSCAPE = "landscape", kk.PORTRAIT = "portrait"
    }(BC || (BC = {})),
    function(kk) {
      kk.MOBILE = "mobile", kk.DESKTOP = "desktop"
    }(FC || (FC = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: kX.getFlag(0),
      KICK_MEMBERS: kX.getFlag(1),
      BAN_MEMBERS: kX.getFlag(2),
      ADMINISTRATOR: kX.getFlag(3),
      MANAGE_CHANNELS: kX.getFlag(4),
      MANAGE_GUILD: kX.getFlag(5),
      ADD_REACTIONS: kX.getFlag(6),
      VIEW_AUDIT_LOG: kX.getFlag(7),
      PRIORITY_SPEAKER: kX.getFlag(8),
      STREAM: kX.getFlag(9),
      VIEW_CHANNEL: kX.getFlag(10),
      SEND_MESSAGES: kX.getFlag(11),
      SEND_TTS_MESSAGES: kX.getFlag(12),
      MANAGE_MESSAGES: kX.getFlag(13),
      EMBED_LINKS: kX.getFlag(14),
      ATTACH_FILES: kX.getFlag(15),
      READ_MESSAGE_HISTORY: kX.getFlag(16),
      MENTION_EVERYONE: kX.getFlag(17),
      USE_EXTERNAL_EMOJIS: kX.getFlag(18),
      VIEW_GUILD_INSIGHTS: kX.getFlag(19),
      CONNECT: kX.getFlag(20),
      SPEAK: kX.getFlag(21),
      MUTE_MEMBERS: kX.getFlag(22),
      DEAFEN_MEMBERS: kX.getFlag(23),
      MOVE_MEMBERS: kX.getFlag(24),
      USE_VAD: kX.getFlag(25),
      CHANGE_NICKNAME: kX.getFlag(26),
      MANAGE_NICKNAMES: kX.getFlag(27),
      MANAGE_ROLES: kX.getFlag(28),
      MANAGE_WEBHOOKS: kX.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: kX.getFlag(30),
      USE_APPLICATION_COMMANDS: kX.getFlag(31),
      REQUEST_TO_SPEAK: kX.getFlag(32),
      MANAGE_EVENTS: kX.getFlag(33),
      MANAGE_THREADS: kX.getFlag(34),
      CREATE_PUBLIC_THREADS: kX.getFlag(35),
      CREATE_PRIVATE_THREADS: kX.getFlag(36),
      USE_EXTERNAL_STICKERS: kX.getFlag(37),
      SEND_MESSAGES_IN_THREADS: kX.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: kX.getFlag(39),
      MODERATE_MEMBERS: kX.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: kX.getFlag(41),
      USE_SOUNDBOARD: kX.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: kX.getFlag(43),
      CREATE_EVENTS: kX.getFlag(44),
      USE_EXTERNAL_SOUNDS: kX.getFlag(45),
      SEND_VOICE_MESSAGES: kX.getFlag(46),
      SEND_POLLS: kX.getFlag(49),
      USE_EXTERNAL_APPS: kX.getFlag(50)
    });

    function eX(kk) {
      return ZC((ek => {
        var Ck;
        const [Xk] = null !== (Ck = Object.entries(kk).find((kk => {
          let [, Ck] = kk;
          return Ck === ek
        }))) && void 0 !== Ck ? Ck : [];
        return null != ek && void 0 === Xk ? kk.UNHANDLED : ek
      }), ge().or(Ne()))
    }

    function CX(kk) {
      const ek = ve().transform((ek => {
        const Ck = kk.safeParse(ek);
        return Ck.success ? Ck.data : kk._def.defaultValue()
      }));
      return ek.overlayType = kk, ek
    }
    const XX = MC.object({
        image_url: MC.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      SX = MC.object({
        mediaUrl: MC.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      oX = MC.object({
        access_token: MC.union([MC.string(), MC.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      TX = MC.object({
        access_token: MC.string(),
        user: MC.object({
          username: MC.string(),
          discriminator: MC.string(),
          id: MC.string(),
          avatar: MC.union([MC.string(), MC.null()]).optional(),
          public_flags: MC.number(),
          global_name: MC.union([MC.string(), MC.null()]).optional()
        }),
        scopes: MC.array(CX(MC.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(MC.literal(-1)).default(-1))),
        expires: MC.string(),
        application: MC.object({
          description: MC.string(),
          icon: MC.union([MC.string(), MC.null()]).optional(),
          id: MC.string(),
          rpc_origins: MC.array(MC.string()).optional(),
          name: MC.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      wX = MC.object({
        participants: MC.array(MC.object({
          id: MC.string(),
          username: MC.string(),
          global_name: MC.union([MC.string(), MC.null()]).optional(),
          discriminator: MC.string(),
          avatar: MC.union([MC.string(), MC.null()]).optional(),
          flags: MC.number(),
          bot: MC.boolean(),
          avatar_decoration_data: MC.union([MC.object({
            asset: MC.union([MC.string(), MC.null()]).optional(),
            skuId: MC.string().optional(),
            expiresAt: MC.number().optional()
          }), MC.null()]).optional(),
          premium_type: MC.union([MC.number(), MC.null()]).optional(),
          nickname: MC.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      iX = MC.object({
        command: MC.string(),
        options: MC.array(MC.object({
          name: MC.string(),
          value: MC.string()
        })).optional(),
        content: MC.string().max(2e3).optional(),
        require_launch_channel: MC.boolean().optional(),
        preview_image: MC.object({
          height: MC.number(),
          url: MC.string(),
          width: MC.number()
        }).optional(),
        components: MC.array(MC.object({
          type: MC.literal(1),
          components: MC.array(MC.object({
            type: MC.literal(2),
            style: MC.number().gte(1).lte(5),
            label: MC.string().max(80).optional(),
            custom_id: MC.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: MC.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      GX = MC.object({
        success: MC.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      VX = MC.object({
        custom_id: MC.string().max(64).optional(),
        message: MC.string().max(1e3),
        link_id: MC.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      YX = MC.object({
        success: MC.boolean(),
        didCopyLink: MC.boolean(),
        didSendMessage: MC.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      dX = MC.object({
        relationships: MC.array(MC.object({
          type: MC.number(),
          user: MC.object({
            id: MC.string(),
            username: MC.string(),
            global_name: MC.union([MC.string(), MC.null()]).optional(),
            discriminator: MC.string(),
            avatar: MC.union([MC.string(), MC.null()]).optional(),
            flags: MC.number(),
            bot: MC.boolean(),
            avatar_decoration_data: MC.union([MC.object({
              asset: MC.union([MC.string(), MC.null()]).optional(),
              skuId: MC.string().optional(),
              expiresAt: MC.number().optional()
            }), MC.null()]).optional(),
            premium_type: MC.union([MC.number(), MC.null()]).optional()
          }),
          presence: MC.object({
            status: MC.string(),
            activity: MC.union([MC.object({
              session_id: MC.string().optional(),
              type: MC.number().optional(),
              name: MC.string(),
              url: MC.union([MC.string(), MC.null()]).optional(),
              application_id: MC.string().optional(),
              status_display_type: MC.number().optional(),
              state: MC.string().optional(),
              state_url: MC.string().optional(),
              details: MC.string().optional(),
              details_url: MC.string().optional(),
              emoji: MC.union([MC.object({
                name: MC.string(),
                id: MC.union([MC.string(), MC.null()]).optional(),
                animated: MC.union([MC.boolean(), MC.null()]).optional()
              }), MC.null()]).optional(),
              assets: MC.object({
                large_image: MC.string().optional(),
                large_text: MC.string().optional(),
                large_url: MC.string().optional(),
                small_image: MC.string().optional(),
                small_text: MC.string().optional(),
                small_url: MC.string().optional()
              }).optional(),
              timestamps: MC.object({
                start: MC.number().optional(),
                end: MC.number().optional()
              }).optional(),
              party: MC.object({
                id: MC.string().optional(),
                size: MC.array(MC.number()).min(2).max(2).optional(),
                privacy: MC.number().optional()
              }).optional(),
              secrets: MC.object({
                match: MC.string().optional(),
                join: MC.string().optional()
              }).optional(),
              sync_id: MC.string().optional(),
              created_at: MC.number().optional(),
              instance: MC.boolean().optional(),
              flags: MC.number().optional(),
              metadata: MC.object({}).optional(),
              platform: MC.string().optional(),
              supported_platforms: MC.array(MC.string()).optional(),
              buttons: MC.array(MC.string()).optional(),
              hangStatus: MC.string().optional()
            }), MC.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      uX = MC.object({
        user_id: MC.string(),
        content: MC.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      KX = MC.object({
        id: MC.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      QX = MC.union([MC.object({
        id: MC.string(),
        username: MC.string(),
        global_name: MC.union([MC.string(), MC.null()]).optional(),
        discriminator: MC.string(),
        avatar: MC.union([MC.string(), MC.null()]).optional(),
        flags: MC.number(),
        bot: MC.boolean(),
        avatar_decoration_data: MC.union([MC.object({
          asset: MC.union([MC.string(), MC.null()]).optional(),
          skuId: MC.string().optional(),
          expiresAt: MC.number().optional()
        }), MC.null()]).optional(),
        premium_type: MC.union([MC.number(), MC.null()]).optional()
      }), MC.null()]),
      JX = MC.object({
        quest_id: MC.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      PX = MC.object({
        quest_id: MC.string(),
        is_enrolled: MC.boolean(),
        enrolled_at: MC.union([MC.string(), MC.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      xX = MC.object({
        quest_id: MC.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      cX = MC.object({
        success: MC.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      AX = MC.object({
        quest_id: MC.string(),
        enrolled_at: MC.union([MC.string(), MC.null()]).optional(),
        completed_at: MC.union([MC.string(), MC.null()]).optional(),
        external_cta_url: MC.string()
      }).describe('Response for "GET_QUEST" Command'),
      yX = MC.object({
        ticket: MC.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var UX;
    ! function(kk) {
      kk.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", kk.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", kk.AUTHENTICATE = "AUTHENTICATE", kk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", kk.SHARE_INTERACTION = "SHARE_INTERACTION", kk.SHARE_LINK = "SHARE_LINK", kk.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", kk.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", kk.GET_USER = "GET_USER", kk.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", kk.QUEST_START_TIMER = "QUEST_START_TIMER", kk.GET_QUEST = "GET_QUEST", kk.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(UX || (UX = {}));
    const RX = MC.object({}).optional().nullable(),
      lX = MC.void(),
      pX = {
        [UX.INITIATE_IMAGE_UPLOAD]: {
          request: lX,
          response: XX
        },
        [UX.OPEN_SHARE_MOMENT_DIALOG]: {
          request: SX,
          response: RX
        },
        [UX.AUTHENTICATE]: {
          request: oX,
          response: TX
        },
        [UX.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: lX,
          response: wX
        },
        [UX.SHARE_INTERACTION]: {
          request: iX,
          response: GX
        },
        [UX.SHARE_LINK]: {
          request: VX,
          response: YX
        },
        [UX.GET_RELATIONSHIPS]: {
          request: lX,
          response: dX
        },
        [UX.INVITE_USER_EMBEDDED]: {
          request: uX,
          response: RX
        },
        [UX.GET_USER]: {
          request: KX,
          response: QX
        },
        [UX.GET_QUEST_ENROLLMENT_STATUS]: {
          request: JX,
          response: PX
        },
        [UX.QUEST_START_TIMER]: {
          request: xX,
          response: cX
        },
        [UX.GET_QUEST]: {
          request: lX,
          response: AX
        },
        [UX.REQUEST_PROXY_TICKET_REFRESH]: {
          request: lX,
          response: yX
        }
      },
      nX = "DISPATCH";
    var fX;
    ! function(kk) {
      kk.AUTHORIZE = "AUTHORIZE", kk.GET_GUILDS = "GET_GUILDS", kk.GET_GUILD = "GET_GUILD", kk.GET_CHANNEL = "GET_CHANNEL", kk.GET_CHANNELS = "GET_CHANNELS", kk.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", kk.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", kk.SUBSCRIBE = "SUBSCRIBE", kk.UNSUBSCRIBE = "UNSUBSCRIBE", kk.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", kk.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", kk.SET_ACTIVITY = "SET_ACTIVITY", kk.GET_SKUS = "GET_SKUS", kk.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", kk.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", kk.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", kk.START_PURCHASE = "START_PURCHASE", kk.SET_CONFIG = "SET_CONFIG", kk.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", kk.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", kk.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", kk.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", kk.CAPTURE_LOG = "CAPTURE_LOG", kk.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", kk.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", kk.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", kk.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", kk.AUTHENTICATE = "AUTHENTICATE", kk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", kk.GET_QUEST = "GET_QUEST", kk.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", kk.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", kk.GET_USER = "GET_USER", kk.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", kk.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", kk.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", kk.QUEST_START_TIMER = "QUEST_START_TIMER", kk.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", kk.SHARE_INTERACTION = "SHARE_INTERACTION", kk.SHARE_LINK = "SHARE_LINK"
    }(fX || (fX = {}));
    const ZX = VC({
        cmd: ge(),
        data: TC(),
        evt: SC(),
        nonce: ge()
      }).passthrough(),
      aX = (eX(Object.assign(Object.assign({}, TX.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), dX.shape.relationships.element),
      qX = VC({
        id: ge(),
        username: ge(),
        discriminator: ge(),
        global_name: ge().optional().nullable(),
        avatar: ge().optional().nullable(),
        avatar_decoration_data: VC({
          asset: ge(),
          sku_id: ge().optional()
        }).nullable(),
        bot: kC(),
        flags: Ne().optional().nullable(),
        premium_type: Ne().optional().nullable()
      }),
      bX = VC({
        user: qX,
        nick: ge().optional().nullable(),
        roles: GC(ge()),
        joined_at: ge(),
        deaf: kC(),
        mute: kC()
      }),
      rX = VC({
        user_id: ge(),
        nick: ge().optional().nullable(),
        guild_id: ge(),
        avatar: ge().optional().nullable(),
        avatar_decoration_data: VC({
          asset: ge(),
          sku_id: ge().optional().nullable()
        }).optional().nullable(),
        color_string: ge().optional().nullable()
      }),
      MX = VC({
        id: ge(),
        name: ge().optional().nullable(),
        roles: GC(ge()).optional().nullable(),
        user: qX.optional().nullable(),
        require_colons: kC().optional().nullable(),
        managed: kC().optional().nullable(),
        animated: kC().optional().nullable(),
        available: kC().optional().nullable()
      }),
      jX = VC({
        mute: kC(),
        deaf: kC(),
        self_mute: kC(),
        self_deaf: kC(),
        suppress: kC()
      }),
      LX = VC({
        mute: kC(),
        nick: ge(),
        user: qX,
        voice_state: jX,
        volume: Ne()
      }),
      zX = eX({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      hX = VC({
        name: ge(),
        type: Ne(),
        url: ge().optional().nullable(),
        created_at: Ne().optional().nullable(),
        timestamps: VC({
          start: Ne(),
          end: Ne()
        }).partial().optional().nullable(),
        application_id: ge().optional().nullable(),
        details: ge().optional().nullable(),
        details_url: ge().url().optional().nullable(),
        state: ge().optional().nullable(),
        state_url: ge().url().optional().nullable(),
        emoji: MX.optional().nullable(),
        party: VC({
          id: ge().optional().nullable(),
          size: GC(Ne()).optional().nullable()
        }).optional().nullable(),
        assets: VC({
          large_image: ge().nullable(),
          large_text: ge().nullable(),
          large_url: ge().url().optional().nullable(),
          small_image: ge().nullable(),
          small_text: ge().nullable(),
          small_url: ge().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: VC({
          join: ge(),
          match: ge()
        }).partial().optional().nullable(),
        instance: kC().optional().nullable(),
        flags: Ne().optional().nullable()
      }),
      DX = VC({
        id: ge(),
        type: eX({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: ge(),
        deny: ge()
      }),
      EX = {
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
      sX = VC({
        id: ge(),
        type: eX(EX),
        guild_id: ge().optional().nullable(),
        position: Ne().optional().nullable(),
        permission_overwrites: GC(DX).optional().nullable(),
        name: ge().optional().nullable(),
        topic: ge().optional().nullable(),
        nsfw: kC().optional().nullable(),
        last_message_id: ge().optional().nullable(),
        bitrate: Ne().optional().nullable(),
        user_limit: Ne().optional().nullable(),
        rate_limit_per_user: Ne().optional().nullable(),
        recipients: GC(qX).optional().nullable(),
        icon: ge().optional().nullable(),
        owner_id: ge().optional().nullable(),
        application_id: ge().optional().nullable(),
        parent_id: ge().optional().nullable(),
        last_pin_timestamp: ge().optional().nullable()
      }),
      IX = VC({
        user: qX,
        guild_id: ge(),
        status: zX,
        activities: GC(hX),
        client_status: VC({
          desktop: zX,
          mobile: zX,
          web: zX
        }).partial()
      }),
      tX = VC({
        id: ge(),
        name: ge(),
        color: Ne(),
        hoist: kC(),
        position: Ne(),
        permissions: ge(),
        managed: kC(),
        mentionable: kC()
      }),
      WX = (VC({
        id: ge(),
        name: ge(),
        owner_id: ge(),
        icon: ge().nullable(),
        icon_hash: ge().optional().nullable(),
        splash: ge().nullable(),
        discovery_splash: ge().nullable(),
        owner: kC().optional().nullable(),
        permissions: ge().optional().nullable(),
        region: ge(),
        afk_channel_id: ge().nullable(),
        afk_timeout: Ne(),
        widget_enabled: kC().optional().nullable(),
        widget_channel_id: ge().optional().nullable(),
        verification_level: Ne(),
        default_message_notifications: Ne(),
        explicit_content_filter: Ne(),
        roles: GC(tX),
        emojis: GC(MX),
        features: GC(ge()),
        mfa_level: Ne(),
        application_id: ge().nullable(),
        system_channel_id: ge().nullable(),
        system_channel_flags: Ne(),
        rules_channel_id: ge().nullable(),
        joined_at: ge().optional().nullable(),
        large: kC().optional().nullable(),
        unavailable: kC().optional().nullable(),
        member_count: Ne().optional().nullable(),
        voice_states: GC(jX).optional().nullable(),
        members: GC(bX).optional().nullable(),
        channels: GC(sX).optional().nullable(),
        presences: GC(IX).optional().nullable(),
        max_presences: Ne().optional().nullable(),
        max_members: Ne().optional().nullable(),
        vanity_url_code: ge().nullable(),
        description: ge().nullable(),
        banner: ge().nullable(),
        premium_tier: Ne(),
        premium_subscription_count: Ne().optional().nullable(),
        preferred_locale: ge(),
        public_updates_channel_id: ge().nullable(),
        max_video_channel_users: Ne().optional().nullable(),
        approximate_member_count: Ne().optional().nullable(),
        approximate_presence_count: Ne().optional().nullable()
      }), VC({
        id: ge(),
        guild_id: ge(),
        type: Ne(),
        name: ge()
      })),
      HX = VC({
        id: ge(),
        filename: ge(),
        size: Ne(),
        url: ge(),
        proxy_url: ge(),
        height: Ne().optional().nullable(),
        width: Ne().optional().nullable()
      }),
      vX = VC({
        text: ge(),
        icon_url: ge().optional().nullable(),
        proxy_icon_url: ge().optional().nullable()
      }),
      mX = VC({
        url: ge().optional().nullable(),
        proxy_url: ge().optional().nullable(),
        height: Ne().optional().nullable(),
        width: Ne().optional().nullable()
      }),
      OX = mX.omit({
        proxy_url: !0
      }),
      gX = VC({
        name: ge().optional().nullable(),
        url: ge().optional().nullable()
      }),
      NX = VC({
        name: ge().optional().nullable(),
        url: ge().optional().nullable(),
        icon_url: ge().optional().nullable(),
        proxy_icon_url: ge().optional().nullable()
      }),
      BX = VC({
        name: ge(),
        value: ge(),
        inline: kC()
      }),
      FX = VC({
        title: ge().optional().nullable(),
        type: ge().optional().nullable(),
        description: ge().optional().nullable(),
        url: ge().optional().nullable(),
        timestamp: ge().optional().nullable(),
        color: Ne().optional().nullable(),
        footer: vX.optional().nullable(),
        image: mX.optional().nullable(),
        thumbnail: mX.optional().nullable(),
        video: OX.optional().nullable(),
        provider: gX.optional().nullable(),
        author: NX.optional().nullable(),
        fields: GC(BX).optional().nullable()
      }),
      kS = VC({
        count: Ne(),
        me: kC(),
        emoji: MX
      }),
      eS = VC({
        type: Ne(),
        party_id: ge().optional().nullable()
      }),
      CS = VC({
        id: ge(),
        cover_image: ge().optional().nullable(),
        description: ge(),
        icon: ge().optional().nullable(),
        name: ge()
      }),
      XS = VC({
        message_id: ge().optional().nullable(),
        channel_id: ge().optional().nullable(),
        guild_id: ge().optional().nullable()
      }),
      SS = VC({
        id: ge(),
        channel_id: ge(),
        guild_id: ge().optional().nullable(),
        author: qX.optional().nullable(),
        member: bX.optional().nullable(),
        content: ge(),
        timestamp: ge(),
        edited_timestamp: ge().optional().nullable(),
        tts: kC(),
        mention_everyone: kC(),
        mentions: GC(qX),
        mention_roles: GC(ge()),
        mention_channels: GC(WX),
        attachments: GC(HX),
        embeds: GC(FX),
        reactions: GC(kS).optional().nullable(),
        nonce: dC([ge(), Ne()]).optional().nullable(),
        pinned: kC(),
        webhook_id: ge().optional().nullable(),
        type: Ne(),
        activity: eS.optional().nullable(),
        application: CS.optional().nullable(),
        message_reference: XS.optional().nullable(),
        flags: Ne().optional().nullable(),
        stickers: GC(TC()).optional().nullable(),
        referenced_message: TC().optional().nullable()
      }),
      oS = VC({
        id: ge(),
        name: ge()
      }),
      TS = VC({
        type: eX({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Ne(),
        name: ge()
      }),
      wS = VC({
        type: eX({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: kC(),
        threshold: Ne(),
        shortcut: GC(TS),
        delay: Ne()
      }),
      iS = VC({
        device_id: ge(),
        volume: Ne(),
        available_devices: GC(oS)
      }),
      GS = (VC({
        type: eX({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: ge(),
        vendor: VC({
          name: ge(),
          url: ge()
        }),
        model: VC({
          name: ge(),
          url: ge()
        }),
        related: GC(ge()),
        echo_cancellation: kC().optional().nullable(),
        noise_suppression: kC().optional().nullable(),
        automatic_gain_control: kC().optional().nullable(),
        hardware_mute: kC().optional().nullable()
      }), VC({
        id: ge(),
        name: ge(),
        type: eX({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: VC({
          amount: Ne(),
          currency: ge()
        }),
        application_id: ge(),
        flags: Ne(),
        release_date: ge().nullable()
      })),
      VS = VC({
        id: ge(),
        sku_id: ge(),
        application_id: ge(),
        user_id: ge(),
        gift_code_flags: Ne(),
        type: eX({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: ge().optional().nullable(),
        branches: GC(ge()).optional().nullable(),
        starts_at: ge().optional().nullable(),
        ends_at: ge().optional().nullable(),
        parent_id: ge().optional().nullable(),
        consumed: kC().optional().nullable(),
        deleted: kC().optional().nullable(),
        gift_code_batch_id: ge().optional().nullable()
      }),
      YS = (eX({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), eX({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      dS = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      uS = (eX(dS), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      KS = (eX(uS), "ERROR");
    var QS;
    ! function(kk) {
      kk.READY = "READY", kk.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", kk.SPEAKING_START = "SPEAKING_START", kk.SPEAKING_STOP = "SPEAKING_STOP", kk.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", kk.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", kk.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", kk.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", kk.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", kk.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", kk.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", kk.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", kk.ACTIVITY_JOIN = "ACTIVITY_JOIN", kk.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(QS || (QS = {}));
    const JS = ZX.extend({
        evt: RC(QS),
        nonce: ge().nullable(),
        cmd: yC(nX),
        data: VC({}).passthrough()
      }),
      PS = ZX.extend({
        evt: yC(KS),
        data: VC({
          code: Ne(),
          message: ge().optional()
        }).passthrough(),
        cmd: RC(fX),
        nonce: ge().nullable()
      }),
      xS = JS.extend({
        evt: ge()
      }),
      cS = dC([JS, xS, PS]);
    const AS = {
      [QS.READY]: {
        payload: JS.extend({
          evt: yC(QS.READY),
          data: VC({
            v: Ne(),
            config: VC({
              cdn_host: ge().optional(),
              api_endpoint: ge(),
              environment: ge()
            }),
            user: VC({
              id: ge(),
              username: ge(),
              discriminator: ge(),
              avatar: ge().optional()
            }).optional()
          })
        })
      },
      [QS.VOICE_STATE_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.VOICE_STATE_UPDATE),
          data: LX
        }),
        subscribeArgs: VC({
          channel_id: ge()
        })
      },
      [QS.SPEAKING_START]: {
        payload: JS.extend({
          evt: yC(QS.SPEAKING_START),
          data: VC({
            lobby_id: ge().optional(),
            channel_id: ge().optional(),
            user_id: ge()
          })
        }),
        subscribeArgs: VC({
          lobby_id: ge().nullable().optional(),
          channel_id: ge().nullable().optional()
        })
      },
      [QS.SPEAKING_STOP]: {
        payload: JS.extend({
          evt: yC(QS.SPEAKING_STOP),
          data: VC({
            lobby_id: ge().optional(),
            channel_id: ge().optional(),
            user_id: ge()
          })
        }),
        subscribeArgs: VC({
          lobby_id: ge().nullable().optional(),
          channel_id: ge().nullable().optional()
        })
      },
      [QS.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: VC({
            layout_mode: eX(uS)
          })
        })
      },
      [QS.ORIENTATION_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.ORIENTATION_UPDATE),
          data: VC({
            screen_orientation: eX(dS),
            orientation: RC(BC)
          })
        })
      },
      [QS.CURRENT_USER_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.CURRENT_USER_UPDATE),
          data: qX
        })
      },
      [QS.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.CURRENT_GUILD_MEMBER_UPDATE),
          data: rX
        }),
        subscribeArgs: VC({
          guild_id: ge()
        })
      },
      [QS.ENTITLEMENT_CREATE]: {
        payload: JS.extend({
          evt: yC(QS.ENTITLEMENT_CREATE),
          data: VC({
            entitlement: VS
          })
        })
      },
      [QS.THERMAL_STATE_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.THERMAL_STATE_UPDATE),
          data: VC({
            thermal_state: YS
          })
        })
      },
      [QS.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: VC({
            participants: wX.shape.participants
          })
        })
      },
      [QS.RELATIONSHIP_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.RELATIONSHIP_UPDATE),
          data: aX
        })
      },
      [QS.ACTIVITY_JOIN]: {
        payload: JS.extend({
          evt: yC(QS.ACTIVITY_JOIN),
          data: VC({
            applicationId: ge(),
            secret: ge()
          })
        })
      },
      [QS.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: JS.extend({
          evt: yC(QS.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: VC({
            quest_id: ge(),
            is_enrolled: kC(),
            enrolled_at: ge().date()
          })
        })
      }
    };
    const yS = VC({}).nullable(),
      US = VC({
        code: ge()
      }),
      RS = VC({
        guilds: GC(VC({
          id: ge(),
          name: ge()
        }))
      }),
      lS = VC({
        id: ge(),
        name: ge(),
        icon_url: ge().optional(),
        members: GC(bX)
      }),
      pS = VC({
        id: ge(),
        type: eX(EX),
        guild_id: ge().optional().nullable(),
        name: ge().optional().nullable(),
        topic: ge().optional().nullable(),
        bitrate: Ne().optional().nullable(),
        user_limit: Ne().optional().nullable(),
        position: Ne().optional().nullable(),
        voice_states: GC(LX),
        messages: GC(SS)
      }),
      nS = VC({
        channels: GC(sX)
      }),
      fS = (pS.nullable(), pS.nullable()),
      ZS = pS.nullable(),
      aS = (VC({
        input: iS,
        output: iS,
        mode: wS,
        automatic_gain_control: kC(),
        echo_cancellation: kC(),
        noise_suppression: kC(),
        qos: kC(),
        silence_warning: kC(),
        deaf: kC(),
        mute: kC()
      }), VC({
        evt: ge()
      })),
      qS = VC({
        shortcut: TS
      }),
      bS = hX,
      rS = VC({
        skus: GC(GS)
      }),
      MS = VC({
        entitlements: GC(VS)
      }),
      jS = GC(VS).nullable(),
      LS = VC({
        use_interactive_pip: kC()
      }),
      zS = VC({
        locale: ge()
      }),
      hS = VC({
        enabled: kC()
      }),
      DS = VC({
        permissions: Fe().or(ge())
      }),
      ES = CX(VC({
        opened: kC().or(SC())
      }).default({
        opened: null
      })),
      sS = VC({
        iosKeyboardResizesView: nC(kC())
      }),
      IS = ZX.extend({
        cmd: RC(fX),
        evt: SC()
      });

    function tS(kk) {
      let {
        cmd: ek,
        data: Ck
      } = kk;
      switch (ek) {
        case fX.AUTHORIZE:
          return US.parse(Ck);
        case fX.CAPTURE_SHORTCUT:
          return qS.parse(Ck);
        case fX.ENCOURAGE_HW_ACCELERATION:
          return hS.parse(Ck);
        case fX.GET_CHANNEL:
          return pS.parse(Ck);
        case fX.GET_CHANNELS:
          return nS.parse(Ck);
        case fX.GET_CHANNEL_PERMISSIONS:
          return DS.parse(Ck);
        case fX.GET_GUILD:
          return lS.parse(Ck);
        case fX.GET_GUILDS:
          return RS.parse(Ck);
        case fX.GET_PLATFORM_BEHAVIORS:
          return sS.parse(Ck);
        case fX.GET_CHANNEL:
          return pS.parse(Ck);
        case fX.SELECT_TEXT_CHANNEL:
          return ZS.parse(Ck);
        case fX.SELECT_VOICE_CHANNEL:
          return fS.parse(Ck);
        case fX.SET_ACTIVITY:
          return bS.parse(Ck);
        case fX.GET_SKUS_EMBEDDED:
          return rS.parse(Ck);
        case fX.GET_ENTITLEMENTS_EMBEDDED:
          return MS.parse(Ck);
        case fX.SET_CONFIG:
          return LS.parse(Ck);
        case fX.START_PURCHASE:
          return jS.parse(Ck);
        case fX.SUBSCRIBE:
        case fX.UNSUBSCRIBE:
          return aS.parse(Ck);
        case fX.USER_SETTINGS_GET_LOCALE:
          return zS.parse(Ck);
        case fX.OPEN_EXTERNAL_LINK:
          return ES.parse(Ck);
        case fX.SET_ORIENTATION_LOCK_STATE:
        case fX.SET_CERTIFIED_DEVICES:
        case fX.SEND_ANALYTICS_EVENT:
        case fX.OPEN_INVITE_DIALOG:
        case fX.CAPTURE_LOG:
        case fX.GET_SKUS:
        case fX.GET_ENTITLEMENTS:
          return yS.parse(Ck);
        case fX.AUTHENTICATE:
        case fX.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case fX.GET_QUEST:
        case fX.GET_QUEST_ENROLLMENT_STATUS:
        case fX.GET_RELATIONSHIPS:
        case fX.GET_USER:
        case fX.INITIATE_IMAGE_UPLOAD:
        case fX.INVITE_USER_EMBEDDED:
        case fX.OPEN_SHARE_MOMENT_DIALOG:
        case fX.QUEST_START_TIMER:
        case fX.REQUEST_PROXY_TICKET_REFRESH:
        case fX.SHARE_INTERACTION:
        case fX.SHARE_LINK:
          const {
            response: kk
          } = pX[ek];
          return kk.parse(Ck);
        default:
          ! function(kk, ek) {
            throw ek
          }(0, new Error(`Unrecognized command ${ek}`))
      }
    }
    VC({
      frame_id: ge(),
      platform: RC(FC).optional().nullable()
    }), VC({
      v: yC(1),
      encoding: yC("json").optional(),
      client_id: ge(),
      frame_id: ge()
    });
    const WS = VC({
        code: Ne(),
        message: ge().optional()
      }),
      HS = VC({
        evt: ge().nullable(),
        nonce: ge().nullable(),
        data: TC().nullable(),
        cmd: ge()
      }).passthrough();

    function vS(kk) {
      const ek = HS.parse(kk);
      return null != ek.evt ? ek.evt === KS ? PS.parse(ek) : function(kk) {
        const ek = kk.evt;
        if (!(ek in QS)) throw new Error(`Unrecognized event type ${kk.evt}`);
        return AS[ek].payload.parse(kk)
      }(cS.parse(ek)) : function(kk) {
        return Object.assign(Object.assign({}, kk), {
          data: tS(kk)
        })
      }(IS.passthrough().parse(ek))
    }

    function mS(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Sk = ZX.extend({
        cmd: yC(ek),
        data: Ck
      });
      return async Ck => {
        const Tk = await kk({
          cmd: ek,
          args: Ck,
          transfer: Xk(Ck)
        });
        return Sk.parse(Tk).data
      }
    }

    function OS(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Ck = pX[kk].response,
        Xk = ZX.extend({
          cmd: yC(kk),
          data: Ck
        });
      return Ck => async Sk => {
        const Tk = await Ck({
          cmd: kk,
          args: Sk,
          transfer: ek(Sk)
        });
        return Xk.parse(Tk).data
      }
    }
    const gS = kk => mS(kk, fX.AUTHORIZE, US),
      NS = kk => mS(kk, fX.CAPTURE_LOG, yS),
      BS = kk => mS(kk, fX.ENCOURAGE_HW_ACCELERATION, hS),
      FS = kk => mS(kk, fX.GET_CHANNEL, pS),
      ko = kk => mS(kk, fX.GET_ENTITLEMENTS_EMBEDDED, MS),
      eo = kk => mS(kk, fX.GET_SKUS_EMBEDDED, rS),
      Co = kk => mS(kk, fX.GET_CHANNEL_PERMISSIONS, DS),
      Xo = kk => mS(kk, fX.GET_PLATFORM_BEHAVIORS, sS),
      So = kk => mS(kk, fX.OPEN_EXTERNAL_LINK, ES),
      oo = kk => mS(kk, fX.OPEN_INVITE_DIALOG, yS);
    hX.nK({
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
      type: hX.shape.type.optional(),
      instance: hX.shape.instance.optional()
    }).nullable();
    const To = kk => mS(kk, fX.SET_ACTIVITY, bS),
      wo = kk => mS(kk, fX.SET_CONFIG, LS);
    const io = kk => ({
        lock_state: kk.lock_state,
        picture_in_picture_lock_state: kk.picture_in_picture_lock_state
      }),
      Go = kk => function(kk) {
        let {
          sendCommand: ek,
          cmd: Ck,
          response: Xk,
          fallbackTransform: Sk,
          transferTransform: Tk = () => {}
        } = kk;
        const wk = ZX.extend({
          cmd: yC(Ck),
          data: Xk
        });
        return async kk => {
          try {
            const Xk = await ek({
              cmd: Ck,
              args: kk,
              transfer: Tk(kk)
            });
            return wk.parse(Xk).data
          } catch (Xk) {
            if (Xk.code === NC.INVALID_PAYLOAD) {
              const Xk = Sk(kk),
                ik = await ek({
                  cmd: Ck,
                  args: Xk,
                  transfer: Tk(Xk)
                });
              return wk.parse(ik).data
            }
            throw Xk
          }
        }
      }({
        sendCommand: kk,
        cmd: fX.SET_ORIENTATION_LOCK_STATE,
        response: yS,
        fallbackTransform: io
      }),
      Vo = kk => mS(kk, fX.START_PURCHASE, jS),
      Yo = kk => mS(kk, fX.USER_SETTINGS_GET_LOCALE, zS),
      uo = OS(UX.AUTHENTICATE),
      Ko = OS(UX.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Qo = OS(UX.GET_QUEST),
      Jo = OS(UX.GET_QUEST_ENROLLMENT_STATUS),
      Po = OS(UX.GET_RELATIONSHIPS),
      xo = OS(UX.GET_USER),
      co = OS(UX.INITIATE_IMAGE_UPLOAD),
      Ao = OS(UX.INVITE_USER_EMBEDDED),
      yo = OS(UX.OPEN_SHARE_MOMENT_DIALOG),
      Uo = OS(UX.QUEST_START_TIMER),
      Ro = OS(UX.REQUEST_PROXY_TICKET_REFRESH),
      po = OS(UX.SHARE_INTERACTION),
      no = OS(UX.SHARE_LINK);
    class fo extends Error {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(ek), this.code = kk, this.message = ek, this.name = "Discord SDK Error"
      }
    }
    const Zo = ["log", "warn", "debug", "info", "error"];
    var ao = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let qo;
    const bo = new Uint8Array(16);
    const ro = [];
    for (let yT = 0; yT < 256; ++yT) ro.push((yT + 256).toString(16).slice(1));

    function Mo(kk, ek, Ck) {
      if (ao.randomUUID && !ek && !kk) return ao.randomUUID();
      const Xk = (kk = kk || {}).random ?? kk.rng?.() ?? function() {
        if (!qo) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          qo = crypto.getRandomValues.bind(crypto)
        }
        return qo(bo)
      }();
      if (Xk.length < 16) throw new Error("Random bytes length must be >= 16");
      return Xk[6] = 15 & Xk[6] | 64, Xk[8] = 63 & Xk[8] | 128,
        function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (ro[kk[ek + 0]] + ro[kk[ek + 1]] + ro[kk[ek + 2]] + ro[kk[ek + 3]] + "-" + ro[kk[ek + 4]] + ro[kk[ek + 5]] + "-" + ro[kk[ek + 6]] + ro[kk[ek + 7]] + "-" + ro[kk[ek + 8]] + ro[kk[ek + 9]] + "-" + ro[kk[ek + 10]] + ro[kk[ek + 11]] + ro[kk[ek + 12]] + ro[kk[ek + 13]] + ro[kk[ek + 14]] + ro[kk[ek + 15]]).toLowerCase()
        }(Xk)
    }
    var jo;
    ! function(kk) {
      kk[kk.HANDSHAKE = 0] = "HANDSHAKE", kk[kk.FRAME = 1] = "FRAME", kk[kk.CLOSE = 2] = "CLOSE", kk[kk.HELLO = 3] = "HELLO"
    }(jo || (jo = {}));
    const Lo = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class zo {
      getTransfer(kk) {
        var ek;
        switch (kk.cmd) {
          case fX.SUBSCRIBE:
          case fX.UNSUBSCRIBE:
            return;
          default:
            return null !== (ek = kk.transfer) && void 0 !== ek ? ek : void 0
        }
      }
      constructor(kk, ek) {
        var Ck;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new dk, this.pendingCommands = new Map, this.sendCommand = kk => {
            var ek;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Ck = Mo();
            null === (ek = this.source) || void 0 === ek || ek.postMessage([jo.FRAME, Object.assign(Object.assign({}, kk), {
              nonce: Ck
            })], this.sourceOrigin, this.getTransfer(kk));
            return new Promise(((kk, ek) => {
              this.pendingCommands.set(Ck, {
                resolve: kk,
                reject: ek
              })
            }))
          }, this.commands = (Ck = this.sendCommand, {
            authorize: gS(Ck),
            captureLog: NS(Ck),
            encourageHardwareAcceleration: BS(Ck),
            getChannel: FS(Ck),
            getChannelPermissions: Co(Ck),
            getEntitlements: ko(Ck),
            getPlatformBehaviors: Xo(Ck),
            getSkus: eo(Ck),
            openExternalLink: So(Ck),
            openInviteDialog: oo(Ck),
            setActivity: To(Ck),
            setConfig: wo(Ck),
            setOrientationLockState: Go(Ck),
            startPurchase: Vo(Ck),
            userSettingsGetLocale: Yo(Ck),
            getInstanceConnectedParticipants: Ko(Ck),
            authenticate: uo(Ck),
            getActivityInstanceConnectedParticipants: Ko(Ck),
            getQuest: Qo(Ck),
            getQuestEnrollmentStatus: Jo(Ck),
            getRelationships: Po(Ck),
            getUser: xo(Ck),
            initiateImageUpload: co(Ck),
            inviteUserEmbedded: Ao(Ck),
            openShareMomentDialog: yo(Ck),
            questStartTimer: Uo(Ck),
            requestProxyTicketRefresh: Ro(Ck),
            shareInteraction: po(Ck),
            shareLink: no(Ck)
          }), this.handleMessage = kk => {
            if (!Lo.has(kk.origin)) return;
            const ek = kk.data;
            if (!Array.isArray(ek)) return;
            const [Ck, Xk] = ek;
            switch (Ck) {
              case jo.HELLO:
                return;
              case jo.CLOSE:
                return this.handleClose(Xk);
              case jo.HANDSHAKE:
                return this.handleHandshake();
              case jo.FRAME:
                return this.handleFrame(Xk);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = kk, this.configuration = null !== ek && void 0 !== ek ? ek : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = FC.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Xk = new URLSearchParams(this._getSearch()),
          Sk = Xk.get("frame_id");
        if (!Sk) throw new Error("frame_id query param is not defined");
        this.frameId = Sk;
        const Tk = Xk.get("instance_id");
        if (!Tk) throw new Error("instance_id query param is not defined");
        this.instanceId = Tk;
        const wk = Xk.get("platform");
        if (!wk) throw new Error("platform query param is not defined");
        if (wk !== FC.DESKTOP && wk !== FC.MOBILE) throw new Error(`Invalid query param "platform" of "${wk}". Valid values are "${FC.DESKTOP}" or "${FC.MOBILE}"`);
        this.platform = wk, this.customId = Xk.get("custom_id"), this.referrerId = Xk.get("referrer_id"), this.guildId = Xk.get("guild_id"), this.channelId = Xk.get("channel_id"), this.locationId = Xk.get("location_id"), this.mobileAppVersion = Xk.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var kk;
          return [null !== (kk = window.parent.opener) && void 0 !== kk ? kk : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(kk, ek) {
        var Ck;
        window.removeEventListener("message", this.handleMessage);
        const Xk = Mo();
        null === (Ck = this.source) || void 0 === Ck || Ck.postMessage([jo.CLOSE, {
          code: kk,
          message: ek,
          nonce: Xk
        }], this.sourceOrigin)
      }
      async subscribe(kk, ek) {
        for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk];
        const [Tk] = Xk, wk = this.eventBus.listenerCount(kk), ik = this.eventBus.on(kk, ek);
        return Object.values(QS).includes(kk) && kk !== QS.READY && 0 === wk && await this.sendCommand({
          cmd: fX.SUBSCRIBE,
          args: Tk,
          evt: kk
        }), ik
      }
      async unsubscribe(kk, ek) {
        for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk];
        const [Tk] = Xk;
        return kk !== QS.READY && 1 === this.eventBus.listenerCount(kk) && await this.sendCommand({
          cmd: fX.UNSUBSCRIBE,
          evt: kk,
          args: Tk
        }), this.eventBus.off(kk, ek)
      }
      async ready() {
        this.isReady || await new Promise((kk => {
          this.eventBus.once(QS.READY, kk)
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
        const ek = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Ck = this.parseMajorMobileVersion();
        (this.platform === FC.DESKTOP || Ck >= 250) && (ek.sdk_version = this.sdkVersion), null === (kk = this.source) || void 0 === kk || kk.postMessage([jo.HANDSHAKE, ek], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(QS.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const kk = (kk, ek) => {
          this.commands.captureLog({
            level: kk,
            message: ek
          })
        };
        Zo.forEach((ek => {
          ! function(kk, ek, Ck) {
            const Xk = kk[ek],
              Sk = kk;
            Xk && (kk[ek] = function() {
              const kk = [].slice.call(arguments),
                Tk = "" + kk.join(" ");
              Ck(ek, Tk), Xk.apply(Sk, kk)
            })
          }(console, ek, kk)
        }))
      }
      handleClose(kk) {
        WS.parse(kk)
      }
      handleHandshake() {}
      handleFrame(kk) {
        var ek, Ck;
        let Xk;
        try {
          Xk = vS(kk)
        } catch (Sk) {
          return console.error("Failed to parse", kk), void console.error(Sk)
        }
        if ("DISPATCH" === Xk.cmd) this.eventBus.emit(Xk.evt, Xk.data);
        else {
          if (Xk.evt === KS) {
            if (null != Xk.nonce) return null === (ek = this.pendingCommands.get(Xk.nonce)) || void 0 === ek || ek.reject(Xk.data), void this.pendingCommands.delete(Xk.nonce);
            this.eventBus.emit("error", new fo(Xk.data.code, Xk.data.message))
          }
          if (null == Xk.nonce) return void console.error("Missing nonce", kk);
          null === (Ck = this.pendingCommands.get(Xk.nonce)) || void 0 === Ck || Ck.resolve(Xk), this.pendingCommands.delete(Xk.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var ho, Do = 1e9,
      Eo = !0,
      so = "[DecimalError] ",
      Io = so + "Invalid argument: ",
      to = so + "Exponent out of range: ",
      Wo = Math.floor,
      Ho = Math.pow,
      vo = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      mo = 1e7,
      Oo = 9007199254740991,
      go = Wo(1286742750677284.5),
      No = {};

    function Bo(kk, ek) {
      var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk = kk.constructor,
        dk = Yk.precision;
      if (!kk.s || !ek.s) return ek.s || (ek = new Yk(kk)), Eo ? iT(ek, dk) : ek;
      if (Gk = kk.d, Vk = ek.d, wk = kk.e, Sk = ek.e, Gk = Gk.slice(), Tk = wk - Sk) {
        for (Tk < 0 ? (Xk = Gk, Tk = -Tk, ik = Vk.length) : (Xk = Vk, Sk = wk, ik = Gk.length), Tk > (ik = (wk = Math.ceil(dk / 7)) > ik ? wk + 1 : ik + 1) && (Tk = ik, Xk.length = 1), Xk.reverse(); Tk--;) Xk.push(0);
        Xk.reverse()
      }
      for ((ik = Gk.length) - (Tk = Vk.length) < 0 && (Tk = ik, Xk = Vk, Vk = Gk, Gk = Xk), Ck = 0; Tk;) Ck = (Gk[--Tk] = Gk[Tk] + Vk[Tk] + Ck) / mo | 0, Gk[Tk] %= mo;
      for (Ck && (Gk.unshift(Ck), ++Sk), ik = Gk.length; 0 == Gk[--ik];) Gk.pop();
      return ek.d = Gk, ek.e = Sk, Eo ? iT(ek, dk) : ek
    }

    function Fo(kk, ek, Ck) {
      if (kk !== ~~kk || kk < ek || kk > Ck) throw Error(Io + kk)
    }

    function kT(kk) {
      var ek, Ck, Xk, Sk = kk.length - 1,
        Tk = "",
        wk = kk[0];
      if (Sk > 0) {
        for (Tk += wk, ek = 1; ek < Sk; ek++)(Ck = 7 - (Xk = kk[ek] + "").length) && (Tk += oT(Ck)), Tk += Xk;
        (Ck = 7 - (Xk = (wk = kk[ek]) + "").length) && (Tk += oT(Ck))
      } else if (0 === wk) return "0";
      for (; wk % 10 === 0;) wk /= 10;
      return Tk + wk
    }
    No.absoluteValue = No.abs = function() {
      var kk = new this.constructor(this);
      return kk.s && (kk.s = 1), kk
    }, No.comparedTo = No.cmp = function(kk) {
      var ek, Ck, Xk, Sk, Tk = this;
      if (kk = new Tk.constructor(kk), Tk.s !== kk.s) return Tk.s || -kk.s;
      if (Tk.e !== kk.e) return Tk.e > kk.e ^ Tk.s < 0 ? 1 : -1;
      for (ek = 0, Ck = (Xk = Tk.d.length) < (Sk = kk.d.length) ? Xk : Sk; ek < Ck; ++ek)
        if (Tk.d[ek] !== kk.d[ek]) return Tk.d[ek] > kk.d[ek] ^ Tk.s < 0 ? 1 : -1;
      return Xk === Sk ? 0 : Xk > Sk ^ Tk.s < 0 ? 1 : -1
    }, No.decimalPlaces = No.dp = function() {
      var kk = this,
        ek = kk.d.length - 1,
        Ck = 7 * (ek - kk.e);
      if (ek = kk.d[ek])
        for (; ek % 10 == 0; ek /= 10) Ck--;
      return Ck < 0 ? 0 : Ck
    }, No.dividedBy = No.div = function(kk) {
      return eT(this, new this.constructor(kk))
    }, No.dividedToIntegerBy = No.idiv = function(kk) {
      var ek = this.constructor;
      return iT(eT(this, new ek(kk), 0, 1), ek.precision)
    }, No.equals = No.eq = function(kk) {
      return !this.cmp(kk)
    }, No.exponent = function() {
      return XT(this)
    }, No.greaterThan = No.gt = function(kk) {
      return this.cmp(kk) > 0
    }, No.greaterThanOrEqualTo = No.gte = function(kk) {
      return this.cmp(kk) >= 0
    }, No.isInteger = No.isint = function() {
      return this.e > this.d.length - 2
    }, No.isNegative = No.isneg = function() {
      return this.s < 0
    }, No.isPositive = No.ispos = function() {
      return this.s > 0
    }, No.isZero = function() {
      return 0 === this.s
    }, No.lessThan = No.lt = function(kk) {
      return this.cmp(kk) < 0
    }, No.lessThanOrEqualTo = No.lte = function(kk) {
      return this.cmp(kk) < 1
    }, No.logarithm = No.log = function(kk) {
      var ek, Ck = this,
        Xk = Ck.constructor,
        Sk = Xk.precision,
        Tk = Sk + 5;
      if (void 0 === kk) kk = new Xk(10);
      else if ((kk = new Xk(kk)).s < 1 || kk.eq(ho)) throw Error(so + "NaN");
      if (Ck.s < 1) throw Error(so + (Ck.s ? "NaN" : "-Infinity"));
      return Ck.eq(ho) ? new Xk(0) : (Eo = !1, ek = eT(TT(Ck, Tk), TT(kk, Tk), Tk), Eo = !0, iT(ek, Sk))
    }, No.minus = No.sub = function(kk) {
      var ek = this;
      return kk = new ek.constructor(kk), ek.s == kk.s ? GT(ek, kk) : Bo(ek, (kk.s = -kk.s, kk))
    }, No.modulo = No.mod = function(kk) {
      var ek, Ck = this,
        Xk = Ck.constructor,
        Sk = Xk.precision;
      if (!(kk = new Xk(kk)).s) throw Error(so + "NaN");
      return Ck.s ? (Eo = !1, ek = eT(Ck, kk, 0, 1).times(kk), Eo = !0, Ck.minus(ek)) : iT(new Xk(Ck), Sk)
    }, No.naturalExponential = No.exp = function() {
      return CT(this)
    }, No.naturalLogarithm = No.ln = function() {
      return TT(this)
    }, No.negated = No.neg = function() {
      var kk = new this.constructor(this);
      return kk.s = -kk.s || 0, kk
    }, No.plus = No.add = function(kk) {
      var ek = this;
      return kk = new ek.constructor(kk), ek.s == kk.s ? Bo(ek, kk) : GT(ek, (kk.s = -kk.s, kk))
    }, No.precision = No.sd = function(kk) {
      var ek, Ck, Xk, Sk = this;
      if (void 0 !== kk && kk !== !!kk && 1 !== kk && 0 !== kk) throw Error(Io + kk);
      if (ek = XT(Sk) + 1, Ck = 7 * (Xk = Sk.d.length - 1) + 1, Xk = Sk.d[Xk]) {
        for (; Xk % 10 == 0; Xk /= 10) Ck--;
        for (Xk = Sk.d[0]; Xk >= 10; Xk /= 10) Ck++
      }
      return kk && ek > Ck ? ek : Ck
    }, No.squareRoot = No.sqrt = function() {
      var kk, ek, Ck, Xk, Sk, Tk, wk, ik = this,
        Gk = ik.constructor;
      if (ik.s < 1) {
        if (!ik.s) return new Gk(0);
        throw Error(so + "NaN")
      }
      for (kk = XT(ik), Eo = !1, 0 == (Sk = Math.sqrt(+ik)) || Sk == 1 / 0 ? (((ek = kT(ik.d)).length + kk) % 2 == 0 && (ek += "0"), Sk = Math.sqrt(ek), kk = Wo((kk + 1) / 2) - (kk < 0 || kk % 2), Xk = new Gk(ek = Sk == 1 / 0 ? "5e" + kk : (ek = Sk.toExponential()).slice(0, ek.indexOf("e") + 1) + kk)) : Xk = new Gk(Sk.toString()), Sk = wk = (Ck = Gk.precision) + 3;;)
        if (Xk = (Tk = Xk).plus(eT(ik, Tk, wk + 2)).times(.5), kT(Tk.d).slice(0, wk) === (ek = kT(Xk.d)).slice(0, wk)) {
          if (ek = ek.slice(wk - 3, wk + 1), Sk == wk && "4999" == ek) {
            if (iT(Tk, Ck + 1, 0), Tk.times(Tk).eq(ik)) {
              Xk = Tk;
              break
            }
          } else if ("9999" != ek) break;
          wk += 4
        } return Eo = !0, iT(Xk, Ck)
    }, No.times = No.mul = function(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk = this,
        dk = Yk.constructor,
        uk = Yk.d,
        Kk = (kk = new dk(kk)).d;
      if (!Yk.s || !kk.s) return new dk(0);
      for (kk.s *= Yk.s, Ck = Yk.e + kk.e, (Gk = uk.length) < (Vk = Kk.length) && (Tk = uk, uk = Kk, Kk = Tk, wk = Gk, Gk = Vk, Vk = wk), Tk = [], Xk = wk = Gk + Vk; Xk--;) Tk.push(0);
      for (Xk = Vk; --Xk >= 0;) {
        for (ek = 0, Sk = Gk + Xk; Sk > Xk;) ik = Tk[Sk] + Kk[Xk] * uk[Sk - Xk - 1] + ek, Tk[Sk--] = ik % mo | 0, ek = ik / mo | 0;
        Tk[Sk] = (Tk[Sk] + ek) % mo | 0
      }
      for (; !Tk[--wk];) Tk.pop();
      return ek ? ++Ck : Tk.shift(), kk.d = Tk, kk.e = Ck, Eo ? iT(kk, dk.precision) : kk
    }, No.toDecimalPlaces = No.todp = function(kk, ek) {
      var Ck = this,
        Xk = Ck.constructor;
      return Ck = new Xk(Ck), void 0 === kk ? Ck : (Fo(kk, 0, Do), void 0 === ek ? ek = Xk.rounding : Fo(ek, 0, 8), iT(Ck, kk + XT(Ck) + 1, ek))
    }, No.toExponential = function(kk, ek) {
      var Ck, Xk = this,
        Sk = Xk.constructor;
      return void 0 === kk ? Ck = VT(Xk, !0) : (Fo(kk, 0, Do), void 0 === ek ? ek = Sk.rounding : Fo(ek, 0, 8), Ck = VT(Xk = iT(new Sk(Xk), kk + 1, ek), !0, kk + 1)), Ck
    }, No.toFixed = function(kk, ek) {
      var Ck, Xk, Sk = this,
        Tk = Sk.constructor;
      return void 0 === kk ? VT(Sk) : (Fo(kk, 0, Do), void 0 === ek ? ek = Tk.rounding : Fo(ek, 0, 8), Ck = VT((Xk = iT(new Tk(Sk), kk + XT(Sk) + 1, ek)).abs(), !1, kk + XT(Xk) + 1), Sk.isneg() && !Sk.isZero() ? "-" + Ck : Ck)
    }, No.toInteger = No.toint = function() {
      var kk = this,
        ek = kk.constructor;
      return iT(new ek(kk), XT(kk) + 1, ek.rounding)
    }, No.toNumber = function() {
      return +this
    }, No.toPower = No.pow = function(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik = this,
        Gk = ik.constructor,
        Vk = +(kk = new Gk(kk));
      if (!kk.s) return new Gk(ho);
      if (!(ik = new Gk(ik)).s) {
        if (kk.s < 1) throw Error(so + "Infinity");
        return ik
      }
      if (ik.eq(ho)) return ik;
      if (Xk = Gk.precision, kk.eq(ho)) return iT(ik, Xk);
      if (wk = (ek = kk.e) >= (Ck = kk.d.length - 1), Tk = ik.s, wk) {
        if ((Ck = Vk < 0 ? -Vk : Vk) <= Oo) {
          for (Sk = new Gk(ho), ek = Math.ceil(Xk / 7 + 4), Eo = !1; Ck % 2 && YT((Sk = Sk.times(ik)).d, ek), 0 !== (Ck = Wo(Ck / 2));) YT((ik = ik.times(ik)).d, ek);
          return Eo = !0, kk.s < 0 ? new Gk(ho).div(Sk) : iT(Sk, Xk)
        }
      } else if (Tk < 0) throw Error(so + "NaN");
      return Tk = Tk < 0 && 1 & kk.d[Math.max(ek, Ck)] ? -1 : 1, ik.s = 1, Eo = !1, Sk = kk.times(TT(ik, Xk + 12)), Eo = !0, (Sk = CT(Sk)).s = Tk, Sk
    }, No.toPrecision = function(kk, ek) {
      var Ck, Xk, Sk = this,
        Tk = Sk.constructor;
      return void 0 === kk ? Xk = VT(Sk, (Ck = XT(Sk)) <= Tk.toExpNeg || Ck >= Tk.toExpPos) : (Fo(kk, 1, Do), void 0 === ek ? ek = Tk.rounding : Fo(ek, 0, 8), Xk = VT(Sk = iT(new Tk(Sk), kk, ek), kk <= (Ck = XT(Sk)) || Ck <= Tk.toExpNeg, kk)), Xk
    }, No.toSignificantDigits = No.tosd = function(kk, ek) {
      var Ck = this.constructor;
      return void 0 === kk ? (kk = Ck.precision, ek = Ck.rounding) : (Fo(kk, 1, Do), void 0 === ek ? ek = Ck.rounding : Fo(ek, 0, 8)), iT(new Ck(this), kk, ek)
    }, No.toString = No.valueOf = No.val = No.toJSON = No[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var kk = this,
        ek = XT(kk),
        Ck = kk.constructor;
      return VT(kk, ek <= Ck.toExpNeg || ek >= Ck.toExpPos)
    };
    var eT = function() {
      function kk(kk, ek) {
        var Ck, Xk = 0,
          Sk = kk.length;
        for (kk = kk.slice(); Sk--;) Ck = kk[Sk] * ek + Xk, kk[Sk] = Ck % mo | 0, Xk = Ck / mo | 0;
        return Xk && kk.unshift(Xk), kk
      }

      function ek(kk, ek, Ck, Xk) {
        var Sk, Tk;
        if (Ck != Xk) Tk = Ck > Xk ? 1 : -1;
        else
          for (Sk = Tk = 0; Sk < Ck; Sk++)
            if (kk[Sk] != ek[Sk]) {
              Tk = kk[Sk] > ek[Sk] ? 1 : -1;
              break
            } return Tk
      }

      function Ck(kk, ek, Ck) {
        for (var Xk = 0; Ck--;) kk[Ck] -= Xk, Xk = kk[Ck] < ek[Ck] ? 1 : 0, kk[Ck] = Xk * mo + kk[Ck] - ek[Ck];
        for (; !kk[0] && kk.length > 1;) kk.shift()
      }
      return function(Xk, Sk, Tk, wk) {
        var ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak, yk, Uk, Rk, lk, pk, nk = Xk.constructor,
          fk = Xk.s == Sk.s ? 1 : -1,
          Zk = Xk.d,
          ak = Sk.d;
        if (!Xk.s) return new nk(Xk);
        if (!Sk.s) throw Error(so + "Division by zero");
        for (Gk = Xk.e - Sk.e, lk = ak.length, Uk = Zk.length, Qk = (Kk = new nk(fk)).d = [], Vk = 0; ak[Vk] == (Zk[Vk] || 0);) ++Vk;
        if (ak[Vk] > (Zk[Vk] || 0) && --Gk, (ck = null == Tk ? Tk = nk.precision : wk ? Tk + (XT(Xk) - XT(Sk)) + 1 : Tk) < 0) return new nk(0);
        if (ck = ck / 7 + 2 | 0, Vk = 0, 1 == lk)
          for (Yk = 0, ak = ak[0], ck++;
            (Vk < Uk || Yk) && ck--; Vk++) Ak = Yk * mo + (Zk[Vk] || 0), Qk[Vk] = Ak / ak | 0, Yk = Ak % ak | 0;
        else {
          for ((Yk = mo / (ak[0] + 1) | 0) > 1 && (ak = kk(ak, Yk), Zk = kk(Zk, Yk), lk = ak.length, Uk = Zk.length), yk = lk, Pk = (Jk = Zk.slice(0, lk)).length; Pk < lk;) Jk[Pk++] = 0;
          (pk = ak.slice()).unshift(0), Rk = ak[0], ak[1] >= mo / 2 && ++Rk;
          do {
            Yk = 0, (ik = ek(ak, Jk, lk, Pk)) < 0 ? (xk = Jk[0], lk != Pk && (xk = xk * mo + (Jk[1] || 0)), (Yk = xk / Rk | 0) > 1 ? (Yk >= mo && (Yk = mo - 1), 1 == (ik = ek(dk = kk(ak, Yk), Jk, uk = dk.length, Pk = Jk.length)) && (Yk--, Ck(dk, lk < uk ? pk : ak, uk))) : (0 == Yk && (ik = Yk = 1), dk = ak.slice()), (uk = dk.length) < Pk && dk.unshift(0), Ck(Jk, dk, Pk), -1 == ik && (ik = ek(ak, Jk, lk, Pk = Jk.length)) < 1 && (Yk++, Ck(Jk, lk < Pk ? pk : ak, Pk)), Pk = Jk.length) : 0 === ik && (Yk++, Jk = [0]), Qk[Vk++] = Yk, ik && Jk[0] ? Jk[Pk++] = Zk[yk] || 0 : (Jk = [Zk[yk]], Pk = 1)
          } while ((yk++ < Uk || void 0 !== Jk[0]) && ck--)
        }
        return Qk[0] || Qk.shift(), Kk.e = Gk, iT(Kk, wk ? Tk + XT(Kk) + 1 : Tk)
      }
    }();

    function CT(kk, ek) {
      var Ck, Xk, Sk, Tk, wk, ik = 0,
        Gk = 0,
        Vk = kk.constructor,
        Yk = Vk.precision;
      if (XT(kk) > 16) throw Error(to + XT(kk));
      if (!kk.s) return new Vk(ho);
      for (null == ek ? (Eo = !1, wk = Yk) : wk = ek, Tk = new Vk(.03125); kk.abs().gte(.1);) kk = kk.times(Tk), Gk += 5;
      for (wk += Math.log(Ho(2, Gk)) / Math.LN10 * 2 + 5 | 0, Ck = Xk = Sk = new Vk(ho), Vk.precision = wk;;) {
        if (Xk = iT(Xk.times(kk), wk), Ck = Ck.times(++ik), kT((Tk = Sk.plus(eT(Xk, Ck, wk))).d).slice(0, wk) === kT(Sk.d).slice(0, wk)) {
          for (; Gk--;) Sk = iT(Sk.times(Sk), wk);
          return Vk.precision = Yk, null == ek ? (Eo = !0, iT(Sk, Yk)) : Sk
        }
        Sk = Tk
      }
    }

    function XT(kk) {
      for (var ek = 7 * kk.e, Ck = kk.d[0]; Ck >= 10; Ck /= 10) ek++;
      return ek
    }

    function ST(kk, ek, Ck) {
      if (ek > kk.LN10.sd()) throw Eo = !0, Ck && (kk.precision = Ck), Error(so + "LN10 precision limit exceeded");
      return iT(new kk(kk.LN10), ek)
    }

    function oT(kk) {
      for (var ek = ""; kk--;) ek += "0";
      return ek
    }

    function TT(kk, ek) {
      var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk = 1,
        uk = kk,
        Kk = uk.d,
        Qk = uk.constructor,
        Jk = Qk.precision;
      if (uk.s < 1) throw Error(so + (uk.s ? "NaN" : "-Infinity"));
      if (uk.eq(ho)) return new Qk(0);
      if (null == ek ? (Eo = !1, Vk = Jk) : Vk = ek, uk.eq(10)) return null == ek && (Eo = !0), ST(Qk, Vk);
      if (Vk += 10, Qk.precision = Vk, Xk = (Ck = kT(Kk)).charAt(0), Tk = XT(uk), !(Math.abs(Tk) < 15e14)) return Gk = ST(Qk, Vk + 2, Jk).times(Tk + ""), uk = TT(new Qk(Xk + "." + Ck.slice(1)), Vk - 10).plus(Gk), Qk.precision = Jk, null == ek ? (Eo = !0, iT(uk, Jk)) : uk;
      for (; Xk < 7 && 1 != Xk || 1 == Xk && Ck.charAt(1) > 3;) Xk = (Ck = kT((uk = uk.times(kk)).d)).charAt(0), dk++;
      for (Tk = XT(uk), Xk > 1 ? (uk = new Qk("0." + Ck), Tk++) : uk = new Qk(Xk + "." + Ck.slice(1)), ik = wk = uk = eT(uk.minus(ho), uk.plus(ho), Vk), Yk = iT(uk.times(uk), Vk), Sk = 3;;) {
        if (wk = iT(wk.times(Yk), Vk), kT((Gk = ik.plus(eT(wk, new Qk(Sk), Vk))).d).slice(0, Vk) === kT(ik.d).slice(0, Vk)) return ik = ik.times(2), 0 !== Tk && (ik = ik.plus(ST(Qk, Vk + 2, Jk).times(Tk + ""))), ik = eT(ik, new Qk(dk), Vk), Qk.precision = Jk, null == ek ? (Eo = !0, iT(ik, Jk)) : ik;
        ik = Gk, Sk += 2
      }
    }

    function wT(kk, ek) {
      var Ck, Xk, Sk;
      for ((Ck = ek.indexOf(".")) > -1 && (ek = ek.replace(".", "")), (Xk = ek.search(/e/i)) > 0 ? (Ck < 0 && (Ck = Xk), Ck += +ek.slice(Xk + 1), ek = ek.substring(0, Xk)) : Ck < 0 && (Ck = ek.length), Xk = 0; 48 === ek.charCodeAt(Xk);) ++Xk;
      for (Sk = ek.length; 48 === ek.charCodeAt(Sk - 1);) --Sk;
      if (ek = ek.slice(Xk, Sk)) {
        if (Sk -= Xk, Ck = Ck - Xk - 1, kk.e = Wo(Ck / 7), kk.d = [], Xk = (Ck + 1) % 7, Ck < 0 && (Xk += 7), Xk < Sk) {
          for (Xk && kk.d.push(+ek.slice(0, Xk)), Sk -= 7; Xk < Sk;) kk.d.push(+ek.slice(Xk, Xk += 7));
          Xk = 7 - (ek = ek.slice(Xk)).length
        } else Xk -= Sk;
        for (; Xk--;) ek += "0";
        if (kk.d.push(+ek), Eo && (kk.e > go || kk.e < -go)) throw Error(to + Ck)
      } else kk.s = 0, kk.e = 0, kk.d = [0];
      return kk
    }

    function iT(kk, ek, Ck) {
      var Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk = kk.d;
      for (wk = 1, Tk = dk[0]; Tk >= 10; Tk /= 10) wk++;
      if ((Xk = ek - wk) < 0) Xk += 7, Sk = ek, Vk = dk[Yk = 0];
      else {
        if ((Yk = Math.ceil((Xk + 1) / 7)) >= (Tk = dk.length)) return kk;
        for (Vk = Tk = dk[Yk], wk = 1; Tk >= 10; Tk /= 10) wk++;
        Sk = (Xk %= 7) - 7 + wk
      }
      if (void 0 !== Ck && (ik = Vk / (Tk = Ho(10, wk - Sk - 1)) % 10 | 0, Gk = ek < 0 || void 0 !== dk[Yk + 1] || Vk % Tk, Gk = Ck < 4 ? (ik || Gk) && (0 == Ck || Ck == (kk.s < 0 ? 3 : 2)) : ik > 5 || 5 == ik && (4 == Ck || Gk || 6 == Ck && (Xk > 0 ? Sk > 0 ? Vk / Ho(10, wk - Sk) : 0 : dk[Yk - 1]) % 10 & 1 || Ck == (kk.s < 0 ? 8 : 7))), ek < 1 || !dk[0]) return Gk ? (Tk = XT(kk), dk.length = 1, ek = ek - Tk - 1, dk[0] = Ho(10, (7 - ek % 7) % 7), kk.e = Wo(-ek / 7) || 0) : (dk.length = 1, dk[0] = kk.e = kk.s = 0), kk;
      if (0 == Xk ? (dk.length = Yk, Tk = 1, Yk--) : (dk.length = Yk + 1, Tk = Ho(10, 7 - Xk), dk[Yk] = Sk > 0 ? (Vk / Ho(10, wk - Sk) % Ho(10, Sk) | 0) * Tk : 0), Gk)
        for (;;) {
          if (0 == Yk) {
            (dk[0] += Tk) == mo && (dk[0] = 1, ++kk.e);
            break
          }
          if (dk[Yk] += Tk, dk[Yk] != mo) break;
          dk[Yk--] = 0, Tk = 1
        }
      for (Xk = dk.length; 0 === dk[--Xk];) dk.pop();
      if (Eo && (kk.e > go || kk.e < -go)) throw Error(to + XT(kk));
      return kk
    }

    function GT(kk, ek) {
      var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk = kk.constructor,
        Kk = uk.precision;
      if (!kk.s || !ek.s) return ek.s ? ek.s = -ek.s : ek = new uk(kk), Eo ? iT(ek, Kk) : ek;
      if (Gk = kk.d, dk = ek.d, Xk = ek.e, Vk = kk.e, Gk = Gk.slice(), wk = Vk - Xk) {
        for ((Yk = wk < 0) ? (Ck = Gk, wk = -wk, ik = dk.length) : (Ck = dk, Xk = Vk, ik = Gk.length), wk > (Sk = Math.max(Math.ceil(Kk / 7), ik) + 2) && (wk = Sk, Ck.length = 1), Ck.reverse(), Sk = wk; Sk--;) Ck.push(0);
        Ck.reverse()
      } else {
        for ((Yk = (Sk = Gk.length) < (ik = dk.length)) && (ik = Sk), Sk = 0; Sk < ik; Sk++)
          if (Gk[Sk] != dk[Sk]) {
            Yk = Gk[Sk] < dk[Sk];
            break
          } wk = 0
      }
      for (Yk && (Ck = Gk, Gk = dk, dk = Ck, ek.s = -ek.s), ik = Gk.length, Sk = dk.length - ik; Sk > 0; --Sk) Gk[ik++] = 0;
      for (Sk = dk.length; Sk > wk;) {
        if (Gk[--Sk] < dk[Sk]) {
          for (Tk = Sk; Tk && 0 === Gk[--Tk];) Gk[Tk] = mo - 1;
          --Gk[Tk], Gk[Sk] += mo
        }
        Gk[Sk] -= dk[Sk]
      }
      for (; 0 === Gk[--ik];) Gk.pop();
      for (; 0 === Gk[0]; Gk.shift()) --Xk;
      return Gk[0] ? (ek.d = Gk, ek.e = Xk, Eo ? iT(ek, Kk) : ek) : new uk(0)
    }

    function VT(kk, ek, Ck) {
      var Xk, Sk = XT(kk),
        Tk = kT(kk.d),
        wk = Tk.length;
      return ek ? (Ck && (Xk = Ck - wk) > 0 ? Tk = Tk.charAt(0) + "." + Tk.slice(1) + oT(Xk) : wk > 1 && (Tk = Tk.charAt(0) + "." + Tk.slice(1)), Tk = Tk + (Sk < 0 ? "e" : "e+") + Sk) : Sk < 0 ? (Tk = "0." + oT(-Sk - 1) + Tk, Ck && (Xk = Ck - wk) > 0 && (Tk += oT(Xk))) : Sk >= wk ? (Tk += oT(Sk + 1 - wk), Ck && (Xk = Ck - Sk - 1) > 0 && (Tk = Tk + "." + oT(Xk))) : ((Xk = Sk + 1) < wk && (Tk = Tk.slice(0, Xk) + "." + Tk.slice(Xk)), Ck && (Xk = Ck - wk) > 0 && (Sk + 1 === wk && (Tk += "."), Tk += oT(Xk))), kk.s < 0 ? "-" + Tk : Tk
    }

    function YT(kk, ek) {
      if (kk.length > ek) return kk.length = ek, !0
    }

    function dT(kk) {
      if (!kk || "object" !== typeof kk) throw Error(so + "Object expected");
      var ek, Ck, Xk, Sk = ["precision", 1, Do, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (ek = 0; ek < Sk.length; ek += 3)
        if (void 0 !== (Xk = kk[Ck = Sk[ek]])) {
          if (!(Wo(Xk) === Xk && Xk >= Sk[ek + 1] && Xk <= Sk[ek + 2])) throw Error(Io + Ck + ": " + Xk);
          this[Ck] = Xk
        } if (void 0 !== (Xk = kk[Ck = "LN10"])) {
        if (Xk != Math.LN10) throw Error(Io + Ck + ": " + Xk);
        this[Ck] = new this(Xk)
      }
      return this
    }
    var uT = function kk(ek) {
      var Ck, Xk, Sk;

      function Tk(kk) {
        var ek = this;
        if (!(ek instanceof Tk)) return new Tk(kk);
        if (ek.constructor = Tk, kk instanceof Tk) return ek.s = kk.s, ek.e = kk.e, void(ek.d = (kk = kk.d) ? kk.slice() : kk);
        if ("number" === typeof kk) {
          if (0 * kk !== 0) throw Error(Io + kk);
          if (kk > 0) ek.s = 1;
          else {
            if (!(kk < 0)) return ek.s = 0, ek.e = 0, void(ek.d = [0]);
            kk = -kk, ek.s = -1
          }
          return kk === ~~kk && kk < 1e7 ? (ek.e = 0, void(ek.d = [kk])) : wT(ek, kk.toString())
        }
        if ("string" !== typeof kk) throw Error(Io + kk);
        if (45 === kk.charCodeAt(0) ? (kk = kk.slice(1), ek.s = -1) : ek.s = 1, !vo.test(kk)) throw Error(Io + kk);
        wT(ek, kk)
      }
      if (Tk.prototype = No, Tk.ROUND_UP = 0, Tk.ROUND_DOWN = 1, Tk.ROUND_CEIL = 2, Tk.ROUND_FLOOR = 3, Tk.ROUND_HALF_UP = 4, Tk.ROUND_HALF_DOWN = 5, Tk.ROUND_HALF_EVEN = 6, Tk.ROUND_HALF_CEIL = 7, Tk.ROUND_HALF_FLOOR = 8, Tk.clone = kk, Tk.config = Tk.set = dT, void 0 === ek && (ek = {}), ek)
        for (Sk = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ck = 0; Ck < Sk.length;) ek.hasOwnProperty(Xk = Sk[Ck++]) || (ek[Xk] = this[Xk]);
      return Tk.config(ek), Tk
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    ho = new uT(1);
    var KT, QT = uT;
    ! function(kk) {
      kk.AED = "aed", kk.AFN = "afn", kk.ALL = "all", kk.AMD = "amd", kk.ANG = "ang", kk.AOA = "aoa", kk.ARS = "ars", kk.AUD = "aud", kk.AWG = "awg", kk.AZN = "azn", kk.BAM = "bam", kk.BBD = "bbd", kk.BDT = "bdt", kk.BGN = "bgn", kk.BHD = "bhd", kk.BIF = "bif", kk.BMD = "bmd", kk.BND = "bnd", kk.BOB = "bob", kk.BOV = "bov", kk.BRL = "brl", kk.BSD = "bsd", kk.BTN = "btn", kk.BWP = "bwp", kk.BYN = "byn", kk.BYR = "byr", kk.BZD = "bzd", kk.CAD = "cad", kk.CDF = "cdf", kk.CHE = "che", kk.CHF = "chf", kk.CHW = "chw", kk.CLF = "clf", kk.CLP = "clp", kk.CNY = "cny", kk.COP = "cop", kk.COU = "cou", kk.CRC = "crc", kk.CUC = "cuc", kk.CUP = "cup", kk.CVE = "cve", kk.CZK = "czk", kk.DJF = "djf", kk.DKK = "dkk", kk.DOP = "dop", kk.DZD = "dzd", kk.EGP = "egp", kk.ERN = "ern", kk.ETB = "etb", kk.EUR = "eur", kk.FJD = "fjd", kk.FKP = "fkp", kk.GBP = "gbp", kk.GEL = "gel", kk.GHS = "ghs", kk.GIP = "gip", kk.GMD = "gmd", kk.GNF = "gnf", kk.GTQ = "gtq", kk.GYD = "gyd", kk.HKD = "hkd", kk.HNL = "hnl", kk.HRK = "hrk", kk.HTG = "htg", kk.HUF = "huf", kk.IDR = "idr", kk.ILS = "ils", kk.INR = "inr", kk.IQD = "iqd", kk.IRR = "irr", kk.ISK = "isk", kk.JMD = "jmd", kk.JOD = "jod", kk.JPY = "jpy", kk.KES = "kes", kk.KGS = "kgs", kk.KHR = "khr", kk.KMF = "kmf", kk.KPW = "kpw", kk.KRW = "krw", kk.KWD = "kwd", kk.KYD = "kyd", kk.KZT = "kzt", kk.LAK = "lak", kk.LBP = "lbp", kk.LKR = "lkr", kk.LRD = "lrd", kk.LSL = "lsl", kk.LTL = "ltl", kk.LVL = "lvl", kk.LYD = "lyd", kk.MAD = "mad", kk.MDL = "mdl", kk.MGA = "mga", kk.MKD = "mkd", kk.MMK = "mmk", kk.MNT = "mnt", kk.MOP = "mop", kk.MRO = "mro", kk.MUR = "mur", kk.MVR = "mvr", kk.MWK = "mwk", kk.MXN = "mxn", kk.MXV = "mxv", kk.MYR = "myr", kk.MZN = "mzn", kk.NAD = "nad", kk.NGN = "ngn", kk.NIO = "nio", kk.NOK = "nok", kk.NPR = "npr", kk.NZD = "nzd", kk.OMR = "omr", kk.PAB = "pab", kk.PEN = "pen", kk.PGK = "pgk", kk.PHP = "php", kk.PKR = "pkr", kk.PLN = "pln", kk.PYG = "pyg", kk.QAR = "qar", kk.RON = "ron", kk.RSD = "rsd", kk.RUB = "rub", kk.RWF = "rwf", kk.SAR = "sar", kk.SBD = "sbd", kk.SCR = "scr", kk.SDG = "sdg", kk.SEK = "sek", kk.SGD = "sgd", kk.SHP = "shp", kk.SLL = "sll", kk.SOS = "sos", kk.SRD = "srd", kk.SSP = "ssp", kk.STD = "std", kk.SVC = "svc", kk.SYP = "syp", kk.SZL = "szl", kk.THB = "thb", kk.TJS = "tjs", kk.TMT = "tmt", kk.TND = "tnd", kk.TOP = "top", kk.TRY = "try", kk.TTD = "ttd", kk.TWD = "twd", kk.TZS = "tzs", kk.UAH = "uah", kk.UGX = "ugx", kk.USD = "usd", kk.USN = "usn", kk.USS = "uss", kk.UYI = "uyi", kk.UYU = "uyu", kk.UZS = "uzs", kk.VEF = "vef", kk.VND = "vnd", kk.VUV = "vuv", kk.WST = "wst", kk.XAF = "xaf", kk.XAG = "xag", kk.XAU = "xau", kk.XBA = "xba", kk.XBB = "xbb", kk.XBC = "xbc", kk.XBD = "xbd", kk.XCD = "xcd", kk.XDR = "xdr", kk.XFU = "xfu", kk.XOF = "xof", kk.XPD = "xpd", kk.XPF = "xpf", kk.XPT = "xpt", kk.XSU = "xsu", kk.XTS = "xts", kk.XUA = "xua", kk.YER = "yer", kk.ZAR = "zar", kk.ZMW = "zmw", kk.ZWL = "zwl"
    }(KT || (KT = {}));
    const JT = {
      [KT.AED]: 2,
      [KT.AFN]: 2,
      [KT.ALL]: 2,
      [KT.AMD]: 2,
      [KT.ANG]: 2,
      [KT.AOA]: 2,
      [KT.ARS]: 2,
      [KT.AUD]: 2,
      [KT.AWG]: 2,
      [KT.AZN]: 2,
      [KT.BAM]: 2,
      [KT.BBD]: 2,
      [KT.BDT]: 2,
      [KT.BGN]: 2,
      [KT.BHD]: 3,
      [KT.BIF]: 0,
      [KT.BMD]: 2,
      [KT.BND]: 2,
      [KT.BOB]: 2,
      [KT.BOV]: 2,
      [KT.BRL]: 2,
      [KT.BSD]: 2,
      [KT.BTN]: 2,
      [KT.BWP]: 2,
      [KT.BYR]: 0,
      [KT.BYN]: 2,
      [KT.BZD]: 2,
      [KT.CAD]: 2,
      [KT.CDF]: 2,
      [KT.CHE]: 2,
      [KT.CHF]: 2,
      [KT.CHW]: 2,
      [KT.CLF]: 0,
      [KT.CLP]: 0,
      [KT.CNY]: 2,
      [KT.COP]: 2,
      [KT.COU]: 2,
      [KT.CRC]: 2,
      [KT.CUC]: 2,
      [KT.CUP]: 2,
      [KT.CVE]: 2,
      [KT.CZK]: 2,
      [KT.DJF]: 0,
      [KT.DKK]: 2,
      [KT.DOP]: 2,
      [KT.DZD]: 2,
      [KT.EGP]: 2,
      [KT.ERN]: 2,
      [KT.ETB]: 2,
      [KT.EUR]: 2,
      [KT.FJD]: 2,
      [KT.FKP]: 2,
      [KT.GBP]: 2,
      [KT.GEL]: 2,
      [KT.GHS]: 2,
      [KT.GIP]: 2,
      [KT.GMD]: 2,
      [KT.GNF]: 0,
      [KT.GTQ]: 2,
      [KT.GYD]: 2,
      [KT.HKD]: 2,
      [KT.HNL]: 2,
      [KT.HRK]: 2,
      [KT.HTG]: 2,
      [KT.HUF]: 2,
      [KT.IDR]: 2,
      [KT.ILS]: 2,
      [KT.INR]: 2,
      [KT.IQD]: 3,
      [KT.IRR]: 2,
      [KT.ISK]: 0,
      [KT.JMD]: 2,
      [KT.JOD]: 3,
      [KT.JPY]: 0,
      [KT.KES]: 2,
      [KT.KGS]: 2,
      [KT.KHR]: 2,
      [KT.KMF]: 0,
      [KT.KPW]: 2,
      [KT.KRW]: 0,
      [KT.KWD]: 3,
      [KT.KYD]: 2,
      [KT.KZT]: 2,
      [KT.LAK]: 2,
      [KT.LBP]: 2,
      [KT.LKR]: 2,
      [KT.LRD]: 2,
      [KT.LSL]: 2,
      [KT.LTL]: 2,
      [KT.LVL]: 2,
      [KT.LYD]: 3,
      [KT.MAD]: 2,
      [KT.MDL]: 2,
      [KT.MGA]: 2,
      [KT.MKD]: 2,
      [KT.MMK]: 2,
      [KT.MNT]: 2,
      [KT.MOP]: 2,
      [KT.MRO]: 2,
      [KT.MUR]: 2,
      [KT.MVR]: 2,
      [KT.MWK]: 2,
      [KT.MXN]: 2,
      [KT.MXV]: 2,
      [KT.MYR]: 2,
      [KT.MZN]: 2,
      [KT.NAD]: 2,
      [KT.NGN]: 2,
      [KT.NIO]: 2,
      [KT.NOK]: 2,
      [KT.NPR]: 2,
      [KT.NZD]: 2,
      [KT.OMR]: 3,
      [KT.PAB]: 2,
      [KT.PEN]: 2,
      [KT.PGK]: 2,
      [KT.PHP]: 2,
      [KT.PKR]: 2,
      [KT.PLN]: 2,
      [KT.PYG]: 0,
      [KT.QAR]: 2,
      [KT.RON]: 2,
      [KT.RSD]: 2,
      [KT.RUB]: 2,
      [KT.RWF]: 0,
      [KT.SAR]: 2,
      [KT.SBD]: 2,
      [KT.SCR]: 2,
      [KT.SDG]: 2,
      [KT.SEK]: 2,
      [KT.SGD]: 2,
      [KT.SHP]: 2,
      [KT.SLL]: 2,
      [KT.SOS]: 2,
      [KT.SRD]: 2,
      [KT.SSP]: 2,
      [KT.STD]: 2,
      [KT.SVC]: 2,
      [KT.SYP]: 2,
      [KT.SZL]: 2,
      [KT.THB]: 2,
      [KT.TJS]: 2,
      [KT.TMT]: 2,
      [KT.TND]: 3,
      [KT.TOP]: 2,
      [KT.TRY]: 2,
      [KT.TTD]: 2,
      [KT.TWD]: 2,
      [KT.TZS]: 2,
      [KT.UAH]: 2,
      [KT.UGX]: 0,
      [KT.USD]: 2,
      [KT.USN]: 2,
      [KT.USS]: 2,
      [KT.UYI]: 0,
      [KT.UYU]: 2,
      [KT.UZS]: 2,
      [KT.VEF]: 2,
      [KT.VND]: 0,
      [KT.VUV]: 0,
      [KT.WST]: 2,
      [KT.XAF]: 0,
      [KT.XAG]: 0,
      [KT.XAU]: 0,
      [KT.XBA]: 0,
      [KT.XBB]: 0,
      [KT.XBC]: 0,
      [KT.XBD]: 0,
      [KT.XCD]: 2,
      [KT.XDR]: 0,
      [KT.XFU]: 0,
      [KT.XOF]: 0,
      [KT.XPD]: 0,
      [KT.XPF]: 0,
      [KT.XPT]: 0,
      [KT.XSU]: 0,
      [KT.XTS]: 0,
      [KT.XUA]: 0,
      [KT.YER]: 2,
      [KT.ZAR]: 2,
      [KT.ZMW]: 2,
      [KT.ZWL]: 2
    };
    var PT, xT = {
        formatPrice: function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Ck,
            currency: Xk
          } = kk;
          return Intl.NumberFormat(ek, {
            style: "currency",
            currency: Xk
          }).format(function(kk, ek) {
            const Ck = JT[ek];
            if (null == Ck) return console.warn(`Unexpected currency ${ek}`), kk;
            return new QT(kk).dividedBy(10 ** Ck).toNumber()
          }(Ck, Xk))
        }
      },
      cT = {
        exports: {}
      };
    PT || (PT = 1, function(kk, ek) {
      var Ck = "__lodash_hash_undefined__",
        Xk = 9007199254740991,
        Tk = "[object Arguments]",
        wk = "[object Array]",
        ik = "[object Boolean]",
        Gk = "[object Date]",
        Vk = "[object Error]",
        Yk = "[object Function]",
        dk = "[object Map]",
        uk = "[object Number]",
        Kk = "[object Object]",
        Qk = "[object Promise]",
        Jk = "[object RegExp]",
        Pk = "[object Set]",
        xk = "[object String]",
        ck = "[object Symbol]",
        Ak = "[object WeakMap]",
        yk = "[object ArrayBuffer]",
        Uk = "[object DataView]",
        Rk = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        lk = /^\w*$/,
        pk = /^\./,
        nk = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        fk = /\\(\\)?/g,
        Zk = /^\[object .+?Constructor\]$/,
        ak = /^(?:0|[1-9]\d*)$/,
        qk = {};
      qk["[object Float32Array]"] = qk["[object Float64Array]"] = qk["[object Int8Array]"] = qk["[object Int16Array]"] = qk["[object Int32Array]"] = qk["[object Uint8Array]"] = qk["[object Uint8ClampedArray]"] = qk["[object Uint16Array]"] = qk["[object Uint32Array]"] = !0, qk[Tk] = qk[wk] = qk[yk] = qk[ik] = qk[Uk] = qk[Gk] = qk[Vk] = qk[Yk] = qk[dk] = qk[uk] = qk[Kk] = qk[Jk] = qk[Pk] = qk[xk] = qk[Ak] = !1;
      var bk = "object" == typeof Sk && Sk && Sk.Object === Object && Sk,
        rk = "object" == typeof self && self && self.Object === Object && self,
        Mk = bk || rk || Function("return this")(),
        jk = ek && !ek.nodeType && ek,
        Lk = jk && kk && !kk.nodeType && kk,
        zk = Lk && Lk.exports === jk && bk.process,
        hk = function() {
          try {
            return zk && zk.binding("util")
          } catch (kk) {}
        }(),
        Dk = hk && hk.isTypedArray;

      function Ek(kk, ek) {
        for (var Ck = -1, Xk = kk ? kk.length : 0; ++Ck < Xk && !1 !== ek(kk[Ck], Ck, kk););
        return kk
      }

      function sk(kk, ek) {
        for (var Ck = -1, Xk = kk ? kk.length : 0; ++Ck < Xk;)
          if (ek(kk[Ck], Ck, kk)) return !0;
        return !1
      }

      function Ik(kk) {
        var ek = !1;
        if (null != kk && "function" != typeof kk.toString) try {
          ek = !!(kk + "")
        } catch (Ck) {}
        return ek
      }

      function tk(kk) {
        var ek = -1,
          Ck = Array(kk.size);
        return kk.forEach((function(kk, Xk) {
          Ck[++ek] = [Xk, kk]
        })), Ck
      }

      function Wk(kk, ek) {
        return function(Ck) {
          return kk(ek(Ck))
        }
      }

      function Hk(kk) {
        var ek = -1,
          Ck = Array(kk.size);
        return kk.forEach((function(kk) {
          Ck[++ek] = kk
        })), Ck
      }
      var vk = Array.prototype,
        mk = Function.prototype,
        Ok = Object.prototype,
        gk = Mk["__core-js_shared__"],
        Nk = function() {
          var kk = /[^.]+$/.exec(gk && gk.keys && gk.keys.IE_PROTO || "");
          return kk ? "Symbol(src)_1." + kk : ""
        }(),
        Bk = mk.toString,
        Fk = Ok.hasOwnProperty,
        ke = Ok.toString,
        ee = RegExp("^" + Bk.call(Fk).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        Ce = Mk.Symbol,
        Xe = Mk.Uint8Array,
        Se = Wk(Object.getPrototypeOf, Object),
        oe = Object.create,
        Te = Ok.propertyIsEnumerable,
        we = vk.splice,
        ie = Wk(Object.keys, Object),
        Ge = Ie(Mk, "DataView"),
        Ve = Ie(Mk, "Map"),
        Ye = Ie(Mk, "Promise"),
        de = Ie(Mk, "Set"),
        ue = Ie(Mk, "WeakMap"),
        Ke = Ie(Object, "create"),
        Qe = Ne(Ge),
        Je = Ne(Ve),
        Pe = Ne(Ye),
        xe = Ne(de),
        ce = Ne(ue),
        Ae = Ce ? Ce.prototype : void 0,
        ye = Ae ? Ae.valueOf : void 0,
        Ue = Ae ? Ae.toString : void 0;

      function Re(kk) {
        var ek = -1,
          Ck = kk ? kk.length : 0;
        for (this.clear(); ++ek < Ck;) {
          var Xk = kk[ek];
          this.set(Xk[0], Xk[1])
        }
      }

      function le(kk) {
        var ek = -1,
          Ck = kk ? kk.length : 0;
        for (this.clear(); ++ek < Ck;) {
          var Xk = kk[ek];
          this.set(Xk[0], Xk[1])
        }
      }

      function pe(kk) {
        var ek = -1,
          Ck = kk ? kk.length : 0;
        for (this.clear(); ++ek < Ck;) {
          var Xk = kk[ek];
          this.set(Xk[0], Xk[1])
        }
      }

      function ne(kk) {
        var ek = -1,
          Ck = kk ? kk.length : 0;
        for (this.__data__ = new pe; ++ek < Ck;) this.add(kk[ek])
      }

      function fe(kk) {
        this.__data__ = new le(kk)
      }

      function Ze(kk, ek) {
        var Ck = eC(kk) || kC(kk) ? function(kk, ek) {
            for (var Ck = -1, Xk = Array(kk); ++Ck < kk;) Xk[Ck] = ek(Ck);
            return Xk
          }(kk.length, String) : [],
          Xk = Ck.length,
          Sk = !!Xk;
        for (var Tk in kk) !Fk.call(kk, Tk) || Sk && ("length" == Tk || We(Tk, Xk)) || Ck.push(Tk);
        return Ck
      }

      function ae(kk, ek) {
        for (var Ck = kk.length; Ck--;)
          if (Fe(kk[Ck][0], ek)) return Ck;
        return -1
      }
      Re.prototype.clear = function() {
        this.__data__ = Ke ? Ke(null) : {}
      }, Re.prototype.delete = function(kk) {
        return this.has(kk) && delete this.__data__[kk]
      }, Re.prototype.get = function(kk) {
        var ek = this.__data__;
        if (Ke) {
          var Xk = ek[kk];
          return Xk === Ck ? void 0 : Xk
        }
        return Fk.call(ek, kk) ? ek[kk] : void 0
      }, Re.prototype.has = function(kk) {
        var ek = this.__data__;
        return Ke ? void 0 !== ek[kk] : Fk.call(ek, kk)
      }, Re.prototype.set = function(kk, ek) {
        return this.__data__[kk] = Ke && void 0 === ek ? Ck : ek, this
      }, le.prototype.clear = function() {
        this.__data__ = []
      }, le.prototype.delete = function(kk) {
        var ek = this.__data__,
          Ck = ae(ek, kk);
        return !(Ck < 0) && (Ck == ek.length - 1 ? ek.pop() : we.call(ek, Ck, 1), !0)
      }, le.prototype.get = function(kk) {
        var ek = this.__data__,
          Ck = ae(ek, kk);
        return Ck < 0 ? void 0 : ek[Ck][1]
      }, le.prototype.has = function(kk) {
        return ae(this.__data__, kk) > -1
      }, le.prototype.set = function(kk, ek) {
        var Ck = this.__data__,
          Xk = ae(Ck, kk);
        return Xk < 0 ? Ck.push([kk, ek]) : Ck[Xk][1] = ek, this
      }, pe.prototype.clear = function() {
        this.__data__ = {
          hash: new Re,
          map: new(Ve || le),
          string: new Re
        }
      }, pe.prototype.delete = function(kk) {
        return se(this, kk).delete(kk)
      }, pe.prototype.get = function(kk) {
        return se(this, kk).get(kk)
      }, pe.prototype.has = function(kk) {
        return se(this, kk).has(kk)
      }, pe.prototype.set = function(kk, ek) {
        return se(this, kk).set(kk, ek), this
      }, ne.prototype.add = ne.prototype.push = function(kk) {
        return this.__data__.set(kk, Ck), this
      }, ne.prototype.has = function(kk) {
        return this.__data__.has(kk)
      }, fe.prototype.clear = function() {
        this.__data__ = new le
      }, fe.prototype.delete = function(kk) {
        return this.__data__.delete(kk)
      }, fe.prototype.get = function(kk) {
        return this.__data__.get(kk)
      }, fe.prototype.has = function(kk) {
        return this.__data__.has(kk)
      }, fe.prototype.set = function(kk, ek) {
        var Ck = this.__data__;
        if (Ck instanceof le) {
          var Xk = Ck.__data__;
          if (!Ve || Xk.length < 199) return Xk.push([kk, ek]), this;
          Ck = this.__data__ = new pe(Xk)
        }
        return Ck.set(kk, ek), this
      };
      var qe = function(kk, ek, Ck) {
        for (var Xk = -1, Sk = Object(kk), Tk = Ck(kk), wk = Tk.length; wk--;) {
          var ik = Tk[++Xk];
          if (!1 === ek(Sk[ik], ik, Sk)) break
        }
        return kk
      };

      function be(kk, ek) {
        return kk && qe(kk, ek, VC)
      }

      function re(kk, ek) {
        for (var Ck = 0, Xk = (ek = He(ek, kk) ? [ek] : De(ek)).length; null != kk && Ck < Xk;) kk = kk[ge(ek[Ck++])];
        return Ck && Ck == Xk ? kk : void 0
      }

      function Me(kk, ek) {
        return null != kk && ek in Object(kk)
      }

      function je(kk, ek, Ck, Xk, Sk) {
        return kk === ek || (null == kk || null == ek || !oC(kk) && !TC(ek) ? kk !== kk && ek !== ek : function(kk, ek, Ck, Xk, Sk, Yk) {
          var Qk = eC(kk),
            Ak = eC(ek),
            Rk = wk,
            lk = wk;
          Qk || (Rk = (Rk = te(kk)) == Tk ? Kk : Rk), Ak || (lk = (lk = te(ek)) == Tk ? Kk : lk);
          var pk = Rk == Kk && !Ik(kk),
            nk = lk == Kk && !Ik(ek),
            fk = Rk == lk;
          if (fk && !pk) return Yk || (Yk = new fe), Qk || GC(kk) ? Ee(kk, ek, Ck, Xk, Sk, Yk) : function(kk, ek, Ck, Xk, Sk, Tk, wk) {
            switch (Ck) {
              case Uk:
                if (kk.byteLength != ek.byteLength || kk.byteOffset != ek.byteOffset) return !1;
                kk = kk.buffer, ek = ek.buffer;
              case yk:
                return !(kk.byteLength != ek.byteLength || !Xk(new Xe(kk), new Xe(ek)));
              case ik:
              case Gk:
              case uk:
                return Fe(+kk, +ek);
              case Vk:
                return kk.name == ek.name && kk.message == ek.message;
              case Jk:
              case xk:
                return kk == ek + "";
              case dk:
                var Yk = tk;
              case Pk:
                var Kk = 2 & Tk;
                if (Yk || (Yk = Hk), kk.size != ek.size && !Kk) return !1;
                var Qk = wk.get(kk);
                if (Qk) return Qk == ek;
                Tk |= 1, wk.set(kk, ek);
                var Ak = Ee(Yk(kk), Yk(ek), Xk, Sk, Tk, wk);
                return wk.delete(kk), Ak;
              case ck:
                if (ye) return ye.call(kk) == ye.call(ek)
            }
            return !1
          }(kk, ek, Rk, Ck, Xk, Sk, Yk);
          if (!(2 & Sk)) {
            var Zk = pk && Fk.call(kk, "__wrapped__"),
              ak = nk && Fk.call(ek, "__wrapped__");
            if (Zk || ak) {
              var qk = Zk ? kk.value() : kk,
                bk = ak ? ek.value() : ek;
              return Yk || (Yk = new fe), Ck(qk, bk, Xk, Sk, Yk)
            }
          }
          return !!fk && (Yk || (Yk = new fe), function(kk, ek, Ck, Xk, Sk, Tk) {
            var wk = 2 & Sk,
              ik = VC(kk),
              Gk = ik.length,
              Vk = VC(ek),
              Yk = Vk.length;
            if (Gk != Yk && !wk) return !1;
            for (var dk = Gk; dk--;) {
              var uk = ik[dk];
              if (!(wk ? uk in ek : Fk.call(ek, uk))) return !1
            }
            var Kk = Tk.get(kk);
            if (Kk && Tk.get(ek)) return Kk == ek;
            var Qk = !0;
            Tk.set(kk, ek), Tk.set(ek, kk);
            for (var Jk = wk; ++dk < Gk;) {
              var Pk = kk[uk = ik[dk]],
                xk = ek[uk];
              if (Xk) var ck = wk ? Xk(xk, Pk, uk, ek, kk, Tk) : Xk(Pk, xk, uk, kk, ek, Tk);
              if (!(void 0 === ck ? Pk === xk || Ck(Pk, xk, Xk, Sk, Tk) : ck)) {
                Qk = !1;
                break
              }
              Jk || (Jk = "constructor" == uk)
            }
            if (Qk && !Jk) {
              var Ak = kk.constructor,
                yk = ek.constructor;
              Ak == yk || !("constructor" in kk) || !("constructor" in ek) || "function" == typeof Ak && Ak instanceof Ak && "function" == typeof yk && yk instanceof yk || (Qk = !1)
            }
            return Tk.delete(kk), Tk.delete(ek), Qk
          }(kk, ek, Ck, Xk, Sk, Yk))
        }(kk, ek, je, Ck, Xk, Sk))
      }

      function Le(kk) {
        return !(!oC(kk) || (ek = kk, Nk && Nk in ek)) && (XC(kk) || Ik(kk) ? ee : Zk).test(Ne(kk));
        var ek
      }

      function ze(kk) {
        return "function" == typeof kk ? kk : null == kk ? YC : "object" == typeof kk ? eC(kk) ? (ek = kk[0], Ck = kk[1], He(ek) && ve(Ck) ? me(ge(ek), Ck) : function(kk) {
          var Xk = function(kk, ek, Ck) {
            var Xk = null == kk ? void 0 : re(kk, ek);
            return void 0 === Xk ? Ck : Xk
          }(kk, ek);
          return void 0 === Xk && Xk === Ck ? function(kk, ek) {
            return null != kk && function(kk, ek, Ck) {
              ek = He(ek, kk) ? [ek] : De(ek);
              for (var Xk, Sk = -1, Tk = ek.length; ++Sk < Tk;) {
                var wk = ge(ek[Sk]);
                if (!(Xk = null != kk && Ck(kk, wk))) break;
                kk = kk[wk]
              }
              return Xk || !!(Tk = kk ? kk.length : 0) && SC(Tk) && We(wk, Tk) && (eC(kk) || kC(kk))
            }(kk, ek, Me)
          }(kk, ek) : je(Ck, Xk, void 0, 3)
        }) : function(kk) {
          var ek = function(kk) {
            for (var ek = VC(kk), Ck = ek.length; Ck--;) {
              var Xk = ek[Ck],
                Sk = kk[Xk];
              ek[Ck] = [Xk, Sk, ve(Sk)]
            }
            return ek
          }(kk);
          return 1 == ek.length && ek[0][2] ? me(ek[0][0], ek[0][1]) : function(Ck) {
            return Ck === kk || function(kk, ek, Ck, Xk) {
              var Sk = Ck.length,
                Tk = Sk;
              if (null == kk) return !Tk;
              for (kk = Object(kk); Sk--;) {
                var wk = Ck[Sk];
                if (wk[2] ? wk[1] !== kk[wk[0]] : !(wk[0] in kk)) return !1
              }
              for (; ++Sk < Tk;) {
                var ik = (wk = Ck[Sk])[0],
                  Gk = kk[ik],
                  Vk = wk[1];
                if (wk[2]) {
                  if (void 0 === Gk && !(ik in kk)) return !1
                } else if (!je(Vk, Gk, Xk, 3, new fe)) return !1
              }
              return !0
            }(Ck, 0, ek)
          }
        }(kk) : function(kk) {
          return He(kk) ? (ek = ge(kk), function(kk) {
            return null == kk ? void 0 : kk[ek]
          }) : function(kk) {
            return function(ek) {
              return re(ek, kk)
            }
          }(kk);
          var ek
        }(kk);
        var ek, Ck
      }

      function he(kk) {
        if (! function(kk) {
            var ek = kk && kk.constructor,
              Ck = "function" == typeof ek && ek.prototype || Ok;
            return kk === Ck
          }(kk)) return ie(kk);
        var ek = [];
        for (var Ck in Object(kk)) Fk.call(kk, Ck) && "constructor" != Ck && ek.push(Ck);
        return ek
      }

      function De(kk) {
        return eC(kk) ? kk : Oe(kk)
      }

      function Ee(kk, ek, Ck, Xk, Sk, Tk) {
        var wk = 2 & Sk,
          ik = kk.length,
          Gk = ek.length;
        if (ik != Gk && !(wk && Gk > ik)) return !1;
        var Vk = Tk.get(kk);
        if (Vk && Tk.get(ek)) return Vk == ek;
        var Yk = -1,
          dk = !0,
          uk = 1 & Sk ? new ne : void 0;
        for (Tk.set(kk, ek), Tk.set(ek, kk); ++Yk < ik;) {
          var Kk = kk[Yk],
            Qk = ek[Yk];
          if (Xk) var Jk = wk ? Xk(Qk, Kk, Yk, ek, kk, Tk) : Xk(Kk, Qk, Yk, kk, ek, Tk);
          if (void 0 !== Jk) {
            if (Jk) continue;
            dk = !1;
            break
          }
          if (uk) {
            if (!sk(ek, (function(kk, ek) {
                if (!uk.has(ek) && (Kk === kk || Ck(Kk, kk, Xk, Sk, Tk))) return uk.add(ek)
              }))) {
              dk = !1;
              break
            }
          } else if (Kk !== Qk && !Ck(Kk, Qk, Xk, Sk, Tk)) {
            dk = !1;
            break
          }
        }
        return Tk.delete(kk), Tk.delete(ek), dk
      }

      function se(kk, ek) {
        var Ck = kk.__data__;
        return function(kk) {
          var ek = typeof kk;
          return "string" == ek || "number" == ek || "symbol" == ek || "boolean" == ek ? "__proto__" !== kk : null === kk
        }(ek) ? Ck["string" == typeof ek ? "string" : "hash"] : Ck.map
      }

      function Ie(kk, ek) {
        var Ck = function(kk, ek) {
          return null == kk ? void 0 : kk[ek]
        }(kk, ek);
        return Le(Ck) ? Ck : void 0
      }
      var te = function(kk) {
        return ke.call(kk)
      };

      function We(kk, ek) {
        return !!(ek = null == ek ? Xk : ek) && ("number" == typeof kk || ak.test(kk)) && kk > -1 && kk % 1 == 0 && kk < ek
      }

      function He(kk, ek) {
        if (eC(kk)) return !1;
        var Ck = typeof kk;
        return !("number" != Ck && "symbol" != Ck && "boolean" != Ck && null != kk && !wC(kk)) || lk.test(kk) || !Rk.test(kk) || null != ek && kk in Object(ek)
      }

      function ve(kk) {
        return kk === kk && !oC(kk)
      }

      function me(kk, ek) {
        return function(Ck) {
          return null != Ck && Ck[kk] === ek && (void 0 !== ek || kk in Object(Ck))
        }
      }(Ge && te(new Ge(new ArrayBuffer(1))) != Uk || Ve && te(new Ve) != dk || Ye && te(Ye.resolve()) != Qk || de && te(new de) != Pk || ue && te(new ue) != Ak) && (te = function(kk) {
        var ek = ke.call(kk),
          Ck = ek == Kk ? kk.constructor : void 0,
          Xk = Ck ? Ne(Ck) : void 0;
        if (Xk) switch (Xk) {
          case Qe:
            return Uk;
          case Je:
            return dk;
          case Pe:
            return Qk;
          case xe:
            return Pk;
          case ce:
            return Ak
        }
        return ek
      });
      var Oe = Be((function(kk) {
        var ek;
        kk = null == (ek = kk) ? "" : function(kk) {
          if ("string" == typeof kk) return kk;
          if (wC(kk)) return Ue ? Ue.call(kk) : "";
          var ek = kk + "";
          return "0" == ek && 1 / kk == -1 / 0 ? "-0" : ek
        }(ek);
        var Ck = [];
        return pk.test(kk) && Ck.push(""), kk.replace(nk, (function(kk, ek, Xk, Sk) {
          Ck.push(Xk ? Sk.replace(fk, "$1") : ek || kk)
        })), Ck
      }));

      function ge(kk) {
        if ("string" == typeof kk || wC(kk)) return kk;
        var ek = kk + "";
        return "0" == ek && 1 / kk == -1 / 0 ? "-0" : ek
      }

      function Ne(kk) {
        if (null != kk) {
          try {
            return Bk.call(kk)
          } catch (ek) {}
          try {
            return kk + ""
          } catch (ek) {}
        }
        return ""
      }

      function Be(kk, ek) {
        if ("function" != typeof kk || ek && "function" != typeof ek) throw new TypeError("Expected a function");
        var Ck = function() {
          var Xk = arguments,
            Sk = ek ? ek.apply(this, Xk) : Xk[0],
            Tk = Ck.cache;
          if (Tk.has(Sk)) return Tk.get(Sk);
          var wk = kk.apply(this, Xk);
          return Ck.cache = Tk.set(Sk, wk), wk
        };
        return Ck.cache = new(Be.Cache || pe), Ck
      }

      function Fe(kk, ek) {
        return kk === ek || kk !== kk && ek !== ek
      }

      function kC(kk) {
        return function(kk) {
          return TC(kk) && CC(kk)
        }(kk) && Fk.call(kk, "callee") && (!Te.call(kk, "callee") || ke.call(kk) == Tk)
      }
      Be.Cache = pe;
      var eC = Array.isArray;

      function CC(kk) {
        return null != kk && SC(kk.length) && !XC(kk)
      }

      function XC(kk) {
        var ek = oC(kk) ? ke.call(kk) : "";
        return ek == Yk || "[object GeneratorFunction]" == ek
      }

      function SC(kk) {
        return "number" == typeof kk && kk > -1 && kk % 1 == 0 && kk <= Xk
      }

      function oC(kk) {
        var ek = typeof kk;
        return !!kk && ("object" == ek || "function" == ek)
      }

      function TC(kk) {
        return !!kk && "object" == typeof kk
      }

      function wC(kk) {
        return "symbol" == typeof kk || TC(kk) && ke.call(kk) == ck
      }
      var iC, GC = Dk ? (iC = Dk, function(kk) {
        return iC(kk)
      }) : function(kk) {
        return TC(kk) && SC(kk.length) && !!qk[ke.call(kk)]
      };

      function VC(kk) {
        return CC(kk) ? Ze(kk) : he(kk)
      }

      function YC(kk) {
        return kk
      }
      kk.exports = function(kk, ek, Ck) {
        var Xk, Sk = eC(kk) || GC(kk);
        if (ek = ze(ek), null == Ck)
          if (Sk || oC(kk)) {
            var Tk = kk.constructor;
            Ck = Sk ? eC(kk) ? new Tk : [] : XC(Tk) && oC(Xk = Se(kk)) ? oe(Xk) : {}
          } else Ck = {};
        return (Sk ? Ek : be)(kk, (function(kk, Xk, Sk) {
          return ek(Ck, kk, Xk, Sk)
        })), Ck
      }
    }(cT, cT.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      f: AT
    } = Xk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);