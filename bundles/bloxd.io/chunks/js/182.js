export const id = 182;
export const ids = [182];
export const modules = {
  8960: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => tV,
      d: () => rm,
      h: () => DZ,
      i: () => io
    });
    var mr = {};
    or.r(mr), or.d(mr, {
      b: () => Im,
      j: () => qm,
      f: () => Jm,
      n: () => fm,
      q: () => Am,
      r: () => Sx,
      z: () => hm,
      v: () => cm,
      D: () => Nx,
      F: () => Zx,
      I: () => Bx,
      K: () => wm,
      L: () => Om,
      M: () => Rx,
      Q: () => nx,
      S: () => Ex,
      X: () => km,
      V: () => tm,
      Z: () => Xx,
      $: () => gx
    });
    var xr = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Vr(rr) {
      return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
    }
    var Zr, dr = {
      exports: {}
    };
    var Rr, gr, Xr = (Zr || (Zr = 1, function(rr) {
        var Wr = Object.prototype.hasOwnProperty,
          or = "~";

        function mr() {}

        function xr(rr, Wr, or) {
          this.Fn = rr, this.context = Wr, this.once = or || !1
        }

        function Vr(rr, Wr, mr, Vr, Zr) {
          if ("function" !== typeof mr) throw new TypeError("The listener must be a function");
          var dr = new xr(mr, Vr || rr, Zr),
            Rr = or ? or + Wr : Wr;
          return rr._events[Rr] ? rr._events[Rr].Fn ? rr._events[Rr] = [rr._events[Rr], dr] : rr._events[Rr].push(dr) : (rr._events[Rr] = dr, rr._eventsCount++), rr
        }

        function Zr(rr, Wr) {
          0 === --rr._eventsCount ? rr._events = new mr : delete rr._events[Wr]
        }

        function dr() {
          this._events = new mr, this._eventsCount = 0
        }
        Object.create && (mr.prototype = Object.create(null), (new mr).__proto__ || (or = !1)), dr.prototype.eventNames = function() {
          var rr, mr, xr = [];
          if (0 === this._eventsCount) return xr;
          for (mr in rr = this._events) Wr.call(rr, mr) && xr.push(or ? mr.slice(1) : mr);
          return Object.getOwnPropertySymbols ? xr.concat(Object.getOwnPropertySymbols(rr)) : xr
        }, dr.prototype.listeners = function(rr) {
          var Wr = or ? or + rr : rr,
            mr = this._events[Wr];
          if (!mr) return [];
          if (mr.Fn) return [mr.Fn];
          for (var xr = 0, Vr = mr.length, Zr = new Array(Vr); xr < Vr; xr++) Zr[xr] = mr[xr].Fn;
          return Zr
        }, dr.prototype.listenerCount = function(rr) {
          var Wr = or ? or + rr : rr,
            mr = this._events[Wr];
          return mr ? mr.Fn ? 1 : mr.length : 0
        }, dr.prototype.emit = function(rr, Wr, mr, xr, Vr, Zr) {
          var dr = or ? or + rr : rr;
          if (!this._events[dr]) return !1;
          var Rr, gr, Xr = this._events[dr],
            nr = arguments.length;
          if (Xr.Fn) {
            switch (Xr.once && this.removeListener(rr, Xr.Fn, void 0, !0), nr) {
              case 1:
                return Xr.Fn.call(Xr.context), !0;
              case 2:
                return Xr.Fn.call(Xr.context, Wr), !0;
              case 3:
                return Xr.Fn.call(Xr.context, Wr, mr), !0;
              case 4:
                return Xr.Fn.call(Xr.context, Wr, mr, xr), !0;
              case 5:
                return Xr.Fn.call(Xr.context, Wr, mr, xr, Vr), !0;
              case 6:
                return Xr.Fn.call(Xr.context, Wr, mr, xr, Vr, Zr), !0
            }
            for (gr = 1, Rr = new Array(nr - 1); gr < nr; gr++) Rr[gr - 1] = arguments[gr];
            Xr.Fn.apply(Xr.context, Rr)
          } else {
            var Sr, Er = Xr.length;
            for (gr = 0; gr < Er; gr++) switch (Xr[gr].once && this.removeListener(rr, Xr[gr].Fn, void 0, !0), nr) {
              case 1:
                Xr[gr].Fn.call(Xr[gr].context);
                break;
              case 2:
                Xr[gr].Fn.call(Xr[gr].context, Wr);
                break;
              case 3:
                Xr[gr].Fn.call(Xr[gr].context, Wr, mr);
                break;
              case 4:
                Xr[gr].Fn.call(Xr[gr].context, Wr, mr, xr);
                break;
              default:
                if (!Rr)
                  for (Sr = 1, Rr = new Array(nr - 1); Sr < nr; Sr++) Rr[Sr - 1] = arguments[Sr];
                Xr[gr].Fn.apply(Xr[gr].context, Rr)
            }
          }
          return !0
        }, dr.prototype.on = function(rr, Wr, or) {
          return Vr(this, rr, Wr, or, !1)
        }, dr.prototype.once = function(rr, Wr, or) {
          return Vr(this, rr, Wr, or, !0)
        }, dr.prototype.removeListener = function(rr, Wr, mr, xr) {
          var Vr = or ? or + rr : rr;
          if (!this._events[Vr]) return this;
          if (!Wr) return Zr(this, Vr), this;
          var dr = this._events[Vr];
          if (dr.Fn) dr.Fn !== Wr || xr && !dr.once || mr && dr.context !== mr || Zr(this, Vr);
          else {
            for (var Rr = 0, gr = [], Xr = dr.length; Rr < Xr; Rr++)(dr[Rr].Fn !== Wr || xr && !dr[Rr].once || mr && dr[Rr].context !== mr) && gr.push(dr[Rr]);
            gr.length ? this._events[Vr] = 1 === gr.length ? gr[0] : gr : Zr(this, Vr)
          }
          return this
        }, dr.prototype.DS = function(rr) {
          var Wr;
          return rr ? (Wr = or ? or + rr : rr, this._events[Wr] && Zr(this, Wr)) : (this._events = new mr, this._eventsCount = 0), this
        }, dr.prototype.off = dr.prototype.removeListener, dr.prototype.addListener = dr.prototype.on, dr.prefixed = or, dr.EventEmitter = dr, rr.exports = dr
      }(dr)), dr.exports),
      nr = Vr(Xr);
    ! function(rr) {
      rr.assertEqual = rr => rr, rr.assertIs = function(rr) {}, rr.assertNever = function(rr) {
        throw new Error
      }, rr.arrayToEnum = rr => {
        const Wr = {};
        for (const or of rr) Wr[or] = or;
        return Wr
      }, rr.getValidEnumValues = Wr => {
        const or = rr.objectKeys(Wr).filter((rr => "number" !== typeof Wr[Wr[rr]])),
          mr = {};
        for (const rr of or) mr[rr] = Wr[rr];
        return rr.objectValues(mr)
      }, rr.objectValues = Wr => rr.objectKeys(Wr).map((function(rr) {
        return Wr[rr]
      })), rr.objectKeys = "function" === typeof Object.keys ? rr => Object.keys(rr) : rr => {
        const Wr = [];
        for (const or in rr) Object.prototype.hasOwnProperty.call(rr, or) && Wr.push(or);
        return Wr
      }, rr.find = (rr, Wr) => {
        for (const or of rr)
          if (Wr(or)) return or
      }, rr.isInteger = "function" === typeof Number.isInteger ? rr => Number.isInteger(rr) : rr => "number" === typeof rr && isFinite(rr) && Math.floor(rr) === rr, rr.joinValues = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return rr.map((rr => "string" === typeof rr ? `'${rr}'` : rr)).join(Wr)
      }, rr.jsonStringifyReplacer = (rr, Wr) => "bigint" === typeof Wr ? Wr.toString() : Wr
    }(Rr || (Rr = {})),
    function(rr) {
      rr.mergeShapes = (rr, Wr) => ({
        ...rr,
        ...Wr
      })
    }(gr || (gr = {}));
    const Sr = Rr.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Er = rr => {
        switch (typeof rr) {
          case "undefined":
            return Sr.undefined;
          case "string":
            return Sr.string;
          case "number":
            return isNaN(rr) ? Sr.nan : Sr.number;
          case "boolean":
            return Sr.boolean;
          case "function":
            return Sr.function;
          case "bigint":
            return Sr.bigint;
          case "symbol":
            return Sr.symbol;
          case "object":
            return Array.isArray(rr) ? Sr.array : null === rr ? Sr.null : rr.then && "function" === typeof rr.then && rr.catch && "function" === typeof rr.catch ? Sr.promise : "undefined" !== typeof Map && rr instanceof Map ? Sr.map : "undefined" !== typeof Set && rr instanceof Set ? Sr.set : "undefined" !== typeof Date && rr instanceof Date ? Sr.date : Sr.object;
          default:
            return Sr.unknown
        }
      },
      Br = Rr.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Nr extends Error {
      constructor(rr) {
        var Wr;
        super(), Wr = this, this.issues = [], this.addIssue = rr => {
          this.issues = [...this.issues, rr]
        }, this.addIssues = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Wr.issues = [...Wr.issues, ...rr]
        };
        const or = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, or) : this.__proto__ = or, this.name = "ZodError", this.issues = rr
      }
      get errors() {
        return this.issues
      }
      format(rr) {
        const Wr = rr || function(rr) {
            return rr.message
          },
          or = {
            _errors: []
          },
          mr = rr => {
            for (const xr of rr.issues)
              if ("invalid_union" === xr.code) xr.unionErrors.map(mr);
              else if ("invalid_return_type" === xr.code) mr(xr.returnTypeError);
            else if ("invalid_arguments" === xr.code) mr(xr.argumentsError);
            else if (0 === xr.path.length) or._errors.push(Wr(xr));
            else {
              let rr = or,
                mr = 0;
              for (; mr < xr.path.length;) {
                const or = xr.path[mr];
                mr === xr.path.length - 1 ? (rr[or] = rr[or] || {
                  _errors: []
                }, rr[or]._errors.push(Wr(xr))) : rr[or] = rr[or] || {
                  _errors: []
                }, rr = rr[or], mr++
              }
            }
          };
        return mr(this), or
      }
      static assert(rr) {
        if (!(rr instanceof Nr)) throw new Error(`Not a ZodError: ${rr}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Rr.jsonStringifyReplacer, 2)
      }
      get Mn() {
        return 0 === this.issues.length
      }
      flatten() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rr => rr.message;
        const Wr = {},
          or = [];
        for (const mr of this.issues) mr.path.length > 0 ? (Wr[mr.path[0]] = Wr[mr.path[0]] || [], Wr[mr.path[0]].push(rr(mr))) : or.push(rr(mr));
        return {
          formErrors: or,
          fieldErrors: Wr
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Nr.create = rr => new Nr(rr);
    const Ur = (rr, Wr) => {
      let or;
      switch (rr.code) {
        case Br.invalid_type:
          or = rr.received === Sr.undefined ? "Required" : `Expected ${rr.expected}, received ${rr.received}`;
          break;
        case Br.invalid_literal:
          or = `Invalid literal value, expected ${JSON.stringify(rr.expected,Rr.jsonStringifyReplacer)}`;
          break;
        case Br.unrecognized_keys:
          or = `Unrecognized key(s) in object: ${Rr.joinValues(rr.keys,", ")}`;
          break;
        case Br.invalid_union:
          or = "Invalid input";
          break;
        case Br.invalid_union_discriminator:
          or = `Invalid discriminator value. Expected ${Rr.joinValues(rr.options)}`;
          break;
        case Br.invalid_enum_value:
          or = `Invalid enum value. Expected ${Rr.joinValues(rr.options)}, received '${rr.received}'`;
          break;
        case Br.invalid_arguments:
          or = "Invalid function arguments";
          break;
        case Br.invalid_return_type:
          or = "Invalid function return type";
          break;
        case Br.invalid_date:
          or = "Invalid date";
          break;
        case Br.invalid_string:
          "object" === typeof rr.validation ? "includes" in rr.validation ? (or = `Invalid input: must include "${rr.validation.includes}"`, "number" === typeof rr.validation.position && (or = `${or} at one or more positions greater than or equal to ${rr.validation.position}`)) : "startsWith" in rr.validation ? or = `Invalid input: must start with "${rr.validation.startsWith}"` : "endsWith" in rr.validation ? or = `Invalid input: must end with "${rr.validation.endsWith}"` : Rr.assertNever(rr.validation) : or = "regex" !== rr.validation ? `Invalid ${rr.validation}` : "Invalid";
          break;
        case Br.too_small:
          or = "array" === rr.type ? `Array must contain ${rr.exact?"exactly":rr.inclusive?"at least":"more than"} ${rr.minimum} element(s)` : "string" === rr.type ? `String must contain ${rr.exact?"exactly":rr.inclusive?"at least":"over"} ${rr.minimum} character(s)` : "number" === rr.type ? `Number must be ${rr.exact?"exactly equal to ":rr.inclusive?"greater than or equal to ":"greater than "}${rr.minimum}` : "date" === rr.type ? `Date must be ${rr.exact?"exactly equal to ":rr.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(rr.minimum))}` : "Invalid input";
          break;
        case Br.too_big:
          or = "array" === rr.type ? `Array must contain ${rr.exact?"exactly":rr.inclusive?"at most":"less than"} ${rr.maximum} element(s)` : "string" === rr.type ? `String must contain ${rr.exact?"exactly":rr.inclusive?"at most":"under"} ${rr.maximum} character(s)` : "number" === rr.type ? `Number must be ${rr.exact?"exactly":rr.inclusive?"less than or equal to":"less than"} ${rr.maximum}` : "bigint" === rr.type ? `BigInt must be ${rr.exact?"exactly":rr.inclusive?"less than or equal to":"less than"} ${rr.maximum}` : "date" === rr.type ? `Date must be ${rr.exact?"exactly":rr.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(rr.maximum))}` : "Invalid input";
          break;
        case Br.custom:
          or = "Invalid input";
          break;
        case Br.invalid_intersection_types:
          or = "Intersection results could not be merged";
          break;
        case Br.not_multiple_of:
          or = `Number must be a multiple of ${rr.multipleOf}`;
          break;
        case Br.not_finite:
          or = "Number must be finite";
          break;
        default:
          or = Wr.defaultError, Rr.assertNever(rr)
      }
      return {
        message: or
      }
    };
    let zr = Ur;

    function Dr() {
      return zr
    }
    const pr = rr => {
      const {
        data: Wr,
        path: or,
        errorMaps: mr,
        issueData: xr
      } = rr, Vr = [...or, ...xr.path || []], Zr = {
        ...xr,
        path: Vr
      };
      if (void 0 !== xr.message) return {
        ...xr,
        path: Vr,
        message: xr.message
      };
      let dr = "";
      const Rr = mr.filter((rr => !!rr)).slice().reverse();
      for (const gr of Rr) dr = gr(Zr, {
        data: Wr,
        defaultError: dr
      }).message;
      return {
        ...xr,
        path: Vr,
        message: dr
      }
    };

    function Kr(rr, Wr) {
      const or = Dr(),
        mr = pr({
          issueData: Wr,
          data: rr.data,
          path: rr.path,
          errorMaps: [rr.common.contextualErrorMap, rr.schemaErrorMap, or, or === Ur ? void 0 : Ur].filter((rr => !!rr))
        });
      rr.common.issues.push(mr)
    }
    class Lr {
      constructor() {
        this.value = "valid"
      }
      YG() {
        "valid" === this.value && (this.value = "YG")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(rr, Wr) {
        const or = [];
        for (const mr of Wr) {
          if ("aborted" === mr.status) return lr;
          "YG" === mr.status && rr.YG(), or.push(mr.value)
        }
        return {
          status: rr.value,
          value: or
        }
      }
      static async mergeObjectAsync(rr, Wr) {
        const or = [];
        for (const mr of Wr) {
          const rr = await mr.key,
            Wr = await mr.value;
          or.push({
            key: rr,
            value: Wr
          })
        }
        return Lr.mergeObjectSync(rr, or)
      }
      static mergeObjectSync(rr, Wr) {
        const or = {};
        for (const mr of Wr) {
          const {
            key: Wr,
            value: xr
          } = mr;
          if ("aborted" === Wr.status) return lr;
          if ("aborted" === xr.status) return lr;
          "YG" === Wr.status && rr.YG(), "YG" === xr.status && rr.YG(), "__proto__" === Wr.value || "undefined" === typeof xr.value && !mr.alwaysSet || (or[Wr.value] = xr.value)
        }
        return {
          status: rr.value,
          value: or
        }
      }
    }
    const lr = Object.freeze({
        status: "aborted"
      }),
      Qr = rr => ({
        status: "YG",
        value: rr
      }),
      Fr = rr => ({
        status: "valid",
        value: rr
      }),
      ar = rr => "aborted" === rr.status,
      Cr = rr => "YG" === rr.status,
      Ar = rr => "valid" === rr.status,
      fr = rr => "undefined" !== typeof Promise && rr instanceof Promise;

    function wr(rr, Wr, or, mr) {
      if ("function" === typeof Wr ? rr !== Wr || !mr : !Wr.has(rr)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Wr.get(rr)
    }

    function Or(rr, Wr, or, mr, xr) {
      if ("function" === typeof Wr ? rr !== Wr || !xr : !Wr.has(rr)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Wr.set(rr, or), or
    }
    var kr, hr, cr;
    "function" === typeof SuppressedError && SuppressedError,
      function(rr) {
        rr.errToObj = rr => "string" === typeof rr ? {
          message: rr
        } : rr || {}, rr.toString = rr => "string" === typeof rr ? rr : null === rr || void 0 === rr ? void 0 : rr.message
      }(kr || (kr = {}));
    class br {
      constructor(rr, Wr, or, mr) {
        this._cachedPath = [], this.parent = rr, this.data = Wr, this._path = or, this._key = mr
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Gr = (rr, Wr) => {
      if (Ar(Wr)) return {
        success: !0,
        data: Wr.value
      };
      if (!rr.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Wr = new Nr(rr.common.issues);
          return this._error = Wr, this._error
        }
      }
    };

    function tr(rr) {
      if (!rr) return {};
      const {
        errorMap: Wr,
        invalid_type_error: or,
        required_error: mr,
        description: xr
      } = rr;
      if (Wr && (or || mr)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Wr) return {
        errorMap: Wr,
        description: xr
      };
      return {
        errorMap: (Wr, xr) => {
          var Vr, Zr;
          const {
            message: dr
          } = rr;
          return "invalid_enum_value" === Wr.code ? {
            message: null !== dr && void 0 !== dr ? dr : xr.defaultError
          } : "undefined" === typeof xr.data ? {
            message: null !== (Vr = null !== dr && void 0 !== dr ? dr : mr) && void 0 !== Vr ? Vr : xr.defaultError
          } : "invalid_type" !== Wr.code ? {
            message: xr.defaultError
          } : {
            message: null !== (Zr = null !== dr && void 0 !== dr ? dr : or) && void 0 !== Zr ? Zr : xr.defaultError
          }
        },
        description: xr
      }
    }
    class er {
      constructor(rr) {
        this.spa = this.safeParseAsync, this._def = rr, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(rr) {
        return Er(rr.data)
      }
      _getOrReturnCtx(rr, Wr) {
        return Wr || {
          common: rr.parent.common,
          data: rr.data,
          parsedType: Er(rr.data),
          schemaErrorMap: this._def.errorMap,
          path: rr.path,
          parent: rr.parent
        }
      }
      _processInputParams(rr) {
        return {
          status: new Lr,
          ctx: {
            common: rr.parent.common,
            data: rr.data,
            parsedType: Er(rr.data),
            schemaErrorMap: this._def.errorMap,
            path: rr.path,
            parent: rr.parent
          }
        }
      }
      _parseSync(rr) {
        const Wr = this._parse(rr);
        if (fr(Wr)) throw new Error("Synchronous parse encountered promise.");
        return Wr
      }
      _parseAsync(rr) {
        const Wr = this._parse(rr);
        return Promise.resolve(Wr)
      }
      parse(rr, Wr) {
        const or = this.safeParse(rr, Wr);
        if (or.success) return or.data;
        throw or.error
      }
      safeParse(rr, Wr) {
        var or;
        const mr = {
            common: {
              issues: [],
              async: null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.async) && void 0 !== or && or,
              contextualErrorMap: null === Wr || void 0 === Wr ? void 0 : Wr.errorMap
            },
            path: (null === Wr || void 0 === Wr ? void 0 : Wr.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: rr,
            parsedType: Er(rr)
          },
          xr = this._parseSync({
            data: rr,
            path: mr.path,
            parent: mr
          });
        return Gr(mr, xr)
      }
      async parseAsync(rr, Wr) {
        const or = await this.safeParseAsync(rr, Wr);
        if (or.success) return or.data;
        throw or.error
      }
      async safeParseAsync(rr, Wr) {
        const or = {
            common: {
              issues: [],
              contextualErrorMap: null === Wr || void 0 === Wr ? void 0 : Wr.errorMap,
              async: !0
            },
            path: (null === Wr || void 0 === Wr ? void 0 : Wr.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: rr,
            parsedType: Er(rr)
          },
          mr = this._parse({
            data: rr,
            path: or.path,
            parent: or
          }),
          xr = await (fr(mr) ? mr : Promise.resolve(mr));
        return Gr(or, xr)
      }
      refine(rr, Wr) {
        const or = rr => "string" === typeof Wr || "undefined" === typeof Wr ? {
          message: Wr
        } : "function" === typeof Wr ? Wr(rr) : Wr;
        return this._refinement(((Wr, mr) => {
          const xr = rr(Wr),
            Vr = () => mr.addIssue({
              code: Br.custom,
              ...or(Wr)
            });
          return "undefined" !== typeof Promise && xr instanceof Promise ? xr.then((rr => !!rr || (Vr(), !1))) : !!xr || (Vr(), !1)
        }))
      }
      refinement(rr, Wr) {
        return this._refinement(((or, mr) => !!rr(or) || (mr.addIssue("function" === typeof Wr ? Wr(or, mr) : Wr), !1)))
      }
      _refinement(rr) {
        return new bW({
          schema: this,
          typeName: YW.ZodEffects,
          effect: {
            type: "refinement",
            refinement: rr
          }
        })
      }
      superRefine(rr) {
        return this._refinement(rr)
      }
      optional() {
        return GW.create(this, this._def)
      }
      nullable() {
        return tW.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return NW.create(this, this._def)
      }
      promise() {
        return cW.create(this, this._def)
      }
      or(rr) {
        return DW.create([this, rr], this._def)
      }
      and(rr) {
        return lW.create(this, rr, this._def)
      }
      transform(rr) {
        return new bW({
          ...tr(this._def),
          schema: this,
          typeName: YW.ZodEffects,
          effect: {
            type: "transform",
            transform: rr
          }
        })
      }
      default (rr) {
        const Wr = "function" === typeof rr ? rr : () => rr;
        return new eW({
          ...tr(this._def),
          innerType: this,
          defaultValue: Wr,
          typeName: YW.ZodDefault
        })
      }
      brand() {
        return new JW({
          typeName: YW.ZodBranded,
          type: this,
          ...tr(this._def)
        })
      } catch (rr) {
        const Wr = "function" === typeof rr ? rr : () => rr;
        return new IW({
          ...tr(this._def),
          innerType: this,
          catchValue: Wr,
          typeName: YW.ZodCatch
        })
      }
      describe(rr) {
        return new(0, this.constructor)({
          ...this._def,
          description: rr
        })
      }
      pipe(rr) {
        return qW.create(this, rr)
      }
      readonly() {
        return HW.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Ir = /^c[^\s-]{8,}$/i,
      vr = /^[0-9a-z]+$/,
      Mr = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Jr = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      qr = /^[a-z0-9_-]{21}$/i,
      Hr = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      ur = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Tr;
    const Yr = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      sr = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      yr = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      ir = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Pr = new RegExp(`^${ir}$`);

    function jr(rr) {
      let Wr = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return rr.precision ? Wr = `${Wr}\\.\\d{${rr.precision}}` : null == rr.precision && (Wr = `${Wr}(\\.\\d+)?`), Wr
    }

    function rW(rr) {
      let Wr = `${ir}T${jr(rr)}`;
      const or = [];
      return or.push(rr.local ? "Z?" : "Z"), rr.offset && or.push("([+-]\\d{2}:?\\d{2})"), Wr = `${Wr}(${or.join("|")})`, new RegExp(`^${Wr}$`)
    }

    function WW(rr, Wr) {
      return !("v4" !== Wr && Wr || !Yr.test(rr)) || !("v6" !== Wr && Wr || !sr.test(rr))
    }
    class oW extends er {
      _parse(rr) {
        this._def.coerce && (rr.data = String(rr.data));
        if (this._getType(rr) !== Sr.string) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.string,
            received: Wr.parsedType
          }), lr
        }
        const Wr = new Lr;
        let or;
        for (const xr of this._def.checks)
          if ("min" === xr.kind) rr.data.length < xr.value && (or = this._getOrReturnCtx(rr, or), Kr(or, {
            code: Br.too_small,
            minimum: xr.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: xr.message
          }), Wr.YG());
          else if ("max" === xr.kind) rr.data.length > xr.value && (or = this._getOrReturnCtx(rr, or), Kr(or, {
          code: Br.too_big,
          maximum: xr.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: xr.message
        }), Wr.YG());
        else if ("length" === xr.kind) {
          const mr = rr.data.length > xr.value,
            Vr = rr.data.length < xr.value;
          (mr || Vr) && (or = this._getOrReturnCtx(rr, or), mr ? Kr(or, {
            code: Br.too_big,
            maximum: xr.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: xr.message
          }) : Vr && Kr(or, {
            code: Br.too_small,
            minimum: xr.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: xr.message
          }), Wr.YG())
        } else if ("email" === xr.kind) ur.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "email",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("emoji" === xr.kind) Tr || (Tr = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Tr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "emoji",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("uuid" === xr.kind) Jr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "uuid",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("nanoid" === xr.kind) qr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "nanoid",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("cuid" === xr.kind) Ir.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "cuid",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("cuid2" === xr.kind) vr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "cuid2",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("ulid" === xr.kind) Mr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "ulid",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG());
        else if ("url" === xr.kind) try {
          new URL(rr.data)
        } catch (mr) {
          or = this._getOrReturnCtx(rr, or), Kr(or, {
            validation: "url",
            code: Br.invalid_string,
            message: xr.message
          }), Wr.YG()
        } else if ("regex" === xr.kind) {
          xr.regex.lastIndex = 0;
          xr.regex.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
            validation: "regex",
            code: Br.invalid_string,
            message: xr.message
          }), Wr.YG())
        } else if ("trim" === xr.kind) rr.data = rr.data.trim();
        else if ("includes" === xr.kind) rr.data.includes(xr.value, xr.position) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          code: Br.invalid_string,
          validation: {
            includes: xr.value,
            position: xr.position
          },
          message: xr.message
        }), Wr.YG());
        else if ("toLowerCase" === xr.kind) rr.data = rr.data.toLowerCase();
        else if ("toUpperCase" === xr.kind) rr.data = rr.data.toUpperCase();
        else if ("startsWith" === xr.kind) rr.data.startsWith(xr.value) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          code: Br.invalid_string,
          validation: {
            startsWith: xr.value
          },
          message: xr.message
        }), Wr.YG());
        else if ("endsWith" === xr.kind) rr.data.endsWith(xr.value) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          code: Br.invalid_string,
          validation: {
            endsWith: xr.value
          },
          message: xr.message
        }), Wr.YG());
        else if ("datetime" === xr.kind) {
          rW(xr).test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
            code: Br.invalid_string,
            validation: "datetime",
            message: xr.message
          }), Wr.YG())
        } else if ("date" === xr.kind) {
          Pr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
            code: Br.invalid_string,
            validation: "date",
            message: xr.message
          }), Wr.YG())
        } else if ("time" === xr.kind) {
          new RegExp(`^${jr(xr)}$`).test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
            code: Br.invalid_string,
            validation: "time",
            message: xr.message
          }), Wr.YG())
        } else "duration" === xr.kind ? Hr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "duration",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG()) : "ip" === xr.kind ? WW(rr.data, xr.version) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "ip",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG()) : "base64" === xr.kind ? yr.test(rr.data) || (or = this._getOrReturnCtx(rr, or), Kr(or, {
          validation: "base64",
          code: Br.invalid_string,
          message: xr.message
        }), Wr.YG()) : Rr.assertNever(xr);
        return {
          status: Wr.value,
          value: rr.data
        }
      }
      _regex(rr, Wr, or) {
        return this.refinement((Wr => rr.test(Wr)), {
          validation: Wr,
          code: Br.invalid_string,
          ...kr.errToObj(or)
        })
      }
      _addCheck(rr) {
        return new oW({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      email(rr) {
        return this._addCheck({
          kind: "email",
          ...kr.errToObj(rr)
        })
      }
      url(rr) {
        return this._addCheck({
          kind: "url",
          ...kr.errToObj(rr)
        })
      }
      emoji(rr) {
        return this._addCheck({
          kind: "emoji",
          ...kr.errToObj(rr)
        })
      }
      uuid(rr) {
        return this._addCheck({
          kind: "uuid",
          ...kr.errToObj(rr)
        })
      }
      nanoid(rr) {
        return this._addCheck({
          kind: "nanoid",
          ...kr.errToObj(rr)
        })
      }
      cuid(rr) {
        return this._addCheck({
          kind: "cuid",
          ...kr.errToObj(rr)
        })
      }
      cuid2(rr) {
        return this._addCheck({
          kind: "cuid2",
          ...kr.errToObj(rr)
        })
      }
      ulid(rr) {
        return this._addCheck({
          kind: "ulid",
          ...kr.errToObj(rr)
        })
      }
      base64(rr) {
        return this._addCheck({
          kind: "base64",
          ...kr.errToObj(rr)
        })
      }
      ip(rr) {
        return this._addCheck({
          kind: "ip",
          ...kr.errToObj(rr)
        })
      }
      datetime(rr) {
        var Wr, or;
        return "string" === typeof rr ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: rr
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === rr || void 0 === rr ? void 0 : rr.precision) ? null : null === rr || void 0 === rr ? void 0 : rr.precision,
          offset: null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.offset) && void 0 !== Wr && Wr,
          local: null !== (or = null === rr || void 0 === rr ? void 0 : rr.local) && void 0 !== or && or,
          ...kr.errToObj(null === rr || void 0 === rr ? void 0 : rr.message)
        })
      }
      date(rr) {
        return this._addCheck({
          kind: "date",
          message: rr
        })
      }
      time(rr) {
        return "string" === typeof rr ? this._addCheck({
          kind: "time",
          precision: null,
          message: rr
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === rr || void 0 === rr ? void 0 : rr.precision) ? null : null === rr || void 0 === rr ? void 0 : rr.precision,
          ...kr.errToObj(null === rr || void 0 === rr ? void 0 : rr.message)
        })
      }
      duration(rr) {
        return this._addCheck({
          kind: "duration",
          ...kr.errToObj(rr)
        })
      }
      regex(rr, Wr) {
        return this._addCheck({
          kind: "regex",
          regex: rr,
          ...kr.errToObj(Wr)
        })
      }
      includes(rr, Wr) {
        return this._addCheck({
          kind: "includes",
          value: rr,
          position: null === Wr || void 0 === Wr ? void 0 : Wr.position,
          ...kr.errToObj(null === Wr || void 0 === Wr ? void 0 : Wr.message)
        })
      }
      startsWith(rr, Wr) {
        return this._addCheck({
          kind: "startsWith",
          value: rr,
          ...kr.errToObj(Wr)
        })
      }
      endsWith(rr, Wr) {
        return this._addCheck({
          kind: "endsWith",
          value: rr,
          ...kr.errToObj(Wr)
        })
      }
      min(rr, Wr) {
        return this._addCheck({
          kind: "min",
          value: rr,
          ...kr.errToObj(Wr)
        })
      }
      max(rr, Wr) {
        return this._addCheck({
          kind: "max",
          value: rr,
          ...kr.errToObj(Wr)
        })
      }
      length(rr, Wr) {
        return this._addCheck({
          kind: "length",
          value: rr,
          ...kr.errToObj(Wr)
        })
      }
      nonempty(rr) {
        return this.min(1, kr.errToObj(rr))
      }
      trim() {
        return new oW({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new oW({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new oW({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((rr => "datetime" === rr.kind))
      }
      get isDate() {
        return !!this._def.checks.find((rr => "date" === rr.kind))
      }
      get isTime() {
        return !!this._def.checks.find((rr => "time" === rr.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((rr => "duration" === rr.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((rr => "email" === rr.kind))
      }
      get isURL() {
        return !!this._def.checks.find((rr => "url" === rr.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((rr => "emoji" === rr.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((rr => "uuid" === rr.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((rr => "nanoid" === rr.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((rr => "cuid" === rr.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((rr => "cuid2" === rr.kind))
      }
      get isULID() {
        return !!this._def.checks.find((rr => "ulid" === rr.kind))
      }
      get isIP() {
        return !!this._def.checks.find((rr => "ip" === rr.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((rr => "base64" === rr.kind))
      }
      get minLength() {
        let rr = null;
        for (const Wr of this._def.checks) "min" === Wr.kind && (null === rr || Wr.value > rr) && (rr = Wr.value);
        return rr
      }
      get maxLength() {
        let rr = null;
        for (const Wr of this._def.checks) "max" === Wr.kind && (null === rr || Wr.value < rr) && (rr = Wr.value);
        return rr
      }
    }

    function mW(rr, Wr) {
      const or = (rr.toString().split(".")[1] || "").length,
        mr = (Wr.toString().split(".")[1] || "").length,
        xr = or > mr ? or : mr;
      return parseInt(rr.toFixed(xr).replace(".", "")) % parseInt(Wr.toFixed(xr).replace(".", "")) / Math.pow(10, xr)
    }
    oW.create = rr => {
      var Wr;
      return new oW({
        checks: [],
        typeName: YW.ZodString,
        coerce: null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.coerce) && void 0 !== Wr && Wr,
        ...tr(rr)
      })
    };
    class xW extends er {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(rr) {
        this._def.coerce && (rr.data = Number(rr.data));
        if (this._getType(rr) !== Sr.number) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.number,
            received: Wr.parsedType
          }), lr
        }
        let Wr;
        const or = new Lr;
        for (const mr of this._def.checks)
          if ("int" === mr.kind) Rr.isInteger(rr.data) || (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
            code: Br.invalid_type,
            expected: "integer",
            received: "float",
            message: mr.message
          }), or.YG());
          else if ("min" === mr.kind) {
          (mr.inclusive ? rr.data < mr.value : rr.data <= mr.value) && (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
            code: Br.too_small,
            minimum: mr.value,
            type: "number",
            inclusive: mr.inclusive,
            exact: !1,
            message: mr.message
          }), or.YG())
        } else if ("max" === mr.kind) {
          (mr.inclusive ? rr.data > mr.value : rr.data >= mr.value) && (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
            code: Br.too_big,
            maximum: mr.value,
            type: "number",
            inclusive: mr.inclusive,
            exact: !1,
            message: mr.message
          }), or.YG())
        } else "multipleOf" === mr.kind ? 0 !== mW(rr.data, mr.value) && (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
          code: Br.not_multiple_of,
          multipleOf: mr.value,
          message: mr.message
        }), or.YG()) : "finite" === mr.kind ? Number.isFinite(rr.data) || (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
          code: Br.not_finite,
          message: mr.message
        }), or.YG()) : Rr.assertNever(mr);
        return {
          status: or.value,
          value: rr.data
        }
      }
      gte(rr, Wr) {
        return this.setLimit("min", rr, !0, kr.toString(Wr))
      }
      gt(rr, Wr) {
        return this.setLimit("min", rr, !1, kr.toString(Wr))
      }
      lte(rr, Wr) {
        return this.setLimit("max", rr, !0, kr.toString(Wr))
      }
      lt(rr, Wr) {
        return this.setLimit("max", rr, !1, kr.toString(Wr))
      }
      setLimit(rr, Wr, or, mr) {
        return new xW({
          ...this._def,
          checks: [...this._def.checks, {
            kind: rr,
            value: Wr,
            inclusive: or,
            message: kr.toString(mr)
          }]
        })
      }
      _addCheck(rr) {
        return new xW({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      int(rr) {
        return this._addCheck({
          kind: "int",
          message: kr.toString(rr)
        })
      }
      positive(rr) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: kr.toString(rr)
        })
      }
      negative(rr) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: kr.toString(rr)
        })
      }
      nonpositive(rr) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: kr.toString(rr)
        })
      }
      nonnegative(rr) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: kr.toString(rr)
        })
      }
      multipleOf(rr, Wr) {
        return this._addCheck({
          kind: "multipleOf",
          value: rr,
          message: kr.toString(Wr)
        })
      }
      finite(rr) {
        return this._addCheck({
          kind: "finite",
          message: kr.toString(rr)
        })
      }
      safe(rr) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: kr.toString(rr)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: kr.toString(rr)
        })
      }
      get minValue() {
        let rr = null;
        for (const Wr of this._def.checks) "min" === Wr.kind && (null === rr || Wr.value > rr) && (rr = Wr.value);
        return rr
      }
      get maxValue() {
        let rr = null;
        for (const Wr of this._def.checks) "max" === Wr.kind && (null === rr || Wr.value < rr) && (rr = Wr.value);
        return rr
      }
      get isInt() {
        return !!this._def.checks.find((rr => "int" === rr.kind || "multipleOf" === rr.kind && Rr.isInteger(rr.value)))
      }
      get isFinite() {
        let rr = null,
          Wr = null;
        for (const or of this._def.checks) {
          if ("finite" === or.kind || "int" === or.kind || "multipleOf" === or.kind) return !0;
          "min" === or.kind ? (null === Wr || or.value > Wr) && (Wr = or.value) : "max" === or.kind && (null === rr || or.value < rr) && (rr = or.value)
        }
        return Number.isFinite(Wr) && Number.isFinite(rr)
      }
    }
    xW.create = rr => new xW({
      checks: [],
      typeName: YW.ZodNumber,
      coerce: (null === rr || void 0 === rr ? void 0 : rr.coerce) || !1,
      ...tr(rr)
    });
    class VW extends er {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(rr) {
        this._def.coerce && (rr.data = BigInt(rr.data));
        if (this._getType(rr) !== Sr.bigint) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.bigint,
            received: Wr.parsedType
          }), lr
        }
        let Wr;
        const or = new Lr;
        for (const mr of this._def.checks)
          if ("min" === mr.kind) {
            (mr.inclusive ? rr.data < mr.value : rr.data <= mr.value) && (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
              code: Br.too_small,
              type: "bigint",
              minimum: mr.value,
              inclusive: mr.inclusive,
              message: mr.message
            }), or.YG())
          } else if ("max" === mr.kind) {
          (mr.inclusive ? rr.data > mr.value : rr.data >= mr.value) && (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
            code: Br.too_big,
            type: "bigint",
            maximum: mr.value,
            inclusive: mr.inclusive,
            message: mr.message
          }), or.YG())
        } else "multipleOf" === mr.kind ? rr.data % mr.value !== BigInt(0) && (Wr = this._getOrReturnCtx(rr, Wr), Kr(Wr, {
          code: Br.not_multiple_of,
          multipleOf: mr.value,
          message: mr.message
        }), or.YG()) : Rr.assertNever(mr);
        return {
          status: or.value,
          value: rr.data
        }
      }
      gte(rr, Wr) {
        return this.setLimit("min", rr, !0, kr.toString(Wr))
      }
      gt(rr, Wr) {
        return this.setLimit("min", rr, !1, kr.toString(Wr))
      }
      lte(rr, Wr) {
        return this.setLimit("max", rr, !0, kr.toString(Wr))
      }
      lt(rr, Wr) {
        return this.setLimit("max", rr, !1, kr.toString(Wr))
      }
      setLimit(rr, Wr, or, mr) {
        return new VW({
          ...this._def,
          checks: [...this._def.checks, {
            kind: rr,
            value: Wr,
            inclusive: or,
            message: kr.toString(mr)
          }]
        })
      }
      _addCheck(rr) {
        return new VW({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      positive(rr) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: kr.toString(rr)
        })
      }
      negative(rr) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: kr.toString(rr)
        })
      }
      nonpositive(rr) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: kr.toString(rr)
        })
      }
      nonnegative(rr) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: kr.toString(rr)
        })
      }
      multipleOf(rr, Wr) {
        return this._addCheck({
          kind: "multipleOf",
          value: rr,
          message: kr.toString(Wr)
        })
      }
      get minValue() {
        let rr = null;
        for (const Wr of this._def.checks) "min" === Wr.kind && (null === rr || Wr.value > rr) && (rr = Wr.value);
        return rr
      }
      get maxValue() {
        let rr = null;
        for (const Wr of this._def.checks) "max" === Wr.kind && (null === rr || Wr.value < rr) && (rr = Wr.value);
        return rr
      }
    }
    VW.create = rr => {
      var Wr;
      return new VW({
        checks: [],
        typeName: YW.ZodBigInt,
        coerce: null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.coerce) && void 0 !== Wr && Wr,
        ...tr(rr)
      })
    };
    class ZW extends er {
      _parse(rr) {
        this._def.coerce && (rr.data = Boolean(rr.data));
        if (this._getType(rr) !== Sr.boolean) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.boolean,
            received: Wr.parsedType
          }), lr
        }
        return Fr(rr.data)
      }
    }
    ZW.create = rr => new ZW({
      typeName: YW.ZodBoolean,
      coerce: (null === rr || void 0 === rr ? void 0 : rr.coerce) || !1,
      ...tr(rr)
    });
    class dW extends er {
      _parse(rr) {
        this._def.coerce && (rr.data = new Date(rr.data));
        if (this._getType(rr) !== Sr.date) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.date,
            received: Wr.parsedType
          }), lr
        }
        if (isNaN(rr.data.getTime())) {
          return Kr(this._getOrReturnCtx(rr), {
            code: Br.invalid_date
          }), lr
        }
        const Wr = new Lr;
        let or;
        for (const mr of this._def.checks) "min" === mr.kind ? rr.data.getTime() < mr.value && (or = this._getOrReturnCtx(rr, or), Kr(or, {
          code: Br.too_small,
          message: mr.message,
          inclusive: !0,
          exact: !1,
          minimum: mr.value,
          type: "date"
        }), Wr.YG()) : "max" === mr.kind ? rr.data.getTime() > mr.value && (or = this._getOrReturnCtx(rr, or), Kr(or, {
          code: Br.too_big,
          message: mr.message,
          inclusive: !0,
          exact: !1,
          maximum: mr.value,
          type: "date"
        }), Wr.YG()) : Rr.assertNever(mr);
        return {
          status: Wr.value,
          value: new Date(rr.data.getTime())
        }
      }
      _addCheck(rr) {
        return new dW({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      min(rr, Wr) {
        return this._addCheck({
          kind: "min",
          value: rr.getTime(),
          message: kr.toString(Wr)
        })
      }
      max(rr, Wr) {
        return this._addCheck({
          kind: "max",
          value: rr.getTime(),
          message: kr.toString(Wr)
        })
      }
      get minDate() {
        let rr = null;
        for (const Wr of this._def.checks) "min" === Wr.kind && (null === rr || Wr.value > rr) && (rr = Wr.value);
        return null != rr ? new Date(rr) : null
      }
      get maxDate() {
        let rr = null;
        for (const Wr of this._def.checks) "max" === Wr.kind && (null === rr || Wr.value < rr) && (rr = Wr.value);
        return null != rr ? new Date(rr) : null
      }
    }
    dW.create = rr => new dW({
      checks: [],
      coerce: (null === rr || void 0 === rr ? void 0 : rr.coerce) || !1,
      typeName: YW.ZodDate,
      ...tr(rr)
    });
    class RW extends er {
      _parse(rr) {
        if (this._getType(rr) !== Sr.symbol) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.symbol,
            received: Wr.parsedType
          }), lr
        }
        return Fr(rr.data)
      }
    }
    RW.create = rr => new RW({
      typeName: YW.ZodSymbol,
      ...tr(rr)
    });
    class gW extends er {
      _parse(rr) {
        if (this._getType(rr) !== Sr.undefined) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.undefined,
            received: Wr.parsedType
          }), lr
        }
        return Fr(rr.data)
      }
    }
    gW.create = rr => new gW({
      typeName: YW.ZodUndefined,
      ...tr(rr)
    });
    class XW extends er {
      _parse(rr) {
        if (this._getType(rr) !== Sr.null) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.null,
            received: Wr.parsedType
          }), lr
        }
        return Fr(rr.data)
      }
    }
    XW.create = rr => new XW({
      typeName: YW.ZodNull,
      ...tr(rr)
    });
    class nW extends er {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(rr) {
        return Fr(rr.data)
      }
    }
    nW.create = rr => new nW({
      typeName: YW.ZodAny,
      ...tr(rr)
    });
    class SW extends er {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(rr) {
        return Fr(rr.data)
      }
    }
    SW.create = rr => new SW({
      typeName: YW.ZodUnknown,
      ...tr(rr)
    });
    class EW extends er {
      _parse(rr) {
        const Wr = this._getOrReturnCtx(rr);
        return Kr(Wr, {
          code: Br.invalid_type,
          expected: Sr.never,
          received: Wr.parsedType
        }), lr
      }
    }
    EW.create = rr => new EW({
      typeName: YW.ZodNever,
      ...tr(rr)
    });
    class BW extends er {
      _parse(rr) {
        if (this._getType(rr) !== Sr.undefined) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.void,
            received: Wr.parsedType
          }), lr
        }
        return Fr(rr.data)
      }
    }
    BW.create = rr => new BW({
      typeName: YW.ZodVoid,
      ...tr(rr)
    });
    class NW extends er {
      _parse(rr) {
        const {
          ctx: Wr,
          status: or
        } = this._processInputParams(rr), mr = this._def;
        if (Wr.parsedType !== Sr.array) return Kr(Wr, {
          code: Br.invalid_type,
          expected: Sr.array,
          received: Wr.parsedType
        }), lr;
        if (null !== mr.exactLength) {
          const rr = Wr.data.length > mr.exactLength.value,
            xr = Wr.data.length < mr.exactLength.value;
          (rr || xr) && (Kr(Wr, {
            code: rr ? Br.too_big : Br.too_small,
            minimum: xr ? mr.exactLength.value : void 0,
            maximum: rr ? mr.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: mr.exactLength.message
          }), or.YG())
        }
        if (null !== mr.minLength && Wr.data.length < mr.minLength.value && (Kr(Wr, {
            code: Br.too_small,
            minimum: mr.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: mr.minLength.message
          }), or.YG()), null !== mr.maxLength && Wr.data.length > mr.maxLength.value && (Kr(Wr, {
            code: Br.too_big,
            maximum: mr.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: mr.maxLength.message
          }), or.YG()), Wr.common.async) return Promise.all([...Wr.data].map(((rr, or) => mr.type._parseAsync(new br(Wr, rr, Wr.path, or))))).then((rr => Lr.mergeArray(or, rr)));
        const xr = [...Wr.data].map(((rr, or) => mr.type._parseSync(new br(Wr, rr, Wr.path, or))));
        return Lr.mergeArray(or, xr)
      }
      get element() {
        return this._def.type
      }
      min(rr, Wr) {
        return new NW({
          ...this._def,
          minLength: {
            value: rr,
            message: kr.toString(Wr)
          }
        })
      }
      max(rr, Wr) {
        return new NW({
          ...this._def,
          maxLength: {
            value: rr,
            message: kr.toString(Wr)
          }
        })
      }
      length(rr, Wr) {
        return new NW({
          ...this._def,
          exactLength: {
            value: rr,
            message: kr.toString(Wr)
          }
        })
      }
      nonempty(rr) {
        return this.min(1, rr)
      }
    }

    function UW(rr) {
      if (rr instanceof zW) {
        const Wr = {};
        for (const or in rr.shape) {
          const mr = rr.shape[or];
          Wr[or] = GW.create(UW(mr))
        }
        return new zW({
          ...rr._def,
          shape: () => Wr
        })
      }
      return rr instanceof NW ? new NW({
        ...rr._def,
        type: UW(rr.element)
      }) : rr instanceof GW ? GW.create(UW(rr.unwrap())) : rr instanceof tW ? tW.create(UW(rr.unwrap())) : rr instanceof QW ? QW.create(rr.items.map((rr => UW(rr)))) : rr
    }
    NW.create = (rr, Wr) => new NW({
      type: rr,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: YW.ZodArray,
      ...tr(Wr)
    });
    class zW extends er {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const rr = this._def.shape(),
          Wr = Rr.objectKeys(rr);
        return this._cached = {
          shape: rr,
          keys: Wr
        }
      }
      _parse(rr) {
        if (this._getType(rr) !== Sr.object) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.object,
            received: Wr.parsedType
          }), lr
        }
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr), {
          shape: mr,
          keys: xr
        } = this._getCached(), Vr = [];
        if (!(this._def.catchall instanceof EW && "strip" === this._def.unknownKeys))
          for (const dr in or.data) xr.includes(dr) || Vr.push(dr);
        const Zr = [];
        for (const dr of xr) {
          const rr = mr[dr],
            Wr = or.data[dr];
          Zr.push({
            key: {
              status: "valid",
              value: dr
            },
            value: rr._parse(new br(or, Wr, or.path, dr)),
            alwaysSet: dr in or.data
          })
        }
        if (this._def.catchall instanceof EW) {
          const rr = this._def.unknownKeys;
          if ("passthrough" === rr)
            for (const Wr of Vr) Zr.push({
              key: {
                status: "valid",
                value: Wr
              },
              value: {
                status: "valid",
                value: or.data[Wr]
              }
            });
          else if ("strict" === rr) Vr.length > 0 && (Kr(or, {
            code: Br.unrecognized_keys,
            keys: Vr
          }), Wr.YG());
          else if ("strip" !== rr) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const rr = this._def.catchall;
          for (const Wr of Vr) {
            const mr = or.data[Wr];
            Zr.push({
              key: {
                status: "valid",
                value: Wr
              },
              value: rr._parse(new br(or, mr, or.path, Wr)),
              alwaysSet: Wr in or.data
            })
          }
        }
        return or.common.async ? Promise.resolve().then((async () => {
          const rr = [];
          for (const Wr of Zr) {
            const or = await Wr.key,
              mr = await Wr.value;
            rr.push({
              key: or,
              value: mr,
              alwaysSet: Wr.alwaysSet
            })
          }
          return rr
        })).then((rr => Lr.mergeObjectSync(Wr, rr))) : Lr.mergeObjectSync(Wr, Zr)
      }
      get shape() {
        return this._def.shape()
      }
      strict(rr) {
        return kr.errToObj, new zW({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== rr ? {
            errorMap: (Wr, or) => {
              var mr, xr, Vr, Zr;
              const dr = null !== (Vr = null === (xr = (mr = this._def).errorMap) || void 0 === xr ? void 0 : xr.call(mr, Wr, or).message) && void 0 !== Vr ? Vr : or.defaultError;
              return "unrecognized_keys" === Wr.code ? {
                message: null !== (Zr = kr.errToObj(rr).message) && void 0 !== Zr ? Zr : dr
              } : {
                message: dr
              }
            }
          } : {}
        })
      }
      strip() {
        return new zW({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new zW({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(rr) {
        return new zW({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...rr
          })
        })
      }
      merge(rr) {
        return new zW({
          unknownKeys: rr._def.unknownKeys,
          catchall: rr._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...rr._def.shape()
          }),
          typeName: YW.ZodObject
        })
      }
      setKey(rr, Wr) {
        return this.augment({
          [rr]: Wr
        })
      }
      catchall(rr) {
        return new zW({
          ...this._def,
          catchall: rr
        })
      }
      OE(rr) {
        const Wr = {};
        return Rr.objectKeys(rr).forEach((or => {
          rr[or] && this.shape[or] && (Wr[or] = this.shape[or])
        })), new zW({
          ...this._def,
          shape: () => Wr
        })
      }
      omit(rr) {
        const Wr = {};
        return Rr.objectKeys(this.shape).forEach((or => {
          rr[or] || (Wr[or] = this.shape[or])
        })), new zW({
          ...this._def,
          shape: () => Wr
        })
      }
      deepPartial() {
        return UW(this)
      }
      partial(rr) {
        const Wr = {};
        return Rr.objectKeys(this.shape).forEach((or => {
          const mr = this.shape[or];
          rr && !rr[or] ? Wr[or] = mr : Wr[or] = mr.optional()
        })), new zW({
          ...this._def,
          shape: () => Wr
        })
      }
      required(rr) {
        const Wr = {};
        return Rr.objectKeys(this.shape).forEach((or => {
          if (rr && !rr[or]) Wr[or] = this.shape[or];
          else {
            let rr = this.shape[or];
            for (; rr instanceof GW;) rr = rr._def.innerType;
            Wr[or] = rr
          }
        })), new zW({
          ...this._def,
          shape: () => Wr
        })
      }
      keyof() {
        return OW(Rr.objectKeys(this.shape))
      }
    }
    zW.create = (rr, Wr) => new zW({
      shape: () => rr,
      unknownKeys: "strip",
      catchall: EW.create(),
      typeName: YW.ZodObject,
      ...tr(Wr)
    }), zW.strictCreate = (rr, Wr) => new zW({
      shape: () => rr,
      unknownKeys: "strict",
      catchall: EW.create(),
      typeName: YW.ZodObject,
      ...tr(Wr)
    }), zW.lazycreate = (rr, Wr) => new zW({
      shape: rr,
      unknownKeys: "strip",
      catchall: EW.create(),
      typeName: YW.ZodObject,
      ...tr(Wr)
    });
    class DW extends er {
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr), or = this._def.options;
        if (Wr.common.async) return Promise.all(or.map((async rr => {
          const or = {
            ...Wr,
            common: {
              ...Wr.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await rr._parseAsync({
              data: Wr.data,
              path: Wr.path,
              parent: or
            }),
            ctx: or
          }
        }))).then((function(rr) {
          for (const Wr of rr)
            if ("valid" === Wr.result.status) return Wr.result;
          for (const mr of rr)
            if ("YG" === mr.result.status) return Wr.common.issues.push(...mr.ctx.common.issues), mr.result;
          const or = rr.map((rr => new Nr(rr.ctx.common.issues)));
          return Kr(Wr, {
            code: Br.invalid_union,
            unionErrors: or
          }), lr
        }));
        {
          let rr;
          const mr = [];
          for (const Vr of or) {
            const or = {
                ...Wr,
                common: {
                  ...Wr.common,
                  issues: []
                },
                parent: null
              },
              xr = Vr._parseSync({
                data: Wr.data,
                path: Wr.path,
                parent: or
              });
            if ("valid" === xr.status) return xr;
            "YG" !== xr.status || rr || (rr = {
              result: xr,
              ctx: or
            }), or.common.issues.length && mr.push(or.common.issues)
          }
          if (rr) return Wr.common.issues.push(...rr.ctx.common.issues), rr.result;
          const xr = mr.map((rr => new Nr(rr)));
          return Kr(Wr, {
            code: Br.invalid_union,
            unionErrors: xr
          }), lr
        }
      }
      get options() {
        return this._def.options
      }
    }
    DW.create = (rr, Wr) => new DW({
      options: rr,
      typeName: YW.ZodUnion,
      ...tr(Wr)
    });
    const pW = rr => rr instanceof fW ? pW(rr.schema) : rr instanceof bW ? pW(rr.innerType()) : rr instanceof wW ? [rr.value] : rr instanceof kW ? rr.options : rr instanceof hW ? Rr.objectValues(rr.enum) : rr instanceof eW ? pW(rr._def.innerType) : rr instanceof gW ? [void 0] : rr instanceof XW ? [null] : rr instanceof GW ? [void 0, ...pW(rr.unwrap())] : rr instanceof tW ? [null, ...pW(rr.unwrap())] : rr instanceof JW || rr instanceof HW ? pW(rr.unwrap()) : rr instanceof IW ? pW(rr._def.innerType) : [];
    class KW extends er {
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr);
        if (Wr.parsedType !== Sr.object) return Kr(Wr, {
          code: Br.invalid_type,
          expected: Sr.object,
          received: Wr.parsedType
        }), lr;
        const or = this.discriminator,
          mr = Wr.data[or],
          xr = this.optionsMap.get(mr);
        return xr ? Wr.common.async ? xr._parseAsync({
          data: Wr.data,
          path: Wr.path,
          parent: Wr
        }) : xr._parseSync({
          data: Wr.data,
          path: Wr.path,
          parent: Wr
        }) : (Kr(Wr, {
          code: Br.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [or]
        }), lr)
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
      static create(rr, Wr, or) {
        const mr = new Map;
        for (const xr of Wr) {
          const Wr = pW(xr.shape[rr]);
          if (!Wr.length) throw new Error(`A discriminator value for key \`${rr}\` could not be extracted from all schema options`);
          for (const or of Wr) {
            if (mr.has(or)) throw new Error(`Discriminator property ${String(rr)} has duplicate value ${String(or)}`);
            mr.set(or, xr)
          }
        }
        return new KW({
          typeName: YW.ZodDiscriminatedUnion,
          discriminator: rr,
          options: Wr,
          optionsMap: mr,
          ...tr(or)
        })
      }
    }

    function LW(rr, Wr) {
      const or = Er(rr),
        mr = Er(Wr);
      if (rr === Wr) return {
        valid: !0,
        data: rr
      };
      if (or === Sr.object && mr === Sr.object) {
        const or = Rr.objectKeys(Wr),
          mr = Rr.objectKeys(rr).filter((rr => -1 !== or.indexOf(rr))),
          xr = {
            ...rr,
            ...Wr
          };
        for (const Vr of mr) {
          const or = LW(rr[Vr], Wr[Vr]);
          if (!or.valid) return {
            valid: !1
          };
          xr[Vr] = or.data
        }
        return {
          valid: !0,
          data: xr
        }
      }
      if (or === Sr.array && mr === Sr.array) {
        if (rr.length !== Wr.length) return {
          valid: !1
        };
        const or = [];
        for (let mr = 0; mr < rr.length; mr++) {
          const xr = LW(rr[mr], Wr[mr]);
          if (!xr.valid) return {
            valid: !1
          };
          or.push(xr.data)
        }
        return {
          valid: !0,
          data: or
        }
      }
      return or === Sr.date && mr === Sr.date && +rr === +Wr ? {
        valid: !0,
        data: rr
      } : {
        valid: !1
      }
    }
    class lW extends er {
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr), mr = (rr, mr) => {
          if (ar(rr) || ar(mr)) return lr;
          const xr = LW(rr.value, mr.value);
          return xr.valid ? ((Cr(rr) || Cr(mr)) && Wr.YG(), {
            status: Wr.value,
            value: xr.data
          }) : (Kr(or, {
            code: Br.invalid_intersection_types
          }), lr)
        };
        return or.common.async ? Promise.all([this._def.left._parseAsync({
          data: or.data,
          path: or.path,
          parent: or
        }), this._def.right._parseAsync({
          data: or.data,
          path: or.path,
          parent: or
        })]).then((rr => {
          let [Wr, or] = rr;
          return mr(Wr, or)
        })) : mr(this._def.left._parseSync({
          data: or.data,
          path: or.path,
          parent: or
        }), this._def.right._parseSync({
          data: or.data,
          path: or.path,
          parent: or
        }))
      }
    }
    lW.create = (rr, Wr, or) => new lW({
      left: rr,
      right: Wr,
      typeName: YW.ZodIntersection,
      ...tr(or)
    });
    class QW extends er {
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr);
        if (or.parsedType !== Sr.array) return Kr(or, {
          code: Br.invalid_type,
          expected: Sr.array,
          received: or.parsedType
        }), lr;
        if (or.data.length < this._def.items.length) return Kr(or, {
          code: Br.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), lr;
        !this._def.rest && or.data.length > this._def.items.length && (Kr(or, {
          code: Br.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Wr.YG());
        const mr = [...or.data].map(((rr, Wr) => {
          const mr = this._def.items[Wr] || this._def.rest;
          return mr ? mr._parse(new br(or, rr, or.path, Wr)) : null
        })).filter((rr => !!rr));
        return or.common.async ? Promise.all(mr).then((rr => Lr.mergeArray(Wr, rr))) : Lr.mergeArray(Wr, mr)
      }
      get items() {
        return this._def.items
      }
      rest(rr) {
        return new QW({
          ...this._def,
          rest: rr
        })
      }
    }
    QW.create = (rr, Wr) => {
      if (!Array.isArray(rr)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new QW({
        items: rr,
        typeName: YW.ZodTuple,
        rest: null,
        ...tr(Wr)
      })
    };
    class FW extends er {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr);
        if (or.parsedType !== Sr.object) return Kr(or, {
          code: Br.invalid_type,
          expected: Sr.object,
          received: or.parsedType
        }), lr;
        const mr = [],
          xr = this._def.keyType,
          Vr = this._def.valueType;
        for (const Zr in or.data) mr.push({
          key: xr._parse(new br(or, Zr, or.path, Zr)),
          value: Vr._parse(new br(or, or.data[Zr], or.path, Zr)),
          alwaysSet: Zr in or.data
        });
        return or.common.async ? Lr.mergeObjectAsync(Wr, mr) : Lr.mergeObjectSync(Wr, mr)
      }
      get element() {
        return this._def.valueType
      }
      static create(rr, Wr, or) {
        return new FW(Wr instanceof er ? {
          keyType: rr,
          valueType: Wr,
          typeName: YW.ZodRecord,
          ...tr(or)
        } : {
          keyType: oW.create(),
          valueType: rr,
          typeName: YW.ZodRecord,
          ...tr(Wr)
        })
      }
    }
    class aW extends er {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr);
        if (or.parsedType !== Sr.map) return Kr(or, {
          code: Br.invalid_type,
          expected: Sr.map,
          received: or.parsedType
        }), lr;
        const mr = this._def.keyType,
          xr = this._def.valueType,
          Vr = [...or.data.entries()].map(((rr, Wr) => {
            let [Vr, Zr] = rr;
            return {
              key: mr._parse(new br(or, Vr, or.path, [Wr, "key"])),
              value: xr._parse(new br(or, Zr, or.path, [Wr, "value"]))
            }
          }));
        if (or.common.async) {
          const rr = new Map;
          return Promise.resolve().then((async () => {
            for (const or of Vr) {
              const mr = await or.key,
                xr = await or.value;
              if ("aborted" === mr.status || "aborted" === xr.status) return lr;
              "YG" !== mr.status && "YG" !== xr.status || Wr.YG(), rr.set(mr.value, xr.value)
            }
            return {
              status: Wr.value,
              value: rr
            }
          }))
        } {
          const rr = new Map;
          for (const or of Vr) {
            const mr = or.key,
              xr = or.value;
            if ("aborted" === mr.status || "aborted" === xr.status) return lr;
            "YG" !== mr.status && "YG" !== xr.status || Wr.YG(), rr.set(mr.value, xr.value)
          }
          return {
            status: Wr.value,
            value: rr
          }
        }
      }
    }
    aW.create = (rr, Wr, or) => new aW({
      valueType: Wr,
      keyType: rr,
      typeName: YW.ZodMap,
      ...tr(or)
    });
    class CW extends er {
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr);
        if (or.parsedType !== Sr.set) return Kr(or, {
          code: Br.invalid_type,
          expected: Sr.set,
          received: or.parsedType
        }), lr;
        const mr = this._def;
        null !== mr.minSize && or.data.size < mr.minSize.value && (Kr(or, {
          code: Br.too_small,
          minimum: mr.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: mr.minSize.message
        }), Wr.YG()), null !== mr.maxSize && or.data.size > mr.maxSize.value && (Kr(or, {
          code: Br.too_big,
          maximum: mr.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: mr.maxSize.message
        }), Wr.YG());
        const xr = this._def.valueType;

        function Vr(rr) {
          const or = new Set;
          for (const mr of rr) {
            if ("aborted" === mr.status) return lr;
            "YG" === mr.status && Wr.YG(), or.add(mr.value)
          }
          return {
            status: Wr.value,
            value: or
          }
        }
        const Zr = [...or.data.values()].map(((rr, Wr) => xr._parse(new br(or, rr, or.path, Wr))));
        return or.common.async ? Promise.all(Zr).then((rr => Vr(rr))) : Vr(Zr)
      }
      min(rr, Wr) {
        return new CW({
          ...this._def,
          minSize: {
            value: rr,
            message: kr.toString(Wr)
          }
        })
      }
      max(rr, Wr) {
        return new CW({
          ...this._def,
          maxSize: {
            value: rr,
            message: kr.toString(Wr)
          }
        })
      }
      size(rr, Wr) {
        return this.min(rr, Wr).max(rr, Wr)
      }
      nonempty(rr) {
        return this.min(1, rr)
      }
    }
    CW.create = (rr, Wr) => new CW({
      valueType: rr,
      minSize: null,
      maxSize: null,
      typeName: YW.ZodSet,
      ...tr(Wr)
    });
    class AW extends er {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr);
        if (Wr.parsedType !== Sr.function) return Kr(Wr, {
          code: Br.invalid_type,
          expected: Sr.function,
          received: Wr.parsedType
        }), lr;

        function or(rr, or) {
          return pr({
            data: rr,
            path: Wr.path,
            errorMaps: [Wr.common.contextualErrorMap, Wr.schemaErrorMap, Dr(), Ur].filter((rr => !!rr)),
            issueData: {
              code: Br.invalid_arguments,
              argumentsError: or
            }
          })
        }

        function mr(rr, or) {
          return pr({
            data: rr,
            path: Wr.path,
            errorMaps: [Wr.common.contextualErrorMap, Wr.schemaErrorMap, Dr(), Ur].filter((rr => !!rr)),
            issueData: {
              code: Br.invalid_return_type,
              returnTypeError: or
            }
          })
        }
        const xr = {
            errorMap: Wr.common.contextualErrorMap
          },
          Vr = Wr.data;
        if (this._def.returns instanceof cW) {
          const rr = this;
          return Fr((async function() {
            for (var Wr = arguments.length, Zr = new Array(Wr), dr = 0; dr < Wr; dr++) Zr[dr] = arguments[dr];
            const Rr = new Nr([]),
              gr = await rr._def.args.parseAsync(Zr, xr).catch((rr => {
                throw Rr.addIssue(or(Zr, rr)), Rr
              })),
              Xr = await Reflect.apply(Vr, this, gr);
            return await rr._def.returns._def.type.parseAsync(Xr, xr).catch((rr => {
              throw Rr.addIssue(mr(Xr, rr)), Rr
            }))
          }))
        } {
          const rr = this;
          return Fr((function() {
            for (var Wr = arguments.length, Zr = new Array(Wr), dr = 0; dr < Wr; dr++) Zr[dr] = arguments[dr];
            const Rr = rr._def.args.safeParse(Zr, xr);
            if (!Rr.success) throw new Nr([or(Zr, Rr.error)]);
            const gr = Reflect.apply(Vr, this, Rr.data),
              Xr = rr._def.returns.safeParse(gr, xr);
            if (!Xr.success) throw new Nr([mr(gr, Xr.error)]);
            return Xr.data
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
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return new AW({
          ...this._def,
          args: QW.create(Wr).rest(SW.create())
        })
      }
      returns(rr) {
        return new AW({
          ...this._def,
          returns: rr
        })
      }
      implement(rr) {
        return this.parse(rr)
      }
      strictImplement(rr) {
        return this.parse(rr)
      }
      static create(rr, Wr, or) {
        return new AW({
          args: rr || QW.create([]).rest(SW.create()),
          returns: Wr || SW.create(),
          typeName: YW.ZodFunction,
          ...tr(or)
        })
      }
    }
    class fW extends er {
      get schema() {
        return this._def.getter()
      }
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr);
        return this._def.getter()._parse({
          data: Wr.data,
          path: Wr.path,
          parent: Wr
        })
      }
    }
    fW.create = (rr, Wr) => new fW({
      getter: rr,
      typeName: YW.ZodLazy,
      ...tr(Wr)
    });
    class wW extends er {
      _parse(rr) {
        if (rr.data !== this._def.value) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            received: Wr.data,
            code: Br.invalid_literal,
            expected: this._def.value
          }), lr
        }
        return {
          status: "valid",
          value: rr.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function OW(rr, Wr) {
      return new kW({
        values: rr,
        typeName: YW.ZodEnum,
        ...tr(Wr)
      })
    }
    wW.create = (rr, Wr) => new wW({
      value: rr,
      typeName: YW.ZodLiteral,
      ...tr(Wr)
    });
    class kW extends er {
      constructor() {
        super(...arguments), hr.set(this, void 0)
      }
      _parse(rr) {
        if ("string" !== typeof rr.data) {
          const Wr = this._getOrReturnCtx(rr),
            or = this._def.values;
          return Kr(Wr, {
            expected: Rr.joinValues(or),
            received: Wr.parsedType,
            code: Br.invalid_type
          }), lr
        }
        if (wr(this, hr) || Or(this, hr, new Set(this._def.values)), !wr(this, hr).has(rr.data)) {
          const Wr = this._getOrReturnCtx(rr),
            or = this._def.values;
          return Kr(Wr, {
            received: Wr.data,
            code: Br.invalid_enum_value,
            options: or
          }), lr
        }
        return Fr(rr.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const rr = {};
        for (const Wr of this._def.values) rr[Wr] = Wr;
        return rr
      }
      get Values() {
        const rr = {};
        for (const Wr of this._def.values) rr[Wr] = Wr;
        return rr
      }
      get Enum() {
        const rr = {};
        for (const Wr of this._def.values) rr[Wr] = Wr;
        return rr
      }
      extract(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return kW.create(rr, {
          ...this._def,
          ...Wr
        })
      }
      exclude(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return kW.create(this.options.filter((Wr => !rr.includes(Wr))), {
          ...this._def,
          ...Wr
        })
      }
    }
    hr = new WeakMap, kW.create = OW;
    class hW extends er {
      constructor() {
        super(...arguments), cr.set(this, void 0)
      }
      _parse(rr) {
        const Wr = Rr.getValidEnumValues(this._def.values),
          or = this._getOrReturnCtx(rr);
        if (or.parsedType !== Sr.string && or.parsedType !== Sr.number) {
          const rr = Rr.objectValues(Wr);
          return Kr(or, {
            expected: Rr.joinValues(rr),
            received: or.parsedType,
            code: Br.invalid_type
          }), lr
        }
        if (wr(this, cr) || Or(this, cr, new Set(Rr.getValidEnumValues(this._def.values))), !wr(this, cr).has(rr.data)) {
          const rr = Rr.objectValues(Wr);
          return Kr(or, {
            received: or.data,
            code: Br.invalid_enum_value,
            options: rr
          }), lr
        }
        return Fr(rr.data)
      }
      get enum() {
        return this._def.values
      }
    }
    cr = new WeakMap, hW.create = (rr, Wr) => new hW({
      values: rr,
      typeName: YW.ZodNativeEnum,
      ...tr(Wr)
    });
    class cW extends er {
      unwrap() {
        return this._def.type
      }
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr);
        if (Wr.parsedType !== Sr.promise && !1 === Wr.common.async) return Kr(Wr, {
          code: Br.invalid_type,
          expected: Sr.promise,
          received: Wr.parsedType
        }), lr;
        const or = Wr.parsedType === Sr.promise ? Wr.data : Promise.resolve(Wr.data);
        return Fr(or.then((rr => this._def.type.parseAsync(rr, {
          path: Wr.path,
          errorMap: Wr.common.contextualErrorMap
        }))))
      }
    }
    cW.create = (rr, Wr) => new cW({
      type: rr,
      typeName: YW.ZodPromise,
      ...tr(Wr)
    });
    class bW extends er {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === YW.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr), mr = this._def.effect || null, xr = {
          addIssue: rr => {
            Kr(or, rr), rr.fatal ? Wr.abort() : Wr.YG()
          },
          get path() {
            return or.path
          }
        };
        if (xr.addIssue = xr.addIssue.bind(xr), "preprocess" === mr.type) {
          const rr = mr.transform(or.data, xr);
          if (or.common.async) return Promise.resolve(rr).then((async rr => {
            if ("aborted" === Wr.value) return lr;
            const mr = await this._def.schema._parseAsync({
              data: rr,
              path: or.path,
              parent: or
            });
            return "aborted" === mr.status ? lr : "YG" === mr.status || "YG" === Wr.value ? Qr(mr.value) : mr
          }));
          {
            if ("aborted" === Wr.value) return lr;
            const mr = this._def.schema._parseSync({
              data: rr,
              path: or.path,
              parent: or
            });
            return "aborted" === mr.status ? lr : "YG" === mr.status || "YG" === Wr.value ? Qr(mr.value) : mr
          }
        }
        if ("refinement" === mr.type) {
          const rr = rr => {
            const Wr = mr.refinement(rr, xr);
            if (or.common.async) return Promise.resolve(Wr);
            if (Wr instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return rr
          };
          if (!1 === or.common.async) {
            const mr = this._def.schema._parseSync({
              data: or.data,
              path: or.path,
              parent: or
            });
            return "aborted" === mr.status ? lr : ("YG" === mr.status && Wr.YG(), rr(mr.value), {
              status: Wr.value,
              value: mr.value
            })
          }
          return this._def.schema._parseAsync({
            data: or.data,
            path: or.path,
            parent: or
          }).then((or => "aborted" === or.status ? lr : ("YG" === or.status && Wr.YG(), rr(or.value).then((() => ({
            status: Wr.value,
            value: or.value
          }))))))
        }
        if ("transform" === mr.type) {
          if (!1 === or.common.async) {
            const rr = this._def.schema._parseSync({
              data: or.data,
              path: or.path,
              parent: or
            });
            if (!Ar(rr)) return rr;
            const Vr = mr.transform(rr.value, xr);
            if (Vr instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Wr.value,
              value: Vr
            }
          }
          return this._def.schema._parseAsync({
            data: or.data,
            path: or.path,
            parent: or
          }).then((rr => Ar(rr) ? Promise.resolve(mr.transform(rr.value, xr)).then((rr => ({
            status: Wr.value,
            value: rr
          }))) : rr))
        }
        Rr.assertNever(mr)
      }
    }
    bW.create = (rr, Wr, or) => new bW({
      schema: rr,
      typeName: YW.ZodEffects,
      effect: Wr,
      ...tr(or)
    }), bW.createWithPreprocess = (rr, Wr, or) => new bW({
      schema: Wr,
      effect: {
        type: "preprocess",
        transform: rr
      },
      typeName: YW.ZodEffects,
      ...tr(or)
    });
    class GW extends er {
      _parse(rr) {
        return this._getType(rr) === Sr.undefined ? Fr(void 0) : this._def.innerType._parse(rr)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    GW.create = (rr, Wr) => new GW({
      innerType: rr,
      typeName: YW.ZodOptional,
      ...tr(Wr)
    });
    class tW extends er {
      _parse(rr) {
        return this._getType(rr) === Sr.null ? Fr(null) : this._def.innerType._parse(rr)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    tW.create = (rr, Wr) => new tW({
      innerType: rr,
      typeName: YW.ZodNullable,
      ...tr(Wr)
    });
    class eW extends er {
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr);
        let or = Wr.data;
        return Wr.parsedType === Sr.undefined && (or = this._def.defaultValue()), this._def.innerType._parse({
          data: or,
          path: Wr.path,
          parent: Wr
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    eW.create = (rr, Wr) => new eW({
      innerType: rr,
      typeName: YW.ZodDefault,
      defaultValue: "function" === typeof Wr.default ? Wr.default : () => Wr.default,
      ...tr(Wr)
    });
    class IW extends er {
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr), or = {
          ...Wr,
          common: {
            ...Wr.common,
            issues: []
          }
        }, mr = this._def.innerType._parse({
          data: or.data,
          path: or.path,
          parent: {
            ...or
          }
        });
        return fr(mr) ? mr.then((rr => ({
          status: "valid",
          value: "valid" === rr.status ? rr.value : this._def.catchValue({
            get error() {
              return new Nr(or.common.issues)
            },
            input: or.data
          })
        }))) : {
          status: "valid",
          value: "valid" === mr.status ? mr.value : this._def.catchValue({
            get error() {
              return new Nr(or.common.issues)
            },
            input: or.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    IW.create = (rr, Wr) => new IW({
      innerType: rr,
      typeName: YW.ZodCatch,
      catchValue: "function" === typeof Wr.catch ? Wr.catch : () => Wr.catch,
      ...tr(Wr)
    });
    class vW extends er {
      _parse(rr) {
        if (this._getType(rr) !== Sr.nan) {
          const Wr = this._getOrReturnCtx(rr);
          return Kr(Wr, {
            code: Br.invalid_type,
            expected: Sr.nan,
            received: Wr.parsedType
          }), lr
        }
        return {
          status: "valid",
          value: rr.data
        }
      }
    }
    vW.create = rr => new vW({
      typeName: YW.ZodNaN,
      ...tr(rr)
    });
    const MW = Symbol("zod_brand");
    class JW extends er {
      _parse(rr) {
        const {
          ctx: Wr
        } = this._processInputParams(rr), or = Wr.data;
        return this._def.type._parse({
          data: or,
          path: Wr.path,
          parent: Wr
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class qW extends er {
      _parse(rr) {
        const {
          status: Wr,
          ctx: or
        } = this._processInputParams(rr);
        if (or.common.async) {
          return (async () => {
            const rr = await this._def.in._parseAsync({
              data: or.data,
              path: or.path,
              parent: or
            });
            return "aborted" === rr.status ? lr : "YG" === rr.status ? (Wr.YG(), Qr(rr.value)) : this._def.out._parseAsync({
              data: rr.value,
              path: or.path,
              parent: or
            })
          })()
        } {
          const rr = this._def.in._parseSync({
            data: or.data,
            path: or.path,
            parent: or
          });
          return "aborted" === rr.status ? lr : "YG" === rr.status ? (Wr.YG(), {
            status: "YG",
            value: rr.value
          }) : this._def.out._parseSync({
            data: rr.value,
            path: or.path,
            parent: or
          })
        }
      }
      static create(rr, Wr) {
        return new qW({
          in: rr,
          out: Wr,
          typeName: YW.ZodPipeline
        })
      }
    }
    class HW extends er {
      _parse(rr) {
        const Wr = this._def.innerType._parse(rr),
          or = rr => (Ar(rr) && (rr.value = Object.freeze(rr.value)), rr);
        return fr(Wr) ? Wr.then((rr => or(rr))) : or(Wr)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function uW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        or = arguments.length > 2 ? arguments[2] : void 0;
      return rr ? nW.create().superRefine(((mr, xr) => {
        var Vr, Zr;
        if (!rr(mr)) {
          const rr = "function" === typeof Wr ? Wr(mr) : "string" === typeof Wr ? {
              message: Wr
            } : Wr,
            dr = null === (Zr = null !== (Vr = rr.fatal) && void 0 !== Vr ? Vr : or) || void 0 === Zr || Zr,
            Rr = "string" === typeof rr ? {
              message: rr
            } : rr;
          xr.addIssue({
            code: "custom",
            ...Rr,
            fatal: dr
          })
        }
      })) : nW.create()
    }
    HW.create = (rr, Wr) => new HW({
      innerType: rr,
      typeName: YW.ZodReadonly,
      ...tr(Wr)
    });
    const TW = {
      object: zW.lazycreate
    };
    var YW;
    ! function(rr) {
      rr.ZodString = "ZodString", rr.ZodNumber = "ZodNumber", rr.ZodNaN = "ZodNaN", rr.ZodBigInt = "ZodBigInt", rr.ZodBoolean = "ZodBoolean", rr.ZodDate = "ZodDate", rr.ZodSymbol = "ZodSymbol", rr.ZodUndefined = "ZodUndefined", rr.ZodNull = "ZodNull", rr.ZodAny = "ZodAny", rr.ZodUnknown = "ZodUnknown", rr.ZodNever = "ZodNever", rr.ZodVoid = "ZodVoid", rr.ZodArray = "ZodArray", rr.ZodObject = "ZodObject", rr.ZodUnion = "ZodUnion", rr.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", rr.ZodIntersection = "ZodIntersection", rr.ZodTuple = "ZodTuple", rr.ZodRecord = "ZodRecord", rr.ZodMap = "ZodMap", rr.ZodSet = "ZodSet", rr.ZodFunction = "ZodFunction", rr.ZodLazy = "ZodLazy", rr.ZodLiteral = "ZodLiteral", rr.ZodEnum = "ZodEnum", rr.ZodEffects = "ZodEffects", rr.ZodNativeEnum = "ZodNativeEnum", rr.ZodOptional = "ZodOptional", rr.ZodNullable = "ZodNullable", rr.ZodDefault = "ZodDefault", rr.ZodCatch = "ZodCatch", rr.ZodPromise = "ZodPromise", rr.ZodBranded = "ZodBranded", rr.ZodPipeline = "ZodPipeline", rr.ZodReadonly = "ZodReadonly"
    }(YW || (YW = {}));
    const sW = oW.create,
      yW = xW.create,
      iW = vW.create,
      PW = VW.create,
      jW = ZW.create,
      ro = dW.create,
      Wo = RW.create,
      oo = gW.create,
      mo = XW.create,
      xo = nW.create,
      Vo = SW.create,
      Zo = EW.create,
      Ro = BW.create,
      go = NW.create,
      Xo = zW.create,
      no = zW.strictCreate,
      So = DW.create,
      Eo = KW.create,
      Bo = lW.create,
      No = QW.create,
      Uo = FW.create,
      zo = aW.create,
      Do = CW.create,
      po = AW.create,
      Ko = fW.create,
      Lo = wW.create,
      Qo = kW.create,
      Fo = hW.create,
      ao = cW.create,
      Co = bW.create,
      Ao = GW.create,
      fo = tW.create,
      wo = bW.createWithPreprocess,
      Oo = qW.create,
      ko = {
        string: rr => oW.create({
          ...rr,
          coerce: !0
        }),
        number: rr => xW.create({
          ...rr,
          coerce: !0
        }),
        boolean: rr => ZW.create({
          ...rr,
          coerce: !0
        }),
        bigint: rr => VW.create({
          ...rr,
          coerce: !0
        }),
        date: rr => dW.create({
          ...rr,
          coerce: !0
        })
      },
      ho = lr;
    var co, bo = Object.freeze({
        __proto__: null,
        defaultErrorMap: Ur,
        setErrorMap: function(rr) {
          zr = rr
        },
        getErrorMap: Dr,
        makeIssue: pr,
        EMPTY_PATH: [],
        addIssueToContext: Kr,
        ParseStatus: Lr,
        INVALID: lr,
        DIRTY: Qr,
        OK: Fr,
        isAborted: ar,
        isDirty: Cr,
        isValid: Ar,
        isAsync: fr,
        get util() {
          return Rr
        },
        get objectUtil() {
          return gr
        },
        ZodParsedType: Sr,
        getParsedType: Er,
        ZodType: er,
        datetimeRegex: rW,
        ZodString: oW,
        ZodNumber: xW,
        ZodBigInt: VW,
        ZodBoolean: ZW,
        ZodDate: dW,
        ZodSymbol: RW,
        ZodUndefined: gW,
        ZodNull: XW,
        ZodAny: nW,
        ZodUnknown: SW,
        ZodNever: EW,
        ZodVoid: BW,
        ZodArray: NW,
        ZodObject: zW,
        ZodUnion: DW,
        ZodDiscriminatedUnion: KW,
        ZodIntersection: lW,
        ZodTuple: QW,
        ZodRecord: FW,
        ZodMap: aW,
        ZodSet: CW,
        ZodFunction: AW,
        ZodLazy: fW,
        ZodLiteral: wW,
        ZodEnum: kW,
        ZodNativeEnum: hW,
        ZodPromise: cW,
        ZodEffects: bW,
        ZodTransformer: bW,
        ZodOptional: GW,
        ZodNullable: tW,
        ZodDefault: eW,
        ZodCatch: IW,
        ZodNaN: vW,
        BRAND: MW,
        ZodBranded: JW,
        ZodPipeline: qW,
        ZodReadonly: HW,
        custom: uW,
        Schema: er,
        ZodSchema: er,
        late: TW,
        get ZodFirstPartyTypeKind() {
          return YW
        },
        coerce: ko,
        any: xo,
        array: go,
        bigint: PW,
        boolean: jW,
        date: ro,
        discriminatedUnion: Eo,
        effect: Co,
        enum: Qo,
        function: po,
        instanceof: function(rr) {
          return uW((Wr => Wr instanceof rr), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${rr.name}`
          })
        },
        intersection: Bo,
        lazy: Ko,
        literal: Lo,
        map: zo,
        nan: iW,
        nativeEnum: Fo,
        never: Zo,
        null: mo,
        nullable: fo,
        number: yW,
        object: Xo,
        oboolean: () => jW().optional(),
        onumber: () => yW().optional(),
        optional: Ao,
        ostring: () => sW().optional(),
        pipeline: Oo,
        preprocess: wo,
        promise: ao,
        record: Uo,
        set: Do,
        strictObject: no,
        string: sW,
        symbol: Wo,
        transformer: Co,
        tuple: No,
        undefined: oo,
        union: So,
        unknown: Vo,
        void: Ro,
        NEVER: ho,
        ZodIssueCode: Br,
        quotelessJson: rr => JSON.stringify(rr, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Nr
      }),
      Go = {
        exports: {}
      };
    var to = (co || (co = 1, function(rr) {
        var Wr = function(rr) {
          var or = 1e7,
            mr = 9007199254740992,
            xr = Sr(mr),
            Vr = "0123456789abcdefghijklmnopqrstuvwxyz",
            Zr = "function" === typeof BigInt;

          function dr(rr, Wr, or, mr) {
            return "undefined" === typeof rr ? dr[0] : "undefined" === typeof Wr || 10 === +Wr && !or ? ir(rr) : ur(rr, Wr, or, mr)
          }

          function Rr(rr, Wr) {
            this.value = rr, this.sign = Wr, this.isSmall = !1
          }

          function gr(rr) {
            this.value = rr, this.sign = rr < 0, this.isSmall = !0
          }

          function Xr(rr) {
            this.value = rr
          }

          function nr(rr) {
            return -mr < rr && rr < mr
          }

          function Sr(rr) {
            return rr < 1e7 ? [rr] : rr < 1e14 ? [rr % 1e7, Math.floor(rr / 1e7)] : [rr % 1e7, Math.floor(rr / 1e7) % 1e7, Math.floor(rr / 1e14)]
          }

          function Er(rr) {
            Br(rr);
            var Wr = rr.length;
            if (Wr < 4 && Or(rr, xr) < 0) switch (Wr) {
              case 0:
                return 0;
              case 1:
                return rr[0];
              case 2:
                return rr[0] + rr[1] * or;
              default:
                return rr[0] + (rr[1] + rr[2] * or) * or
            }
            return rr
          }

          function Br(rr) {
            for (var Wr = rr.length; 0 === rr[--Wr];);
            rr.length = Wr + 1
          }

          function Nr(rr) {
            for (var Wr = new Array(rr), or = -1; ++or < rr;) Wr[or] = 0;
            return Wr
          }

          function Ur(rr) {
            return rr > 0 ? Math.floor(rr) : Math.ceil(rr)
          }

          function zr(rr, Wr) {
            var mr, xr, Vr = rr.length,
              Zr = Wr.length,
              dr = new Array(Vr),
              Rr = 0,
              gr = or;
            for (xr = 0; xr < Zr; xr++) Rr = (mr = rr[xr] + Wr[xr] + Rr) >= gr ? 1 : 0, dr[xr] = mr - Rr * gr;
            for (; xr < Vr;) Rr = (mr = rr[xr] + Rr) === gr ? 1 : 0, dr[xr++] = mr - Rr * gr;
            return Rr > 0 && dr.push(Rr), dr
          }

          function Dr(rr, Wr) {
            return rr.length >= Wr.length ? zr(rr, Wr) : zr(Wr, rr)
          }

          function pr(rr, Wr) {
            var mr, xr, Vr = rr.length,
              Zr = new Array(Vr),
              dr = or;
            for (xr = 0; xr < Vr; xr++) mr = rr[xr] - dr + Wr, Wr = Math.floor(mr / dr), Zr[xr] = mr - Wr * dr, Wr += 1;
            for (; Wr > 0;) Zr[xr++] = Wr % dr, Wr = Math.floor(Wr / dr);
            return Zr
          }

          function Kr(rr, Wr) {
            var mr, xr, Vr = rr.length,
              Zr = Wr.length,
              dr = new Array(Vr),
              Rr = 0,
              gr = or;
            for (mr = 0; mr < Zr; mr++)(xr = rr[mr] - Rr - Wr[mr]) < 0 ? (xr += gr, Rr = 1) : Rr = 0, dr[mr] = xr;
            for (mr = Zr; mr < Vr; mr++) {
              if (!((xr = rr[mr] - Rr) < 0)) {
                dr[mr++] = xr;
                break
              }
              xr += gr, dr[mr] = xr
            }
            for (; mr < Vr; mr++) dr[mr] = rr[mr];
            return Br(dr), dr
          }

          function Lr(rr, Wr, mr) {
            var xr, Vr, Zr = rr.length,
              dr = new Array(Zr),
              Xr = -Wr,
              nr = or;
            for (xr = 0; xr < Zr; xr++) Vr = rr[xr] + Xr, Xr = Math.floor(Vr / nr), Vr %= nr, dr[xr] = Vr < 0 ? Vr + nr : Vr;
            return "number" === typeof(dr = Er(dr)) ? (mr && (dr = -dr), new gr(dr)) : new Rr(dr, mr)
          }

          function lr(rr, Wr) {
            var mr, xr, Vr, Zr, dr = rr.length,
              Rr = Wr.length,
              gr = Nr(dr + Rr),
              Xr = or;
            for (Vr = 0; Vr < dr; ++Vr) {
              Zr = rr[Vr];
              for (var nr = 0; nr < Rr; ++nr) mr = Zr * Wr[nr] + gr[Vr + nr], xr = Math.floor(mr / Xr), gr[Vr + nr] = mr - xr * Xr, gr[Vr + nr + 1] += xr
            }
            return Br(gr), gr
          }

          function Qr(rr, Wr) {
            var mr, xr, Vr = rr.length,
              Zr = new Array(Vr),
              dr = or,
              Rr = 0;
            for (xr = 0; xr < Vr; xr++) mr = rr[xr] * Wr + Rr, Rr = Math.floor(mr / dr), Zr[xr] = mr - Rr * dr;
            for (; Rr > 0;) Zr[xr++] = Rr % dr, Rr = Math.floor(Rr / dr);
            return Zr
          }

          function Fr(rr, Wr) {
            for (var or = []; Wr-- > 0;) or.push(0);
            return or.concat(rr)
          }

          function ar(rr, Wr) {
            var or = Math.max(rr.length, Wr.length);
            if (or <= 30) return lr(rr, Wr);
            or = Math.ceil(or / 2);
            var mr = rr.slice(or),
              xr = rr.slice(0, or),
              Vr = Wr.slice(or),
              Zr = Wr.slice(0, or),
              dr = ar(xr, Zr),
              Rr = ar(mr, Vr),
              gr = ar(Dr(xr, mr), Dr(Zr, Vr)),
              Xr = Dr(Dr(dr, Fr(Kr(Kr(gr, dr), Rr), or)), Fr(Rr, 2 * or));
            return Br(Xr), Xr
          }

          function Cr(rr, Wr, mr) {
            return new Rr(rr < or ? Qr(Wr, rr) : lr(Wr, Sr(rr)), mr)
          }

          function Ar(rr) {
            var Wr, mr, xr, Vr, Zr = rr.length,
              dr = Nr(Zr + Zr),
              Rr = or;
            for (xr = 0; xr < Zr; xr++) {
              mr = 0 - (Vr = rr[xr]) * Vr;
              for (var gr = xr; gr < Zr; gr++) Wr = Vr * rr[gr] * 2 + dr[xr + gr] + mr, mr = Math.floor(Wr / Rr), dr[xr + gr] = Wr - mr * Rr;
              dr[xr + Zr] = mr
            }
            return Br(dr), dr
          }

          function fr(rr, Wr) {
            var mr, xr, Vr, Zr, dr = rr.length,
              Rr = Nr(dr),
              gr = or;
            for (Vr = 0, mr = dr - 1; mr >= 0; --mr) Vr = (Zr = Vr * gr + rr[mr]) - (xr = Ur(Zr / Wr)) * Wr, Rr[mr] = 0 | xr;
            return [Rr, 0 | Vr]
          }

          function wr(rr, Wr) {
            var mr, xr = ir(Wr);
            if (Zr) return [new Xr(rr.value / xr.value), new Xr(rr.value % xr.value)];
            var Vr, nr = rr.value,
              zr = xr.value;
            if (0 === zr) throw new Error("Cannot divide by zero");
            if (rr.isSmall) return xr.isSmall ? [new gr(Ur(nr / zr)), new gr(nr % zr)] : [dr[0], rr];
            if (xr.isSmall) {
              if (1 === zr) return [rr, dr[0]];
              if (-1 == zr) return [rr.VE(), dr[0]];
              var Dr = Math.abs(zr);
              if (Dr < or) {
                Vr = Er((mr = fr(nr, Dr))[0]);
                var pr = mr[1];
                return rr.sign && (pr = -pr), "number" === typeof Vr ? (rr.sign !== xr.sign && (Vr = -Vr), [new gr(Vr), new gr(pr)]) : [new Rr(Vr, rr.sign !== xr.sign), new gr(pr)]
              }
              zr = Sr(Dr)
            }
            var Lr = Or(nr, zr);
            if (-1 === Lr) return [dr[0], rr];
            if (0 === Lr) return [dr[rr.sign === xr.sign ? 1 : -1], dr[0]];
            mr = nr.length + zr.length <= 200 ? function(rr, Wr) {
              var mr, xr, Vr, Zr, dr, Rr, gr, Xr = rr.length,
                nr = Wr.length,
                Sr = or,
                Br = Nr(Wr.length),
                Ur = Wr[nr - 1],
                zr = Math.ceil(Sr / (2 * Ur)),
                Dr = Qr(rr, zr),
                pr = Qr(Wr, zr);
              for (Dr.length <= Xr && Dr.push(0), pr.push(0), Ur = pr[nr - 1], xr = Xr - nr; xr >= 0; xr--) {
                for (mr = Sr - 1, Dr[xr + nr] !== Ur && (mr = Math.floor((Dr[xr + nr] * Sr + Dr[xr + nr - 1]) / Ur)), Vr = 0, Zr = 0, Rr = pr.length, dr = 0; dr < Rr; dr++) Vr += mr * pr[dr], gr = Math.floor(Vr / Sr), Zr += Dr[xr + dr] - (Vr - gr * Sr), Vr = gr, Zr < 0 ? (Dr[xr + dr] = Zr + Sr, Zr = -1) : (Dr[xr + dr] = Zr, Zr = 0);
                for (; 0 !== Zr;) {
                  for (mr -= 1, Vr = 0, dr = 0; dr < Rr; dr++)(Vr += Dr[xr + dr] - Sr + pr[dr]) < 0 ? (Dr[xr + dr] = Vr + Sr, Vr = 0) : (Dr[xr + dr] = Vr, Vr = 1);
                  Zr += Vr
                }
                Br[xr] = mr
              }
              return Dr = fr(Dr, zr)[0], [Er(Br), Er(Dr)]
            }(nr, zr) : function(rr, Wr) {
              for (var mr, xr, Vr, Zr, dr, Rr = rr.length, gr = Wr.length, Xr = [], nr = [], Sr = or; Rr;)
                if (nr.unshift(rr[--Rr]), Br(nr), Or(nr, Wr) < 0) Xr.push(0);
                else {
                  Vr = nr[(xr = nr.length) - 1] * Sr + nr[xr - 2], Zr = Wr[gr - 1] * Sr + Wr[gr - 2], xr > gr && (Vr = (Vr + 1) * Sr), mr = Math.ceil(Vr / Zr);
                  do {
                    if (Or(dr = Qr(Wr, mr), nr) <= 0) break;
                    mr--
                  } while (mr);
                  Xr.push(mr), nr = Kr(nr, dr)
                } return Xr.reverse(), [Er(Xr), Er(nr)]
            }(nr, zr), Vr = mr[0];
            var lr = rr.sign !== xr.sign,
              Fr = mr[1],
              ar = rr.sign;
            return "number" === typeof Vr ? (lr && (Vr = -Vr), Vr = new gr(Vr)) : Vr = new Rr(Vr, lr), "number" === typeof Fr ? (ar && (Fr = -Fr), Fr = new gr(Fr)) : Fr = new Rr(Fr, ar), [Vr, Fr]
          }

          function Or(rr, Wr) {
            if (rr.length !== Wr.length) return rr.length > Wr.length ? 1 : -1;
            for (var or = rr.length - 1; or >= 0; or--)
              if (rr[or] !== Wr[or]) return rr[or] > Wr[or] ? 1 : -1;
            return 0
          }

          function kr(rr) {
            var Wr = rr.abs();
            return !Wr.isUnit() && (!!(Wr.equals(2) || Wr.equals(3) || Wr.equals(5)) || !(Wr.isEven() || Wr.isDivisibleBy(3) || Wr.isDivisibleBy(5)) && (!!Wr.lesser(49) || void 0))
          }

          function hr(rr, or) {
            for (var mr, xr, Vr, Zr = rr.prev(), dr = Zr, Rr = 0; dr.isEven();) dr = dr.divide(2), Rr++;
            rr: for (xr = 0; xr < or.length; xr++)
              if (!rr.lesser(or[xr]) && !(Vr = Wr(or[xr]).modPow(dr, rr)).isUnit() && !Vr.equals(Zr)) {
                for (mr = Rr - 1; 0 != mr; mr--) {
                  if ((Vr = Vr.square().mod(rr)).isUnit()) return !1;
                  if (Vr.equals(Zr)) continue rr
                }
                return !1
              }
            return !0
          }
          Rr.prototype = Object.create(dr.prototype), gr.prototype = Object.create(dr.prototype), Xr.prototype = Object.create(dr.prototype), Rr.prototype.add = function(rr) {
            var Wr = ir(rr);
            if (this.sign !== Wr.sign) return this.subtract(Wr.VE());
            var or = this.value,
              mr = Wr.value;
            return Wr.isSmall ? new Rr(pr(or, Math.abs(mr)), this.sign) : new Rr(Dr(or, mr), this.sign)
          }, Rr.prototype.plus = Rr.prototype.add, gr.prototype.add = function(rr) {
            var Wr = ir(rr),
              or = this.value;
            if (or < 0 !== Wr.sign) return this.subtract(Wr.VE());
            var mr = Wr.value;
            if (Wr.isSmall) {
              if (nr(or + mr)) return new gr(or + mr);
              mr = Sr(Math.abs(mr))
            }
            return new Rr(pr(mr, Math.abs(or)), or < 0)
          }, gr.prototype.plus = gr.prototype.add, Xr.prototype.add = function(rr) {
            return new Xr(this.value + ir(rr).value)
          }, Xr.prototype.plus = Xr.prototype.add, Rr.prototype.subtract = function(rr) {
            var Wr = ir(rr);
            if (this.sign !== Wr.sign) return this.add(Wr.VE());
            var or = this.value,
              mr = Wr.value;
            return Wr.isSmall ? Lr(or, Math.abs(mr), this.sign) : function(rr, Wr, or) {
              var mr;
              return Or(rr, Wr) >= 0 ? mr = Kr(rr, Wr) : (mr = Kr(Wr, rr), or = !or), "number" === typeof(mr = Er(mr)) ? (or && (mr = -mr), new gr(mr)) : new Rr(mr, or)
            }(or, mr, this.sign)
          }, Rr.prototype.minus = Rr.prototype.subtract, gr.prototype.subtract = function(rr) {
            var Wr = ir(rr),
              or = this.value;
            if (or < 0 !== Wr.sign) return this.add(Wr.VE());
            var mr = Wr.value;
            return Wr.isSmall ? new gr(or - mr) : Lr(mr, Math.abs(or), or >= 0)
          }, gr.prototype.minus = gr.prototype.subtract, Xr.prototype.subtract = function(rr) {
            return new Xr(this.value - ir(rr).value)
          }, Xr.prototype.minus = Xr.prototype.subtract, Rr.prototype.VE = function() {
            return new Rr(this.value, !this.sign)
          }, gr.prototype.VE = function() {
            var rr = this.sign,
              Wr = new gr(-this.value);
            return Wr.sign = !rr, Wr
          }, Xr.prototype.VE = function() {
            return new Xr(-this.value)
          }, Rr.prototype.abs = function() {
            return new Rr(this.value, !1)
          }, gr.prototype.abs = function() {
            return new gr(Math.abs(this.value))
          }, Xr.prototype.abs = function() {
            return new Xr(this.value >= 0 ? this.value : -this.value)
          }, Rr.prototype.multiply = function(rr) {
            var Wr, mr, xr, Vr = ir(rr),
              Zr = this.value,
              gr = Vr.value,
              Xr = this.sign !== Vr.sign;
            if (Vr.isSmall) {
              if (0 === gr) return dr[0];
              if (1 === gr) return this;
              if (-1 === gr) return this.VE();
              if ((Wr = Math.abs(gr)) < or) return new Rr(Qr(Zr, Wr), Xr);
              gr = Sr(Wr)
            }
            return mr = Zr.length, xr = gr.length, new Rr(-.012 * mr - .012 * xr + 15e-6 * mr * xr > 0 ? ar(Zr, gr) : lr(Zr, gr), Xr)
          }, Rr.prototype.times = Rr.prototype.multiply, gr.prototype._multiplyBySmall = function(rr) {
            return nr(rr.value * this.value) ? new gr(rr.value * this.value) : Cr(Math.abs(rr.value), Sr(Math.abs(this.value)), this.sign !== rr.sign)
          }, Rr.prototype._multiplyBySmall = function(rr) {
            return 0 === rr.value ? dr[0] : 1 === rr.value ? this : -1 === rr.value ? this.VE() : Cr(Math.abs(rr.value), this.value, this.sign !== rr.sign)
          }, gr.prototype.multiply = function(rr) {
            return ir(rr)._multiplyBySmall(this)
          }, gr.prototype.times = gr.prototype.multiply, Xr.prototype.multiply = function(rr) {
            return new Xr(this.value * ir(rr).value)
          }, Xr.prototype.times = Xr.prototype.multiply, Rr.prototype.square = function() {
            return new Rr(Ar(this.value), !1)
          }, gr.prototype.square = function() {
            var rr = this.value * this.value;
            return nr(rr) ? new gr(rr) : new Rr(Ar(Sr(Math.abs(this.value))), !1)
          }, Xr.prototype.square = function(rr) {
            return new Xr(this.value * this.value)
          }, Rr.prototype.divmod = function(rr) {
            var Wr = wr(this, rr);
            return {
              quotient: Wr[0],
              remainder: Wr[1]
            }
          }, Xr.prototype.divmod = gr.prototype.divmod = Rr.prototype.divmod, Rr.prototype.divide = function(rr) {
            return wr(this, rr)[0]
          }, Xr.prototype.over = Xr.prototype.divide = function(rr) {
            return new Xr(this.value / ir(rr).value)
          }, gr.prototype.over = gr.prototype.divide = Rr.prototype.over = Rr.prototype.divide, Rr.prototype.mod = function(rr) {
            return wr(this, rr)[1]
          }, Xr.prototype.mod = Xr.prototype.remainder = function(rr) {
            return new Xr(this.value % ir(rr).value)
          }, gr.prototype.remainder = gr.prototype.mod = Rr.prototype.remainder = Rr.prototype.mod, Rr.prototype.pow = function(rr) {
            var Wr, or, mr, xr = ir(rr),
              Vr = this.value,
              Zr = xr.value;
            if (0 === Zr) return dr[1];
            if (0 === Vr) return dr[0];
            if (1 === Vr) return dr[1];
            if (-1 === Vr) return xr.isEven() ? dr[1] : dr[-1];
            if (xr.sign) return dr[0];
            if (!xr.isSmall) throw new Error("The exponent " + xr.toString() + " is too large.");
            if (this.isSmall && nr(Wr = Math.pow(Vr, Zr))) return new gr(Ur(Wr));
            for (or = this, mr = dr[1]; !0 & Zr && (mr = mr.times(or), --Zr), 0 !== Zr;) Zr /= 2, or = or.square();
            return mr
          }, gr.prototype.pow = Rr.prototype.pow, Xr.prototype.pow = function(rr) {
            var Wr = ir(rr),
              or = this.value,
              mr = Wr.value,
              xr = BigInt(0),
              Vr = BigInt(1),
              Zr = BigInt(2);
            if (mr === xr) return dr[1];
            if (or === xr) return dr[0];
            if (or === Vr) return dr[1];
            if (or === BigInt(-1)) return Wr.isEven() ? dr[1] : dr[-1];
            if (Wr.isNegative()) return new Xr(xr);
            for (var Rr = this, gr = dr[1];
              (mr & Vr) === Vr && (gr = gr.times(Rr), --mr), mr !== xr;) mr /= Zr, Rr = Rr.square();
            return gr
          }, Rr.prototype.modPow = function(rr, Wr) {
            if (rr = ir(rr), (Wr = ir(Wr)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var or = dr[1],
              mr = this.mod(Wr);
            for (rr.isNegative() && (rr = rr.multiply(dr[-1]), mr = mr.modInv(Wr)); rr.isPositive();) {
              if (mr.isZero()) return dr[0];
              rr.isOdd() && (or = or.multiply(mr).mod(Wr)), rr = rr.divide(2), mr = mr.square().mod(Wr)
            }
            return or
          }, Xr.prototype.modPow = gr.prototype.modPow = Rr.prototype.modPow, Rr.prototype.compareAbs = function(rr) {
            var Wr = ir(rr),
              or = this.value,
              mr = Wr.value;
            return Wr.isSmall ? 1 : Or(or, mr)
          }, gr.prototype.compareAbs = function(rr) {
            var Wr = ir(rr),
              or = Math.abs(this.value),
              mr = Wr.value;
            return Wr.isSmall ? or === (mr = Math.abs(mr)) ? 0 : or > mr ? 1 : -1 : -1
          }, Xr.prototype.compareAbs = function(rr) {
            var Wr = this.value,
              or = ir(rr).value;
            return (Wr = Wr >= 0 ? Wr : -Wr) === (or = or >= 0 ? or : -or) ? 0 : Wr > or ? 1 : -1
          }, Rr.prototype.compare = function(rr) {
            if (rr === 1 / 0) return -1;
            if (rr === -1 / 0) return 1;
            var Wr = ir(rr),
              or = this.value,
              mr = Wr.value;
            return this.sign !== Wr.sign ? Wr.sign ? 1 : -1 : Wr.isSmall ? this.sign ? -1 : 1 : Or(or, mr) * (this.sign ? -1 : 1)
          }, Rr.prototype.compareTo = Rr.prototype.compare, gr.prototype.compare = function(rr) {
            if (rr === 1 / 0) return -1;
            if (rr === -1 / 0) return 1;
            var Wr = ir(rr),
              or = this.value,
              mr = Wr.value;
            return Wr.isSmall ? or == mr ? 0 : or > mr ? 1 : -1 : or < 0 !== Wr.sign ? or < 0 ? -1 : 1 : or < 0 ? 1 : -1
          }, gr.prototype.compareTo = gr.prototype.compare, Xr.prototype.compare = function(rr) {
            if (rr === 1 / 0) return -1;
            if (rr === -1 / 0) return 1;
            var Wr = this.value,
              or = ir(rr).value;
            return Wr === or ? 0 : Wr > or ? 1 : -1
          }, Xr.prototype.compareTo = Xr.prototype.compare, Rr.prototype.equals = function(rr) {
            return 0 === this.compare(rr)
          }, Xr.prototype.eq = Xr.prototype.equals = gr.prototype.eq = gr.prototype.equals = Rr.prototype.eq = Rr.prototype.equals, Rr.prototype.notEquals = function(rr) {
            return 0 !== this.compare(rr)
          }, Xr.prototype.neq = Xr.prototype.notEquals = gr.prototype.neq = gr.prototype.notEquals = Rr.prototype.neq = Rr.prototype.notEquals, Rr.prototype.greater = function(rr) {
            return this.compare(rr) > 0
          }, Xr.prototype.gt = Xr.prototype.greater = gr.prototype.gt = gr.prototype.greater = Rr.prototype.gt = Rr.prototype.greater, Rr.prototype.lesser = function(rr) {
            return this.compare(rr) < 0
          }, Xr.prototype.lt = Xr.prototype.lesser = gr.prototype.lt = gr.prototype.lesser = Rr.prototype.lt = Rr.prototype.lesser, Rr.prototype.greaterOrEquals = function(rr) {
            return this.compare(rr) >= 0
          }, Xr.prototype.geq = Xr.prototype.greaterOrEquals = gr.prototype.geq = gr.prototype.greaterOrEquals = Rr.prototype.geq = Rr.prototype.greaterOrEquals, Rr.prototype.lesserOrEquals = function(rr) {
            return this.compare(rr) <= 0
          }, Xr.prototype.leq = Xr.prototype.lesserOrEquals = gr.prototype.leq = gr.prototype.lesserOrEquals = Rr.prototype.leq = Rr.prototype.lesserOrEquals, Rr.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, gr.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Xr.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Rr.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, gr.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Xr.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Rr.prototype.isPositive = function() {
            return !this.sign
          }, gr.prototype.isPositive = function() {
            return this.value > 0
          }, Xr.prototype.isPositive = gr.prototype.isPositive, Rr.prototype.isNegative = function() {
            return this.sign
          }, gr.prototype.isNegative = function() {
            return this.value < 0
          }, Xr.prototype.isNegative = gr.prototype.isNegative, Rr.prototype.isUnit = function() {
            return !1
          }, gr.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Xr.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Rr.prototype.isZero = function() {
            return !1
          }, gr.prototype.isZero = function() {
            return 0 === this.value
          }, Xr.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Rr.prototype.isDivisibleBy = function(rr) {
            var Wr = ir(rr);
            return !Wr.isZero() && (!!Wr.isUnit() || (0 === Wr.compareAbs(2) ? this.isEven() : this.mod(Wr).isZero()))
          }, Xr.prototype.isDivisibleBy = gr.prototype.isDivisibleBy = Rr.prototype.isDivisibleBy, Rr.prototype.isPrime = function(or) {
            var mr = kr(this);
            if (mr !== rr) return mr;
            var xr = this.abs(),
              Vr = xr.bitLength();
            if (Vr <= 64) return hr(xr, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Zr = Math.log(2) * Vr.toJSNumber(), dr = Math.ceil(!0 === or ? 2 * Math.pow(Zr, 2) : Zr), Rr = [], gr = 0; gr < dr; gr++) Rr.push(Wr(gr + 2));
            return hr(xr, Rr)
          }, Xr.prototype.isPrime = gr.prototype.isPrime = Rr.prototype.isPrime, Rr.prototype.isProbablePrime = function(or, mr) {
            var xr = kr(this);
            if (xr !== rr) return xr;
            for (var Vr = this.abs(), Zr = or === rr ? 5 : or, dr = [], Rr = 0; Rr < Zr; Rr++) dr.push(Wr.randBetween(2, Vr.minus(2), mr));
            return hr(Vr, dr)
          }, Xr.prototype.isProbablePrime = gr.prototype.isProbablePrime = Rr.prototype.isProbablePrime, Rr.prototype.modInv = function(rr) {
            for (var or, mr, xr, Vr = Wr.zero, Zr = Wr.one, dr = ir(rr), Rr = this.abs(); !Rr.isZero();) or = dr.divide(Rr), mr = Vr, xr = dr, Vr = Zr, dr = Rr, Zr = mr.subtract(or.multiply(Zr)), Rr = xr.subtract(or.multiply(Rr));
            if (!dr.isUnit()) throw new Error(this.toString() + " and " + rr.toString() + " are not co-prime");
            return -1 === Vr.compare(0) && (Vr = Vr.add(rr)), this.isNegative() ? Vr.VE() : Vr
          }, Xr.prototype.modInv = gr.prototype.modInv = Rr.prototype.modInv, Rr.prototype.next = function() {
            var rr = this.value;
            return this.sign ? Lr(rr, 1, this.sign) : new Rr(pr(rr, 1), this.sign)
          }, gr.prototype.next = function() {
            var rr = this.value;
            return rr + 1 < mr ? new gr(rr + 1) : new Rr(xr, !1)
          }, Xr.prototype.next = function() {
            return new Xr(this.value + BigInt(1))
          }, Rr.prototype.prev = function() {
            var rr = this.value;
            return this.sign ? new Rr(pr(rr, 1), !0) : Lr(rr, 1, this.sign)
          }, gr.prototype.prev = function() {
            var rr = this.value;
            return rr - 1 > -mr ? new gr(rr - 1) : new Rr(xr, !0)
          }, Xr.prototype.prev = function() {
            return new Xr(this.value - BigInt(1))
          };
          for (var cr = [1]; 2 * cr[cr.length - 1] <= or;) cr.push(2 * cr[cr.length - 1]);
          var br = cr.length,
            Gr = cr[br - 1];

          function tr(rr) {
            return Math.abs(rr) <= or
          }

          function er(rr, or, mr) {
            or = ir(or);
            for (var xr = rr.isNegative(), Vr = or.isNegative(), Zr = xr ? rr.not() : rr, dr = Vr ? or.not() : or, Rr = 0, gr = 0, Xr = null, nr = null, Sr = []; !Zr.isZero() || !dr.isZero();) Rr = (Xr = wr(Zr, Gr))[1].toJSNumber(), xr && (Rr = Gr - 1 - Rr), gr = (nr = wr(dr, Gr))[1].toJSNumber(), Vr && (gr = Gr - 1 - gr), Zr = Xr[0], dr = nr[0], Sr.push(mr(Rr, gr));
            for (var Er = 0 !== mr(xr ? 1 : 0, Vr ? 1 : 0) ? Wr(-1) : Wr(0), Br = Sr.length - 1; Br >= 0; Br -= 1) Er = Er.multiply(Gr).add(Wr(Sr[Br]));
            return Er
          }
          Rr.prototype.shiftLeft = function(rr) {
            var Wr = ir(rr).toJSNumber();
            if (!tr(Wr)) throw new Error(String(Wr) + " is too large for shifting.");
            if (Wr < 0) return this.shiftRight(-Wr);
            var or = this;
            if (or.isZero()) return or;
            for (; Wr >= br;) or = or.multiply(Gr), Wr -= br - 1;
            return or.multiply(cr[Wr])
          }, Xr.prototype.shiftLeft = gr.prototype.shiftLeft = Rr.prototype.shiftLeft, Rr.prototype.shiftRight = function(rr) {
            var Wr, or = ir(rr).toJSNumber();
            if (!tr(or)) throw new Error(String(or) + " is too large for shifting.");
            if (or < 0) return this.shiftLeft(-or);
            for (var mr = this; or >= br;) {
              if (mr.isZero() || mr.isNegative() && mr.isUnit()) return mr;
              mr = (Wr = wr(mr, Gr))[1].isNegative() ? Wr[0].prev() : Wr[0], or -= br - 1
            }
            return (Wr = wr(mr, cr[or]))[1].isNegative() ? Wr[0].prev() : Wr[0]
          }, Xr.prototype.shiftRight = gr.prototype.shiftRight = Rr.prototype.shiftRight, Rr.prototype.not = function() {
            return this.VE().prev()
          }, Xr.prototype.not = gr.prototype.not = Rr.prototype.not, Rr.prototype.and = function(rr) {
            return er(this, rr, (function(rr, Wr) {
              return rr & Wr
            }))
          }, Xr.prototype.and = gr.prototype.and = Rr.prototype.and, Rr.prototype.or = function(rr) {
            return er(this, rr, (function(rr, Wr) {
              return rr | Wr
            }))
          }, Xr.prototype.or = gr.prototype.or = Rr.prototype.or, Rr.prototype.xor = function(rr) {
            return er(this, rr, (function(rr, Wr) {
              return rr ^ Wr
            }))
          }, Xr.prototype.xor = gr.prototype.xor = Rr.prototype.xor;
          var Ir = 1 << 30;

          function vr(rr) {
            var Wr = rr.value,
              mr = "number" === typeof Wr ? Wr | Ir : "bigint" === typeof Wr ? Wr | BigInt(Ir) : Wr[0] + Wr[1] * or | 1073758208;
            return mr & -mr
          }

          function Mr(rr, or) {
            if (or.compareTo(rr) <= 0) {
              var mr = Mr(rr, or.square(or)),
                xr = mr.p,
                Vr = mr.e,
                Zr = xr.multiply(or);
              return Zr.compareTo(rr) <= 0 ? {
                p: Zr,
                e: 2 * Vr + 1
              } : {
                p: xr,
                e: 2 * Vr
              }
            }
            return {
              p: Wr(1),
              e: 0
            }
          }

          function Jr(rr, Wr) {
            return rr = ir(rr), Wr = ir(Wr), rr.greater(Wr) ? rr : Wr
          }

          function qr(rr, Wr) {
            return rr = ir(rr), Wr = ir(Wr), rr.lesser(Wr) ? rr : Wr
          }

          function Hr(rr, Wr) {
            if (rr = ir(rr).abs(), Wr = ir(Wr).abs(), rr.equals(Wr)) return rr;
            if (rr.isZero()) return Wr;
            if (Wr.isZero()) return rr;
            for (var or, mr, xr = dr[1]; rr.isEven() && Wr.isEven();) or = qr(vr(rr), vr(Wr)), rr = rr.divide(or), Wr = Wr.divide(or), xr = xr.multiply(or);
            for (; rr.isEven();) rr = rr.divide(vr(rr));
            do {
              for (; Wr.isEven();) Wr = Wr.divide(vr(Wr));
              rr.greater(Wr) && (mr = Wr, Wr = rr, rr = mr), Wr = Wr.subtract(rr)
            } while (!Wr.isZero());
            return xr.isUnit() ? rr : rr.multiply(xr)
          }
          Rr.prototype.bitLength = function() {
            var rr = this;
            return rr.compareTo(Wr(0)) < 0 && (rr = rr.VE().subtract(Wr(1))), 0 === rr.compareTo(Wr(0)) ? Wr(0) : Wr(Mr(rr, Wr(2)).e).add(Wr(1))
          }, Xr.prototype.bitLength = gr.prototype.bitLength = Rr.prototype.bitLength;
          var ur = function(rr, Wr, or, mr) {
            or = or || Vr, rr = String(rr), mr || (rr = rr.toLowerCase(), or = or.toLowerCase());
            var xr, Zr = rr.length,
              dr = Math.abs(Wr),
              Rr = {};
            for (xr = 0; xr < or.length; xr++) Rr[or[xr]] = xr;
            for (xr = 0; xr < Zr; xr++)
              if ("-" !== (nr = rr[xr]) && nr in Rr && Rr[nr] >= dr) {
                if ("1" === nr && 1 === dr) continue;
                throw new Error(nr + " is not a valid digit in base " + Wr + ".")
              } Wr = ir(Wr);
            var gr = [],
              Xr = "-" === rr[0];
            for (xr = Xr ? 1 : 0; xr < rr.length; xr++) {
              var nr;
              if ((nr = rr[xr]) in Rr) gr.push(ir(Rr[nr]));
              else {
                if ("<" !== nr) throw new Error(nr + " is not a valid character");
                var Sr = xr;
                do {
                  xr++
                } while (">" !== rr[xr] && xr < rr.length);
                gr.push(ir(rr.slice(Sr + 1, xr)))
              }
            }
            return Tr(gr, Wr, Xr)
          };

          function Tr(rr, Wr, or) {
            var mr, xr = dr[0],
              Vr = dr[1];
            for (mr = rr.length - 1; mr >= 0; mr--) xr = xr.add(rr[mr].times(Vr)), Vr = Vr.times(Wr);
            return or ? xr.VE() : xr
          }

          function Yr(rr, or) {
            if ((or = Wr(or)).isZero()) {
              if (rr.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (or.equals(-1)) {
              if (rr.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (rr.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-rr.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var mr = Array.apply(null, Array(rr.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return mr.unshift([1]), {
                value: [].concat.apply([], mr),
                isNegative: !1
              }
            }
            var xr = !1;
            if (rr.isNegative() && or.isPositive() && (xr = !0, rr = rr.abs()), or.isUnit()) return rr.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(rr.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: xr
            };
            for (var Vr, Zr = [], dr = rr; dr.isNegative() || dr.compareAbs(or) >= 0;) {
              Vr = dr.divmod(or), dr = Vr.quotient;
              var Rr = Vr.remainder;
              Rr.isNegative() && (Rr = or.minus(Rr).abs(), dr = dr.next()), Zr.push(Rr.toJSNumber())
            }
            return Zr.push(dr.toJSNumber()), {
              value: Zr.reverse(),
              isNegative: xr
            }
          }

          function sr(rr, Wr, or) {
            var mr = Yr(rr, Wr);
            return (mr.isNegative ? "-" : "") + mr.value.map((function(rr) {
              return function(rr, Wr) {
                return rr < (Wr = Wr || Vr).length ? Wr[rr] : "<" + rr + ">"
              }(rr, or)
            })).join("")
          }

          function yr(rr) {
            if (nr(+rr)) {
              var Wr = +rr;
              if (Wr === Ur(Wr)) return Zr ? new Xr(BigInt(Wr)) : new gr(Wr);
              throw new Error("Invalid integer: " + rr)
            }
            var or = "-" === rr[0];
            or && (rr = rr.slice(1));
            var mr = rr.split(/e/i);
            if (mr.length > 2) throw new Error("Invalid integer: " + mr.join("e"));
            if (2 === mr.length) {
              var xr = mr[1];
              if ("+" === xr[0] && (xr = xr.slice(1)), (xr = +xr) !== Ur(xr) || !nr(xr)) throw new Error("Invalid integer: " + xr + " is not a valid exponent.");
              var Vr = mr[0],
                dr = Vr.indexOf(".");
              if (dr >= 0 && (xr -= Vr.length - dr - 1, Vr = Vr.slice(0, dr) + Vr.slice(dr + 1)), xr < 0) throw new Error("Cannot include negative exponent part for integers");
              rr = Vr += new Array(xr + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(rr)) throw new Error("Invalid integer: " + rr);
            if (Zr) return new Xr(BigInt(or ? "-" + rr : rr));
            for (var Sr = [], Er = rr.length, Nr = Er - 7; Er > 0;) Sr.push(+rr.slice(Nr, Er)), (Nr -= 7) < 0 && (Nr = 0), Er -= 7;
            return Br(Sr), new Rr(Sr, or)
          }

          function ir(rr) {
            return "number" === typeof rr ? function(rr) {
              if (Zr) return new Xr(BigInt(rr));
              if (nr(rr)) {
                if (rr !== Ur(rr)) throw new Error(rr + " is not an integer.");
                return new gr(rr)
              }
              return yr(rr.toString())
            }(rr) : "string" === typeof rr ? yr(rr) : "bigint" === typeof rr ? new Xr(rr) : rr
          }
          Rr.prototype.toArray = function(rr) {
            return Yr(this, rr)
          }, gr.prototype.toArray = function(rr) {
            return Yr(this, rr)
          }, Xr.prototype.toArray = function(rr) {
            return Yr(this, rr)
          }, Rr.prototype.toString = function(Wr, or) {
            if (Wr === rr && (Wr = 10), 10 !== Wr || or) return sr(this, Wr, or);
            for (var mr, xr = this.value, Vr = xr.length, Zr = String(xr[--Vr]); --Vr >= 0;) mr = String(xr[Vr]), Zr += "0000000".slice(mr.length) + mr;
            return (this.sign ? "-" : "") + Zr
          }, gr.prototype.toString = function(Wr, or) {
            return Wr === rr && (Wr = 10), 10 != Wr || or ? sr(this, Wr, or) : String(this.value)
          }, Xr.prototype.toString = gr.prototype.toString, Xr.prototype.toJSON = Rr.prototype.toJSON = gr.prototype.toJSON = function() {
            return this.toString()
          }, Rr.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Rr.prototype.toJSNumber = Rr.prototype.valueOf, gr.prototype.valueOf = function() {
            return this.value
          }, gr.prototype.toJSNumber = gr.prototype.valueOf, Xr.prototype.valueOf = Xr.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Pr = 0; Pr < 1e3; Pr++) dr[Pr] = ir(Pr), Pr > 0 && (dr[-Pr] = ir(-Pr));
          return dr.one = dr[1], dr.zero = dr[0], dr.minusOne = dr[-1], dr.max = Jr, dr.min = qr, dr.gcd = Hr, dr.lcm = function(rr, Wr) {
            return rr = ir(rr).abs(), Wr = ir(Wr).abs(), rr.divide(Hr(rr, Wr)).multiply(Wr)
          }, dr.isInstance = function(rr) {
            return rr instanceof Rr || rr instanceof gr || rr instanceof Xr
          }, dr.randBetween = function(rr, Wr, mr) {
            rr = ir(rr), Wr = ir(Wr);
            var xr = mr || Math.random,
              Vr = qr(rr, Wr),
              Zr = Jr(rr, Wr).subtract(Vr).add(1);
            if (Zr.isSmall) return Vr.add(Math.floor(xr() * Zr));
            for (var Rr = Yr(Zr, or).value, gr = [], Xr = !0, nr = 0; nr < Rr.length; nr++) {
              var Sr = Xr ? Rr[nr] + (nr + 1 < Rr.length ? Rr[nr + 1] / or : 0) : or,
                Er = Ur(xr() * Sr);
              gr.push(Er), Er < Rr[nr] && (Xr = !1)
            }
            return Vr.add(dr.Dn(gr, or, !1))
          }, dr.Dn = function(rr, Wr, or) {
            return Tr(rr.map(ir), ir(Wr || 10), or)
          }, dr
        }();
        rr.hasOwnProperty("exports") && (rr.exports = Wr)
      }(Go)), Go.exports),
      eo = Vr(to);

    function Io(rr, Wr, or) {
      let mr = 0;
      for (let xr = 0; xr < or; xr++) {
        const or = rr[Wr + xr];
        if (void 0 === or) break;
        mr += or * 16 ** xr
      }
      return mr
    }

    function vo(rr) {
      const Wr = [];
      for (let or = 0; or < rr.length; or++) {
        let mr = Number(rr[or]);
        for (let rr = 0; mr || rr < Wr.length; rr++) mr += 10 * (Wr[rr] || 0), Wr[rr] = mr % 16, mr = (mr - Wr[rr]) / 16
      }
      return Wr
    }
    class Mo {
      static fromString(rr) {
        return new Mo(function(rr) {
          const Wr = vo(rr),
            or = Array(4);
          for (let mr = 0; mr < 4; mr++) or[3 - mr] = Io(Wr, 4 * mr, 4);
          return or
        }(rr), rr)
      }
      static fromBit(rr) {
        const Wr = Array(4),
          or = Math.floor(rr / 16);
        for (let mr = 0; mr < 4; mr++) Wr[3 - mr] = mr === or ? 1 << rr - 16 * or : 0;
        return new Mo(Wr)
      }
      constructor(rr, Wr) {
        this.parts = rr, this.str = Wr
      }
      and(rr) {
        let {
          parts: Wr
        } = rr;
        return new Mo(this.parts.map(((rr, or) => rr & Wr[or])))
      }
      or(rr) {
        let {
          parts: Wr
        } = rr;
        return new Mo(this.parts.map(((rr, or) => rr | Wr[or])))
      }
      xor(rr) {
        let {
          parts: Wr
        } = rr;
        return new Mo(this.parts.map(((rr, or) => rr ^ Wr[or])))
      }
      not() {
        return new Mo(this.parts.map((rr => ~rr)))
      }
      equals(rr) {
        let {
          parts: Wr
        } = rr;
        return this.parts.every(((rr, or) => rr === Wr[or]))
      }
      toString() {
        if (null != this.str) return this.str;
        const rr = new Array(16);
        return this.parts.forEach(((Wr, or) => {
          const mr = vo(Wr.toString());
          for (let xr = 0; xr < 4; xr++) rr[xr + 4 * or] = mr[3 - xr] || 0
        })), this.str = eo.Dn(rr, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Jo = function() {
      try {
        return BigInt, !0
      } catch (rr) {
        return !1
      }
    }();
    Jo && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const qo = {},
      Ho = Jo ? function(rr) {
        return BigInt(rr)
      } : function(rr) {
        return rr instanceof Mo ? rr : ("number" === typeof rr && (rr = rr.toString()), null != qo[rr] || (qo[rr] = Mo.fromString(rr)), qo[rr])
      },
      uo = Ho(0),
      To = Jo ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uo)
      } : function() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uo;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo).and(rr)
      },
      Yo = Jo ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uo)
      } : function() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uo;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo).or(rr)
      },
      so = Jo ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uo)
      } : function() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uo;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo).xor(rr)
      },
      yo = Jo ? function(rr, Wr) {
        return rr === Wr
      } : function(rr, Wr) {
        return null == rr || null == Wr ? rr == Wr : rr.equals(Wr)
      };
    var io, Po, jo, rm, Wm = {
      combine: function() {
        let rr = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Wr = 1; Wr < arguments.length; Wr++) rr = Yo(rr, Wr < 0 || arguments.length <= Wr ? void 0 : arguments[Wr]);
        return rr
      },
      add: function(rr, Wr) {
        return Wr === uo ? rr : Yo(rr, Wr)
      },
      remove: function(rr, Wr) {
        return Wr === uo ? rr : so(rr, To(rr, Wr))
      },
      filter: To,
      invert: Jo ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uo).not()
      },
      has: function(rr, Wr) {
        return yo(To(rr, Wr), Wr)
      },
      hasAny: function(rr, Wr) {
        return !yo(To(rr, Wr), uo)
      },
      equals: yo,
      deserialize: Ho,
      getFlag: Jo ? function(rr) {
        return BigInt(1) << BigInt(rr)
      } : function(rr) {
        return Mo.fromBit(rr)
      }
    };
    ! function(rr) {
      rr[rr.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", rr[rr.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", rr[rr.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", rr[rr.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", rr[rr.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", rr[rr.RATELIMITED = 4002] = "RATELIMITED", rr[rr.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", rr[rr.INVALID_VERSION = 4004] = "INVALID_VERSION", rr[rr.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(io || (io = {})),
    function(rr) {
      rr[rr.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", rr[rr.INVALID_COMMAND = 4002] = "INVALID_COMMAND", rr[rr.INVALID_GUILD = 4003] = "INVALID_GUILD", rr[rr.INVALID_EVENT = 4004] = "INVALID_EVENT", rr[rr.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", rr[rr.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", rr[rr.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", rr[rr.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", rr[rr.INVALID_TOKEN = 4009] = "INVALID_TOKEN", rr[rr.INVALID_USER = 4010] = "INVALID_USER"
    }(Po || (Po = {})),
    function(rr) {
      rr.LANDSCAPE = "landscape", rr.PORTRAIT = "portrait"
    }(jo || (jo = {})),
    function(rr) {
      rr.MOBILE = "mobile", rr.DESKTOP = "desktop"
    }(rm || (rm = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Wm.getFlag(0),
      KICK_MEMBERS: Wm.getFlag(1),
      BAN_MEMBERS: Wm.getFlag(2),
      ADMINISTRATOR: Wm.getFlag(3),
      MANAGE_CHANNELS: Wm.getFlag(4),
      MANAGE_GUILD: Wm.getFlag(5),
      ADD_REACTIONS: Wm.getFlag(6),
      VIEW_AUDIT_LOG: Wm.getFlag(7),
      PRIORITY_SPEAKER: Wm.getFlag(8),
      STREAM: Wm.getFlag(9),
      VIEW_CHANNEL: Wm.getFlag(10),
      SEND_MESSAGES: Wm.getFlag(11),
      SEND_TTS_MESSAGES: Wm.getFlag(12),
      MANAGE_MESSAGES: Wm.getFlag(13),
      EMBED_LINKS: Wm.getFlag(14),
      ATTACH_FILES: Wm.getFlag(15),
      READ_MESSAGE_HISTORY: Wm.getFlag(16),
      MENTION_EVERYONE: Wm.getFlag(17),
      USE_EXTERNAL_EMOJIS: Wm.getFlag(18),
      VIEW_GUILD_INSIGHTS: Wm.getFlag(19),
      CONNECT: Wm.getFlag(20),
      SPEAK: Wm.getFlag(21),
      MUTE_MEMBERS: Wm.getFlag(22),
      DEAFEN_MEMBERS: Wm.getFlag(23),
      MOVE_MEMBERS: Wm.getFlag(24),
      USE_VAD: Wm.getFlag(25),
      CHANGE_NICKNAME: Wm.getFlag(26),
      MANAGE_NICKNAMES: Wm.getFlag(27),
      MANAGE_ROLES: Wm.getFlag(28),
      MANAGE_WEBHOOKS: Wm.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: Wm.getFlag(30),
      USE_APPLICATION_COMMANDS: Wm.getFlag(31),
      REQUEST_TO_SPEAK: Wm.getFlag(32),
      MANAGE_EVENTS: Wm.getFlag(33),
      MANAGE_THREADS: Wm.getFlag(34),
      CREATE_PUBLIC_THREADS: Wm.getFlag(35),
      CREATE_PRIVATE_THREADS: Wm.getFlag(36),
      USE_EXTERNAL_STICKERS: Wm.getFlag(37),
      SEND_MESSAGES_IN_THREADS: Wm.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: Wm.getFlag(39),
      MODERATE_MEMBERS: Wm.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: Wm.getFlag(41),
      USE_SOUNDBOARD: Wm.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: Wm.getFlag(43),
      CREATE_EVENTS: Wm.getFlag(44),
      USE_EXTERNAL_SOUNDS: Wm.getFlag(45),
      SEND_VOICE_MESSAGES: Wm.getFlag(46),
      SEND_POLLS: Wm.getFlag(49),
      USE_EXTERNAL_APPS: Wm.getFlag(50)
    });

    function om(rr) {
      return wo((Wr => {
        var or;
        const [mr] = null !== (or = Object.entries(rr).find((rr => {
          let [, or] = rr;
          return or === Wr
        }))) && void 0 !== or ? or : [];
        return null != Wr && void 0 === mr ? rr.UNHANDLED : Wr
      }), sW().or(yW()))
    }

    function mm(rr) {
      const Wr = uW().transform((Wr => {
        const or = rr.safeParse(Wr);
        return or.success ? or.data : rr._def.defaultValue()
      }));
      return Wr.overlayType = rr, Wr
    }
    const xm = bo.object({
        image_url: bo.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Vm = bo.object({
        mediaUrl: bo.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Zm = bo.object({
        access_token: bo.union([bo.string(), bo.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      dm = bo.object({
        access_token: bo.string(),
        user: bo.object({
          username: bo.string(),
          discriminator: bo.string(),
          id: bo.string(),
          avatar: bo.union([bo.string(), bo.null()]).optional(),
          public_flags: bo.number(),
          global_name: bo.union([bo.string(), bo.null()]).optional()
        }),
        scopes: bo.array(mm(bo.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(bo.literal(-1)).default(-1))),
        expires: bo.string(),
        application: bo.object({
          description: bo.string(),
          icon: bo.union([bo.string(), bo.null()]).optional(),
          id: bo.string(),
          rpc_origins: bo.array(bo.string()).optional(),
          name: bo.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Rm = bo.object({
        participants: bo.array(bo.object({
          id: bo.string(),
          username: bo.string(),
          global_name: bo.union([bo.string(), bo.null()]).optional(),
          discriminator: bo.string(),
          avatar: bo.union([bo.string(), bo.null()]).optional(),
          flags: bo.number(),
          bot: bo.boolean(),
          avatar_decoration_data: bo.union([bo.object({
            asset: bo.union([bo.string(), bo.null()]).optional(),
            skuId: bo.string().optional(),
            expiresAt: bo.number().optional()
          }), bo.null()]).optional(),
          premium_type: bo.union([bo.number(), bo.null()]).optional(),
          nickname: bo.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      gm = bo.object({
        command: bo.string(),
        options: bo.array(bo.object({
          name: bo.string(),
          value: bo.string()
        })).optional(),
        content: bo.string().max(2e3).optional(),
        require_launch_channel: bo.boolean().optional(),
        preview_image: bo.object({
          height: bo.number(),
          url: bo.string(),
          width: bo.number()
        }).optional(),
        components: bo.array(bo.object({
          type: bo.literal(1),
          components: bo.array(bo.object({
            type: bo.literal(2),
            style: bo.number().gte(1).lte(5),
            label: bo.string().max(80).optional(),
            custom_id: bo.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: bo.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Xm = bo.object({
        success: bo.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      nm = bo.object({
        custom_id: bo.string().max(64).optional(),
        message: bo.string().max(1e3),
        link_id: bo.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Sm = bo.object({
        success: bo.boolean(),
        didCopyLink: bo.boolean(),
        didSendMessage: bo.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Em = bo.object({
        relationships: bo.array(bo.object({
          type: bo.number(),
          user: bo.object({
            id: bo.string(),
            username: bo.string(),
            global_name: bo.union([bo.string(), bo.null()]).optional(),
            discriminator: bo.string(),
            avatar: bo.union([bo.string(), bo.null()]).optional(),
            flags: bo.number(),
            bot: bo.boolean(),
            avatar_decoration_data: bo.union([bo.object({
              asset: bo.union([bo.string(), bo.null()]).optional(),
              skuId: bo.string().optional(),
              expiresAt: bo.number().optional()
            }), bo.null()]).optional(),
            premium_type: bo.union([bo.number(), bo.null()]).optional()
          }),
          presence: bo.object({
            status: bo.string(),
            activity: bo.union([bo.object({
              session_id: bo.string().optional(),
              type: bo.number().optional(),
              name: bo.string(),
              url: bo.union([bo.string(), bo.null()]).optional(),
              application_id: bo.string().optional(),
              status_display_type: bo.number().optional(),
              state: bo.string().optional(),
              state_url: bo.string().optional(),
              details: bo.string().optional(),
              details_url: bo.string().optional(),
              emoji: bo.union([bo.object({
                name: bo.string(),
                id: bo.union([bo.string(), bo.null()]).optional(),
                animated: bo.union([bo.boolean(), bo.null()]).optional()
              }), bo.null()]).optional(),
              assets: bo.object({
                large_image: bo.string().optional(),
                large_text: bo.string().optional(),
                large_url: bo.string().optional(),
                small_image: bo.string().optional(),
                small_text: bo.string().optional(),
                small_url: bo.string().optional()
              }).optional(),
              timestamps: bo.object({
                start: bo.number().optional(),
                end: bo.number().optional()
              }).optional(),
              party: bo.object({
                id: bo.string().optional(),
                size: bo.array(bo.number()).min(2).max(2).optional(),
                privacy: bo.number().optional()
              }).optional(),
              secrets: bo.object({
                match: bo.string().optional(),
                join: bo.string().optional()
              }).optional(),
              sync_id: bo.string().optional(),
              created_at: bo.number().optional(),
              instance: bo.boolean().optional(),
              flags: bo.number().optional(),
              metadata: bo.object({}).optional(),
              platform: bo.string().optional(),
              supported_platforms: bo.array(bo.string()).optional(),
              buttons: bo.array(bo.string()).optional(),
              hangStatus: bo.string().optional()
            }), bo.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Bm = bo.object({
        user_id: bo.string(),
        content: bo.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Nm = bo.object({
        id: bo.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Um = bo.union([bo.object({
        id: bo.string(),
        username: bo.string(),
        global_name: bo.union([bo.string(), bo.null()]).optional(),
        discriminator: bo.string(),
        avatar: bo.union([bo.string(), bo.null()]).optional(),
        flags: bo.number(),
        bot: bo.boolean(),
        avatar_decoration_data: bo.union([bo.object({
          asset: bo.union([bo.string(), bo.null()]).optional(),
          skuId: bo.string().optional(),
          expiresAt: bo.number().optional()
        }), bo.null()]).optional(),
        premium_type: bo.union([bo.number(), bo.null()]).optional()
      }), bo.null()]),
      zm = bo.object({
        quest_id: bo.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Dm = bo.object({
        quest_id: bo.string(),
        is_enrolled: bo.boolean(),
        enrolled_at: bo.union([bo.string(), bo.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      pm = bo.object({
        quest_id: bo.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Km = bo.object({
        success: bo.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Lm = bo.object({
        quest_id: bo.string(),
        enrolled_at: bo.union([bo.string(), bo.null()]).optional(),
        completed_at: bo.union([bo.string(), bo.null()]).optional(),
        external_cta_url: bo.string()
      }).describe('Response for "GET_QUEST" Command'),
      lm = bo.object({
        ticket: bo.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Qm;
    ! function(rr) {
      rr.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", rr.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", rr.AUTHENTICATE = "AUTHENTICATE", rr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", rr.SHARE_INTERACTION = "SHARE_INTERACTION", rr.SHARE_LINK = "SHARE_LINK", rr.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", rr.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", rr.GET_USER = "GET_USER", rr.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", rr.QUEST_START_TIMER = "QUEST_START_TIMER", rr.GET_QUEST = "GET_QUEST", rr.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Qm || (Qm = {}));
    const Fm = bo.object({}).optional().nullable(),
      am = bo.void(),
      Cm = {
        [Qm.INITIATE_IMAGE_UPLOAD]: {
          request: am,
          response: xm
        },
        [Qm.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Vm,
          response: Fm
        },
        [Qm.AUTHENTICATE]: {
          request: Zm,
          response: dm
        },
        [Qm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: am,
          response: Rm
        },
        [Qm.SHARE_INTERACTION]: {
          request: gm,
          response: Xm
        },
        [Qm.SHARE_LINK]: {
          request: nm,
          response: Sm
        },
        [Qm.GET_RELATIONSHIPS]: {
          request: am,
          response: Em
        },
        [Qm.INVITE_USER_EMBEDDED]: {
          request: Bm,
          response: Fm
        },
        [Qm.GET_USER]: {
          request: Nm,
          response: Um
        },
        [Qm.GET_QUEST_ENROLLMENT_STATUS]: {
          request: zm,
          response: Dm
        },
        [Qm.QUEST_START_TIMER]: {
          request: pm,
          response: Km
        },
        [Qm.GET_QUEST]: {
          request: am,
          response: Lm
        },
        [Qm.REQUEST_PROXY_TICKET_REFRESH]: {
          request: am,
          response: lm
        }
      },
      Am = "DISPATCH";
    var fm;
    ! function(rr) {
      rr.AUTHORIZE = "AUTHORIZE", rr.GET_GUILDS = "GET_GUILDS", rr.GET_GUILD = "GET_GUILD", rr.GET_CHANNEL = "GET_CHANNEL", rr.GET_CHANNELS = "GET_CHANNELS", rr.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", rr.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", rr.SUBSCRIBE = "SUBSCRIBE", rr.UNSUBSCRIBE = "UNSUBSCRIBE", rr.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", rr.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", rr.SET_ACTIVITY = "SET_ACTIVITY", rr.GET_SKUS = "GET_SKUS", rr.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", rr.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", rr.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", rr.START_PURCHASE = "START_PURCHASE", rr.SET_CONFIG = "SET_CONFIG", rr.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", rr.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", rr.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", rr.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", rr.CAPTURE_LOG = "CAPTURE_LOG", rr.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", rr.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", rr.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", rr.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", rr.AUTHENTICATE = "AUTHENTICATE", rr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", rr.GET_QUEST = "GET_QUEST", rr.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", rr.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", rr.GET_USER = "GET_USER", rr.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", rr.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", rr.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", rr.QUEST_START_TIMER = "QUEST_START_TIMER", rr.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", rr.SHARE_INTERACTION = "SHARE_INTERACTION", rr.SHARE_LINK = "SHARE_LINK"
    }(fm || (fm = {}));
    const wm = Xo({
        cmd: sW(),
        data: Vo(),
        evt: mo(),
        nonce: sW()
      }).passthrough(),
      Om = (om(Object.assign(Object.assign({}, dm.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Em.shape.relationships.element),
      km = Xo({
        id: sW(),
        username: sW(),
        discriminator: sW(),
        global_name: sW().optional().nullable(),
        avatar: sW().optional().nullable(),
        avatar_decoration_data: Xo({
          asset: sW(),
          sku_id: sW().optional()
        }).nullable(),
        bot: jW(),
        flags: yW().optional().nullable(),
        premium_type: yW().optional().nullable()
      }),
      hm = Xo({
        user: km,
        nick: sW().optional().nullable(),
        roles: go(sW()),
        joined_at: sW(),
        deaf: jW(),
        mute: jW()
      }),
      cm = Xo({
        user_id: sW(),
        nick: sW().optional().nullable(),
        guild_id: sW(),
        avatar: sW().optional().nullable(),
        avatar_decoration_data: Xo({
          asset: sW(),
          sku_id: sW().optional().nullable()
        }).optional().nullable(),
        color_string: sW().optional().nullable()
      }),
      bm = Xo({
        id: sW(),
        name: sW().optional().nullable(),
        roles: go(sW()).optional().nullable(),
        user: km.optional().nullable(),
        require_colons: jW().optional().nullable(),
        managed: jW().optional().nullable(),
        animated: jW().optional().nullable(),
        available: jW().optional().nullable()
      }),
      Gm = Xo({
        mute: jW(),
        deaf: jW(),
        self_mute: jW(),
        self_deaf: jW(),
        suppress: jW()
      }),
      tm = Xo({
        mute: jW(),
        nick: sW(),
        user: km,
        voice_state: Gm,
        volume: yW()
      }),
      em = om({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Im = Xo({
        name: sW(),
        type: yW(),
        url: sW().optional().nullable(),
        created_at: yW().optional().nullable(),
        timestamps: Xo({
          start: yW(),
          end: yW()
        }).partial().optional().nullable(),
        application_id: sW().optional().nullable(),
        details: sW().optional().nullable(),
        details_url: sW().url().optional().nullable(),
        state: sW().optional().nullable(),
        state_url: sW().url().optional().nullable(),
        emoji: bm.optional().nullable(),
        party: Xo({
          id: sW().optional().nullable(),
          size: go(yW()).optional().nullable()
        }).optional().nullable(),
        assets: Xo({
          large_image: sW().nullable(),
          large_text: sW().nullable(),
          large_url: sW().url().optional().nullable(),
          small_image: sW().nullable(),
          small_text: sW().nullable(),
          small_url: sW().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Xo({
          join: sW(),
          match: sW()
        }).partial().optional().nullable(),
        instance: jW().optional().nullable(),
        flags: yW().optional().nullable()
      }),
      Mm = Xo({
        id: sW(),
        type: om({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: sW(),
        deny: sW()
      }),
      Jm = {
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
      qm = Xo({
        id: sW(),
        type: om(Jm),
        guild_id: sW().optional().nullable(),
        position: yW().optional().nullable(),
        permission_overwrites: go(Mm).optional().nullable(),
        name: sW().optional().nullable(),
        topic: sW().optional().nullable(),
        nsfw: jW().optional().nullable(),
        last_message_id: sW().optional().nullable(),
        bitrate: yW().optional().nullable(),
        user_limit: yW().optional().nullable(),
        rate_limit_per_user: yW().optional().nullable(),
        recipients: go(km).optional().nullable(),
        icon: sW().optional().nullable(),
        owner_id: sW().optional().nullable(),
        application_id: sW().optional().nullable(),
        parent_id: sW().optional().nullable(),
        last_pin_timestamp: sW().optional().nullable()
      }),
      Hm = Xo({
        user: km,
        guild_id: sW(),
        status: em,
        activities: go(Im),
        client_status: Xo({
          desktop: em,
          mobile: em,
          web: em
        }).partial()
      }),
      um = Xo({
        id: sW(),
        name: sW(),
        color: yW(),
        hoist: jW(),
        position: yW(),
        permissions: sW(),
        managed: jW(),
        mentionable: jW()
      }),
      Tm = (Xo({
        id: sW(),
        name: sW(),
        owner_id: sW(),
        icon: sW().nullable(),
        icon_hash: sW().optional().nullable(),
        splash: sW().nullable(),
        discovery_splash: sW().nullable(),
        owner: jW().optional().nullable(),
        permissions: sW().optional().nullable(),
        region: sW(),
        afk_channel_id: sW().nullable(),
        afk_timeout: yW(),
        widget_enabled: jW().optional().nullable(),
        widget_channel_id: sW().optional().nullable(),
        verification_level: yW(),
        default_message_notifications: yW(),
        explicit_content_filter: yW(),
        roles: go(um),
        emojis: go(bm),
        features: go(sW()),
        mfa_level: yW(),
        application_id: sW().nullable(),
        system_channel_id: sW().nullable(),
        system_channel_flags: yW(),
        rules_channel_id: sW().nullable(),
        joined_at: sW().optional().nullable(),
        large: jW().optional().nullable(),
        unavailable: jW().optional().nullable(),
        member_count: yW().optional().nullable(),
        voice_states: go(Gm).optional().nullable(),
        members: go(hm).optional().nullable(),
        channels: go(qm).optional().nullable(),
        presences: go(Hm).optional().nullable(),
        max_presences: yW().optional().nullable(),
        max_members: yW().optional().nullable(),
        vanity_url_code: sW().nullable(),
        description: sW().nullable(),
        banner: sW().nullable(),
        premium_tier: yW(),
        premium_subscription_count: yW().optional().nullable(),
        preferred_locale: sW(),
        public_updates_channel_id: sW().nullable(),
        max_video_channel_users: yW().optional().nullable(),
        approximate_member_count: yW().optional().nullable(),
        approximate_presence_count: yW().optional().nullable()
      }), Xo({
        id: sW(),
        guild_id: sW(),
        type: yW(),
        name: sW()
      })),
      Ym = Xo({
        id: sW(),
        filename: sW(),
        size: yW(),
        url: sW(),
        proxy_url: sW(),
        height: yW().optional().nullable(),
        width: yW().optional().nullable()
      }),
      sm = Xo({
        text: sW(),
        icon_url: sW().optional().nullable(),
        proxy_icon_url: sW().optional().nullable()
      }),
      ym = Xo({
        url: sW().optional().nullable(),
        proxy_url: sW().optional().nullable(),
        height: yW().optional().nullable(),
        width: yW().optional().nullable()
      }),
      im = ym.omit({
        proxy_url: !0
      }),
      Pm = Xo({
        name: sW().optional().nullable(),
        url: sW().optional().nullable()
      }),
      jm = Xo({
        name: sW().optional().nullable(),
        url: sW().optional().nullable(),
        icon_url: sW().optional().nullable(),
        proxy_icon_url: sW().optional().nullable()
      }),
      rx = Xo({
        name: sW(),
        value: sW(),
        inline: jW()
      }),
      Wx = Xo({
        title: sW().optional().nullable(),
        type: sW().optional().nullable(),
        description: sW().optional().nullable(),
        url: sW().optional().nullable(),
        timestamp: sW().optional().nullable(),
        color: yW().optional().nullable(),
        footer: sm.optional().nullable(),
        image: ym.optional().nullable(),
        thumbnail: ym.optional().nullable(),
        video: im.optional().nullable(),
        provider: Pm.optional().nullable(),
        author: jm.optional().nullable(),
        fields: go(rx).optional().nullable()
      }),
      ox = Xo({
        count: yW(),
        me: jW(),
        emoji: bm
      }),
      mx = Xo({
        type: yW(),
        party_id: sW().optional().nullable()
      }),
      xx = Xo({
        id: sW(),
        cover_image: sW().optional().nullable(),
        description: sW(),
        icon: sW().optional().nullable(),
        name: sW()
      }),
      Vx = Xo({
        message_id: sW().optional().nullable(),
        channel_id: sW().optional().nullable(),
        guild_id: sW().optional().nullable()
      }),
      Zx = Xo({
        id: sW(),
        channel_id: sW(),
        guild_id: sW().optional().nullable(),
        author: km.optional().nullable(),
        member: hm.optional().nullable(),
        content: sW(),
        timestamp: sW(),
        edited_timestamp: sW().optional().nullable(),
        tts: jW(),
        mention_everyone: jW(),
        mentions: go(km),
        mention_roles: go(sW()),
        mention_channels: go(Tm),
        attachments: go(Ym),
        embeds: go(Wx),
        reactions: go(ox).optional().nullable(),
        nonce: So([sW(), yW()]).optional().nullable(),
        pinned: jW(),
        webhook_id: sW().optional().nullable(),
        type: yW(),
        activity: mx.optional().nullable(),
        application: xx.optional().nullable(),
        message_reference: Vx.optional().nullable(),
        flags: yW().optional().nullable(),
        stickers: go(Vo()).optional().nullable(),
        referenced_message: Vo().optional().nullable()
      }),
      dx = Xo({
        id: sW(),
        name: sW()
      }),
      Rx = Xo({
        type: om({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: yW(),
        name: sW()
      }),
      gx = Xo({
        type: om({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: jW(),
        threshold: yW(),
        shortcut: go(Rx),
        delay: yW()
      }),
      Xx = Xo({
        device_id: sW(),
        volume: yW(),
        available_devices: go(dx)
      }),
      nx = (Xo({
        type: om({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: sW(),
        vendor: Xo({
          name: sW(),
          url: sW()
        }),
        model: Xo({
          name: sW(),
          url: sW()
        }),
        related: go(sW()),
        echo_cancellation: jW().optional().nullable(),
        noise_suppression: jW().optional().nullable(),
        automatic_gain_control: jW().optional().nullable(),
        hardware_mute: jW().optional().nullable()
      }), Xo({
        id: sW(),
        name: sW(),
        type: om({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Xo({
          amount: yW(),
          currency: sW()
        }),
        application_id: sW(),
        flags: yW(),
        release_date: sW().nullable()
      })),
      Sx = Xo({
        id: sW(),
        sku_id: sW(),
        application_id: sW(),
        user_id: sW(),
        gift_code_flags: yW(),
        type: om({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: sW().optional().nullable(),
        branches: go(sW()).optional().nullable(),
        starts_at: sW().optional().nullable(),
        ends_at: sW().optional().nullable(),
        parent_id: sW().optional().nullable(),
        consumed: jW().optional().nullable(),
        deleted: jW().optional().nullable(),
        gift_code_batch_id: sW().optional().nullable()
      }),
      Ex = (om({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), om({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Bx = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Nx = (om(Bx), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Ux = (om(Nx), "ERROR");
    var zx;
    ! function(rr) {
      rr.READY = "READY", rr.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", rr.SPEAKING_START = "SPEAKING_START", rr.SPEAKING_STOP = "SPEAKING_STOP", rr.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", rr.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", rr.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", rr.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", rr.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", rr.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", rr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", rr.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", rr.ACTIVITY_JOIN = "ACTIVITY_JOIN", rr.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(zx || (zx = {}));
    const Dx = wm.extend({
        evt: Fo(zx),
        nonce: sW().nullable(),
        cmd: Lo(Am),
        data: Xo({}).passthrough()
      }),
      px = wm.extend({
        evt: Lo(Ux),
        data: Xo({
          code: yW(),
          message: sW().optional()
        }).passthrough(),
        cmd: Fo(fm),
        nonce: sW().nullable()
      }),
      Kx = Dx.extend({
        evt: sW()
      }),
      Lx = So([Dx, Kx, px]);
    const lx = {
      [zx.READY]: {
        payload: Dx.extend({
          evt: Lo(zx.READY),
          data: Xo({
            v: yW(),
            config: Xo({
              cdn_host: sW().optional(),
              api_endpoint: sW(),
              environment: sW()
            }),
            user: Xo({
              id: sW(),
              username: sW(),
              discriminator: sW(),
              avatar: sW().optional()
            }).optional()
          })
        })
      },
      [zx.VOICE_STATE_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.VOICE_STATE_UPDATE),
          data: tm
        }),
        subscribeArgs: Xo({
          channel_id: sW()
        })
      },
      [zx.SPEAKING_START]: {
        payload: Dx.extend({
          evt: Lo(zx.SPEAKING_START),
          data: Xo({
            lobby_id: sW().optional(),
            channel_id: sW().optional(),
            user_id: sW()
          })
        }),
        subscribeArgs: Xo({
          lobby_id: sW().nullable().optional(),
          channel_id: sW().nullable().optional()
        })
      },
      [zx.SPEAKING_STOP]: {
        payload: Dx.extend({
          evt: Lo(zx.SPEAKING_STOP),
          data: Xo({
            lobby_id: sW().optional(),
            channel_id: sW().optional(),
            user_id: sW()
          })
        }),
        subscribeArgs: Xo({
          lobby_id: sW().nullable().optional(),
          channel_id: sW().nullable().optional()
        })
      },
      [zx.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Xo({
            layout_mode: om(Nx)
          })
        })
      },
      [zx.ORIENTATION_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.ORIENTATION_UPDATE),
          data: Xo({
            screen_orientation: om(Bx),
            orientation: Fo(jo)
          })
        })
      },
      [zx.CURRENT_USER_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.CURRENT_USER_UPDATE),
          data: km
        })
      },
      [zx.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.CURRENT_GUILD_MEMBER_UPDATE),
          data: cm
        }),
        subscribeArgs: Xo({
          guild_id: sW()
        })
      },
      [zx.ENTITLEMENT_CREATE]: {
        payload: Dx.extend({
          evt: Lo(zx.ENTITLEMENT_CREATE),
          data: Xo({
            entitlement: Sx
          })
        })
      },
      [zx.THERMAL_STATE_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.THERMAL_STATE_UPDATE),
          data: Xo({
            thermal_state: Ex
          })
        })
      },
      [zx.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Xo({
            participants: Rm.shape.participants
          })
        })
      },
      [zx.RELATIONSHIP_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.RELATIONSHIP_UPDATE),
          data: Om
        })
      },
      [zx.ACTIVITY_JOIN]: {
        payload: Dx.extend({
          evt: Lo(zx.ACTIVITY_JOIN),
          data: Xo({
            applicationId: sW(),
            secret: sW()
          })
        })
      },
      [zx.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Dx.extend({
          evt: Lo(zx.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Xo({
            quest_id: sW(),
            is_enrolled: jW(),
            enrolled_at: sW().date()
          })
        })
      }
    };
    const Qx = Xo({}).nullable(),
      Fx = Xo({
        code: sW()
      }),
      ax = Xo({
        guilds: go(Xo({
          id: sW(),
          name: sW()
        }))
      }),
      Cx = Xo({
        id: sW(),
        name: sW(),
        icon_url: sW().optional(),
        members: go(hm)
      }),
      Ax = Xo({
        id: sW(),
        type: om(Jm),
        guild_id: sW().optional().nullable(),
        name: sW().optional().nullable(),
        topic: sW().optional().nullable(),
        bitrate: yW().optional().nullable(),
        user_limit: yW().optional().nullable(),
        position: yW().optional().nullable(),
        voice_states: go(tm),
        messages: go(Zx)
      }),
      fx = Xo({
        channels: go(qm)
      }),
      wx = (Ax.nullable(), Ax.nullable()),
      Ox = Ax.nullable(),
      kx = (Xo({
        input: Xx,
        output: Xx,
        mode: gx,
        automatic_gain_control: jW(),
        echo_cancellation: jW(),
        noise_suppression: jW(),
        qos: jW(),
        silence_warning: jW(),
        deaf: jW(),
        mute: jW()
      }), Xo({
        evt: sW()
      })),
      hx = Xo({
        shortcut: Rx
      }),
      cx = Im,
      bx = Xo({
        skus: go(nx)
      }),
      Gx = Xo({
        entitlements: go(Sx)
      }),
      tx = go(Sx).nullable(),
      ex = Xo({
        use_interactive_pip: jW()
      }),
      Ix = Xo({
        locale: sW()
      }),
      vx = Xo({
        enabled: jW()
      }),
      Mx = Xo({
        permissions: PW().or(sW())
      }),
      Jx = mm(Xo({
        opened: jW().or(mo())
      }).default({
        opened: null
      })),
      qx = Xo({
        iosKeyboardResizesView: Ao(jW())
      }),
      Hx = wm.extend({
        cmd: Fo(fm),
        evt: mo()
      });

    function ux(rr) {
      let {
        cmd: Wr,
        data: or
      } = rr;
      switch (Wr) {
        case fm.AUTHORIZE:
          return Fx.parse(or);
        case fm.CAPTURE_SHORTCUT:
          return hx.parse(or);
        case fm.ENCOURAGE_HW_ACCELERATION:
          return vx.parse(or);
        case fm.GET_CHANNEL:
          return Ax.parse(or);
        case fm.GET_CHANNELS:
          return fx.parse(or);
        case fm.GET_CHANNEL_PERMISSIONS:
          return Mx.parse(or);
        case fm.GET_GUILD:
          return Cx.parse(or);
        case fm.GET_GUILDS:
          return ax.parse(or);
        case fm.GET_PLATFORM_BEHAVIORS:
          return qx.parse(or);
        case fm.GET_CHANNEL:
          return Ax.parse(or);
        case fm.SELECT_TEXT_CHANNEL:
          return Ox.parse(or);
        case fm.SELECT_VOICE_CHANNEL:
          return wx.parse(or);
        case fm.SET_ACTIVITY:
          return cx.parse(or);
        case fm.GET_SKUS_EMBEDDED:
          return bx.parse(or);
        case fm.GET_ENTITLEMENTS_EMBEDDED:
          return Gx.parse(or);
        case fm.SET_CONFIG:
          return ex.parse(or);
        case fm.START_PURCHASE:
          return tx.parse(or);
        case fm.SUBSCRIBE:
        case fm.UNSUBSCRIBE:
          return kx.parse(or);
        case fm.USER_SETTINGS_GET_LOCALE:
          return Ix.parse(or);
        case fm.OPEN_EXTERNAL_LINK:
          return Jx.parse(or);
        case fm.SET_ORIENTATION_LOCK_STATE:
        case fm.SET_CERTIFIED_DEVICES:
        case fm.SEND_ANALYTICS_EVENT:
        case fm.OPEN_INVITE_DIALOG:
        case fm.CAPTURE_LOG:
        case fm.GET_SKUS:
        case fm.GET_ENTITLEMENTS:
          return Qx.parse(or);
        case fm.AUTHENTICATE:
        case fm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case fm.GET_QUEST:
        case fm.GET_QUEST_ENROLLMENT_STATUS:
        case fm.GET_RELATIONSHIPS:
        case fm.GET_USER:
        case fm.INITIATE_IMAGE_UPLOAD:
        case fm.INVITE_USER_EMBEDDED:
        case fm.OPEN_SHARE_MOMENT_DIALOG:
        case fm.QUEST_START_TIMER:
        case fm.REQUEST_PROXY_TICKET_REFRESH:
        case fm.SHARE_INTERACTION:
        case fm.SHARE_LINK:
          const {
            response: rr
          } = Cm[Wr];
          return rr.parse(or);
        default:
          ! function(rr, Wr) {
            throw Wr
          }(0, new Error(`Unrecognized command ${Wr}`))
      }
    }
    Xo({
      frame_id: sW(),
      platform: Fo(rm).optional().nullable()
    }), Xo({
      v: Lo(1),
      encoding: Lo("json").optional(),
      client_id: sW(),
      frame_id: sW()
    });
    const Tx = Xo({
        code: yW(),
        message: sW().optional()
      }),
      Yx = Xo({
        evt: sW().nullable(),
        nonce: sW().nullable(),
        data: Vo().nullable(),
        cmd: sW()
      }).passthrough();

    function sx(rr) {
      const Wr = Yx.parse(rr);
      return null != Wr.evt ? Wr.evt === Ux ? px.parse(Wr) : function(rr) {
        const Wr = rr.evt;
        if (!(Wr in zx)) throw new Error(`Unrecognized event type ${rr.evt}`);
        return lx[Wr].payload.parse(rr)
      }(Lx.parse(Wr)) : function(rr) {
        return Object.assign(Object.assign({}, rr), {
          data: ux(rr)
        })
      }(Hx.passthrough().parse(Wr))
    }

    function yx(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const xr = wm.extend({
        cmd: Lo(Wr),
        data: or
      });
      return async or => {
        const Vr = await rr({
          cmd: Wr,
          args: or,
          transfer: mr(or)
        });
        return xr.parse(Vr).data
      }
    }

    function ix(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const or = Cm[rr].response,
        mr = wm.extend({
          cmd: Lo(rr),
          data: or
        });
      return or => async xr => {
        const Vr = await or({
          cmd: rr,
          args: xr,
          transfer: Wr(xr)
        });
        return mr.parse(Vr).data
      }
    }
    const Px = rr => yx(rr, fm.AUTHORIZE, Fx),
      jx = rr => yx(rr, fm.CAPTURE_LOG, Qx),
      rV = rr => yx(rr, fm.ENCOURAGE_HW_ACCELERATION, vx),
      WV = rr => yx(rr, fm.GET_CHANNEL, Ax),
      oV = rr => yx(rr, fm.GET_ENTITLEMENTS_EMBEDDED, Gx),
      mV = rr => yx(rr, fm.GET_SKUS_EMBEDDED, bx),
      xV = rr => yx(rr, fm.GET_CHANNEL_PERMISSIONS, Mx),
      VV = rr => yx(rr, fm.GET_PLATFORM_BEHAVIORS, qx),
      ZV = rr => yx(rr, fm.OPEN_EXTERNAL_LINK, Jx),
      dV = rr => yx(rr, fm.OPEN_INVITE_DIALOG, Qx);
    Im.OE({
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
      type: Im.shape.type.optional(),
      instance: Im.shape.instance.optional()
    }).nullable();
    const RV = rr => yx(rr, fm.SET_ACTIVITY, cx),
      gV = rr => yx(rr, fm.SET_CONFIG, ex);
    const XV = rr => ({
        lock_state: rr.lock_state,
        picture_in_picture_lock_state: rr.picture_in_picture_lock_state
      }),
      nV = rr => function(rr) {
        let {
          sendCommand: Wr,
          cmd: or,
          response: mr,
          fallbackTransform: xr,
          transferTransform: Vr = () => {}
        } = rr;
        const Zr = wm.extend({
          cmd: Lo(or),
          data: mr
        });
        return async rr => {
          try {
            const mr = await Wr({
              cmd: or,
              args: rr,
              transfer: Vr(rr)
            });
            return Zr.parse(mr).data
          } catch (mr) {
            if (mr.code === Po.INVALID_PAYLOAD) {
              const mr = xr(rr),
                dr = await Wr({
                  cmd: or,
                  args: mr,
                  transfer: Vr(mr)
                });
              return Zr.parse(dr).data
            }
            throw mr
          }
        }
      }({
        sendCommand: rr,
        cmd: fm.SET_ORIENTATION_LOCK_STATE,
        response: Qx,
        fallbackTransform: XV
      }),
      SV = rr => yx(rr, fm.START_PURCHASE, tx),
      EV = rr => yx(rr, fm.USER_SETTINGS_GET_LOCALE, Ix),
      BV = ix(Qm.AUTHENTICATE),
      NV = ix(Qm.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      UV = ix(Qm.GET_QUEST),
      zV = ix(Qm.GET_QUEST_ENROLLMENT_STATUS),
      DV = ix(Qm.GET_RELATIONSHIPS),
      pV = ix(Qm.GET_USER),
      KV = ix(Qm.INITIATE_IMAGE_UPLOAD),
      LV = ix(Qm.INVITE_USER_EMBEDDED),
      lV = ix(Qm.OPEN_SHARE_MOMENT_DIALOG),
      QV = ix(Qm.QUEST_START_TIMER),
      FV = ix(Qm.REQUEST_PROXY_TICKET_REFRESH),
      aV = ix(Qm.SHARE_INTERACTION),
      CV = ix(Qm.SHARE_LINK);
    class AV extends Error {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Wr), this.code = rr, this.message = Wr, this.name = "Discord SDK Error"
      }
    }
    const fV = ["log", "warn", "debug", "info", "error"];
    var wV = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let OV;
    const kV = new Uint8Array(16);
    const hV = [];
    for (let LZ = 0; LZ < 256; ++LZ) hV.push((LZ + 256).toString(16).slice(1));

    function cV(rr, Wr, or) {
      if (wV.randomUUID && !Wr && !rr) return wV.randomUUID();
      const mr = (rr = rr || {}).random ?? rr.rng?.() ?? function() {
        if (!OV) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          OV = crypto.getRandomValues.bind(crypto)
        }
        return OV(kV)
      }();
      if (mr.length < 16) throw new Error("Random bytes length must be >= 16");
      return mr[6] = 15 & mr[6] | 64, mr[8] = 63 & mr[8] | 128,
        function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (hV[rr[Wr + 0]] + hV[rr[Wr + 1]] + hV[rr[Wr + 2]] + hV[rr[Wr + 3]] + "-" + hV[rr[Wr + 4]] + hV[rr[Wr + 5]] + "-" + hV[rr[Wr + 6]] + hV[rr[Wr + 7]] + "-" + hV[rr[Wr + 8]] + hV[rr[Wr + 9]] + "-" + hV[rr[Wr + 10]] + hV[rr[Wr + 11]] + hV[rr[Wr + 12]] + hV[rr[Wr + 13]] + hV[rr[Wr + 14]] + hV[rr[Wr + 15]]).toLowerCase()
        }(mr)
    }
    var bV;
    ! function(rr) {
      rr[rr.HANDSHAKE = 0] = "HANDSHAKE", rr[rr.FRAME = 1] = "FRAME", rr[rr.CLOSE = 2] = "CLOSE", rr[rr.HELLO = 3] = "HELLO"
    }(bV || (bV = {}));
    const GV = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class tV {
      getTransfer(rr) {
        var Wr;
        switch (rr.cmd) {
          case fm.SUBSCRIBE:
          case fm.UNSUBSCRIBE:
            return;
          default:
            return null !== (Wr = rr.transfer) && void 0 !== Wr ? Wr : void 0
        }
      }
      constructor(rr, Wr) {
        var or;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new nr, this.pendingCommands = new Map, this.sendCommand = rr => {
            var Wr;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const or = cV();
            null === (Wr = this.source) || void 0 === Wr || Wr.postMessage([bV.FRAME, Object.assign(Object.assign({}, rr), {
              nonce: or
            })], this.sourceOrigin, this.getTransfer(rr));
            return new Promise(((rr, Wr) => {
              this.pendingCommands.set(or, {
                resolve: rr,
                reject: Wr
              })
            }))
          }, this.commands = (or = this.sendCommand, {
            authorize: Px(or),
            captureLog: jx(or),
            encourageHardwareAcceleration: rV(or),
            getChannel: WV(or),
            getChannelPermissions: xV(or),
            getEntitlements: oV(or),
            getPlatformBehaviors: VV(or),
            getSkus: mV(or),
            openExternalLink: ZV(or),
            openInviteDialog: dV(or),
            setActivity: RV(or),
            setConfig: gV(or),
            setOrientationLockState: nV(or),
            startPurchase: SV(or),
            userSettingsGetLocale: EV(or),
            getInstanceConnectedParticipants: NV(or),
            authenticate: BV(or),
            getActivityInstanceConnectedParticipants: NV(or),
            getQuest: UV(or),
            getQuestEnrollmentStatus: zV(or),
            getRelationships: DV(or),
            getUser: pV(or),
            initiateImageUpload: KV(or),
            inviteUserEmbedded: LV(or),
            openShareMomentDialog: lV(or),
            questStartTimer: QV(or),
            requestProxyTicketRefresh: FV(or),
            shareInteraction: aV(or),
            shareLink: CV(or)
          }), this.handleMessage = rr => {
            if (!GV.has(rr.origin)) return;
            const Wr = rr.data;
            if (!Array.isArray(Wr)) return;
            const [or, mr] = Wr;
            switch (or) {
              case bV.HELLO:
                return;
              case bV.CLOSE:
                return this.handleClose(mr);
              case bV.HANDSHAKE:
                return this.handleHandshake();
              case bV.FRAME:
                return this.handleFrame(mr);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = rr, this.configuration = null !== Wr && void 0 !== Wr ? Wr : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = rm.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const mr = new URLSearchParams(this._getSearch()),
          xr = mr.get("frame_id");
        if (!xr) throw new Error("frame_id query param is not defined");
        this.frameId = xr;
        const Vr = mr.get("instance_id");
        if (!Vr) throw new Error("instance_id query param is not defined");
        this.instanceId = Vr;
        const Zr = mr.get("platform");
        if (!Zr) throw new Error("platform query param is not defined");
        if (Zr !== rm.DESKTOP && Zr !== rm.MOBILE) throw new Error(`Invalid query param "platform" of "${Zr}". Valid values are "${rm.DESKTOP}" or "${rm.MOBILE}"`);
        this.platform = Zr, this.customId = mr.get("custom_id"), this.referrerId = mr.get("referrer_id"), this.guildId = mr.get("guild_id"), this.channelId = mr.get("channel_id"), this.locationId = mr.get("location_id"), this.mobileAppVersion = mr.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var rr;
          return [null !== (rr = window.parent.opener) && void 0 !== rr ? rr : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(rr, Wr) {
        var or;
        window.removeEventListener("message", this.handleMessage);
        const mr = cV();
        null === (or = this.source) || void 0 === or || or.postMessage([bV.CLOSE, {
          code: rr,
          message: Wr,
          nonce: mr
        }], this.sourceOrigin)
      }
      async subscribe(rr, Wr) {
        for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr];
        const [Vr] = mr, Zr = this.eventBus.listenerCount(rr), dr = this.eventBus.on(rr, Wr);
        return Object.values(zx).includes(rr) && rr !== zx.READY && 0 === Zr && await this.sendCommand({
          cmd: fm.SUBSCRIBE,
          args: Vr,
          evt: rr
        }), dr
      }
      async unsubscribe(rr, Wr) {
        for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr];
        const [Vr] = mr;
        return rr !== zx.READY && 1 === this.eventBus.listenerCount(rr) && await this.sendCommand({
          cmd: fm.UNSUBSCRIBE,
          evt: rr,
          args: Vr
        }), this.eventBus.off(rr, Wr)
      }
      async ready() {
        this.isReady || await new Promise((rr => {
          this.eventBus.once(zx.READY, rr)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (rr) {
          return -1
        }
        return -1
      }
      handshake() {
        var rr;
        const Wr = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          or = this.parseMajorMobileVersion();
        (this.platform === rm.DESKTOP || or >= 250) && (Wr.sdk_version = this.sdkVersion), null === (rr = this.source) || void 0 === rr || rr.postMessage([bV.HANDSHAKE, Wr], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(zx.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const rr = (rr, Wr) => {
          this.commands.captureLog({
            level: rr,
            message: Wr
          })
        };
        fV.forEach((Wr => {
          ! function(rr, Wr, or) {
            const mr = rr[Wr],
              xr = rr;
            mr && (rr[Wr] = function() {
              const rr = [].slice.call(arguments),
                Vr = "" + rr.join(" ");
              or(Wr, Vr), mr.apply(xr, rr)
            })
          }(console, Wr, rr)
        }))
      }
      handleClose(rr) {
        Tx.parse(rr)
      }
      handleHandshake() {}
      handleFrame(rr) {
        var Wr, or;
        let mr;
        try {
          mr = sx(rr)
        } catch (xr) {
          return console.error("Failed to parse", rr), void console.error(xr)
        }
        if ("DISPATCH" === mr.cmd) this.eventBus.emit(mr.evt, mr.data);
        else {
          if (mr.evt === Ux) {
            if (null != mr.nonce) return null === (Wr = this.pendingCommands.get(mr.nonce)) || void 0 === Wr || Wr.reject(mr.data), void this.pendingCommands.delete(mr.nonce);
            this.eventBus.emit("error", new AV(mr.data.code, mr.data.message))
          }
          if (null == mr.nonce) return void console.error("Missing nonce", rr);
          null === (or = this.pendingCommands.get(mr.nonce)) || void 0 === or || or.resolve(mr), this.pendingCommands.delete(mr.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var eV, IV = 1e9,
      vV = !0,
      MV = "[DecimalError] ",
      JV = MV + "Invalid argument: ",
      qV = MV + "Exponent out of range: ",
      HV = Math.floor,
      uV = Math.pow,
      TV = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      YV = 1e7,
      sV = 9007199254740991,
      yV = HV(1286742750677284.5),
      iV = {};

    function PV(rr, Wr) {
      var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr = rr.constructor,
        nr = Xr.precision;
      if (!rr.s || !Wr.s) return Wr.s || (Wr = new Xr(rr)), vV ? RZ(Wr, nr) : Wr;
      if (Rr = rr.d, gr = Wr.d, Zr = rr.e, xr = Wr.e, Rr = Rr.slice(), Vr = Zr - xr) {
        for (Vr < 0 ? (mr = Rr, Vr = -Vr, dr = gr.length) : (mr = gr, xr = Zr, dr = Rr.length), Vr > (dr = (Zr = Math.ceil(nr / 7)) > dr ? Zr + 1 : dr + 1) && (Vr = dr, mr.length = 1), mr.reverse(); Vr--;) mr.push(0);
        mr.reverse()
      }
      for ((dr = Rr.length) - (Vr = gr.length) < 0 && (Vr = dr, mr = gr, gr = Rr, Rr = mr), or = 0; Vr;) or = (Rr[--Vr] = Rr[Vr] + gr[Vr] + or) / YV | 0, Rr[Vr] %= YV;
      for (or && (Rr.unshift(or), ++xr), dr = Rr.length; 0 == Rr[--dr];) Rr.pop();
      return Wr.d = Rr, Wr.e = xr, vV ? RZ(Wr, nr) : Wr
    }

    function jV(rr, Wr, or) {
      if (rr !== ~~rr || rr < Wr || rr > or) throw Error(JV + rr)
    }

    function rZ(rr) {
      var Wr, or, mr, xr = rr.length - 1,
        Vr = "",
        Zr = rr[0];
      if (xr > 0) {
        for (Vr += Zr, Wr = 1; Wr < xr; Wr++)(or = 7 - (mr = rr[Wr] + "").length) && (Vr += VZ(or)), Vr += mr;
        (or = 7 - (mr = (Zr = rr[Wr]) + "").length) && (Vr += VZ(or))
      } else if (0 === Zr) return "0";
      for (; Zr % 10 === 0;) Zr /= 10;
      return Vr + Zr
    }
    iV.absoluteValue = iV.abs = function() {
      var rr = new this.constructor(this);
      return rr.s && (rr.s = 1), rr
    }, iV.comparedTo = iV.cmp = function(rr) {
      var Wr, or, mr, xr, Vr = this;
      if (rr = new Vr.constructor(rr), Vr.s !== rr.s) return Vr.s || -rr.s;
      if (Vr.e !== rr.e) return Vr.e > rr.e ^ Vr.s < 0 ? 1 : -1;
      for (Wr = 0, or = (mr = Vr.d.length) < (xr = rr.d.length) ? mr : xr; Wr < or; ++Wr)
        if (Vr.d[Wr] !== rr.d[Wr]) return Vr.d[Wr] > rr.d[Wr] ^ Vr.s < 0 ? 1 : -1;
      return mr === xr ? 0 : mr > xr ^ Vr.s < 0 ? 1 : -1
    }, iV.decimalPlaces = iV.dp = function() {
      var rr = this,
        Wr = rr.d.length - 1,
        or = 7 * (Wr - rr.e);
      if (Wr = rr.d[Wr])
        for (; Wr % 10 == 0; Wr /= 10) or--;
      return or < 0 ? 0 : or
    }, iV.dividedBy = iV.div = function(rr) {
      return WZ(this, new this.constructor(rr))
    }, iV.dividedToIntegerBy = iV.idiv = function(rr) {
      var Wr = this.constructor;
      return RZ(WZ(this, new Wr(rr), 0, 1), Wr.precision)
    }, iV.equals = iV.eq = function(rr) {
      return !this.cmp(rr)
    }, iV.exponent = function() {
      return mZ(this)
    }, iV.greaterThan = iV.gt = function(rr) {
      return this.cmp(rr) > 0
    }, iV.greaterThanOrEqualTo = iV.gte = function(rr) {
      return this.cmp(rr) >= 0
    }, iV.isInteger = iV.isint = function() {
      return this.e > this.d.length - 2
    }, iV.isNegative = iV.isneg = function() {
      return this.s < 0
    }, iV.isPositive = iV.ispos = function() {
      return this.s > 0
    }, iV.isZero = function() {
      return 0 === this.s
    }, iV.lessThan = iV.lt = function(rr) {
      return this.cmp(rr) < 0
    }, iV.lessThanOrEqualTo = iV.lte = function(rr) {
      return this.cmp(rr) < 1
    }, iV.logarithm = iV.log = function(rr) {
      var Wr, or = this,
        mr = or.constructor,
        xr = mr.precision,
        Vr = xr + 5;
      if (void 0 === rr) rr = new mr(10);
      else if ((rr = new mr(rr)).s < 1 || rr.eq(eV)) throw Error(MV + "NaN");
      if (or.s < 1) throw Error(MV + (or.s ? "NaN" : "-Infinity"));
      return or.eq(eV) ? new mr(0) : (vV = !1, Wr = WZ(ZZ(or, Vr), ZZ(rr, Vr), Vr), vV = !0, RZ(Wr, xr))
    }, iV.minus = iV.sub = function(rr) {
      var Wr = this;
      return rr = new Wr.constructor(rr), Wr.s == rr.s ? gZ(Wr, rr) : PV(Wr, (rr.s = -rr.s, rr))
    }, iV.modulo = iV.mod = function(rr) {
      var Wr, or = this,
        mr = or.constructor,
        xr = mr.precision;
      if (!(rr = new mr(rr)).s) throw Error(MV + "NaN");
      return or.s ? (vV = !1, Wr = WZ(or, rr, 0, 1).times(rr), vV = !0, or.minus(Wr)) : RZ(new mr(or), xr)
    }, iV.naturalExponential = iV.exp = function() {
      return oZ(this)
    }, iV.naturalLogarithm = iV.ln = function() {
      return ZZ(this)
    }, iV.negated = iV.neg = function() {
      var rr = new this.constructor(this);
      return rr.s = -rr.s || 0, rr
    }, iV.plus = iV.add = function(rr) {
      var Wr = this;
      return rr = new Wr.constructor(rr), Wr.s == rr.s ? PV(Wr, rr) : gZ(Wr, (rr.s = -rr.s, rr))
    }, iV.precision = iV.sd = function(rr) {
      var Wr, or, mr, xr = this;
      if (void 0 !== rr && rr !== !!rr && 1 !== rr && 0 !== rr) throw Error(JV + rr);
      if (Wr = mZ(xr) + 1, or = 7 * (mr = xr.d.length - 1) + 1, mr = xr.d[mr]) {
        for (; mr % 10 == 0; mr /= 10) or--;
        for (mr = xr.d[0]; mr >= 10; mr /= 10) or++
      }
      return rr && Wr > or ? Wr : or
    }, iV.squareRoot = iV.sqrt = function() {
      var rr, Wr, or, mr, xr, Vr, Zr, dr = this,
        Rr = dr.constructor;
      if (dr.s < 1) {
        if (!dr.s) return new Rr(0);
        throw Error(MV + "NaN")
      }
      for (rr = mZ(dr), vV = !1, 0 == (xr = Math.sqrt(+dr)) || xr == 1 / 0 ? (((Wr = rZ(dr.d)).length + rr) % 2 == 0 && (Wr += "0"), xr = Math.sqrt(Wr), rr = HV((rr + 1) / 2) - (rr < 0 || rr % 2), mr = new Rr(Wr = xr == 1 / 0 ? "5e" + rr : (Wr = xr.toExponential()).slice(0, Wr.indexOf("e") + 1) + rr)) : mr = new Rr(xr.toString()), xr = Zr = (or = Rr.precision) + 3;;)
        if (mr = (Vr = mr).plus(WZ(dr, Vr, Zr + 2)).times(.5), rZ(Vr.d).slice(0, Zr) === (Wr = rZ(mr.d)).slice(0, Zr)) {
          if (Wr = Wr.slice(Zr - 3, Zr + 1), xr == Zr && "4999" == Wr) {
            if (RZ(Vr, or + 1, 0), Vr.times(Vr).eq(dr)) {
              mr = Vr;
              break
            }
          } else if ("9999" != Wr) break;
          Zr += 4
        } return vV = !0, RZ(mr, or)
    }, iV.times = iV.mul = function(rr) {
      var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr = this,
        nr = Xr.constructor,
        Sr = Xr.d,
        Er = (rr = new nr(rr)).d;
      if (!Xr.s || !rr.s) return new nr(0);
      for (rr.s *= Xr.s, or = Xr.e + rr.e, (Rr = Sr.length) < (gr = Er.length) && (Vr = Sr, Sr = Er, Er = Vr, Zr = Rr, Rr = gr, gr = Zr), Vr = [], mr = Zr = Rr + gr; mr--;) Vr.push(0);
      for (mr = gr; --mr >= 0;) {
        for (Wr = 0, xr = Rr + mr; xr > mr;) dr = Vr[xr] + Er[mr] * Sr[xr - mr - 1] + Wr, Vr[xr--] = dr % YV | 0, Wr = dr / YV | 0;
        Vr[xr] = (Vr[xr] + Wr) % YV | 0
      }
      for (; !Vr[--Zr];) Vr.pop();
      return Wr ? ++or : Vr.shift(), rr.d = Vr, rr.e = or, vV ? RZ(rr, nr.precision) : rr
    }, iV.toDecimalPlaces = iV.todp = function(rr, Wr) {
      var or = this,
        mr = or.constructor;
      return or = new mr(or), void 0 === rr ? or : (jV(rr, 0, IV), void 0 === Wr ? Wr = mr.rounding : jV(Wr, 0, 8), RZ(or, rr + mZ(or) + 1, Wr))
    }, iV.toExponential = function(rr, Wr) {
      var or, mr = this,
        xr = mr.constructor;
      return void 0 === rr ? or = XZ(mr, !0) : (jV(rr, 0, IV), void 0 === Wr ? Wr = xr.rounding : jV(Wr, 0, 8), or = XZ(mr = RZ(new xr(mr), rr + 1, Wr), !0, rr + 1)), or
    }, iV.toFixed = function(rr, Wr) {
      var or, mr, xr = this,
        Vr = xr.constructor;
      return void 0 === rr ? XZ(xr) : (jV(rr, 0, IV), void 0 === Wr ? Wr = Vr.rounding : jV(Wr, 0, 8), or = XZ((mr = RZ(new Vr(xr), rr + mZ(xr) + 1, Wr)).abs(), !1, rr + mZ(mr) + 1), xr.isneg() && !xr.isZero() ? "-" + or : or)
    }, iV.toInteger = iV.toint = function() {
      var rr = this,
        Wr = rr.constructor;
      return RZ(new Wr(rr), mZ(rr) + 1, Wr.rounding)
    }, iV.toNumber = function() {
      return +this
    }, iV.toPower = iV.pow = function(rr) {
      var Wr, or, mr, xr, Vr, Zr, dr = this,
        Rr = dr.constructor,
        gr = +(rr = new Rr(rr));
      if (!rr.s) return new Rr(eV);
      if (!(dr = new Rr(dr)).s) {
        if (rr.s < 1) throw Error(MV + "Infinity");
        return dr
      }
      if (dr.eq(eV)) return dr;
      if (mr = Rr.precision, rr.eq(eV)) return RZ(dr, mr);
      if (Zr = (Wr = rr.e) >= (or = rr.d.length - 1), Vr = dr.s, Zr) {
        if ((or = gr < 0 ? -gr : gr) <= sV) {
          for (xr = new Rr(eV), Wr = Math.ceil(mr / 7 + 4), vV = !1; or % 2 && nZ((xr = xr.times(dr)).d, Wr), 0 !== (or = HV(or / 2));) nZ((dr = dr.times(dr)).d, Wr);
          return vV = !0, rr.s < 0 ? new Rr(eV).div(xr) : RZ(xr, mr)
        }
      } else if (Vr < 0) throw Error(MV + "NaN");
      return Vr = Vr < 0 && 1 & rr.d[Math.max(Wr, or)] ? -1 : 1, dr.s = 1, vV = !1, xr = rr.times(ZZ(dr, mr + 12)), vV = !0, (xr = oZ(xr)).s = Vr, xr
    }, iV.toPrecision = function(rr, Wr) {
      var or, mr, xr = this,
        Vr = xr.constructor;
      return void 0 === rr ? mr = XZ(xr, (or = mZ(xr)) <= Vr.toExpNeg || or >= Vr.toExpPos) : (jV(rr, 1, IV), void 0 === Wr ? Wr = Vr.rounding : jV(Wr, 0, 8), mr = XZ(xr = RZ(new Vr(xr), rr, Wr), rr <= (or = mZ(xr)) || or <= Vr.toExpNeg, rr)), mr
    }, iV.toSignificantDigits = iV.tosd = function(rr, Wr) {
      var or = this.constructor;
      return void 0 === rr ? (rr = or.precision, Wr = or.rounding) : (jV(rr, 1, IV), void 0 === Wr ? Wr = or.rounding : jV(Wr, 0, 8)), RZ(new or(this), rr, Wr)
    }, iV.toString = iV.valueOf = iV.val = iV.toJSON = iV[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var rr = this,
        Wr = mZ(rr),
        or = rr.constructor;
      return XZ(rr, Wr <= or.toExpNeg || Wr >= or.toExpPos)
    };
    var WZ = function() {
      function rr(rr, Wr) {
        var or, mr = 0,
          xr = rr.length;
        for (rr = rr.slice(); xr--;) or = rr[xr] * Wr + mr, rr[xr] = or % YV | 0, mr = or / YV | 0;
        return mr && rr.unshift(mr), rr
      }

      function Wr(rr, Wr, or, mr) {
        var xr, Vr;
        if (or != mr) Vr = or > mr ? 1 : -1;
        else
          for (xr = Vr = 0; xr < or; xr++)
            if (rr[xr] != Wr[xr]) {
              Vr = rr[xr] > Wr[xr] ? 1 : -1;
              break
            } return Vr
      }

      function or(rr, Wr, or) {
        for (var mr = 0; or--;) rr[or] -= mr, mr = rr[or] < Wr[or] ? 1 : 0, rr[or] = mr * YV + rr[or] - Wr[or];
        for (; !rr[0] && rr.length > 1;) rr.shift()
      }
      return function(mr, xr, Vr, Zr) {
        var dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, Fr, ar = mr.constructor,
          Cr = mr.s == xr.s ? 1 : -1,
          Ar = mr.d,
          fr = xr.d;
        if (!mr.s) return new ar(mr);
        if (!xr.s) throw Error(MV + "Division by zero");
        for (Rr = mr.e - xr.e, Qr = fr.length, Lr = Ar.length, Br = (Er = new ar(Cr)).d = [], gr = 0; fr[gr] == (Ar[gr] || 0);) ++gr;
        if (fr[gr] > (Ar[gr] || 0) && --Rr, (Dr = null == Vr ? Vr = ar.precision : Zr ? Vr + (mZ(mr) - mZ(xr)) + 1 : Vr) < 0) return new ar(0);
        if (Dr = Dr / 7 + 2 | 0, gr = 0, 1 == Qr)
          for (Xr = 0, fr = fr[0], Dr++;
            (gr < Lr || Xr) && Dr--; gr++) pr = Xr * YV + (Ar[gr] || 0), Br[gr] = pr / fr | 0, Xr = pr % fr | 0;
        else {
          for ((Xr = YV / (fr[0] + 1) | 0) > 1 && (fr = rr(fr, Xr), Ar = rr(Ar, Xr), Qr = fr.length, Lr = Ar.length), Kr = Qr, Ur = (Nr = Ar.slice(0, Qr)).length; Ur < Qr;) Nr[Ur++] = 0;
          (Fr = fr.slice()).unshift(0), lr = fr[0], fr[1] >= YV / 2 && ++lr;
          do {
            Xr = 0, (dr = Wr(fr, Nr, Qr, Ur)) < 0 ? (zr = Nr[0], Qr != Ur && (zr = zr * YV + (Nr[1] || 0)), (Xr = zr / lr | 0) > 1 ? (Xr >= YV && (Xr = YV - 1), 1 == (dr = Wr(nr = rr(fr, Xr), Nr, Sr = nr.length, Ur = Nr.length)) && (Xr--, or(nr, Qr < Sr ? Fr : fr, Sr))) : (0 == Xr && (dr = Xr = 1), nr = fr.slice()), (Sr = nr.length) < Ur && nr.unshift(0), or(Nr, nr, Ur), -1 == dr && (dr = Wr(fr, Nr, Qr, Ur = Nr.length)) < 1 && (Xr++, or(Nr, Qr < Ur ? Fr : fr, Ur)), Ur = Nr.length) : 0 === dr && (Xr++, Nr = [0]), Br[gr++] = Xr, dr && Nr[0] ? Nr[Ur++] = Ar[Kr] || 0 : (Nr = [Ar[Kr]], Ur = 1)
          } while ((Kr++ < Lr || void 0 !== Nr[0]) && Dr--)
        }
        return Br[0] || Br.shift(), Er.e = Rr, RZ(Er, Zr ? Vr + mZ(Er) + 1 : Vr)
      }
    }();

    function oZ(rr, Wr) {
      var or, mr, xr, Vr, Zr, dr = 0,
        Rr = 0,
        gr = rr.constructor,
        Xr = gr.precision;
      if (mZ(rr) > 16) throw Error(qV + mZ(rr));
      if (!rr.s) return new gr(eV);
      for (null == Wr ? (vV = !1, Zr = Xr) : Zr = Wr, Vr = new gr(.03125); rr.abs().gte(.1);) rr = rr.times(Vr), Rr += 5;
      for (Zr += Math.log(uV(2, Rr)) / Math.LN10 * 2 + 5 | 0, or = mr = xr = new gr(eV), gr.precision = Zr;;) {
        if (mr = RZ(mr.times(rr), Zr), or = or.times(++dr), rZ((Vr = xr.plus(WZ(mr, or, Zr))).d).slice(0, Zr) === rZ(xr.d).slice(0, Zr)) {
          for (; Rr--;) xr = RZ(xr.times(xr), Zr);
          return gr.precision = Xr, null == Wr ? (vV = !0, RZ(xr, Xr)) : xr
        }
        xr = Vr
      }
    }

    function mZ(rr) {
      for (var Wr = 7 * rr.e, or = rr.d[0]; or >= 10; or /= 10) Wr++;
      return Wr
    }

    function xZ(rr, Wr, or) {
      if (Wr > rr.LN10.sd()) throw vV = !0, or && (rr.precision = or), Error(MV + "LN10 precision limit exceeded");
      return RZ(new rr(rr.LN10), Wr)
    }

    function VZ(rr) {
      for (var Wr = ""; rr--;) Wr += "0";
      return Wr
    }

    function ZZ(rr, Wr) {
      var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr = 1,
        Sr = rr,
        Er = Sr.d,
        Br = Sr.constructor,
        Nr = Br.precision;
      if (Sr.s < 1) throw Error(MV + (Sr.s ? "NaN" : "-Infinity"));
      if (Sr.eq(eV)) return new Br(0);
      if (null == Wr ? (vV = !1, gr = Nr) : gr = Wr, Sr.eq(10)) return null == Wr && (vV = !0), xZ(Br, gr);
      if (gr += 10, Br.precision = gr, mr = (or = rZ(Er)).charAt(0), Vr = mZ(Sr), !(Math.abs(Vr) < 15e14)) return Rr = xZ(Br, gr + 2, Nr).times(Vr + ""), Sr = ZZ(new Br(mr + "." + or.slice(1)), gr - 10).plus(Rr), Br.precision = Nr, null == Wr ? (vV = !0, RZ(Sr, Nr)) : Sr;
      for (; mr < 7 && 1 != mr || 1 == mr && or.charAt(1) > 3;) mr = (or = rZ((Sr = Sr.times(rr)).d)).charAt(0), nr++;
      for (Vr = mZ(Sr), mr > 1 ? (Sr = new Br("0." + or), Vr++) : Sr = new Br(mr + "." + or.slice(1)), dr = Zr = Sr = WZ(Sr.minus(eV), Sr.plus(eV), gr), Xr = RZ(Sr.times(Sr), gr), xr = 3;;) {
        if (Zr = RZ(Zr.times(Xr), gr), rZ((Rr = dr.plus(WZ(Zr, new Br(xr), gr))).d).slice(0, gr) === rZ(dr.d).slice(0, gr)) return dr = dr.times(2), 0 !== Vr && (dr = dr.plus(xZ(Br, gr + 2, Nr).times(Vr + ""))), dr = WZ(dr, new Br(nr), gr), Br.precision = Nr, null == Wr ? (vV = !0, RZ(dr, Nr)) : dr;
        dr = Rr, xr += 2
      }
    }

    function dZ(rr, Wr) {
      var or, mr, xr;
      for ((or = Wr.indexOf(".")) > -1 && (Wr = Wr.replace(".", "")), (mr = Wr.search(/e/i)) > 0 ? (or < 0 && (or = mr), or += +Wr.slice(mr + 1), Wr = Wr.substring(0, mr)) : or < 0 && (or = Wr.length), mr = 0; 48 === Wr.charCodeAt(mr);) ++mr;
      for (xr = Wr.length; 48 === Wr.charCodeAt(xr - 1);) --xr;
      if (Wr = Wr.slice(mr, xr)) {
        if (xr -= mr, or = or - mr - 1, rr.e = HV(or / 7), rr.d = [], mr = (or + 1) % 7, or < 0 && (mr += 7), mr < xr) {
          for (mr && rr.d.push(+Wr.slice(0, mr)), xr -= 7; mr < xr;) rr.d.push(+Wr.slice(mr, mr += 7));
          mr = 7 - (Wr = Wr.slice(mr)).length
        } else mr -= xr;
        for (; mr--;) Wr += "0";
        if (rr.d.push(+Wr), vV && (rr.e > yV || rr.e < -yV)) throw Error(qV + or)
      } else rr.s = 0, rr.e = 0, rr.d = [0];
      return rr
    }

    function RZ(rr, Wr, or) {
      var mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr = rr.d;
      for (Zr = 1, Vr = nr[0]; Vr >= 10; Vr /= 10) Zr++;
      if ((mr = Wr - Zr) < 0) mr += 7, xr = Wr, gr = nr[Xr = 0];
      else {
        if ((Xr = Math.ceil((mr + 1) / 7)) >= (Vr = nr.length)) return rr;
        for (gr = Vr = nr[Xr], Zr = 1; Vr >= 10; Vr /= 10) Zr++;
        xr = (mr %= 7) - 7 + Zr
      }
      if (void 0 !== or && (dr = gr / (Vr = uV(10, Zr - xr - 1)) % 10 | 0, Rr = Wr < 0 || void 0 !== nr[Xr + 1] || gr % Vr, Rr = or < 4 ? (dr || Rr) && (0 == or || or == (rr.s < 0 ? 3 : 2)) : dr > 5 || 5 == dr && (4 == or || Rr || 6 == or && (mr > 0 ? xr > 0 ? gr / uV(10, Zr - xr) : 0 : nr[Xr - 1]) % 10 & 1 || or == (rr.s < 0 ? 8 : 7))), Wr < 1 || !nr[0]) return Rr ? (Vr = mZ(rr), nr.length = 1, Wr = Wr - Vr - 1, nr[0] = uV(10, (7 - Wr % 7) % 7), rr.e = HV(-Wr / 7) || 0) : (nr.length = 1, nr[0] = rr.e = rr.s = 0), rr;
      if (0 == mr ? (nr.length = Xr, Vr = 1, Xr--) : (nr.length = Xr + 1, Vr = uV(10, 7 - mr), nr[Xr] = xr > 0 ? (gr / uV(10, Zr - xr) % uV(10, xr) | 0) * Vr : 0), Rr)
        for (;;) {
          if (0 == Xr) {
            (nr[0] += Vr) == YV && (nr[0] = 1, ++rr.e);
            break
          }
          if (nr[Xr] += Vr, nr[Xr] != YV) break;
          nr[Xr--] = 0, Vr = 1
        }
      for (mr = nr.length; 0 === nr[--mr];) nr.pop();
      if (vV && (rr.e > yV || rr.e < -yV)) throw Error(qV + mZ(rr));
      return rr
    }

    function gZ(rr, Wr) {
      var or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr = rr.constructor,
        Er = Sr.precision;
      if (!rr.s || !Wr.s) return Wr.s ? Wr.s = -Wr.s : Wr = new Sr(rr), vV ? RZ(Wr, Er) : Wr;
      if (Rr = rr.d, nr = Wr.d, mr = Wr.e, gr = rr.e, Rr = Rr.slice(), Zr = gr - mr) {
        for ((Xr = Zr < 0) ? (or = Rr, Zr = -Zr, dr = nr.length) : (or = nr, mr = gr, dr = Rr.length), Zr > (xr = Math.max(Math.ceil(Er / 7), dr) + 2) && (Zr = xr, or.length = 1), or.reverse(), xr = Zr; xr--;) or.push(0);
        or.reverse()
      } else {
        for ((Xr = (xr = Rr.length) < (dr = nr.length)) && (dr = xr), xr = 0; xr < dr; xr++)
          if (Rr[xr] != nr[xr]) {
            Xr = Rr[xr] < nr[xr];
            break
          } Zr = 0
      }
      for (Xr && (or = Rr, Rr = nr, nr = or, Wr.s = -Wr.s), dr = Rr.length, xr = nr.length - dr; xr > 0; --xr) Rr[dr++] = 0;
      for (xr = nr.length; xr > Zr;) {
        if (Rr[--xr] < nr[xr]) {
          for (Vr = xr; Vr && 0 === Rr[--Vr];) Rr[Vr] = YV - 1;
          --Rr[Vr], Rr[xr] += YV
        }
        Rr[xr] -= nr[xr]
      }
      for (; 0 === Rr[--dr];) Rr.pop();
      for (; 0 === Rr[0]; Rr.shift()) --mr;
      return Rr[0] ? (Wr.d = Rr, Wr.e = mr, vV ? RZ(Wr, Er) : Wr) : new Sr(0)
    }

    function XZ(rr, Wr, or) {
      var mr, xr = mZ(rr),
        Vr = rZ(rr.d),
        Zr = Vr.length;
      return Wr ? (or && (mr = or - Zr) > 0 ? Vr = Vr.charAt(0) + "." + Vr.slice(1) + VZ(mr) : Zr > 1 && (Vr = Vr.charAt(0) + "." + Vr.slice(1)), Vr = Vr + (xr < 0 ? "e" : "e+") + xr) : xr < 0 ? (Vr = "0." + VZ(-xr - 1) + Vr, or && (mr = or - Zr) > 0 && (Vr += VZ(mr))) : xr >= Zr ? (Vr += VZ(xr + 1 - Zr), or && (mr = or - xr - 1) > 0 && (Vr = Vr + "." + VZ(mr))) : ((mr = xr + 1) < Zr && (Vr = Vr.slice(0, mr) + "." + Vr.slice(mr)), or && (mr = or - Zr) > 0 && (xr + 1 === Zr && (Vr += "."), Vr += VZ(mr))), rr.s < 0 ? "-" + Vr : Vr
    }

    function nZ(rr, Wr) {
      if (rr.length > Wr) return rr.length = Wr, !0
    }

    function SZ(rr) {
      if (!rr || "object" !== typeof rr) throw Error(MV + "Object expected");
      var Wr, or, mr, xr = ["precision", 1, IV, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Wr = 0; Wr < xr.length; Wr += 3)
        if (void 0 !== (mr = rr[or = xr[Wr]])) {
          if (!(HV(mr) === mr && mr >= xr[Wr + 1] && mr <= xr[Wr + 2])) throw Error(JV + or + ": " + mr);
          this[or] = mr
        } if (void 0 !== (mr = rr[or = "LN10"])) {
        if (mr != Math.LN10) throw Error(JV + or + ": " + mr);
        this[or] = new this(mr)
      }
      return this
    }
    var EZ = function rr(Wr) {
      var or, mr, xr;

      function Vr(rr) {
        var Wr = this;
        if (!(Wr instanceof Vr)) return new Vr(rr);
        if (Wr.constructor = Vr, rr instanceof Vr) return Wr.s = rr.s, Wr.e = rr.e, void(Wr.d = (rr = rr.d) ? rr.slice() : rr);
        if ("number" === typeof rr) {
          if (0 * rr !== 0) throw Error(JV + rr);
          if (rr > 0) Wr.s = 1;
          else {
            if (!(rr < 0)) return Wr.s = 0, Wr.e = 0, void(Wr.d = [0]);
            rr = -rr, Wr.s = -1
          }
          return rr === ~~rr && rr < 1e7 ? (Wr.e = 0, void(Wr.d = [rr])) : dZ(Wr, rr.toString())
        }
        if ("string" !== typeof rr) throw Error(JV + rr);
        if (45 === rr.charCodeAt(0) ? (rr = rr.slice(1), Wr.s = -1) : Wr.s = 1, !TV.test(rr)) throw Error(JV + rr);
        dZ(Wr, rr)
      }
      if (Vr.prototype = iV, Vr.ROUND_UP = 0, Vr.ROUND_DOWN = 1, Vr.ROUND_CEIL = 2, Vr.ROUND_FLOOR = 3, Vr.ROUND_HALF_UP = 4, Vr.ROUND_HALF_DOWN = 5, Vr.ROUND_HALF_EVEN = 6, Vr.ROUND_HALF_CEIL = 7, Vr.ROUND_HALF_FLOOR = 8, Vr.clone = rr, Vr.config = Vr.set = SZ, void 0 === Wr && (Wr = {}), Wr)
        for (xr = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], or = 0; or < xr.length;) Wr.hasOwnProperty(mr = xr[or++]) || (Wr[mr] = this[mr]);
      return Vr.config(Wr), Vr
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    eV = new EZ(1);
    var BZ, NZ = EZ;
    ! function(rr) {
      rr.AED = "aed", rr.AFN = "afn", rr.ALL = "all", rr.AMD = "amd", rr.ANG = "ang", rr.AOA = "aoa", rr.ARS = "ars", rr.AUD = "aud", rr.AWG = "awg", rr.AZN = "azn", rr.BAM = "bam", rr.BBD = "bbd", rr.BDT = "bdt", rr.BGN = "bgn", rr.BHD = "bhd", rr.BIF = "bif", rr.BMD = "bmd", rr.BND = "bnd", rr.BOB = "bob", rr.BOV = "bov", rr.BRL = "brl", rr.BSD = "bsd", rr.BTN = "btn", rr.BWP = "bwp", rr.BYN = "byn", rr.BYR = "byr", rr.BZD = "bzd", rr.CAD = "cad", rr.CDF = "cdf", rr.CHE = "che", rr.CHF = "chf", rr.CHW = "chw", rr.CLF = "clf", rr.CLP = "clp", rr.CNY = "cny", rr.COP = "cop", rr.COU = "cou", rr.CRC = "crc", rr.CUC = "cuc", rr.CUP = "cup", rr.CVE = "cve", rr.CZK = "czk", rr.DJF = "djf", rr.DKK = "dkk", rr.DOP = "dop", rr.DZD = "dzd", rr.EGP = "egp", rr.ERN = "ern", rr.ETB = "etb", rr.EUR = "eur", rr.FJD = "fjd", rr.FKP = "fkp", rr.GBP = "gbp", rr.GEL = "gel", rr.GHS = "ghs", rr.GIP = "gip", rr.GMD = "gmd", rr.GNF = "gnf", rr.GTQ = "gtq", rr.GYD = "gyd", rr.HKD = "hkd", rr.HNL = "hnl", rr.HRK = "hrk", rr.HTG = "htg", rr.HUF = "huf", rr.IDR = "idr", rr.ILS = "ils", rr.INR = "inr", rr.IQD = "iqd", rr.IRR = "irr", rr.ISK = "isk", rr.JMD = "jmd", rr.JOD = "jod", rr.JPY = "jpy", rr.KES = "kes", rr.KGS = "kgs", rr.KHR = "khr", rr.KMF = "kmf", rr.KPW = "kpw", rr.KRW = "krw", rr.KWD = "kwd", rr.KYD = "kyd", rr.KZT = "kzt", rr.LAK = "lak", rr.LBP = "lbp", rr.LKR = "lkr", rr.LRD = "lrd", rr.LSL = "lsl", rr.LTL = "ltl", rr.LVL = "lvl", rr.LYD = "lyd", rr.MAD = "mad", rr.MDL = "mdl", rr.MGA = "mga", rr.MKD = "mkd", rr.MMK = "mmk", rr.MNT = "mnt", rr.MOP = "mop", rr.MRO = "mro", rr.MUR = "mur", rr.MVR = "mvr", rr.MWK = "mwk", rr.MXN = "mxn", rr.MXV = "mxv", rr.MYR = "myr", rr.MZN = "mzn", rr.NAD = "nad", rr.NGN = "ngn", rr.NIO = "nio", rr.NOK = "nok", rr.NPR = "npr", rr.NZD = "nzd", rr.OMR = "omr", rr.PAB = "pab", rr.PEN = "pen", rr.PGK = "pgk", rr.PHP = "php", rr.PKR = "pkr", rr.PLN = "pln", rr.PYG = "pyg", rr.QAR = "qar", rr.RON = "ron", rr.RSD = "rsd", rr.RUB = "rub", rr.RWF = "rwf", rr.SAR = "sar", rr.SBD = "sbd", rr.SCR = "scr", rr.SDG = "sdg", rr.SEK = "sek", rr.SGD = "sgd", rr.SHP = "shp", rr.SLL = "sll", rr.SOS = "sos", rr.SRD = "srd", rr.SSP = "ssp", rr.STD = "std", rr.SVC = "svc", rr.SYP = "syp", rr.SZL = "szl", rr.THB = "thb", rr.TJS = "tjs", rr.TMT = "tmt", rr.TND = "tnd", rr.TOP = "top", rr.TRY = "try", rr.TTD = "ttd", rr.TWD = "twd", rr.TZS = "tzs", rr.UAH = "uah", rr.UGX = "ugx", rr.USD = "usd", rr.USN = "usn", rr.USS = "uss", rr.UYI = "uyi", rr.UYU = "uyu", rr.UZS = "uzs", rr.VEF = "vef", rr.VND = "vnd", rr.VUV = "vuv", rr.WST = "wst", rr.XAF = "xaf", rr.XAG = "xag", rr.XAU = "xau", rr.XBA = "xba", rr.XBB = "xbb", rr.XBC = "xbc", rr.XBD = "xbd", rr.XCD = "xcd", rr.XDR = "xdr", rr.XFU = "xfu", rr.XOF = "xof", rr.XPD = "xpd", rr.XPF = "xpf", rr.XPT = "xpt", rr.XSU = "xsu", rr.XTS = "xts", rr.XUA = "xua", rr.YER = "yer", rr.ZAR = "zar", rr.ZMW = "zmw", rr.ZWL = "zwl"
    }(BZ || (BZ = {}));
    const UZ = {
      [BZ.AED]: 2,
      [BZ.AFN]: 2,
      [BZ.ALL]: 2,
      [BZ.AMD]: 2,
      [BZ.ANG]: 2,
      [BZ.AOA]: 2,
      [BZ.ARS]: 2,
      [BZ.AUD]: 2,
      [BZ.AWG]: 2,
      [BZ.AZN]: 2,
      [BZ.BAM]: 2,
      [BZ.BBD]: 2,
      [BZ.BDT]: 2,
      [BZ.BGN]: 2,
      [BZ.BHD]: 3,
      [BZ.BIF]: 0,
      [BZ.BMD]: 2,
      [BZ.BND]: 2,
      [BZ.BOB]: 2,
      [BZ.BOV]: 2,
      [BZ.BRL]: 2,
      [BZ.BSD]: 2,
      [BZ.BTN]: 2,
      [BZ.BWP]: 2,
      [BZ.BYR]: 0,
      [BZ.BYN]: 2,
      [BZ.BZD]: 2,
      [BZ.CAD]: 2,
      [BZ.CDF]: 2,
      [BZ.CHE]: 2,
      [BZ.CHF]: 2,
      [BZ.CHW]: 2,
      [BZ.CLF]: 0,
      [BZ.CLP]: 0,
      [BZ.CNY]: 2,
      [BZ.COP]: 2,
      [BZ.COU]: 2,
      [BZ.CRC]: 2,
      [BZ.CUC]: 2,
      [BZ.CUP]: 2,
      [BZ.CVE]: 2,
      [BZ.CZK]: 2,
      [BZ.DJF]: 0,
      [BZ.DKK]: 2,
      [BZ.DOP]: 2,
      [BZ.DZD]: 2,
      [BZ.EGP]: 2,
      [BZ.ERN]: 2,
      [BZ.ETB]: 2,
      [BZ.EUR]: 2,
      [BZ.FJD]: 2,
      [BZ.FKP]: 2,
      [BZ.GBP]: 2,
      [BZ.GEL]: 2,
      [BZ.GHS]: 2,
      [BZ.GIP]: 2,
      [BZ.GMD]: 2,
      [BZ.GNF]: 0,
      [BZ.GTQ]: 2,
      [BZ.GYD]: 2,
      [BZ.HKD]: 2,
      [BZ.HNL]: 2,
      [BZ.HRK]: 2,
      [BZ.HTG]: 2,
      [BZ.HUF]: 2,
      [BZ.IDR]: 2,
      [BZ.ILS]: 2,
      [BZ.INR]: 2,
      [BZ.IQD]: 3,
      [BZ.IRR]: 2,
      [BZ.ISK]: 0,
      [BZ.JMD]: 2,
      [BZ.JOD]: 3,
      [BZ.JPY]: 0,
      [BZ.KES]: 2,
      [BZ.KGS]: 2,
      [BZ.KHR]: 2,
      [BZ.KMF]: 0,
      [BZ.KPW]: 2,
      [BZ.KRW]: 0,
      [BZ.KWD]: 3,
      [BZ.KYD]: 2,
      [BZ.KZT]: 2,
      [BZ.LAK]: 2,
      [BZ.LBP]: 2,
      [BZ.LKR]: 2,
      [BZ.LRD]: 2,
      [BZ.LSL]: 2,
      [BZ.LTL]: 2,
      [BZ.LVL]: 2,
      [BZ.LYD]: 3,
      [BZ.MAD]: 2,
      [BZ.MDL]: 2,
      [BZ.MGA]: 2,
      [BZ.MKD]: 2,
      [BZ.MMK]: 2,
      [BZ.MNT]: 2,
      [BZ.MOP]: 2,
      [BZ.MRO]: 2,
      [BZ.MUR]: 2,
      [BZ.MVR]: 2,
      [BZ.MWK]: 2,
      [BZ.MXN]: 2,
      [BZ.MXV]: 2,
      [BZ.MYR]: 2,
      [BZ.MZN]: 2,
      [BZ.NAD]: 2,
      [BZ.NGN]: 2,
      [BZ.NIO]: 2,
      [BZ.NOK]: 2,
      [BZ.NPR]: 2,
      [BZ.NZD]: 2,
      [BZ.OMR]: 3,
      [BZ.PAB]: 2,
      [BZ.PEN]: 2,
      [BZ.PGK]: 2,
      [BZ.PHP]: 2,
      [BZ.PKR]: 2,
      [BZ.PLN]: 2,
      [BZ.PYG]: 0,
      [BZ.QAR]: 2,
      [BZ.RON]: 2,
      [BZ.RSD]: 2,
      [BZ.RUB]: 2,
      [BZ.RWF]: 0,
      [BZ.SAR]: 2,
      [BZ.SBD]: 2,
      [BZ.SCR]: 2,
      [BZ.SDG]: 2,
      [BZ.SEK]: 2,
      [BZ.SGD]: 2,
      [BZ.SHP]: 2,
      [BZ.SLL]: 2,
      [BZ.SOS]: 2,
      [BZ.SRD]: 2,
      [BZ.SSP]: 2,
      [BZ.STD]: 2,
      [BZ.SVC]: 2,
      [BZ.SYP]: 2,
      [BZ.SZL]: 2,
      [BZ.THB]: 2,
      [BZ.TJS]: 2,
      [BZ.TMT]: 2,
      [BZ.TND]: 3,
      [BZ.TOP]: 2,
      [BZ.TRY]: 2,
      [BZ.TTD]: 2,
      [BZ.TWD]: 2,
      [BZ.TZS]: 2,
      [BZ.UAH]: 2,
      [BZ.UGX]: 0,
      [BZ.USD]: 2,
      [BZ.USN]: 2,
      [BZ.USS]: 2,
      [BZ.UYI]: 0,
      [BZ.UYU]: 2,
      [BZ.UZS]: 2,
      [BZ.VEF]: 2,
      [BZ.VND]: 0,
      [BZ.VUV]: 0,
      [BZ.WST]: 2,
      [BZ.XAF]: 0,
      [BZ.XAG]: 0,
      [BZ.XAU]: 0,
      [BZ.XBA]: 0,
      [BZ.XBB]: 0,
      [BZ.XBC]: 0,
      [BZ.XBD]: 0,
      [BZ.XCD]: 2,
      [BZ.XDR]: 0,
      [BZ.XFU]: 0,
      [BZ.XOF]: 0,
      [BZ.XPD]: 0,
      [BZ.XPF]: 0,
      [BZ.XPT]: 0,
      [BZ.XSU]: 0,
      [BZ.XTS]: 0,
      [BZ.XUA]: 0,
      [BZ.YER]: 2,
      [BZ.ZAR]: 2,
      [BZ.ZMW]: 2,
      [BZ.ZWL]: 2
    };
    var zZ, DZ = {
        formatPrice: function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: or,
            currency: mr
          } = rr;
          return Intl.NumberFormat(Wr, {
            style: "currency",
            currency: mr
          }).format(function(rr, Wr) {
            const or = UZ[Wr];
            if (null == or) return console.warn(`Unexpected currency ${Wr}`), rr;
            return new NZ(rr).dividedBy(10 ** or).toNumber()
          }(or, mr))
        }
      },
      pZ = {
        exports: {}
      };
    zZ || (zZ = 1, function(rr, Wr) {
      var or = "__lodash_hash_undefined__",
        mr = 9007199254740991,
        Vr = "[object Arguments]",
        Zr = "[object Array]",
        dr = "[object Boolean]",
        Rr = "[object Date]",
        gr = "[object Error]",
        Xr = "[object Function]",
        nr = "[object Map]",
        Sr = "[object Number]",
        Er = "[object Object]",
        Br = "[object Promise]",
        Nr = "[object RegExp]",
        Ur = "[object Set]",
        zr = "[object String]",
        Dr = "[object Symbol]",
        pr = "[object WeakMap]",
        Kr = "[object ArrayBuffer]",
        Lr = "[object DataView]",
        lr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Qr = /^\w*$/,
        Fr = /^\./,
        ar = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Cr = /\\(\\)?/g,
        Ar = /^\[object .+?Constructor\]$/,
        fr = /^(?:0|[1-9]\d*)$/,
        wr = {};
      wr["[object Float32Array]"] = wr["[object Float64Array]"] = wr["[object Int8Array]"] = wr["[object Int16Array]"] = wr["[object Int32Array]"] = wr["[object Uint8Array]"] = wr["[object Uint8ClampedArray]"] = wr["[object Uint16Array]"] = wr["[object Uint32Array]"] = !0, wr[Vr] = wr[Zr] = wr[Kr] = wr[dr] = wr[Lr] = wr[Rr] = wr[gr] = wr[Xr] = wr[nr] = wr[Sr] = wr[Er] = wr[Nr] = wr[Ur] = wr[zr] = wr[pr] = !1;
      var Or = "object" == typeof xr && xr && xr.Object === Object && xr,
        kr = "object" == typeof self && self && self.Object === Object && self,
        hr = Or || kr || Function("return this")(),
        cr = Wr && !Wr.nodeType && Wr,
        br = cr && rr && !rr.nodeType && rr,
        Gr = br && br.exports === cr && Or.process,
        tr = function() {
          try {
            return Gr && Gr.binding("util")
          } catch (rr) {}
        }(),
        er = tr && tr.isTypedArray;

      function Ir(rr, Wr) {
        for (var or = -1, mr = rr ? rr.length : 0; ++or < mr && !1 !== Wr(rr[or], or, rr););
        return rr
      }

      function vr(rr, Wr) {
        for (var or = -1, mr = rr ? rr.length : 0; ++or < mr;)
          if (Wr(rr[or], or, rr)) return !0;
        return !1
      }

      function Mr(rr) {
        var Wr = !1;
        if (null != rr && "function" != typeof rr.toString) try {
          Wr = !!(rr + "")
        } catch (or) {}
        return Wr
      }

      function Jr(rr) {
        var Wr = -1,
          or = Array(rr.size);
        return rr.forEach((function(rr, mr) {
          or[++Wr] = [mr, rr]
        })), or
      }

      function qr(rr, Wr) {
        return function(or) {
          return rr(Wr(or))
        }
      }

      function Hr(rr) {
        var Wr = -1,
          or = Array(rr.size);
        return rr.forEach((function(rr) {
          or[++Wr] = rr
        })), or
      }
      var ur = Array.prototype,
        Tr = Function.prototype,
        Yr = Object.prototype,
        sr = hr["__core-js_shared__"],
        yr = function() {
          var rr = /[^.]+$/.exec(sr && sr.keys && sr.keys.IE_PROTO || "");
          return rr ? "Symbol(src)_1." + rr : ""
        }(),
        ir = Tr.toString,
        Pr = Yr.hasOwnProperty,
        jr = Yr.toString,
        rW = RegExp("^" + ir.call(Pr).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        WW = hr.Symbol,
        oW = hr.Uint8Array,
        mW = qr(Object.getPrototypeOf, Object),
        xW = Object.create,
        VW = Yr.propertyIsEnumerable,
        ZW = ur.splice,
        dW = qr(Object.keys, Object),
        RW = MW(hr, "DataView"),
        gW = MW(hr, "Map"),
        XW = MW(hr, "Promise"),
        nW = MW(hr, "Set"),
        SW = MW(hr, "WeakMap"),
        EW = MW(Object, "create"),
        BW = yW(RW),
        NW = yW(gW),
        UW = yW(XW),
        zW = yW(nW),
        DW = yW(SW),
        pW = WW ? WW.prototype : void 0,
        KW = pW ? pW.valueOf : void 0,
        LW = pW ? pW.toString : void 0;

      function lW(rr) {
        var Wr = -1,
          or = rr ? rr.length : 0;
        for (this.clear(); ++Wr < or;) {
          var mr = rr[Wr];
          this.set(mr[0], mr[1])
        }
      }

      function QW(rr) {
        var Wr = -1,
          or = rr ? rr.length : 0;
        for (this.clear(); ++Wr < or;) {
          var mr = rr[Wr];
          this.set(mr[0], mr[1])
        }
      }

      function FW(rr) {
        var Wr = -1,
          or = rr ? rr.length : 0;
        for (this.clear(); ++Wr < or;) {
          var mr = rr[Wr];
          this.set(mr[0], mr[1])
        }
      }

      function aW(rr) {
        var Wr = -1,
          or = rr ? rr.length : 0;
        for (this.__data__ = new FW; ++Wr < or;) this.add(rr[Wr])
      }

      function CW(rr) {
        this.__data__ = new QW(rr)
      }

      function AW(rr, Wr) {
        var or = ro(rr) || jW(rr) ? function(rr, Wr) {
            for (var or = -1, mr = Array(rr); ++or < rr;) mr[or] = Wr(or);
            return mr
          }(rr.length, String) : [],
          mr = or.length,
          xr = !!mr;
        for (var Vr in rr) !Pr.call(rr, Vr) || xr && ("length" == Vr || qW(Vr, mr)) || or.push(Vr);
        return or
      }

      function fW(rr, Wr) {
        for (var or = rr.length; or--;)
          if (PW(rr[or][0], Wr)) return or;
        return -1
      }
      lW.prototype.clear = function() {
        this.__data__ = EW ? EW(null) : {}
      }, lW.prototype.delete = function(rr) {
        return this.has(rr) && delete this.__data__[rr]
      }, lW.prototype.get = function(rr) {
        var Wr = this.__data__;
        if (EW) {
          var mr = Wr[rr];
          return mr === or ? void 0 : mr
        }
        return Pr.call(Wr, rr) ? Wr[rr] : void 0
      }, lW.prototype.has = function(rr) {
        var Wr = this.__data__;
        return EW ? void 0 !== Wr[rr] : Pr.call(Wr, rr)
      }, lW.prototype.set = function(rr, Wr) {
        return this.__data__[rr] = EW && void 0 === Wr ? or : Wr, this
      }, QW.prototype.clear = function() {
        this.__data__ = []
      }, QW.prototype.delete = function(rr) {
        var Wr = this.__data__,
          or = fW(Wr, rr);
        return !(or < 0) && (or == Wr.length - 1 ? Wr.pop() : ZW.call(Wr, or, 1), !0)
      }, QW.prototype.get = function(rr) {
        var Wr = this.__data__,
          or = fW(Wr, rr);
        return or < 0 ? void 0 : Wr[or][1]
      }, QW.prototype.has = function(rr) {
        return fW(this.__data__, rr) > -1
      }, QW.prototype.set = function(rr, Wr) {
        var or = this.__data__,
          mr = fW(or, rr);
        return mr < 0 ? or.push([rr, Wr]) : or[mr][1] = Wr, this
      }, FW.prototype.clear = function() {
        this.__data__ = {
          hash: new lW,
          map: new(gW || QW),
          string: new lW
        }
      }, FW.prototype.delete = function(rr) {
        return vW(this, rr).delete(rr)
      }, FW.prototype.get = function(rr) {
        return vW(this, rr).get(rr)
      }, FW.prototype.has = function(rr) {
        return vW(this, rr).has(rr)
      }, FW.prototype.set = function(rr, Wr) {
        return vW(this, rr).set(rr, Wr), this
      }, aW.prototype.add = aW.prototype.push = function(rr) {
        return this.__data__.set(rr, or), this
      }, aW.prototype.has = function(rr) {
        return this.__data__.has(rr)
      }, CW.prototype.clear = function() {
        this.__data__ = new QW
      }, CW.prototype.delete = function(rr) {
        return this.__data__.delete(rr)
      }, CW.prototype.get = function(rr) {
        return this.__data__.get(rr)
      }, CW.prototype.has = function(rr) {
        return this.__data__.has(rr)
      }, CW.prototype.set = function(rr, Wr) {
        var or = this.__data__;
        if (or instanceof QW) {
          var mr = or.__data__;
          if (!gW || mr.length < 199) return mr.push([rr, Wr]), this;
          or = this.__data__ = new FW(mr)
        }
        return or.set(rr, Wr), this
      };
      var wW = function(rr, Wr, or) {
        for (var mr = -1, xr = Object(rr), Vr = or(rr), Zr = Vr.length; Zr--;) {
          var dr = Vr[++mr];
          if (!1 === Wr(xr[dr], dr, xr)) break
        }
        return rr
      };

      function OW(rr, Wr) {
        return rr && wW(rr, Wr, Xo)
      }

      function kW(rr, Wr) {
        for (var or = 0, mr = (Wr = HW(Wr, rr) ? [Wr] : eW(Wr)).length; null != rr && or < mr;) rr = rr[sW(Wr[or++])];
        return or && or == mr ? rr : void 0
      }

      function hW(rr, Wr) {
        return null != rr && Wr in Object(rr)
      }

      function cW(rr, Wr, or, mr, xr) {
        return rr === Wr || (null == rr || null == Wr || !xo(rr) && !Vo(Wr) ? rr !== rr && Wr !== Wr : function(rr, Wr, or, mr, xr, Xr) {
          var Br = ro(rr),
            pr = ro(Wr),
            lr = Zr,
            Qr = Zr;
          Br || (lr = (lr = JW(rr)) == Vr ? Er : lr), pr || (Qr = (Qr = JW(Wr)) == Vr ? Er : Qr);
          var Fr = lr == Er && !Mr(rr),
            ar = Qr == Er && !Mr(Wr),
            Cr = lr == Qr;
          if (Cr && !Fr) return Xr || (Xr = new CW), Br || go(rr) ? IW(rr, Wr, or, mr, xr, Xr) : function(rr, Wr, or, mr, xr, Vr, Zr) {
            switch (or) {
              case Lr:
                if (rr.byteLength != Wr.byteLength || rr.byteOffset != Wr.byteOffset) return !1;
                rr = rr.buffer, Wr = Wr.buffer;
              case Kr:
                return !(rr.byteLength != Wr.byteLength || !mr(new oW(rr), new oW(Wr)));
              case dr:
              case Rr:
              case Sr:
                return PW(+rr, +Wr);
              case gr:
                return rr.name == Wr.name && rr.message == Wr.message;
              case Nr:
              case zr:
                return rr == Wr + "";
              case nr:
                var Xr = Jr;
              case Ur:
                var Er = 2 & Vr;
                if (Xr || (Xr = Hr), rr.size != Wr.size && !Er) return !1;
                var Br = Zr.get(rr);
                if (Br) return Br == Wr;
                Vr |= 1, Zr.set(rr, Wr);
                var pr = IW(Xr(rr), Xr(Wr), mr, xr, Vr, Zr);
                return Zr.delete(rr), pr;
              case Dr:
                if (KW) return KW.call(rr) == KW.call(Wr)
            }
            return !1
          }(rr, Wr, lr, or, mr, xr, Xr);
          if (!(2 & xr)) {
            var Ar = Fr && Pr.call(rr, "__wrapped__"),
              fr = ar && Pr.call(Wr, "__wrapped__");
            if (Ar || fr) {
              var wr = Ar ? rr.value() : rr,
                Or = fr ? Wr.value() : Wr;
              return Xr || (Xr = new CW), or(wr, Or, mr, xr, Xr)
            }
          }
          return !!Cr && (Xr || (Xr = new CW), function(rr, Wr, or, mr, xr, Vr) {
            var Zr = 2 & xr,
              dr = Xo(rr),
              Rr = dr.length,
              gr = Xo(Wr),
              Xr = gr.length;
            if (Rr != Xr && !Zr) return !1;
            for (var nr = Rr; nr--;) {
              var Sr = dr[nr];
              if (!(Zr ? Sr in Wr : Pr.call(Wr, Sr))) return !1
            }
            var Er = Vr.get(rr);
            if (Er && Vr.get(Wr)) return Er == Wr;
            var Br = !0;
            Vr.set(rr, Wr), Vr.set(Wr, rr);
            for (var Nr = Zr; ++nr < Rr;) {
              var Ur = rr[Sr = dr[nr]],
                zr = Wr[Sr];
              if (mr) var Dr = Zr ? mr(zr, Ur, Sr, Wr, rr, Vr) : mr(Ur, zr, Sr, rr, Wr, Vr);
              if (!(void 0 === Dr ? Ur === zr || or(Ur, zr, mr, xr, Vr) : Dr)) {
                Br = !1;
                break
              }
              Nr || (Nr = "constructor" == Sr)
            }
            if (Br && !Nr) {
              var pr = rr.constructor,
                Kr = Wr.constructor;
              pr == Kr || !("constructor" in rr) || !("constructor" in Wr) || "function" == typeof pr && pr instanceof pr && "function" == typeof Kr && Kr instanceof Kr || (Br = !1)
            }
            return Vr.delete(rr), Vr.delete(Wr), Br
          }(rr, Wr, or, mr, xr, Xr))
        }(rr, Wr, cW, or, mr, xr))
      }

      function bW(rr) {
        return !(!xo(rr) || (Wr = rr, yr && yr in Wr)) && (oo(rr) || Mr(rr) ? rW : Ar).test(yW(rr));
        var Wr
      }

      function GW(rr) {
        return "function" == typeof rr ? rr : null == rr ? no : "object" == typeof rr ? ro(rr) ? (Wr = rr[0], or = rr[1], HW(Wr) && uW(or) ? TW(sW(Wr), or) : function(rr) {
          var mr = function(rr, Wr, or) {
            var mr = null == rr ? void 0 : kW(rr, Wr);
            return void 0 === mr ? or : mr
          }(rr, Wr);
          return void 0 === mr && mr === or ? function(rr, Wr) {
            return null != rr && function(rr, Wr, or) {
              Wr = HW(Wr, rr) ? [Wr] : eW(Wr);
              for (var mr, xr = -1, Vr = Wr.length; ++xr < Vr;) {
                var Zr = sW(Wr[xr]);
                if (!(mr = null != rr && or(rr, Zr))) break;
                rr = rr[Zr]
              }
              return mr || !!(Vr = rr ? rr.length : 0) && mo(Vr) && qW(Zr, Vr) && (ro(rr) || jW(rr))
            }(rr, Wr, hW)
          }(rr, Wr) : cW(or, mr, void 0, 3)
        }) : function(rr) {
          var Wr = function(rr) {
            for (var Wr = Xo(rr), or = Wr.length; or--;) {
              var mr = Wr[or],
                xr = rr[mr];
              Wr[or] = [mr, xr, uW(xr)]
            }
            return Wr
          }(rr);
          return 1 == Wr.length && Wr[0][2] ? TW(Wr[0][0], Wr[0][1]) : function(or) {
            return or === rr || function(rr, Wr, or, mr) {
              var xr = or.length,
                Vr = xr;
              if (null == rr) return !Vr;
              for (rr = Object(rr); xr--;) {
                var Zr = or[xr];
                if (Zr[2] ? Zr[1] !== rr[Zr[0]] : !(Zr[0] in rr)) return !1
              }
              for (; ++xr < Vr;) {
                var dr = (Zr = or[xr])[0],
                  Rr = rr[dr],
                  gr = Zr[1];
                if (Zr[2]) {
                  if (void 0 === Rr && !(dr in rr)) return !1
                } else if (!cW(gr, Rr, mr, 3, new CW)) return !1
              }
              return !0
            }(or, 0, Wr)
          }
        }(rr) : function(rr) {
          return HW(rr) ? (Wr = sW(rr), function(rr) {
            return null == rr ? void 0 : rr[Wr]
          }) : function(rr) {
            return function(Wr) {
              return kW(Wr, rr)
            }
          }(rr);
          var Wr
        }(rr);
        var Wr, or
      }

      function tW(rr) {
        if (! function(rr) {
            var Wr = rr && rr.constructor,
              or = "function" == typeof Wr && Wr.prototype || Yr;
            return rr === or
          }(rr)) return dW(rr);
        var Wr = [];
        for (var or in Object(rr)) Pr.call(rr, or) && "constructor" != or && Wr.push(or);
        return Wr
      }

      function eW(rr) {
        return ro(rr) ? rr : YW(rr)
      }

      function IW(rr, Wr, or, mr, xr, Vr) {
        var Zr = 2 & xr,
          dr = rr.length,
          Rr = Wr.length;
        if (dr != Rr && !(Zr && Rr > dr)) return !1;
        var gr = Vr.get(rr);
        if (gr && Vr.get(Wr)) return gr == Wr;
        var Xr = -1,
          nr = !0,
          Sr = 1 & xr ? new aW : void 0;
        for (Vr.set(rr, Wr), Vr.set(Wr, rr); ++Xr < dr;) {
          var Er = rr[Xr],
            Br = Wr[Xr];
          if (mr) var Nr = Zr ? mr(Br, Er, Xr, Wr, rr, Vr) : mr(Er, Br, Xr, rr, Wr, Vr);
          if (void 0 !== Nr) {
            if (Nr) continue;
            nr = !1;
            break
          }
          if (Sr) {
            if (!vr(Wr, (function(rr, Wr) {
                if (!Sr.has(Wr) && (Er === rr || or(Er, rr, mr, xr, Vr))) return Sr.add(Wr)
              }))) {
              nr = !1;
              break
            }
          } else if (Er !== Br && !or(Er, Br, mr, xr, Vr)) {
            nr = !1;
            break
          }
        }
        return Vr.delete(rr), Vr.delete(Wr), nr
      }

      function vW(rr, Wr) {
        var or = rr.__data__;
        return function(rr) {
          var Wr = typeof rr;
          return "string" == Wr || "number" == Wr || "symbol" == Wr || "boolean" == Wr ? "__proto__" !== rr : null === rr
        }(Wr) ? or["string" == typeof Wr ? "string" : "hash"] : or.map
      }

      function MW(rr, Wr) {
        var or = function(rr, Wr) {
          return null == rr ? void 0 : rr[Wr]
        }(rr, Wr);
        return bW(or) ? or : void 0
      }
      var JW = function(rr) {
        return jr.call(rr)
      };

      function qW(rr, Wr) {
        return !!(Wr = null == Wr ? mr : Wr) && ("number" == typeof rr || fr.test(rr)) && rr > -1 && rr % 1 == 0 && rr < Wr
      }

      function HW(rr, Wr) {
        if (ro(rr)) return !1;
        var or = typeof rr;
        return !("number" != or && "symbol" != or && "boolean" != or && null != rr && !Zo(rr)) || Qr.test(rr) || !lr.test(rr) || null != Wr && rr in Object(Wr)
      }

      function uW(rr) {
        return rr === rr && !xo(rr)
      }

      function TW(rr, Wr) {
        return function(or) {
          return null != or && or[rr] === Wr && (void 0 !== Wr || rr in Object(or))
        }
      }(RW && JW(new RW(new ArrayBuffer(1))) != Lr || gW && JW(new gW) != nr || XW && JW(XW.resolve()) != Br || nW && JW(new nW) != Ur || SW && JW(new SW) != pr) && (JW = function(rr) {
        var Wr = jr.call(rr),
          or = Wr == Er ? rr.constructor : void 0,
          mr = or ? yW(or) : void 0;
        if (mr) switch (mr) {
          case BW:
            return Lr;
          case NW:
            return nr;
          case UW:
            return Br;
          case zW:
            return Ur;
          case DW:
            return pr
        }
        return Wr
      });
      var YW = iW((function(rr) {
        var Wr;
        rr = null == (Wr = rr) ? "" : function(rr) {
          if ("string" == typeof rr) return rr;
          if (Zo(rr)) return LW ? LW.call(rr) : "";
          var Wr = rr + "";
          return "0" == Wr && 1 / rr == -1 / 0 ? "-0" : Wr
        }(Wr);
        var or = [];
        return Fr.test(rr) && or.push(""), rr.replace(ar, (function(rr, Wr, mr, xr) {
          or.push(mr ? xr.replace(Cr, "$1") : Wr || rr)
        })), or
      }));

      function sW(rr) {
        if ("string" == typeof rr || Zo(rr)) return rr;
        var Wr = rr + "";
        return "0" == Wr && 1 / rr == -1 / 0 ? "-0" : Wr
      }

      function yW(rr) {
        if (null != rr) {
          try {
            return ir.call(rr)
          } catch (Wr) {}
          try {
            return rr + ""
          } catch (Wr) {}
        }
        return ""
      }

      function iW(rr, Wr) {
        if ("function" != typeof rr || Wr && "function" != typeof Wr) throw new TypeError("Expected a function");
        var or = function() {
          var mr = arguments,
            xr = Wr ? Wr.apply(this, mr) : mr[0],
            Vr = or.cache;
          if (Vr.has(xr)) return Vr.get(xr);
          var Zr = rr.apply(this, mr);
          return or.cache = Vr.set(xr, Zr), Zr
        };
        return or.cache = new(iW.Cache || FW), or
      }

      function PW(rr, Wr) {
        return rr === Wr || rr !== rr && Wr !== Wr
      }

      function jW(rr) {
        return function(rr) {
          return Vo(rr) && Wo(rr)
        }(rr) && Pr.call(rr, "callee") && (!VW.call(rr, "callee") || jr.call(rr) == Vr)
      }
      iW.Cache = FW;
      var ro = Array.isArray;

      function Wo(rr) {
        return null != rr && mo(rr.length) && !oo(rr)
      }

      function oo(rr) {
        var Wr = xo(rr) ? jr.call(rr) : "";
        return Wr == Xr || "[object GeneratorFunction]" == Wr
      }

      function mo(rr) {
        return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= mr
      }

      function xo(rr) {
        var Wr = typeof rr;
        return !!rr && ("object" == Wr || "function" == Wr)
      }

      function Vo(rr) {
        return !!rr && "object" == typeof rr
      }

      function Zo(rr) {
        return "symbol" == typeof rr || Vo(rr) && jr.call(rr) == Dr
      }
      var Ro, go = er ? (Ro = er, function(rr) {
        return Ro(rr)
      }) : function(rr) {
        return Vo(rr) && mo(rr.length) && !!wr[jr.call(rr)]
      };

      function Xo(rr) {
        return Wo(rr) ? AW(rr) : tW(rr)
      }

      function no(rr) {
        return rr
      }
      rr.exports = function(rr, Wr, or) {
        var mr, xr = ro(rr) || go(rr);
        if (Wr = GW(Wr), null == or)
          if (xr || xo(rr)) {
            var Vr = rr.constructor;
            or = xr ? ro(rr) ? new Vr : [] : oo(Vr) && xo(mr = mW(rr)) ? xW(mr) : {}
          } else or = {};
        return (xr ? Ir : OW)(rr, (function(rr, mr, xr) {
          return Wr(or, rr, mr, xr)
        })), or
      }
    }(pZ, pZ.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      n: KZ
    } = mr
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);