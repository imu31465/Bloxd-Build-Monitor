export const id = 203;
export const ids = [203];
export const modules = {
  9777: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => iu,
      g: () => bU,
      j: () => Zj,
      k: () => IU
    });
    var Fw = {};
    Uw.r(Fw), Uw.d(Fw, {
      b: () => GF,
      f: () => yF,
      e: () => CF,
      g: () => MF,
      k: () => qF,
      m: () => KD,
      r: () => zF,
      p: () => YF,
      v: () => QD,
      y: () => DD,
      C: () => eD,
      D: () => mF,
      F: () => fF,
      G: () => jD,
      J: () => LD,
      K: () => tD,
      N: () => BF,
      L: () => kF,
      R: () => oD,
      U: () => pD
    });
    var Dw = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function uw(ww) {
      return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
    }
    var jw, pw = {
      exports: {}
    };
    var ow, Lw, Kw = (jw || (jw = 1, function(ww) {
        var Pw = Object.prototype.hasOwnProperty,
          Uw = "~";

        function Fw() {}

        function Dw(ww, Pw, Uw) {
          this.gt = ww, this.context = Pw, this.once = Uw || !1
        }

        function uw(ww, Pw, Fw, uw, jw) {
          if ("function" !== typeof Fw) throw new TypeError("The listener must be a function");
          var pw = new Dw(Fw, uw || ww, jw),
            ow = Uw ? Uw + Pw : Pw;
          return ww._events[ow] ? ww._events[ow].gt ? ww._events[ow] = [ww._events[ow], pw] : ww._events[ow].push(pw) : (ww._events[ow] = pw, ww._eventsCount++), ww
        }

        function jw(ww, Pw) {
          0 === --ww._eventsCount ? ww._events = new Fw : delete ww._events[Pw]
        }

        function pw() {
          this._events = new Fw, this._eventsCount = 0
        }
        Object.create && (Fw.prototype = Object.create(null), (new Fw).__proto__ || (Uw = !1)), pw.prototype.eventNames = function() {
          var ww, Fw, Dw = [];
          if (0 === this._eventsCount) return Dw;
          for (Fw in ww = this._events) Pw.call(ww, Fw) && Dw.push(Uw ? Fw.slice(1) : Fw);
          return Object.getOwnPropertySymbols ? Dw.concat(Object.getOwnPropertySymbols(ww)) : Dw
        }, pw.prototype.listeners = function(ww) {
          var Pw = Uw ? Uw + ww : ww,
            Fw = this._events[Pw];
          if (!Fw) return [];
          if (Fw.gt) return [Fw.gt];
          for (var Dw = 0, uw = Fw.length, jw = new Array(uw); Dw < uw; Dw++) jw[Dw] = Fw[Dw].gt;
          return jw
        }, pw.prototype.listenerCount = function(ww) {
          var Pw = Uw ? Uw + ww : ww,
            Fw = this._events[Pw];
          return Fw ? Fw.gt ? 1 : Fw.length : 0
        }, pw.prototype.emit = function(ww, Pw, Fw, Dw, uw, jw) {
          var pw = Uw ? Uw + ww : ww;
          if (!this._events[pw]) return !1;
          var ow, Lw, Kw = this._events[pw],
            tw = arguments.length;
          if (Kw.gt) {
            switch (Kw.once && this.removeListener(ww, Kw.gt, void 0, !0), tw) {
              case 1:
                return Kw.gt.call(Kw.context), !0;
              case 2:
                return Kw.gt.call(Kw.context, Pw), !0;
              case 3:
                return Kw.gt.call(Kw.context, Pw, Fw), !0;
              case 4:
                return Kw.gt.call(Kw.context, Pw, Fw, Dw), !0;
              case 5:
                return Kw.gt.call(Kw.context, Pw, Fw, Dw, uw), !0;
              case 6:
                return Kw.gt.call(Kw.context, Pw, Fw, Dw, uw, jw), !0
            }
            for (Lw = 1, ow = new Array(tw - 1); Lw < tw; Lw++) ow[Lw - 1] = arguments[Lw];
            Kw.gt.apply(Kw.context, ow)
          } else {
            var ew, Qw = Kw.length;
            for (Lw = 0; Lw < Qw; Lw++) switch (Kw[Lw].once && this.removeListener(ww, Kw[Lw].gt, void 0, !0), tw) {
              case 1:
                Kw[Lw].gt.call(Kw[Lw].context);
                break;
              case 2:
                Kw[Lw].gt.call(Kw[Lw].context, Pw);
                break;
              case 3:
                Kw[Lw].gt.call(Kw[Lw].context, Pw, Fw);
                break;
              case 4:
                Kw[Lw].gt.call(Kw[Lw].context, Pw, Fw, Dw);
                break;
              default:
                if (!ow)
                  for (ew = 1, ow = new Array(tw - 1); ew < tw; ew++) ow[ew - 1] = arguments[ew];
                Kw[Lw].gt.apply(Kw[Lw].context, ow)
            }
          }
          return !0
        }, pw.prototype.on = function(ww, Pw, Uw) {
          return uw(this, ww, Pw, Uw, !1)
        }, pw.prototype.once = function(ww, Pw, Uw) {
          return uw(this, ww, Pw, Uw, !0)
        }, pw.prototype.removeListener = function(ww, Pw, Fw, Dw) {
          var uw = Uw ? Uw + ww : ww;
          if (!this._events[uw]) return this;
          if (!Pw) return jw(this, uw), this;
          var pw = this._events[uw];
          if (pw.gt) pw.gt !== Pw || Dw && !pw.once || Fw && pw.context !== Fw || jw(this, uw);
          else {
            for (var ow = 0, Lw = [], Kw = pw.length; ow < Kw; ow++)(pw[ow].gt !== Pw || Dw && !pw[ow].once || Fw && pw[ow].context !== Fw) && Lw.push(pw[ow]);
            Lw.length ? this._events[uw] = 1 === Lw.length ? Lw[0] : Lw : jw(this, uw)
          }
          return this
        }, pw.prototype.Ke = function(ww) {
          var Pw;
          return ww ? (Pw = Uw ? Uw + ww : ww, this._events[Pw] && jw(this, Pw)) : (this._events = new Fw, this._eventsCount = 0), this
        }, pw.prototype.off = pw.prototype.removeListener, pw.prototype.addListener = pw.prototype.on, pw.prefixed = Uw, pw.EventEmitter = pw, ww.exports = pw
      }(pw)), pw.exports),
      tw = uw(Kw);
    ! function(ww) {
      ww.assertEqual = ww => ww, ww.assertIs = function(ww) {}, ww.assertNever = function(ww) {
        throw new Error
      }, ww.arrayToEnum = ww => {
        const Pw = {};
        for (const Uw of ww) Pw[Uw] = Uw;
        return Pw
      }, ww.getValidEnumValues = Pw => {
        const Uw = ww.objectKeys(Pw).filter((ww => "number" !== typeof Pw[Pw[ww]])),
          Fw = {};
        for (const ww of Uw) Fw[ww] = Pw[ww];
        return ww.objectValues(Fw)
      }, ww.objectValues = Pw => ww.objectKeys(Pw).map((function(ww) {
        return Pw[ww]
      })), ww.objectKeys = "function" === typeof Object.keys ? ww => Object.keys(ww) : ww => {
        const Pw = [];
        for (const Uw in ww) Object.prototype.hasOwnProperty.call(ww, Uw) && Pw.push(Uw);
        return Pw
      }, ww.find = (ww, Pw) => {
        for (const Uw of ww)
          if (Pw(Uw)) return Uw
      }, ww.isInteger = "function" === typeof Number.isInteger ? ww => Number.isInteger(ww) : ww => "number" === typeof ww && isFinite(ww) && Math.floor(ww) === ww, ww.joinValues = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ww.map((ww => "string" === typeof ww ? `'${ww}'` : ww)).join(Pw)
      }, ww.jsonStringifyReplacer = (ww, Pw) => "bigint" === typeof Pw ? Pw.toString() : Pw
    }(ow || (ow = {})),
    function(ww) {
      ww.mergeShapes = (ww, Pw) => ({
        ...ww,
        ...Pw
      })
    }(Lw || (Lw = {}));
    const ew = ow.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Qw = ww => {
        switch (typeof ww) {
          case "undefined":
            return ew.undefined;
          case "string":
            return ew.string;
          case "number":
            return isNaN(ww) ? ew.nan : ew.number;
          case "boolean":
            return ew.boolean;
          case "function":
            return ew.function;
          case "bigint":
            return ew.bigint;
          case "symbol":
            return ew.symbol;
          case "object":
            return Array.isArray(ww) ? ew.array : null === ww ? ew.null : ww.then && "function" === typeof ww.then && ww.catch && "function" === typeof ww.catch ? ew.promise : "undefined" !== typeof Map && ww instanceof Map ? ew.map : "undefined" !== typeof Set && ww instanceof Set ? ew.set : "undefined" !== typeof Date && ww instanceof Date ? ew.date : ew.object;
          default:
            return ew.unknown
        }
      },
      hw = ow.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Ew extends Error {
      constructor(ww) {
        var Pw;
        super(), Pw = this, this.issues = [], this.addIssue = ww => {
          this.issues = [...this.issues, ww]
        }, this.addIssues = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Pw.issues = [...Pw.issues, ...ww]
        };
        const Uw = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Uw) : this.__proto__ = Uw, this.name = "ZodError", this.issues = ww
      }
      get errors() {
        return this.issues
      }
      format(ww) {
        const Pw = ww || function(ww) {
            return ww.message
          },
          Uw = {
            _errors: []
          },
          Fw = ww => {
            for (const Dw of ww.issues)
              if ("invalid_union" === Dw.code) Dw.unionErrors.map(Fw);
              else if ("invalid_return_type" === Dw.code) Fw(Dw.returnTypeError);
            else if ("invalid_arguments" === Dw.code) Fw(Dw.argumentsError);
            else if (0 === Dw.path.length) Uw._errors.push(Pw(Dw));
            else {
              let ww = Uw,
                Fw = 0;
              for (; Fw < Dw.path.length;) {
                const Uw = Dw.path[Fw];
                Fw === Dw.path.length - 1 ? (ww[Uw] = ww[Uw] || {
                  _errors: []
                }, ww[Uw]._errors.push(Pw(Dw))) : ww[Uw] = ww[Uw] || {
                  _errors: []
                }, ww = ww[Uw], Fw++
              }
            }
          };
        return Fw(this), Uw
      }
      static assert(ww) {
        if (!(ww instanceof Ew)) throw new Error(`Not a ZodError: ${ww}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, ow.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ww => ww.message;
        const Pw = {},
          Uw = [];
        for (const Fw of this.issues) Fw.path.length > 0 ? (Pw[Fw.path[0]] = Pw[Fw.path[0]] || [], Pw[Fw.path[0]].push(ww(Fw))) : Uw.push(ww(Fw));
        return {
          formErrors: Uw,
          fieldErrors: Pw
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Ew.create = ww => new Ew(ww);
    const Zw = (ww, Pw) => {
      let Uw;
      switch (ww.code) {
        case hw.invalid_type:
          Uw = ww.received === ew.undefined ? "Required" : `Expected ${ww.expected}, received ${ww.received}`;
          break;
        case hw.invalid_literal:
          Uw = `Invalid literal value, expected ${JSON.stringify(ww.expected,ow.jsonStringifyReplacer)}`;
          break;
        case hw.unrecognized_keys:
          Uw = `Unrecognized key(s) in object: ${ow.joinValues(ww.keys,", ")}`;
          break;
        case hw.invalid_union:
          Uw = "Invalid input";
          break;
        case hw.invalid_union_discriminator:
          Uw = `Invalid discriminator value. Expected ${ow.joinValues(ww.options)}`;
          break;
        case hw.invalid_enum_value:
          Uw = `Invalid enum value. Expected ${ow.joinValues(ww.options)}, received '${ww.received}'`;
          break;
        case hw.invalid_arguments:
          Uw = "Invalid function arguments";
          break;
        case hw.invalid_return_type:
          Uw = "Invalid function return type";
          break;
        case hw.invalid_date:
          Uw = "Invalid date";
          break;
        case hw.invalid_string:
          "object" === typeof ww.validation ? "includes" in ww.validation ? (Uw = `Invalid input: must include "${ww.validation.includes}"`, "number" === typeof ww.validation.position && (Uw = `${Uw} at one or more positions greater than or equal to ${ww.validation.position}`)) : "startsWith" in ww.validation ? Uw = `Invalid input: must start with "${ww.validation.startsWith}"` : "endsWith" in ww.validation ? Uw = `Invalid input: must end with "${ww.validation.endsWith}"` : ow.assertNever(ww.validation) : Uw = "regex" !== ww.validation ? `Invalid ${ww.validation}` : "Invalid";
          break;
        case hw.too_small:
          Uw = "array" === ww.type ? `Array must contain ${ww.exact?"exactly":ww.inclusive?"at least":"more than"} ${ww.minimum} element(s)` : "string" === ww.type ? `String must contain ${ww.exact?"exactly":ww.inclusive?"at least":"over"} ${ww.minimum} character(s)` : "number" === ww.type ? `Number must be ${ww.exact?"exactly equal to ":ww.inclusive?"greater than or equal to ":"greater than "}${ww.minimum}` : "date" === ww.type ? `Date must be ${ww.exact?"exactly equal to ":ww.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ww.minimum))}` : "Invalid input";
          break;
        case hw.too_big:
          Uw = "array" === ww.type ? `Array must contain ${ww.exact?"exactly":ww.inclusive?"at most":"less than"} ${ww.maximum} element(s)` : "string" === ww.type ? `String must contain ${ww.exact?"exactly":ww.inclusive?"at most":"under"} ${ww.maximum} character(s)` : "number" === ww.type ? `Number must be ${ww.exact?"exactly":ww.inclusive?"less than or equal to":"less than"} ${ww.maximum}` : "bigint" === ww.type ? `BigInt must be ${ww.exact?"exactly":ww.inclusive?"less than or equal to":"less than"} ${ww.maximum}` : "date" === ww.type ? `Date must be ${ww.exact?"exactly":ww.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ww.maximum))}` : "Invalid input";
          break;
        case hw.custom:
          Uw = "Invalid input";
          break;
        case hw.invalid_intersection_types:
          Uw = "Intersection results could not be merged";
          break;
        case hw.not_multiple_of:
          Uw = `Number must be a multiple of ${ww.multipleOf}`;
          break;
        case hw.not_finite:
          Uw = "Number must be finite";
          break;
        default:
          Uw = Pw.defaultError, ow.assertNever(ww)
      }
      return {
        message: Uw
      }
    };
    let gw = Zw;

    function Ww() {
      return gw
    }
    const nw = ww => {
      const {
        data: Pw,
        path: Uw,
        errorMaps: Fw,
        issueData: Dw
      } = ww, uw = [...Uw, ...Dw.path || []], jw = {
        ...Dw,
        path: uw
      };
      if (void 0 !== Dw.message) return {
        ...Dw,
        path: uw,
        message: Dw.message
      };
      let pw = "";
      const ow = Fw.filter((ww => !!ww)).slice().reverse();
      for (const Lw of ow) pw = Lw(jw, {
        data: Pw,
        defaultError: pw
      }).message;
      return {
        ...Dw,
        path: uw,
        message: pw
      }
    };

    function sw(ww, Pw) {
      const Uw = Ww(),
        Fw = nw({
          issueData: Pw,
          data: ww.data,
          path: ww.path,
          errorMaps: [ww.common.contextualErrorMap, ww.schemaErrorMap, Uw, Uw === Zw ? void 0 : Zw].filter((ww => !!ww))
        });
      ww.common.issues.push(Fw)
    }
    class aw {
      constructor() {
        this.value = "valid"
      }
      uG() {
        "valid" === this.value && (this.value = "uG")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ww, Pw) {
        const Uw = [];
        for (const Fw of Pw) {
          if ("aborted" === Fw.status) return Aw;
          "uG" === Fw.status && ww.uG(), Uw.push(Fw.value)
        }
        return {
          status: ww.value,
          value: Uw
        }
      }
      static async mergeObjectAsync(ww, Pw) {
        const Uw = [];
        for (const Fw of Pw) {
          const ww = await Fw.key,
            Pw = await Fw.value;
          Uw.push({
            key: ww,
            value: Pw
          })
        }
        return aw.mergeObjectSync(ww, Uw)
      }
      static mergeObjectSync(ww, Pw) {
        const Uw = {};
        for (const Fw of Pw) {
          const {
            key: Pw,
            value: Dw
          } = Fw;
          if ("aborted" === Pw.status) return Aw;
          if ("aborted" === Dw.status) return Aw;
          "uG" === Pw.status && ww.uG(), "uG" === Dw.status && ww.uG(), "__proto__" === Pw.value || "undefined" === typeof Dw.value && !Fw.alwaysSet || (Uw[Pw.value] = Dw.value)
        }
        return {
          status: ww.value,
          value: Uw
        }
      }
    }
    const Aw = Object.freeze({
        status: "aborted"
      }),
      lw = ww => ({
        status: "uG",
        value: ww
      }),
      dw = ww => ({
        status: "valid",
        value: ww
      }),
      Hw = ww => "aborted" === ww.status,
      qw = ww => "uG" === ww.status,
      Mw = ww => "valid" === ww.status,
      mw = ww => "undefined" !== typeof Promise && ww instanceof Promise;

    function fw(ww, Pw, Uw, Fw) {
      if ("function" === typeof Pw ? ww !== Pw || !Fw : !Pw.has(ww)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Pw.get(ww)
    }

    function Bw(ww, Pw, Uw, Fw, Dw) {
      if ("function" === typeof Pw ? ww !== Pw || !Dw : !Pw.has(ww)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Pw.set(ww, Uw), Uw
    }
    var zw, Yw, Sw;
    "function" === typeof SuppressedError && SuppressedError,
      function(ww) {
        ww.errToObj = ww => "string" === typeof ww ? {
          message: ww
        } : ww || {}, ww.toString = ww => "string" === typeof ww ? ww : null === ww || void 0 === ww ? void 0 : ww.message
      }(zw || (zw = {}));
    class iw {
      constructor(ww, Pw, Uw, Fw) {
        this._cachedPath = [], this.parent = ww, this.data = Pw, this._path = Uw, this._key = Fw
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const kw = (ww, Pw) => {
      if (Mw(Pw)) return {
        success: !0,
        data: Pw.value
      };
      if (!ww.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Pw = new Ew(ww.common.issues);
          return this._error = Pw, this._error
        }
      }
    };

    function xw(ww) {
      if (!ww) return {};
      const {
        errorMap: Pw,
        invalid_type_error: Uw,
        required_error: Fw,
        description: Dw
      } = ww;
      if (Pw && (Uw || Fw)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Pw) return {
        errorMap: Pw,
        description: Dw
      };
      return {
        errorMap: (Pw, Dw) => {
          var uw, jw;
          const {
            message: pw
          } = ww;
          return "invalid_enum_value" === Pw.code ? {
            message: null !== pw && void 0 !== pw ? pw : Dw.defaultError
          } : "undefined" === typeof Dw.data ? {
            message: null !== (uw = null !== pw && void 0 !== pw ? pw : Fw) && void 0 !== uw ? uw : Dw.defaultError
          } : "invalid_type" !== Pw.code ? {
            message: Dw.defaultError
          } : {
            message: null !== (jw = null !== pw && void 0 !== pw ? pw : Uw) && void 0 !== jw ? jw : Dw.defaultError
          }
        },
        description: Dw
      }
    }
    class Gw {
      constructor(ww) {
        this.spa = this.safeParseAsync, this._def = ww, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ww) {
        return Qw(ww.data)
      }
      _getOrReturnCtx(ww, Pw) {
        return Pw || {
          common: ww.parent.common,
          data: ww.data,
          parsedType: Qw(ww.data),
          schemaErrorMap: this._def.errorMap,
          path: ww.path,
          parent: ww.parent
        }
      }
      _processInputParams(ww) {
        return {
          status: new aw,
          ctx: {
            common: ww.parent.common,
            data: ww.data,
            parsedType: Qw(ww.data),
            schemaErrorMap: this._def.errorMap,
            path: ww.path,
            parent: ww.parent
          }
        }
      }
      _parseSync(ww) {
        const Pw = this._parse(ww);
        if (mw(Pw)) throw new Error("Synchronous parse encountered promise.");
        return Pw
      }
      _parseAsync(ww) {
        const Pw = this._parse(ww);
        return Promise.resolve(Pw)
      }
      parse(ww, Pw) {
        const Uw = this.safeParse(ww, Pw);
        if (Uw.success) return Uw.data;
        throw Uw.error
      }
      safeParse(ww, Pw) {
        var Uw;
        const Fw = {
            common: {
              issues: [],
              async: null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.async) && void 0 !== Uw && Uw,
              contextualErrorMap: null === Pw || void 0 === Pw ? void 0 : Pw.errorMap
            },
            path: (null === Pw || void 0 === Pw ? void 0 : Pw.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ww,
            parsedType: Qw(ww)
          },
          Dw = this._parseSync({
            data: ww,
            path: Fw.path,
            parent: Fw
          });
        return kw(Fw, Dw)
      }
      async parseAsync(ww, Pw) {
        const Uw = await this.safeParseAsync(ww, Pw);
        if (Uw.success) return Uw.data;
        throw Uw.error
      }
      async safeParseAsync(ww, Pw) {
        const Uw = {
            common: {
              issues: [],
              contextualErrorMap: null === Pw || void 0 === Pw ? void 0 : Pw.errorMap,
              async: !0
            },
            path: (null === Pw || void 0 === Pw ? void 0 : Pw.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ww,
            parsedType: Qw(ww)
          },
          Fw = this._parse({
            data: ww,
            path: Uw.path,
            parent: Uw
          }),
          Dw = await (mw(Fw) ? Fw : Promise.resolve(Fw));
        return kw(Uw, Dw)
      }
      refine(ww, Pw) {
        const Uw = ww => "string" === typeof Pw || "undefined" === typeof Pw ? {
          message: Pw
        } : "function" === typeof Pw ? Pw(ww) : Pw;
        return this._refinement(((Pw, Fw) => {
          const Dw = ww(Pw),
            uw = () => Fw.addIssue({
              code: hw.custom,
              ...Uw(Pw)
            });
          return "undefined" !== typeof Promise && Dw instanceof Promise ? Dw.then((ww => !!ww || (uw(), !1))) : !!Dw || (uw(), !1)
        }))
      }
      refinement(ww, Pw) {
        return this._refinement(((Uw, Fw) => !!ww(Uw) || (Fw.addIssue("function" === typeof Pw ? Pw(Uw, Fw) : Pw), !1)))
      }
      _refinement(ww) {
        return new kP({
          schema: this,
          typeName: rP.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ww
          }
        })
      }
      superRefine(ww) {
        return this._refinement(ww)
      }
      optional() {
        return xP.create(this, this._def)
      }
      nullable() {
        return GP.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return ZP.create(this, this._def)
      }
      promise() {
        return iP.create(this, this._def)
      }
      or(ww) {
        return nP.create([this, ww], this._def)
      }
      and(ww) {
        return lP.create(this, ww, this._def)
      }
      transform(ww) {
        return new kP({
          ...xw(this._def),
          schema: this,
          typeName: rP.ZodEffects,
          effect: {
            type: "transform",
            transform: ww
          }
        })
      }
      default (ww) {
        const Pw = "function" === typeof ww ? ww : () => ww;
        return new vP({
          ...xw(this._def),
          innerType: this,
          defaultValue: Pw,
          typeName: rP.ZodDefault
        })
      }
      brand() {
        return new OP({
          typeName: rP.ZodBranded,
          type: this,
          ...xw(this._def)
        })
      } catch (ww) {
        const Pw = "function" === typeof ww ? ww : () => ww;
        return new CP({
          ...xw(this._def),
          innerType: this,
          catchValue: Pw,
          typeName: rP.ZodCatch
        })
      }
      describe(ww) {
        return new(0, this.constructor)({
          ...this._def,
          description: ww
        })
      }
      pipe(ww) {
        return cP.create(this, ww)
      }
      readonly() {
        return TP.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const vw = /^c[^\s-]{8,}$/i,
      Cw = /^[0-9a-z]+$/,
      yw = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Rw = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Ow = /^[a-z0-9_-]{21}$/i,
      Tw = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Jw = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Vw;
    const rw = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Iw = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Xw = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Nw = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      bw = new RegExp(`^${Nw}$`);

    function wP(ww) {
      let Pw = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ww.precision ? Pw = `${Pw}\\.\\d{${ww.precision}}` : null == ww.precision && (Pw = `${Pw}(\\.\\d+)?`), Pw
    }

    function PP(ww) {
      let Pw = `${Nw}T${wP(ww)}`;
      const Uw = [];
      return Uw.push(ww.local ? "Z?" : "Z"), ww.offset && Uw.push("([+-]\\d{2}:?\\d{2})"), Pw = `${Pw}(${Uw.join("|")})`, new RegExp(`^${Pw}$`)
    }

    function UP(ww, Pw) {
      return !("v4" !== Pw && Pw || !rw.test(ww)) || !("v6" !== Pw && Pw || !Iw.test(ww))
    }
    class FP extends Gw {
      _parse(ww) {
        this._def.coerce && (ww.data = String(ww.data));
        if (this._getType(ww) !== ew.string) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.string,
            received: Pw.parsedType
          }), Aw
        }
        const Pw = new aw;
        let Uw;
        for (const Dw of this._def.checks)
          if ("min" === Dw.kind) ww.data.length < Dw.value && (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
            code: hw.too_small,
            minimum: Dw.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Dw.message
          }), Pw.uG());
          else if ("max" === Dw.kind) ww.data.length > Dw.value && (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          code: hw.too_big,
          maximum: Dw.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Dw.message
        }), Pw.uG());
        else if ("length" === Dw.kind) {
          const Fw = ww.data.length > Dw.value,
            uw = ww.data.length < Dw.value;
          (Fw || uw) && (Uw = this._getOrReturnCtx(ww, Uw), Fw ? sw(Uw, {
            code: hw.too_big,
            maximum: Dw.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Dw.message
          }) : uw && sw(Uw, {
            code: hw.too_small,
            minimum: Dw.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Dw.message
          }), Pw.uG())
        } else if ("email" === Dw.kind) Jw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "email",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("emoji" === Dw.kind) Vw || (Vw = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Vw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "emoji",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("uuid" === Dw.kind) Rw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "uuid",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("nanoid" === Dw.kind) Ow.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "nanoid",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("cuid" === Dw.kind) vw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "cuid",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("cuid2" === Dw.kind) Cw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "cuid2",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("ulid" === Dw.kind) yw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "ulid",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG());
        else if ("url" === Dw.kind) try {
          new URL(ww.data)
        } catch (Fw) {
          Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
            validation: "url",
            code: hw.invalid_string,
            message: Dw.message
          }), Pw.uG()
        } else if ("regex" === Dw.kind) {
          Dw.regex.lastIndex = 0;
          Dw.regex.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
            validation: "regex",
            code: hw.invalid_string,
            message: Dw.message
          }), Pw.uG())
        } else if ("trim" === Dw.kind) ww.data = ww.data.trim();
        else if ("includes" === Dw.kind) ww.data.includes(Dw.value, Dw.position) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          code: hw.invalid_string,
          validation: {
            includes: Dw.value,
            position: Dw.position
          },
          message: Dw.message
        }), Pw.uG());
        else if ("toLowerCase" === Dw.kind) ww.data = ww.data.toLowerCase();
        else if ("toUpperCase" === Dw.kind) ww.data = ww.data.toUpperCase();
        else if ("startsWith" === Dw.kind) ww.data.startsWith(Dw.value) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          code: hw.invalid_string,
          validation: {
            startsWith: Dw.value
          },
          message: Dw.message
        }), Pw.uG());
        else if ("endsWith" === Dw.kind) ww.data.endsWith(Dw.value) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          code: hw.invalid_string,
          validation: {
            endsWith: Dw.value
          },
          message: Dw.message
        }), Pw.uG());
        else if ("datetime" === Dw.kind) {
          PP(Dw).test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
            code: hw.invalid_string,
            validation: "datetime",
            message: Dw.message
          }), Pw.uG())
        } else if ("date" === Dw.kind) {
          bw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
            code: hw.invalid_string,
            validation: "date",
            message: Dw.message
          }), Pw.uG())
        } else if ("time" === Dw.kind) {
          new RegExp(`^${wP(Dw)}$`).test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
            code: hw.invalid_string,
            validation: "time",
            message: Dw.message
          }), Pw.uG())
        } else "duration" === Dw.kind ? Tw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "duration",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG()) : "ip" === Dw.kind ? UP(ww.data, Dw.version) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "ip",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG()) : "base64" === Dw.kind ? Xw.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          validation: "base64",
          code: hw.invalid_string,
          message: Dw.message
        }), Pw.uG()) : ow.assertNever(Dw);
        return {
          status: Pw.value,
          value: ww.data
        }
      }
      _regex(ww, Pw, Uw) {
        return this.refinement((Pw => ww.test(Pw)), {
          validation: Pw,
          code: hw.invalid_string,
          ...zw.errToObj(Uw)
        })
      }
      _addCheck(ww) {
        return new FP({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      email(ww) {
        return this._addCheck({
          kind: "email",
          ...zw.errToObj(ww)
        })
      }
      url(ww) {
        return this._addCheck({
          kind: "url",
          ...zw.errToObj(ww)
        })
      }
      emoji(ww) {
        return this._addCheck({
          kind: "emoji",
          ...zw.errToObj(ww)
        })
      }
      uuid(ww) {
        return this._addCheck({
          kind: "uuid",
          ...zw.errToObj(ww)
        })
      }
      nanoid(ww) {
        return this._addCheck({
          kind: "nanoid",
          ...zw.errToObj(ww)
        })
      }
      cuid(ww) {
        return this._addCheck({
          kind: "cuid",
          ...zw.errToObj(ww)
        })
      }
      cuid2(ww) {
        return this._addCheck({
          kind: "cuid2",
          ...zw.errToObj(ww)
        })
      }
      ulid(ww) {
        return this._addCheck({
          kind: "ulid",
          ...zw.errToObj(ww)
        })
      }
      base64(ww) {
        return this._addCheck({
          kind: "base64",
          ...zw.errToObj(ww)
        })
      }
      ip(ww) {
        return this._addCheck({
          kind: "ip",
          ...zw.errToObj(ww)
        })
      }
      datetime(ww) {
        var Pw, Uw;
        return "string" === typeof ww ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ww
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ww || void 0 === ww ? void 0 : ww.precision) ? null : null === ww || void 0 === ww ? void 0 : ww.precision,
          offset: null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.offset) && void 0 !== Pw && Pw,
          local: null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.local) && void 0 !== Uw && Uw,
          ...zw.errToObj(null === ww || void 0 === ww ? void 0 : ww.message)
        })
      }
      date(ww) {
        return this._addCheck({
          kind: "date",
          message: ww
        })
      }
      time(ww) {
        return "string" === typeof ww ? this._addCheck({
          kind: "time",
          precision: null,
          message: ww
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ww || void 0 === ww ? void 0 : ww.precision) ? null : null === ww || void 0 === ww ? void 0 : ww.precision,
          ...zw.errToObj(null === ww || void 0 === ww ? void 0 : ww.message)
        })
      }
      duration(ww) {
        return this._addCheck({
          kind: "duration",
          ...zw.errToObj(ww)
        })
      }
      regex(ww, Pw) {
        return this._addCheck({
          kind: "regex",
          regex: ww,
          ...zw.errToObj(Pw)
        })
      }
      includes(ww, Pw) {
        return this._addCheck({
          kind: "includes",
          value: ww,
          position: null === Pw || void 0 === Pw ? void 0 : Pw.position,
          ...zw.errToObj(null === Pw || void 0 === Pw ? void 0 : Pw.message)
        })
      }
      startsWith(ww, Pw) {
        return this._addCheck({
          kind: "startsWith",
          value: ww,
          ...zw.errToObj(Pw)
        })
      }
      endsWith(ww, Pw) {
        return this._addCheck({
          kind: "endsWith",
          value: ww,
          ...zw.errToObj(Pw)
        })
      }
      min(ww, Pw) {
        return this._addCheck({
          kind: "min",
          value: ww,
          ...zw.errToObj(Pw)
        })
      }
      max(ww, Pw) {
        return this._addCheck({
          kind: "max",
          value: ww,
          ...zw.errToObj(Pw)
        })
      }
      length(ww, Pw) {
        return this._addCheck({
          kind: "length",
          value: ww,
          ...zw.errToObj(Pw)
        })
      }
      nonempty(ww) {
        return this.min(1, zw.errToObj(ww))
      }
      trim() {
        return new FP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new FP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new FP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ww => "datetime" === ww.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ww => "date" === ww.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ww => "time" === ww.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ww => "duration" === ww.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ww => "email" === ww.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ww => "url" === ww.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ww => "emoji" === ww.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ww => "uuid" === ww.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((ww => "nanoid" === ww.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ww => "cuid" === ww.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ww => "cuid2" === ww.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ww => "ulid" === ww.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ww => "ip" === ww.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((ww => "base64" === ww.kind))
      }
      get minLength() {
        let ww = null;
        for (const Pw of this._def.checks) "min" === Pw.kind && (null === ww || Pw.value > ww) && (ww = Pw.value);
        return ww
      }
      get maxLength() {
        let ww = null;
        for (const Pw of this._def.checks) "max" === Pw.kind && (null === ww || Pw.value < ww) && (ww = Pw.value);
        return ww
      }
    }

    function DP(ww, Pw) {
      const Uw = (ww.toString().split(".")[1] || "").length,
        Fw = (Pw.toString().split(".")[1] || "").length,
        Dw = Uw > Fw ? Uw : Fw;
      return parseInt(ww.toFixed(Dw).replace(".", "")) % parseInt(Pw.toFixed(Dw).replace(".", "")) / Math.pow(10, Dw)
    }
    FP.create = ww => {
      var Pw;
      return new FP({
        checks: [],
        typeName: rP.ZodString,
        coerce: null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.coerce) && void 0 !== Pw && Pw,
        ...xw(ww)
      })
    };
    class uP extends Gw {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ww) {
        this._def.coerce && (ww.data = Number(ww.data));
        if (this._getType(ww) !== ew.number) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.number,
            received: Pw.parsedType
          }), Aw
        }
        let Pw;
        const Uw = new aw;
        for (const Fw of this._def.checks)
          if ("int" === Fw.kind) ow.isInteger(ww.data) || (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
            code: hw.invalid_type,
            expected: "integer",
            received: "float",
            message: Fw.message
          }), Uw.uG());
          else if ("min" === Fw.kind) {
          (Fw.inclusive ? ww.data < Fw.value : ww.data <= Fw.value) && (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
            code: hw.too_small,
            minimum: Fw.value,
            type: "number",
            inclusive: Fw.inclusive,
            exact: !1,
            message: Fw.message
          }), Uw.uG())
        } else if ("max" === Fw.kind) {
          (Fw.inclusive ? ww.data > Fw.value : ww.data >= Fw.value) && (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
            code: hw.too_big,
            maximum: Fw.value,
            type: "number",
            inclusive: Fw.inclusive,
            exact: !1,
            message: Fw.message
          }), Uw.uG())
        } else "multipleOf" === Fw.kind ? 0 !== DP(ww.data, Fw.value) && (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
          code: hw.not_multiple_of,
          multipleOf: Fw.value,
          message: Fw.message
        }), Uw.uG()) : "finite" === Fw.kind ? Number.isFinite(ww.data) || (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
          code: hw.not_finite,
          message: Fw.message
        }), Uw.uG()) : ow.assertNever(Fw);
        return {
          status: Uw.value,
          value: ww.data
        }
      }
      gte(ww, Pw) {
        return this.setLimit("min", ww, !0, zw.toString(Pw))
      }
      gt(ww, Pw) {
        return this.setLimit("min", ww, !1, zw.toString(Pw))
      }
      lte(ww, Pw) {
        return this.setLimit("max", ww, !0, zw.toString(Pw))
      }
      lt(ww, Pw) {
        return this.setLimit("max", ww, !1, zw.toString(Pw))
      }
      setLimit(ww, Pw, Uw, Fw) {
        return new uP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ww,
            value: Pw,
            inclusive: Uw,
            message: zw.toString(Fw)
          }]
        })
      }
      _addCheck(ww) {
        return new uP({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      int(ww) {
        return this._addCheck({
          kind: "int",
          message: zw.toString(ww)
        })
      }
      positive(ww) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: zw.toString(ww)
        })
      }
      negative(ww) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: zw.toString(ww)
        })
      }
      nonpositive(ww) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: zw.toString(ww)
        })
      }
      nonnegative(ww) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: zw.toString(ww)
        })
      }
      multipleOf(ww, Pw) {
        return this._addCheck({
          kind: "multipleOf",
          value: ww,
          message: zw.toString(Pw)
        })
      }
      finite(ww) {
        return this._addCheck({
          kind: "finite",
          message: zw.toString(ww)
        })
      }
      safe(ww) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: zw.toString(ww)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: zw.toString(ww)
        })
      }
      get minValue() {
        let ww = null;
        for (const Pw of this._def.checks) "min" === Pw.kind && (null === ww || Pw.value > ww) && (ww = Pw.value);
        return ww
      }
      get maxValue() {
        let ww = null;
        for (const Pw of this._def.checks) "max" === Pw.kind && (null === ww || Pw.value < ww) && (ww = Pw.value);
        return ww
      }
      get isInt() {
        return !!this._def.checks.find((ww => "int" === ww.kind || "multipleOf" === ww.kind && ow.isInteger(ww.value)))
      }
      get isFinite() {
        let ww = null,
          Pw = null;
        for (const Uw of this._def.checks) {
          if ("finite" === Uw.kind || "int" === Uw.kind || "multipleOf" === Uw.kind) return !0;
          "min" === Uw.kind ? (null === Pw || Uw.value > Pw) && (Pw = Uw.value) : "max" === Uw.kind && (null === ww || Uw.value < ww) && (ww = Uw.value)
        }
        return Number.isFinite(Pw) && Number.isFinite(ww)
      }
    }
    uP.create = ww => new uP({
      checks: [],
      typeName: rP.ZodNumber,
      coerce: (null === ww || void 0 === ww ? void 0 : ww.coerce) || !1,
      ...xw(ww)
    });
    class jP extends Gw {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ww) {
        this._def.coerce && (ww.data = BigInt(ww.data));
        if (this._getType(ww) !== ew.bigint) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.bigint,
            received: Pw.parsedType
          }), Aw
        }
        let Pw;
        const Uw = new aw;
        for (const Fw of this._def.checks)
          if ("min" === Fw.kind) {
            (Fw.inclusive ? ww.data < Fw.value : ww.data <= Fw.value) && (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
              code: hw.too_small,
              type: "bigint",
              minimum: Fw.value,
              inclusive: Fw.inclusive,
              message: Fw.message
            }), Uw.uG())
          } else if ("max" === Fw.kind) {
          (Fw.inclusive ? ww.data > Fw.value : ww.data >= Fw.value) && (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
            code: hw.too_big,
            type: "bigint",
            maximum: Fw.value,
            inclusive: Fw.inclusive,
            message: Fw.message
          }), Uw.uG())
        } else "multipleOf" === Fw.kind ? ww.data % Fw.value !== BigInt(0) && (Pw = this._getOrReturnCtx(ww, Pw), sw(Pw, {
          code: hw.not_multiple_of,
          multipleOf: Fw.value,
          message: Fw.message
        }), Uw.uG()) : ow.assertNever(Fw);
        return {
          status: Uw.value,
          value: ww.data
        }
      }
      gte(ww, Pw) {
        return this.setLimit("min", ww, !0, zw.toString(Pw))
      }
      gt(ww, Pw) {
        return this.setLimit("min", ww, !1, zw.toString(Pw))
      }
      lte(ww, Pw) {
        return this.setLimit("max", ww, !0, zw.toString(Pw))
      }
      lt(ww, Pw) {
        return this.setLimit("max", ww, !1, zw.toString(Pw))
      }
      setLimit(ww, Pw, Uw, Fw) {
        return new jP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ww,
            value: Pw,
            inclusive: Uw,
            message: zw.toString(Fw)
          }]
        })
      }
      _addCheck(ww) {
        return new jP({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      positive(ww) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: zw.toString(ww)
        })
      }
      negative(ww) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: zw.toString(ww)
        })
      }
      nonpositive(ww) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: zw.toString(ww)
        })
      }
      nonnegative(ww) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: zw.toString(ww)
        })
      }
      multipleOf(ww, Pw) {
        return this._addCheck({
          kind: "multipleOf",
          value: ww,
          message: zw.toString(Pw)
        })
      }
      get minValue() {
        let ww = null;
        for (const Pw of this._def.checks) "min" === Pw.kind && (null === ww || Pw.value > ww) && (ww = Pw.value);
        return ww
      }
      get maxValue() {
        let ww = null;
        for (const Pw of this._def.checks) "max" === Pw.kind && (null === ww || Pw.value < ww) && (ww = Pw.value);
        return ww
      }
    }
    jP.create = ww => {
      var Pw;
      return new jP({
        checks: [],
        typeName: rP.ZodBigInt,
        coerce: null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.coerce) && void 0 !== Pw && Pw,
        ...xw(ww)
      })
    };
    class pP extends Gw {
      _parse(ww) {
        this._def.coerce && (ww.data = Boolean(ww.data));
        if (this._getType(ww) !== ew.boolean) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.boolean,
            received: Pw.parsedType
          }), Aw
        }
        return dw(ww.data)
      }
    }
    pP.create = ww => new pP({
      typeName: rP.ZodBoolean,
      coerce: (null === ww || void 0 === ww ? void 0 : ww.coerce) || !1,
      ...xw(ww)
    });
    class oP extends Gw {
      _parse(ww) {
        this._def.coerce && (ww.data = new Date(ww.data));
        if (this._getType(ww) !== ew.date) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.date,
            received: Pw.parsedType
          }), Aw
        }
        if (isNaN(ww.data.getTime())) {
          return sw(this._getOrReturnCtx(ww), {
            code: hw.invalid_date
          }), Aw
        }
        const Pw = new aw;
        let Uw;
        for (const Fw of this._def.checks) "min" === Fw.kind ? ww.data.getTime() < Fw.value && (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          code: hw.too_small,
          message: Fw.message,
          inclusive: !0,
          exact: !1,
          minimum: Fw.value,
          type: "date"
        }), Pw.uG()) : "max" === Fw.kind ? ww.data.getTime() > Fw.value && (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
          code: hw.too_big,
          message: Fw.message,
          inclusive: !0,
          exact: !1,
          maximum: Fw.value,
          type: "date"
        }), Pw.uG()) : ow.assertNever(Fw);
        return {
          status: Pw.value,
          value: new Date(ww.data.getTime())
        }
      }
      _addCheck(ww) {
        return new oP({
          ...this._def,
          checks: [...this._def.checks, ww]
        })
      }
      min(ww, Pw) {
        return this._addCheck({
          kind: "min",
          value: ww.getTime(),
          message: zw.toString(Pw)
        })
      }
      max(ww, Pw) {
        return this._addCheck({
          kind: "max",
          value: ww.getTime(),
          message: zw.toString(Pw)
        })
      }
      get minDate() {
        let ww = null;
        for (const Pw of this._def.checks) "min" === Pw.kind && (null === ww || Pw.value > ww) && (ww = Pw.value);
        return null != ww ? new Date(ww) : null
      }
      get maxDate() {
        let ww = null;
        for (const Pw of this._def.checks) "max" === Pw.kind && (null === ww || Pw.value < ww) && (ww = Pw.value);
        return null != ww ? new Date(ww) : null
      }
    }
    oP.create = ww => new oP({
      checks: [],
      coerce: (null === ww || void 0 === ww ? void 0 : ww.coerce) || !1,
      typeName: rP.ZodDate,
      ...xw(ww)
    });
    class LP extends Gw {
      _parse(ww) {
        if (this._getType(ww) !== ew.symbol) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.symbol,
            received: Pw.parsedType
          }), Aw
        }
        return dw(ww.data)
      }
    }
    LP.create = ww => new LP({
      typeName: rP.ZodSymbol,
      ...xw(ww)
    });
    class KP extends Gw {
      _parse(ww) {
        if (this._getType(ww) !== ew.undefined) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.undefined,
            received: Pw.parsedType
          }), Aw
        }
        return dw(ww.data)
      }
    }
    KP.create = ww => new KP({
      typeName: rP.ZodUndefined,
      ...xw(ww)
    });
    class tP extends Gw {
      _parse(ww) {
        if (this._getType(ww) !== ew.null) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.null,
            received: Pw.parsedType
          }), Aw
        }
        return dw(ww.data)
      }
    }
    tP.create = ww => new tP({
      typeName: rP.ZodNull,
      ...xw(ww)
    });
    class eP extends Gw {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ww) {
        return dw(ww.data)
      }
    }
    eP.create = ww => new eP({
      typeName: rP.ZodAny,
      ...xw(ww)
    });
    class QP extends Gw {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ww) {
        return dw(ww.data)
      }
    }
    QP.create = ww => new QP({
      typeName: rP.ZodUnknown,
      ...xw(ww)
    });
    class hP extends Gw {
      _parse(ww) {
        const Pw = this._getOrReturnCtx(ww);
        return sw(Pw, {
          code: hw.invalid_type,
          expected: ew.never,
          received: Pw.parsedType
        }), Aw
      }
    }
    hP.create = ww => new hP({
      typeName: rP.ZodNever,
      ...xw(ww)
    });
    class EP extends Gw {
      _parse(ww) {
        if (this._getType(ww) !== ew.undefined) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.void,
            received: Pw.parsedType
          }), Aw
        }
        return dw(ww.data)
      }
    }
    EP.create = ww => new EP({
      typeName: rP.ZodVoid,
      ...xw(ww)
    });
    class ZP extends Gw {
      _parse(ww) {
        const {
          ctx: Pw,
          status: Uw
        } = this._processInputParams(ww), Fw = this._def;
        if (Pw.parsedType !== ew.array) return sw(Pw, {
          code: hw.invalid_type,
          expected: ew.array,
          received: Pw.parsedType
        }), Aw;
        if (null !== Fw.exactLength) {
          const ww = Pw.data.length > Fw.exactLength.value,
            Dw = Pw.data.length < Fw.exactLength.value;
          (ww || Dw) && (sw(Pw, {
            code: ww ? hw.too_big : hw.too_small,
            minimum: Dw ? Fw.exactLength.value : void 0,
            maximum: ww ? Fw.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Fw.exactLength.message
          }), Uw.uG())
        }
        if (null !== Fw.minLength && Pw.data.length < Fw.minLength.value && (sw(Pw, {
            code: hw.too_small,
            minimum: Fw.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Fw.minLength.message
          }), Uw.uG()), null !== Fw.maxLength && Pw.data.length > Fw.maxLength.value && (sw(Pw, {
            code: hw.too_big,
            maximum: Fw.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Fw.maxLength.message
          }), Uw.uG()), Pw.common.async) return Promise.all([...Pw.data].map(((ww, Uw) => Fw.type._parseAsync(new iw(Pw, ww, Pw.path, Uw))))).then((ww => aw.mergeArray(Uw, ww)));
        const Dw = [...Pw.data].map(((ww, Uw) => Fw.type._parseSync(new iw(Pw, ww, Pw.path, Uw))));
        return aw.mergeArray(Uw, Dw)
      }
      get element() {
        return this._def.type
      }
      min(ww, Pw) {
        return new ZP({
          ...this._def,
          minLength: {
            value: ww,
            message: zw.toString(Pw)
          }
        })
      }
      max(ww, Pw) {
        return new ZP({
          ...this._def,
          maxLength: {
            value: ww,
            message: zw.toString(Pw)
          }
        })
      }
      length(ww, Pw) {
        return new ZP({
          ...this._def,
          exactLength: {
            value: ww,
            message: zw.toString(Pw)
          }
        })
      }
      nonempty(ww) {
        return this.min(1, ww)
      }
    }

    function gP(ww) {
      if (ww instanceof WP) {
        const Pw = {};
        for (const Uw in ww.shape) {
          const Fw = ww.shape[Uw];
          Pw[Uw] = xP.create(gP(Fw))
        }
        return new WP({
          ...ww._def,
          shape: () => Pw
        })
      }
      return ww instanceof ZP ? new ZP({
        ...ww._def,
        type: gP(ww.element)
      }) : ww instanceof xP ? xP.create(gP(ww.unwrap())) : ww instanceof GP ? GP.create(gP(ww.unwrap())) : ww instanceof dP ? dP.create(ww.items.map((ww => gP(ww)))) : ww
    }
    ZP.create = (ww, Pw) => new ZP({
      type: ww,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: rP.ZodArray,
      ...xw(Pw)
    });
    class WP extends Gw {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ww = this._def.shape(),
          Pw = ow.objectKeys(ww);
        return this._cached = {
          shape: ww,
          keys: Pw
        }
      }
      _parse(ww) {
        if (this._getType(ww) !== ew.object) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.object,
            received: Pw.parsedType
          }), Aw
        }
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww), {
          shape: Fw,
          keys: Dw
        } = this._getCached(), uw = [];
        if (!(this._def.catchall instanceof hP && "strip" === this._def.unknownKeys))
          for (const pw in Uw.data) Dw.includes(pw) || uw.push(pw);
        const jw = [];
        for (const pw of Dw) {
          const ww = Fw[pw],
            Pw = Uw.data[pw];
          jw.push({
            key: {
              status: "valid",
              value: pw
            },
            value: ww._parse(new iw(Uw, Pw, Uw.path, pw)),
            alwaysSet: pw in Uw.data
          })
        }
        if (this._def.catchall instanceof hP) {
          const ww = this._def.unknownKeys;
          if ("passthrough" === ww)
            for (const Pw of uw) jw.push({
              key: {
                status: "valid",
                value: Pw
              },
              value: {
                status: "valid",
                value: Uw.data[Pw]
              }
            });
          else if ("strict" === ww) uw.length > 0 && (sw(Uw, {
            code: hw.unrecognized_keys,
            keys: uw
          }), Pw.uG());
          else if ("strip" !== ww) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ww = this._def.catchall;
          for (const Pw of uw) {
            const Fw = Uw.data[Pw];
            jw.push({
              key: {
                status: "valid",
                value: Pw
              },
              value: ww._parse(new iw(Uw, Fw, Uw.path, Pw)),
              alwaysSet: Pw in Uw.data
            })
          }
        }
        return Uw.common.async ? Promise.resolve().then((async () => {
          const ww = [];
          for (const Pw of jw) {
            const Uw = await Pw.key,
              Fw = await Pw.value;
            ww.push({
              key: Uw,
              value: Fw,
              alwaysSet: Pw.alwaysSet
            })
          }
          return ww
        })).then((ww => aw.mergeObjectSync(Pw, ww))) : aw.mergeObjectSync(Pw, jw)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ww) {
        return zw.errToObj, new WP({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ww ? {
            errorMap: (Pw, Uw) => {
              var Fw, Dw, uw, jw;
              const pw = null !== (uw = null === (Dw = (Fw = this._def).errorMap) || void 0 === Dw ? void 0 : Dw.call(Fw, Pw, Uw).message) && void 0 !== uw ? uw : Uw.defaultError;
              return "unrecognized_keys" === Pw.code ? {
                message: null !== (jw = zw.errToObj(ww).message) && void 0 !== jw ? jw : pw
              } : {
                message: pw
              }
            }
          } : {}
        })
      }
      strip() {
        return new WP({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new WP({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ww) {
        return new WP({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ww
          })
        })
      }
      merge(ww) {
        return new WP({
          unknownKeys: ww._def.unknownKeys,
          catchall: ww._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ww._def.shape()
          }),
          typeName: rP.ZodObject
        })
      }
      setKey(ww, Pw) {
        return this.augment({
          [ww]: Pw
        })
      }
      catchall(ww) {
        return new WP({
          ...this._def,
          catchall: ww
        })
      }
      LQ(ww) {
        const Pw = {};
        return ow.objectKeys(ww).forEach((Uw => {
          ww[Uw] && this.shape[Uw] && (Pw[Uw] = this.shape[Uw])
        })), new WP({
          ...this._def,
          shape: () => Pw
        })
      }
      omit(ww) {
        const Pw = {};
        return ow.objectKeys(this.shape).forEach((Uw => {
          ww[Uw] || (Pw[Uw] = this.shape[Uw])
        })), new WP({
          ...this._def,
          shape: () => Pw
        })
      }
      deepPartial() {
        return gP(this)
      }
      partial(ww) {
        const Pw = {};
        return ow.objectKeys(this.shape).forEach((Uw => {
          const Fw = this.shape[Uw];
          ww && !ww[Uw] ? Pw[Uw] = Fw : Pw[Uw] = Fw.optional()
        })), new WP({
          ...this._def,
          shape: () => Pw
        })
      }
      required(ww) {
        const Pw = {};
        return ow.objectKeys(this.shape).forEach((Uw => {
          if (ww && !ww[Uw]) Pw[Uw] = this.shape[Uw];
          else {
            let ww = this.shape[Uw];
            for (; ww instanceof xP;) ww = ww._def.innerType;
            Pw[Uw] = ww
          }
        })), new WP({
          ...this._def,
          shape: () => Pw
        })
      }
      keyof() {
        return zP(ow.objectKeys(this.shape))
      }
    }
    WP.create = (ww, Pw) => new WP({
      shape: () => ww,
      unknownKeys: "strip",
      catchall: hP.create(),
      typeName: rP.ZodObject,
      ...xw(Pw)
    }), WP.strictCreate = (ww, Pw) => new WP({
      shape: () => ww,
      unknownKeys: "strict",
      catchall: hP.create(),
      typeName: rP.ZodObject,
      ...xw(Pw)
    }), WP.lazycreate = (ww, Pw) => new WP({
      shape: ww,
      unknownKeys: "strip",
      catchall: hP.create(),
      typeName: rP.ZodObject,
      ...xw(Pw)
    });
    class nP extends Gw {
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww), Uw = this._def.options;
        if (Pw.common.async) return Promise.all(Uw.map((async ww => {
          const Uw = {
            ...Pw,
            common: {
              ...Pw.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ww._parseAsync({
              data: Pw.data,
              path: Pw.path,
              parent: Uw
            }),
            ctx: Uw
          }
        }))).then((function(ww) {
          for (const Pw of ww)
            if ("valid" === Pw.result.status) return Pw.result;
          for (const Fw of ww)
            if ("uG" === Fw.result.status) return Pw.common.issues.push(...Fw.ctx.common.issues), Fw.result;
          const Uw = ww.map((ww => new Ew(ww.ctx.common.issues)));
          return sw(Pw, {
            code: hw.invalid_union,
            unionErrors: Uw
          }), Aw
        }));
        {
          let ww;
          const Fw = [];
          for (const uw of Uw) {
            const Uw = {
                ...Pw,
                common: {
                  ...Pw.common,
                  issues: []
                },
                parent: null
              },
              Dw = uw._parseSync({
                data: Pw.data,
                path: Pw.path,
                parent: Uw
              });
            if ("valid" === Dw.status) return Dw;
            "uG" !== Dw.status || ww || (ww = {
              result: Dw,
              ctx: Uw
            }), Uw.common.issues.length && Fw.push(Uw.common.issues)
          }
          if (ww) return Pw.common.issues.push(...ww.ctx.common.issues), ww.result;
          const Dw = Fw.map((ww => new Ew(ww)));
          return sw(Pw, {
            code: hw.invalid_union,
            unionErrors: Dw
          }), Aw
        }
      }
      get options() {
        return this._def.options
      }
    }
    nP.create = (ww, Pw) => new nP({
      options: ww,
      typeName: rP.ZodUnion,
      ...xw(Pw)
    });
    const sP = ww => ww instanceof fP ? sP(ww.schema) : ww instanceof kP ? sP(ww.innerType()) : ww instanceof BP ? [ww.value] : ww instanceof YP ? ww.options : ww instanceof SP ? ow.objectValues(ww.enum) : ww instanceof vP ? sP(ww._def.innerType) : ww instanceof KP ? [void 0] : ww instanceof tP ? [null] : ww instanceof xP ? [void 0, ...sP(ww.unwrap())] : ww instanceof GP ? [null, ...sP(ww.unwrap())] : ww instanceof OP || ww instanceof TP ? sP(ww.unwrap()) : ww instanceof CP ? sP(ww._def.innerType) : [];
    class aP extends Gw {
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww);
        if (Pw.parsedType !== ew.object) return sw(Pw, {
          code: hw.invalid_type,
          expected: ew.object,
          received: Pw.parsedType
        }), Aw;
        const Uw = this.discriminator,
          Fw = Pw.data[Uw],
          Dw = this.optionsMap.get(Fw);
        return Dw ? Pw.common.async ? Dw._parseAsync({
          data: Pw.data,
          path: Pw.path,
          parent: Pw
        }) : Dw._parseSync({
          data: Pw.data,
          path: Pw.path,
          parent: Pw
        }) : (sw(Pw, {
          code: hw.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Uw]
        }), Aw)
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
      static create(ww, Pw, Uw) {
        const Fw = new Map;
        for (const Dw of Pw) {
          const Pw = sP(Dw.shape[ww]);
          if (!Pw.length) throw new Error(`A discriminator value for key \`${ww}\` could not be extracted from all schema options`);
          for (const Uw of Pw) {
            if (Fw.has(Uw)) throw new Error(`Discriminator property ${String(ww)} has duplicate value ${String(Uw)}`);
            Fw.set(Uw, Dw)
          }
        }
        return new aP({
          typeName: rP.ZodDiscriminatedUnion,
          discriminator: ww,
          options: Pw,
          optionsMap: Fw,
          ...xw(Uw)
        })
      }
    }

    function AP(ww, Pw) {
      const Uw = Qw(ww),
        Fw = Qw(Pw);
      if (ww === Pw) return {
        valid: !0,
        data: ww
      };
      if (Uw === ew.object && Fw === ew.object) {
        const Uw = ow.objectKeys(Pw),
          Fw = ow.objectKeys(ww).filter((ww => -1 !== Uw.indexOf(ww))),
          Dw = {
            ...ww,
            ...Pw
          };
        for (const uw of Fw) {
          const Uw = AP(ww[uw], Pw[uw]);
          if (!Uw.valid) return {
            valid: !1
          };
          Dw[uw] = Uw.data
        }
        return {
          valid: !0,
          data: Dw
        }
      }
      if (Uw === ew.array && Fw === ew.array) {
        if (ww.length !== Pw.length) return {
          valid: !1
        };
        const Uw = [];
        for (let Fw = 0; Fw < ww.length; Fw++) {
          const Dw = AP(ww[Fw], Pw[Fw]);
          if (!Dw.valid) return {
            valid: !1
          };
          Uw.push(Dw.data)
        }
        return {
          valid: !0,
          data: Uw
        }
      }
      return Uw === ew.date && Fw === ew.date && +ww === +Pw ? {
        valid: !0,
        data: ww
      } : {
        valid: !1
      }
    }
    class lP extends Gw {
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww), Fw = (ww, Fw) => {
          if (Hw(ww) || Hw(Fw)) return Aw;
          const Dw = AP(ww.value, Fw.value);
          return Dw.valid ? ((qw(ww) || qw(Fw)) && Pw.uG(), {
            status: Pw.value,
            value: Dw.data
          }) : (sw(Uw, {
            code: hw.invalid_intersection_types
          }), Aw)
        };
        return Uw.common.async ? Promise.all([this._def.left._parseAsync({
          data: Uw.data,
          path: Uw.path,
          parent: Uw
        }), this._def.right._parseAsync({
          data: Uw.data,
          path: Uw.path,
          parent: Uw
        })]).then((ww => {
          let [Pw, Uw] = ww;
          return Fw(Pw, Uw)
        })) : Fw(this._def.left._parseSync({
          data: Uw.data,
          path: Uw.path,
          parent: Uw
        }), this._def.right._parseSync({
          data: Uw.data,
          path: Uw.path,
          parent: Uw
        }))
      }
    }
    lP.create = (ww, Pw, Uw) => new lP({
      left: ww,
      right: Pw,
      typeName: rP.ZodIntersection,
      ...xw(Uw)
    });
    class dP extends Gw {
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww);
        if (Uw.parsedType !== ew.array) return sw(Uw, {
          code: hw.invalid_type,
          expected: ew.array,
          received: Uw.parsedType
        }), Aw;
        if (Uw.data.length < this._def.items.length) return sw(Uw, {
          code: hw.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Aw;
        !this._def.rest && Uw.data.length > this._def.items.length && (sw(Uw, {
          code: hw.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Pw.uG());
        const Fw = [...Uw.data].map(((ww, Pw) => {
          const Fw = this._def.items[Pw] || this._def.rest;
          return Fw ? Fw._parse(new iw(Uw, ww, Uw.path, Pw)) : null
        })).filter((ww => !!ww));
        return Uw.common.async ? Promise.all(Fw).then((ww => aw.mergeArray(Pw, ww))) : aw.mergeArray(Pw, Fw)
      }
      get items() {
        return this._def.items
      }
      rest(ww) {
        return new dP({
          ...this._def,
          rest: ww
        })
      }
    }
    dP.create = (ww, Pw) => {
      if (!Array.isArray(ww)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new dP({
        items: ww,
        typeName: rP.ZodTuple,
        rest: null,
        ...xw(Pw)
      })
    };
    class HP extends Gw {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww);
        if (Uw.parsedType !== ew.object) return sw(Uw, {
          code: hw.invalid_type,
          expected: ew.object,
          received: Uw.parsedType
        }), Aw;
        const Fw = [],
          Dw = this._def.keyType,
          uw = this._def.valueType;
        for (const jw in Uw.data) Fw.push({
          key: Dw._parse(new iw(Uw, jw, Uw.path, jw)),
          value: uw._parse(new iw(Uw, Uw.data[jw], Uw.path, jw)),
          alwaysSet: jw in Uw.data
        });
        return Uw.common.async ? aw.mergeObjectAsync(Pw, Fw) : aw.mergeObjectSync(Pw, Fw)
      }
      get element() {
        return this._def.valueType
      }
      static create(ww, Pw, Uw) {
        return new HP(Pw instanceof Gw ? {
          keyType: ww,
          valueType: Pw,
          typeName: rP.ZodRecord,
          ...xw(Uw)
        } : {
          keyType: FP.create(),
          valueType: ww,
          typeName: rP.ZodRecord,
          ...xw(Pw)
        })
      }
    }
    class qP extends Gw {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww);
        if (Uw.parsedType !== ew.map) return sw(Uw, {
          code: hw.invalid_type,
          expected: ew.map,
          received: Uw.parsedType
        }), Aw;
        const Fw = this._def.keyType,
          Dw = this._def.valueType,
          uw = [...Uw.data.entries()].map(((ww, Pw) => {
            let [uw, jw] = ww;
            return {
              key: Fw._parse(new iw(Uw, uw, Uw.path, [Pw, "key"])),
              value: Dw._parse(new iw(Uw, jw, Uw.path, [Pw, "value"]))
            }
          }));
        if (Uw.common.async) {
          const ww = new Map;
          return Promise.resolve().then((async () => {
            for (const Uw of uw) {
              const Fw = await Uw.key,
                Dw = await Uw.value;
              if ("aborted" === Fw.status || "aborted" === Dw.status) return Aw;
              "uG" !== Fw.status && "uG" !== Dw.status || Pw.uG(), ww.set(Fw.value, Dw.value)
            }
            return {
              status: Pw.value,
              value: ww
            }
          }))
        } {
          const ww = new Map;
          for (const Uw of uw) {
            const Fw = Uw.key,
              Dw = Uw.value;
            if ("aborted" === Fw.status || "aborted" === Dw.status) return Aw;
            "uG" !== Fw.status && "uG" !== Dw.status || Pw.uG(), ww.set(Fw.value, Dw.value)
          }
          return {
            status: Pw.value,
            value: ww
          }
        }
      }
    }
    qP.create = (ww, Pw, Uw) => new qP({
      valueType: Pw,
      keyType: ww,
      typeName: rP.ZodMap,
      ...xw(Uw)
    });
    class MP extends Gw {
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww);
        if (Uw.parsedType !== ew.set) return sw(Uw, {
          code: hw.invalid_type,
          expected: ew.set,
          received: Uw.parsedType
        }), Aw;
        const Fw = this._def;
        null !== Fw.minSize && Uw.data.size < Fw.minSize.value && (sw(Uw, {
          code: hw.too_small,
          minimum: Fw.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Fw.minSize.message
        }), Pw.uG()), null !== Fw.maxSize && Uw.data.size > Fw.maxSize.value && (sw(Uw, {
          code: hw.too_big,
          maximum: Fw.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Fw.maxSize.message
        }), Pw.uG());
        const Dw = this._def.valueType;

        function uw(ww) {
          const Uw = new Set;
          for (const Fw of ww) {
            if ("aborted" === Fw.status) return Aw;
            "uG" === Fw.status && Pw.uG(), Uw.add(Fw.value)
          }
          return {
            status: Pw.value,
            value: Uw
          }
        }
        const jw = [...Uw.data.values()].map(((ww, Pw) => Dw._parse(new iw(Uw, ww, Uw.path, Pw))));
        return Uw.common.async ? Promise.all(jw).then((ww => uw(ww))) : uw(jw)
      }
      min(ww, Pw) {
        return new MP({
          ...this._def,
          minSize: {
            value: ww,
            message: zw.toString(Pw)
          }
        })
      }
      max(ww, Pw) {
        return new MP({
          ...this._def,
          maxSize: {
            value: ww,
            message: zw.toString(Pw)
          }
        })
      }
      size(ww, Pw) {
        return this.min(ww, Pw).max(ww, Pw)
      }
      nonempty(ww) {
        return this.min(1, ww)
      }
    }
    MP.create = (ww, Pw) => new MP({
      valueType: ww,
      minSize: null,
      maxSize: null,
      typeName: rP.ZodSet,
      ...xw(Pw)
    });
    class mP extends Gw {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww);
        if (Pw.parsedType !== ew.function) return sw(Pw, {
          code: hw.invalid_type,
          expected: ew.function,
          received: Pw.parsedType
        }), Aw;

        function Uw(ww, Uw) {
          return nw({
            data: ww,
            path: Pw.path,
            errorMaps: [Pw.common.contextualErrorMap, Pw.schemaErrorMap, Ww(), Zw].filter((ww => !!ww)),
            issueData: {
              code: hw.invalid_arguments,
              argumentsError: Uw
            }
          })
        }

        function Fw(ww, Uw) {
          return nw({
            data: ww,
            path: Pw.path,
            errorMaps: [Pw.common.contextualErrorMap, Pw.schemaErrorMap, Ww(), Zw].filter((ww => !!ww)),
            issueData: {
              code: hw.invalid_return_type,
              returnTypeError: Uw
            }
          })
        }
        const Dw = {
            errorMap: Pw.common.contextualErrorMap
          },
          uw = Pw.data;
        if (this._def.returns instanceof iP) {
          const ww = this;
          return dw((async function() {
            for (var Pw = arguments.length, jw = new Array(Pw), pw = 0; pw < Pw; pw++) jw[pw] = arguments[pw];
            const ow = new Ew([]),
              Lw = await ww._def.args.parseAsync(jw, Dw).catch((ww => {
                throw ow.addIssue(Uw(jw, ww)), ow
              })),
              Kw = await Reflect.apply(uw, this, Lw);
            return await ww._def.returns._def.type.parseAsync(Kw, Dw).catch((ww => {
              throw ow.addIssue(Fw(Kw, ww)), ow
            }))
          }))
        } {
          const ww = this;
          return dw((function() {
            for (var Pw = arguments.length, jw = new Array(Pw), pw = 0; pw < Pw; pw++) jw[pw] = arguments[pw];
            const ow = ww._def.args.safeParse(jw, Dw);
            if (!ow.success) throw new Ew([Uw(jw, ow.error)]);
            const Lw = Reflect.apply(uw, this, ow.data),
              Kw = ww._def.returns.safeParse(Lw, Dw);
            if (!Kw.success) throw new Ew([Fw(Lw, Kw.error)]);
            return Kw.data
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
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return new mP({
          ...this._def,
          args: dP.create(Pw).rest(QP.create())
        })
      }
      returns(ww) {
        return new mP({
          ...this._def,
          returns: ww
        })
      }
      implement(ww) {
        return this.parse(ww)
      }
      strictImplement(ww) {
        return this.parse(ww)
      }
      static create(ww, Pw, Uw) {
        return new mP({
          args: ww || dP.create([]).rest(QP.create()),
          returns: Pw || QP.create(),
          typeName: rP.ZodFunction,
          ...xw(Uw)
        })
      }
    }
    class fP extends Gw {
      get schema() {
        return this._def.getter()
      }
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww);
        return this._def.getter()._parse({
          data: Pw.data,
          path: Pw.path,
          parent: Pw
        })
      }
    }
    fP.create = (ww, Pw) => new fP({
      getter: ww,
      typeName: rP.ZodLazy,
      ...xw(Pw)
    });
    class BP extends Gw {
      _parse(ww) {
        if (ww.data !== this._def.value) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            received: Pw.data,
            code: hw.invalid_literal,
            expected: this._def.value
          }), Aw
        }
        return {
          status: "valid",
          value: ww.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function zP(ww, Pw) {
      return new YP({
        values: ww,
        typeName: rP.ZodEnum,
        ...xw(Pw)
      })
    }
    BP.create = (ww, Pw) => new BP({
      value: ww,
      typeName: rP.ZodLiteral,
      ...xw(Pw)
    });
    class YP extends Gw {
      constructor() {
        super(...arguments), Yw.set(this, void 0)
      }
      _parse(ww) {
        if ("string" !== typeof ww.data) {
          const Pw = this._getOrReturnCtx(ww),
            Uw = this._def.values;
          return sw(Pw, {
            expected: ow.joinValues(Uw),
            received: Pw.parsedType,
            code: hw.invalid_type
          }), Aw
        }
        if (fw(this, Yw) || Bw(this, Yw, new Set(this._def.values)), !fw(this, Yw).has(ww.data)) {
          const Pw = this._getOrReturnCtx(ww),
            Uw = this._def.values;
          return sw(Pw, {
            received: Pw.data,
            code: hw.invalid_enum_value,
            options: Uw
          }), Aw
        }
        return dw(ww.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ww = {};
        for (const Pw of this._def.values) ww[Pw] = Pw;
        return ww
      }
      get Values() {
        const ww = {};
        for (const Pw of this._def.values) ww[Pw] = Pw;
        return ww
      }
      get Enum() {
        const ww = {};
        for (const Pw of this._def.values) ww[Pw] = Pw;
        return ww
      }
      extract(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return YP.create(ww, {
          ...this._def,
          ...Pw
        })
      }
      exclude(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return YP.create(this.options.filter((Pw => !ww.includes(Pw))), {
          ...this._def,
          ...Pw
        })
      }
    }
    Yw = new WeakMap, YP.create = zP;
    class SP extends Gw {
      constructor() {
        super(...arguments), Sw.set(this, void 0)
      }
      _parse(ww) {
        const Pw = ow.getValidEnumValues(this._def.values),
          Uw = this._getOrReturnCtx(ww);
        if (Uw.parsedType !== ew.string && Uw.parsedType !== ew.number) {
          const ww = ow.objectValues(Pw);
          return sw(Uw, {
            expected: ow.joinValues(ww),
            received: Uw.parsedType,
            code: hw.invalid_type
          }), Aw
        }
        if (fw(this, Sw) || Bw(this, Sw, new Set(ow.getValidEnumValues(this._def.values))), !fw(this, Sw).has(ww.data)) {
          const ww = ow.objectValues(Pw);
          return sw(Uw, {
            received: Uw.data,
            code: hw.invalid_enum_value,
            options: ww
          }), Aw
        }
        return dw(ww.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Sw = new WeakMap, SP.create = (ww, Pw) => new SP({
      values: ww,
      typeName: rP.ZodNativeEnum,
      ...xw(Pw)
    });
    class iP extends Gw {
      unwrap() {
        return this._def.type
      }
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww);
        if (Pw.parsedType !== ew.promise && !1 === Pw.common.async) return sw(Pw, {
          code: hw.invalid_type,
          expected: ew.promise,
          received: Pw.parsedType
        }), Aw;
        const Uw = Pw.parsedType === ew.promise ? Pw.data : Promise.resolve(Pw.data);
        return dw(Uw.then((ww => this._def.type.parseAsync(ww, {
          path: Pw.path,
          errorMap: Pw.common.contextualErrorMap
        }))))
      }
    }
    iP.create = (ww, Pw) => new iP({
      type: ww,
      typeName: rP.ZodPromise,
      ...xw(Pw)
    });
    class kP extends Gw {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === rP.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww), Fw = this._def.effect || null, Dw = {
          addIssue: ww => {
            sw(Uw, ww), ww.fatal ? Pw.abort() : Pw.uG()
          },
          get path() {
            return Uw.path
          }
        };
        if (Dw.addIssue = Dw.addIssue.bind(Dw), "preprocess" === Fw.type) {
          const ww = Fw.transform(Uw.data, Dw);
          if (Uw.common.async) return Promise.resolve(ww).then((async ww => {
            if ("aborted" === Pw.value) return Aw;
            const Fw = await this._def.schema._parseAsync({
              data: ww,
              path: Uw.path,
              parent: Uw
            });
            return "aborted" === Fw.status ? Aw : "uG" === Fw.status || "uG" === Pw.value ? lw(Fw.value) : Fw
          }));
          {
            if ("aborted" === Pw.value) return Aw;
            const Fw = this._def.schema._parseSync({
              data: ww,
              path: Uw.path,
              parent: Uw
            });
            return "aborted" === Fw.status ? Aw : "uG" === Fw.status || "uG" === Pw.value ? lw(Fw.value) : Fw
          }
        }
        if ("refinement" === Fw.type) {
          const ww = ww => {
            const Pw = Fw.refinement(ww, Dw);
            if (Uw.common.async) return Promise.resolve(Pw);
            if (Pw instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ww
          };
          if (!1 === Uw.common.async) {
            const Fw = this._def.schema._parseSync({
              data: Uw.data,
              path: Uw.path,
              parent: Uw
            });
            return "aborted" === Fw.status ? Aw : ("uG" === Fw.status && Pw.uG(), ww(Fw.value), {
              status: Pw.value,
              value: Fw.value
            })
          }
          return this._def.schema._parseAsync({
            data: Uw.data,
            path: Uw.path,
            parent: Uw
          }).then((Uw => "aborted" === Uw.status ? Aw : ("uG" === Uw.status && Pw.uG(), ww(Uw.value).then((() => ({
            status: Pw.value,
            value: Uw.value
          }))))))
        }
        if ("transform" === Fw.type) {
          if (!1 === Uw.common.async) {
            const ww = this._def.schema._parseSync({
              data: Uw.data,
              path: Uw.path,
              parent: Uw
            });
            if (!Mw(ww)) return ww;
            const uw = Fw.transform(ww.value, Dw);
            if (uw instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Pw.value,
              value: uw
            }
          }
          return this._def.schema._parseAsync({
            data: Uw.data,
            path: Uw.path,
            parent: Uw
          }).then((ww => Mw(ww) ? Promise.resolve(Fw.transform(ww.value, Dw)).then((ww => ({
            status: Pw.value,
            value: ww
          }))) : ww))
        }
        ow.assertNever(Fw)
      }
    }
    kP.create = (ww, Pw, Uw) => new kP({
      schema: ww,
      typeName: rP.ZodEffects,
      effect: Pw,
      ...xw(Uw)
    }), kP.createWithPreprocess = (ww, Pw, Uw) => new kP({
      schema: Pw,
      effect: {
        type: "preprocess",
        transform: ww
      },
      typeName: rP.ZodEffects,
      ...xw(Uw)
    });
    class xP extends Gw {
      _parse(ww) {
        return this._getType(ww) === ew.undefined ? dw(void 0) : this._def.innerType._parse(ww)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    xP.create = (ww, Pw) => new xP({
      innerType: ww,
      typeName: rP.ZodOptional,
      ...xw(Pw)
    });
    class GP extends Gw {
      _parse(ww) {
        return this._getType(ww) === ew.null ? dw(null) : this._def.innerType._parse(ww)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    GP.create = (ww, Pw) => new GP({
      innerType: ww,
      typeName: rP.ZodNullable,
      ...xw(Pw)
    });
    class vP extends Gw {
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww);
        let Uw = Pw.data;
        return Pw.parsedType === ew.undefined && (Uw = this._def.defaultValue()), this._def.innerType._parse({
          data: Uw,
          path: Pw.path,
          parent: Pw
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    vP.create = (ww, Pw) => new vP({
      innerType: ww,
      typeName: rP.ZodDefault,
      defaultValue: "function" === typeof Pw.default ? Pw.default : () => Pw.default,
      ...xw(Pw)
    });
    class CP extends Gw {
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww), Uw = {
          ...Pw,
          common: {
            ...Pw.common,
            issues: []
          }
        }, Fw = this._def.innerType._parse({
          data: Uw.data,
          path: Uw.path,
          parent: {
            ...Uw
          }
        });
        return mw(Fw) ? Fw.then((ww => ({
          status: "valid",
          value: "valid" === ww.status ? ww.value : this._def.catchValue({
            get error() {
              return new Ew(Uw.common.issues)
            },
            input: Uw.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Fw.status ? Fw.value : this._def.catchValue({
            get error() {
              return new Ew(Uw.common.issues)
            },
            input: Uw.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    CP.create = (ww, Pw) => new CP({
      innerType: ww,
      typeName: rP.ZodCatch,
      catchValue: "function" === typeof Pw.catch ? Pw.catch : () => Pw.catch,
      ...xw(Pw)
    });
    class yP extends Gw {
      _parse(ww) {
        if (this._getType(ww) !== ew.nan) {
          const Pw = this._getOrReturnCtx(ww);
          return sw(Pw, {
            code: hw.invalid_type,
            expected: ew.nan,
            received: Pw.parsedType
          }), Aw
        }
        return {
          status: "valid",
          value: ww.data
        }
      }
    }
    yP.create = ww => new yP({
      typeName: rP.ZodNaN,
      ...xw(ww)
    });
    const RP = Symbol("zod_brand");
    class OP extends Gw {
      _parse(ww) {
        const {
          ctx: Pw
        } = this._processInputParams(ww), Uw = Pw.data;
        return this._def.type._parse({
          data: Uw,
          path: Pw.path,
          parent: Pw
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class cP extends Gw {
      _parse(ww) {
        const {
          status: Pw,
          ctx: Uw
        } = this._processInputParams(ww);
        if (Uw.common.async) {
          return (async () => {
            const ww = await this._def.in._parseAsync({
              data: Uw.data,
              path: Uw.path,
              parent: Uw
            });
            return "aborted" === ww.status ? Aw : "uG" === ww.status ? (Pw.uG(), lw(ww.value)) : this._def.out._parseAsync({
              data: ww.value,
              path: Uw.path,
              parent: Uw
            })
          })()
        } {
          const ww = this._def.in._parseSync({
            data: Uw.data,
            path: Uw.path,
            parent: Uw
          });
          return "aborted" === ww.status ? Aw : "uG" === ww.status ? (Pw.uG(), {
            status: "uG",
            value: ww.value
          }) : this._def.out._parseSync({
            data: ww.value,
            path: Uw.path,
            parent: Uw
          })
        }
      }
      static create(ww, Pw) {
        return new cP({
          in: ww,
          out: Pw,
          typeName: rP.ZodPipeline
        })
      }
    }
    class TP extends Gw {
      _parse(ww) {
        const Pw = this._def.innerType._parse(ww),
          Uw = ww => (Mw(ww) && (ww.value = Object.freeze(ww.value)), ww);
        return mw(Pw) ? Pw.then((ww => Uw(ww))) : Uw(Pw)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function JP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Uw = arguments.length > 2 ? arguments[2] : void 0;
      return ww ? eP.create().superRefine(((Fw, Dw) => {
        var uw, jw;
        if (!ww(Fw)) {
          const ww = "function" === typeof Pw ? Pw(Fw) : "string" === typeof Pw ? {
              message: Pw
            } : Pw,
            pw = null === (jw = null !== (uw = ww.fatal) && void 0 !== uw ? uw : Uw) || void 0 === jw || jw,
            ow = "string" === typeof ww ? {
              message: ww
            } : ww;
          Dw.addIssue({
            code: "custom",
            ...ow,
            fatal: pw
          })
        }
      })) : eP.create()
    }
    TP.create = (ww, Pw) => new TP({
      innerType: ww,
      typeName: rP.ZodReadonly,
      ...xw(Pw)
    });
    const VP = {
      object: WP.lazycreate
    };
    var rP;
    ! function(ww) {
      ww.ZodString = "ZodString", ww.ZodNumber = "ZodNumber", ww.ZodNaN = "ZodNaN", ww.ZodBigInt = "ZodBigInt", ww.ZodBoolean = "ZodBoolean", ww.ZodDate = "ZodDate", ww.ZodSymbol = "ZodSymbol", ww.ZodUndefined = "ZodUndefined", ww.ZodNull = "ZodNull", ww.ZodAny = "ZodAny", ww.ZodUnknown = "ZodUnknown", ww.ZodNever = "ZodNever", ww.ZodVoid = "ZodVoid", ww.ZodArray = "ZodArray", ww.ZodObject = "ZodObject", ww.ZodUnion = "ZodUnion", ww.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ww.ZodIntersection = "ZodIntersection", ww.ZodTuple = "ZodTuple", ww.ZodRecord = "ZodRecord", ww.ZodMap = "ZodMap", ww.ZodSet = "ZodSet", ww.ZodFunction = "ZodFunction", ww.ZodLazy = "ZodLazy", ww.ZodLiteral = "ZodLiteral", ww.ZodEnum = "ZodEnum", ww.ZodEffects = "ZodEffects", ww.ZodNativeEnum = "ZodNativeEnum", ww.ZodOptional = "ZodOptional", ww.ZodNullable = "ZodNullable", ww.ZodDefault = "ZodDefault", ww.ZodCatch = "ZodCatch", ww.ZodPromise = "ZodPromise", ww.ZodBranded = "ZodBranded", ww.ZodPipeline = "ZodPipeline", ww.ZodReadonly = "ZodReadonly"
    }(rP || (rP = {}));
    const IP = FP.create,
      XP = uP.create,
      NP = yP.create,
      bP = jP.create,
      wU = pP.create,
      PU = oP.create,
      UU = LP.create,
      FU = KP.create,
      DU = tP.create,
      uU = eP.create,
      jU = QP.create,
      pU = hP.create,
      oU = EP.create,
      LU = ZP.create,
      KU = WP.create,
      tU = WP.strictCreate,
      eU = nP.create,
      QU = aP.create,
      hU = lP.create,
      EU = dP.create,
      ZU = HP.create,
      gU = qP.create,
      WU = MP.create,
      nU = mP.create,
      sU = fP.create,
      aU = BP.create,
      AU = YP.create,
      lU = SP.create,
      dU = iP.create,
      HU = kP.create,
      qU = xP.create,
      MU = GP.create,
      mU = kP.createWithPreprocess,
      fU = cP.create,
      BU = {
        string: ww => FP.create({
          ...ww,
          coerce: !0
        }),
        number: ww => uP.create({
          ...ww,
          coerce: !0
        }),
        boolean: ww => pP.create({
          ...ww,
          coerce: !0
        }),
        bigint: ww => jP.create({
          ...ww,
          coerce: !0
        }),
        date: ww => oP.create({
          ...ww,
          coerce: !0
        })
      },
      zU = Aw;
    var YU, SU = Object.freeze({
        __proto__: null,
        defaultErrorMap: Zw,
        setErrorMap: function(ww) {
          gw = ww
        },
        getErrorMap: Ww,
        makeIssue: nw,
        EMPTY_PATH: [],
        addIssueToContext: sw,
        ParseStatus: aw,
        INVALID: Aw,
        DIRTY: lw,
        OK: dw,
        isAborted: Hw,
        isDirty: qw,
        isValid: Mw,
        isAsync: mw,
        get util() {
          return ow
        },
        get objectUtil() {
          return Lw
        },
        ZodParsedType: ew,
        getParsedType: Qw,
        ZodType: Gw,
        datetimeRegex: PP,
        ZodString: FP,
        ZodNumber: uP,
        ZodBigInt: jP,
        ZodBoolean: pP,
        ZodDate: oP,
        ZodSymbol: LP,
        ZodUndefined: KP,
        ZodNull: tP,
        ZodAny: eP,
        ZodUnknown: QP,
        ZodNever: hP,
        ZodVoid: EP,
        ZodArray: ZP,
        ZodObject: WP,
        ZodUnion: nP,
        ZodDiscriminatedUnion: aP,
        ZodIntersection: lP,
        ZodTuple: dP,
        ZodRecord: HP,
        ZodMap: qP,
        ZodSet: MP,
        ZodFunction: mP,
        ZodLazy: fP,
        ZodLiteral: BP,
        ZodEnum: YP,
        ZodNativeEnum: SP,
        ZodPromise: iP,
        ZodEffects: kP,
        ZodTransformer: kP,
        ZodOptional: xP,
        ZodNullable: GP,
        ZodDefault: vP,
        ZodCatch: CP,
        ZodNaN: yP,
        BRAND: RP,
        ZodBranded: OP,
        ZodPipeline: cP,
        ZodReadonly: TP,
        custom: JP,
        Schema: Gw,
        ZodSchema: Gw,
        late: VP,
        get ZodFirstPartyTypeKind() {
          return rP
        },
        coerce: BU,
        any: uU,
        array: LU,
        bigint: bP,
        boolean: wU,
        date: PU,
        discriminatedUnion: QU,
        effect: HU,
        enum: AU,
        function: nU,
        instanceof: function(ww) {
          return JP((Pw => Pw instanceof ww), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ww.name}`
          })
        },
        intersection: hU,
        lazy: sU,
        literal: aU,
        map: gU,
        nan: NP,
        nativeEnum: lU,
        never: pU,
        null: DU,
        nullable: MU,
        number: XP,
        object: KU,
        oboolean: () => wU().optional(),
        onumber: () => XP().optional(),
        optional: qU,
        ostring: () => IP().optional(),
        pipeline: fU,
        preprocess: mU,
        promise: dU,
        record: ZU,
        set: WU,
        strictObject: tU,
        string: IP,
        symbol: UU,
        transformer: HU,
        tuple: EU,
        undefined: FU,
        union: eU,
        unknown: jU,
        void: oU,
        NEVER: zU,
        ZodIssueCode: hw,
        quotelessJson: ww => JSON.stringify(ww, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Ew
      }),
      iU = {
        exports: {}
      };
    var kU = (YU || (YU = 1, function(ww) {
        var Pw = function(ww) {
          var Uw = 1e7,
            Fw = 9007199254740992,
            Dw = ew(Fw),
            uw = "0123456789abcdefghijklmnopqrstuvwxyz",
            jw = "function" === typeof BigInt;

          function pw(ww, Pw, Uw, Fw) {
            return "undefined" === typeof ww ? pw[0] : "undefined" === typeof Pw || 10 === +Pw && !Uw ? Nw(ww) : Jw(ww, Pw, Uw, Fw)
          }

          function ow(ww, Pw) {
            this.value = ww, this.sign = Pw, this.isSmall = !1
          }

          function Lw(ww) {
            this.value = ww, this.sign = ww < 0, this.isSmall = !0
          }

          function Kw(ww) {
            this.value = ww
          }

          function tw(ww) {
            return -Fw < ww && ww < Fw
          }

          function ew(ww) {
            return ww < 1e7 ? [ww] : ww < 1e14 ? [ww % 1e7, Math.floor(ww / 1e7)] : [ww % 1e7, Math.floor(ww / 1e7) % 1e7, Math.floor(ww / 1e14)]
          }

          function Qw(ww) {
            hw(ww);
            var Pw = ww.length;
            if (Pw < 4 && Bw(ww, Dw) < 0) switch (Pw) {
              case 0:
                return 0;
              case 1:
                return ww[0];
              case 2:
                return ww[0] + ww[1] * Uw;
              default:
                return ww[0] + (ww[1] + ww[2] * Uw) * Uw
            }
            return ww
          }

          function hw(ww) {
            for (var Pw = ww.length; 0 === ww[--Pw];);
            ww.length = Pw + 1
          }

          function Ew(ww) {
            for (var Pw = new Array(ww), Uw = -1; ++Uw < ww;) Pw[Uw] = 0;
            return Pw
          }

          function Zw(ww) {
            return ww > 0 ? Math.floor(ww) : Math.ceil(ww)
          }

          function gw(ww, Pw) {
            var Fw, Dw, uw = ww.length,
              jw = Pw.length,
              pw = new Array(uw),
              ow = 0,
              Lw = Uw;
            for (Dw = 0; Dw < jw; Dw++) ow = (Fw = ww[Dw] + Pw[Dw] + ow) >= Lw ? 1 : 0, pw[Dw] = Fw - ow * Lw;
            for (; Dw < uw;) ow = (Fw = ww[Dw] + ow) === Lw ? 1 : 0, pw[Dw++] = Fw - ow * Lw;
            return ow > 0 && pw.push(ow), pw
          }

          function Ww(ww, Pw) {
            return ww.length >= Pw.length ? gw(ww, Pw) : gw(Pw, ww)
          }

          function nw(ww, Pw) {
            var Fw, Dw, uw = ww.length,
              jw = new Array(uw),
              pw = Uw;
            for (Dw = 0; Dw < uw; Dw++) Fw = ww[Dw] - pw + Pw, Pw = Math.floor(Fw / pw), jw[Dw] = Fw - Pw * pw, Pw += 1;
            for (; Pw > 0;) jw[Dw++] = Pw % pw, Pw = Math.floor(Pw / pw);
            return jw
          }

          function sw(ww, Pw) {
            var Fw, Dw, uw = ww.length,
              jw = Pw.length,
              pw = new Array(uw),
              ow = 0,
              Lw = Uw;
            for (Fw = 0; Fw < jw; Fw++)(Dw = ww[Fw] - ow - Pw[Fw]) < 0 ? (Dw += Lw, ow = 1) : ow = 0, pw[Fw] = Dw;
            for (Fw = jw; Fw < uw; Fw++) {
              if (!((Dw = ww[Fw] - ow) < 0)) {
                pw[Fw++] = Dw;
                break
              }
              Dw += Lw, pw[Fw] = Dw
            }
            for (; Fw < uw; Fw++) pw[Fw] = ww[Fw];
            return hw(pw), pw
          }

          function aw(ww, Pw, Fw) {
            var Dw, uw, jw = ww.length,
              pw = new Array(jw),
              Kw = -Pw,
              tw = Uw;
            for (Dw = 0; Dw < jw; Dw++) uw = ww[Dw] + Kw, Kw = Math.floor(uw / tw), uw %= tw, pw[Dw] = uw < 0 ? uw + tw : uw;
            return "number" === typeof(pw = Qw(pw)) ? (Fw && (pw = -pw), new Lw(pw)) : new ow(pw, Fw)
          }

          function Aw(ww, Pw) {
            var Fw, Dw, uw, jw, pw = ww.length,
              ow = Pw.length,
              Lw = Ew(pw + ow),
              Kw = Uw;
            for (uw = 0; uw < pw; ++uw) {
              jw = ww[uw];
              for (var tw = 0; tw < ow; ++tw) Fw = jw * Pw[tw] + Lw[uw + tw], Dw = Math.floor(Fw / Kw), Lw[uw + tw] = Fw - Dw * Kw, Lw[uw + tw + 1] += Dw
            }
            return hw(Lw), Lw
          }

          function lw(ww, Pw) {
            var Fw, Dw, uw = ww.length,
              jw = new Array(uw),
              pw = Uw,
              ow = 0;
            for (Dw = 0; Dw < uw; Dw++) Fw = ww[Dw] * Pw + ow, ow = Math.floor(Fw / pw), jw[Dw] = Fw - ow * pw;
            for (; ow > 0;) jw[Dw++] = ow % pw, ow = Math.floor(ow / pw);
            return jw
          }

          function dw(ww, Pw) {
            for (var Uw = []; Pw-- > 0;) Uw.push(0);
            return Uw.concat(ww)
          }

          function Hw(ww, Pw) {
            var Uw = Math.max(ww.length, Pw.length);
            if (Uw <= 30) return Aw(ww, Pw);
            Uw = Math.ceil(Uw / 2);
            var Fw = ww.slice(Uw),
              Dw = ww.slice(0, Uw),
              uw = Pw.slice(Uw),
              jw = Pw.slice(0, Uw),
              pw = Hw(Dw, jw),
              ow = Hw(Fw, uw),
              Lw = Hw(Ww(Dw, Fw), Ww(jw, uw)),
              Kw = Ww(Ww(pw, dw(sw(sw(Lw, pw), ow), Uw)), dw(ow, 2 * Uw));
            return hw(Kw), Kw
          }

          function qw(ww, Pw, Fw) {
            return new ow(ww < Uw ? lw(Pw, ww) : Aw(Pw, ew(ww)), Fw)
          }

          function Mw(ww) {
            var Pw, Fw, Dw, uw, jw = ww.length,
              pw = Ew(jw + jw),
              ow = Uw;
            for (Dw = 0; Dw < jw; Dw++) {
              Fw = 0 - (uw = ww[Dw]) * uw;
              for (var Lw = Dw; Lw < jw; Lw++) Pw = uw * ww[Lw] * 2 + pw[Dw + Lw] + Fw, Fw = Math.floor(Pw / ow), pw[Dw + Lw] = Pw - Fw * ow;
              pw[Dw + jw] = Fw
            }
            return hw(pw), pw
          }

          function mw(ww, Pw) {
            var Fw, Dw, uw, jw, pw = ww.length,
              ow = Ew(pw),
              Lw = Uw;
            for (uw = 0, Fw = pw - 1; Fw >= 0; --Fw) uw = (jw = uw * Lw + ww[Fw]) - (Dw = Zw(jw / Pw)) * Pw, ow[Fw] = 0 | Dw;
            return [ow, 0 | uw]
          }

          function fw(ww, Pw) {
            var Fw, Dw = Nw(Pw);
            if (jw) return [new Kw(ww.value / Dw.value), new Kw(ww.value % Dw.value)];
            var uw, tw = ww.value,
              gw = Dw.value;
            if (0 === gw) throw new Error("Cannot divide by zero");
            if (ww.isSmall) return Dw.isSmall ? [new Lw(Zw(tw / gw)), new Lw(tw % gw)] : [pw[0], ww];
            if (Dw.isSmall) {
              if (1 === gw) return [ww, pw[0]];
              if (-1 == gw) return [ww.EQ(), pw[0]];
              var Ww = Math.abs(gw);
              if (Ww < Uw) {
                uw = Qw((Fw = mw(tw, Ww))[0]);
                var nw = Fw[1];
                return ww.sign && (nw = -nw), "number" === typeof uw ? (ww.sign !== Dw.sign && (uw = -uw), [new Lw(uw), new Lw(nw)]) : [new ow(uw, ww.sign !== Dw.sign), new Lw(nw)]
              }
              gw = ew(Ww)
            }
            var aw = Bw(tw, gw);
            if (-1 === aw) return [pw[0], ww];
            if (0 === aw) return [pw[ww.sign === Dw.sign ? 1 : -1], pw[0]];
            Fw = tw.length + gw.length <= 200 ? function(ww, Pw) {
              var Fw, Dw, uw, jw, pw, ow, Lw, Kw = ww.length,
                tw = Pw.length,
                ew = Uw,
                hw = Ew(Pw.length),
                Zw = Pw[tw - 1],
                gw = Math.ceil(ew / (2 * Zw)),
                Ww = lw(ww, gw),
                nw = lw(Pw, gw);
              for (Ww.length <= Kw && Ww.push(0), nw.push(0), Zw = nw[tw - 1], Dw = Kw - tw; Dw >= 0; Dw--) {
                for (Fw = ew - 1, Ww[Dw + tw] !== Zw && (Fw = Math.floor((Ww[Dw + tw] * ew + Ww[Dw + tw - 1]) / Zw)), uw = 0, jw = 0, ow = nw.length, pw = 0; pw < ow; pw++) uw += Fw * nw[pw], Lw = Math.floor(uw / ew), jw += Ww[Dw + pw] - (uw - Lw * ew), uw = Lw, jw < 0 ? (Ww[Dw + pw] = jw + ew, jw = -1) : (Ww[Dw + pw] = jw, jw = 0);
                for (; 0 !== jw;) {
                  for (Fw -= 1, uw = 0, pw = 0; pw < ow; pw++)(uw += Ww[Dw + pw] - ew + nw[pw]) < 0 ? (Ww[Dw + pw] = uw + ew, uw = 0) : (Ww[Dw + pw] = uw, uw = 1);
                  jw += uw
                }
                hw[Dw] = Fw
              }
              return Ww = mw(Ww, gw)[0], [Qw(hw), Qw(Ww)]
            }(tw, gw) : function(ww, Pw) {
              for (var Fw, Dw, uw, jw, pw, ow = ww.length, Lw = Pw.length, Kw = [], tw = [], ew = Uw; ow;)
                if (tw.unshift(ww[--ow]), hw(tw), Bw(tw, Pw) < 0) Kw.push(0);
                else {
                  uw = tw[(Dw = tw.length) - 1] * ew + tw[Dw - 2], jw = Pw[Lw - 1] * ew + Pw[Lw - 2], Dw > Lw && (uw = (uw + 1) * ew), Fw = Math.ceil(uw / jw);
                  do {
                    if (Bw(pw = lw(Pw, Fw), tw) <= 0) break;
                    Fw--
                  } while (Fw);
                  Kw.push(Fw), tw = sw(tw, pw)
                } return Kw.reverse(), [Qw(Kw), Qw(tw)]
            }(tw, gw), uw = Fw[0];
            var Aw = ww.sign !== Dw.sign,
              dw = Fw[1],
              Hw = ww.sign;
            return "number" === typeof uw ? (Aw && (uw = -uw), uw = new Lw(uw)) : uw = new ow(uw, Aw), "number" === typeof dw ? (Hw && (dw = -dw), dw = new Lw(dw)) : dw = new ow(dw, Hw), [uw, dw]
          }

          function Bw(ww, Pw) {
            if (ww.length !== Pw.length) return ww.length > Pw.length ? 1 : -1;
            for (var Uw = ww.length - 1; Uw >= 0; Uw--)
              if (ww[Uw] !== Pw[Uw]) return ww[Uw] > Pw[Uw] ? 1 : -1;
            return 0
          }

          function zw(ww) {
            var Pw = ww.abs();
            return !Pw.isUnit() && (!!(Pw.equals(2) || Pw.equals(3) || Pw.equals(5)) || !(Pw.isEven() || Pw.isDivisibleBy(3) || Pw.isDivisibleBy(5)) && (!!Pw.lesser(49) || void 0))
          }

          function Yw(ww, Uw) {
            for (var Fw, Dw, uw, jw = ww.prev(), pw = jw, ow = 0; pw.isEven();) pw = pw.divide(2), ow++;
            ww: for (Dw = 0; Dw < Uw.length; Dw++)
              if (!ww.lesser(Uw[Dw]) && !(uw = Pw(Uw[Dw]).modPow(pw, ww)).isUnit() && !uw.equals(jw)) {
                for (Fw = ow - 1; 0 != Fw; Fw--) {
                  if ((uw = uw.square().mod(ww)).isUnit()) return !1;
                  if (uw.equals(jw)) continue ww
                }
                return !1
              }
            return !0
          }
          ow.prototype = Object.create(pw.prototype), Lw.prototype = Object.create(pw.prototype), Kw.prototype = Object.create(pw.prototype), ow.prototype.add = function(ww) {
            var Pw = Nw(ww);
            if (this.sign !== Pw.sign) return this.subtract(Pw.EQ());
            var Uw = this.value,
              Fw = Pw.value;
            return Pw.isSmall ? new ow(nw(Uw, Math.abs(Fw)), this.sign) : new ow(Ww(Uw, Fw), this.sign)
          }, ow.prototype.plus = ow.prototype.add, Lw.prototype.add = function(ww) {
            var Pw = Nw(ww),
              Uw = this.value;
            if (Uw < 0 !== Pw.sign) return this.subtract(Pw.EQ());
            var Fw = Pw.value;
            if (Pw.isSmall) {
              if (tw(Uw + Fw)) return new Lw(Uw + Fw);
              Fw = ew(Math.abs(Fw))
            }
            return new ow(nw(Fw, Math.abs(Uw)), Uw < 0)
          }, Lw.prototype.plus = Lw.prototype.add, Kw.prototype.add = function(ww) {
            return new Kw(this.value + Nw(ww).value)
          }, Kw.prototype.plus = Kw.prototype.add, ow.prototype.subtract = function(ww) {
            var Pw = Nw(ww);
            if (this.sign !== Pw.sign) return this.add(Pw.EQ());
            var Uw = this.value,
              Fw = Pw.value;
            return Pw.isSmall ? aw(Uw, Math.abs(Fw), this.sign) : function(ww, Pw, Uw) {
              var Fw;
              return Bw(ww, Pw) >= 0 ? Fw = sw(ww, Pw) : (Fw = sw(Pw, ww), Uw = !Uw), "number" === typeof(Fw = Qw(Fw)) ? (Uw && (Fw = -Fw), new Lw(Fw)) : new ow(Fw, Uw)
            }(Uw, Fw, this.sign)
          }, ow.prototype.minus = ow.prototype.subtract, Lw.prototype.subtract = function(ww) {
            var Pw = Nw(ww),
              Uw = this.value;
            if (Uw < 0 !== Pw.sign) return this.add(Pw.EQ());
            var Fw = Pw.value;
            return Pw.isSmall ? new Lw(Uw - Fw) : aw(Fw, Math.abs(Uw), Uw >= 0)
          }, Lw.prototype.minus = Lw.prototype.subtract, Kw.prototype.subtract = function(ww) {
            return new Kw(this.value - Nw(ww).value)
          }, Kw.prototype.minus = Kw.prototype.subtract, ow.prototype.EQ = function() {
            return new ow(this.value, !this.sign)
          }, Lw.prototype.EQ = function() {
            var ww = this.sign,
              Pw = new Lw(-this.value);
            return Pw.sign = !ww, Pw
          }, Kw.prototype.EQ = function() {
            return new Kw(-this.value)
          }, ow.prototype.abs = function() {
            return new ow(this.value, !1)
          }, Lw.prototype.abs = function() {
            return new Lw(Math.abs(this.value))
          }, Kw.prototype.abs = function() {
            return new Kw(this.value >= 0 ? this.value : -this.value)
          }, ow.prototype.multiply = function(ww) {
            var Pw, Fw, Dw, uw = Nw(ww),
              jw = this.value,
              Lw = uw.value,
              Kw = this.sign !== uw.sign;
            if (uw.isSmall) {
              if (0 === Lw) return pw[0];
              if (1 === Lw) return this;
              if (-1 === Lw) return this.EQ();
              if ((Pw = Math.abs(Lw)) < Uw) return new ow(lw(jw, Pw), Kw);
              Lw = ew(Pw)
            }
            return Fw = jw.length, Dw = Lw.length, new ow(-.012 * Fw - .012 * Dw + 15e-6 * Fw * Dw > 0 ? Hw(jw, Lw) : Aw(jw, Lw), Kw)
          }, ow.prototype.times = ow.prototype.multiply, Lw.prototype._multiplyBySmall = function(ww) {
            return tw(ww.value * this.value) ? new Lw(ww.value * this.value) : qw(Math.abs(ww.value), ew(Math.abs(this.value)), this.sign !== ww.sign)
          }, ow.prototype._multiplyBySmall = function(ww) {
            return 0 === ww.value ? pw[0] : 1 === ww.value ? this : -1 === ww.value ? this.EQ() : qw(Math.abs(ww.value), this.value, this.sign !== ww.sign)
          }, Lw.prototype.multiply = function(ww) {
            return Nw(ww)._multiplyBySmall(this)
          }, Lw.prototype.times = Lw.prototype.multiply, Kw.prototype.multiply = function(ww) {
            return new Kw(this.value * Nw(ww).value)
          }, Kw.prototype.times = Kw.prototype.multiply, ow.prototype.square = function() {
            return new ow(Mw(this.value), !1)
          }, Lw.prototype.square = function() {
            var ww = this.value * this.value;
            return tw(ww) ? new Lw(ww) : new ow(Mw(ew(Math.abs(this.value))), !1)
          }, Kw.prototype.square = function(ww) {
            return new Kw(this.value * this.value)
          }, ow.prototype.divmod = function(ww) {
            var Pw = fw(this, ww);
            return {
              quotient: Pw[0],
              remainder: Pw[1]
            }
          }, Kw.prototype.divmod = Lw.prototype.divmod = ow.prototype.divmod, ow.prototype.divide = function(ww) {
            return fw(this, ww)[0]
          }, Kw.prototype.over = Kw.prototype.divide = function(ww) {
            return new Kw(this.value / Nw(ww).value)
          }, Lw.prototype.over = Lw.prototype.divide = ow.prototype.over = ow.prototype.divide, ow.prototype.mod = function(ww) {
            return fw(this, ww)[1]
          }, Kw.prototype.mod = Kw.prototype.remainder = function(ww) {
            return new Kw(this.value % Nw(ww).value)
          }, Lw.prototype.remainder = Lw.prototype.mod = ow.prototype.remainder = ow.prototype.mod, ow.prototype.pow = function(ww) {
            var Pw, Uw, Fw, Dw = Nw(ww),
              uw = this.value,
              jw = Dw.value;
            if (0 === jw) return pw[1];
            if (0 === uw) return pw[0];
            if (1 === uw) return pw[1];
            if (-1 === uw) return Dw.isEven() ? pw[1] : pw[-1];
            if (Dw.sign) return pw[0];
            if (!Dw.isSmall) throw new Error("The exponent " + Dw.toString() + " is too large.");
            if (this.isSmall && tw(Pw = Math.pow(uw, jw))) return new Lw(Zw(Pw));
            for (Uw = this, Fw = pw[1]; !0 & jw && (Fw = Fw.times(Uw), --jw), 0 !== jw;) jw /= 2, Uw = Uw.square();
            return Fw
          }, Lw.prototype.pow = ow.prototype.pow, Kw.prototype.pow = function(ww) {
            var Pw = Nw(ww),
              Uw = this.value,
              Fw = Pw.value,
              Dw = BigInt(0),
              uw = BigInt(1),
              jw = BigInt(2);
            if (Fw === Dw) return pw[1];
            if (Uw === Dw) return pw[0];
            if (Uw === uw) return pw[1];
            if (Uw === BigInt(-1)) return Pw.isEven() ? pw[1] : pw[-1];
            if (Pw.isNegative()) return new Kw(Dw);
            for (var ow = this, Lw = pw[1];
              (Fw & uw) === uw && (Lw = Lw.times(ow), --Fw), Fw !== Dw;) Fw /= jw, ow = ow.square();
            return Lw
          }, ow.prototype.modPow = function(ww, Pw) {
            if (ww = Nw(ww), (Pw = Nw(Pw)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Uw = pw[1],
              Fw = this.mod(Pw);
            for (ww.isNegative() && (ww = ww.multiply(pw[-1]), Fw = Fw.modInv(Pw)); ww.isPositive();) {
              if (Fw.isZero()) return pw[0];
              ww.isOdd() && (Uw = Uw.multiply(Fw).mod(Pw)), ww = ww.divide(2), Fw = Fw.square().mod(Pw)
            }
            return Uw
          }, Kw.prototype.modPow = Lw.prototype.modPow = ow.prototype.modPow, ow.prototype.compareAbs = function(ww) {
            var Pw = Nw(ww),
              Uw = this.value,
              Fw = Pw.value;
            return Pw.isSmall ? 1 : Bw(Uw, Fw)
          }, Lw.prototype.compareAbs = function(ww) {
            var Pw = Nw(ww),
              Uw = Math.abs(this.value),
              Fw = Pw.value;
            return Pw.isSmall ? Uw === (Fw = Math.abs(Fw)) ? 0 : Uw > Fw ? 1 : -1 : -1
          }, Kw.prototype.compareAbs = function(ww) {
            var Pw = this.value,
              Uw = Nw(ww).value;
            return (Pw = Pw >= 0 ? Pw : -Pw) === (Uw = Uw >= 0 ? Uw : -Uw) ? 0 : Pw > Uw ? 1 : -1
          }, ow.prototype.compare = function(ww) {
            if (ww === 1 / 0) return -1;
            if (ww === -1 / 0) return 1;
            var Pw = Nw(ww),
              Uw = this.value,
              Fw = Pw.value;
            return this.sign !== Pw.sign ? Pw.sign ? 1 : -1 : Pw.isSmall ? this.sign ? -1 : 1 : Bw(Uw, Fw) * (this.sign ? -1 : 1)
          }, ow.prototype.compareTo = ow.prototype.compare, Lw.prototype.compare = function(ww) {
            if (ww === 1 / 0) return -1;
            if (ww === -1 / 0) return 1;
            var Pw = Nw(ww),
              Uw = this.value,
              Fw = Pw.value;
            return Pw.isSmall ? Uw == Fw ? 0 : Uw > Fw ? 1 : -1 : Uw < 0 !== Pw.sign ? Uw < 0 ? -1 : 1 : Uw < 0 ? 1 : -1
          }, Lw.prototype.compareTo = Lw.prototype.compare, Kw.prototype.compare = function(ww) {
            if (ww === 1 / 0) return -1;
            if (ww === -1 / 0) return 1;
            var Pw = this.value,
              Uw = Nw(ww).value;
            return Pw === Uw ? 0 : Pw > Uw ? 1 : -1
          }, Kw.prototype.compareTo = Kw.prototype.compare, ow.prototype.equals = function(ww) {
            return 0 === this.compare(ww)
          }, Kw.prototype.eq = Kw.prototype.equals = Lw.prototype.eq = Lw.prototype.equals = ow.prototype.eq = ow.prototype.equals, ow.prototype.notEquals = function(ww) {
            return 0 !== this.compare(ww)
          }, Kw.prototype.neq = Kw.prototype.notEquals = Lw.prototype.neq = Lw.prototype.notEquals = ow.prototype.neq = ow.prototype.notEquals, ow.prototype.greater = function(ww) {
            return this.compare(ww) > 0
          }, Kw.prototype.gt = Kw.prototype.greater = Lw.prototype.gt = Lw.prototype.greater = ow.prototype.gt = ow.prototype.greater, ow.prototype.lesser = function(ww) {
            return this.compare(ww) < 0
          }, Kw.prototype.lt = Kw.prototype.lesser = Lw.prototype.lt = Lw.prototype.lesser = ow.prototype.lt = ow.prototype.lesser, ow.prototype.greaterOrEquals = function(ww) {
            return this.compare(ww) >= 0
          }, Kw.prototype.geq = Kw.prototype.greaterOrEquals = Lw.prototype.geq = Lw.prototype.greaterOrEquals = ow.prototype.geq = ow.prototype.greaterOrEquals, ow.prototype.lesserOrEquals = function(ww) {
            return this.compare(ww) <= 0
          }, Kw.prototype.leq = Kw.prototype.lesserOrEquals = Lw.prototype.leq = Lw.prototype.lesserOrEquals = ow.prototype.leq = ow.prototype.lesserOrEquals, ow.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Lw.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Kw.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, ow.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Lw.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Kw.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, ow.prototype.isPositive = function() {
            return !this.sign
          }, Lw.prototype.isPositive = function() {
            return this.value > 0
          }, Kw.prototype.isPositive = Lw.prototype.isPositive, ow.prototype.isNegative = function() {
            return this.sign
          }, Lw.prototype.isNegative = function() {
            return this.value < 0
          }, Kw.prototype.isNegative = Lw.prototype.isNegative, ow.prototype.isUnit = function() {
            return !1
          }, Lw.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Kw.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, ow.prototype.isZero = function() {
            return !1
          }, Lw.prototype.isZero = function() {
            return 0 === this.value
          }, Kw.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, ow.prototype.isDivisibleBy = function(ww) {
            var Pw = Nw(ww);
            return !Pw.isZero() && (!!Pw.isUnit() || (0 === Pw.compareAbs(2) ? this.isEven() : this.mod(Pw).isZero()))
          }, Kw.prototype.isDivisibleBy = Lw.prototype.isDivisibleBy = ow.prototype.isDivisibleBy, ow.prototype.isPrime = function(Uw) {
            var Fw = zw(this);
            if (Fw !== ww) return Fw;
            var Dw = this.abs(),
              uw = Dw.bitLength();
            if (uw <= 64) return Yw(Dw, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var jw = Math.log(2) * uw.toJSNumber(), pw = Math.ceil(!0 === Uw ? 2 * Math.pow(jw, 2) : jw), ow = [], Lw = 0; Lw < pw; Lw++) ow.push(Pw(Lw + 2));
            return Yw(Dw, ow)
          }, Kw.prototype.isPrime = Lw.prototype.isPrime = ow.prototype.isPrime, ow.prototype.isProbablePrime = function(Uw, Fw) {
            var Dw = zw(this);
            if (Dw !== ww) return Dw;
            for (var uw = this.abs(), jw = Uw === ww ? 5 : Uw, pw = [], ow = 0; ow < jw; ow++) pw.push(Pw.randBetween(2, uw.minus(2), Fw));
            return Yw(uw, pw)
          }, Kw.prototype.isProbablePrime = Lw.prototype.isProbablePrime = ow.prototype.isProbablePrime, ow.prototype.modInv = function(ww) {
            for (var Uw, Fw, Dw, uw = Pw.zero, jw = Pw.one, pw = Nw(ww), ow = this.abs(); !ow.isZero();) Uw = pw.divide(ow), Fw = uw, Dw = pw, uw = jw, pw = ow, jw = Fw.subtract(Uw.multiply(jw)), ow = Dw.subtract(Uw.multiply(ow));
            if (!pw.isUnit()) throw new Error(this.toString() + " and " + ww.toString() + " are not co-prime");
            return -1 === uw.compare(0) && (uw = uw.add(ww)), this.isNegative() ? uw.EQ() : uw
          }, Kw.prototype.modInv = Lw.prototype.modInv = ow.prototype.modInv, ow.prototype.next = function() {
            var ww = this.value;
            return this.sign ? aw(ww, 1, this.sign) : new ow(nw(ww, 1), this.sign)
          }, Lw.prototype.next = function() {
            var ww = this.value;
            return ww + 1 < Fw ? new Lw(ww + 1) : new ow(Dw, !1)
          }, Kw.prototype.next = function() {
            return new Kw(this.value + BigInt(1))
          }, ow.prototype.prev = function() {
            var ww = this.value;
            return this.sign ? new ow(nw(ww, 1), !0) : aw(ww, 1, this.sign)
          }, Lw.prototype.prev = function() {
            var ww = this.value;
            return ww - 1 > -Fw ? new Lw(ww - 1) : new ow(Dw, !0)
          }, Kw.prototype.prev = function() {
            return new Kw(this.value - BigInt(1))
          };
          for (var Sw = [1]; 2 * Sw[Sw.length - 1] <= Uw;) Sw.push(2 * Sw[Sw.length - 1]);
          var iw = Sw.length,
            kw = Sw[iw - 1];

          function xw(ww) {
            return Math.abs(ww) <= Uw
          }

          function Gw(ww, Uw, Fw) {
            Uw = Nw(Uw);
            for (var Dw = ww.isNegative(), uw = Uw.isNegative(), jw = Dw ? ww.not() : ww, pw = uw ? Uw.not() : Uw, ow = 0, Lw = 0, Kw = null, tw = null, ew = []; !jw.isZero() || !pw.isZero();) ow = (Kw = fw(jw, kw))[1].toJSNumber(), Dw && (ow = kw - 1 - ow), Lw = (tw = fw(pw, kw))[1].toJSNumber(), uw && (Lw = kw - 1 - Lw), jw = Kw[0], pw = tw[0], ew.push(Fw(ow, Lw));
            for (var Qw = 0 !== Fw(Dw ? 1 : 0, uw ? 1 : 0) ? Pw(-1) : Pw(0), hw = ew.length - 1; hw >= 0; hw -= 1) Qw = Qw.multiply(kw).add(Pw(ew[hw]));
            return Qw
          }
          ow.prototype.shiftLeft = function(ww) {
            var Pw = Nw(ww).toJSNumber();
            if (!xw(Pw)) throw new Error(String(Pw) + " is too large for shifting.");
            if (Pw < 0) return this.shiftRight(-Pw);
            var Uw = this;
            if (Uw.isZero()) return Uw;
            for (; Pw >= iw;) Uw = Uw.multiply(kw), Pw -= iw - 1;
            return Uw.multiply(Sw[Pw])
          }, Kw.prototype.shiftLeft = Lw.prototype.shiftLeft = ow.prototype.shiftLeft, ow.prototype.shiftRight = function(ww) {
            var Pw, Uw = Nw(ww).toJSNumber();
            if (!xw(Uw)) throw new Error(String(Uw) + " is too large for shifting.");
            if (Uw < 0) return this.shiftLeft(-Uw);
            for (var Fw = this; Uw >= iw;) {
              if (Fw.isZero() || Fw.isNegative() && Fw.isUnit()) return Fw;
              Fw = (Pw = fw(Fw, kw))[1].isNegative() ? Pw[0].prev() : Pw[0], Uw -= iw - 1
            }
            return (Pw = fw(Fw, Sw[Uw]))[1].isNegative() ? Pw[0].prev() : Pw[0]
          }, Kw.prototype.shiftRight = Lw.prototype.shiftRight = ow.prototype.shiftRight, ow.prototype.not = function() {
            return this.EQ().prev()
          }, Kw.prototype.not = Lw.prototype.not = ow.prototype.not, ow.prototype.and = function(ww) {
            return Gw(this, ww, (function(ww, Pw) {
              return ww & Pw
            }))
          }, Kw.prototype.and = Lw.prototype.and = ow.prototype.and, ow.prototype.or = function(ww) {
            return Gw(this, ww, (function(ww, Pw) {
              return ww | Pw
            }))
          }, Kw.prototype.or = Lw.prototype.or = ow.prototype.or, ow.prototype.xor = function(ww) {
            return Gw(this, ww, (function(ww, Pw) {
              return ww ^ Pw
            }))
          }, Kw.prototype.xor = Lw.prototype.xor = ow.prototype.xor;
          var vw = 1 << 30;

          function Cw(ww) {
            var Pw = ww.value,
              Fw = "number" === typeof Pw ? Pw | vw : "bigint" === typeof Pw ? Pw | BigInt(vw) : Pw[0] + Pw[1] * Uw | 1073758208;
            return Fw & -Fw
          }

          function yw(ww, Uw) {
            if (Uw.compareTo(ww) <= 0) {
              var Fw = yw(ww, Uw.square(Uw)),
                Dw = Fw.p,
                uw = Fw.e,
                jw = Dw.multiply(Uw);
              return jw.compareTo(ww) <= 0 ? {
                p: jw,
                e: 2 * uw + 1
              } : {
                p: Dw,
                e: 2 * uw
              }
            }
            return {
              p: Pw(1),
              e: 0
            }
          }

          function Rw(ww, Pw) {
            return ww = Nw(ww), Pw = Nw(Pw), ww.greater(Pw) ? ww : Pw
          }

          function Ow(ww, Pw) {
            return ww = Nw(ww), Pw = Nw(Pw), ww.lesser(Pw) ? ww : Pw
          }

          function Tw(ww, Pw) {
            if (ww = Nw(ww).abs(), Pw = Nw(Pw).abs(), ww.equals(Pw)) return ww;
            if (ww.isZero()) return Pw;
            if (Pw.isZero()) return ww;
            for (var Uw, Fw, Dw = pw[1]; ww.isEven() && Pw.isEven();) Uw = Ow(Cw(ww), Cw(Pw)), ww = ww.divide(Uw), Pw = Pw.divide(Uw), Dw = Dw.multiply(Uw);
            for (; ww.isEven();) ww = ww.divide(Cw(ww));
            do {
              for (; Pw.isEven();) Pw = Pw.divide(Cw(Pw));
              ww.greater(Pw) && (Fw = Pw, Pw = ww, ww = Fw), Pw = Pw.subtract(ww)
            } while (!Pw.isZero());
            return Dw.isUnit() ? ww : ww.multiply(Dw)
          }
          ow.prototype.bitLength = function() {
            var ww = this;
            return ww.compareTo(Pw(0)) < 0 && (ww = ww.EQ().subtract(Pw(1))), 0 === ww.compareTo(Pw(0)) ? Pw(0) : Pw(yw(ww, Pw(2)).e).add(Pw(1))
          }, Kw.prototype.bitLength = Lw.prototype.bitLength = ow.prototype.bitLength;
          var Jw = function(ww, Pw, Uw, Fw) {
            Uw = Uw || uw, ww = String(ww), Fw || (ww = ww.toLowerCase(), Uw = Uw.toLowerCase());
            var Dw, jw = ww.length,
              pw = Math.abs(Pw),
              ow = {};
            for (Dw = 0; Dw < Uw.length; Dw++) ow[Uw[Dw]] = Dw;
            for (Dw = 0; Dw < jw; Dw++)
              if ("-" !== (tw = ww[Dw]) && tw in ow && ow[tw] >= pw) {
                if ("1" === tw && 1 === pw) continue;
                throw new Error(tw + " is not a valid digit in base " + Pw + ".")
              } Pw = Nw(Pw);
            var Lw = [],
              Kw = "-" === ww[0];
            for (Dw = Kw ? 1 : 0; Dw < ww.length; Dw++) {
              var tw;
              if ((tw = ww[Dw]) in ow) Lw.push(Nw(ow[tw]));
              else {
                if ("<" !== tw) throw new Error(tw + " is not a valid character");
                var ew = Dw;
                do {
                  Dw++
                } while (">" !== ww[Dw] && Dw < ww.length);
                Lw.push(Nw(ww.slice(ew + 1, Dw)))
              }
            }
            return Vw(Lw, Pw, Kw)
          };

          function Vw(ww, Pw, Uw) {
            var Fw, Dw = pw[0],
              uw = pw[1];
            for (Fw = ww.length - 1; Fw >= 0; Fw--) Dw = Dw.add(ww[Fw].times(uw)), uw = uw.times(Pw);
            return Uw ? Dw.EQ() : Dw
          }

          function rw(ww, Uw) {
            if ((Uw = Pw(Uw)).isZero()) {
              if (ww.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Uw.equals(-1)) {
              if (ww.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ww.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ww.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Fw = Array.apply(null, Array(ww.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Fw.unshift([1]), {
                value: [].concat.apply([], Fw),
                isNegative: !1
              }
            }
            var Dw = !1;
            if (ww.isNegative() && Uw.isPositive() && (Dw = !0, ww = ww.abs()), Uw.isUnit()) return ww.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ww.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Dw
            };
            for (var uw, jw = [], pw = ww; pw.isNegative() || pw.compareAbs(Uw) >= 0;) {
              uw = pw.divmod(Uw), pw = uw.quotient;
              var ow = uw.remainder;
              ow.isNegative() && (ow = Uw.minus(ow).abs(), pw = pw.next()), jw.push(ow.toJSNumber())
            }
            return jw.push(pw.toJSNumber()), {
              value: jw.reverse(),
              isNegative: Dw
            }
          }

          function Iw(ww, Pw, Uw) {
            var Fw = rw(ww, Pw);
            return (Fw.isNegative ? "-" : "") + Fw.value.map((function(ww) {
              return function(ww, Pw) {
                return ww < (Pw = Pw || uw).length ? Pw[ww] : "<" + ww + ">"
              }(ww, Uw)
            })).join("")
          }

          function Xw(ww) {
            if (tw(+ww)) {
              var Pw = +ww;
              if (Pw === Zw(Pw)) return jw ? new Kw(BigInt(Pw)) : new Lw(Pw);
              throw new Error("Invalid integer: " + ww)
            }
            var Uw = "-" === ww[0];
            Uw && (ww = ww.slice(1));
            var Fw = ww.split(/e/i);
            if (Fw.length > 2) throw new Error("Invalid integer: " + Fw.join("e"));
            if (2 === Fw.length) {
              var Dw = Fw[1];
              if ("+" === Dw[0] && (Dw = Dw.slice(1)), (Dw = +Dw) !== Zw(Dw) || !tw(Dw)) throw new Error("Invalid integer: " + Dw + " is not a valid exponent.");
              var uw = Fw[0],
                pw = uw.indexOf(".");
              if (pw >= 0 && (Dw -= uw.length - pw - 1, uw = uw.slice(0, pw) + uw.slice(pw + 1)), Dw < 0) throw new Error("Cannot include negative exponent part for integers");
              ww = uw += new Array(Dw + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ww)) throw new Error("Invalid integer: " + ww);
            if (jw) return new Kw(BigInt(Uw ? "-" + ww : ww));
            for (var ew = [], Qw = ww.length, Ew = Qw - 7; Qw > 0;) ew.push(+ww.slice(Ew, Qw)), (Ew -= 7) < 0 && (Ew = 0), Qw -= 7;
            return hw(ew), new ow(ew, Uw)
          }

          function Nw(ww) {
            return "number" === typeof ww ? function(ww) {
              if (jw) return new Kw(BigInt(ww));
              if (tw(ww)) {
                if (ww !== Zw(ww)) throw new Error(ww + " is not an integer.");
                return new Lw(ww)
              }
              return Xw(ww.toString())
            }(ww) : "string" === typeof ww ? Xw(ww) : "bigint" === typeof ww ? new Kw(ww) : ww
          }
          ow.prototype.toArray = function(ww) {
            return rw(this, ww)
          }, Lw.prototype.toArray = function(ww) {
            return rw(this, ww)
          }, Kw.prototype.toArray = function(ww) {
            return rw(this, ww)
          }, ow.prototype.toString = function(Pw, Uw) {
            if (Pw === ww && (Pw = 10), 10 !== Pw || Uw) return Iw(this, Pw, Uw);
            for (var Fw, Dw = this.value, uw = Dw.length, jw = String(Dw[--uw]); --uw >= 0;) Fw = String(Dw[uw]), jw += "0000000".slice(Fw.length) + Fw;
            return (this.sign ? "-" : "") + jw
          }, Lw.prototype.toString = function(Pw, Uw) {
            return Pw === ww && (Pw = 10), 10 != Pw || Uw ? Iw(this, Pw, Uw) : String(this.value)
          }, Kw.prototype.toString = Lw.prototype.toString, Kw.prototype.toJSON = ow.prototype.toJSON = Lw.prototype.toJSON = function() {
            return this.toString()
          }, ow.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, ow.prototype.toJSNumber = ow.prototype.valueOf, Lw.prototype.valueOf = function() {
            return this.value
          }, Lw.prototype.toJSNumber = Lw.prototype.valueOf, Kw.prototype.valueOf = Kw.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var bw = 0; bw < 1e3; bw++) pw[bw] = Nw(bw), bw > 0 && (pw[-bw] = Nw(-bw));
          return pw.one = pw[1], pw.zero = pw[0], pw.minusOne = pw[-1], pw.max = Rw, pw.min = Ow, pw.gcd = Tw, pw.lcm = function(ww, Pw) {
            return ww = Nw(ww).abs(), Pw = Nw(Pw).abs(), ww.divide(Tw(ww, Pw)).multiply(Pw)
          }, pw.isInstance = function(ww) {
            return ww instanceof ow || ww instanceof Lw || ww instanceof Kw
          }, pw.randBetween = function(ww, Pw, Fw) {
            ww = Nw(ww), Pw = Nw(Pw);
            var Dw = Fw || Math.random,
              uw = Ow(ww, Pw),
              jw = Rw(ww, Pw).subtract(uw).add(1);
            if (jw.isSmall) return uw.add(Math.floor(Dw() * jw));
            for (var ow = rw(jw, Uw).value, Lw = [], Kw = !0, tw = 0; tw < ow.length; tw++) {
              var ew = Kw ? ow[tw] + (tw + 1 < ow.length ? ow[tw + 1] / Uw : 0) : Uw,
                Qw = Zw(Dw() * ew);
              Lw.push(Qw), Qw < ow[tw] && (Kw = !1)
            }
            return uw.add(pw.et(Lw, Uw, !1))
          }, pw.et = function(ww, Pw, Uw) {
            return Vw(ww.map(Nw), Nw(Pw || 10), Uw)
          }, pw
        }();
        ww.hasOwnProperty("exports") && (ww.exports = Pw)
      }(iU)), iU.exports),
      xU = uw(kU);

    function GU(ww, Pw, Uw) {
      let Fw = 0;
      for (let Dw = 0; Dw < Uw; Dw++) {
        const Uw = ww[Pw + Dw];
        if (void 0 === Uw) break;
        Fw += Uw * 16 ** Dw
      }
      return Fw
    }

    function vU(ww) {
      const Pw = [];
      for (let Uw = 0; Uw < ww.length; Uw++) {
        let Fw = Number(ww[Uw]);
        for (let ww = 0; Fw || ww < Pw.length; ww++) Fw += 10 * (Pw[ww] || 0), Pw[ww] = Fw % 16, Fw = (Fw - Pw[ww]) / 16
      }
      return Pw
    }
    class CU {
      static fromString(ww) {
        return new CU(function(ww) {
          const Pw = vU(ww),
            Uw = Array(4);
          for (let Fw = 0; Fw < 4; Fw++) Uw[3 - Fw] = GU(Pw, 4 * Fw, 4);
          return Uw
        }(ww), ww)
      }
      static fromBit(ww) {
        const Pw = Array(4),
          Uw = Math.floor(ww / 16);
        for (let Fw = 0; Fw < 4; Fw++) Pw[3 - Fw] = Fw === Uw ? 1 << ww - 16 * Uw : 0;
        return new CU(Pw)
      }
      constructor(ww, Pw) {
        this.parts = ww, this.str = Pw
      }
      and(ww) {
        let {
          parts: Pw
        } = ww;
        return new CU(this.parts.map(((ww, Uw) => ww & Pw[Uw])))
      }
      or(ww) {
        let {
          parts: Pw
        } = ww;
        return new CU(this.parts.map(((ww, Uw) => ww | Pw[Uw])))
      }
      xor(ww) {
        let {
          parts: Pw
        } = ww;
        return new CU(this.parts.map(((ww, Uw) => ww ^ Pw[Uw])))
      }
      not() {
        return new CU(this.parts.map((ww => ~ww)))
      }
      equals(ww) {
        let {
          parts: Pw
        } = ww;
        return this.parts.every(((ww, Uw) => ww === Pw[Uw]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ww = new Array(16);
        return this.parts.forEach(((Pw, Uw) => {
          const Fw = vU(Pw.toString());
          for (let Dw = 0; Dw < 4; Dw++) ww[Dw + 4 * Uw] = Fw[3 - Dw] || 0
        })), this.str = xU.et(ww, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const yU = function() {
      try {
        return BigInt, !0
      } catch (ww) {
        return !1
      }
    }();
    yU && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const RU = {},
      OU = yU ? function(ww) {
        return BigInt(ww)
      } : function(ww) {
        return ww instanceof CU ? ww : ("number" === typeof ww && (ww = ww.toString()), null != RU[ww] || (RU[ww] = CU.fromString(ww)), RU[ww])
      },
      cU = OU(0),
      TU = yU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU)
      } : function() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU).and(ww)
      },
      JU = yU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU)
      } : function() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU).or(ww)
      },
      VU = yU ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU)
      } : function() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU).xor(ww)
      },
      rU = yU ? function(ww, Pw) {
        return ww === Pw
      } : function(ww, Pw) {
        return null == ww || null == Pw ? ww == Pw : ww.equals(Pw)
      };
    var IU, XU, NU, bU, wF = {
      combine: function() {
        let ww = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Pw = 1; Pw < arguments.length; Pw++) ww = JU(ww, Pw < 0 || arguments.length <= Pw ? void 0 : arguments[Pw]);
        return ww
      },
      add: function(ww, Pw) {
        return Pw === cU ? ww : JU(ww, Pw)
      },
      remove: function(ww, Pw) {
        return Pw === cU ? ww : VU(ww, TU(ww, Pw))
      },
      filter: TU,
      invert: yU ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU).not()
      },
      has: function(ww, Pw) {
        return rU(TU(ww, Pw), Pw)
      },
      hasAny: function(ww, Pw) {
        return !rU(TU(ww, Pw), cU)
      },
      equals: rU,
      deserialize: OU,
      getFlag: yU ? function(ww) {
        return BigInt(1) << BigInt(ww)
      } : function(ww) {
        return CU.fromBit(ww)
      }
    };
    ! function(ww) {
      ww[ww.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ww[ww.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ww[ww.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ww[ww.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ww[ww.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ww[ww.RATELIMITED = 4002] = "RATELIMITED", ww[ww.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ww[ww.INVALID_VERSION = 4004] = "INVALID_VERSION", ww[ww.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(IU || (IU = {})),
    function(ww) {
      ww[ww.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ww[ww.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ww[ww.INVALID_GUILD = 4003] = "INVALID_GUILD", ww[ww.INVALID_EVENT = 4004] = "INVALID_EVENT", ww[ww.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ww[ww.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ww[ww.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ww[ww.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ww[ww.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ww[ww.INVALID_USER = 4010] = "INVALID_USER"
    }(XU || (XU = {})),
    function(ww) {
      ww.LANDSCAPE = "landscape", ww.PORTRAIT = "portrait"
    }(NU || (NU = {})),
    function(ww) {
      ww.MOBILE = "mobile", ww.DESKTOP = "desktop"
    }(bU || (bU = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: wF.getFlag(0),
      KICK_MEMBERS: wF.getFlag(1),
      BAN_MEMBERS: wF.getFlag(2),
      ADMINISTRATOR: wF.getFlag(3),
      MANAGE_CHANNELS: wF.getFlag(4),
      MANAGE_GUILD: wF.getFlag(5),
      ADD_REACTIONS: wF.getFlag(6),
      VIEW_AUDIT_LOG: wF.getFlag(7),
      PRIORITY_SPEAKER: wF.getFlag(8),
      STREAM: wF.getFlag(9),
      VIEW_CHANNEL: wF.getFlag(10),
      SEND_MESSAGES: wF.getFlag(11),
      SEND_TTS_MESSAGES: wF.getFlag(12),
      MANAGE_MESSAGES: wF.getFlag(13),
      EMBED_LINKS: wF.getFlag(14),
      ATTACH_FILES: wF.getFlag(15),
      READ_MESSAGE_HISTORY: wF.getFlag(16),
      MENTION_EVERYONE: wF.getFlag(17),
      USE_EXTERNAL_EMOJIS: wF.getFlag(18),
      VIEW_GUILD_INSIGHTS: wF.getFlag(19),
      CONNECT: wF.getFlag(20),
      SPEAK: wF.getFlag(21),
      MUTE_MEMBERS: wF.getFlag(22),
      DEAFEN_MEMBERS: wF.getFlag(23),
      MOVE_MEMBERS: wF.getFlag(24),
      USE_VAD: wF.getFlag(25),
      CHANGE_NICKNAME: wF.getFlag(26),
      MANAGE_NICKNAMES: wF.getFlag(27),
      MANAGE_ROLES: wF.getFlag(28),
      MANAGE_WEBHOOKS: wF.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: wF.getFlag(30),
      USE_APPLICATION_COMMANDS: wF.getFlag(31),
      REQUEST_TO_SPEAK: wF.getFlag(32),
      MANAGE_EVENTS: wF.getFlag(33),
      MANAGE_THREADS: wF.getFlag(34),
      CREATE_PUBLIC_THREADS: wF.getFlag(35),
      CREATE_PRIVATE_THREADS: wF.getFlag(36),
      USE_EXTERNAL_STICKERS: wF.getFlag(37),
      SEND_MESSAGES_IN_THREADS: wF.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: wF.getFlag(39),
      MODERATE_MEMBERS: wF.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: wF.getFlag(41),
      USE_SOUNDBOARD: wF.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: wF.getFlag(43),
      CREATE_EVENTS: wF.getFlag(44),
      USE_EXTERNAL_SOUNDS: wF.getFlag(45),
      SEND_VOICE_MESSAGES: wF.getFlag(46),
      SEND_POLLS: wF.getFlag(49),
      USE_EXTERNAL_APPS: wF.getFlag(50)
    });

    function PF(ww) {
      return mU((Pw => {
        var Uw;
        const [Fw] = null !== (Uw = Object.entries(ww).find((ww => {
          let [, Uw] = ww;
          return Uw === Pw
        }))) && void 0 !== Uw ? Uw : [];
        return null != Pw && void 0 === Fw ? ww.UNHANDLED : Pw
      }), IP().or(XP()))
    }

    function UF(ww) {
      const Pw = JP().transform((Pw => {
        const Uw = ww.safeParse(Pw);
        return Uw.success ? Uw.data : ww._def.defaultValue()
      }));
      return Pw.overlayType = ww, Pw
    }
    const FF = SU.object({
        image_url: SU.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      DF = SU.object({
        mediaUrl: SU.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      uF = SU.object({
        access_token: SU.union([SU.string(), SU.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      jF = SU.object({
        access_token: SU.string(),
        user: SU.object({
          username: SU.string(),
          discriminator: SU.string(),
          id: SU.string(),
          avatar: SU.union([SU.string(), SU.null()]).optional(),
          public_flags: SU.number(),
          global_name: SU.union([SU.string(), SU.null()]).optional()
        }),
        scopes: SU.array(UF(SU.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(SU.literal(-1)).default(-1))),
        expires: SU.string(),
        application: SU.object({
          description: SU.string(),
          icon: SU.union([SU.string(), SU.null()]).optional(),
          id: SU.string(),
          rpc_origins: SU.array(SU.string()).optional(),
          name: SU.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      pF = SU.object({
        participants: SU.array(SU.object({
          id: SU.string(),
          username: SU.string(),
          global_name: SU.union([SU.string(), SU.null()]).optional(),
          discriminator: SU.string(),
          avatar: SU.union([SU.string(), SU.null()]).optional(),
          flags: SU.number(),
          bot: SU.boolean(),
          avatar_decoration_data: SU.union([SU.object({
            asset: SU.union([SU.string(), SU.null()]).optional(),
            skuId: SU.string().optional(),
            expiresAt: SU.number().optional()
          }), SU.null()]).optional(),
          premium_type: SU.union([SU.number(), SU.null()]).optional(),
          nickname: SU.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      oF = SU.object({
        command: SU.string(),
        options: SU.array(SU.object({
          name: SU.string(),
          value: SU.string()
        })).optional(),
        content: SU.string().max(2e3).optional(),
        require_launch_channel: SU.boolean().optional(),
        preview_image: SU.object({
          height: SU.number(),
          url: SU.string(),
          width: SU.number()
        }).optional(),
        components: SU.array(SU.object({
          type: SU.literal(1),
          components: SU.array(SU.object({
            type: SU.literal(2),
            style: SU.number().gte(1).lte(5),
            label: SU.string().max(80).optional(),
            custom_id: SU.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: SU.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      LF = SU.object({
        success: SU.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      KF = SU.object({
        custom_id: SU.string().max(64).optional(),
        message: SU.string().max(1e3),
        link_id: SU.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      tF = SU.object({
        success: SU.boolean(),
        didCopyLink: SU.boolean(),
        didSendMessage: SU.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      eF = SU.object({
        relationships: SU.array(SU.object({
          type: SU.number(),
          user: SU.object({
            id: SU.string(),
            username: SU.string(),
            global_name: SU.union([SU.string(), SU.null()]).optional(),
            discriminator: SU.string(),
            avatar: SU.union([SU.string(), SU.null()]).optional(),
            flags: SU.number(),
            bot: SU.boolean(),
            avatar_decoration_data: SU.union([SU.object({
              asset: SU.union([SU.string(), SU.null()]).optional(),
              skuId: SU.string().optional(),
              expiresAt: SU.number().optional()
            }), SU.null()]).optional(),
            premium_type: SU.union([SU.number(), SU.null()]).optional()
          }),
          presence: SU.object({
            status: SU.string(),
            activity: SU.union([SU.object({
              session_id: SU.string().optional(),
              type: SU.number().optional(),
              name: SU.string(),
              url: SU.union([SU.string(), SU.null()]).optional(),
              application_id: SU.string().optional(),
              status_display_type: SU.number().optional(),
              state: SU.string().optional(),
              state_url: SU.string().optional(),
              details: SU.string().optional(),
              details_url: SU.string().optional(),
              emoji: SU.union([SU.object({
                name: SU.string(),
                id: SU.union([SU.string(), SU.null()]).optional(),
                animated: SU.union([SU.boolean(), SU.null()]).optional()
              }), SU.null()]).optional(),
              assets: SU.object({
                large_image: SU.string().optional(),
                large_text: SU.string().optional(),
                large_url: SU.string().optional(),
                small_image: SU.string().optional(),
                small_text: SU.string().optional(),
                small_url: SU.string().optional()
              }).optional(),
              timestamps: SU.object({
                start: SU.number().optional(),
                end: SU.number().optional()
              }).optional(),
              party: SU.object({
                id: SU.string().optional(),
                size: SU.array(SU.number()).min(2).max(2).optional(),
                privacy: SU.number().optional()
              }).optional(),
              secrets: SU.object({
                match: SU.string().optional(),
                join: SU.string().optional()
              }).optional(),
              sync_id: SU.string().optional(),
              created_at: SU.number().optional(),
              instance: SU.boolean().optional(),
              flags: SU.number().optional(),
              metadata: SU.object({}).optional(),
              platform: SU.string().optional(),
              supported_platforms: SU.array(SU.string()).optional(),
              buttons: SU.array(SU.string()).optional(),
              hangStatus: SU.string().optional()
            }), SU.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      QF = SU.object({
        user_id: SU.string(),
        content: SU.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      hF = SU.object({
        id: SU.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      EF = SU.union([SU.object({
        id: SU.string(),
        username: SU.string(),
        global_name: SU.union([SU.string(), SU.null()]).optional(),
        discriminator: SU.string(),
        avatar: SU.union([SU.string(), SU.null()]).optional(),
        flags: SU.number(),
        bot: SU.boolean(),
        avatar_decoration_data: SU.union([SU.object({
          asset: SU.union([SU.string(), SU.null()]).optional(),
          skuId: SU.string().optional(),
          expiresAt: SU.number().optional()
        }), SU.null()]).optional(),
        premium_type: SU.union([SU.number(), SU.null()]).optional()
      }), SU.null()]),
      ZF = SU.object({
        quest_id: SU.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      gF = SU.object({
        quest_id: SU.string(),
        is_enrolled: SU.boolean(),
        enrolled_at: SU.union([SU.string(), SU.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      WF = SU.object({
        quest_id: SU.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      nF = SU.object({
        success: SU.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      sF = SU.object({
        quest_id: SU.string(),
        enrolled_at: SU.union([SU.string(), SU.null()]).optional(),
        completed_at: SU.union([SU.string(), SU.null()]).optional(),
        external_cta_url: SU.string()
      }).describe('Response for "GET_QUEST" Command'),
      aF = SU.object({
        ticket: SU.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var AF;
    ! function(ww) {
      ww.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ww.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ww.AUTHENTICATE = "AUTHENTICATE", ww.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ww.SHARE_INTERACTION = "SHARE_INTERACTION", ww.SHARE_LINK = "SHARE_LINK", ww.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ww.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ww.GET_USER = "GET_USER", ww.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ww.QUEST_START_TIMER = "QUEST_START_TIMER", ww.GET_QUEST = "GET_QUEST", ww.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(AF || (AF = {}));
    const lF = SU.object({}).optional().nullable(),
      dF = SU.void(),
      HF = {
        [AF.INITIATE_IMAGE_UPLOAD]: {
          request: dF,
          response: FF
        },
        [AF.OPEN_SHARE_MOMENT_DIALOG]: {
          request: DF,
          response: lF
        },
        [AF.AUTHENTICATE]: {
          request: uF,
          response: jF
        },
        [AF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: dF,
          response: pF
        },
        [AF.SHARE_INTERACTION]: {
          request: oF,
          response: LF
        },
        [AF.SHARE_LINK]: {
          request: KF,
          response: tF
        },
        [AF.GET_RELATIONSHIPS]: {
          request: dF,
          response: eF
        },
        [AF.INVITE_USER_EMBEDDED]: {
          request: QF,
          response: lF
        },
        [AF.GET_USER]: {
          request: hF,
          response: EF
        },
        [AF.GET_QUEST_ENROLLMENT_STATUS]: {
          request: ZF,
          response: gF
        },
        [AF.QUEST_START_TIMER]: {
          request: WF,
          response: nF
        },
        [AF.GET_QUEST]: {
          request: dF,
          response: sF
        },
        [AF.REQUEST_PROXY_TICKET_REFRESH]: {
          request: dF,
          response: aF
        }
      },
      qF = "DISPATCH";
    var MF;
    ! function(ww) {
      ww.AUTHORIZE = "AUTHORIZE", ww.GET_GUILDS = "GET_GUILDS", ww.GET_GUILD = "GET_GUILD", ww.GET_CHANNEL = "GET_CHANNEL", ww.GET_CHANNELS = "GET_CHANNELS", ww.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ww.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ww.SUBSCRIBE = "SUBSCRIBE", ww.UNSUBSCRIBE = "UNSUBSCRIBE", ww.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ww.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ww.SET_ACTIVITY = "SET_ACTIVITY", ww.GET_SKUS = "GET_SKUS", ww.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ww.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ww.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ww.START_PURCHASE = "START_PURCHASE", ww.SET_CONFIG = "SET_CONFIG", ww.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ww.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ww.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ww.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ww.CAPTURE_LOG = "CAPTURE_LOG", ww.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ww.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ww.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ww.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ww.AUTHENTICATE = "AUTHENTICATE", ww.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ww.GET_QUEST = "GET_QUEST", ww.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ww.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ww.GET_USER = "GET_USER", ww.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ww.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ww.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ww.QUEST_START_TIMER = "QUEST_START_TIMER", ww.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ww.SHARE_INTERACTION = "SHARE_INTERACTION", ww.SHARE_LINK = "SHARE_LINK"
    }(MF || (MF = {}));
    const mF = KU({
        cmd: IP(),
        data: jU(),
        evt: DU(),
        nonce: IP()
      }).passthrough(),
      fF = (PF(Object.assign(Object.assign({}, jF.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), eF.shape.relationships.element),
      BF = KU({
        id: IP(),
        username: IP(),
        discriminator: IP(),
        global_name: IP().optional().nullable(),
        avatar: IP().optional().nullable(),
        avatar_decoration_data: KU({
          asset: IP(),
          sku_id: IP().optional()
        }).nullable(),
        bot: wU(),
        flags: XP().optional().nullable(),
        premium_type: XP().optional().nullable()
      }),
      zF = KU({
        user: BF,
        nick: IP().optional().nullable(),
        roles: LU(IP()),
        joined_at: IP(),
        deaf: wU(),
        mute: wU()
      }),
      YF = KU({
        user_id: IP(),
        nick: IP().optional().nullable(),
        guild_id: IP(),
        avatar: IP().optional().nullable(),
        avatar_decoration_data: KU({
          asset: IP(),
          sku_id: IP().optional().nullable()
        }).optional().nullable(),
        color_string: IP().optional().nullable()
      }),
      SF = KU({
        id: IP(),
        name: IP().optional().nullable(),
        roles: LU(IP()).optional().nullable(),
        user: BF.optional().nullable(),
        require_colons: wU().optional().nullable(),
        managed: wU().optional().nullable(),
        animated: wU().optional().nullable(),
        available: wU().optional().nullable()
      }),
      iF = KU({
        mute: wU(),
        deaf: wU(),
        self_mute: wU(),
        self_deaf: wU(),
        suppress: wU()
      }),
      kF = KU({
        mute: wU(),
        nick: IP(),
        user: BF,
        voice_state: iF,
        volume: XP()
      }),
      xF = PF({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      GF = KU({
        name: IP(),
        type: XP(),
        url: IP().optional().nullable(),
        created_at: XP().optional().nullable(),
        timestamps: KU({
          start: XP(),
          end: XP()
        }).partial().optional().nullable(),
        application_id: IP().optional().nullable(),
        details: IP().optional().nullable(),
        details_url: IP().url().optional().nullable(),
        state: IP().optional().nullable(),
        state_url: IP().url().optional().nullable(),
        emoji: SF.optional().nullable(),
        party: KU({
          id: IP().optional().nullable(),
          size: LU(XP()).optional().nullable()
        }).optional().nullable(),
        assets: KU({
          large_image: IP().nullable(),
          large_text: IP().nullable(),
          large_url: IP().url().optional().nullable(),
          small_image: IP().nullable(),
          small_text: IP().nullable(),
          small_url: IP().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: KU({
          join: IP(),
          match: IP()
        }).partial().optional().nullable(),
        instance: wU().optional().nullable(),
        flags: XP().optional().nullable()
      }),
      vF = KU({
        id: IP(),
        type: PF({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: IP(),
        deny: IP()
      }),
      CF = {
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
      yF = KU({
        id: IP(),
        type: PF(CF),
        guild_id: IP().optional().nullable(),
        position: XP().optional().nullable(),
        permission_overwrites: LU(vF).optional().nullable(),
        name: IP().optional().nullable(),
        topic: IP().optional().nullable(),
        nsfw: wU().optional().nullable(),
        last_message_id: IP().optional().nullable(),
        bitrate: XP().optional().nullable(),
        user_limit: XP().optional().nullable(),
        rate_limit_per_user: XP().optional().nullable(),
        recipients: LU(BF).optional().nullable(),
        icon: IP().optional().nullable(),
        owner_id: IP().optional().nullable(),
        application_id: IP().optional().nullable(),
        parent_id: IP().optional().nullable(),
        last_pin_timestamp: IP().optional().nullable()
      }),
      RF = KU({
        user: BF,
        guild_id: IP(),
        status: xF,
        activities: LU(GF),
        client_status: KU({
          desktop: xF,
          mobile: xF,
          web: xF
        }).partial()
      }),
      OF = KU({
        id: IP(),
        name: IP(),
        color: XP(),
        hoist: wU(),
        position: XP(),
        permissions: IP(),
        managed: wU(),
        mentionable: wU()
      }),
      cF = (KU({
        id: IP(),
        name: IP(),
        owner_id: IP(),
        icon: IP().nullable(),
        icon_hash: IP().optional().nullable(),
        splash: IP().nullable(),
        discovery_splash: IP().nullable(),
        owner: wU().optional().nullable(),
        permissions: IP().optional().nullable(),
        region: IP(),
        afk_channel_id: IP().nullable(),
        afk_timeout: XP(),
        widget_enabled: wU().optional().nullable(),
        widget_channel_id: IP().optional().nullable(),
        verification_level: XP(),
        default_message_notifications: XP(),
        explicit_content_filter: XP(),
        roles: LU(OF),
        emojis: LU(SF),
        features: LU(IP()),
        mfa_level: XP(),
        application_id: IP().nullable(),
        system_channel_id: IP().nullable(),
        system_channel_flags: XP(),
        rules_channel_id: IP().nullable(),
        joined_at: IP().optional().nullable(),
        large: wU().optional().nullable(),
        unavailable: wU().optional().nullable(),
        member_count: XP().optional().nullable(),
        voice_states: LU(iF).optional().nullable(),
        members: LU(zF).optional().nullable(),
        channels: LU(yF).optional().nullable(),
        presences: LU(RF).optional().nullable(),
        max_presences: XP().optional().nullable(),
        max_members: XP().optional().nullable(),
        vanity_url_code: IP().nullable(),
        description: IP().nullable(),
        banner: IP().nullable(),
        premium_tier: XP(),
        premium_subscription_count: XP().optional().nullable(),
        preferred_locale: IP(),
        public_updates_channel_id: IP().nullable(),
        max_video_channel_users: XP().optional().nullable(),
        approximate_member_count: XP().optional().nullable(),
        approximate_presence_count: XP().optional().nullable()
      }), KU({
        id: IP(),
        guild_id: IP(),
        type: XP(),
        name: IP()
      })),
      TF = KU({
        id: IP(),
        filename: IP(),
        size: XP(),
        url: IP(),
        proxy_url: IP(),
        height: XP().optional().nullable(),
        width: XP().optional().nullable()
      }),
      JF = KU({
        text: IP(),
        icon_url: IP().optional().nullable(),
        proxy_icon_url: IP().optional().nullable()
      }),
      VF = KU({
        url: IP().optional().nullable(),
        proxy_url: IP().optional().nullable(),
        height: XP().optional().nullable(),
        width: XP().optional().nullable()
      }),
      rF = VF.omit({
        proxy_url: !0
      }),
      IF = KU({
        name: IP().optional().nullable(),
        url: IP().optional().nullable()
      }),
      XF = KU({
        name: IP().optional().nullable(),
        url: IP().optional().nullable(),
        icon_url: IP().optional().nullable(),
        proxy_icon_url: IP().optional().nullable()
      }),
      NF = KU({
        name: IP(),
        value: IP(),
        inline: wU()
      }),
      bF = KU({
        title: IP().optional().nullable(),
        type: IP().optional().nullable(),
        description: IP().optional().nullable(),
        url: IP().optional().nullable(),
        timestamp: IP().optional().nullable(),
        color: XP().optional().nullable(),
        footer: JF.optional().nullable(),
        image: VF.optional().nullable(),
        thumbnail: VF.optional().nullable(),
        video: rF.optional().nullable(),
        provider: IF.optional().nullable(),
        author: XF.optional().nullable(),
        fields: LU(NF).optional().nullable()
      }),
      wD = KU({
        count: XP(),
        me: wU(),
        emoji: SF
      }),
      PD = KU({
        type: XP(),
        party_id: IP().optional().nullable()
      }),
      UD = KU({
        id: IP(),
        cover_image: IP().optional().nullable(),
        description: IP(),
        icon: IP().optional().nullable(),
        name: IP()
      }),
      FD = KU({
        message_id: IP().optional().nullable(),
        channel_id: IP().optional().nullable(),
        guild_id: IP().optional().nullable()
      }),
      DD = KU({
        id: IP(),
        channel_id: IP(),
        guild_id: IP().optional().nullable(),
        author: BF.optional().nullable(),
        member: zF.optional().nullable(),
        content: IP(),
        timestamp: IP(),
        edited_timestamp: IP().optional().nullable(),
        tts: wU(),
        mention_everyone: wU(),
        mentions: LU(BF),
        mention_roles: LU(IP()),
        mention_channels: LU(cF),
        attachments: LU(TF),
        embeds: LU(bF),
        reactions: LU(wD).optional().nullable(),
        nonce: eU([IP(), XP()]).optional().nullable(),
        pinned: wU(),
        webhook_id: IP().optional().nullable(),
        type: XP(),
        activity: PD.optional().nullable(),
        application: UD.optional().nullable(),
        message_reference: FD.optional().nullable(),
        flags: XP().optional().nullable(),
        stickers: LU(jU()).optional().nullable(),
        referenced_message: jU().optional().nullable()
      }),
      uD = KU({
        id: IP(),
        name: IP()
      }),
      jD = KU({
        type: PF({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: XP(),
        name: IP()
      }),
      pD = KU({
        type: PF({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: wU(),
        threshold: XP(),
        shortcut: LU(jD),
        delay: XP()
      }),
      oD = KU({
        device_id: IP(),
        volume: XP(),
        available_devices: LU(uD)
      }),
      LD = (KU({
        type: PF({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: IP(),
        vendor: KU({
          name: IP(),
          url: IP()
        }),
        model: KU({
          name: IP(),
          url: IP()
        }),
        related: LU(IP()),
        echo_cancellation: wU().optional().nullable(),
        noise_suppression: wU().optional().nullable(),
        automatic_gain_control: wU().optional().nullable(),
        hardware_mute: wU().optional().nullable()
      }), KU({
        id: IP(),
        name: IP(),
        type: PF({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: KU({
          amount: XP(),
          currency: IP()
        }),
        application_id: IP(),
        flags: XP(),
        release_date: IP().nullable()
      })),
      KD = KU({
        id: IP(),
        sku_id: IP(),
        application_id: IP(),
        user_id: IP(),
        gift_code_flags: XP(),
        type: PF({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: IP().optional().nullable(),
        branches: LU(IP()).optional().nullable(),
        starts_at: IP().optional().nullable(),
        ends_at: IP().optional().nullable(),
        parent_id: IP().optional().nullable(),
        consumed: wU().optional().nullable(),
        deleted: wU().optional().nullable(),
        gift_code_batch_id: IP().optional().nullable()
      }),
      tD = (PF({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), PF({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      eD = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      QD = (PF(eD), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      hD = (PF(QD), "ERROR");
    var ED;
    ! function(ww) {
      ww.READY = "READY", ww.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ww.SPEAKING_START = "SPEAKING_START", ww.SPEAKING_STOP = "SPEAKING_STOP", ww.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ww.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ww.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ww.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ww.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ww.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ww.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ww.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ww.ACTIVITY_JOIN = "ACTIVITY_JOIN", ww.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(ED || (ED = {}));
    const ZD = mF.extend({
        evt: lU(ED),
        nonce: IP().nullable(),
        cmd: aU(qF),
        data: KU({}).passthrough()
      }),
      gD = mF.extend({
        evt: aU(hD),
        data: KU({
          code: XP(),
          message: IP().optional()
        }).passthrough(),
        cmd: lU(MF),
        nonce: IP().nullable()
      }),
      WD = ZD.extend({
        evt: IP()
      }),
      nD = eU([ZD, WD, gD]);
    const sD = {
      [ED.READY]: {
        payload: ZD.extend({
          evt: aU(ED.READY),
          data: KU({
            v: XP(),
            config: KU({
              cdn_host: IP().optional(),
              api_endpoint: IP(),
              environment: IP()
            }),
            user: KU({
              id: IP(),
              username: IP(),
              discriminator: IP(),
              avatar: IP().optional()
            }).optional()
          })
        })
      },
      [ED.VOICE_STATE_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.VOICE_STATE_UPDATE),
          data: kF
        }),
        subscribeArgs: KU({
          channel_id: IP()
        })
      },
      [ED.SPEAKING_START]: {
        payload: ZD.extend({
          evt: aU(ED.SPEAKING_START),
          data: KU({
            lobby_id: IP().optional(),
            channel_id: IP().optional(),
            user_id: IP()
          })
        }),
        subscribeArgs: KU({
          lobby_id: IP().nullable().optional(),
          channel_id: IP().nullable().optional()
        })
      },
      [ED.SPEAKING_STOP]: {
        payload: ZD.extend({
          evt: aU(ED.SPEAKING_STOP),
          data: KU({
            lobby_id: IP().optional(),
            channel_id: IP().optional(),
            user_id: IP()
          })
        }),
        subscribeArgs: KU({
          lobby_id: IP().nullable().optional(),
          channel_id: IP().nullable().optional()
        })
      },
      [ED.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: KU({
            layout_mode: PF(QD)
          })
        })
      },
      [ED.ORIENTATION_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.ORIENTATION_UPDATE),
          data: KU({
            screen_orientation: PF(eD),
            orientation: lU(NU)
          })
        })
      },
      [ED.CURRENT_USER_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.CURRENT_USER_UPDATE),
          data: BF
        })
      },
      [ED.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.CURRENT_GUILD_MEMBER_UPDATE),
          data: YF
        }),
        subscribeArgs: KU({
          guild_id: IP()
        })
      },
      [ED.ENTITLEMENT_CREATE]: {
        payload: ZD.extend({
          evt: aU(ED.ENTITLEMENT_CREATE),
          data: KU({
            entitlement: KD
          })
        })
      },
      [ED.THERMAL_STATE_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.THERMAL_STATE_UPDATE),
          data: KU({
            thermal_state: tD
          })
        })
      },
      [ED.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: KU({
            participants: pF.shape.participants
          })
        })
      },
      [ED.RELATIONSHIP_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.RELATIONSHIP_UPDATE),
          data: fF
        })
      },
      [ED.ACTIVITY_JOIN]: {
        payload: ZD.extend({
          evt: aU(ED.ACTIVITY_JOIN),
          data: KU({
            applicationId: IP(),
            secret: IP()
          })
        })
      },
      [ED.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: ZD.extend({
          evt: aU(ED.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: KU({
            quest_id: IP(),
            is_enrolled: wU(),
            enrolled_at: IP().date()
          })
        })
      }
    };
    const aD = KU({}).nullable(),
      AD = KU({
        code: IP()
      }),
      lD = KU({
        guilds: LU(KU({
          id: IP(),
          name: IP()
        }))
      }),
      dD = KU({
        id: IP(),
        name: IP(),
        icon_url: IP().optional(),
        members: LU(zF)
      }),
      HD = KU({
        id: IP(),
        type: PF(CF),
        guild_id: IP().optional().nullable(),
        name: IP().optional().nullable(),
        topic: IP().optional().nullable(),
        bitrate: XP().optional().nullable(),
        user_limit: XP().optional().nullable(),
        position: XP().optional().nullable(),
        voice_states: LU(kF),
        messages: LU(DD)
      }),
      qD = KU({
        channels: LU(yF)
      }),
      MD = (HD.nullable(), HD.nullable()),
      mD = HD.nullable(),
      fD = (KU({
        input: oD,
        output: oD,
        mode: pD,
        automatic_gain_control: wU(),
        echo_cancellation: wU(),
        noise_suppression: wU(),
        qos: wU(),
        silence_warning: wU(),
        deaf: wU(),
        mute: wU()
      }), KU({
        evt: IP()
      })),
      BD = KU({
        shortcut: jD
      }),
      zD = GF,
      YD = KU({
        skus: LU(LD)
      }),
      SD = KU({
        entitlements: LU(KD)
      }),
      iD = LU(KD).nullable(),
      kD = KU({
        use_interactive_pip: wU()
      }),
      xD = KU({
        locale: IP()
      }),
      GD = KU({
        enabled: wU()
      }),
      vD = KU({
        permissions: bP().or(IP())
      }),
      CD = UF(KU({
        opened: wU().or(DU())
      }).default({
        opened: null
      })),
      yD = KU({
        iosKeyboardResizesView: qU(wU())
      }),
      RD = mF.extend({
        cmd: lU(MF),
        evt: DU()
      });

    function OD(ww) {
      let {
        cmd: Pw,
        data: Uw
      } = ww;
      switch (Pw) {
        case MF.AUTHORIZE:
          return AD.parse(Uw);
        case MF.CAPTURE_SHORTCUT:
          return BD.parse(Uw);
        case MF.ENCOURAGE_HW_ACCELERATION:
          return GD.parse(Uw);
        case MF.GET_CHANNEL:
          return HD.parse(Uw);
        case MF.GET_CHANNELS:
          return qD.parse(Uw);
        case MF.GET_CHANNEL_PERMISSIONS:
          return vD.parse(Uw);
        case MF.GET_GUILD:
          return dD.parse(Uw);
        case MF.GET_GUILDS:
          return lD.parse(Uw);
        case MF.GET_PLATFORM_BEHAVIORS:
          return yD.parse(Uw);
        case MF.GET_CHANNEL:
          return HD.parse(Uw);
        case MF.SELECT_TEXT_CHANNEL:
          return mD.parse(Uw);
        case MF.SELECT_VOICE_CHANNEL:
          return MD.parse(Uw);
        case MF.SET_ACTIVITY:
          return zD.parse(Uw);
        case MF.GET_SKUS_EMBEDDED:
          return YD.parse(Uw);
        case MF.GET_ENTITLEMENTS_EMBEDDED:
          return SD.parse(Uw);
        case MF.SET_CONFIG:
          return kD.parse(Uw);
        case MF.START_PURCHASE:
          return iD.parse(Uw);
        case MF.SUBSCRIBE:
        case MF.UNSUBSCRIBE:
          return fD.parse(Uw);
        case MF.USER_SETTINGS_GET_LOCALE:
          return xD.parse(Uw);
        case MF.OPEN_EXTERNAL_LINK:
          return CD.parse(Uw);
        case MF.SET_ORIENTATION_LOCK_STATE:
        case MF.SET_CERTIFIED_DEVICES:
        case MF.SEND_ANALYTICS_EVENT:
        case MF.OPEN_INVITE_DIALOG:
        case MF.CAPTURE_LOG:
        case MF.GET_SKUS:
        case MF.GET_ENTITLEMENTS:
          return aD.parse(Uw);
        case MF.AUTHENTICATE:
        case MF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case MF.GET_QUEST:
        case MF.GET_QUEST_ENROLLMENT_STATUS:
        case MF.GET_RELATIONSHIPS:
        case MF.GET_USER:
        case MF.INITIATE_IMAGE_UPLOAD:
        case MF.INVITE_USER_EMBEDDED:
        case MF.OPEN_SHARE_MOMENT_DIALOG:
        case MF.QUEST_START_TIMER:
        case MF.REQUEST_PROXY_TICKET_REFRESH:
        case MF.SHARE_INTERACTION:
        case MF.SHARE_LINK:
          const {
            response: ww
          } = HF[Pw];
          return ww.parse(Uw);
        default:
          ! function(ww, Pw) {
            throw Pw
          }(0, new Error(`Unrecognized command ${Pw}`))
      }
    }
    KU({
      frame_id: IP(),
      platform: lU(bU).optional().nullable()
    }), KU({
      v: aU(1),
      encoding: aU("json").optional(),
      client_id: IP(),
      frame_id: IP()
    });
    const cD = KU({
        code: XP(),
        message: IP().optional()
      }),
      TD = KU({
        evt: IP().nullable(),
        nonce: IP().nullable(),
        data: jU().nullable(),
        cmd: IP()
      }).passthrough();

    function JD(ww) {
      const Pw = TD.parse(ww);
      return null != Pw.evt ? Pw.evt === hD ? gD.parse(Pw) : function(ww) {
        const Pw = ww.evt;
        if (!(Pw in ED)) throw new Error(`Unrecognized event type ${ww.evt}`);
        return sD[Pw].payload.parse(ww)
      }(nD.parse(Pw)) : function(ww) {
        return Object.assign(Object.assign({}, ww), {
          data: OD(ww)
        })
      }(RD.passthrough().parse(Pw))
    }

    function VD(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Dw = mF.extend({
        cmd: aU(Pw),
        data: Uw
      });
      return async Uw => {
        const uw = await ww({
          cmd: Pw,
          args: Uw,
          transfer: Fw(Uw)
        });
        return Dw.parse(uw).data
      }
    }

    function rD(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Uw = HF[ww].response,
        Fw = mF.extend({
          cmd: aU(ww),
          data: Uw
        });
      return Uw => async Dw => {
        const uw = await Uw({
          cmd: ww,
          args: Dw,
          transfer: Pw(Dw)
        });
        return Fw.parse(uw).data
      }
    }
    const ID = ww => VD(ww, MF.AUTHORIZE, AD),
      XD = ww => VD(ww, MF.CAPTURE_LOG, aD),
      ND = ww => VD(ww, MF.ENCOURAGE_HW_ACCELERATION, GD),
      bD = ww => VD(ww, MF.GET_CHANNEL, HD),
      wu = ww => VD(ww, MF.GET_ENTITLEMENTS_EMBEDDED, SD),
      Pu = ww => VD(ww, MF.GET_SKUS_EMBEDDED, YD),
      Uu = ww => VD(ww, MF.GET_CHANNEL_PERMISSIONS, vD),
      Fu = ww => VD(ww, MF.GET_PLATFORM_BEHAVIORS, yD),
      Du = ww => VD(ww, MF.OPEN_EXTERNAL_LINK, CD),
      uu = ww => VD(ww, MF.OPEN_INVITE_DIALOG, aD);
    GF.LQ({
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
      type: GF.shape.type.optional(),
      instance: GF.shape.instance.optional()
    }).nullable();
    const ju = ww => VD(ww, MF.SET_ACTIVITY, zD),
      pu = ww => VD(ww, MF.SET_CONFIG, kD);
    const ou = ww => ({
        lock_state: ww.lock_state,
        picture_in_picture_lock_state: ww.picture_in_picture_lock_state
      }),
      Lu = ww => function(ww) {
        let {
          sendCommand: Pw,
          cmd: Uw,
          response: Fw,
          fallbackTransform: Dw,
          transferTransform: uw = () => {}
        } = ww;
        const jw = mF.extend({
          cmd: aU(Uw),
          data: Fw
        });
        return async ww => {
          try {
            const Fw = await Pw({
              cmd: Uw,
              args: ww,
              transfer: uw(ww)
            });
            return jw.parse(Fw).data
          } catch (Fw) {
            if (Fw.code === XU.INVALID_PAYLOAD) {
              const Fw = Dw(ww),
                pw = await Pw({
                  cmd: Uw,
                  args: Fw,
                  transfer: uw(Fw)
                });
              return jw.parse(pw).data
            }
            throw Fw
          }
        }
      }({
        sendCommand: ww,
        cmd: MF.SET_ORIENTATION_LOCK_STATE,
        response: aD,
        fallbackTransform: ou
      }),
      Ku = ww => VD(ww, MF.START_PURCHASE, iD),
      tu = ww => VD(ww, MF.USER_SETTINGS_GET_LOCALE, xD),
      eu = rD(AF.AUTHENTICATE),
      Qu = rD(AF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      hu = rD(AF.GET_QUEST),
      Eu = rD(AF.GET_QUEST_ENROLLMENT_STATUS),
      Zu = rD(AF.GET_RELATIONSHIPS),
      gu = rD(AF.GET_USER),
      Wu = rD(AF.INITIATE_IMAGE_UPLOAD),
      nu = rD(AF.INVITE_USER_EMBEDDED),
      su = rD(AF.OPEN_SHARE_MOMENT_DIALOG),
      au = rD(AF.QUEST_START_TIMER),
      Au = rD(AF.REQUEST_PROXY_TICKET_REFRESH),
      lu = rD(AF.SHARE_INTERACTION),
      du = rD(AF.SHARE_LINK);
    class Hu extends Error {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Pw), this.code = ww, this.message = Pw, this.name = "Discord SDK Error"
      }
    }
    const qu = ["log", "warn", "debug", "info", "error"];
    var Mu = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let mu;
    const fu = new Uint8Array(16);
    const Bu = [];
    for (let nj = 0; nj < 256; ++nj) Bu.push((nj + 256).toString(16).slice(1));

    function zu(ww, Pw, Uw) {
      if (Mu.randomUUID && !Pw && !ww) return Mu.randomUUID();
      const Fw = (ww = ww || {}).random ?? ww.rng?.() ?? function() {
        if (!mu) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          mu = crypto.getRandomValues.bind(crypto)
        }
        return mu(fu)
      }();
      if (Fw.length < 16) throw new Error("Random bytes length must be >= 16");
      return Fw[6] = 15 & Fw[6] | 64, Fw[8] = 63 & Fw[8] | 128,
        function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (Bu[ww[Pw + 0]] + Bu[ww[Pw + 1]] + Bu[ww[Pw + 2]] + Bu[ww[Pw + 3]] + "-" + Bu[ww[Pw + 4]] + Bu[ww[Pw + 5]] + "-" + Bu[ww[Pw + 6]] + Bu[ww[Pw + 7]] + "-" + Bu[ww[Pw + 8]] + Bu[ww[Pw + 9]] + "-" + Bu[ww[Pw + 10]] + Bu[ww[Pw + 11]] + Bu[ww[Pw + 12]] + Bu[ww[Pw + 13]] + Bu[ww[Pw + 14]] + Bu[ww[Pw + 15]]).toLowerCase()
        }(Fw)
    }
    var Yu;
    ! function(ww) {
      ww[ww.HANDSHAKE = 0] = "HANDSHAKE", ww[ww.FRAME = 1] = "FRAME", ww[ww.CLOSE = 2] = "CLOSE", ww[ww.HELLO = 3] = "HELLO"
    }(Yu || (Yu = {}));
    const Su = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class iu {
      getTransfer(ww) {
        var Pw;
        switch (ww.cmd) {
          case MF.SUBSCRIBE:
          case MF.UNSUBSCRIBE:
            return;
          default:
            return null !== (Pw = ww.transfer) && void 0 !== Pw ? Pw : void 0
        }
      }
      constructor(ww, Pw) {
        var Uw;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new tw, this.pendingCommands = new Map, this.sendCommand = ww => {
            var Pw;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Uw = zu();
            null === (Pw = this.source) || void 0 === Pw || Pw.postMessage([Yu.FRAME, Object.assign(Object.assign({}, ww), {
              nonce: Uw
            })], this.sourceOrigin, this.getTransfer(ww));
            return new Promise(((ww, Pw) => {
              this.pendingCommands.set(Uw, {
                resolve: ww,
                reject: Pw
              })
            }))
          }, this.commands = (Uw = this.sendCommand, {
            authorize: ID(Uw),
            captureLog: XD(Uw),
            encourageHardwareAcceleration: ND(Uw),
            getChannel: bD(Uw),
            getChannelPermissions: Uu(Uw),
            getEntitlements: wu(Uw),
            getPlatformBehaviors: Fu(Uw),
            getSkus: Pu(Uw),
            openExternalLink: Du(Uw),
            openInviteDialog: uu(Uw),
            setActivity: ju(Uw),
            setConfig: pu(Uw),
            setOrientationLockState: Lu(Uw),
            startPurchase: Ku(Uw),
            userSettingsGetLocale: tu(Uw),
            getInstanceConnectedParticipants: Qu(Uw),
            authenticate: eu(Uw),
            getActivityInstanceConnectedParticipants: Qu(Uw),
            getQuest: hu(Uw),
            getQuestEnrollmentStatus: Eu(Uw),
            getRelationships: Zu(Uw),
            getUser: gu(Uw),
            initiateImageUpload: Wu(Uw),
            inviteUserEmbedded: nu(Uw),
            openShareMomentDialog: su(Uw),
            questStartTimer: au(Uw),
            requestProxyTicketRefresh: Au(Uw),
            shareInteraction: lu(Uw),
            shareLink: du(Uw)
          }), this.handleMessage = ww => {
            if (!Su.has(ww.origin)) return;
            const Pw = ww.data;
            if (!Array.isArray(Pw)) return;
            const [Uw, Fw] = Pw;
            switch (Uw) {
              case Yu.HELLO:
                return;
              case Yu.CLOSE:
                return this.handleClose(Fw);
              case Yu.HANDSHAKE:
                return this.handleHandshake();
              case Yu.FRAME:
                return this.handleFrame(Fw);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ww, this.configuration = null !== Pw && void 0 !== Pw ? Pw : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = bU.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Fw = new URLSearchParams(this._getSearch()),
          Dw = Fw.get("frame_id");
        if (!Dw) throw new Error("frame_id query param is not defined");
        this.frameId = Dw;
        const uw = Fw.get("instance_id");
        if (!uw) throw new Error("instance_id query param is not defined");
        this.instanceId = uw;
        const jw = Fw.get("platform");
        if (!jw) throw new Error("platform query param is not defined");
        if (jw !== bU.DESKTOP && jw !== bU.MOBILE) throw new Error(`Invalid query param "platform" of "${jw}". Valid values are "${bU.DESKTOP}" or "${bU.MOBILE}"`);
        this.platform = jw, this.customId = Fw.get("custom_id"), this.referrerId = Fw.get("referrer_id"), this.guildId = Fw.get("guild_id"), this.channelId = Fw.get("channel_id"), this.locationId = Fw.get("location_id"), this.mobileAppVersion = Fw.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ww;
          return [null !== (ww = window.parent.opener) && void 0 !== ww ? ww : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ww, Pw) {
        var Uw;
        window.removeEventListener("message", this.handleMessage);
        const Fw = zu();
        null === (Uw = this.source) || void 0 === Uw || Uw.postMessage([Yu.CLOSE, {
          code: ww,
          message: Pw,
          nonce: Fw
        }], this.sourceOrigin)
      }
      async subscribe(ww, Pw) {
        for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw];
        const [uw] = Fw, jw = this.eventBus.listenerCount(ww), pw = this.eventBus.on(ww, Pw);
        return Object.values(ED).includes(ww) && ww !== ED.READY && 0 === jw && await this.sendCommand({
          cmd: MF.SUBSCRIBE,
          args: uw,
          evt: ww
        }), pw
      }
      async unsubscribe(ww, Pw) {
        for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw];
        const [uw] = Fw;
        return ww !== ED.READY && 1 === this.eventBus.listenerCount(ww) && await this.sendCommand({
          cmd: MF.UNSUBSCRIBE,
          evt: ww,
          args: uw
        }), this.eventBus.off(ww, Pw)
      }
      async ready() {
        this.isReady || await new Promise((ww => {
          this.eventBus.once(ED.READY, ww)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ww) {
          return -1
        }
        return -1
      }
      handshake() {
        var ww;
        const Pw = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Uw = this.parseMajorMobileVersion();
        (this.platform === bU.DESKTOP || Uw >= 250) && (Pw.sdk_version = this.sdkVersion), null === (ww = this.source) || void 0 === ww || ww.postMessage([Yu.HANDSHAKE, Pw], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(ED.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ww = (ww, Pw) => {
          this.commands.captureLog({
            level: ww,
            message: Pw
          })
        };
        qu.forEach((Pw => {
          ! function(ww, Pw, Uw) {
            const Fw = ww[Pw],
              Dw = ww;
            Fw && (ww[Pw] = function() {
              const ww = [].slice.call(arguments),
                uw = "" + ww.join(" ");
              Uw(Pw, uw), Fw.apply(Dw, ww)
            })
          }(console, Pw, ww)
        }))
      }
      handleClose(ww) {
        cD.parse(ww)
      }
      handleHandshake() {}
      handleFrame(ww) {
        var Pw, Uw;
        let Fw;
        try {
          Fw = JD(ww)
        } catch (Dw) {
          return console.error("Failed to parse", ww), void console.error(Dw)
        }
        if ("DISPATCH" === Fw.cmd) this.eventBus.emit(Fw.evt, Fw.data);
        else {
          if (Fw.evt === hD) {
            if (null != Fw.nonce) return null === (Pw = this.pendingCommands.get(Fw.nonce)) || void 0 === Pw || Pw.reject(Fw.data), void this.pendingCommands.delete(Fw.nonce);
            this.eventBus.emit("error", new Hu(Fw.data.code, Fw.data.message))
          }
          if (null == Fw.nonce) return void console.error("Missing nonce", ww);
          null === (Uw = this.pendingCommands.get(Fw.nonce)) || void 0 === Uw || Uw.resolve(Fw), this.pendingCommands.delete(Fw.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var ku, xu = 1e9,
      Gu = !0,
      vu = "[DecimalError] ",
      Cu = vu + "Invalid argument: ",
      yu = vu + "Exponent out of range: ",
      Ru = Math.floor,
      Ou = Math.pow,
      cu = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Tu = 1e7,
      Ju = 9007199254740991,
      Vu = Ru(1286742750677284.5),
      ru = {};

    function Iu(ww, Pw) {
      var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw = ww.constructor,
        tw = Kw.precision;
      if (!ww.s || !Pw.s) return Pw.s || (Pw = new Kw(ww)), Gu ? jj(Pw, tw) : Pw;
      if (ow = ww.d, Lw = Pw.d, jw = ww.e, Dw = Pw.e, ow = ow.slice(), uw = jw - Dw) {
        for (uw < 0 ? (Fw = ow, uw = -uw, pw = Lw.length) : (Fw = Lw, Dw = jw, pw = ow.length), uw > (pw = (jw = Math.ceil(tw / 7)) > pw ? jw + 1 : pw + 1) && (uw = pw, Fw.length = 1), Fw.reverse(); uw--;) Fw.push(0);
        Fw.reverse()
      }
      for ((pw = ow.length) - (uw = Lw.length) < 0 && (uw = pw, Fw = Lw, Lw = ow, ow = Fw), Uw = 0; uw;) Uw = (ow[--uw] = ow[uw] + Lw[uw] + Uw) / Tu | 0, ow[uw] %= Tu;
      for (Uw && (ow.unshift(Uw), ++Dw), pw = ow.length; 0 == ow[--pw];) ow.pop();
      return Pw.d = ow, Pw.e = Dw, Gu ? jj(Pw, tw) : Pw
    }

    function Xu(ww, Pw, Uw) {
      if (ww !== ~~ww || ww < Pw || ww > Uw) throw Error(Cu + ww)
    }

    function Nu(ww) {
      var Pw, Uw, Fw, Dw = ww.length - 1,
        uw = "",
        jw = ww[0];
      if (Dw > 0) {
        for (uw += jw, Pw = 1; Pw < Dw; Pw++)(Uw = 7 - (Fw = ww[Pw] + "").length) && (uw += Fj(Uw)), uw += Fw;
        (Uw = 7 - (Fw = (jw = ww[Pw]) + "").length) && (uw += Fj(Uw))
      } else if (0 === jw) return "0";
      for (; jw % 10 === 0;) jw /= 10;
      return uw + jw
    }
    ru.absoluteValue = ru.abs = function() {
      var ww = new this.constructor(this);
      return ww.s && (ww.s = 1), ww
    }, ru.comparedTo = ru.cmp = function(ww) {
      var Pw, Uw, Fw, Dw, uw = this;
      if (ww = new uw.constructor(ww), uw.s !== ww.s) return uw.s || -ww.s;
      if (uw.e !== ww.e) return uw.e > ww.e ^ uw.s < 0 ? 1 : -1;
      for (Pw = 0, Uw = (Fw = uw.d.length) < (Dw = ww.d.length) ? Fw : Dw; Pw < Uw; ++Pw)
        if (uw.d[Pw] !== ww.d[Pw]) return uw.d[Pw] > ww.d[Pw] ^ uw.s < 0 ? 1 : -1;
      return Fw === Dw ? 0 : Fw > Dw ^ uw.s < 0 ? 1 : -1
    }, ru.decimalPlaces = ru.dp = function() {
      var ww = this,
        Pw = ww.d.length - 1,
        Uw = 7 * (Pw - ww.e);
      if (Pw = ww.d[Pw])
        for (; Pw % 10 == 0; Pw /= 10) Uw--;
      return Uw < 0 ? 0 : Uw
    }, ru.dividedBy = ru.div = function(ww) {
      return bu(this, new this.constructor(ww))
    }, ru.dividedToIntegerBy = ru.idiv = function(ww) {
      var Pw = this.constructor;
      return jj(bu(this, new Pw(ww), 0, 1), Pw.precision)
    }, ru.equals = ru.eq = function(ww) {
      return !this.cmp(ww)
    }, ru.exponent = function() {
      return Pj(this)
    }, ru.greaterThan = ru.gt = function(ww) {
      return this.cmp(ww) > 0
    }, ru.greaterThanOrEqualTo = ru.gte = function(ww) {
      return this.cmp(ww) >= 0
    }, ru.isInteger = ru.isint = function() {
      return this.e > this.d.length - 2
    }, ru.isNegative = ru.isneg = function() {
      return this.s < 0
    }, ru.isPositive = ru.ispos = function() {
      return this.s > 0
    }, ru.isZero = function() {
      return 0 === this.s
    }, ru.lessThan = ru.lt = function(ww) {
      return this.cmp(ww) < 0
    }, ru.lessThanOrEqualTo = ru.lte = function(ww) {
      return this.cmp(ww) < 1
    }, ru.logarithm = ru.log = function(ww) {
      var Pw, Uw = this,
        Fw = Uw.constructor,
        Dw = Fw.precision,
        uw = Dw + 5;
      if (void 0 === ww) ww = new Fw(10);
      else if ((ww = new Fw(ww)).s < 1 || ww.eq(ku)) throw Error(vu + "NaN");
      if (Uw.s < 1) throw Error(vu + (Uw.s ? "NaN" : "-Infinity"));
      return Uw.eq(ku) ? new Fw(0) : (Gu = !1, Pw = bu(Dj(Uw, uw), Dj(ww, uw), uw), Gu = !0, jj(Pw, Dw))
    }, ru.minus = ru.sub = function(ww) {
      var Pw = this;
      return ww = new Pw.constructor(ww), Pw.s == ww.s ? pj(Pw, ww) : Iu(Pw, (ww.s = -ww.s, ww))
    }, ru.modulo = ru.mod = function(ww) {
      var Pw, Uw = this,
        Fw = Uw.constructor,
        Dw = Fw.precision;
      if (!(ww = new Fw(ww)).s) throw Error(vu + "NaN");
      return Uw.s ? (Gu = !1, Pw = bu(Uw, ww, 0, 1).times(ww), Gu = !0, Uw.minus(Pw)) : jj(new Fw(Uw), Dw)
    }, ru.naturalExponential = ru.exp = function() {
      return wj(this)
    }, ru.naturalLogarithm = ru.ln = function() {
      return Dj(this)
    }, ru.negated = ru.neg = function() {
      var ww = new this.constructor(this);
      return ww.s = -ww.s || 0, ww
    }, ru.plus = ru.add = function(ww) {
      var Pw = this;
      return ww = new Pw.constructor(ww), Pw.s == ww.s ? Iu(Pw, ww) : pj(Pw, (ww.s = -ww.s, ww))
    }, ru.precision = ru.sd = function(ww) {
      var Pw, Uw, Fw, Dw = this;
      if (void 0 !== ww && ww !== !!ww && 1 !== ww && 0 !== ww) throw Error(Cu + ww);
      if (Pw = Pj(Dw) + 1, Uw = 7 * (Fw = Dw.d.length - 1) + 1, Fw = Dw.d[Fw]) {
        for (; Fw % 10 == 0; Fw /= 10) Uw--;
        for (Fw = Dw.d[0]; Fw >= 10; Fw /= 10) Uw++
      }
      return ww && Pw > Uw ? Pw : Uw
    }, ru.squareRoot = ru.sqrt = function() {
      var ww, Pw, Uw, Fw, Dw, uw, jw, pw = this,
        ow = pw.constructor;
      if (pw.s < 1) {
        if (!pw.s) return new ow(0);
        throw Error(vu + "NaN")
      }
      for (ww = Pj(pw), Gu = !1, 0 == (Dw = Math.sqrt(+pw)) || Dw == 1 / 0 ? (((Pw = Nu(pw.d)).length + ww) % 2 == 0 && (Pw += "0"), Dw = Math.sqrt(Pw), ww = Ru((ww + 1) / 2) - (ww < 0 || ww % 2), Fw = new ow(Pw = Dw == 1 / 0 ? "5e" + ww : (Pw = Dw.toExponential()).slice(0, Pw.indexOf("e") + 1) + ww)) : Fw = new ow(Dw.toString()), Dw = jw = (Uw = ow.precision) + 3;;)
        if (Fw = (uw = Fw).plus(bu(pw, uw, jw + 2)).times(.5), Nu(uw.d).slice(0, jw) === (Pw = Nu(Fw.d)).slice(0, jw)) {
          if (Pw = Pw.slice(jw - 3, jw + 1), Dw == jw && "4999" == Pw) {
            if (jj(uw, Uw + 1, 0), uw.times(uw).eq(pw)) {
              Fw = uw;
              break
            }
          } else if ("9999" != Pw) break;
          jw += 4
        } return Gu = !0, jj(Fw, Uw)
    }, ru.times = ru.mul = function(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw = this,
        tw = Kw.constructor,
        ew = Kw.d,
        Qw = (ww = new tw(ww)).d;
      if (!Kw.s || !ww.s) return new tw(0);
      for (ww.s *= Kw.s, Uw = Kw.e + ww.e, (ow = ew.length) < (Lw = Qw.length) && (uw = ew, ew = Qw, Qw = uw, jw = ow, ow = Lw, Lw = jw), uw = [], Fw = jw = ow + Lw; Fw--;) uw.push(0);
      for (Fw = Lw; --Fw >= 0;) {
        for (Pw = 0, Dw = ow + Fw; Dw > Fw;) pw = uw[Dw] + Qw[Fw] * ew[Dw - Fw - 1] + Pw, uw[Dw--] = pw % Tu | 0, Pw = pw / Tu | 0;
        uw[Dw] = (uw[Dw] + Pw) % Tu | 0
      }
      for (; !uw[--jw];) uw.pop();
      return Pw ? ++Uw : uw.shift(), ww.d = uw, ww.e = Uw, Gu ? jj(ww, tw.precision) : ww
    }, ru.toDecimalPlaces = ru.todp = function(ww, Pw) {
      var Uw = this,
        Fw = Uw.constructor;
      return Uw = new Fw(Uw), void 0 === ww ? Uw : (Xu(ww, 0, xu), void 0 === Pw ? Pw = Fw.rounding : Xu(Pw, 0, 8), jj(Uw, ww + Pj(Uw) + 1, Pw))
    }, ru.toExponential = function(ww, Pw) {
      var Uw, Fw = this,
        Dw = Fw.constructor;
      return void 0 === ww ? Uw = oj(Fw, !0) : (Xu(ww, 0, xu), void 0 === Pw ? Pw = Dw.rounding : Xu(Pw, 0, 8), Uw = oj(Fw = jj(new Dw(Fw), ww + 1, Pw), !0, ww + 1)), Uw
    }, ru.toFixed = function(ww, Pw) {
      var Uw, Fw, Dw = this,
        uw = Dw.constructor;
      return void 0 === ww ? oj(Dw) : (Xu(ww, 0, xu), void 0 === Pw ? Pw = uw.rounding : Xu(Pw, 0, 8), Uw = oj((Fw = jj(new uw(Dw), ww + Pj(Dw) + 1, Pw)).abs(), !1, ww + Pj(Fw) + 1), Dw.isneg() && !Dw.isZero() ? "-" + Uw : Uw)
    }, ru.toInteger = ru.toint = function() {
      var ww = this,
        Pw = ww.constructor;
      return jj(new Pw(ww), Pj(ww) + 1, Pw.rounding)
    }, ru.toNumber = function() {
      return +this
    }, ru.toPower = ru.pow = function(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, pw = this,
        ow = pw.constructor,
        Lw = +(ww = new ow(ww));
      if (!ww.s) return new ow(ku);
      if (!(pw = new ow(pw)).s) {
        if (ww.s < 1) throw Error(vu + "Infinity");
        return pw
      }
      if (pw.eq(ku)) return pw;
      if (Fw = ow.precision, ww.eq(ku)) return jj(pw, Fw);
      if (jw = (Pw = ww.e) >= (Uw = ww.d.length - 1), uw = pw.s, jw) {
        if ((Uw = Lw < 0 ? -Lw : Lw) <= Ju) {
          for (Dw = new ow(ku), Pw = Math.ceil(Fw / 7 + 4), Gu = !1; Uw % 2 && Lj((Dw = Dw.times(pw)).d, Pw), 0 !== (Uw = Ru(Uw / 2));) Lj((pw = pw.times(pw)).d, Pw);
          return Gu = !0, ww.s < 0 ? new ow(ku).div(Dw) : jj(Dw, Fw)
        }
      } else if (uw < 0) throw Error(vu + "NaN");
      return uw = uw < 0 && 1 & ww.d[Math.max(Pw, Uw)] ? -1 : 1, pw.s = 1, Gu = !1, Dw = ww.times(Dj(pw, Fw + 12)), Gu = !0, (Dw = wj(Dw)).s = uw, Dw
    }, ru.toPrecision = function(ww, Pw) {
      var Uw, Fw, Dw = this,
        uw = Dw.constructor;
      return void 0 === ww ? Fw = oj(Dw, (Uw = Pj(Dw)) <= uw.toExpNeg || Uw >= uw.toExpPos) : (Xu(ww, 1, xu), void 0 === Pw ? Pw = uw.rounding : Xu(Pw, 0, 8), Fw = oj(Dw = jj(new uw(Dw), ww, Pw), ww <= (Uw = Pj(Dw)) || Uw <= uw.toExpNeg, ww)), Fw
    }, ru.toSignificantDigits = ru.tosd = function(ww, Pw) {
      var Uw = this.constructor;
      return void 0 === ww ? (ww = Uw.precision, Pw = Uw.rounding) : (Xu(ww, 1, xu), void 0 === Pw ? Pw = Uw.rounding : Xu(Pw, 0, 8)), jj(new Uw(this), ww, Pw)
    }, ru.toString = ru.valueOf = ru.val = ru.toJSON = ru[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ww = this,
        Pw = Pj(ww),
        Uw = ww.constructor;
      return oj(ww, Pw <= Uw.toExpNeg || Pw >= Uw.toExpPos)
    };
    var bu = function() {
      function ww(ww, Pw) {
        var Uw, Fw = 0,
          Dw = ww.length;
        for (ww = ww.slice(); Dw--;) Uw = ww[Dw] * Pw + Fw, ww[Dw] = Uw % Tu | 0, Fw = Uw / Tu | 0;
        return Fw && ww.unshift(Fw), ww
      }

      function Pw(ww, Pw, Uw, Fw) {
        var Dw, uw;
        if (Uw != Fw) uw = Uw > Fw ? 1 : -1;
        else
          for (Dw = uw = 0; Dw < Uw; Dw++)
            if (ww[Dw] != Pw[Dw]) {
              uw = ww[Dw] > Pw[Dw] ? 1 : -1;
              break
            } return uw
      }

      function Uw(ww, Pw, Uw) {
        for (var Fw = 0; Uw--;) ww[Uw] -= Fw, Fw = ww[Uw] < Pw[Uw] ? 1 : 0, ww[Uw] = Fw * Tu + ww[Uw] - Pw[Uw];
        for (; !ww[0] && ww.length > 1;) ww.shift()
      }
      return function(Fw, Dw, uw, jw) {
        var pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw, Ww, nw, sw, aw, Aw, lw, dw, Hw = Fw.constructor,
          qw = Fw.s == Dw.s ? 1 : -1,
          Mw = Fw.d,
          mw = Dw.d;
        if (!Fw.s) return new Hw(Fw);
        if (!Dw.s) throw Error(vu + "Division by zero");
        for (ow = Fw.e - Dw.e, lw = mw.length, aw = Mw.length, hw = (Qw = new Hw(qw)).d = [], Lw = 0; mw[Lw] == (Mw[Lw] || 0);) ++Lw;
        if (mw[Lw] > (Mw[Lw] || 0) && --ow, (Ww = null == uw ? uw = Hw.precision : jw ? uw + (Pj(Fw) - Pj(Dw)) + 1 : uw) < 0) return new Hw(0);
        if (Ww = Ww / 7 + 2 | 0, Lw = 0, 1 == lw)
          for (Kw = 0, mw = mw[0], Ww++;
            (Lw < aw || Kw) && Ww--; Lw++) nw = Kw * Tu + (Mw[Lw] || 0), hw[Lw] = nw / mw | 0, Kw = nw % mw | 0;
        else {
          for ((Kw = Tu / (mw[0] + 1) | 0) > 1 && (mw = ww(mw, Kw), Mw = ww(Mw, Kw), lw = mw.length, aw = Mw.length), sw = lw, Zw = (Ew = Mw.slice(0, lw)).length; Zw < lw;) Ew[Zw++] = 0;
          (dw = mw.slice()).unshift(0), Aw = mw[0], mw[1] >= Tu / 2 && ++Aw;
          do {
            Kw = 0, (pw = Pw(mw, Ew, lw, Zw)) < 0 ? (gw = Ew[0], lw != Zw && (gw = gw * Tu + (Ew[1] || 0)), (Kw = gw / Aw | 0) > 1 ? (Kw >= Tu && (Kw = Tu - 1), 1 == (pw = Pw(tw = ww(mw, Kw), Ew, ew = tw.length, Zw = Ew.length)) && (Kw--, Uw(tw, lw < ew ? dw : mw, ew))) : (0 == Kw && (pw = Kw = 1), tw = mw.slice()), (ew = tw.length) < Zw && tw.unshift(0), Uw(Ew, tw, Zw), -1 == pw && (pw = Pw(mw, Ew, lw, Zw = Ew.length)) < 1 && (Kw++, Uw(Ew, lw < Zw ? dw : mw, Zw)), Zw = Ew.length) : 0 === pw && (Kw++, Ew = [0]), hw[Lw++] = Kw, pw && Ew[0] ? Ew[Zw++] = Mw[sw] || 0 : (Ew = [Mw[sw]], Zw = 1)
          } while ((sw++ < aw || void 0 !== Ew[0]) && Ww--)
        }
        return hw[0] || hw.shift(), Qw.e = ow, jj(Qw, jw ? uw + Pj(Qw) + 1 : uw)
      }
    }();

    function wj(ww, Pw) {
      var Uw, Fw, Dw, uw, jw, pw = 0,
        ow = 0,
        Lw = ww.constructor,
        Kw = Lw.precision;
      if (Pj(ww) > 16) throw Error(yu + Pj(ww));
      if (!ww.s) return new Lw(ku);
      for (null == Pw ? (Gu = !1, jw = Kw) : jw = Pw, uw = new Lw(.03125); ww.abs().gte(.1);) ww = ww.times(uw), ow += 5;
      for (jw += Math.log(Ou(2, ow)) / Math.LN10 * 2 + 5 | 0, Uw = Fw = Dw = new Lw(ku), Lw.precision = jw;;) {
        if (Fw = jj(Fw.times(ww), jw), Uw = Uw.times(++pw), Nu((uw = Dw.plus(bu(Fw, Uw, jw))).d).slice(0, jw) === Nu(Dw.d).slice(0, jw)) {
          for (; ow--;) Dw = jj(Dw.times(Dw), jw);
          return Lw.precision = Kw, null == Pw ? (Gu = !0, jj(Dw, Kw)) : Dw
        }
        Dw = uw
      }
    }

    function Pj(ww) {
      for (var Pw = 7 * ww.e, Uw = ww.d[0]; Uw >= 10; Uw /= 10) Pw++;
      return Pw
    }

    function Uj(ww, Pw, Uw) {
      if (Pw > ww.LN10.sd()) throw Gu = !0, Uw && (ww.precision = Uw), Error(vu + "LN10 precision limit exceeded");
      return jj(new ww(ww.LN10), Pw)
    }

    function Fj(ww) {
      for (var Pw = ""; ww--;) Pw += "0";
      return Pw
    }

    function Dj(ww, Pw) {
      var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw = 1,
        ew = ww,
        Qw = ew.d,
        hw = ew.constructor,
        Ew = hw.precision;
      if (ew.s < 1) throw Error(vu + (ew.s ? "NaN" : "-Infinity"));
      if (ew.eq(ku)) return new hw(0);
      if (null == Pw ? (Gu = !1, Lw = Ew) : Lw = Pw, ew.eq(10)) return null == Pw && (Gu = !0), Uj(hw, Lw);
      if (Lw += 10, hw.precision = Lw, Fw = (Uw = Nu(Qw)).charAt(0), uw = Pj(ew), !(Math.abs(uw) < 15e14)) return ow = Uj(hw, Lw + 2, Ew).times(uw + ""), ew = Dj(new hw(Fw + "." + Uw.slice(1)), Lw - 10).plus(ow), hw.precision = Ew, null == Pw ? (Gu = !0, jj(ew, Ew)) : ew;
      for (; Fw < 7 && 1 != Fw || 1 == Fw && Uw.charAt(1) > 3;) Fw = (Uw = Nu((ew = ew.times(ww)).d)).charAt(0), tw++;
      for (uw = Pj(ew), Fw > 1 ? (ew = new hw("0." + Uw), uw++) : ew = new hw(Fw + "." + Uw.slice(1)), pw = jw = ew = bu(ew.minus(ku), ew.plus(ku), Lw), Kw = jj(ew.times(ew), Lw), Dw = 3;;) {
        if (jw = jj(jw.times(Kw), Lw), Nu((ow = pw.plus(bu(jw, new hw(Dw), Lw))).d).slice(0, Lw) === Nu(pw.d).slice(0, Lw)) return pw = pw.times(2), 0 !== uw && (pw = pw.plus(Uj(hw, Lw + 2, Ew).times(uw + ""))), pw = bu(pw, new hw(tw), Lw), hw.precision = Ew, null == Pw ? (Gu = !0, jj(pw, Ew)) : pw;
        pw = ow, Dw += 2
      }
    }

    function uj(ww, Pw) {
      var Uw, Fw, Dw;
      for ((Uw = Pw.indexOf(".")) > -1 && (Pw = Pw.replace(".", "")), (Fw = Pw.search(/e/i)) > 0 ? (Uw < 0 && (Uw = Fw), Uw += +Pw.slice(Fw + 1), Pw = Pw.substring(0, Fw)) : Uw < 0 && (Uw = Pw.length), Fw = 0; 48 === Pw.charCodeAt(Fw);) ++Fw;
      for (Dw = Pw.length; 48 === Pw.charCodeAt(Dw - 1);) --Dw;
      if (Pw = Pw.slice(Fw, Dw)) {
        if (Dw -= Fw, Uw = Uw - Fw - 1, ww.e = Ru(Uw / 7), ww.d = [], Fw = (Uw + 1) % 7, Uw < 0 && (Fw += 7), Fw < Dw) {
          for (Fw && ww.d.push(+Pw.slice(0, Fw)), Dw -= 7; Fw < Dw;) ww.d.push(+Pw.slice(Fw, Fw += 7));
          Fw = 7 - (Pw = Pw.slice(Fw)).length
        } else Fw -= Dw;
        for (; Fw--;) Pw += "0";
        if (ww.d.push(+Pw), Gu && (ww.e > Vu || ww.e < -Vu)) throw Error(yu + Uw)
      } else ww.s = 0, ww.e = 0, ww.d = [0];
      return ww
    }

    function jj(ww, Pw, Uw) {
      var Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw = ww.d;
      for (jw = 1, uw = tw[0]; uw >= 10; uw /= 10) jw++;
      if ((Fw = Pw - jw) < 0) Fw += 7, Dw = Pw, Lw = tw[Kw = 0];
      else {
        if ((Kw = Math.ceil((Fw + 1) / 7)) >= (uw = tw.length)) return ww;
        for (Lw = uw = tw[Kw], jw = 1; uw >= 10; uw /= 10) jw++;
        Dw = (Fw %= 7) - 7 + jw
      }
      if (void 0 !== Uw && (pw = Lw / (uw = Ou(10, jw - Dw - 1)) % 10 | 0, ow = Pw < 0 || void 0 !== tw[Kw + 1] || Lw % uw, ow = Uw < 4 ? (pw || ow) && (0 == Uw || Uw == (ww.s < 0 ? 3 : 2)) : pw > 5 || 5 == pw && (4 == Uw || ow || 6 == Uw && (Fw > 0 ? Dw > 0 ? Lw / Ou(10, jw - Dw) : 0 : tw[Kw - 1]) % 10 & 1 || Uw == (ww.s < 0 ? 8 : 7))), Pw < 1 || !tw[0]) return ow ? (uw = Pj(ww), tw.length = 1, Pw = Pw - uw - 1, tw[0] = Ou(10, (7 - Pw % 7) % 7), ww.e = Ru(-Pw / 7) || 0) : (tw.length = 1, tw[0] = ww.e = ww.s = 0), ww;
      if (0 == Fw ? (tw.length = Kw, uw = 1, Kw--) : (tw.length = Kw + 1, uw = Ou(10, 7 - Fw), tw[Kw] = Dw > 0 ? (Lw / Ou(10, jw - Dw) % Ou(10, Dw) | 0) * uw : 0), ow)
        for (;;) {
          if (0 == Kw) {
            (tw[0] += uw) == Tu && (tw[0] = 1, ++ww.e);
            break
          }
          if (tw[Kw] += uw, tw[Kw] != Tu) break;
          tw[Kw--] = 0, uw = 1
        }
      for (Fw = tw.length; 0 === tw[--Fw];) tw.pop();
      if (Gu && (ww.e > Vu || ww.e < -Vu)) throw Error(yu + Pj(ww));
      return ww
    }

    function pj(ww, Pw) {
      var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew = ww.constructor,
        Qw = ew.precision;
      if (!ww.s || !Pw.s) return Pw.s ? Pw.s = -Pw.s : Pw = new ew(ww), Gu ? jj(Pw, Qw) : Pw;
      if (ow = ww.d, tw = Pw.d, Fw = Pw.e, Lw = ww.e, ow = ow.slice(), jw = Lw - Fw) {
        for ((Kw = jw < 0) ? (Uw = ow, jw = -jw, pw = tw.length) : (Uw = tw, Fw = Lw, pw = ow.length), jw > (Dw = Math.max(Math.ceil(Qw / 7), pw) + 2) && (jw = Dw, Uw.length = 1), Uw.reverse(), Dw = jw; Dw--;) Uw.push(0);
        Uw.reverse()
      } else {
        for ((Kw = (Dw = ow.length) < (pw = tw.length)) && (pw = Dw), Dw = 0; Dw < pw; Dw++)
          if (ow[Dw] != tw[Dw]) {
            Kw = ow[Dw] < tw[Dw];
            break
          } jw = 0
      }
      for (Kw && (Uw = ow, ow = tw, tw = Uw, Pw.s = -Pw.s), pw = ow.length, Dw = tw.length - pw; Dw > 0; --Dw) ow[pw++] = 0;
      for (Dw = tw.length; Dw > jw;) {
        if (ow[--Dw] < tw[Dw]) {
          for (uw = Dw; uw && 0 === ow[--uw];) ow[uw] = Tu - 1;
          --ow[uw], ow[Dw] += Tu
        }
        ow[Dw] -= tw[Dw]
      }
      for (; 0 === ow[--pw];) ow.pop();
      for (; 0 === ow[0]; ow.shift()) --Fw;
      return ow[0] ? (Pw.d = ow, Pw.e = Fw, Gu ? jj(Pw, Qw) : Pw) : new ew(0)
    }

    function oj(ww, Pw, Uw) {
      var Fw, Dw = Pj(ww),
        uw = Nu(ww.d),
        jw = uw.length;
      return Pw ? (Uw && (Fw = Uw - jw) > 0 ? uw = uw.charAt(0) + "." + uw.slice(1) + Fj(Fw) : jw > 1 && (uw = uw.charAt(0) + "." + uw.slice(1)), uw = uw + (Dw < 0 ? "e" : "e+") + Dw) : Dw < 0 ? (uw = "0." + Fj(-Dw - 1) + uw, Uw && (Fw = Uw - jw) > 0 && (uw += Fj(Fw))) : Dw >= jw ? (uw += Fj(Dw + 1 - jw), Uw && (Fw = Uw - Dw - 1) > 0 && (uw = uw + "." + Fj(Fw))) : ((Fw = Dw + 1) < jw && (uw = uw.slice(0, Fw) + "." + uw.slice(Fw)), Uw && (Fw = Uw - jw) > 0 && (Dw + 1 === jw && (uw += "."), uw += Fj(Fw))), ww.s < 0 ? "-" + uw : uw
    }

    function Lj(ww, Pw) {
      if (ww.length > Pw) return ww.length = Pw, !0
    }

    function Kj(ww) {
      if (!ww || "object" !== typeof ww) throw Error(vu + "Object expected");
      var Pw, Uw, Fw, Dw = ["precision", 1, xu, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Pw = 0; Pw < Dw.length; Pw += 3)
        if (void 0 !== (Fw = ww[Uw = Dw[Pw]])) {
          if (!(Ru(Fw) === Fw && Fw >= Dw[Pw + 1] && Fw <= Dw[Pw + 2])) throw Error(Cu + Uw + ": " + Fw);
          this[Uw] = Fw
        } if (void 0 !== (Fw = ww[Uw = "LN10"])) {
        if (Fw != Math.LN10) throw Error(Cu + Uw + ": " + Fw);
        this[Uw] = new this(Fw)
      }
      return this
    }
    var tj = function ww(Pw) {
      var Uw, Fw, Dw;

      function uw(ww) {
        var Pw = this;
        if (!(Pw instanceof uw)) return new uw(ww);
        if (Pw.constructor = uw, ww instanceof uw) return Pw.s = ww.s, Pw.e = ww.e, void(Pw.d = (ww = ww.d) ? ww.slice() : ww);
        if ("number" === typeof ww) {
          if (0 * ww !== 0) throw Error(Cu + ww);
          if (ww > 0) Pw.s = 1;
          else {
            if (!(ww < 0)) return Pw.s = 0, Pw.e = 0, void(Pw.d = [0]);
            ww = -ww, Pw.s = -1
          }
          return ww === ~~ww && ww < 1e7 ? (Pw.e = 0, void(Pw.d = [ww])) : uj(Pw, ww.toString())
        }
        if ("string" !== typeof ww) throw Error(Cu + ww);
        if (45 === ww.charCodeAt(0) ? (ww = ww.slice(1), Pw.s = -1) : Pw.s = 1, !cu.test(ww)) throw Error(Cu + ww);
        uj(Pw, ww)
      }
      if (uw.prototype = ru, uw.ROUND_UP = 0, uw.ROUND_DOWN = 1, uw.ROUND_CEIL = 2, uw.ROUND_FLOOR = 3, uw.ROUND_HALF_UP = 4, uw.ROUND_HALF_DOWN = 5, uw.ROUND_HALF_EVEN = 6, uw.ROUND_HALF_CEIL = 7, uw.ROUND_HALF_FLOOR = 8, uw.clone = ww, uw.config = uw.set = Kj, void 0 === Pw && (Pw = {}), Pw)
        for (Dw = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Uw = 0; Uw < Dw.length;) Pw.hasOwnProperty(Fw = Dw[Uw++]) || (Pw[Fw] = this[Fw]);
      return uw.config(Pw), uw
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    ku = new tj(1);
    var ej, Qj = tj;
    ! function(ww) {
      ww.AED = "aed", ww.AFN = "afn", ww.ALL = "all", ww.AMD = "amd", ww.ANG = "ang", ww.AOA = "aoa", ww.ARS = "ars", ww.AUD = "aud", ww.AWG = "awg", ww.AZN = "azn", ww.BAM = "bam", ww.BBD = "bbd", ww.BDT = "bdt", ww.BGN = "bgn", ww.BHD = "bhd", ww.BIF = "bif", ww.BMD = "bmd", ww.BND = "bnd", ww.BOB = "bob", ww.BOV = "bov", ww.BRL = "brl", ww.BSD = "bsd", ww.BTN = "btn", ww.BWP = "bwp", ww.BYN = "byn", ww.BYR = "byr", ww.BZD = "bzd", ww.CAD = "cad", ww.CDF = "cdf", ww.CHE = "che", ww.CHF = "chf", ww.CHW = "chw", ww.CLF = "clf", ww.CLP = "clp", ww.CNY = "cny", ww.COP = "cop", ww.COU = "cou", ww.CRC = "crc", ww.CUC = "cuc", ww.CUP = "cup", ww.CVE = "cve", ww.CZK = "czk", ww.DJF = "djf", ww.DKK = "dkk", ww.DOP = "dop", ww.DZD = "dzd", ww.EGP = "egp", ww.ERN = "ern", ww.ETB = "etb", ww.EUR = "eur", ww.FJD = "fjd", ww.FKP = "fkp", ww.GBP = "gbp", ww.GEL = "gel", ww.GHS = "ghs", ww.GIP = "gip", ww.GMD = "gmd", ww.GNF = "gnf", ww.GTQ = "gtq", ww.GYD = "gyd", ww.HKD = "hkd", ww.HNL = "hnl", ww.HRK = "hrk", ww.HTG = "htg", ww.HUF = "huf", ww.IDR = "idr", ww.ILS = "ils", ww.INR = "inr", ww.IQD = "iqd", ww.IRR = "irr", ww.ISK = "isk", ww.JMD = "jmd", ww.JOD = "jod", ww.JPY = "jpy", ww.KES = "kes", ww.KGS = "kgs", ww.KHR = "khr", ww.KMF = "kmf", ww.KPW = "kpw", ww.KRW = "krw", ww.KWD = "kwd", ww.KYD = "kyd", ww.KZT = "kzt", ww.LAK = "lak", ww.LBP = "lbp", ww.LKR = "lkr", ww.LRD = "lrd", ww.LSL = "lsl", ww.LTL = "ltl", ww.LVL = "lvl", ww.LYD = "lyd", ww.MAD = "mad", ww.MDL = "mdl", ww.MGA = "mga", ww.MKD = "mkd", ww.MMK = "mmk", ww.MNT = "mnt", ww.MOP = "mop", ww.MRO = "mro", ww.MUR = "mur", ww.MVR = "mvr", ww.MWK = "mwk", ww.MXN = "mxn", ww.MXV = "mxv", ww.MYR = "myr", ww.MZN = "mzn", ww.NAD = "nad", ww.NGN = "ngn", ww.NIO = "nio", ww.NOK = "nok", ww.NPR = "npr", ww.NZD = "nzd", ww.OMR = "omr", ww.PAB = "pab", ww.PEN = "pen", ww.PGK = "pgk", ww.PHP = "php", ww.PKR = "pkr", ww.PLN = "pln", ww.PYG = "pyg", ww.QAR = "qar", ww.RON = "ron", ww.RSD = "rsd", ww.RUB = "rub", ww.RWF = "rwf", ww.SAR = "sar", ww.SBD = "sbd", ww.SCR = "scr", ww.SDG = "sdg", ww.SEK = "sek", ww.SGD = "sgd", ww.SHP = "shp", ww.SLL = "sll", ww.SOS = "sos", ww.SRD = "srd", ww.SSP = "ssp", ww.STD = "std", ww.SVC = "svc", ww.SYP = "syp", ww.SZL = "szl", ww.THB = "thb", ww.TJS = "tjs", ww.TMT = "tmt", ww.TND = "tnd", ww.TOP = "top", ww.TRY = "try", ww.TTD = "ttd", ww.TWD = "twd", ww.TZS = "tzs", ww.UAH = "uah", ww.UGX = "ugx", ww.USD = "usd", ww.USN = "usn", ww.USS = "uss", ww.UYI = "uyi", ww.UYU = "uyu", ww.UZS = "uzs", ww.VEF = "vef", ww.VND = "vnd", ww.VUV = "vuv", ww.WST = "wst", ww.XAF = "xaf", ww.XAG = "xag", ww.XAU = "xau", ww.XBA = "xba", ww.XBB = "xbb", ww.XBC = "xbc", ww.XBD = "xbd", ww.XCD = "xcd", ww.XDR = "xdr", ww.XFU = "xfu", ww.XOF = "xof", ww.XPD = "xpd", ww.XPF = "xpf", ww.XPT = "xpt", ww.XSU = "xsu", ww.XTS = "xts", ww.XUA = "xua", ww.YER = "yer", ww.ZAR = "zar", ww.ZMW = "zmw", ww.ZWL = "zwl"
    }(ej || (ej = {}));
    const hj = {
      [ej.AED]: 2,
      [ej.AFN]: 2,
      [ej.ALL]: 2,
      [ej.AMD]: 2,
      [ej.ANG]: 2,
      [ej.AOA]: 2,
      [ej.ARS]: 2,
      [ej.AUD]: 2,
      [ej.AWG]: 2,
      [ej.AZN]: 2,
      [ej.BAM]: 2,
      [ej.BBD]: 2,
      [ej.BDT]: 2,
      [ej.BGN]: 2,
      [ej.BHD]: 3,
      [ej.BIF]: 0,
      [ej.BMD]: 2,
      [ej.BND]: 2,
      [ej.BOB]: 2,
      [ej.BOV]: 2,
      [ej.BRL]: 2,
      [ej.BSD]: 2,
      [ej.BTN]: 2,
      [ej.BWP]: 2,
      [ej.BYR]: 0,
      [ej.BYN]: 2,
      [ej.BZD]: 2,
      [ej.CAD]: 2,
      [ej.CDF]: 2,
      [ej.CHE]: 2,
      [ej.CHF]: 2,
      [ej.CHW]: 2,
      [ej.CLF]: 0,
      [ej.CLP]: 0,
      [ej.CNY]: 2,
      [ej.COP]: 2,
      [ej.COU]: 2,
      [ej.CRC]: 2,
      [ej.CUC]: 2,
      [ej.CUP]: 2,
      [ej.CVE]: 2,
      [ej.CZK]: 2,
      [ej.DJF]: 0,
      [ej.DKK]: 2,
      [ej.DOP]: 2,
      [ej.DZD]: 2,
      [ej.EGP]: 2,
      [ej.ERN]: 2,
      [ej.ETB]: 2,
      [ej.EUR]: 2,
      [ej.FJD]: 2,
      [ej.FKP]: 2,
      [ej.GBP]: 2,
      [ej.GEL]: 2,
      [ej.GHS]: 2,
      [ej.GIP]: 2,
      [ej.GMD]: 2,
      [ej.GNF]: 0,
      [ej.GTQ]: 2,
      [ej.GYD]: 2,
      [ej.HKD]: 2,
      [ej.HNL]: 2,
      [ej.HRK]: 2,
      [ej.HTG]: 2,
      [ej.HUF]: 2,
      [ej.IDR]: 2,
      [ej.ILS]: 2,
      [ej.INR]: 2,
      [ej.IQD]: 3,
      [ej.IRR]: 2,
      [ej.ISK]: 0,
      [ej.JMD]: 2,
      [ej.JOD]: 3,
      [ej.JPY]: 0,
      [ej.KES]: 2,
      [ej.KGS]: 2,
      [ej.KHR]: 2,
      [ej.KMF]: 0,
      [ej.KPW]: 2,
      [ej.KRW]: 0,
      [ej.KWD]: 3,
      [ej.KYD]: 2,
      [ej.KZT]: 2,
      [ej.LAK]: 2,
      [ej.LBP]: 2,
      [ej.LKR]: 2,
      [ej.LRD]: 2,
      [ej.LSL]: 2,
      [ej.LTL]: 2,
      [ej.LVL]: 2,
      [ej.LYD]: 3,
      [ej.MAD]: 2,
      [ej.MDL]: 2,
      [ej.MGA]: 2,
      [ej.MKD]: 2,
      [ej.MMK]: 2,
      [ej.MNT]: 2,
      [ej.MOP]: 2,
      [ej.MRO]: 2,
      [ej.MUR]: 2,
      [ej.MVR]: 2,
      [ej.MWK]: 2,
      [ej.MXN]: 2,
      [ej.MXV]: 2,
      [ej.MYR]: 2,
      [ej.MZN]: 2,
      [ej.NAD]: 2,
      [ej.NGN]: 2,
      [ej.NIO]: 2,
      [ej.NOK]: 2,
      [ej.NPR]: 2,
      [ej.NZD]: 2,
      [ej.OMR]: 3,
      [ej.PAB]: 2,
      [ej.PEN]: 2,
      [ej.PGK]: 2,
      [ej.PHP]: 2,
      [ej.PKR]: 2,
      [ej.PLN]: 2,
      [ej.PYG]: 0,
      [ej.QAR]: 2,
      [ej.RON]: 2,
      [ej.RSD]: 2,
      [ej.RUB]: 2,
      [ej.RWF]: 0,
      [ej.SAR]: 2,
      [ej.SBD]: 2,
      [ej.SCR]: 2,
      [ej.SDG]: 2,
      [ej.SEK]: 2,
      [ej.SGD]: 2,
      [ej.SHP]: 2,
      [ej.SLL]: 2,
      [ej.SOS]: 2,
      [ej.SRD]: 2,
      [ej.SSP]: 2,
      [ej.STD]: 2,
      [ej.SVC]: 2,
      [ej.SYP]: 2,
      [ej.SZL]: 2,
      [ej.THB]: 2,
      [ej.TJS]: 2,
      [ej.TMT]: 2,
      [ej.TND]: 3,
      [ej.TOP]: 2,
      [ej.TRY]: 2,
      [ej.TTD]: 2,
      [ej.TWD]: 2,
      [ej.TZS]: 2,
      [ej.UAH]: 2,
      [ej.UGX]: 0,
      [ej.USD]: 2,
      [ej.USN]: 2,
      [ej.USS]: 2,
      [ej.UYI]: 0,
      [ej.UYU]: 2,
      [ej.UZS]: 2,
      [ej.VEF]: 2,
      [ej.VND]: 0,
      [ej.VUV]: 0,
      [ej.WST]: 2,
      [ej.XAF]: 0,
      [ej.XAG]: 0,
      [ej.XAU]: 0,
      [ej.XBA]: 0,
      [ej.XBB]: 0,
      [ej.XBC]: 0,
      [ej.XBD]: 0,
      [ej.XCD]: 2,
      [ej.XDR]: 0,
      [ej.XFU]: 0,
      [ej.XOF]: 0,
      [ej.XPD]: 0,
      [ej.XPF]: 0,
      [ej.XPT]: 0,
      [ej.XSU]: 0,
      [ej.XTS]: 0,
      [ej.XUA]: 0,
      [ej.YER]: 2,
      [ej.ZAR]: 2,
      [ej.ZMW]: 2,
      [ej.ZWL]: 2
    };
    var Ej, Zj = {
        formatPrice: function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Uw,
            currency: Fw
          } = ww;
          return Intl.NumberFormat(Pw, {
            style: "currency",
            currency: Fw
          }).format(function(ww, Pw) {
            const Uw = hj[Pw];
            if (null == Uw) return console.warn(`Unexpected currency ${Pw}`), ww;
            return new Qj(ww).dividedBy(10 ** Uw).toNumber()
          }(Uw, Fw))
        }
      },
      gj = {
        exports: {}
      };
    Ej || (Ej = 1, function(ww, Pw) {
      var Uw = "__lodash_hash_undefined__",
        Fw = 9007199254740991,
        uw = "[object Arguments]",
        jw = "[object Array]",
        pw = "[object Boolean]",
        ow = "[object Date]",
        Lw = "[object Error]",
        Kw = "[object Function]",
        tw = "[object Map]",
        ew = "[object Number]",
        Qw = "[object Object]",
        hw = "[object Promise]",
        Ew = "[object RegExp]",
        Zw = "[object Set]",
        gw = "[object String]",
        Ww = "[object Symbol]",
        nw = "[object WeakMap]",
        sw = "[object ArrayBuffer]",
        aw = "[object DataView]",
        Aw = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        lw = /^\w*$/,
        dw = /^\./,
        Hw = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        qw = /\\(\\)?/g,
        Mw = /^\[object .+?Constructor\]$/,
        mw = /^(?:0|[1-9]\d*)$/,
        fw = {};
      fw["[object Float32Array]"] = fw["[object Float64Array]"] = fw["[object Int8Array]"] = fw["[object Int16Array]"] = fw["[object Int32Array]"] = fw["[object Uint8Array]"] = fw["[object Uint8ClampedArray]"] = fw["[object Uint16Array]"] = fw["[object Uint32Array]"] = !0, fw[uw] = fw[jw] = fw[sw] = fw[pw] = fw[aw] = fw[ow] = fw[Lw] = fw[Kw] = fw[tw] = fw[ew] = fw[Qw] = fw[Ew] = fw[Zw] = fw[gw] = fw[nw] = !1;
      var Bw = "object" == typeof Dw && Dw && Dw.Object === Object && Dw,
        zw = "object" == typeof self && self && self.Object === Object && self,
        Yw = Bw || zw || Function("return this")(),
        Sw = Pw && !Pw.nodeType && Pw,
        iw = Sw && ww && !ww.nodeType && ww,
        kw = iw && iw.exports === Sw && Bw.process,
        xw = function() {
          try {
            return kw && kw.binding("util")
          } catch (ww) {}
        }(),
        Gw = xw && xw.isTypedArray;

      function vw(ww, Pw) {
        for (var Uw = -1, Fw = ww ? ww.length : 0; ++Uw < Fw && !1 !== Pw(ww[Uw], Uw, ww););
        return ww
      }

      function Cw(ww, Pw) {
        for (var Uw = -1, Fw = ww ? ww.length : 0; ++Uw < Fw;)
          if (Pw(ww[Uw], Uw, ww)) return !0;
        return !1
      }

      function yw(ww) {
        var Pw = !1;
        if (null != ww && "function" != typeof ww.toString) try {
          Pw = !!(ww + "")
        } catch (Uw) {}
        return Pw
      }

      function Rw(ww) {
        var Pw = -1,
          Uw = Array(ww.size);
        return ww.forEach((function(ww, Fw) {
          Uw[++Pw] = [Fw, ww]
        })), Uw
      }

      function Ow(ww, Pw) {
        return function(Uw) {
          return ww(Pw(Uw))
        }
      }

      function Tw(ww) {
        var Pw = -1,
          Uw = Array(ww.size);
        return ww.forEach((function(ww) {
          Uw[++Pw] = ww
        })), Uw
      }
      var Jw = Array.prototype,
        Vw = Function.prototype,
        rw = Object.prototype,
        Iw = Yw["__core-js_shared__"],
        Xw = function() {
          var ww = /[^.]+$/.exec(Iw && Iw.keys && Iw.keys.IE_PROTO || "");
          return ww ? "Symbol(src)_1." + ww : ""
        }(),
        Nw = Vw.toString,
        bw = rw.hasOwnProperty,
        wP = rw.toString,
        PP = RegExp("^" + Nw.call(bw).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        UP = Yw.Symbol,
        FP = Yw.Uint8Array,
        DP = Ow(Object.getPrototypeOf, Object),
        uP = Object.create,
        jP = rw.propertyIsEnumerable,
        pP = Jw.splice,
        oP = Ow(Object.keys, Object),
        LP = RP(Yw, "DataView"),
        KP = RP(Yw, "Map"),
        tP = RP(Yw, "Promise"),
        eP = RP(Yw, "Set"),
        QP = RP(Yw, "WeakMap"),
        hP = RP(Object, "create"),
        EP = XP(LP),
        ZP = XP(KP),
        gP = XP(tP),
        WP = XP(eP),
        nP = XP(QP),
        sP = UP ? UP.prototype : void 0,
        aP = sP ? sP.valueOf : void 0,
        AP = sP ? sP.toString : void 0;

      function lP(ww) {
        var Pw = -1,
          Uw = ww ? ww.length : 0;
        for (this.clear(); ++Pw < Uw;) {
          var Fw = ww[Pw];
          this.set(Fw[0], Fw[1])
        }
      }

      function dP(ww) {
        var Pw = -1,
          Uw = ww ? ww.length : 0;
        for (this.clear(); ++Pw < Uw;) {
          var Fw = ww[Pw];
          this.set(Fw[0], Fw[1])
        }
      }

      function HP(ww) {
        var Pw = -1,
          Uw = ww ? ww.length : 0;
        for (this.clear(); ++Pw < Uw;) {
          var Fw = ww[Pw];
          this.set(Fw[0], Fw[1])
        }
      }

      function qP(ww) {
        var Pw = -1,
          Uw = ww ? ww.length : 0;
        for (this.__data__ = new HP; ++Pw < Uw;) this.add(ww[Pw])
      }

      function MP(ww) {
        this.__data__ = new dP(ww)
      }

      function mP(ww, Pw) {
        var Uw = PU(ww) || wU(ww) ? function(ww, Pw) {
            for (var Uw = -1, Fw = Array(ww); ++Uw < ww;) Fw[Uw] = Pw(Uw);
            return Fw
          }(ww.length, String) : [],
          Fw = Uw.length,
          Dw = !!Fw;
        for (var uw in ww) !bw.call(ww, uw) || Dw && ("length" == uw || cP(uw, Fw)) || Uw.push(uw);
        return Uw
      }

      function fP(ww, Pw) {
        for (var Uw = ww.length; Uw--;)
          if (bP(ww[Uw][0], Pw)) return Uw;
        return -1
      }
      lP.prototype.clear = function() {
        this.__data__ = hP ? hP(null) : {}
      }, lP.prototype.delete = function(ww) {
        return this.has(ww) && delete this.__data__[ww]
      }, lP.prototype.get = function(ww) {
        var Pw = this.__data__;
        if (hP) {
          var Fw = Pw[ww];
          return Fw === Uw ? void 0 : Fw
        }
        return bw.call(Pw, ww) ? Pw[ww] : void 0
      }, lP.prototype.has = function(ww) {
        var Pw = this.__data__;
        return hP ? void 0 !== Pw[ww] : bw.call(Pw, ww)
      }, lP.prototype.set = function(ww, Pw) {
        return this.__data__[ww] = hP && void 0 === Pw ? Uw : Pw, this
      }, dP.prototype.clear = function() {
        this.__data__ = []
      }, dP.prototype.delete = function(ww) {
        var Pw = this.__data__,
          Uw = fP(Pw, ww);
        return !(Uw < 0) && (Uw == Pw.length - 1 ? Pw.pop() : pP.call(Pw, Uw, 1), !0)
      }, dP.prototype.get = function(ww) {
        var Pw = this.__data__,
          Uw = fP(Pw, ww);
        return Uw < 0 ? void 0 : Pw[Uw][1]
      }, dP.prototype.has = function(ww) {
        return fP(this.__data__, ww) > -1
      }, dP.prototype.set = function(ww, Pw) {
        var Uw = this.__data__,
          Fw = fP(Uw, ww);
        return Fw < 0 ? Uw.push([ww, Pw]) : Uw[Fw][1] = Pw, this
      }, HP.prototype.clear = function() {
        this.__data__ = {
          hash: new lP,
          map: new(KP || dP),
          string: new lP
        }
      }, HP.prototype.delete = function(ww) {
        return yP(this, ww).delete(ww)
      }, HP.prototype.get = function(ww) {
        return yP(this, ww).get(ww)
      }, HP.prototype.has = function(ww) {
        return yP(this, ww).has(ww)
      }, HP.prototype.set = function(ww, Pw) {
        return yP(this, ww).set(ww, Pw), this
      }, qP.prototype.add = qP.prototype.push = function(ww) {
        return this.__data__.set(ww, Uw), this
      }, qP.prototype.has = function(ww) {
        return this.__data__.has(ww)
      }, MP.prototype.clear = function() {
        this.__data__ = new dP
      }, MP.prototype.delete = function(ww) {
        return this.__data__.delete(ww)
      }, MP.prototype.get = function(ww) {
        return this.__data__.get(ww)
      }, MP.prototype.has = function(ww) {
        return this.__data__.has(ww)
      }, MP.prototype.set = function(ww, Pw) {
        var Uw = this.__data__;
        if (Uw instanceof dP) {
          var Fw = Uw.__data__;
          if (!KP || Fw.length < 199) return Fw.push([ww, Pw]), this;
          Uw = this.__data__ = new HP(Fw)
        }
        return Uw.set(ww, Pw), this
      };
      var BP = function(ww, Pw, Uw) {
        for (var Fw = -1, Dw = Object(ww), uw = Uw(ww), jw = uw.length; jw--;) {
          var pw = uw[++Fw];
          if (!1 === Pw(Dw[pw], pw, Dw)) break
        }
        return ww
      };

      function zP(ww, Pw) {
        return ww && BP(ww, Pw, KU)
      }

      function YP(ww, Pw) {
        for (var Uw = 0, Fw = (Pw = TP(Pw, ww) ? [Pw] : vP(Pw)).length; null != ww && Uw < Fw;) ww = ww[IP(Pw[Uw++])];
        return Uw && Uw == Fw ? ww : void 0
      }

      function SP(ww, Pw) {
        return null != ww && Pw in Object(ww)
      }

      function iP(ww, Pw, Uw, Fw, Dw) {
        return ww === Pw || (null == ww || null == Pw || !uU(ww) && !jU(Pw) ? ww !== ww && Pw !== Pw : function(ww, Pw, Uw, Fw, Dw, Kw) {
          var hw = PU(ww),
            nw = PU(Pw),
            Aw = jw,
            lw = jw;
          hw || (Aw = (Aw = OP(ww)) == uw ? Qw : Aw), nw || (lw = (lw = OP(Pw)) == uw ? Qw : lw);
          var dw = Aw == Qw && !yw(ww),
            Hw = lw == Qw && !yw(Pw),
            qw = Aw == lw;
          if (qw && !dw) return Kw || (Kw = new MP), hw || LU(ww) ? CP(ww, Pw, Uw, Fw, Dw, Kw) : function(ww, Pw, Uw, Fw, Dw, uw, jw) {
            switch (Uw) {
              case aw:
                if (ww.byteLength != Pw.byteLength || ww.byteOffset != Pw.byteOffset) return !1;
                ww = ww.buffer, Pw = Pw.buffer;
              case sw:
                return !(ww.byteLength != Pw.byteLength || !Fw(new FP(ww), new FP(Pw)));
              case pw:
              case ow:
              case ew:
                return bP(+ww, +Pw);
              case Lw:
                return ww.name == Pw.name && ww.message == Pw.message;
              case Ew:
              case gw:
                return ww == Pw + "";
              case tw:
                var Kw = Rw;
              case Zw:
                var Qw = 2 & uw;
                if (Kw || (Kw = Tw), ww.size != Pw.size && !Qw) return !1;
                var hw = jw.get(ww);
                if (hw) return hw == Pw;
                uw |= 1, jw.set(ww, Pw);
                var nw = CP(Kw(ww), Kw(Pw), Fw, Dw, uw, jw);
                return jw.delete(ww), nw;
              case Ww:
                if (aP) return aP.call(ww) == aP.call(Pw)
            }
            return !1
          }(ww, Pw, Aw, Uw, Fw, Dw, Kw);
          if (!(2 & Dw)) {
            var Mw = dw && bw.call(ww, "__wrapped__"),
              mw = Hw && bw.call(Pw, "__wrapped__");
            if (Mw || mw) {
              var fw = Mw ? ww.value() : ww,
                Bw = mw ? Pw.value() : Pw;
              return Kw || (Kw = new MP), Uw(fw, Bw, Fw, Dw, Kw)
            }
          }
          return !!qw && (Kw || (Kw = new MP), function(ww, Pw, Uw, Fw, Dw, uw) {
            var jw = 2 & Dw,
              pw = KU(ww),
              ow = pw.length,
              Lw = KU(Pw),
              Kw = Lw.length;
            if (ow != Kw && !jw) return !1;
            for (var tw = ow; tw--;) {
              var ew = pw[tw];
              if (!(jw ? ew in Pw : bw.call(Pw, ew))) return !1
            }
            var Qw = uw.get(ww);
            if (Qw && uw.get(Pw)) return Qw == Pw;
            var hw = !0;
            uw.set(ww, Pw), uw.set(Pw, ww);
            for (var Ew = jw; ++tw < ow;) {
              var Zw = ww[ew = pw[tw]],
                gw = Pw[ew];
              if (Fw) var Ww = jw ? Fw(gw, Zw, ew, Pw, ww, uw) : Fw(Zw, gw, ew, ww, Pw, uw);
              if (!(void 0 === Ww ? Zw === gw || Uw(Zw, gw, Fw, Dw, uw) : Ww)) {
                hw = !1;
                break
              }
              Ew || (Ew = "constructor" == ew)
            }
            if (hw && !Ew) {
              var nw = ww.constructor,
                sw = Pw.constructor;
              nw == sw || !("constructor" in ww) || !("constructor" in Pw) || "function" == typeof nw && nw instanceof nw && "function" == typeof sw && sw instanceof sw || (hw = !1)
            }
            return uw.delete(ww), uw.delete(Pw), hw
          }(ww, Pw, Uw, Fw, Dw, Kw))
        }(ww, Pw, iP, Uw, Fw, Dw))
      }

      function kP(ww) {
        return !(!uU(ww) || (Pw = ww, Xw && Xw in Pw)) && (FU(ww) || yw(ww) ? PP : Mw).test(XP(ww));
        var Pw
      }

      function xP(ww) {
        return "function" == typeof ww ? ww : null == ww ? tU : "object" == typeof ww ? PU(ww) ? (Pw = ww[0], Uw = ww[1], TP(Pw) && JP(Uw) ? VP(IP(Pw), Uw) : function(ww) {
          var Fw = function(ww, Pw, Uw) {
            var Fw = null == ww ? void 0 : YP(ww, Pw);
            return void 0 === Fw ? Uw : Fw
          }(ww, Pw);
          return void 0 === Fw && Fw === Uw ? function(ww, Pw) {
            return null != ww && function(ww, Pw, Uw) {
              Pw = TP(Pw, ww) ? [Pw] : vP(Pw);
              for (var Fw, Dw = -1, uw = Pw.length; ++Dw < uw;) {
                var jw = IP(Pw[Dw]);
                if (!(Fw = null != ww && Uw(ww, jw))) break;
                ww = ww[jw]
              }
              return Fw || !!(uw = ww ? ww.length : 0) && DU(uw) && cP(jw, uw) && (PU(ww) || wU(ww))
            }(ww, Pw, SP)
          }(ww, Pw) : iP(Uw, Fw, void 0, 3)
        }) : function(ww) {
          var Pw = function(ww) {
            for (var Pw = KU(ww), Uw = Pw.length; Uw--;) {
              var Fw = Pw[Uw],
                Dw = ww[Fw];
              Pw[Uw] = [Fw, Dw, JP(Dw)]
            }
            return Pw
          }(ww);
          return 1 == Pw.length && Pw[0][2] ? VP(Pw[0][0], Pw[0][1]) : function(Uw) {
            return Uw === ww || function(ww, Pw, Uw, Fw) {
              var Dw = Uw.length,
                uw = Dw;
              if (null == ww) return !uw;
              for (ww = Object(ww); Dw--;) {
                var jw = Uw[Dw];
                if (jw[2] ? jw[1] !== ww[jw[0]] : !(jw[0] in ww)) return !1
              }
              for (; ++Dw < uw;) {
                var pw = (jw = Uw[Dw])[0],
                  ow = ww[pw],
                  Lw = jw[1];
                if (jw[2]) {
                  if (void 0 === ow && !(pw in ww)) return !1
                } else if (!iP(Lw, ow, Fw, 3, new MP)) return !1
              }
              return !0
            }(Uw, 0, Pw)
          }
        }(ww) : function(ww) {
          return TP(ww) ? (Pw = IP(ww), function(ww) {
            return null == ww ? void 0 : ww[Pw]
          }) : function(ww) {
            return function(Pw) {
              return YP(Pw, ww)
            }
          }(ww);
          var Pw
        }(ww);
        var Pw, Uw
      }

      function GP(ww) {
        if (! function(ww) {
            var Pw = ww && ww.constructor,
              Uw = "function" == typeof Pw && Pw.prototype || rw;
            return ww === Uw
          }(ww)) return oP(ww);
        var Pw = [];
        for (var Uw in Object(ww)) bw.call(ww, Uw) && "constructor" != Uw && Pw.push(Uw);
        return Pw
      }

      function vP(ww) {
        return PU(ww) ? ww : rP(ww)
      }

      function CP(ww, Pw, Uw, Fw, Dw, uw) {
        var jw = 2 & Dw,
          pw = ww.length,
          ow = Pw.length;
        if (pw != ow && !(jw && ow > pw)) return !1;
        var Lw = uw.get(ww);
        if (Lw && uw.get(Pw)) return Lw == Pw;
        var Kw = -1,
          tw = !0,
          ew = 1 & Dw ? new qP : void 0;
        for (uw.set(ww, Pw), uw.set(Pw, ww); ++Kw < pw;) {
          var Qw = ww[Kw],
            hw = Pw[Kw];
          if (Fw) var Ew = jw ? Fw(hw, Qw, Kw, Pw, ww, uw) : Fw(Qw, hw, Kw, ww, Pw, uw);
          if (void 0 !== Ew) {
            if (Ew) continue;
            tw = !1;
            break
          }
          if (ew) {
            if (!Cw(Pw, (function(ww, Pw) {
                if (!ew.has(Pw) && (Qw === ww || Uw(Qw, ww, Fw, Dw, uw))) return ew.add(Pw)
              }))) {
              tw = !1;
              break
            }
          } else if (Qw !== hw && !Uw(Qw, hw, Fw, Dw, uw)) {
            tw = !1;
            break
          }
        }
        return uw.delete(ww), uw.delete(Pw), tw
      }

      function yP(ww, Pw) {
        var Uw = ww.__data__;
        return function(ww) {
          var Pw = typeof ww;
          return "string" == Pw || "number" == Pw || "symbol" == Pw || "boolean" == Pw ? "__proto__" !== ww : null === ww
        }(Pw) ? Uw["string" == typeof Pw ? "string" : "hash"] : Uw.map
      }

      function RP(ww, Pw) {
        var Uw = function(ww, Pw) {
          return null == ww ? void 0 : ww[Pw]
        }(ww, Pw);
        return kP(Uw) ? Uw : void 0
      }
      var OP = function(ww) {
        return wP.call(ww)
      };

      function cP(ww, Pw) {
        return !!(Pw = null == Pw ? Fw : Pw) && ("number" == typeof ww || mw.test(ww)) && ww > -1 && ww % 1 == 0 && ww < Pw
      }

      function TP(ww, Pw) {
        if (PU(ww)) return !1;
        var Uw = typeof ww;
        return !("number" != Uw && "symbol" != Uw && "boolean" != Uw && null != ww && !pU(ww)) || lw.test(ww) || !Aw.test(ww) || null != Pw && ww in Object(Pw)
      }

      function JP(ww) {
        return ww === ww && !uU(ww)
      }

      function VP(ww, Pw) {
        return function(Uw) {
          return null != Uw && Uw[ww] === Pw && (void 0 !== Pw || ww in Object(Uw))
        }
      }(LP && OP(new LP(new ArrayBuffer(1))) != aw || KP && OP(new KP) != tw || tP && OP(tP.resolve()) != hw || eP && OP(new eP) != Zw || QP && OP(new QP) != nw) && (OP = function(ww) {
        var Pw = wP.call(ww),
          Uw = Pw == Qw ? ww.constructor : void 0,
          Fw = Uw ? XP(Uw) : void 0;
        if (Fw) switch (Fw) {
          case EP:
            return aw;
          case ZP:
            return tw;
          case gP:
            return hw;
          case WP:
            return Zw;
          case nP:
            return nw
        }
        return Pw
      });
      var rP = NP((function(ww) {
        var Pw;
        ww = null == (Pw = ww) ? "" : function(ww) {
          if ("string" == typeof ww) return ww;
          if (pU(ww)) return AP ? AP.call(ww) : "";
          var Pw = ww + "";
          return "0" == Pw && 1 / ww == -1 / 0 ? "-0" : Pw
        }(Pw);
        var Uw = [];
        return dw.test(ww) && Uw.push(""), ww.replace(Hw, (function(ww, Pw, Fw, Dw) {
          Uw.push(Fw ? Dw.replace(qw, "$1") : Pw || ww)
        })), Uw
      }));

      function IP(ww) {
        if ("string" == typeof ww || pU(ww)) return ww;
        var Pw = ww + "";
        return "0" == Pw && 1 / ww == -1 / 0 ? "-0" : Pw
      }

      function XP(ww) {
        if (null != ww) {
          try {
            return Nw.call(ww)
          } catch (Pw) {}
          try {
            return ww + ""
          } catch (Pw) {}
        }
        return ""
      }

      function NP(ww, Pw) {
        if ("function" != typeof ww || Pw && "function" != typeof Pw) throw new TypeError("Expected a function");
        var Uw = function() {
          var Fw = arguments,
            Dw = Pw ? Pw.apply(this, Fw) : Fw[0],
            uw = Uw.cache;
          if (uw.has(Dw)) return uw.get(Dw);
          var jw = ww.apply(this, Fw);
          return Uw.cache = uw.set(Dw, jw), jw
        };
        return Uw.cache = new(NP.Cache || HP), Uw
      }

      function bP(ww, Pw) {
        return ww === Pw || ww !== ww && Pw !== Pw
      }

      function wU(ww) {
        return function(ww) {
          return jU(ww) && UU(ww)
        }(ww) && bw.call(ww, "callee") && (!jP.call(ww, "callee") || wP.call(ww) == uw)
      }
      NP.Cache = HP;
      var PU = Array.isArray;

      function UU(ww) {
        return null != ww && DU(ww.length) && !FU(ww)
      }

      function FU(ww) {
        var Pw = uU(ww) ? wP.call(ww) : "";
        return Pw == Kw || "[object GeneratorFunction]" == Pw
      }

      function DU(ww) {
        return "number" == typeof ww && ww > -1 && ww % 1 == 0 && ww <= Fw
      }

      function uU(ww) {
        var Pw = typeof ww;
        return !!ww && ("object" == Pw || "function" == Pw)
      }

      function jU(ww) {
        return !!ww && "object" == typeof ww
      }

      function pU(ww) {
        return "symbol" == typeof ww || jU(ww) && wP.call(ww) == Ww
      }
      var oU, LU = Gw ? (oU = Gw, function(ww) {
        return oU(ww)
      }) : function(ww) {
        return jU(ww) && DU(ww.length) && !!fw[wP.call(ww)]
      };

      function KU(ww) {
        return UU(ww) ? mP(ww) : GP(ww)
      }

      function tU(ww) {
        return ww
      }
      ww.exports = function(ww, Pw, Uw) {
        var Fw, Dw = PU(ww) || LU(ww);
        if (Pw = xP(Pw), null == Uw)
          if (Dw || uU(ww)) {
            var uw = ww.constructor;
            Uw = Dw ? PU(ww) ? new uw : [] : FU(uw) && uU(Fw = DP(ww)) ? uP(Fw) : {}
          } else Uw = {};
        return (Dw ? vw : zP)(ww, (function(ww, Fw, Dw) {
          return Pw(Uw, ww, Fw, Dw)
        })), Uw
      }
    }(gj, gj.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      g: Wj
    } = Fw
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);