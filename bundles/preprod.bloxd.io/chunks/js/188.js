export const id = 188;
export const ids = [188];
export const modules = {
  9170: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => gv,
      h: () => CH,
      k: () => jB,
      m: () => iH
    });
    var Kx = {};
    Hx.r(Kx), Hx.d(Kx, {
      b: () => lK,
      f: () => kK,
      c: () => UK,
      j: () => QK,
      n: () => bK,
      p: () => cr,
      t: () => FK,
      q: () => XK,
      x: () => hr,
      z: () => Kr,
      C: () => pr,
      D: () => nK,
      H: () => wK,
      J: () => vr,
      K: () => fr,
      O: () => Tr,
      T: () => DK,
      R: () => VK,
      W: () => or,
      Z: () => Br
    });
    var rx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function vx(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }
    var Bx, ox = {
      exports: {}
    };
    var fx, cx, Tx = (Bx || (Bx = 1, function(xx) {
        var Ex = Object.prototype.hasOwnProperty,
          Hx = "~";

        function Kx() {}

        function rx(xx, Ex, Hx) {
          this.wp = xx, this.context = Ex, this.once = Hx || !1
        }

        function vx(xx, Ex, Kx, vx, Bx) {
          if ("function" !== typeof Kx) throw new TypeError("The listener must be a function");
          var ox = new rx(Kx, vx || xx, Bx),
            fx = Hx ? Hx + Ex : Ex;
          return xx._events[fx] ? xx._events[fx].wp ? xx._events[fx] = [xx._events[fx], ox] : xx._events[fx].push(ox) : (xx._events[fx] = ox, xx._eventsCount++), xx
        }

        function Bx(xx, Ex) {
          0 === --xx._eventsCount ? xx._events = new Kx : delete xx._events[Ex]
        }

        function ox() {
          this._events = new Kx, this._eventsCount = 0
        }
        Object.create && (Kx.prototype = Object.create(null), (new Kx).__proto__ || (Hx = !1)), ox.prototype.eventNames = function() {
          var xx, Kx, rx = [];
          if (0 === this._eventsCount) return rx;
          for (Kx in xx = this._events) Ex.call(xx, Kx) && rx.push(Hx ? Kx.slice(1) : Kx);
          return Object.getOwnPropertySymbols ? rx.concat(Object.getOwnPropertySymbols(xx)) : rx
        }, ox.prototype.listeners = function(xx) {
          var Ex = Hx ? Hx + xx : xx,
            Kx = this._events[Ex];
          if (!Kx) return [];
          if (Kx.wp) return [Kx.wp];
          for (var rx = 0, vx = Kx.length, Bx = new Array(vx); rx < vx; rx++) Bx[rx] = Kx[rx].wp;
          return Bx
        }, ox.prototype.listenerCount = function(xx) {
          var Ex = Hx ? Hx + xx : xx,
            Kx = this._events[Ex];
          return Kx ? Kx.wp ? 1 : Kx.length : 0
        }, ox.prototype.emit = function(xx, Ex, Kx, rx, vx, Bx) {
          var ox = Hx ? Hx + xx : xx;
          if (!this._events[ox]) return !1;
          var fx, cx, Tx = this._events[ox],
            px = arguments.length;
          if (Tx.wp) {
            switch (Tx.once && this.removeListener(xx, Tx.wp, void 0, !0), px) {
              case 1:
                return Tx.wp.call(Tx.context), !0;
              case 2:
                return Tx.wp.call(Tx.context, Ex), !0;
              case 3:
                return Tx.wp.call(Tx.context, Ex, Kx), !0;
              case 4:
                return Tx.wp.call(Tx.context, Ex, Kx, rx), !0;
              case 5:
                return Tx.wp.call(Tx.context, Ex, Kx, rx, vx), !0;
              case 6:
                return Tx.wp.call(Tx.context, Ex, Kx, rx, vx, Bx), !0
            }
            for (cx = 1, fx = new Array(px - 1); cx < px; cx++) fx[cx - 1] = arguments[cx];
            Tx.wp.apply(Tx.context, fx)
          } else {
            var hx, Px = Tx.length;
            for (cx = 0; cx < Px; cx++) switch (Tx[cx].once && this.removeListener(xx, Tx[cx].wp, void 0, !0), px) {
              case 1:
                Tx[cx].wp.call(Tx[cx].context);
                break;
              case 2:
                Tx[cx].wp.call(Tx[cx].context, Ex);
                break;
              case 3:
                Tx[cx].wp.call(Tx[cx].context, Ex, Kx);
                break;
              case 4:
                Tx[cx].wp.call(Tx[cx].context, Ex, Kx, rx);
                break;
              default:
                if (!fx)
                  for (hx = 1, fx = new Array(px - 1); hx < px; hx++) fx[hx - 1] = arguments[hx];
                Tx[cx].wp.apply(Tx[cx].context, fx)
            }
          }
          return !0
        }, ox.prototype.on = function(xx, Ex, Hx) {
          return vx(this, xx, Ex, Hx, !1)
        }, ox.prototype.once = function(xx, Ex, Hx) {
          return vx(this, xx, Ex, Hx, !0)
        }, ox.prototype.removeListener = function(xx, Ex, Kx, rx) {
          var vx = Hx ? Hx + xx : xx;
          if (!this._events[vx]) return this;
          if (!Ex) return Bx(this, vx), this;
          var ox = this._events[vx];
          if (ox.wp) ox.wp !== Ex || rx && !ox.once || Kx && ox.context !== Kx || Bx(this, vx);
          else {
            for (var fx = 0, cx = [], Tx = ox.length; fx < Tx; fx++)(ox[fx].wp !== Ex || rx && !ox[fx].once || Kx && ox[fx].context !== Kx) && cx.push(ox[fx]);
            cx.length ? this._events[vx] = 1 === cx.length ? cx[0] : cx : Bx(this, vx)
          }
          return this
        }, ox.prototype.Zh = function(xx) {
          var Ex;
          return xx ? (Ex = Hx ? Hx + xx : xx, this._events[Ex] && Bx(this, Ex)) : (this._events = new Kx, this._eventsCount = 0), this
        }, ox.prototype.off = ox.prototype.removeListener, ox.prototype.addListener = ox.prototype.on, ox.prefixed = Hx, ox.EventEmitter = ox, xx.exports = ox
      }(ox)), ox.exports),
      px = vx(Tx);
    ! function(xx) {
      xx.assertEqual = xx => xx, xx.assertIs = function(xx) {}, xx.assertNever = function(xx) {
        throw new Error
      }, xx.arrayToEnum = xx => {
        const Ex = {};
        for (const Hx of xx) Ex[Hx] = Hx;
        return Ex
      }, xx.getValidEnumValues = Ex => {
        const Hx = xx.objectKeys(Ex).filter((xx => "number" !== typeof Ex[Ex[xx]])),
          Kx = {};
        for (const xx of Hx) Kx[xx] = Ex[xx];
        return xx.objectValues(Kx)
      }, xx.objectValues = Ex => xx.objectKeys(Ex).map((function(xx) {
        return Ex[xx]
      })), xx.objectKeys = "function" === typeof Object.keys ? xx => Object.keys(xx) : xx => {
        const Ex = [];
        for (const Hx in xx) Object.prototype.hasOwnProperty.call(xx, Hx) && Ex.push(Hx);
        return Ex
      }, xx.find = (xx, Ex) => {
        for (const Hx of xx)
          if (Ex(Hx)) return Hx
      }, xx.isInteger = "function" === typeof Number.isInteger ? xx => Number.isInteger(xx) : xx => "number" === typeof xx && isFinite(xx) && Math.floor(xx) === xx, xx.joinValues = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return xx.map((xx => "string" === typeof xx ? `'${xx}'` : xx)).join(Ex)
      }, xx.jsonStringifyReplacer = (xx, Ex) => "bigint" === typeof Ex ? Ex.toString() : Ex
    }(fx || (fx = {})),
    function(xx) {
      xx.mergeShapes = (xx, Ex) => ({
        ...xx,
        ...Ex
      })
    }(cx || (cx = {}));
    const hx = fx.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Px = xx => {
        switch (typeof xx) {
          case "undefined":
            return hx.undefined;
          case "string":
            return hx.string;
          case "number":
            return isNaN(xx) ? hx.nan : hx.number;
          case "boolean":
            return hx.boolean;
          case "function":
            return hx.function;
          case "bigint":
            return hx.bigint;
          case "symbol":
            return hx.symbol;
          case "object":
            return Array.isArray(xx) ? hx.array : null === xx ? hx.null : xx.then && "function" === typeof xx.then && xx.catch && "function" === typeof xx.catch ? hx.promise : "undefined" !== typeof Map && xx instanceof Map ? hx.map : "undefined" !== typeof Set && xx instanceof Set ? hx.set : "undefined" !== typeof Date && xx instanceof Date ? hx.date : hx.object;
          default:
            return hx.unknown
        }
      },
      Zx = fx.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class jx extends Error {
      constructor(xx) {
        var Ex;
        super(), Ex = this, this.issues = [], this.addIssue = xx => {
          this.issues = [...this.issues, xx]
        }, this.addIssues = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Ex.issues = [...Ex.issues, ...xx]
        };
        const Hx = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Hx) : this.__proto__ = Hx, this.name = "ZodError", this.issues = xx
      }
      get errors() {
        return this.issues
      }
      format(xx) {
        const Ex = xx || function(xx) {
            return xx.message
          },
          Hx = {
            _errors: []
          },
          Kx = xx => {
            for (const rx of xx.issues)
              if ("invalid_union" === rx.code) rx.unionErrors.map(Kx);
              else if ("invalid_return_type" === rx.code) Kx(rx.returnTypeError);
            else if ("invalid_arguments" === rx.code) Kx(rx.argumentsError);
            else if (0 === rx.path.length) Hx._errors.push(Ex(rx));
            else {
              let xx = Hx,
                Kx = 0;
              for (; Kx < rx.path.length;) {
                const Hx = rx.path[Kx];
                Kx === rx.path.length - 1 ? (xx[Hx] = xx[Hx] || {
                  _errors: []
                }, xx[Hx]._errors.push(Ex(rx))) : xx[Hx] = xx[Hx] || {
                  _errors: []
                }, xx = xx[Hx], Kx++
              }
            }
          };
        return Kx(this), Hx
      }
      static assert(xx) {
        if (!(xx instanceof jx)) throw new Error(`Not a ZodError: ${xx}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, fx.jsonStringifyReplacer, 2)
      }
      get kp() {
        return 0 === this.issues.length
      }
      flatten() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xx => xx.message;
        const Ex = {},
          Hx = [];
        for (const Kx of this.issues) Kx.path.length > 0 ? (Ex[Kx.path[0]] = Ex[Kx.path[0]] || [], Ex[Kx.path[0]].push(xx(Kx))) : Hx.push(xx(Kx));
        return {
          formErrors: Hx,
          fieldErrors: Ex
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    jx.create = xx => new jx(xx);
    const Yx = (xx, Ex) => {
      let Hx;
      switch (xx.code) {
        case Zx.invalid_type:
          Hx = xx.received === hx.undefined ? "Required" : `Expected ${xx.expected}, received ${xx.received}`;
          break;
        case Zx.invalid_literal:
          Hx = `Invalid literal value, expected ${JSON.stringify(xx.expected,fx.jsonStringifyReplacer)}`;
          break;
        case Zx.unrecognized_keys:
          Hx = `Unrecognized key(s) in object: ${fx.joinValues(xx.keys,", ")}`;
          break;
        case Zx.invalid_union:
          Hx = "Invalid input";
          break;
        case Zx.invalid_union_discriminator:
          Hx = `Invalid discriminator value. Expected ${fx.joinValues(xx.options)}`;
          break;
        case Zx.invalid_enum_value:
          Hx = `Invalid enum value. Expected ${fx.joinValues(xx.options)}, received '${xx.received}'`;
          break;
        case Zx.invalid_arguments:
          Hx = "Invalid function arguments";
          break;
        case Zx.invalid_return_type:
          Hx = "Invalid function return type";
          break;
        case Zx.invalid_date:
          Hx = "Invalid date";
          break;
        case Zx.invalid_string:
          "object" === typeof xx.validation ? "includes" in xx.validation ? (Hx = `Invalid input: must include "${xx.validation.includes}"`, "number" === typeof xx.validation.position && (Hx = `${Hx} at one or more positions greater than or equal to ${xx.validation.position}`)) : "startsWith" in xx.validation ? Hx = `Invalid input: must start with "${xx.validation.startsWith}"` : "endsWith" in xx.validation ? Hx = `Invalid input: must end with "${xx.validation.endsWith}"` : fx.assertNever(xx.validation) : Hx = "regex" !== xx.validation ? `Invalid ${xx.validation}` : "Invalid";
          break;
        case Zx.too_small:
          Hx = "array" === xx.type ? `Array must contain ${xx.exact?"exactly":xx.inclusive?"at least":"more than"} ${xx.minimum} element(s)` : "string" === xx.type ? `String must contain ${xx.exact?"exactly":xx.inclusive?"at least":"over"} ${xx.minimum} character(s)` : "number" === xx.type ? `Number must be ${xx.exact?"exactly equal to ":xx.inclusive?"greater than or equal to ":"greater than "}${xx.minimum}` : "date" === xx.type ? `Date must be ${xx.exact?"exactly equal to ":xx.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(xx.minimum))}` : "Invalid input";
          break;
        case Zx.too_big:
          Hx = "array" === xx.type ? `Array must contain ${xx.exact?"exactly":xx.inclusive?"at most":"less than"} ${xx.maximum} element(s)` : "string" === xx.type ? `String must contain ${xx.exact?"exactly":xx.inclusive?"at most":"under"} ${xx.maximum} character(s)` : "number" === xx.type ? `Number must be ${xx.exact?"exactly":xx.inclusive?"less than or equal to":"less than"} ${xx.maximum}` : "bigint" === xx.type ? `BigInt must be ${xx.exact?"exactly":xx.inclusive?"less than or equal to":"less than"} ${xx.maximum}` : "date" === xx.type ? `Date must be ${xx.exact?"exactly":xx.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(xx.maximum))}` : "Invalid input";
          break;
        case Zx.custom:
          Hx = "Invalid input";
          break;
        case Zx.invalid_intersection_types:
          Hx = "Intersection results could not be merged";
          break;
        case Zx.not_multiple_of:
          Hx = `Number must be a multiple of ${xx.multipleOf}`;
          break;
        case Zx.not_finite:
          Hx = "Number must be finite";
          break;
        default:
          Hx = Ex.defaultError, fx.assertNever(xx)
      }
      return {
        message: Hx
      }
    };
    let Sx = Yx;

    function dx() {
      return Sx
    }
    const Gx = xx => {
      const {
        data: Ex,
        path: Hx,
        errorMaps: Kx,
        issueData: rx
      } = xx, vx = [...Hx, ...rx.path || []], Bx = {
        ...rx,
        path: vx
      };
      if (void 0 !== rx.message) return {
        ...rx,
        path: vx,
        message: rx.message
      };
      let ox = "";
      const fx = Kx.filter((xx => !!xx)).slice().reverse();
      for (const cx of fx) ox = cx(Bx, {
        data: Ex,
        defaultError: ox
      }).message;
      return {
        ...rx,
        path: vx,
        message: ox
      }
    };

    function ux(xx, Ex) {
      const Hx = dx(),
        Kx = Gx({
          issueData: Ex,
          data: xx.data,
          path: xx.path,
          errorMaps: [xx.common.contextualErrorMap, xx.schemaErrorMap, Hx, Hx === Yx ? void 0 : Yx].filter((xx => !!xx))
        });
      xx.common.issues.push(Kx)
    }
    class ax {
      constructor() {
        this.value = "valid"
      }
      QV() {
        "valid" === this.value && (this.value = "QV")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(xx, Ex) {
        const Hx = [];
        for (const Kx of Ex) {
          if ("aborted" === Kx.status) return Rx;
          "QV" === Kx.status && xx.QV(), Hx.push(Kx.value)
        }
        return {
          status: xx.value,
          value: Hx
        }
      }
      static async mergeObjectAsync(xx, Ex) {
        const Hx = [];
        for (const Kx of Ex) {
          const xx = await Kx.key,
            Ex = await Kx.value;
          Hx.push({
            key: xx,
            value: Ex
          })
        }
        return ax.mergeObjectSync(xx, Hx)
      }
      static mergeObjectSync(xx, Ex) {
        const Hx = {};
        for (const Kx of Ex) {
          const {
            key: Ex,
            value: rx
          } = Kx;
          if ("aborted" === Ex.status) return Rx;
          if ("aborted" === rx.status) return Rx;
          "QV" === Ex.status && xx.QV(), "QV" === rx.status && xx.QV(), "__proto__" === Ex.value || "undefined" === typeof rx.value && !Kx.alwaysSet || (Hx[Ex.value] = rx.value)
        }
        return {
          status: xx.value,
          value: Hx
        }
      }
    }
    const Rx = Object.freeze({
        status: "aborted"
      }),
      tx = xx => ({
        status: "QV",
        value: xx
      }),
      Ax = xx => ({
        status: "valid",
        value: xx
      }),
      bx = xx => "aborted" === xx.status,
      Qx = xx => "QV" === xx.status,
      nx = xx => "valid" === xx.status,
      wx = xx => "undefined" !== typeof Promise && xx instanceof Promise;

    function Dx(xx, Ex, Hx, Kx) {
      if ("function" === typeof Ex ? xx !== Ex || !Kx : !Ex.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Ex.get(xx)
    }

    function Fx(xx, Ex, Hx, Kx, rx) {
      if ("function" === typeof Ex ? xx !== Ex || !rx : !Ex.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Ex.set(xx, Hx), Hx
    }
    var Xx, qx, gx;
    "function" === typeof SuppressedError && SuppressedError,
      function(xx) {
        xx.errToObj = xx => "string" === typeof xx ? {
          message: xx
        } : xx || {}, xx.toString = xx => "string" === typeof xx ? xx : null === xx || void 0 === xx ? void 0 : xx.message
      }(Xx || (Xx = {}));
    class Vx {
      constructor(xx, Ex, Hx, Kx) {
        this._cachedPath = [], this.parent = xx, this.data = Ex, this._path = Hx, this._key = Kx
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Ix = (xx, Ex) => {
      if (nx(Ex)) return {
        success: !0,
        data: Ex.value
      };
      if (!xx.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Ex = new jx(xx.common.issues);
          return this._error = Ex, this._error
        }
      }
    };

    function lx(xx) {
      if (!xx) return {};
      const {
        errorMap: Ex,
        invalid_type_error: Hx,
        required_error: Kx,
        description: rx
      } = xx;
      if (Ex && (Hx || Kx)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Ex) return {
        errorMap: Ex,
        description: rx
      };
      return {
        errorMap: (Ex, rx) => {
          var vx, Bx;
          const {
            message: ox
          } = xx;
          return "invalid_enum_value" === Ex.code ? {
            message: null !== ox && void 0 !== ox ? ox : rx.defaultError
          } : "undefined" === typeof rx.data ? {
            message: null !== (vx = null !== ox && void 0 !== ox ? ox : Kx) && void 0 !== vx ? vx : rx.defaultError
          } : "invalid_type" !== Ex.code ? {
            message: rx.defaultError
          } : {
            message: null !== (Bx = null !== ox && void 0 !== ox ? ox : Hx) && void 0 !== Bx ? Bx : rx.defaultError
          }
        },
        description: rx
      }
    }
    class yx {
      constructor(xx) {
        this.spa = this.safeParseAsync, this._def = xx, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(xx) {
        return Px(xx.data)
      }
      _getOrReturnCtx(xx, Ex) {
        return Ex || {
          common: xx.parent.common,
          data: xx.data,
          parsedType: Px(xx.data),
          schemaErrorMap: this._def.errorMap,
          path: xx.path,
          parent: xx.parent
        }
      }
      _processInputParams(xx) {
        return {
          status: new ax,
          ctx: {
            common: xx.parent.common,
            data: xx.data,
            parsedType: Px(xx.data),
            schemaErrorMap: this._def.errorMap,
            path: xx.path,
            parent: xx.parent
          }
        }
      }
      _parseSync(xx) {
        const Ex = this._parse(xx);
        if (wx(Ex)) throw new Error("Synchronous parse encountered promise.");
        return Ex
      }
      _parseAsync(xx) {
        const Ex = this._parse(xx);
        return Promise.resolve(Ex)
      }
      parse(xx, Ex) {
        const Hx = this.safeParse(xx, Ex);
        if (Hx.success) return Hx.data;
        throw Hx.error
      }
      safeParse(xx, Ex) {
        var Hx;
        const Kx = {
            common: {
              issues: [],
              async: null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.async) && void 0 !== Hx && Hx,
              contextualErrorMap: null === Ex || void 0 === Ex ? void 0 : Ex.errorMap
            },
            path: (null === Ex || void 0 === Ex ? void 0 : Ex.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: xx,
            parsedType: Px(xx)
          },
          rx = this._parseSync({
            data: xx,
            path: Kx.path,
            parent: Kx
          });
        return Ix(Kx, rx)
      }
      async parseAsync(xx, Ex) {
        const Hx = await this.safeParseAsync(xx, Ex);
        if (Hx.success) return Hx.data;
        throw Hx.error
      }
      async safeParseAsync(xx, Ex) {
        const Hx = {
            common: {
              issues: [],
              contextualErrorMap: null === Ex || void 0 === Ex ? void 0 : Ex.errorMap,
              async: !0
            },
            path: (null === Ex || void 0 === Ex ? void 0 : Ex.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: xx,
            parsedType: Px(xx)
          },
          Kx = this._parse({
            data: xx,
            path: Hx.path,
            parent: Hx
          }),
          rx = await (wx(Kx) ? Kx : Promise.resolve(Kx));
        return Ix(Hx, rx)
      }
      refine(xx, Ex) {
        const Hx = xx => "string" === typeof Ex || "undefined" === typeof Ex ? {
          message: Ex
        } : "function" === typeof Ex ? Ex(xx) : Ex;
        return this._refinement(((Ex, Kx) => {
          const rx = xx(Ex),
            vx = () => Kx.addIssue({
              code: Zx.custom,
              ...Hx(Ex)
            });
          return "undefined" !== typeof Promise && rx instanceof Promise ? rx.then((xx => !!xx || (vx(), !1))) : !!rx || (vx(), !1)
        }))
      }
      refinement(xx, Ex) {
        return this._refinement(((Hx, Kx) => !!xx(Hx) || (Kx.addIssue("function" === typeof Ex ? Ex(Hx, Kx) : Ex), !1)))
      }
      _refinement(xx) {
        return new VE({
          schema: this,
          typeName: WE.ZodEffects,
          effect: {
            type: "refinement",
            refinement: xx
          }
        })
      }
      superRefine(xx) {
        return this._refinement(xx)
      }
      optional() {
        return IE.create(this, this._def)
      }
      nullable() {
        return lE.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return jE.create(this, this._def)
      }
      promise() {
        return gE.create(this, this._def)
      }
      or(xx) {
        return dE.create([this, xx], this._def)
      }
      and(xx) {
        return RE.create(this, xx, this._def)
      }
      transform(xx) {
        return new VE({
          ...lx(this._def),
          schema: this,
          typeName: WE.ZodEffects,
          effect: {
            type: "transform",
            transform: xx
          }
        })
      }
      default (xx) {
        const Ex = "function" === typeof xx ? xx : () => xx;
        return new yE({
          ...lx(this._def),
          innerType: this,
          defaultValue: Ex,
          typeName: WE.ZodDefault
        })
      }
      brand() {
        return new JE({
          typeName: WE.ZodBranded,
          type: this,
          ...lx(this._def)
        })
      } catch (xx) {
        const Ex = "function" === typeof xx ? xx : () => xx;
        return new UE({
          ...lx(this._def),
          innerType: this,
          catchValue: Ex,
          typeName: WE.ZodCatch
        })
      }
      describe(xx) {
        return new(0, this.constructor)({
          ...this._def,
          description: xx
        })
      }
      pipe(xx) {
        return eE.create(this, xx)
      }
      readonly() {
        return mE.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Ux = /^c[^\s-]{8,}$/i,
      kx = /^[0-9a-z]+$/,
      Mx = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Jx = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      ex = /^[a-z0-9_-]{21}$/i,
      mx = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Lx = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Ox;
    const Wx = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ix = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      zx = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Nx = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Cx = new RegExp(`^${Nx}$`);

    function sx(xx) {
      let Ex = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return xx.precision ? Ex = `${Ex}\\.\\d{${xx.precision}}` : null == xx.precision && (Ex = `${Ex}(\\.\\d+)?`), Ex
    }

    function xE(xx) {
      let Ex = `${Nx}T${sx(xx)}`;
      const Hx = [];
      return Hx.push(xx.local ? "Z?" : "Z"), xx.offset && Hx.push("([+-]\\d{2}:?\\d{2})"), Ex = `${Ex}(${Hx.join("|")})`, new RegExp(`^${Ex}$`)
    }

    function EE(xx, Ex) {
      return !("v4" !== Ex && Ex || !Wx.test(xx)) || !("v6" !== Ex && Ex || !ix.test(xx))
    }
    class HE extends yx {
      _parse(xx) {
        this._def.coerce && (xx.data = String(xx.data));
        if (this._getType(xx) !== hx.string) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.string,
            received: Ex.parsedType
          }), Rx
        }
        const Ex = new ax;
        let Hx;
        for (const rx of this._def.checks)
          if ("min" === rx.kind) xx.data.length < rx.value && (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
            code: Zx.too_small,
            minimum: rx.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: rx.message
          }), Ex.QV());
          else if ("max" === rx.kind) xx.data.length > rx.value && (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          code: Zx.too_big,
          maximum: rx.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: rx.message
        }), Ex.QV());
        else if ("length" === rx.kind) {
          const Kx = xx.data.length > rx.value,
            vx = xx.data.length < rx.value;
          (Kx || vx) && (Hx = this._getOrReturnCtx(xx, Hx), Kx ? ux(Hx, {
            code: Zx.too_big,
            maximum: rx.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: rx.message
          }) : vx && ux(Hx, {
            code: Zx.too_small,
            minimum: rx.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: rx.message
          }), Ex.QV())
        } else if ("email" === rx.kind) Lx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "email",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("emoji" === rx.kind) Ox || (Ox = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Ox.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "emoji",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("uuid" === rx.kind) Jx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "uuid",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("nanoid" === rx.kind) ex.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "nanoid",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("cuid" === rx.kind) Ux.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "cuid",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("cuid2" === rx.kind) kx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "cuid2",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("ulid" === rx.kind) Mx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "ulid",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV());
        else if ("url" === rx.kind) try {
          new URL(xx.data)
        } catch (Kx) {
          Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
            validation: "url",
            code: Zx.invalid_string,
            message: rx.message
          }), Ex.QV()
        } else if ("regex" === rx.kind) {
          rx.regex.lastIndex = 0;
          rx.regex.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
            validation: "regex",
            code: Zx.invalid_string,
            message: rx.message
          }), Ex.QV())
        } else if ("trim" === rx.kind) xx.data = xx.data.trim();
        else if ("includes" === rx.kind) xx.data.includes(rx.value, rx.position) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          code: Zx.invalid_string,
          validation: {
            includes: rx.value,
            position: rx.position
          },
          message: rx.message
        }), Ex.QV());
        else if ("toLowerCase" === rx.kind) xx.data = xx.data.toLowerCase();
        else if ("toUpperCase" === rx.kind) xx.data = xx.data.toUpperCase();
        else if ("startsWith" === rx.kind) xx.data.startsWith(rx.value) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          code: Zx.invalid_string,
          validation: {
            startsWith: rx.value
          },
          message: rx.message
        }), Ex.QV());
        else if ("endsWith" === rx.kind) xx.data.endsWith(rx.value) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          code: Zx.invalid_string,
          validation: {
            endsWith: rx.value
          },
          message: rx.message
        }), Ex.QV());
        else if ("datetime" === rx.kind) {
          xE(rx).test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
            code: Zx.invalid_string,
            validation: "datetime",
            message: rx.message
          }), Ex.QV())
        } else if ("date" === rx.kind) {
          Cx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
            code: Zx.invalid_string,
            validation: "date",
            message: rx.message
          }), Ex.QV())
        } else if ("time" === rx.kind) {
          new RegExp(`^${sx(rx)}$`).test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
            code: Zx.invalid_string,
            validation: "time",
            message: rx.message
          }), Ex.QV())
        } else "duration" === rx.kind ? mx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "duration",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV()) : "ip" === rx.kind ? EE(xx.data, rx.version) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "ip",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV()) : "base64" === rx.kind ? zx.test(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          validation: "base64",
          code: Zx.invalid_string,
          message: rx.message
        }), Ex.QV()) : fx.assertNever(rx);
        return {
          status: Ex.value,
          value: xx.data
        }
      }
      _regex(xx, Ex, Hx) {
        return this.refinement((Ex => xx.test(Ex)), {
          validation: Ex,
          code: Zx.invalid_string,
          ...Xx.errToObj(Hx)
        })
      }
      _addCheck(xx) {
        return new HE({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      email(xx) {
        return this._addCheck({
          kind: "email",
          ...Xx.errToObj(xx)
        })
      }
      url(xx) {
        return this._addCheck({
          kind: "url",
          ...Xx.errToObj(xx)
        })
      }
      emoji(xx) {
        return this._addCheck({
          kind: "emoji",
          ...Xx.errToObj(xx)
        })
      }
      uuid(xx) {
        return this._addCheck({
          kind: "uuid",
          ...Xx.errToObj(xx)
        })
      }
      nanoid(xx) {
        return this._addCheck({
          kind: "nanoid",
          ...Xx.errToObj(xx)
        })
      }
      cuid(xx) {
        return this._addCheck({
          kind: "cuid",
          ...Xx.errToObj(xx)
        })
      }
      cuid2(xx) {
        return this._addCheck({
          kind: "cuid2",
          ...Xx.errToObj(xx)
        })
      }
      ulid(xx) {
        return this._addCheck({
          kind: "ulid",
          ...Xx.errToObj(xx)
        })
      }
      base64(xx) {
        return this._addCheck({
          kind: "base64",
          ...Xx.errToObj(xx)
        })
      }
      ip(xx) {
        return this._addCheck({
          kind: "ip",
          ...Xx.errToObj(xx)
        })
      }
      datetime(xx) {
        var Ex, Hx;
        return "string" === typeof xx ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: xx
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === xx || void 0 === xx ? void 0 : xx.precision) ? null : null === xx || void 0 === xx ? void 0 : xx.precision,
          offset: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.offset) && void 0 !== Ex && Ex,
          local: null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.local) && void 0 !== Hx && Hx,
          ...Xx.errToObj(null === xx || void 0 === xx ? void 0 : xx.message)
        })
      }
      date(xx) {
        return this._addCheck({
          kind: "date",
          message: xx
        })
      }
      time(xx) {
        return "string" === typeof xx ? this._addCheck({
          kind: "time",
          precision: null,
          message: xx
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === xx || void 0 === xx ? void 0 : xx.precision) ? null : null === xx || void 0 === xx ? void 0 : xx.precision,
          ...Xx.errToObj(null === xx || void 0 === xx ? void 0 : xx.message)
        })
      }
      duration(xx) {
        return this._addCheck({
          kind: "duration",
          ...Xx.errToObj(xx)
        })
      }
      regex(xx, Ex) {
        return this._addCheck({
          kind: "regex",
          regex: xx,
          ...Xx.errToObj(Ex)
        })
      }
      includes(xx, Ex) {
        return this._addCheck({
          kind: "includes",
          value: xx,
          position: null === Ex || void 0 === Ex ? void 0 : Ex.position,
          ...Xx.errToObj(null === Ex || void 0 === Ex ? void 0 : Ex.message)
        })
      }
      startsWith(xx, Ex) {
        return this._addCheck({
          kind: "startsWith",
          value: xx,
          ...Xx.errToObj(Ex)
        })
      }
      endsWith(xx, Ex) {
        return this._addCheck({
          kind: "endsWith",
          value: xx,
          ...Xx.errToObj(Ex)
        })
      }
      min(xx, Ex) {
        return this._addCheck({
          kind: "min",
          value: xx,
          ...Xx.errToObj(Ex)
        })
      }
      max(xx, Ex) {
        return this._addCheck({
          kind: "max",
          value: xx,
          ...Xx.errToObj(Ex)
        })
      }
      length(xx, Ex) {
        return this._addCheck({
          kind: "length",
          value: xx,
          ...Xx.errToObj(Ex)
        })
      }
      nonempty(xx) {
        return this.min(1, Xx.errToObj(xx))
      }
      trim() {
        return new HE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new HE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new HE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((xx => "datetime" === xx.kind))
      }
      get isDate() {
        return !!this._def.checks.find((xx => "date" === xx.kind))
      }
      get isTime() {
        return !!this._def.checks.find((xx => "time" === xx.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((xx => "duration" === xx.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((xx => "email" === xx.kind))
      }
      get isURL() {
        return !!this._def.checks.find((xx => "url" === xx.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((xx => "emoji" === xx.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((xx => "uuid" === xx.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((xx => "nanoid" === xx.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((xx => "cuid" === xx.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((xx => "cuid2" === xx.kind))
      }
      get isULID() {
        return !!this._def.checks.find((xx => "ulid" === xx.kind))
      }
      get isIP() {
        return !!this._def.checks.find((xx => "ip" === xx.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((xx => "base64" === xx.kind))
      }
      get minLength() {
        let xx = null;
        for (const Ex of this._def.checks) "min" === Ex.kind && (null === xx || Ex.value > xx) && (xx = Ex.value);
        return xx
      }
      get maxLength() {
        let xx = null;
        for (const Ex of this._def.checks) "max" === Ex.kind && (null === xx || Ex.value < xx) && (xx = Ex.value);
        return xx
      }
    }

    function KE(xx, Ex) {
      const Hx = (xx.toString().split(".")[1] || "").length,
        Kx = (Ex.toString().split(".")[1] || "").length,
        rx = Hx > Kx ? Hx : Kx;
      return parseInt(xx.toFixed(rx).replace(".", "")) % parseInt(Ex.toFixed(rx).replace(".", "")) / Math.pow(10, rx)
    }
    HE.create = xx => {
      var Ex;
      return new HE({
        checks: [],
        typeName: WE.ZodString,
        coerce: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.coerce) && void 0 !== Ex && Ex,
        ...lx(xx)
      })
    };
    class rE extends yx {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(xx) {
        this._def.coerce && (xx.data = Number(xx.data));
        if (this._getType(xx) !== hx.number) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.number,
            received: Ex.parsedType
          }), Rx
        }
        let Ex;
        const Hx = new ax;
        for (const Kx of this._def.checks)
          if ("int" === Kx.kind) fx.isInteger(xx.data) || (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
            code: Zx.invalid_type,
            expected: "integer",
            received: "float",
            message: Kx.message
          }), Hx.QV());
          else if ("min" === Kx.kind) {
          (Kx.inclusive ? xx.data < Kx.value : xx.data <= Kx.value) && (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
            code: Zx.too_small,
            minimum: Kx.value,
            type: "number",
            inclusive: Kx.inclusive,
            exact: !1,
            message: Kx.message
          }), Hx.QV())
        } else if ("max" === Kx.kind) {
          (Kx.inclusive ? xx.data > Kx.value : xx.data >= Kx.value) && (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
            code: Zx.too_big,
            maximum: Kx.value,
            type: "number",
            inclusive: Kx.inclusive,
            exact: !1,
            message: Kx.message
          }), Hx.QV())
        } else "multipleOf" === Kx.kind ? 0 !== KE(xx.data, Kx.value) && (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
          code: Zx.not_multiple_of,
          multipleOf: Kx.value,
          message: Kx.message
        }), Hx.QV()) : "finite" === Kx.kind ? Number.isFinite(xx.data) || (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
          code: Zx.not_finite,
          message: Kx.message
        }), Hx.QV()) : fx.assertNever(Kx);
        return {
          status: Hx.value,
          value: xx.data
        }
      }
      gte(xx, Ex) {
        return this.setLimit("min", xx, !0, Xx.toString(Ex))
      }
      gt(xx, Ex) {
        return this.setLimit("min", xx, !1, Xx.toString(Ex))
      }
      lte(xx, Ex) {
        return this.setLimit("max", xx, !0, Xx.toString(Ex))
      }
      lt(xx, Ex) {
        return this.setLimit("max", xx, !1, Xx.toString(Ex))
      }
      setLimit(xx, Ex, Hx, Kx) {
        return new rE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: xx,
            value: Ex,
            inclusive: Hx,
            message: Xx.toString(Kx)
          }]
        })
      }
      _addCheck(xx) {
        return new rE({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      int(xx) {
        return this._addCheck({
          kind: "int",
          message: Xx.toString(xx)
        })
      }
      positive(xx) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Xx.toString(xx)
        })
      }
      negative(xx) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Xx.toString(xx)
        })
      }
      nonpositive(xx) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Xx.toString(xx)
        })
      }
      nonnegative(xx) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Xx.toString(xx)
        })
      }
      multipleOf(xx, Ex) {
        return this._addCheck({
          kind: "multipleOf",
          value: xx,
          message: Xx.toString(Ex)
        })
      }
      finite(xx) {
        return this._addCheck({
          kind: "finite",
          message: Xx.toString(xx)
        })
      }
      safe(xx) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Xx.toString(xx)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Xx.toString(xx)
        })
      }
      get minValue() {
        let xx = null;
        for (const Ex of this._def.checks) "min" === Ex.kind && (null === xx || Ex.value > xx) && (xx = Ex.value);
        return xx
      }
      get maxValue() {
        let xx = null;
        for (const Ex of this._def.checks) "max" === Ex.kind && (null === xx || Ex.value < xx) && (xx = Ex.value);
        return xx
      }
      get isInt() {
        return !!this._def.checks.find((xx => "int" === xx.kind || "multipleOf" === xx.kind && fx.isInteger(xx.value)))
      }
      get isFinite() {
        let xx = null,
          Ex = null;
        for (const Hx of this._def.checks) {
          if ("finite" === Hx.kind || "int" === Hx.kind || "multipleOf" === Hx.kind) return !0;
          "min" === Hx.kind ? (null === Ex || Hx.value > Ex) && (Ex = Hx.value) : "max" === Hx.kind && (null === xx || Hx.value < xx) && (xx = Hx.value)
        }
        return Number.isFinite(Ex) && Number.isFinite(xx)
      }
    }
    rE.create = xx => new rE({
      checks: [],
      typeName: WE.ZodNumber,
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      ...lx(xx)
    });
    class vE extends yx {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(xx) {
        this._def.coerce && (xx.data = BigInt(xx.data));
        if (this._getType(xx) !== hx.bigint) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.bigint,
            received: Ex.parsedType
          }), Rx
        }
        let Ex;
        const Hx = new ax;
        for (const Kx of this._def.checks)
          if ("min" === Kx.kind) {
            (Kx.inclusive ? xx.data < Kx.value : xx.data <= Kx.value) && (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
              code: Zx.too_small,
              type: "bigint",
              minimum: Kx.value,
              inclusive: Kx.inclusive,
              message: Kx.message
            }), Hx.QV())
          } else if ("max" === Kx.kind) {
          (Kx.inclusive ? xx.data > Kx.value : xx.data >= Kx.value) && (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
            code: Zx.too_big,
            type: "bigint",
            maximum: Kx.value,
            inclusive: Kx.inclusive,
            message: Kx.message
          }), Hx.QV())
        } else "multipleOf" === Kx.kind ? xx.data % Kx.value !== BigInt(0) && (Ex = this._getOrReturnCtx(xx, Ex), ux(Ex, {
          code: Zx.not_multiple_of,
          multipleOf: Kx.value,
          message: Kx.message
        }), Hx.QV()) : fx.assertNever(Kx);
        return {
          status: Hx.value,
          value: xx.data
        }
      }
      gte(xx, Ex) {
        return this.setLimit("min", xx, !0, Xx.toString(Ex))
      }
      gt(xx, Ex) {
        return this.setLimit("min", xx, !1, Xx.toString(Ex))
      }
      lte(xx, Ex) {
        return this.setLimit("max", xx, !0, Xx.toString(Ex))
      }
      lt(xx, Ex) {
        return this.setLimit("max", xx, !1, Xx.toString(Ex))
      }
      setLimit(xx, Ex, Hx, Kx) {
        return new vE({
          ...this._def,
          checks: [...this._def.checks, {
            kind: xx,
            value: Ex,
            inclusive: Hx,
            message: Xx.toString(Kx)
          }]
        })
      }
      _addCheck(xx) {
        return new vE({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      positive(xx) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Xx.toString(xx)
        })
      }
      negative(xx) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Xx.toString(xx)
        })
      }
      nonpositive(xx) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Xx.toString(xx)
        })
      }
      nonnegative(xx) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Xx.toString(xx)
        })
      }
      multipleOf(xx, Ex) {
        return this._addCheck({
          kind: "multipleOf",
          value: xx,
          message: Xx.toString(Ex)
        })
      }
      get minValue() {
        let xx = null;
        for (const Ex of this._def.checks) "min" === Ex.kind && (null === xx || Ex.value > xx) && (xx = Ex.value);
        return xx
      }
      get maxValue() {
        let xx = null;
        for (const Ex of this._def.checks) "max" === Ex.kind && (null === xx || Ex.value < xx) && (xx = Ex.value);
        return xx
      }
    }
    vE.create = xx => {
      var Ex;
      return new vE({
        checks: [],
        typeName: WE.ZodBigInt,
        coerce: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.coerce) && void 0 !== Ex && Ex,
        ...lx(xx)
      })
    };
    class BE extends yx {
      _parse(xx) {
        this._def.coerce && (xx.data = Boolean(xx.data));
        if (this._getType(xx) !== hx.boolean) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.boolean,
            received: Ex.parsedType
          }), Rx
        }
        return Ax(xx.data)
      }
    }
    BE.create = xx => new BE({
      typeName: WE.ZodBoolean,
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      ...lx(xx)
    });
    class oE extends yx {
      _parse(xx) {
        this._def.coerce && (xx.data = new Date(xx.data));
        if (this._getType(xx) !== hx.date) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.date,
            received: Ex.parsedType
          }), Rx
        }
        if (isNaN(xx.data.getTime())) {
          return ux(this._getOrReturnCtx(xx), {
            code: Zx.invalid_date
          }), Rx
        }
        const Ex = new ax;
        let Hx;
        for (const Kx of this._def.checks) "min" === Kx.kind ? xx.data.getTime() < Kx.value && (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          code: Zx.too_small,
          message: Kx.message,
          inclusive: !0,
          exact: !1,
          minimum: Kx.value,
          type: "date"
        }), Ex.QV()) : "max" === Kx.kind ? xx.data.getTime() > Kx.value && (Hx = this._getOrReturnCtx(xx, Hx), ux(Hx, {
          code: Zx.too_big,
          message: Kx.message,
          inclusive: !0,
          exact: !1,
          maximum: Kx.value,
          type: "date"
        }), Ex.QV()) : fx.assertNever(Kx);
        return {
          status: Ex.value,
          value: new Date(xx.data.getTime())
        }
      }
      _addCheck(xx) {
        return new oE({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      min(xx, Ex) {
        return this._addCheck({
          kind: "min",
          value: xx.getTime(),
          message: Xx.toString(Ex)
        })
      }
      max(xx, Ex) {
        return this._addCheck({
          kind: "max",
          value: xx.getTime(),
          message: Xx.toString(Ex)
        })
      }
      get minDate() {
        let xx = null;
        for (const Ex of this._def.checks) "min" === Ex.kind && (null === xx || Ex.value > xx) && (xx = Ex.value);
        return null != xx ? new Date(xx) : null
      }
      get maxDate() {
        let xx = null;
        for (const Ex of this._def.checks) "max" === Ex.kind && (null === xx || Ex.value < xx) && (xx = Ex.value);
        return null != xx ? new Date(xx) : null
      }
    }
    oE.create = xx => new oE({
      checks: [],
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      typeName: WE.ZodDate,
      ...lx(xx)
    });
    class fE extends yx {
      _parse(xx) {
        if (this._getType(xx) !== hx.symbol) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.symbol,
            received: Ex.parsedType
          }), Rx
        }
        return Ax(xx.data)
      }
    }
    fE.create = xx => new fE({
      typeName: WE.ZodSymbol,
      ...lx(xx)
    });
    class cE extends yx {
      _parse(xx) {
        if (this._getType(xx) !== hx.undefined) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.undefined,
            received: Ex.parsedType
          }), Rx
        }
        return Ax(xx.data)
      }
    }
    cE.create = xx => new cE({
      typeName: WE.ZodUndefined,
      ...lx(xx)
    });
    class TE extends yx {
      _parse(xx) {
        if (this._getType(xx) !== hx.null) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.null,
            received: Ex.parsedType
          }), Rx
        }
        return Ax(xx.data)
      }
    }
    TE.create = xx => new TE({
      typeName: WE.ZodNull,
      ...lx(xx)
    });
    class pE extends yx {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(xx) {
        return Ax(xx.data)
      }
    }
    pE.create = xx => new pE({
      typeName: WE.ZodAny,
      ...lx(xx)
    });
    class hE extends yx {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(xx) {
        return Ax(xx.data)
      }
    }
    hE.create = xx => new hE({
      typeName: WE.ZodUnknown,
      ...lx(xx)
    });
    class PE extends yx {
      _parse(xx) {
        const Ex = this._getOrReturnCtx(xx);
        return ux(Ex, {
          code: Zx.invalid_type,
          expected: hx.never,
          received: Ex.parsedType
        }), Rx
      }
    }
    PE.create = xx => new PE({
      typeName: WE.ZodNever,
      ...lx(xx)
    });
    class ZE extends yx {
      _parse(xx) {
        if (this._getType(xx) !== hx.undefined) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.void,
            received: Ex.parsedType
          }), Rx
        }
        return Ax(xx.data)
      }
    }
    ZE.create = xx => new ZE({
      typeName: WE.ZodVoid,
      ...lx(xx)
    });
    class jE extends yx {
      _parse(xx) {
        const {
          ctx: Ex,
          status: Hx
        } = this._processInputParams(xx), Kx = this._def;
        if (Ex.parsedType !== hx.array) return ux(Ex, {
          code: Zx.invalid_type,
          expected: hx.array,
          received: Ex.parsedType
        }), Rx;
        if (null !== Kx.exactLength) {
          const xx = Ex.data.length > Kx.exactLength.value,
            rx = Ex.data.length < Kx.exactLength.value;
          (xx || rx) && (ux(Ex, {
            code: xx ? Zx.too_big : Zx.too_small,
            minimum: rx ? Kx.exactLength.value : void 0,
            maximum: xx ? Kx.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Kx.exactLength.message
          }), Hx.QV())
        }
        if (null !== Kx.minLength && Ex.data.length < Kx.minLength.value && (ux(Ex, {
            code: Zx.too_small,
            minimum: Kx.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Kx.minLength.message
          }), Hx.QV()), null !== Kx.maxLength && Ex.data.length > Kx.maxLength.value && (ux(Ex, {
            code: Zx.too_big,
            maximum: Kx.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Kx.maxLength.message
          }), Hx.QV()), Ex.common.async) return Promise.all([...Ex.data].map(((xx, Hx) => Kx.type._parseAsync(new Vx(Ex, xx, Ex.path, Hx))))).then((xx => ax.mergeArray(Hx, xx)));
        const rx = [...Ex.data].map(((xx, Hx) => Kx.type._parseSync(new Vx(Ex, xx, Ex.path, Hx))));
        return ax.mergeArray(Hx, rx)
      }
      get element() {
        return this._def.type
      }
      min(xx, Ex) {
        return new jE({
          ...this._def,
          minLength: {
            value: xx,
            message: Xx.toString(Ex)
          }
        })
      }
      max(xx, Ex) {
        return new jE({
          ...this._def,
          maxLength: {
            value: xx,
            message: Xx.toString(Ex)
          }
        })
      }
      length(xx, Ex) {
        return new jE({
          ...this._def,
          exactLength: {
            value: xx,
            message: Xx.toString(Ex)
          }
        })
      }
      nonempty(xx) {
        return this.min(1, xx)
      }
    }

    function YE(xx) {
      if (xx instanceof SE) {
        const Ex = {};
        for (const Hx in xx.shape) {
          const Kx = xx.shape[Hx];
          Ex[Hx] = IE.create(YE(Kx))
        }
        return new SE({
          ...xx._def,
          shape: () => Ex
        })
      }
      return xx instanceof jE ? new jE({
        ...xx._def,
        type: YE(xx.element)
      }) : xx instanceof IE ? IE.create(YE(xx.unwrap())) : xx instanceof lE ? lE.create(YE(xx.unwrap())) : xx instanceof tE ? tE.create(xx.items.map((xx => YE(xx)))) : xx
    }
    jE.create = (xx, Ex) => new jE({
      type: xx,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: WE.ZodArray,
      ...lx(Ex)
    });
    class SE extends yx {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const xx = this._def.shape(),
          Ex = fx.objectKeys(xx);
        return this._cached = {
          shape: xx,
          keys: Ex
        }
      }
      _parse(xx) {
        if (this._getType(xx) !== hx.object) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.object,
            received: Ex.parsedType
          }), Rx
        }
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx), {
          shape: Kx,
          keys: rx
        } = this._getCached(), vx = [];
        if (!(this._def.catchall instanceof PE && "strip" === this._def.unknownKeys))
          for (const ox in Hx.data) rx.includes(ox) || vx.push(ox);
        const Bx = [];
        for (const ox of rx) {
          const xx = Kx[ox],
            Ex = Hx.data[ox];
          Bx.push({
            key: {
              status: "valid",
              value: ox
            },
            value: xx._parse(new Vx(Hx, Ex, Hx.path, ox)),
            alwaysSet: ox in Hx.data
          })
        }
        if (this._def.catchall instanceof PE) {
          const xx = this._def.unknownKeys;
          if ("passthrough" === xx)
            for (const Ex of vx) Bx.push({
              key: {
                status: "valid",
                value: Ex
              },
              value: {
                status: "valid",
                value: Hx.data[Ex]
              }
            });
          else if ("strict" === xx) vx.length > 0 && (ux(Hx, {
            code: Zx.unrecognized_keys,
            keys: vx
          }), Ex.QV());
          else if ("strip" !== xx) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const xx = this._def.catchall;
          for (const Ex of vx) {
            const Kx = Hx.data[Ex];
            Bx.push({
              key: {
                status: "valid",
                value: Ex
              },
              value: xx._parse(new Vx(Hx, Kx, Hx.path, Ex)),
              alwaysSet: Ex in Hx.data
            })
          }
        }
        return Hx.common.async ? Promise.resolve().then((async () => {
          const xx = [];
          for (const Ex of Bx) {
            const Hx = await Ex.key,
              Kx = await Ex.value;
            xx.push({
              key: Hx,
              value: Kx,
              alwaysSet: Ex.alwaysSet
            })
          }
          return xx
        })).then((xx => ax.mergeObjectSync(Ex, xx))) : ax.mergeObjectSync(Ex, Bx)
      }
      get shape() {
        return this._def.shape()
      }
      strict(xx) {
        return Xx.errToObj, new SE({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== xx ? {
            errorMap: (Ex, Hx) => {
              var Kx, rx, vx, Bx;
              const ox = null !== (vx = null === (rx = (Kx = this._def).errorMap) || void 0 === rx ? void 0 : rx.call(Kx, Ex, Hx).message) && void 0 !== vx ? vx : Hx.defaultError;
              return "unrecognized_keys" === Ex.code ? {
                message: null !== (Bx = Xx.errToObj(xx).message) && void 0 !== Bx ? Bx : ox
              } : {
                message: ox
              }
            }
          } : {}
        })
      }
      strip() {
        return new SE({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new SE({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(xx) {
        return new SE({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...xx
          })
        })
      }
      merge(xx) {
        return new SE({
          unknownKeys: xx._def.unknownKeys,
          catchall: xx._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...xx._def.shape()
          }),
          typeName: WE.ZodObject
        })
      }
      setKey(xx, Ex) {
        return this.augment({
          [xx]: Ex
        })
      }
      catchall(xx) {
        return new SE({
          ...this._def,
          catchall: xx
        })
      }
      PP(xx) {
        const Ex = {};
        return fx.objectKeys(xx).forEach((Hx => {
          xx[Hx] && this.shape[Hx] && (Ex[Hx] = this.shape[Hx])
        })), new SE({
          ...this._def,
          shape: () => Ex
        })
      }
      omit(xx) {
        const Ex = {};
        return fx.objectKeys(this.shape).forEach((Hx => {
          xx[Hx] || (Ex[Hx] = this.shape[Hx])
        })), new SE({
          ...this._def,
          shape: () => Ex
        })
      }
      deepPartial() {
        return YE(this)
      }
      partial(xx) {
        const Ex = {};
        return fx.objectKeys(this.shape).forEach((Hx => {
          const Kx = this.shape[Hx];
          xx && !xx[Hx] ? Ex[Hx] = Kx : Ex[Hx] = Kx.optional()
        })), new SE({
          ...this._def,
          shape: () => Ex
        })
      }
      required(xx) {
        const Ex = {};
        return fx.objectKeys(this.shape).forEach((Hx => {
          if (xx && !xx[Hx]) Ex[Hx] = this.shape[Hx];
          else {
            let xx = this.shape[Hx];
            for (; xx instanceof IE;) xx = xx._def.innerType;
            Ex[Hx] = xx
          }
        })), new SE({
          ...this._def,
          shape: () => Ex
        })
      }
      keyof() {
        return FE(fx.objectKeys(this.shape))
      }
    }
    SE.create = (xx, Ex) => new SE({
      shape: () => xx,
      unknownKeys: "strip",
      catchall: PE.create(),
      typeName: WE.ZodObject,
      ...lx(Ex)
    }), SE.strictCreate = (xx, Ex) => new SE({
      shape: () => xx,
      unknownKeys: "strict",
      catchall: PE.create(),
      typeName: WE.ZodObject,
      ...lx(Ex)
    }), SE.lazycreate = (xx, Ex) => new SE({
      shape: xx,
      unknownKeys: "strip",
      catchall: PE.create(),
      typeName: WE.ZodObject,
      ...lx(Ex)
    });
    class dE extends yx {
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx), Hx = this._def.options;
        if (Ex.common.async) return Promise.all(Hx.map((async xx => {
          const Hx = {
            ...Ex,
            common: {
              ...Ex.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await xx._parseAsync({
              data: Ex.data,
              path: Ex.path,
              parent: Hx
            }),
            ctx: Hx
          }
        }))).then((function(xx) {
          for (const Ex of xx)
            if ("valid" === Ex.result.status) return Ex.result;
          for (const Kx of xx)
            if ("QV" === Kx.result.status) return Ex.common.issues.push(...Kx.ctx.common.issues), Kx.result;
          const Hx = xx.map((xx => new jx(xx.ctx.common.issues)));
          return ux(Ex, {
            code: Zx.invalid_union,
            unionErrors: Hx
          }), Rx
        }));
        {
          let xx;
          const Kx = [];
          for (const vx of Hx) {
            const Hx = {
                ...Ex,
                common: {
                  ...Ex.common,
                  issues: []
                },
                parent: null
              },
              rx = vx._parseSync({
                data: Ex.data,
                path: Ex.path,
                parent: Hx
              });
            if ("valid" === rx.status) return rx;
            "QV" !== rx.status || xx || (xx = {
              result: rx,
              ctx: Hx
            }), Hx.common.issues.length && Kx.push(Hx.common.issues)
          }
          if (xx) return Ex.common.issues.push(...xx.ctx.common.issues), xx.result;
          const rx = Kx.map((xx => new jx(xx)));
          return ux(Ex, {
            code: Zx.invalid_union,
            unionErrors: rx
          }), Rx
        }
      }
      get options() {
        return this._def.options
      }
    }
    dE.create = (xx, Ex) => new dE({
      options: xx,
      typeName: WE.ZodUnion,
      ...lx(Ex)
    });
    const GE = xx => xx instanceof wE ? GE(xx.schema) : xx instanceof VE ? GE(xx.innerType()) : xx instanceof DE ? [xx.value] : xx instanceof XE ? xx.options : xx instanceof qE ? fx.objectValues(xx.enum) : xx instanceof yE ? GE(xx._def.innerType) : xx instanceof cE ? [void 0] : xx instanceof TE ? [null] : xx instanceof IE ? [void 0, ...GE(xx.unwrap())] : xx instanceof lE ? [null, ...GE(xx.unwrap())] : xx instanceof JE || xx instanceof mE ? GE(xx.unwrap()) : xx instanceof UE ? GE(xx._def.innerType) : [];
    class uE extends yx {
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx);
        if (Ex.parsedType !== hx.object) return ux(Ex, {
          code: Zx.invalid_type,
          expected: hx.object,
          received: Ex.parsedType
        }), Rx;
        const Hx = this.discriminator,
          Kx = Ex.data[Hx],
          rx = this.optionsMap.get(Kx);
        return rx ? Ex.common.async ? rx._parseAsync({
          data: Ex.data,
          path: Ex.path,
          parent: Ex
        }) : rx._parseSync({
          data: Ex.data,
          path: Ex.path,
          parent: Ex
        }) : (ux(Ex, {
          code: Zx.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Hx]
        }), Rx)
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
      static create(xx, Ex, Hx) {
        const Kx = new Map;
        for (const rx of Ex) {
          const Ex = GE(rx.shape[xx]);
          if (!Ex.length) throw new Error(`A discriminator value for key \`${xx}\` could not be extracted from all schema options`);
          for (const Hx of Ex) {
            if (Kx.has(Hx)) throw new Error(`Discriminator property ${String(xx)} has duplicate value ${String(Hx)}`);
            Kx.set(Hx, rx)
          }
        }
        return new uE({
          typeName: WE.ZodDiscriminatedUnion,
          discriminator: xx,
          options: Ex,
          optionsMap: Kx,
          ...lx(Hx)
        })
      }
    }

    function aE(xx, Ex) {
      const Hx = Px(xx),
        Kx = Px(Ex);
      if (xx === Ex) return {
        valid: !0,
        data: xx
      };
      if (Hx === hx.object && Kx === hx.object) {
        const Hx = fx.objectKeys(Ex),
          Kx = fx.objectKeys(xx).filter((xx => -1 !== Hx.indexOf(xx))),
          rx = {
            ...xx,
            ...Ex
          };
        for (const vx of Kx) {
          const Hx = aE(xx[vx], Ex[vx]);
          if (!Hx.valid) return {
            valid: !1
          };
          rx[vx] = Hx.data
        }
        return {
          valid: !0,
          data: rx
        }
      }
      if (Hx === hx.array && Kx === hx.array) {
        if (xx.length !== Ex.length) return {
          valid: !1
        };
        const Hx = [];
        for (let Kx = 0; Kx < xx.length; Kx++) {
          const rx = aE(xx[Kx], Ex[Kx]);
          if (!rx.valid) return {
            valid: !1
          };
          Hx.push(rx.data)
        }
        return {
          valid: !0,
          data: Hx
        }
      }
      return Hx === hx.date && Kx === hx.date && +xx === +Ex ? {
        valid: !0,
        data: xx
      } : {
        valid: !1
      }
    }
    class RE extends yx {
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx), Kx = (xx, Kx) => {
          if (bx(xx) || bx(Kx)) return Rx;
          const rx = aE(xx.value, Kx.value);
          return rx.valid ? ((Qx(xx) || Qx(Kx)) && Ex.QV(), {
            status: Ex.value,
            value: rx.data
          }) : (ux(Hx, {
            code: Zx.invalid_intersection_types
          }), Rx)
        };
        return Hx.common.async ? Promise.all([this._def.left._parseAsync({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        }), this._def.right._parseAsync({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        })]).then((xx => {
          let [Ex, Hx] = xx;
          return Kx(Ex, Hx)
        })) : Kx(this._def.left._parseSync({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        }), this._def.right._parseSync({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        }))
      }
    }
    RE.create = (xx, Ex, Hx) => new RE({
      left: xx,
      right: Ex,
      typeName: WE.ZodIntersection,
      ...lx(Hx)
    });
    class tE extends yx {
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== hx.array) return ux(Hx, {
          code: Zx.invalid_type,
          expected: hx.array,
          received: Hx.parsedType
        }), Rx;
        if (Hx.data.length < this._def.items.length) return ux(Hx, {
          code: Zx.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Rx;
        !this._def.rest && Hx.data.length > this._def.items.length && (ux(Hx, {
          code: Zx.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Ex.QV());
        const Kx = [...Hx.data].map(((xx, Ex) => {
          const Kx = this._def.items[Ex] || this._def.rest;
          return Kx ? Kx._parse(new Vx(Hx, xx, Hx.path, Ex)) : null
        })).filter((xx => !!xx));
        return Hx.common.async ? Promise.all(Kx).then((xx => ax.mergeArray(Ex, xx))) : ax.mergeArray(Ex, Kx)
      }
      get items() {
        return this._def.items
      }
      rest(xx) {
        return new tE({
          ...this._def,
          rest: xx
        })
      }
    }
    tE.create = (xx, Ex) => {
      if (!Array.isArray(xx)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new tE({
        items: xx,
        typeName: WE.ZodTuple,
        rest: null,
        ...lx(Ex)
      })
    };
    class AE extends yx {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== hx.object) return ux(Hx, {
          code: Zx.invalid_type,
          expected: hx.object,
          received: Hx.parsedType
        }), Rx;
        const Kx = [],
          rx = this._def.keyType,
          vx = this._def.valueType;
        for (const Bx in Hx.data) Kx.push({
          key: rx._parse(new Vx(Hx, Bx, Hx.path, Bx)),
          value: vx._parse(new Vx(Hx, Hx.data[Bx], Hx.path, Bx)),
          alwaysSet: Bx in Hx.data
        });
        return Hx.common.async ? ax.mergeObjectAsync(Ex, Kx) : ax.mergeObjectSync(Ex, Kx)
      }
      get element() {
        return this._def.valueType
      }
      static create(xx, Ex, Hx) {
        return new AE(Ex instanceof yx ? {
          keyType: xx,
          valueType: Ex,
          typeName: WE.ZodRecord,
          ...lx(Hx)
        } : {
          keyType: HE.create(),
          valueType: xx,
          typeName: WE.ZodRecord,
          ...lx(Ex)
        })
      }
    }
    class bE extends yx {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== hx.map) return ux(Hx, {
          code: Zx.invalid_type,
          expected: hx.map,
          received: Hx.parsedType
        }), Rx;
        const Kx = this._def.keyType,
          rx = this._def.valueType,
          vx = [...Hx.data.entries()].map(((xx, Ex) => {
            let [vx, Bx] = xx;
            return {
              key: Kx._parse(new Vx(Hx, vx, Hx.path, [Ex, "key"])),
              value: rx._parse(new Vx(Hx, Bx, Hx.path, [Ex, "value"]))
            }
          }));
        if (Hx.common.async) {
          const xx = new Map;
          return Promise.resolve().then((async () => {
            for (const Hx of vx) {
              const Kx = await Hx.key,
                rx = await Hx.value;
              if ("aborted" === Kx.status || "aborted" === rx.status) return Rx;
              "QV" !== Kx.status && "QV" !== rx.status || Ex.QV(), xx.set(Kx.value, rx.value)
            }
            return {
              status: Ex.value,
              value: xx
            }
          }))
        } {
          const xx = new Map;
          for (const Hx of vx) {
            const Kx = Hx.key,
              rx = Hx.value;
            if ("aborted" === Kx.status || "aborted" === rx.status) return Rx;
            "QV" !== Kx.status && "QV" !== rx.status || Ex.QV(), xx.set(Kx.value, rx.value)
          }
          return {
            status: Ex.value,
            value: xx
          }
        }
      }
    }
    bE.create = (xx, Ex, Hx) => new bE({
      valueType: Ex,
      keyType: xx,
      typeName: WE.ZodMap,
      ...lx(Hx)
    });
    class QE extends yx {
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== hx.set) return ux(Hx, {
          code: Zx.invalid_type,
          expected: hx.set,
          received: Hx.parsedType
        }), Rx;
        const Kx = this._def;
        null !== Kx.minSize && Hx.data.size < Kx.minSize.value && (ux(Hx, {
          code: Zx.too_small,
          minimum: Kx.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Kx.minSize.message
        }), Ex.QV()), null !== Kx.maxSize && Hx.data.size > Kx.maxSize.value && (ux(Hx, {
          code: Zx.too_big,
          maximum: Kx.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Kx.maxSize.message
        }), Ex.QV());
        const rx = this._def.valueType;

        function vx(xx) {
          const Hx = new Set;
          for (const Kx of xx) {
            if ("aborted" === Kx.status) return Rx;
            "QV" === Kx.status && Ex.QV(), Hx.add(Kx.value)
          }
          return {
            status: Ex.value,
            value: Hx
          }
        }
        const Bx = [...Hx.data.values()].map(((xx, Ex) => rx._parse(new Vx(Hx, xx, Hx.path, Ex))));
        return Hx.common.async ? Promise.all(Bx).then((xx => vx(xx))) : vx(Bx)
      }
      min(xx, Ex) {
        return new QE({
          ...this._def,
          minSize: {
            value: xx,
            message: Xx.toString(Ex)
          }
        })
      }
      max(xx, Ex) {
        return new QE({
          ...this._def,
          maxSize: {
            value: xx,
            message: Xx.toString(Ex)
          }
        })
      }
      size(xx, Ex) {
        return this.min(xx, Ex).max(xx, Ex)
      }
      nonempty(xx) {
        return this.min(1, xx)
      }
    }
    QE.create = (xx, Ex) => new QE({
      valueType: xx,
      minSize: null,
      maxSize: null,
      typeName: WE.ZodSet,
      ...lx(Ex)
    });
    class nE extends yx {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx);
        if (Ex.parsedType !== hx.function) return ux(Ex, {
          code: Zx.invalid_type,
          expected: hx.function,
          received: Ex.parsedType
        }), Rx;

        function Hx(xx, Hx) {
          return Gx({
            data: xx,
            path: Ex.path,
            errorMaps: [Ex.common.contextualErrorMap, Ex.schemaErrorMap, dx(), Yx].filter((xx => !!xx)),
            issueData: {
              code: Zx.invalid_arguments,
              argumentsError: Hx
            }
          })
        }

        function Kx(xx, Hx) {
          return Gx({
            data: xx,
            path: Ex.path,
            errorMaps: [Ex.common.contextualErrorMap, Ex.schemaErrorMap, dx(), Yx].filter((xx => !!xx)),
            issueData: {
              code: Zx.invalid_return_type,
              returnTypeError: Hx
            }
          })
        }
        const rx = {
            errorMap: Ex.common.contextualErrorMap
          },
          vx = Ex.data;
        if (this._def.returns instanceof gE) {
          const xx = this;
          return Ax((async function() {
            for (var Ex = arguments.length, Bx = new Array(Ex), ox = 0; ox < Ex; ox++) Bx[ox] = arguments[ox];
            const fx = new jx([]),
              cx = await xx._def.args.parseAsync(Bx, rx).catch((xx => {
                throw fx.addIssue(Hx(Bx, xx)), fx
              })),
              Tx = await Reflect.apply(vx, this, cx);
            return await xx._def.returns._def.type.parseAsync(Tx, rx).catch((xx => {
              throw fx.addIssue(Kx(Tx, xx)), fx
            }))
          }))
        } {
          const xx = this;
          return Ax((function() {
            for (var Ex = arguments.length, Bx = new Array(Ex), ox = 0; ox < Ex; ox++) Bx[ox] = arguments[ox];
            const fx = xx._def.args.safeParse(Bx, rx);
            if (!fx.success) throw new jx([Hx(Bx, fx.error)]);
            const cx = Reflect.apply(vx, this, fx.data),
              Tx = xx._def.returns.safeParse(cx, rx);
            if (!Tx.success) throw new jx([Kx(cx, Tx.error)]);
            return Tx.data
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
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return new nE({
          ...this._def,
          args: tE.create(Ex).rest(hE.create())
        })
      }
      returns(xx) {
        return new nE({
          ...this._def,
          returns: xx
        })
      }
      implement(xx) {
        return this.parse(xx)
      }
      strictImplement(xx) {
        return this.parse(xx)
      }
      static create(xx, Ex, Hx) {
        return new nE({
          args: xx || tE.create([]).rest(hE.create()),
          returns: Ex || hE.create(),
          typeName: WE.ZodFunction,
          ...lx(Hx)
        })
      }
    }
    class wE extends yx {
      get schema() {
        return this._def.getter()
      }
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx);
        return this._def.getter()._parse({
          data: Ex.data,
          path: Ex.path,
          parent: Ex
        })
      }
    }
    wE.create = (xx, Ex) => new wE({
      getter: xx,
      typeName: WE.ZodLazy,
      ...lx(Ex)
    });
    class DE extends yx {
      _parse(xx) {
        if (xx.data !== this._def.value) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            received: Ex.data,
            code: Zx.invalid_literal,
            expected: this._def.value
          }), Rx
        }
        return {
          status: "valid",
          value: xx.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function FE(xx, Ex) {
      return new XE({
        values: xx,
        typeName: WE.ZodEnum,
        ...lx(Ex)
      })
    }
    DE.create = (xx, Ex) => new DE({
      value: xx,
      typeName: WE.ZodLiteral,
      ...lx(Ex)
    });
    class XE extends yx {
      constructor() {
        super(...arguments), qx.set(this, void 0)
      }
      _parse(xx) {
        if ("string" !== typeof xx.data) {
          const Ex = this._getOrReturnCtx(xx),
            Hx = this._def.values;
          return ux(Ex, {
            expected: fx.joinValues(Hx),
            received: Ex.parsedType,
            code: Zx.invalid_type
          }), Rx
        }
        if (Dx(this, qx) || Fx(this, qx, new Set(this._def.values)), !Dx(this, qx).has(xx.data)) {
          const Ex = this._getOrReturnCtx(xx),
            Hx = this._def.values;
          return ux(Ex, {
            received: Ex.data,
            code: Zx.invalid_enum_value,
            options: Hx
          }), Rx
        }
        return Ax(xx.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const xx = {};
        for (const Ex of this._def.values) xx[Ex] = Ex;
        return xx
      }
      get Values() {
        const xx = {};
        for (const Ex of this._def.values) xx[Ex] = Ex;
        return xx
      }
      get Enum() {
        const xx = {};
        for (const Ex of this._def.values) xx[Ex] = Ex;
        return xx
      }
      extract(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return XE.create(xx, {
          ...this._def,
          ...Ex
        })
      }
      exclude(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return XE.create(this.options.filter((Ex => !xx.includes(Ex))), {
          ...this._def,
          ...Ex
        })
      }
    }
    qx = new WeakMap, XE.create = FE;
    class qE extends yx {
      constructor() {
        super(...arguments), gx.set(this, void 0)
      }
      _parse(xx) {
        const Ex = fx.getValidEnumValues(this._def.values),
          Hx = this._getOrReturnCtx(xx);
        if (Hx.parsedType !== hx.string && Hx.parsedType !== hx.number) {
          const xx = fx.objectValues(Ex);
          return ux(Hx, {
            expected: fx.joinValues(xx),
            received: Hx.parsedType,
            code: Zx.invalid_type
          }), Rx
        }
        if (Dx(this, gx) || Fx(this, gx, new Set(fx.getValidEnumValues(this._def.values))), !Dx(this, gx).has(xx.data)) {
          const xx = fx.objectValues(Ex);
          return ux(Hx, {
            received: Hx.data,
            code: Zx.invalid_enum_value,
            options: xx
          }), Rx
        }
        return Ax(xx.data)
      }
      get enum() {
        return this._def.values
      }
    }
    gx = new WeakMap, qE.create = (xx, Ex) => new qE({
      values: xx,
      typeName: WE.ZodNativeEnum,
      ...lx(Ex)
    });
    class gE extends yx {
      unwrap() {
        return this._def.type
      }
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx);
        if (Ex.parsedType !== hx.promise && !1 === Ex.common.async) return ux(Ex, {
          code: Zx.invalid_type,
          expected: hx.promise,
          received: Ex.parsedType
        }), Rx;
        const Hx = Ex.parsedType === hx.promise ? Ex.data : Promise.resolve(Ex.data);
        return Ax(Hx.then((xx => this._def.type.parseAsync(xx, {
          path: Ex.path,
          errorMap: Ex.common.contextualErrorMap
        }))))
      }
    }
    gE.create = (xx, Ex) => new gE({
      type: xx,
      typeName: WE.ZodPromise,
      ...lx(Ex)
    });
    class VE extends yx {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === WE.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx), Kx = this._def.effect || null, rx = {
          addIssue: xx => {
            ux(Hx, xx), xx.fatal ? Ex.abort() : Ex.QV()
          },
          get path() {
            return Hx.path
          }
        };
        if (rx.addIssue = rx.addIssue.bind(rx), "preprocess" === Kx.type) {
          const xx = Kx.transform(Hx.data, rx);
          if (Hx.common.async) return Promise.resolve(xx).then((async xx => {
            if ("aborted" === Ex.value) return Rx;
            const Kx = await this._def.schema._parseAsync({
              data: xx,
              path: Hx.path,
              parent: Hx
            });
            return "aborted" === Kx.status ? Rx : "QV" === Kx.status || "QV" === Ex.value ? tx(Kx.value) : Kx
          }));
          {
            if ("aborted" === Ex.value) return Rx;
            const Kx = this._def.schema._parseSync({
              data: xx,
              path: Hx.path,
              parent: Hx
            });
            return "aborted" === Kx.status ? Rx : "QV" === Kx.status || "QV" === Ex.value ? tx(Kx.value) : Kx
          }
        }
        if ("refinement" === Kx.type) {
          const xx = xx => {
            const Ex = Kx.refinement(xx, rx);
            if (Hx.common.async) return Promise.resolve(Ex);
            if (Ex instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return xx
          };
          if (!1 === Hx.common.async) {
            const Kx = this._def.schema._parseSync({
              data: Hx.data,
              path: Hx.path,
              parent: Hx
            });
            return "aborted" === Kx.status ? Rx : ("QV" === Kx.status && Ex.QV(), xx(Kx.value), {
              status: Ex.value,
              value: Kx.value
            })
          }
          return this._def.schema._parseAsync({
            data: Hx.data,
            path: Hx.path,
            parent: Hx
          }).then((Hx => "aborted" === Hx.status ? Rx : ("QV" === Hx.status && Ex.QV(), xx(Hx.value).then((() => ({
            status: Ex.value,
            value: Hx.value
          }))))))
        }
        if ("transform" === Kx.type) {
          if (!1 === Hx.common.async) {
            const xx = this._def.schema._parseSync({
              data: Hx.data,
              path: Hx.path,
              parent: Hx
            });
            if (!nx(xx)) return xx;
            const vx = Kx.transform(xx.value, rx);
            if (vx instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Ex.value,
              value: vx
            }
          }
          return this._def.schema._parseAsync({
            data: Hx.data,
            path: Hx.path,
            parent: Hx
          }).then((xx => nx(xx) ? Promise.resolve(Kx.transform(xx.value, rx)).then((xx => ({
            status: Ex.value,
            value: xx
          }))) : xx))
        }
        fx.assertNever(Kx)
      }
    }
    VE.create = (xx, Ex, Hx) => new VE({
      schema: xx,
      typeName: WE.ZodEffects,
      effect: Ex,
      ...lx(Hx)
    }), VE.createWithPreprocess = (xx, Ex, Hx) => new VE({
      schema: Ex,
      effect: {
        type: "preprocess",
        transform: xx
      },
      typeName: WE.ZodEffects,
      ...lx(Hx)
    });
    class IE extends yx {
      _parse(xx) {
        return this._getType(xx) === hx.undefined ? Ax(void 0) : this._def.innerType._parse(xx)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    IE.create = (xx, Ex) => new IE({
      innerType: xx,
      typeName: WE.ZodOptional,
      ...lx(Ex)
    });
    class lE extends yx {
      _parse(xx) {
        return this._getType(xx) === hx.null ? Ax(null) : this._def.innerType._parse(xx)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    lE.create = (xx, Ex) => new lE({
      innerType: xx,
      typeName: WE.ZodNullable,
      ...lx(Ex)
    });
    class yE extends yx {
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx);
        let Hx = Ex.data;
        return Ex.parsedType === hx.undefined && (Hx = this._def.defaultValue()), this._def.innerType._parse({
          data: Hx,
          path: Ex.path,
          parent: Ex
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    yE.create = (xx, Ex) => new yE({
      innerType: xx,
      typeName: WE.ZodDefault,
      defaultValue: "function" === typeof Ex.default ? Ex.default : () => Ex.default,
      ...lx(Ex)
    });
    class UE extends yx {
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx), Hx = {
          ...Ex,
          common: {
            ...Ex.common,
            issues: []
          }
        }, Kx = this._def.innerType._parse({
          data: Hx.data,
          path: Hx.path,
          parent: {
            ...Hx
          }
        });
        return wx(Kx) ? Kx.then((xx => ({
          status: "valid",
          value: "valid" === xx.status ? xx.value : this._def.catchValue({
            get error() {
              return new jx(Hx.common.issues)
            },
            input: Hx.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Kx.status ? Kx.value : this._def.catchValue({
            get error() {
              return new jx(Hx.common.issues)
            },
            input: Hx.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    UE.create = (xx, Ex) => new UE({
      innerType: xx,
      typeName: WE.ZodCatch,
      catchValue: "function" === typeof Ex.catch ? Ex.catch : () => Ex.catch,
      ...lx(Ex)
    });
    class kE extends yx {
      _parse(xx) {
        if (this._getType(xx) !== hx.nan) {
          const Ex = this._getOrReturnCtx(xx);
          return ux(Ex, {
            code: Zx.invalid_type,
            expected: hx.nan,
            received: Ex.parsedType
          }), Rx
        }
        return {
          status: "valid",
          value: xx.data
        }
      }
    }
    kE.create = xx => new kE({
      typeName: WE.ZodNaN,
      ...lx(xx)
    });
    const ME = Symbol("zod_brand");
    class JE extends yx {
      _parse(xx) {
        const {
          ctx: Ex
        } = this._processInputParams(xx), Hx = Ex.data;
        return this._def.type._parse({
          data: Hx,
          path: Ex.path,
          parent: Ex
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class eE extends yx {
      _parse(xx) {
        const {
          status: Ex,
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.common.async) {
          return (async () => {
            const xx = await this._def.in._parseAsync({
              data: Hx.data,
              path: Hx.path,
              parent: Hx
            });
            return "aborted" === xx.status ? Rx : "QV" === xx.status ? (Ex.QV(), tx(xx.value)) : this._def.out._parseAsync({
              data: xx.value,
              path: Hx.path,
              parent: Hx
            })
          })()
        } {
          const xx = this._def.in._parseSync({
            data: Hx.data,
            path: Hx.path,
            parent: Hx
          });
          return "aborted" === xx.status ? Rx : "QV" === xx.status ? (Ex.QV(), {
            status: "QV",
            value: xx.value
          }) : this._def.out._parseSync({
            data: xx.value,
            path: Hx.path,
            parent: Hx
          })
        }
      }
      static create(xx, Ex) {
        return new eE({
          in: xx,
          out: Ex,
          typeName: WE.ZodPipeline
        })
      }
    }
    class mE extends yx {
      _parse(xx) {
        const Ex = this._def.innerType._parse(xx),
          Hx = xx => (nx(xx) && (xx.value = Object.freeze(xx.value)), xx);
        return wx(Ex) ? Ex.then((xx => Hx(xx))) : Hx(Ex)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function LE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Hx = arguments.length > 2 ? arguments[2] : void 0;
      return xx ? pE.create().superRefine(((Kx, rx) => {
        var vx, Bx;
        if (!xx(Kx)) {
          const xx = "function" === typeof Ex ? Ex(Kx) : "string" === typeof Ex ? {
              message: Ex
            } : Ex,
            ox = null === (Bx = null !== (vx = xx.fatal) && void 0 !== vx ? vx : Hx) || void 0 === Bx || Bx,
            fx = "string" === typeof xx ? {
              message: xx
            } : xx;
          rx.addIssue({
            code: "custom",
            ...fx,
            fatal: ox
          })
        }
      })) : pE.create()
    }
    mE.create = (xx, Ex) => new mE({
      innerType: xx,
      typeName: WE.ZodReadonly,
      ...lx(Ex)
    });
    const OE = {
      object: SE.lazycreate
    };
    var WE;
    ! function(xx) {
      xx.ZodString = "ZodString", xx.ZodNumber = "ZodNumber", xx.ZodNaN = "ZodNaN", xx.ZodBigInt = "ZodBigInt", xx.ZodBoolean = "ZodBoolean", xx.ZodDate = "ZodDate", xx.ZodSymbol = "ZodSymbol", xx.ZodUndefined = "ZodUndefined", xx.ZodNull = "ZodNull", xx.ZodAny = "ZodAny", xx.ZodUnknown = "ZodUnknown", xx.ZodNever = "ZodNever", xx.ZodVoid = "ZodVoid", xx.ZodArray = "ZodArray", xx.ZodObject = "ZodObject", xx.ZodUnion = "ZodUnion", xx.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", xx.ZodIntersection = "ZodIntersection", xx.ZodTuple = "ZodTuple", xx.ZodRecord = "ZodRecord", xx.ZodMap = "ZodMap", xx.ZodSet = "ZodSet", xx.ZodFunction = "ZodFunction", xx.ZodLazy = "ZodLazy", xx.ZodLiteral = "ZodLiteral", xx.ZodEnum = "ZodEnum", xx.ZodEffects = "ZodEffects", xx.ZodNativeEnum = "ZodNativeEnum", xx.ZodOptional = "ZodOptional", xx.ZodNullable = "ZodNullable", xx.ZodDefault = "ZodDefault", xx.ZodCatch = "ZodCatch", xx.ZodPromise = "ZodPromise", xx.ZodBranded = "ZodBranded", xx.ZodPipeline = "ZodPipeline", xx.ZodReadonly = "ZodReadonly"
    }(WE || (WE = {}));
    const iE = HE.create,
      zE = rE.create,
      NE = kE.create,
      CE = vE.create,
      sE = BE.create,
      xH = oE.create,
      EH = fE.create,
      HH = cE.create,
      KH = TE.create,
      rH = pE.create,
      vH = hE.create,
      BH = PE.create,
      oH = ZE.create,
      fH = jE.create,
      cH = SE.create,
      TH = SE.strictCreate,
      pH = dE.create,
      hH = uE.create,
      PH = RE.create,
      ZH = tE.create,
      jH = AE.create,
      YH = bE.create,
      SH = QE.create,
      dH = nE.create,
      GH = wE.create,
      uH = DE.create,
      aH = XE.create,
      RH = qE.create,
      tH = gE.create,
      AH = VE.create,
      bH = IE.create,
      QH = lE.create,
      nH = VE.createWithPreprocess,
      wH = eE.create,
      DH = {
        string: xx => HE.create({
          ...xx,
          coerce: !0
        }),
        number: xx => rE.create({
          ...xx,
          coerce: !0
        }),
        boolean: xx => BE.create({
          ...xx,
          coerce: !0
        }),
        bigint: xx => vE.create({
          ...xx,
          coerce: !0
        }),
        date: xx => oE.create({
          ...xx,
          coerce: !0
        })
      },
      FH = Rx;
    var XH, qH = Object.freeze({
        __proto__: null,
        defaultErrorMap: Yx,
        setErrorMap: function(xx) {
          Sx = xx
        },
        getErrorMap: dx,
        makeIssue: Gx,
        EMPTY_PATH: [],
        addIssueToContext: ux,
        ParseStatus: ax,
        INVALID: Rx,
        DIRTY: tx,
        OK: Ax,
        isAborted: bx,
        isDirty: Qx,
        isValid: nx,
        isAsync: wx,
        get util() {
          return fx
        },
        get objectUtil() {
          return cx
        },
        ZodParsedType: hx,
        getParsedType: Px,
        ZodType: yx,
        datetimeRegex: xE,
        ZodString: HE,
        ZodNumber: rE,
        ZodBigInt: vE,
        ZodBoolean: BE,
        ZodDate: oE,
        ZodSymbol: fE,
        ZodUndefined: cE,
        ZodNull: TE,
        ZodAny: pE,
        ZodUnknown: hE,
        ZodNever: PE,
        ZodVoid: ZE,
        ZodArray: jE,
        ZodObject: SE,
        ZodUnion: dE,
        ZodDiscriminatedUnion: uE,
        ZodIntersection: RE,
        ZodTuple: tE,
        ZodRecord: AE,
        ZodMap: bE,
        ZodSet: QE,
        ZodFunction: nE,
        ZodLazy: wE,
        ZodLiteral: DE,
        ZodEnum: XE,
        ZodNativeEnum: qE,
        ZodPromise: gE,
        ZodEffects: VE,
        ZodTransformer: VE,
        ZodOptional: IE,
        ZodNullable: lE,
        ZodDefault: yE,
        ZodCatch: UE,
        ZodNaN: kE,
        BRAND: ME,
        ZodBranded: JE,
        ZodPipeline: eE,
        ZodReadonly: mE,
        custom: LE,
        Schema: yx,
        ZodSchema: yx,
        late: OE,
        get ZodFirstPartyTypeKind() {
          return WE
        },
        coerce: DH,
        any: rH,
        array: fH,
        bigint: CE,
        boolean: sE,
        date: xH,
        discriminatedUnion: hH,
        effect: AH,
        enum: aH,
        function: dH,
        instanceof: function(xx) {
          return LE((Ex => Ex instanceof xx), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${xx.name}`
          })
        },
        intersection: PH,
        lazy: GH,
        literal: uH,
        map: YH,
        nan: NE,
        nativeEnum: RH,
        never: BH,
        null: KH,
        nullable: QH,
        number: zE,
        object: cH,
        oboolean: () => sE().optional(),
        onumber: () => zE().optional(),
        optional: bH,
        ostring: () => iE().optional(),
        pipeline: wH,
        preprocess: nH,
        promise: tH,
        record: jH,
        set: SH,
        strictObject: TH,
        string: iE,
        symbol: EH,
        transformer: AH,
        tuple: ZH,
        undefined: HH,
        union: pH,
        unknown: vH,
        void: oH,
        NEVER: FH,
        ZodIssueCode: Zx,
        quotelessJson: xx => JSON.stringify(xx, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: jx
      }),
      gH = {
        exports: {}
      };
    var VH = (XH || (XH = 1, function(xx) {
        var Ex = function(xx) {
          var Hx = 1e7,
            Kx = 9007199254740992,
            rx = hx(Kx),
            vx = "0123456789abcdefghijklmnopqrstuvwxyz",
            Bx = "function" === typeof BigInt;

          function ox(xx, Ex, Hx, Kx) {
            return "undefined" === typeof xx ? ox[0] : "undefined" === typeof Ex || 10 === +Ex && !Hx ? Nx(xx) : Lx(xx, Ex, Hx, Kx)
          }

          function fx(xx, Ex) {
            this.value = xx, this.sign = Ex, this.isSmall = !1
          }

          function cx(xx) {
            this.value = xx, this.sign = xx < 0, this.isSmall = !0
          }

          function Tx(xx) {
            this.value = xx
          }

          function px(xx) {
            return -Kx < xx && xx < Kx
          }

          function hx(xx) {
            return xx < 1e7 ? [xx] : xx < 1e14 ? [xx % 1e7, Math.floor(xx / 1e7)] : [xx % 1e7, Math.floor(xx / 1e7) % 1e7, Math.floor(xx / 1e14)]
          }

          function Px(xx) {
            Zx(xx);
            var Ex = xx.length;
            if (Ex < 4 && Fx(xx, rx) < 0) switch (Ex) {
              case 0:
                return 0;
              case 1:
                return xx[0];
              case 2:
                return xx[0] + xx[1] * Hx;
              default:
                return xx[0] + (xx[1] + xx[2] * Hx) * Hx
            }
            return xx
          }

          function Zx(xx) {
            for (var Ex = xx.length; 0 === xx[--Ex];);
            xx.length = Ex + 1
          }

          function jx(xx) {
            for (var Ex = new Array(xx), Hx = -1; ++Hx < xx;) Ex[Hx] = 0;
            return Ex
          }

          function Yx(xx) {
            return xx > 0 ? Math.floor(xx) : Math.ceil(xx)
          }

          function Sx(xx, Ex) {
            var Kx, rx, vx = xx.length,
              Bx = Ex.length,
              ox = new Array(vx),
              fx = 0,
              cx = Hx;
            for (rx = 0; rx < Bx; rx++) fx = (Kx = xx[rx] + Ex[rx] + fx) >= cx ? 1 : 0, ox[rx] = Kx - fx * cx;
            for (; rx < vx;) fx = (Kx = xx[rx] + fx) === cx ? 1 : 0, ox[rx++] = Kx - fx * cx;
            return fx > 0 && ox.push(fx), ox
          }

          function dx(xx, Ex) {
            return xx.length >= Ex.length ? Sx(xx, Ex) : Sx(Ex, xx)
          }

          function Gx(xx, Ex) {
            var Kx, rx, vx = xx.length,
              Bx = new Array(vx),
              ox = Hx;
            for (rx = 0; rx < vx; rx++) Kx = xx[rx] - ox + Ex, Ex = Math.floor(Kx / ox), Bx[rx] = Kx - Ex * ox, Ex += 1;
            for (; Ex > 0;) Bx[rx++] = Ex % ox, Ex = Math.floor(Ex / ox);
            return Bx
          }

          function ux(xx, Ex) {
            var Kx, rx, vx = xx.length,
              Bx = Ex.length,
              ox = new Array(vx),
              fx = 0,
              cx = Hx;
            for (Kx = 0; Kx < Bx; Kx++)(rx = xx[Kx] - fx - Ex[Kx]) < 0 ? (rx += cx, fx = 1) : fx = 0, ox[Kx] = rx;
            for (Kx = Bx; Kx < vx; Kx++) {
              if (!((rx = xx[Kx] - fx) < 0)) {
                ox[Kx++] = rx;
                break
              }
              rx += cx, ox[Kx] = rx
            }
            for (; Kx < vx; Kx++) ox[Kx] = xx[Kx];
            return Zx(ox), ox
          }

          function ax(xx, Ex, Kx) {
            var rx, vx, Bx = xx.length,
              ox = new Array(Bx),
              Tx = -Ex,
              px = Hx;
            for (rx = 0; rx < Bx; rx++) vx = xx[rx] + Tx, Tx = Math.floor(vx / px), vx %= px, ox[rx] = vx < 0 ? vx + px : vx;
            return "number" === typeof(ox = Px(ox)) ? (Kx && (ox = -ox), new cx(ox)) : new fx(ox, Kx)
          }

          function Rx(xx, Ex) {
            var Kx, rx, vx, Bx, ox = xx.length,
              fx = Ex.length,
              cx = jx(ox + fx),
              Tx = Hx;
            for (vx = 0; vx < ox; ++vx) {
              Bx = xx[vx];
              for (var px = 0; px < fx; ++px) Kx = Bx * Ex[px] + cx[vx + px], rx = Math.floor(Kx / Tx), cx[vx + px] = Kx - rx * Tx, cx[vx + px + 1] += rx
            }
            return Zx(cx), cx
          }

          function tx(xx, Ex) {
            var Kx, rx, vx = xx.length,
              Bx = new Array(vx),
              ox = Hx,
              fx = 0;
            for (rx = 0; rx < vx; rx++) Kx = xx[rx] * Ex + fx, fx = Math.floor(Kx / ox), Bx[rx] = Kx - fx * ox;
            for (; fx > 0;) Bx[rx++] = fx % ox, fx = Math.floor(fx / ox);
            return Bx
          }

          function Ax(xx, Ex) {
            for (var Hx = []; Ex-- > 0;) Hx.push(0);
            return Hx.concat(xx)
          }

          function bx(xx, Ex) {
            var Hx = Math.max(xx.length, Ex.length);
            if (Hx <= 30) return Rx(xx, Ex);
            Hx = Math.ceil(Hx / 2);
            var Kx = xx.slice(Hx),
              rx = xx.slice(0, Hx),
              vx = Ex.slice(Hx),
              Bx = Ex.slice(0, Hx),
              ox = bx(rx, Bx),
              fx = bx(Kx, vx),
              cx = bx(dx(rx, Kx), dx(Bx, vx)),
              Tx = dx(dx(ox, Ax(ux(ux(cx, ox), fx), Hx)), Ax(fx, 2 * Hx));
            return Zx(Tx), Tx
          }

          function Qx(xx, Ex, Kx) {
            return new fx(xx < Hx ? tx(Ex, xx) : Rx(Ex, hx(xx)), Kx)
          }

          function nx(xx) {
            var Ex, Kx, rx, vx, Bx = xx.length,
              ox = jx(Bx + Bx),
              fx = Hx;
            for (rx = 0; rx < Bx; rx++) {
              Kx = 0 - (vx = xx[rx]) * vx;
              for (var cx = rx; cx < Bx; cx++) Ex = vx * xx[cx] * 2 + ox[rx + cx] + Kx, Kx = Math.floor(Ex / fx), ox[rx + cx] = Ex - Kx * fx;
              ox[rx + Bx] = Kx
            }
            return Zx(ox), ox
          }

          function wx(xx, Ex) {
            var Kx, rx, vx, Bx, ox = xx.length,
              fx = jx(ox),
              cx = Hx;
            for (vx = 0, Kx = ox - 1; Kx >= 0; --Kx) vx = (Bx = vx * cx + xx[Kx]) - (rx = Yx(Bx / Ex)) * Ex, fx[Kx] = 0 | rx;
            return [fx, 0 | vx]
          }

          function Dx(xx, Ex) {
            var Kx, rx = Nx(Ex);
            if (Bx) return [new Tx(xx.value / rx.value), new Tx(xx.value % rx.value)];
            var vx, px = xx.value,
              Sx = rx.value;
            if (0 === Sx) throw new Error("Cannot divide by zero");
            if (xx.isSmall) return rx.isSmall ? [new cx(Yx(px / Sx)), new cx(px % Sx)] : [ox[0], xx];
            if (rx.isSmall) {
              if (1 === Sx) return [xx, ox[0]];
              if (-1 == Sx) return [xx.SP(), ox[0]];
              var dx = Math.abs(Sx);
              if (dx < Hx) {
                vx = Px((Kx = wx(px, dx))[0]);
                var Gx = Kx[1];
                return xx.sign && (Gx = -Gx), "number" === typeof vx ? (xx.sign !== rx.sign && (vx = -vx), [new cx(vx), new cx(Gx)]) : [new fx(vx, xx.sign !== rx.sign), new cx(Gx)]
              }
              Sx = hx(dx)
            }
            var ax = Fx(px, Sx);
            if (-1 === ax) return [ox[0], xx];
            if (0 === ax) return [ox[xx.sign === rx.sign ? 1 : -1], ox[0]];
            Kx = px.length + Sx.length <= 200 ? function(xx, Ex) {
              var Kx, rx, vx, Bx, ox, fx, cx, Tx = xx.length,
                px = Ex.length,
                hx = Hx,
                Zx = jx(Ex.length),
                Yx = Ex[px - 1],
                Sx = Math.ceil(hx / (2 * Yx)),
                dx = tx(xx, Sx),
                Gx = tx(Ex, Sx);
              for (dx.length <= Tx && dx.push(0), Gx.push(0), Yx = Gx[px - 1], rx = Tx - px; rx >= 0; rx--) {
                for (Kx = hx - 1, dx[rx + px] !== Yx && (Kx = Math.floor((dx[rx + px] * hx + dx[rx + px - 1]) / Yx)), vx = 0, Bx = 0, fx = Gx.length, ox = 0; ox < fx; ox++) vx += Kx * Gx[ox], cx = Math.floor(vx / hx), Bx += dx[rx + ox] - (vx - cx * hx), vx = cx, Bx < 0 ? (dx[rx + ox] = Bx + hx, Bx = -1) : (dx[rx + ox] = Bx, Bx = 0);
                for (; 0 !== Bx;) {
                  for (Kx -= 1, vx = 0, ox = 0; ox < fx; ox++)(vx += dx[rx + ox] - hx + Gx[ox]) < 0 ? (dx[rx + ox] = vx + hx, vx = 0) : (dx[rx + ox] = vx, vx = 1);
                  Bx += vx
                }
                Zx[rx] = Kx
              }
              return dx = wx(dx, Sx)[0], [Px(Zx), Px(dx)]
            }(px, Sx) : function(xx, Ex) {
              for (var Kx, rx, vx, Bx, ox, fx = xx.length, cx = Ex.length, Tx = [], px = [], hx = Hx; fx;)
                if (px.unshift(xx[--fx]), Zx(px), Fx(px, Ex) < 0) Tx.push(0);
                else {
                  vx = px[(rx = px.length) - 1] * hx + px[rx - 2], Bx = Ex[cx - 1] * hx + Ex[cx - 2], rx > cx && (vx = (vx + 1) * hx), Kx = Math.ceil(vx / Bx);
                  do {
                    if (Fx(ox = tx(Ex, Kx), px) <= 0) break;
                    Kx--
                  } while (Kx);
                  Tx.push(Kx), px = ux(px, ox)
                } return Tx.reverse(), [Px(Tx), Px(px)]
            }(px, Sx), vx = Kx[0];
            var Rx = xx.sign !== rx.sign,
              Ax = Kx[1],
              bx = xx.sign;
            return "number" === typeof vx ? (Rx && (vx = -vx), vx = new cx(vx)) : vx = new fx(vx, Rx), "number" === typeof Ax ? (bx && (Ax = -Ax), Ax = new cx(Ax)) : Ax = new fx(Ax, bx), [vx, Ax]
          }

          function Fx(xx, Ex) {
            if (xx.length !== Ex.length) return xx.length > Ex.length ? 1 : -1;
            for (var Hx = xx.length - 1; Hx >= 0; Hx--)
              if (xx[Hx] !== Ex[Hx]) return xx[Hx] > Ex[Hx] ? 1 : -1;
            return 0
          }

          function Xx(xx) {
            var Ex = xx.abs();
            return !Ex.isUnit() && (!!(Ex.equals(2) || Ex.equals(3) || Ex.equals(5)) || !(Ex.isEven() || Ex.isDivisibleBy(3) || Ex.isDivisibleBy(5)) && (!!Ex.lesser(49) || void 0))
          }

          function qx(xx, Hx) {
            for (var Kx, rx, vx, Bx = xx.prev(), ox = Bx, fx = 0; ox.isEven();) ox = ox.divide(2), fx++;
            xx: for (rx = 0; rx < Hx.length; rx++)
              if (!xx.lesser(Hx[rx]) && !(vx = Ex(Hx[rx]).modPow(ox, xx)).isUnit() && !vx.equals(Bx)) {
                for (Kx = fx - 1; 0 != Kx; Kx--) {
                  if ((vx = vx.square().mod(xx)).isUnit()) return !1;
                  if (vx.equals(Bx)) continue xx
                }
                return !1
              }
            return !0
          }
          fx.prototype = Object.create(ox.prototype), cx.prototype = Object.create(ox.prototype), Tx.prototype = Object.create(ox.prototype), fx.prototype.add = function(xx) {
            var Ex = Nx(xx);
            if (this.sign !== Ex.sign) return this.subtract(Ex.SP());
            var Hx = this.value,
              Kx = Ex.value;
            return Ex.isSmall ? new fx(Gx(Hx, Math.abs(Kx)), this.sign) : new fx(dx(Hx, Kx), this.sign)
          }, fx.prototype.plus = fx.prototype.add, cx.prototype.add = function(xx) {
            var Ex = Nx(xx),
              Hx = this.value;
            if (Hx < 0 !== Ex.sign) return this.subtract(Ex.SP());
            var Kx = Ex.value;
            if (Ex.isSmall) {
              if (px(Hx + Kx)) return new cx(Hx + Kx);
              Kx = hx(Math.abs(Kx))
            }
            return new fx(Gx(Kx, Math.abs(Hx)), Hx < 0)
          }, cx.prototype.plus = cx.prototype.add, Tx.prototype.add = function(xx) {
            return new Tx(this.value + Nx(xx).value)
          }, Tx.prototype.plus = Tx.prototype.add, fx.prototype.subtract = function(xx) {
            var Ex = Nx(xx);
            if (this.sign !== Ex.sign) return this.add(Ex.SP());
            var Hx = this.value,
              Kx = Ex.value;
            return Ex.isSmall ? ax(Hx, Math.abs(Kx), this.sign) : function(xx, Ex, Hx) {
              var Kx;
              return Fx(xx, Ex) >= 0 ? Kx = ux(xx, Ex) : (Kx = ux(Ex, xx), Hx = !Hx), "number" === typeof(Kx = Px(Kx)) ? (Hx && (Kx = -Kx), new cx(Kx)) : new fx(Kx, Hx)
            }(Hx, Kx, this.sign)
          }, fx.prototype.minus = fx.prototype.subtract, cx.prototype.subtract = function(xx) {
            var Ex = Nx(xx),
              Hx = this.value;
            if (Hx < 0 !== Ex.sign) return this.add(Ex.SP());
            var Kx = Ex.value;
            return Ex.isSmall ? new cx(Hx - Kx) : ax(Kx, Math.abs(Hx), Hx >= 0)
          }, cx.prototype.minus = cx.prototype.subtract, Tx.prototype.subtract = function(xx) {
            return new Tx(this.value - Nx(xx).value)
          }, Tx.prototype.minus = Tx.prototype.subtract, fx.prototype.SP = function() {
            return new fx(this.value, !this.sign)
          }, cx.prototype.SP = function() {
            var xx = this.sign,
              Ex = new cx(-this.value);
            return Ex.sign = !xx, Ex
          }, Tx.prototype.SP = function() {
            return new Tx(-this.value)
          }, fx.prototype.abs = function() {
            return new fx(this.value, !1)
          }, cx.prototype.abs = function() {
            return new cx(Math.abs(this.value))
          }, Tx.prototype.abs = function() {
            return new Tx(this.value >= 0 ? this.value : -this.value)
          }, fx.prototype.multiply = function(xx) {
            var Ex, Kx, rx, vx = Nx(xx),
              Bx = this.value,
              cx = vx.value,
              Tx = this.sign !== vx.sign;
            if (vx.isSmall) {
              if (0 === cx) return ox[0];
              if (1 === cx) return this;
              if (-1 === cx) return this.SP();
              if ((Ex = Math.abs(cx)) < Hx) return new fx(tx(Bx, Ex), Tx);
              cx = hx(Ex)
            }
            return Kx = Bx.length, rx = cx.length, new fx(-.012 * Kx - .012 * rx + 15e-6 * Kx * rx > 0 ? bx(Bx, cx) : Rx(Bx, cx), Tx)
          }, fx.prototype.times = fx.prototype.multiply, cx.prototype._multiplyBySmall = function(xx) {
            return px(xx.value * this.value) ? new cx(xx.value * this.value) : Qx(Math.abs(xx.value), hx(Math.abs(this.value)), this.sign !== xx.sign)
          }, fx.prototype._multiplyBySmall = function(xx) {
            return 0 === xx.value ? ox[0] : 1 === xx.value ? this : -1 === xx.value ? this.SP() : Qx(Math.abs(xx.value), this.value, this.sign !== xx.sign)
          }, cx.prototype.multiply = function(xx) {
            return Nx(xx)._multiplyBySmall(this)
          }, cx.prototype.times = cx.prototype.multiply, Tx.prototype.multiply = function(xx) {
            return new Tx(this.value * Nx(xx).value)
          }, Tx.prototype.times = Tx.prototype.multiply, fx.prototype.square = function() {
            return new fx(nx(this.value), !1)
          }, cx.prototype.square = function() {
            var xx = this.value * this.value;
            return px(xx) ? new cx(xx) : new fx(nx(hx(Math.abs(this.value))), !1)
          }, Tx.prototype.square = function(xx) {
            return new Tx(this.value * this.value)
          }, fx.prototype.divmod = function(xx) {
            var Ex = Dx(this, xx);
            return {
              quotient: Ex[0],
              remainder: Ex[1]
            }
          }, Tx.prototype.divmod = cx.prototype.divmod = fx.prototype.divmod, fx.prototype.divide = function(xx) {
            return Dx(this, xx)[0]
          }, Tx.prototype.over = Tx.prototype.divide = function(xx) {
            return new Tx(this.value / Nx(xx).value)
          }, cx.prototype.over = cx.prototype.divide = fx.prototype.over = fx.prototype.divide, fx.prototype.mod = function(xx) {
            return Dx(this, xx)[1]
          }, Tx.prototype.mod = Tx.prototype.remainder = function(xx) {
            return new Tx(this.value % Nx(xx).value)
          }, cx.prototype.remainder = cx.prototype.mod = fx.prototype.remainder = fx.prototype.mod, fx.prototype.pow = function(xx) {
            var Ex, Hx, Kx, rx = Nx(xx),
              vx = this.value,
              Bx = rx.value;
            if (0 === Bx) return ox[1];
            if (0 === vx) return ox[0];
            if (1 === vx) return ox[1];
            if (-1 === vx) return rx.isEven() ? ox[1] : ox[-1];
            if (rx.sign) return ox[0];
            if (!rx.isSmall) throw new Error("The exponent " + rx.toString() + " is too large.");
            if (this.isSmall && px(Ex = Math.pow(vx, Bx))) return new cx(Yx(Ex));
            for (Hx = this, Kx = ox[1]; !0 & Bx && (Kx = Kx.times(Hx), --Bx), 0 !== Bx;) Bx /= 2, Hx = Hx.square();
            return Kx
          }, cx.prototype.pow = fx.prototype.pow, Tx.prototype.pow = function(xx) {
            var Ex = Nx(xx),
              Hx = this.value,
              Kx = Ex.value,
              rx = BigInt(0),
              vx = BigInt(1),
              Bx = BigInt(2);
            if (Kx === rx) return ox[1];
            if (Hx === rx) return ox[0];
            if (Hx === vx) return ox[1];
            if (Hx === BigInt(-1)) return Ex.isEven() ? ox[1] : ox[-1];
            if (Ex.isNegative()) return new Tx(rx);
            for (var fx = this, cx = ox[1];
              (Kx & vx) === vx && (cx = cx.times(fx), --Kx), Kx !== rx;) Kx /= Bx, fx = fx.square();
            return cx
          }, fx.prototype.modPow = function(xx, Ex) {
            if (xx = Nx(xx), (Ex = Nx(Ex)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Hx = ox[1],
              Kx = this.mod(Ex);
            for (xx.isNegative() && (xx = xx.multiply(ox[-1]), Kx = Kx.modInv(Ex)); xx.isPositive();) {
              if (Kx.isZero()) return ox[0];
              xx.isOdd() && (Hx = Hx.multiply(Kx).mod(Ex)), xx = xx.divide(2), Kx = Kx.square().mod(Ex)
            }
            return Hx
          }, Tx.prototype.modPow = cx.prototype.modPow = fx.prototype.modPow, fx.prototype.compareAbs = function(xx) {
            var Ex = Nx(xx),
              Hx = this.value,
              Kx = Ex.value;
            return Ex.isSmall ? 1 : Fx(Hx, Kx)
          }, cx.prototype.compareAbs = function(xx) {
            var Ex = Nx(xx),
              Hx = Math.abs(this.value),
              Kx = Ex.value;
            return Ex.isSmall ? Hx === (Kx = Math.abs(Kx)) ? 0 : Hx > Kx ? 1 : -1 : -1
          }, Tx.prototype.compareAbs = function(xx) {
            var Ex = this.value,
              Hx = Nx(xx).value;
            return (Ex = Ex >= 0 ? Ex : -Ex) === (Hx = Hx >= 0 ? Hx : -Hx) ? 0 : Ex > Hx ? 1 : -1
          }, fx.prototype.compare = function(xx) {
            if (xx === 1 / 0) return -1;
            if (xx === -1 / 0) return 1;
            var Ex = Nx(xx),
              Hx = this.value,
              Kx = Ex.value;
            return this.sign !== Ex.sign ? Ex.sign ? 1 : -1 : Ex.isSmall ? this.sign ? -1 : 1 : Fx(Hx, Kx) * (this.sign ? -1 : 1)
          }, fx.prototype.compareTo = fx.prototype.compare, cx.prototype.compare = function(xx) {
            if (xx === 1 / 0) return -1;
            if (xx === -1 / 0) return 1;
            var Ex = Nx(xx),
              Hx = this.value,
              Kx = Ex.value;
            return Ex.isSmall ? Hx == Kx ? 0 : Hx > Kx ? 1 : -1 : Hx < 0 !== Ex.sign ? Hx < 0 ? -1 : 1 : Hx < 0 ? 1 : -1
          }, cx.prototype.compareTo = cx.prototype.compare, Tx.prototype.compare = function(xx) {
            if (xx === 1 / 0) return -1;
            if (xx === -1 / 0) return 1;
            var Ex = this.value,
              Hx = Nx(xx).value;
            return Ex === Hx ? 0 : Ex > Hx ? 1 : -1
          }, Tx.prototype.compareTo = Tx.prototype.compare, fx.prototype.equals = function(xx) {
            return 0 === this.compare(xx)
          }, Tx.prototype.eq = Tx.prototype.equals = cx.prototype.eq = cx.prototype.equals = fx.prototype.eq = fx.prototype.equals, fx.prototype.notEquals = function(xx) {
            return 0 !== this.compare(xx)
          }, Tx.prototype.neq = Tx.prototype.notEquals = cx.prototype.neq = cx.prototype.notEquals = fx.prototype.neq = fx.prototype.notEquals, fx.prototype.greater = function(xx) {
            return this.compare(xx) > 0
          }, Tx.prototype.gt = Tx.prototype.greater = cx.prototype.gt = cx.prototype.greater = fx.prototype.gt = fx.prototype.greater, fx.prototype.lesser = function(xx) {
            return this.compare(xx) < 0
          }, Tx.prototype.lt = Tx.prototype.lesser = cx.prototype.lt = cx.prototype.lesser = fx.prototype.lt = fx.prototype.lesser, fx.prototype.greaterOrEquals = function(xx) {
            return this.compare(xx) >= 0
          }, Tx.prototype.geq = Tx.prototype.greaterOrEquals = cx.prototype.geq = cx.prototype.greaterOrEquals = fx.prototype.geq = fx.prototype.greaterOrEquals, fx.prototype.lesserOrEquals = function(xx) {
            return this.compare(xx) <= 0
          }, Tx.prototype.leq = Tx.prototype.lesserOrEquals = cx.prototype.leq = cx.prototype.lesserOrEquals = fx.prototype.leq = fx.prototype.lesserOrEquals, fx.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, cx.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Tx.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, fx.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, cx.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Tx.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, fx.prototype.isPositive = function() {
            return !this.sign
          }, cx.prototype.isPositive = function() {
            return this.value > 0
          }, Tx.prototype.isPositive = cx.prototype.isPositive, fx.prototype.isNegative = function() {
            return this.sign
          }, cx.prototype.isNegative = function() {
            return this.value < 0
          }, Tx.prototype.isNegative = cx.prototype.isNegative, fx.prototype.isUnit = function() {
            return !1
          }, cx.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Tx.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, fx.prototype.isZero = function() {
            return !1
          }, cx.prototype.isZero = function() {
            return 0 === this.value
          }, Tx.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, fx.prototype.isDivisibleBy = function(xx) {
            var Ex = Nx(xx);
            return !Ex.isZero() && (!!Ex.isUnit() || (0 === Ex.compareAbs(2) ? this.isEven() : this.mod(Ex).isZero()))
          }, Tx.prototype.isDivisibleBy = cx.prototype.isDivisibleBy = fx.prototype.isDivisibleBy, fx.prototype.isPrime = function(Hx) {
            var Kx = Xx(this);
            if (Kx !== xx) return Kx;
            var rx = this.abs(),
              vx = rx.bitLength();
            if (vx <= 64) return qx(rx, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Bx = Math.log(2) * vx.toJSNumber(), ox = Math.ceil(!0 === Hx ? 2 * Math.pow(Bx, 2) : Bx), fx = [], cx = 0; cx < ox; cx++) fx.push(Ex(cx + 2));
            return qx(rx, fx)
          }, Tx.prototype.isPrime = cx.prototype.isPrime = fx.prototype.isPrime, fx.prototype.isProbablePrime = function(Hx, Kx) {
            var rx = Xx(this);
            if (rx !== xx) return rx;
            for (var vx = this.abs(), Bx = Hx === xx ? 5 : Hx, ox = [], fx = 0; fx < Bx; fx++) ox.push(Ex.randBetween(2, vx.minus(2), Kx));
            return qx(vx, ox)
          }, Tx.prototype.isProbablePrime = cx.prototype.isProbablePrime = fx.prototype.isProbablePrime, fx.prototype.modInv = function(xx) {
            for (var Hx, Kx, rx, vx = Ex.zero, Bx = Ex.one, ox = Nx(xx), fx = this.abs(); !fx.isZero();) Hx = ox.divide(fx), Kx = vx, rx = ox, vx = Bx, ox = fx, Bx = Kx.subtract(Hx.multiply(Bx)), fx = rx.subtract(Hx.multiply(fx));
            if (!ox.isUnit()) throw new Error(this.toString() + " and " + xx.toString() + " are not co-prime");
            return -1 === vx.compare(0) && (vx = vx.add(xx)), this.isNegative() ? vx.SP() : vx
          }, Tx.prototype.modInv = cx.prototype.modInv = fx.prototype.modInv, fx.prototype.next = function() {
            var xx = this.value;
            return this.sign ? ax(xx, 1, this.sign) : new fx(Gx(xx, 1), this.sign)
          }, cx.prototype.next = function() {
            var xx = this.value;
            return xx + 1 < Kx ? new cx(xx + 1) : new fx(rx, !1)
          }, Tx.prototype.next = function() {
            return new Tx(this.value + BigInt(1))
          }, fx.prototype.prev = function() {
            var xx = this.value;
            return this.sign ? new fx(Gx(xx, 1), !0) : ax(xx, 1, this.sign)
          }, cx.prototype.prev = function() {
            var xx = this.value;
            return xx - 1 > -Kx ? new cx(xx - 1) : new fx(rx, !0)
          }, Tx.prototype.prev = function() {
            return new Tx(this.value - BigInt(1))
          };
          for (var gx = [1]; 2 * gx[gx.length - 1] <= Hx;) gx.push(2 * gx[gx.length - 1]);
          var Vx = gx.length,
            Ix = gx[Vx - 1];

          function lx(xx) {
            return Math.abs(xx) <= Hx
          }

          function yx(xx, Hx, Kx) {
            Hx = Nx(Hx);
            for (var rx = xx.isNegative(), vx = Hx.isNegative(), Bx = rx ? xx.not() : xx, ox = vx ? Hx.not() : Hx, fx = 0, cx = 0, Tx = null, px = null, hx = []; !Bx.isZero() || !ox.isZero();) fx = (Tx = Dx(Bx, Ix))[1].toJSNumber(), rx && (fx = Ix - 1 - fx), cx = (px = Dx(ox, Ix))[1].toJSNumber(), vx && (cx = Ix - 1 - cx), Bx = Tx[0], ox = px[0], hx.push(Kx(fx, cx));
            for (var Px = 0 !== Kx(rx ? 1 : 0, vx ? 1 : 0) ? Ex(-1) : Ex(0), Zx = hx.length - 1; Zx >= 0; Zx -= 1) Px = Px.multiply(Ix).add(Ex(hx[Zx]));
            return Px
          }
          fx.prototype.shiftLeft = function(xx) {
            var Ex = Nx(xx).toJSNumber();
            if (!lx(Ex)) throw new Error(String(Ex) + " is too large for shifting.");
            if (Ex < 0) return this.shiftRight(-Ex);
            var Hx = this;
            if (Hx.isZero()) return Hx;
            for (; Ex >= Vx;) Hx = Hx.multiply(Ix), Ex -= Vx - 1;
            return Hx.multiply(gx[Ex])
          }, Tx.prototype.shiftLeft = cx.prototype.shiftLeft = fx.prototype.shiftLeft, fx.prototype.shiftRight = function(xx) {
            var Ex, Hx = Nx(xx).toJSNumber();
            if (!lx(Hx)) throw new Error(String(Hx) + " is too large for shifting.");
            if (Hx < 0) return this.shiftLeft(-Hx);
            for (var Kx = this; Hx >= Vx;) {
              if (Kx.isZero() || Kx.isNegative() && Kx.isUnit()) return Kx;
              Kx = (Ex = Dx(Kx, Ix))[1].isNegative() ? Ex[0].prev() : Ex[0], Hx -= Vx - 1
            }
            return (Ex = Dx(Kx, gx[Hx]))[1].isNegative() ? Ex[0].prev() : Ex[0]
          }, Tx.prototype.shiftRight = cx.prototype.shiftRight = fx.prototype.shiftRight, fx.prototype.not = function() {
            return this.SP().prev()
          }, Tx.prototype.not = cx.prototype.not = fx.prototype.not, fx.prototype.and = function(xx) {
            return yx(this, xx, (function(xx, Ex) {
              return xx & Ex
            }))
          }, Tx.prototype.and = cx.prototype.and = fx.prototype.and, fx.prototype.or = function(xx) {
            return yx(this, xx, (function(xx, Ex) {
              return xx | Ex
            }))
          }, Tx.prototype.or = cx.prototype.or = fx.prototype.or, fx.prototype.xor = function(xx) {
            return yx(this, xx, (function(xx, Ex) {
              return xx ^ Ex
            }))
          }, Tx.prototype.xor = cx.prototype.xor = fx.prototype.xor;
          var Ux = 1 << 30;

          function kx(xx) {
            var Ex = xx.value,
              Kx = "number" === typeof Ex ? Ex | Ux : "bigint" === typeof Ex ? Ex | BigInt(Ux) : Ex[0] + Ex[1] * Hx | 1073758208;
            return Kx & -Kx
          }

          function Mx(xx, Hx) {
            if (Hx.compareTo(xx) <= 0) {
              var Kx = Mx(xx, Hx.square(Hx)),
                rx = Kx.p,
                vx = Kx.e,
                Bx = rx.multiply(Hx);
              return Bx.compareTo(xx) <= 0 ? {
                p: Bx,
                e: 2 * vx + 1
              } : {
                p: rx,
                e: 2 * vx
              }
            }
            return {
              p: Ex(1),
              e: 0
            }
          }

          function Jx(xx, Ex) {
            return xx = Nx(xx), Ex = Nx(Ex), xx.greater(Ex) ? xx : Ex
          }

          function ex(xx, Ex) {
            return xx = Nx(xx), Ex = Nx(Ex), xx.lesser(Ex) ? xx : Ex
          }

          function mx(xx, Ex) {
            if (xx = Nx(xx).abs(), Ex = Nx(Ex).abs(), xx.equals(Ex)) return xx;
            if (xx.isZero()) return Ex;
            if (Ex.isZero()) return xx;
            for (var Hx, Kx, rx = ox[1]; xx.isEven() && Ex.isEven();) Hx = ex(kx(xx), kx(Ex)), xx = xx.divide(Hx), Ex = Ex.divide(Hx), rx = rx.multiply(Hx);
            for (; xx.isEven();) xx = xx.divide(kx(xx));
            do {
              for (; Ex.isEven();) Ex = Ex.divide(kx(Ex));
              xx.greater(Ex) && (Kx = Ex, Ex = xx, xx = Kx), Ex = Ex.subtract(xx)
            } while (!Ex.isZero());
            return rx.isUnit() ? xx : xx.multiply(rx)
          }
          fx.prototype.bitLength = function() {
            var xx = this;
            return xx.compareTo(Ex(0)) < 0 && (xx = xx.SP().subtract(Ex(1))), 0 === xx.compareTo(Ex(0)) ? Ex(0) : Ex(Mx(xx, Ex(2)).e).add(Ex(1))
          }, Tx.prototype.bitLength = cx.prototype.bitLength = fx.prototype.bitLength;
          var Lx = function(xx, Ex, Hx, Kx) {
            Hx = Hx || vx, xx = String(xx), Kx || (xx = xx.toLowerCase(), Hx = Hx.toLowerCase());
            var rx, Bx = xx.length,
              ox = Math.abs(Ex),
              fx = {};
            for (rx = 0; rx < Hx.length; rx++) fx[Hx[rx]] = rx;
            for (rx = 0; rx < Bx; rx++)
              if ("-" !== (px = xx[rx]) && px in fx && fx[px] >= ox) {
                if ("1" === px && 1 === ox) continue;
                throw new Error(px + " is not a valid digit in base " + Ex + ".")
              } Ex = Nx(Ex);
            var cx = [],
              Tx = "-" === xx[0];
            for (rx = Tx ? 1 : 0; rx < xx.length; rx++) {
              var px;
              if ((px = xx[rx]) in fx) cx.push(Nx(fx[px]));
              else {
                if ("<" !== px) throw new Error(px + " is not a valid character");
                var hx = rx;
                do {
                  rx++
                } while (">" !== xx[rx] && rx < xx.length);
                cx.push(Nx(xx.slice(hx + 1, rx)))
              }
            }
            return Ox(cx, Ex, Tx)
          };

          function Ox(xx, Ex, Hx) {
            var Kx, rx = ox[0],
              vx = ox[1];
            for (Kx = xx.length - 1; Kx >= 0; Kx--) rx = rx.add(xx[Kx].times(vx)), vx = vx.times(Ex);
            return Hx ? rx.SP() : rx
          }

          function Wx(xx, Hx) {
            if ((Hx = Ex(Hx)).isZero()) {
              if (xx.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Hx.equals(-1)) {
              if (xx.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (xx.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-xx.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Kx = Array.apply(null, Array(xx.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Kx.unshift([1]), {
                value: [].concat.apply([], Kx),
                isNegative: !1
              }
            }
            var rx = !1;
            if (xx.isNegative() && Hx.isPositive() && (rx = !0, xx = xx.abs()), Hx.isUnit()) return xx.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(xx.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: rx
            };
            for (var vx, Bx = [], ox = xx; ox.isNegative() || ox.compareAbs(Hx) >= 0;) {
              vx = ox.divmod(Hx), ox = vx.quotient;
              var fx = vx.remainder;
              fx.isNegative() && (fx = Hx.minus(fx).abs(), ox = ox.next()), Bx.push(fx.toJSNumber())
            }
            return Bx.push(ox.toJSNumber()), {
              value: Bx.reverse(),
              isNegative: rx
            }
          }

          function ix(xx, Ex, Hx) {
            var Kx = Wx(xx, Ex);
            return (Kx.isNegative ? "-" : "") + Kx.value.map((function(xx) {
              return function(xx, Ex) {
                return xx < (Ex = Ex || vx).length ? Ex[xx] : "<" + xx + ">"
              }(xx, Hx)
            })).join("")
          }

          function zx(xx) {
            if (px(+xx)) {
              var Ex = +xx;
              if (Ex === Yx(Ex)) return Bx ? new Tx(BigInt(Ex)) : new cx(Ex);
              throw new Error("Invalid integer: " + xx)
            }
            var Hx = "-" === xx[0];
            Hx && (xx = xx.slice(1));
            var Kx = xx.split(/e/i);
            if (Kx.length > 2) throw new Error("Invalid integer: " + Kx.join("e"));
            if (2 === Kx.length) {
              var rx = Kx[1];
              if ("+" === rx[0] && (rx = rx.slice(1)), (rx = +rx) !== Yx(rx) || !px(rx)) throw new Error("Invalid integer: " + rx + " is not a valid exponent.");
              var vx = Kx[0],
                ox = vx.indexOf(".");
              if (ox >= 0 && (rx -= vx.length - ox - 1, vx = vx.slice(0, ox) + vx.slice(ox + 1)), rx < 0) throw new Error("Cannot include negative exponent part for integers");
              xx = vx += new Array(rx + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(xx)) throw new Error("Invalid integer: " + xx);
            if (Bx) return new Tx(BigInt(Hx ? "-" + xx : xx));
            for (var hx = [], Px = xx.length, jx = Px - 7; Px > 0;) hx.push(+xx.slice(jx, Px)), (jx -= 7) < 0 && (jx = 0), Px -= 7;
            return Zx(hx), new fx(hx, Hx)
          }

          function Nx(xx) {
            return "number" === typeof xx ? function(xx) {
              if (Bx) return new Tx(BigInt(xx));
              if (px(xx)) {
                if (xx !== Yx(xx)) throw new Error(xx + " is not an integer.");
                return new cx(xx)
              }
              return zx(xx.toString())
            }(xx) : "string" === typeof xx ? zx(xx) : "bigint" === typeof xx ? new Tx(xx) : xx
          }
          fx.prototype.toArray = function(xx) {
            return Wx(this, xx)
          }, cx.prototype.toArray = function(xx) {
            return Wx(this, xx)
          }, Tx.prototype.toArray = function(xx) {
            return Wx(this, xx)
          }, fx.prototype.toString = function(Ex, Hx) {
            if (Ex === xx && (Ex = 10), 10 !== Ex || Hx) return ix(this, Ex, Hx);
            for (var Kx, rx = this.value, vx = rx.length, Bx = String(rx[--vx]); --vx >= 0;) Kx = String(rx[vx]), Bx += "0000000".slice(Kx.length) + Kx;
            return (this.sign ? "-" : "") + Bx
          }, cx.prototype.toString = function(Ex, Hx) {
            return Ex === xx && (Ex = 10), 10 != Ex || Hx ? ix(this, Ex, Hx) : String(this.value)
          }, Tx.prototype.toString = cx.prototype.toString, Tx.prototype.toJSON = fx.prototype.toJSON = cx.prototype.toJSON = function() {
            return this.toString()
          }, fx.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, fx.prototype.toJSNumber = fx.prototype.valueOf, cx.prototype.valueOf = function() {
            return this.value
          }, cx.prototype.toJSNumber = cx.prototype.valueOf, Tx.prototype.valueOf = Tx.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Cx = 0; Cx < 1e3; Cx++) ox[Cx] = Nx(Cx), Cx > 0 && (ox[-Cx] = Nx(-Cx));
          return ox.one = ox[1], ox.zero = ox[0], ox.minusOne = ox[-1], ox.max = Jx, ox.min = ex, ox.gcd = mx, ox.lcm = function(xx, Ex) {
            return xx = Nx(xx).abs(), Ex = Nx(Ex).abs(), xx.divide(mx(xx, Ex)).multiply(Ex)
          }, ox.isInstance = function(xx) {
            return xx instanceof fx || xx instanceof cx || xx instanceof Tx
          }, ox.randBetween = function(xx, Ex, Kx) {
            xx = Nx(xx), Ex = Nx(Ex);
            var rx = Kx || Math.random,
              vx = ex(xx, Ex),
              Bx = Jx(xx, Ex).subtract(vx).add(1);
            if (Bx.isSmall) return vx.add(Math.floor(rx() * Bx));
            for (var fx = Wx(Bx, Hx).value, cx = [], Tx = !0, px = 0; px < fx.length; px++) {
              var hx = Tx ? fx[px] + (px + 1 < fx.length ? fx[px + 1] / Hx : 0) : Hx,
                Px = Yx(rx() * hx);
              cx.push(Px), Px < fx[px] && (Tx = !1)
            }
            return vx.add(ox.tp(cx, Hx, !1))
          }, ox.tp = function(xx, Ex, Hx) {
            return Ox(xx.map(Nx), Nx(Ex || 10), Hx)
          }, ox
        }();
        xx.hasOwnProperty("exports") && (xx.exports = Ex)
      }(gH)), gH.exports),
      IH = vx(VH);

    function lH(xx, Ex, Hx) {
      let Kx = 0;
      for (let rx = 0; rx < Hx; rx++) {
        const Hx = xx[Ex + rx];
        if (void 0 === Hx) break;
        Kx += Hx * 16 ** rx
      }
      return Kx
    }

    function yH(xx) {
      const Ex = [];
      for (let Hx = 0; Hx < xx.length; Hx++) {
        let Kx = Number(xx[Hx]);
        for (let xx = 0; Kx || xx < Ex.length; xx++) Kx += 10 * (Ex[xx] || 0), Ex[xx] = Kx % 16, Kx = (Kx - Ex[xx]) / 16
      }
      return Ex
    }
    class UH {
      static fromString(xx) {
        return new UH(function(xx) {
          const Ex = yH(xx),
            Hx = Array(4);
          for (let Kx = 0; Kx < 4; Kx++) Hx[3 - Kx] = lH(Ex, 4 * Kx, 4);
          return Hx
        }(xx), xx)
      }
      static fromBit(xx) {
        const Ex = Array(4),
          Hx = Math.floor(xx / 16);
        for (let Kx = 0; Kx < 4; Kx++) Ex[3 - Kx] = Kx === Hx ? 1 << xx - 16 * Hx : 0;
        return new UH(Ex)
      }
      constructor(xx, Ex) {
        this.parts = xx, this.str = Ex
      }
      and(xx) {
        let {
          parts: Ex
        } = xx;
        return new UH(this.parts.map(((xx, Hx) => xx & Ex[Hx])))
      }
      or(xx) {
        let {
          parts: Ex
        } = xx;
        return new UH(this.parts.map(((xx, Hx) => xx | Ex[Hx])))
      }
      xor(xx) {
        let {
          parts: Ex
        } = xx;
        return new UH(this.parts.map(((xx, Hx) => xx ^ Ex[Hx])))
      }
      not() {
        return new UH(this.parts.map((xx => ~xx)))
      }
      equals(xx) {
        let {
          parts: Ex
        } = xx;
        return this.parts.every(((xx, Hx) => xx === Ex[Hx]))
      }
      toString() {
        if (null != this.str) return this.str;
        const xx = new Array(16);
        return this.parts.forEach(((Ex, Hx) => {
          const Kx = yH(Ex.toString());
          for (let rx = 0; rx < 4; rx++) xx[rx + 4 * Hx] = Kx[3 - rx] || 0
        })), this.str = IH.tp(xx, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const kH = function() {
      try {
        return BigInt, !0
      } catch (xx) {
        return !1
      }
    }();
    kH && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const MH = {},
      JH = kH ? function(xx) {
        return BigInt(xx)
      } : function(xx) {
        return xx instanceof UH ? xx : ("number" === typeof xx && (xx = xx.toString()), null != MH[xx] || (MH[xx] = UH.fromString(xx)), MH[xx])
      },
      eH = JH(0),
      mH = kH ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eH)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eH;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH).and(xx)
      },
      LH = kH ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eH)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eH;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH).or(xx)
      },
      OH = kH ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eH)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eH;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH).xor(xx)
      },
      WH = kH ? function(xx, Ex) {
        return xx === Ex
      } : function(xx, Ex) {
        return null == xx || null == Ex ? xx == Ex : xx.equals(Ex)
      };
    var iH, zH, NH, CH, sH = {
      combine: function() {
        let xx = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Ex = 1; Ex < arguments.length; Ex++) xx = LH(xx, Ex < 0 || arguments.length <= Ex ? void 0 : arguments[Ex]);
        return xx
      },
      add: function(xx, Ex) {
        return Ex === eH ? xx : LH(xx, Ex)
      },
      remove: function(xx, Ex) {
        return Ex === eH ? xx : OH(xx, mH(xx, Ex))
      },
      filter: mH,
      invert: kH ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eH).not()
      },
      has: function(xx, Ex) {
        return WH(mH(xx, Ex), Ex)
      },
      hasAny: function(xx, Ex) {
        return !WH(mH(xx, Ex), eH)
      },
      equals: WH,
      deserialize: JH,
      getFlag: kH ? function(xx) {
        return BigInt(1) << BigInt(xx)
      } : function(xx) {
        return UH.fromBit(xx)
      }
    };
    ! function(xx) {
      xx[xx.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", xx[xx.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", xx[xx.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", xx[xx.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", xx[xx.RATELIMITED = 4002] = "RATELIMITED", xx[xx.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", xx[xx.INVALID_VERSION = 4004] = "INVALID_VERSION", xx[xx.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(iH || (iH = {})),
    function(xx) {
      xx[xx.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", xx[xx.INVALID_COMMAND = 4002] = "INVALID_COMMAND", xx[xx.INVALID_GUILD = 4003] = "INVALID_GUILD", xx[xx.INVALID_EVENT = 4004] = "INVALID_EVENT", xx[xx.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", xx[xx.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", xx[xx.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", xx[xx.INVALID_TOKEN = 4009] = "INVALID_TOKEN", xx[xx.INVALID_USER = 4010] = "INVALID_USER"
    }(zH || (zH = {})),
    function(xx) {
      xx.LANDSCAPE = "landscape", xx.PORTRAIT = "portrait"
    }(NH || (NH = {})),
    function(xx) {
      xx.MOBILE = "mobile", xx.DESKTOP = "desktop"
    }(CH || (CH = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: sH.getFlag(0),
      KICK_MEMBERS: sH.getFlag(1),
      BAN_MEMBERS: sH.getFlag(2),
      ADMINISTRATOR: sH.getFlag(3),
      MANAGE_CHANNELS: sH.getFlag(4),
      MANAGE_GUILD: sH.getFlag(5),
      ADD_REACTIONS: sH.getFlag(6),
      VIEW_AUDIT_LOG: sH.getFlag(7),
      PRIORITY_SPEAKER: sH.getFlag(8),
      STREAM: sH.getFlag(9),
      VIEW_CHANNEL: sH.getFlag(10),
      SEND_MESSAGES: sH.getFlag(11),
      SEND_TTS_MESSAGES: sH.getFlag(12),
      MANAGE_MESSAGES: sH.getFlag(13),
      EMBED_LINKS: sH.getFlag(14),
      ATTACH_FILES: sH.getFlag(15),
      READ_MESSAGE_HISTORY: sH.getFlag(16),
      MENTION_EVERYONE: sH.getFlag(17),
      USE_EXTERNAL_EMOJIS: sH.getFlag(18),
      VIEW_GUILD_INSIGHTS: sH.getFlag(19),
      CONNECT: sH.getFlag(20),
      SPEAK: sH.getFlag(21),
      MUTE_MEMBERS: sH.getFlag(22),
      DEAFEN_MEMBERS: sH.getFlag(23),
      MOVE_MEMBERS: sH.getFlag(24),
      USE_VAD: sH.getFlag(25),
      CHANGE_NICKNAME: sH.getFlag(26),
      MANAGE_NICKNAMES: sH.getFlag(27),
      MANAGE_ROLES: sH.getFlag(28),
      MANAGE_WEBHOOKS: sH.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: sH.getFlag(30),
      USE_APPLICATION_COMMANDS: sH.getFlag(31),
      REQUEST_TO_SPEAK: sH.getFlag(32),
      MANAGE_EVENTS: sH.getFlag(33),
      MANAGE_THREADS: sH.getFlag(34),
      CREATE_PUBLIC_THREADS: sH.getFlag(35),
      CREATE_PRIVATE_THREADS: sH.getFlag(36),
      USE_EXTERNAL_STICKERS: sH.getFlag(37),
      SEND_MESSAGES_IN_THREADS: sH.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: sH.getFlag(39),
      MODERATE_MEMBERS: sH.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: sH.getFlag(41),
      USE_SOUNDBOARD: sH.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: sH.getFlag(43),
      CREATE_EVENTS: sH.getFlag(44),
      USE_EXTERNAL_SOUNDS: sH.getFlag(45),
      SEND_VOICE_MESSAGES: sH.getFlag(46),
      SEND_POLLS: sH.getFlag(49),
      USE_EXTERNAL_APPS: sH.getFlag(50)
    });

    function xK(xx) {
      return nH((Ex => {
        var Hx;
        const [Kx] = null !== (Hx = Object.entries(xx).find((xx => {
          let [, Hx] = xx;
          return Hx === Ex
        }))) && void 0 !== Hx ? Hx : [];
        return null != Ex && void 0 === Kx ? xx.UNHANDLED : Ex
      }), iE().or(zE()))
    }

    function EK(xx) {
      const Ex = LE().transform((Ex => {
        const Hx = xx.safeParse(Ex);
        return Hx.success ? Hx.data : xx._def.defaultValue()
      }));
      return Ex.overlayType = xx, Ex
    }
    const HK = qH.object({
        image_url: qH.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      KK = qH.object({
        mediaUrl: qH.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      rK = qH.object({
        access_token: qH.union([qH.string(), qH.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      vK = qH.object({
        access_token: qH.string(),
        user: qH.object({
          username: qH.string(),
          discriminator: qH.string(),
          id: qH.string(),
          avatar: qH.union([qH.string(), qH.null()]).optional(),
          public_flags: qH.number(),
          global_name: qH.union([qH.string(), qH.null()]).optional()
        }),
        scopes: qH.array(EK(qH.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(qH.literal(-1)).default(-1))),
        expires: qH.string(),
        application: qH.object({
          description: qH.string(),
          icon: qH.union([qH.string(), qH.null()]).optional(),
          id: qH.string(),
          rpc_origins: qH.array(qH.string()).optional(),
          name: qH.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      BK = qH.object({
        participants: qH.array(qH.object({
          id: qH.string(),
          username: qH.string(),
          global_name: qH.union([qH.string(), qH.null()]).optional(),
          discriminator: qH.string(),
          avatar: qH.union([qH.string(), qH.null()]).optional(),
          flags: qH.number(),
          bot: qH.boolean(),
          avatar_decoration_data: qH.union([qH.object({
            asset: qH.union([qH.string(), qH.null()]).optional(),
            skuId: qH.string().optional(),
            expiresAt: qH.number().optional()
          }), qH.null()]).optional(),
          premium_type: qH.union([qH.number(), qH.null()]).optional(),
          nickname: qH.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      oK = qH.object({
        command: qH.string(),
        options: qH.array(qH.object({
          name: qH.string(),
          value: qH.string()
        })).optional(),
        content: qH.string().max(2e3).optional(),
        require_launch_channel: qH.boolean().optional(),
        preview_image: qH.object({
          height: qH.number(),
          url: qH.string(),
          width: qH.number()
        }).optional(),
        components: qH.array(qH.object({
          type: qH.literal(1),
          components: qH.array(qH.object({
            type: qH.literal(2),
            style: qH.number().gte(1).lte(5),
            label: qH.string().max(80).optional(),
            custom_id: qH.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: qH.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      fK = qH.object({
        success: qH.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      cK = qH.object({
        custom_id: qH.string().max(64).optional(),
        message: qH.string().max(1e3),
        link_id: qH.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      TK = qH.object({
        success: qH.boolean(),
        didCopyLink: qH.boolean(),
        didSendMessage: qH.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      pK = qH.object({
        relationships: qH.array(qH.object({
          type: qH.number(),
          user: qH.object({
            id: qH.string(),
            username: qH.string(),
            global_name: qH.union([qH.string(), qH.null()]).optional(),
            discriminator: qH.string(),
            avatar: qH.union([qH.string(), qH.null()]).optional(),
            flags: qH.number(),
            bot: qH.boolean(),
            avatar_decoration_data: qH.union([qH.object({
              asset: qH.union([qH.string(), qH.null()]).optional(),
              skuId: qH.string().optional(),
              expiresAt: qH.number().optional()
            }), qH.null()]).optional(),
            premium_type: qH.union([qH.number(), qH.null()]).optional()
          }),
          presence: qH.object({
            status: qH.string(),
            activity: qH.union([qH.object({
              session_id: qH.string().optional(),
              type: qH.number().optional(),
              name: qH.string(),
              url: qH.union([qH.string(), qH.null()]).optional(),
              application_id: qH.string().optional(),
              status_display_type: qH.number().optional(),
              state: qH.string().optional(),
              state_url: qH.string().optional(),
              details: qH.string().optional(),
              details_url: qH.string().optional(),
              emoji: qH.union([qH.object({
                name: qH.string(),
                id: qH.union([qH.string(), qH.null()]).optional(),
                animated: qH.union([qH.boolean(), qH.null()]).optional()
              }), qH.null()]).optional(),
              assets: qH.object({
                large_image: qH.string().optional(),
                large_text: qH.string().optional(),
                large_url: qH.string().optional(),
                small_image: qH.string().optional(),
                small_text: qH.string().optional(),
                small_url: qH.string().optional()
              }).optional(),
              timestamps: qH.object({
                start: qH.number().optional(),
                end: qH.number().optional()
              }).optional(),
              party: qH.object({
                id: qH.string().optional(),
                size: qH.array(qH.number()).min(2).max(2).optional(),
                privacy: qH.number().optional()
              }).optional(),
              secrets: qH.object({
                match: qH.string().optional(),
                join: qH.string().optional()
              }).optional(),
              sync_id: qH.string().optional(),
              created_at: qH.number().optional(),
              instance: qH.boolean().optional(),
              flags: qH.number().optional(),
              metadata: qH.object({}).optional(),
              platform: qH.string().optional(),
              supported_platforms: qH.array(qH.string()).optional(),
              buttons: qH.array(qH.string()).optional(),
              hangStatus: qH.string().optional()
            }), qH.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      hK = qH.object({
        user_id: qH.string(),
        content: qH.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      PK = qH.object({
        id: qH.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ZK = qH.union([qH.object({
        id: qH.string(),
        username: qH.string(),
        global_name: qH.union([qH.string(), qH.null()]).optional(),
        discriminator: qH.string(),
        avatar: qH.union([qH.string(), qH.null()]).optional(),
        flags: qH.number(),
        bot: qH.boolean(),
        avatar_decoration_data: qH.union([qH.object({
          asset: qH.union([qH.string(), qH.null()]).optional(),
          skuId: qH.string().optional(),
          expiresAt: qH.number().optional()
        }), qH.null()]).optional(),
        premium_type: qH.union([qH.number(), qH.null()]).optional()
      }), qH.null()]),
      jK = qH.object({
        quest_id: qH.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      YK = qH.object({
        quest_id: qH.string(),
        is_enrolled: qH.boolean(),
        enrolled_at: qH.union([qH.string(), qH.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      SK = qH.object({
        quest_id: qH.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      dK = qH.object({
        success: qH.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      GK = qH.object({
        quest_id: qH.string(),
        enrolled_at: qH.union([qH.string(), qH.null()]).optional(),
        completed_at: qH.union([qH.string(), qH.null()]).optional(),
        external_cta_url: qH.string()
      }).describe('Response for "GET_QUEST" Command'),
      uK = qH.object({
        ticket: qH.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var aK;
    ! function(xx) {
      xx.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", xx.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", xx.AUTHENTICATE = "AUTHENTICATE", xx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", xx.SHARE_INTERACTION = "SHARE_INTERACTION", xx.SHARE_LINK = "SHARE_LINK", xx.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", xx.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", xx.GET_USER = "GET_USER", xx.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", xx.QUEST_START_TIMER = "QUEST_START_TIMER", xx.GET_QUEST = "GET_QUEST", xx.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(aK || (aK = {}));
    const RK = qH.object({}).optional().nullable(),
      tK = qH.void(),
      AK = {
        [aK.INITIATE_IMAGE_UPLOAD]: {
          request: tK,
          response: HK
        },
        [aK.OPEN_SHARE_MOMENT_DIALOG]: {
          request: KK,
          response: RK
        },
        [aK.AUTHENTICATE]: {
          request: rK,
          response: vK
        },
        [aK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: tK,
          response: BK
        },
        [aK.SHARE_INTERACTION]: {
          request: oK,
          response: fK
        },
        [aK.SHARE_LINK]: {
          request: cK,
          response: TK
        },
        [aK.GET_RELATIONSHIPS]: {
          request: tK,
          response: pK
        },
        [aK.INVITE_USER_EMBEDDED]: {
          request: hK,
          response: RK
        },
        [aK.GET_USER]: {
          request: PK,
          response: ZK
        },
        [aK.GET_QUEST_ENROLLMENT_STATUS]: {
          request: jK,
          response: YK
        },
        [aK.QUEST_START_TIMER]: {
          request: SK,
          response: dK
        },
        [aK.GET_QUEST]: {
          request: tK,
          response: GK
        },
        [aK.REQUEST_PROXY_TICKET_REFRESH]: {
          request: tK,
          response: uK
        }
      },
      bK = "DISPATCH";
    var QK;
    ! function(xx) {
      xx.AUTHORIZE = "AUTHORIZE", xx.GET_GUILDS = "GET_GUILDS", xx.GET_GUILD = "GET_GUILD", xx.GET_CHANNEL = "GET_CHANNEL", xx.GET_CHANNELS = "GET_CHANNELS", xx.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", xx.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", xx.SUBSCRIBE = "SUBSCRIBE", xx.UNSUBSCRIBE = "UNSUBSCRIBE", xx.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", xx.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", xx.SET_ACTIVITY = "SET_ACTIVITY", xx.GET_SKUS = "GET_SKUS", xx.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", xx.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", xx.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", xx.START_PURCHASE = "START_PURCHASE", xx.SET_CONFIG = "SET_CONFIG", xx.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", xx.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", xx.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", xx.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", xx.CAPTURE_LOG = "CAPTURE_LOG", xx.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", xx.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", xx.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", xx.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", xx.AUTHENTICATE = "AUTHENTICATE", xx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", xx.GET_QUEST = "GET_QUEST", xx.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", xx.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", xx.GET_USER = "GET_USER", xx.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", xx.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", xx.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", xx.QUEST_START_TIMER = "QUEST_START_TIMER", xx.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", xx.SHARE_INTERACTION = "SHARE_INTERACTION", xx.SHARE_LINK = "SHARE_LINK"
    }(QK || (QK = {}));
    const nK = cH({
        cmd: iE(),
        data: vH(),
        evt: KH(),
        nonce: iE()
      }).passthrough(),
      wK = (xK(Object.assign(Object.assign({}, vK.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), pK.shape.relationships.element),
      DK = cH({
        id: iE(),
        username: iE(),
        discriminator: iE(),
        global_name: iE().optional().nullable(),
        avatar: iE().optional().nullable(),
        avatar_decoration_data: cH({
          asset: iE(),
          sku_id: iE().optional()
        }).nullable(),
        bot: sE(),
        flags: zE().optional().nullable(),
        premium_type: zE().optional().nullable()
      }),
      FK = cH({
        user: DK,
        nick: iE().optional().nullable(),
        roles: fH(iE()),
        joined_at: iE(),
        deaf: sE(),
        mute: sE()
      }),
      XK = cH({
        user_id: iE(),
        nick: iE().optional().nullable(),
        guild_id: iE(),
        avatar: iE().optional().nullable(),
        avatar_decoration_data: cH({
          asset: iE(),
          sku_id: iE().optional().nullable()
        }).optional().nullable(),
        color_string: iE().optional().nullable()
      }),
      qK = cH({
        id: iE(),
        name: iE().optional().nullable(),
        roles: fH(iE()).optional().nullable(),
        user: DK.optional().nullable(),
        require_colons: sE().optional().nullable(),
        managed: sE().optional().nullable(),
        animated: sE().optional().nullable(),
        available: sE().optional().nullable()
      }),
      gK = cH({
        mute: sE(),
        deaf: sE(),
        self_mute: sE(),
        self_deaf: sE(),
        suppress: sE()
      }),
      VK = cH({
        mute: sE(),
        nick: iE(),
        user: DK,
        voice_state: gK,
        volume: zE()
      }),
      IK = xK({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      lK = cH({
        name: iE(),
        type: zE(),
        url: iE().optional().nullable(),
        created_at: zE().optional().nullable(),
        timestamps: cH({
          start: zE(),
          end: zE()
        }).partial().optional().nullable(),
        application_id: iE().optional().nullable(),
        details: iE().optional().nullable(),
        details_url: iE().url().optional().nullable(),
        state: iE().optional().nullable(),
        state_url: iE().url().optional().nullable(),
        emoji: qK.optional().nullable(),
        party: cH({
          id: iE().optional().nullable(),
          size: fH(zE()).optional().nullable()
        }).optional().nullable(),
        assets: cH({
          large_image: iE().nullable(),
          large_text: iE().nullable(),
          large_url: iE().url().optional().nullable(),
          small_image: iE().nullable(),
          small_text: iE().nullable(),
          small_url: iE().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: cH({
          join: iE(),
          match: iE()
        }).partial().optional().nullable(),
        instance: sE().optional().nullable(),
        flags: zE().optional().nullable()
      }),
      yK = cH({
        id: iE(),
        type: xK({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: iE(),
        deny: iE()
      }),
      UK = {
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
      kK = cH({
        id: iE(),
        type: xK(UK),
        guild_id: iE().optional().nullable(),
        position: zE().optional().nullable(),
        permission_overwrites: fH(yK).optional().nullable(),
        name: iE().optional().nullable(),
        topic: iE().optional().nullable(),
        nsfw: sE().optional().nullable(),
        last_message_id: iE().optional().nullable(),
        bitrate: zE().optional().nullable(),
        user_limit: zE().optional().nullable(),
        rate_limit_per_user: zE().optional().nullable(),
        recipients: fH(DK).optional().nullable(),
        icon: iE().optional().nullable(),
        owner_id: iE().optional().nullable(),
        application_id: iE().optional().nullable(),
        parent_id: iE().optional().nullable(),
        last_pin_timestamp: iE().optional().nullable()
      }),
      MK = cH({
        user: DK,
        guild_id: iE(),
        status: IK,
        activities: fH(lK),
        client_status: cH({
          desktop: IK,
          mobile: IK,
          web: IK
        }).partial()
      }),
      JK = cH({
        id: iE(),
        name: iE(),
        color: zE(),
        hoist: sE(),
        position: zE(),
        permissions: iE(),
        managed: sE(),
        mentionable: sE()
      }),
      eK = (cH({
        id: iE(),
        name: iE(),
        owner_id: iE(),
        icon: iE().nullable(),
        icon_hash: iE().optional().nullable(),
        splash: iE().nullable(),
        discovery_splash: iE().nullable(),
        owner: sE().optional().nullable(),
        permissions: iE().optional().nullable(),
        region: iE(),
        afk_channel_id: iE().nullable(),
        afk_timeout: zE(),
        widget_enabled: sE().optional().nullable(),
        widget_channel_id: iE().optional().nullable(),
        verification_level: zE(),
        default_message_notifications: zE(),
        explicit_content_filter: zE(),
        roles: fH(JK),
        emojis: fH(qK),
        features: fH(iE()),
        mfa_level: zE(),
        application_id: iE().nullable(),
        system_channel_id: iE().nullable(),
        system_channel_flags: zE(),
        rules_channel_id: iE().nullable(),
        joined_at: iE().optional().nullable(),
        large: sE().optional().nullable(),
        unavailable: sE().optional().nullable(),
        member_count: zE().optional().nullable(),
        voice_states: fH(gK).optional().nullable(),
        members: fH(FK).optional().nullable(),
        channels: fH(kK).optional().nullable(),
        presences: fH(MK).optional().nullable(),
        max_presences: zE().optional().nullable(),
        max_members: zE().optional().nullable(),
        vanity_url_code: iE().nullable(),
        description: iE().nullable(),
        banner: iE().nullable(),
        premium_tier: zE(),
        premium_subscription_count: zE().optional().nullable(),
        preferred_locale: iE(),
        public_updates_channel_id: iE().nullable(),
        max_video_channel_users: zE().optional().nullable(),
        approximate_member_count: zE().optional().nullable(),
        approximate_presence_count: zE().optional().nullable()
      }), cH({
        id: iE(),
        guild_id: iE(),
        type: zE(),
        name: iE()
      })),
      mK = cH({
        id: iE(),
        filename: iE(),
        size: zE(),
        url: iE(),
        proxy_url: iE(),
        height: zE().optional().nullable(),
        width: zE().optional().nullable()
      }),
      LK = cH({
        text: iE(),
        icon_url: iE().optional().nullable(),
        proxy_icon_url: iE().optional().nullable()
      }),
      OK = cH({
        url: iE().optional().nullable(),
        proxy_url: iE().optional().nullable(),
        height: zE().optional().nullable(),
        width: zE().optional().nullable()
      }),
      WK = OK.omit({
        proxy_url: !0
      }),
      iK = cH({
        name: iE().optional().nullable(),
        url: iE().optional().nullable()
      }),
      zK = cH({
        name: iE().optional().nullable(),
        url: iE().optional().nullable(),
        icon_url: iE().optional().nullable(),
        proxy_icon_url: iE().optional().nullable()
      }),
      NK = cH({
        name: iE(),
        value: iE(),
        inline: sE()
      }),
      CK = cH({
        title: iE().optional().nullable(),
        type: iE().optional().nullable(),
        description: iE().optional().nullable(),
        url: iE().optional().nullable(),
        timestamp: iE().optional().nullable(),
        color: zE().optional().nullable(),
        footer: LK.optional().nullable(),
        image: OK.optional().nullable(),
        thumbnail: OK.optional().nullable(),
        video: WK.optional().nullable(),
        provider: iK.optional().nullable(),
        author: zK.optional().nullable(),
        fields: fH(NK).optional().nullable()
      }),
      sK = cH({
        count: zE(),
        me: sE(),
        emoji: qK
      }),
      xr = cH({
        type: zE(),
        party_id: iE().optional().nullable()
      }),
      Er = cH({
        id: iE(),
        cover_image: iE().optional().nullable(),
        description: iE(),
        icon: iE().optional().nullable(),
        name: iE()
      }),
      Hr = cH({
        message_id: iE().optional().nullable(),
        channel_id: iE().optional().nullable(),
        guild_id: iE().optional().nullable()
      }),
      Kr = cH({
        id: iE(),
        channel_id: iE(),
        guild_id: iE().optional().nullable(),
        author: DK.optional().nullable(),
        member: FK.optional().nullable(),
        content: iE(),
        timestamp: iE(),
        edited_timestamp: iE().optional().nullable(),
        tts: sE(),
        mention_everyone: sE(),
        mentions: fH(DK),
        mention_roles: fH(iE()),
        mention_channels: fH(eK),
        attachments: fH(mK),
        embeds: fH(CK),
        reactions: fH(sK).optional().nullable(),
        nonce: pH([iE(), zE()]).optional().nullable(),
        pinned: sE(),
        webhook_id: iE().optional().nullable(),
        type: zE(),
        activity: xr.optional().nullable(),
        application: Er.optional().nullable(),
        message_reference: Hr.optional().nullable(),
        flags: zE().optional().nullable(),
        stickers: fH(vH()).optional().nullable(),
        referenced_message: vH().optional().nullable()
      }),
      rr = cH({
        id: iE(),
        name: iE()
      }),
      vr = cH({
        type: xK({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: zE(),
        name: iE()
      }),
      Br = cH({
        type: xK({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: sE(),
        threshold: zE(),
        shortcut: fH(vr),
        delay: zE()
      }),
      or = cH({
        device_id: iE(),
        volume: zE(),
        available_devices: fH(rr)
      }),
      fr = (cH({
        type: xK({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: iE(),
        vendor: cH({
          name: iE(),
          url: iE()
        }),
        model: cH({
          name: iE(),
          url: iE()
        }),
        related: fH(iE()),
        echo_cancellation: sE().optional().nullable(),
        noise_suppression: sE().optional().nullable(),
        automatic_gain_control: sE().optional().nullable(),
        hardware_mute: sE().optional().nullable()
      }), cH({
        id: iE(),
        name: iE(),
        type: xK({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: cH({
          amount: zE(),
          currency: iE()
        }),
        application_id: iE(),
        flags: zE(),
        release_date: iE().nullable()
      })),
      cr = cH({
        id: iE(),
        sku_id: iE(),
        application_id: iE(),
        user_id: iE(),
        gift_code_flags: zE(),
        type: xK({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: iE().optional().nullable(),
        branches: fH(iE()).optional().nullable(),
        starts_at: iE().optional().nullable(),
        ends_at: iE().optional().nullable(),
        parent_id: iE().optional().nullable(),
        consumed: sE().optional().nullable(),
        deleted: sE().optional().nullable(),
        gift_code_batch_id: iE().optional().nullable()
      }),
      Tr = (xK({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), xK({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      pr = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      hr = (xK(pr), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Pr = (xK(hr), "ERROR");
    var Zr;
    ! function(xx) {
      xx.READY = "READY", xx.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", xx.SPEAKING_START = "SPEAKING_START", xx.SPEAKING_STOP = "SPEAKING_STOP", xx.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", xx.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", xx.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", xx.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", xx.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", xx.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", xx.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", xx.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", xx.ACTIVITY_JOIN = "ACTIVITY_JOIN", xx.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Zr || (Zr = {}));
    const jr = nK.extend({
        evt: RH(Zr),
        nonce: iE().nullable(),
        cmd: uH(bK),
        data: cH({}).passthrough()
      }),
      Yr = nK.extend({
        evt: uH(Pr),
        data: cH({
          code: zE(),
          message: iE().optional()
        }).passthrough(),
        cmd: RH(QK),
        nonce: iE().nullable()
      }),
      Sr = jr.extend({
        evt: iE()
      }),
      dr = pH([jr, Sr, Yr]);
    const Gr = {
      [Zr.READY]: {
        payload: jr.extend({
          evt: uH(Zr.READY),
          data: cH({
            v: zE(),
            config: cH({
              cdn_host: iE().optional(),
              api_endpoint: iE(),
              environment: iE()
            }),
            user: cH({
              id: iE(),
              username: iE(),
              discriminator: iE(),
              avatar: iE().optional()
            }).optional()
          })
        })
      },
      [Zr.VOICE_STATE_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.VOICE_STATE_UPDATE),
          data: VK
        }),
        subscribeArgs: cH({
          channel_id: iE()
        })
      },
      [Zr.SPEAKING_START]: {
        payload: jr.extend({
          evt: uH(Zr.SPEAKING_START),
          data: cH({
            lobby_id: iE().optional(),
            channel_id: iE().optional(),
            user_id: iE()
          })
        }),
        subscribeArgs: cH({
          lobby_id: iE().nullable().optional(),
          channel_id: iE().nullable().optional()
        })
      },
      [Zr.SPEAKING_STOP]: {
        payload: jr.extend({
          evt: uH(Zr.SPEAKING_STOP),
          data: cH({
            lobby_id: iE().optional(),
            channel_id: iE().optional(),
            user_id: iE()
          })
        }),
        subscribeArgs: cH({
          lobby_id: iE().nullable().optional(),
          channel_id: iE().nullable().optional()
        })
      },
      [Zr.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: cH({
            layout_mode: xK(hr)
          })
        })
      },
      [Zr.ORIENTATION_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.ORIENTATION_UPDATE),
          data: cH({
            screen_orientation: xK(pr),
            orientation: RH(NH)
          })
        })
      },
      [Zr.CURRENT_USER_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.CURRENT_USER_UPDATE),
          data: DK
        })
      },
      [Zr.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.CURRENT_GUILD_MEMBER_UPDATE),
          data: XK
        }),
        subscribeArgs: cH({
          guild_id: iE()
        })
      },
      [Zr.ENTITLEMENT_CREATE]: {
        payload: jr.extend({
          evt: uH(Zr.ENTITLEMENT_CREATE),
          data: cH({
            entitlement: cr
          })
        })
      },
      [Zr.THERMAL_STATE_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.THERMAL_STATE_UPDATE),
          data: cH({
            thermal_state: Tr
          })
        })
      },
      [Zr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: cH({
            participants: BK.shape.participants
          })
        })
      },
      [Zr.RELATIONSHIP_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.RELATIONSHIP_UPDATE),
          data: wK
        })
      },
      [Zr.ACTIVITY_JOIN]: {
        payload: jr.extend({
          evt: uH(Zr.ACTIVITY_JOIN),
          data: cH({
            applicationId: iE(),
            secret: iE()
          })
        })
      },
      [Zr.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: jr.extend({
          evt: uH(Zr.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: cH({
            quest_id: iE(),
            is_enrolled: sE(),
            enrolled_at: iE().date()
          })
        })
      }
    };
    const ur = cH({}).nullable(),
      ar = cH({
        code: iE()
      }),
      Rr = cH({
        guilds: fH(cH({
          id: iE(),
          name: iE()
        }))
      }),
      tr = cH({
        id: iE(),
        name: iE(),
        icon_url: iE().optional(),
        members: fH(FK)
      }),
      Ar = cH({
        id: iE(),
        type: xK(UK),
        guild_id: iE().optional().nullable(),
        name: iE().optional().nullable(),
        topic: iE().optional().nullable(),
        bitrate: zE().optional().nullable(),
        user_limit: zE().optional().nullable(),
        position: zE().optional().nullable(),
        voice_states: fH(VK),
        messages: fH(Kr)
      }),
      br = cH({
        channels: fH(kK)
      }),
      Qr = (Ar.nullable(), Ar.nullable()),
      nr = Ar.nullable(),
      wr = (cH({
        input: or,
        output: or,
        mode: Br,
        automatic_gain_control: sE(),
        echo_cancellation: sE(),
        noise_suppression: sE(),
        qos: sE(),
        silence_warning: sE(),
        deaf: sE(),
        mute: sE()
      }), cH({
        evt: iE()
      })),
      Dr = cH({
        shortcut: vr
      }),
      Fr = lK,
      Xr = cH({
        skus: fH(fr)
      }),
      qr = cH({
        entitlements: fH(cr)
      }),
      gr = fH(cr).nullable(),
      Vr = cH({
        use_interactive_pip: sE()
      }),
      Ir = cH({
        locale: iE()
      }),
      lr = cH({
        enabled: sE()
      }),
      yr = cH({
        permissions: CE().or(iE())
      }),
      Ur = EK(cH({
        opened: sE().or(KH())
      }).default({
        opened: null
      })),
      kr = cH({
        iosKeyboardResizesView: bH(sE())
      }),
      Mr = nK.extend({
        cmd: RH(QK),
        evt: KH()
      });

    function Jr(xx) {
      let {
        cmd: Ex,
        data: Hx
      } = xx;
      switch (Ex) {
        case QK.AUTHORIZE:
          return ar.parse(Hx);
        case QK.CAPTURE_SHORTCUT:
          return Dr.parse(Hx);
        case QK.ENCOURAGE_HW_ACCELERATION:
          return lr.parse(Hx);
        case QK.GET_CHANNEL:
          return Ar.parse(Hx);
        case QK.GET_CHANNELS:
          return br.parse(Hx);
        case QK.GET_CHANNEL_PERMISSIONS:
          return yr.parse(Hx);
        case QK.GET_GUILD:
          return tr.parse(Hx);
        case QK.GET_GUILDS:
          return Rr.parse(Hx);
        case QK.GET_PLATFORM_BEHAVIORS:
          return kr.parse(Hx);
        case QK.GET_CHANNEL:
          return Ar.parse(Hx);
        case QK.SELECT_TEXT_CHANNEL:
          return nr.parse(Hx);
        case QK.SELECT_VOICE_CHANNEL:
          return Qr.parse(Hx);
        case QK.SET_ACTIVITY:
          return Fr.parse(Hx);
        case QK.GET_SKUS_EMBEDDED:
          return Xr.parse(Hx);
        case QK.GET_ENTITLEMENTS_EMBEDDED:
          return qr.parse(Hx);
        case QK.SET_CONFIG:
          return Vr.parse(Hx);
        case QK.START_PURCHASE:
          return gr.parse(Hx);
        case QK.SUBSCRIBE:
        case QK.UNSUBSCRIBE:
          return wr.parse(Hx);
        case QK.USER_SETTINGS_GET_LOCALE:
          return Ir.parse(Hx);
        case QK.OPEN_EXTERNAL_LINK:
          return Ur.parse(Hx);
        case QK.SET_ORIENTATION_LOCK_STATE:
        case QK.SET_CERTIFIED_DEVICES:
        case QK.SEND_ANALYTICS_EVENT:
        case QK.OPEN_INVITE_DIALOG:
        case QK.CAPTURE_LOG:
        case QK.GET_SKUS:
        case QK.GET_ENTITLEMENTS:
          return ur.parse(Hx);
        case QK.AUTHENTICATE:
        case QK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case QK.GET_QUEST:
        case QK.GET_QUEST_ENROLLMENT_STATUS:
        case QK.GET_RELATIONSHIPS:
        case QK.GET_USER:
        case QK.INITIATE_IMAGE_UPLOAD:
        case QK.INVITE_USER_EMBEDDED:
        case QK.OPEN_SHARE_MOMENT_DIALOG:
        case QK.QUEST_START_TIMER:
        case QK.REQUEST_PROXY_TICKET_REFRESH:
        case QK.SHARE_INTERACTION:
        case QK.SHARE_LINK:
          const {
            response: xx
          } = AK[Ex];
          return xx.parse(Hx);
        default:
          ! function(xx, Ex) {
            throw Ex
          }(0, new Error(`Unrecognized command ${Ex}`))
      }
    }
    cH({
      frame_id: iE(),
      platform: RH(CH).optional().nullable()
    }), cH({
      v: uH(1),
      encoding: uH("json").optional(),
      client_id: iE(),
      frame_id: iE()
    });
    const er = cH({
        code: zE(),
        message: iE().optional()
      }),
      mr = cH({
        evt: iE().nullable(),
        nonce: iE().nullable(),
        data: vH().nullable(),
        cmd: iE()
      }).passthrough();

    function Lr(xx) {
      const Ex = mr.parse(xx);
      return null != Ex.evt ? Ex.evt === Pr ? Yr.parse(Ex) : function(xx) {
        const Ex = xx.evt;
        if (!(Ex in Zr)) throw new Error(`Unrecognized event type ${xx.evt}`);
        return Gr[Ex].payload.parse(xx)
      }(dr.parse(Ex)) : function(xx) {
        return Object.assign(Object.assign({}, xx), {
          data: Jr(xx)
        })
      }(Mr.passthrough().parse(Ex))
    }

    function Or(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const rx = nK.extend({
        cmd: uH(Ex),
        data: Hx
      });
      return async Hx => {
        const vx = await xx({
          cmd: Ex,
          args: Hx,
          transfer: Kx(Hx)
        });
        return rx.parse(vx).data
      }
    }

    function Wr(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Hx = AK[xx].response,
        Kx = nK.extend({
          cmd: uH(xx),
          data: Hx
        });
      return Hx => async rx => {
        const vx = await Hx({
          cmd: xx,
          args: rx,
          transfer: Ex(rx)
        });
        return Kx.parse(vx).data
      }
    }
    const ir = xx => Or(xx, QK.AUTHORIZE, ar),
      zr = xx => Or(xx, QK.CAPTURE_LOG, ur),
      Nr = xx => Or(xx, QK.ENCOURAGE_HW_ACCELERATION, lr),
      Cr = xx => Or(xx, QK.GET_CHANNEL, Ar),
      sr = xx => Or(xx, QK.GET_ENTITLEMENTS_EMBEDDED, qr),
      xv = xx => Or(xx, QK.GET_SKUS_EMBEDDED, Xr),
      Ev = xx => Or(xx, QK.GET_CHANNEL_PERMISSIONS, yr),
      Hv = xx => Or(xx, QK.GET_PLATFORM_BEHAVIORS, kr),
      Kv = xx => Or(xx, QK.OPEN_EXTERNAL_LINK, Ur),
      rv = xx => Or(xx, QK.OPEN_INVITE_DIALOG, ur);
    lK.PP({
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
      type: lK.shape.type.optional(),
      instance: lK.shape.instance.optional()
    }).nullable();
    const vv = xx => Or(xx, QK.SET_ACTIVITY, Fr),
      Bv = xx => Or(xx, QK.SET_CONFIG, Vr);
    const ov = xx => ({
        lock_state: xx.lock_state,
        picture_in_picture_lock_state: xx.picture_in_picture_lock_state
      }),
      fv = xx => function(xx) {
        let {
          sendCommand: Ex,
          cmd: Hx,
          response: Kx,
          fallbackTransform: rx,
          transferTransform: vx = () => {}
        } = xx;
        const Bx = nK.extend({
          cmd: uH(Hx),
          data: Kx
        });
        return async xx => {
          try {
            const Kx = await Ex({
              cmd: Hx,
              args: xx,
              transfer: vx(xx)
            });
            return Bx.parse(Kx).data
          } catch (Kx) {
            if (Kx.code === zH.INVALID_PAYLOAD) {
              const Kx = rx(xx),
                ox = await Ex({
                  cmd: Hx,
                  args: Kx,
                  transfer: vx(Kx)
                });
              return Bx.parse(ox).data
            }
            throw Kx
          }
        }
      }({
        sendCommand: xx,
        cmd: QK.SET_ORIENTATION_LOCK_STATE,
        response: ur,
        fallbackTransform: ov
      }),
      cv = xx => Or(xx, QK.START_PURCHASE, gr),
      Tv = xx => Or(xx, QK.USER_SETTINGS_GET_LOCALE, Ir),
      pv = Wr(aK.AUTHENTICATE),
      hv = Wr(aK.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Pv = Wr(aK.GET_QUEST),
      Zv = Wr(aK.GET_QUEST_ENROLLMENT_STATUS),
      jv = Wr(aK.GET_RELATIONSHIPS),
      Yv = Wr(aK.GET_USER),
      Sv = Wr(aK.INITIATE_IMAGE_UPLOAD),
      dv = Wr(aK.INVITE_USER_EMBEDDED),
      Gv = Wr(aK.OPEN_SHARE_MOMENT_DIALOG),
      uv = Wr(aK.QUEST_START_TIMER),
      av = Wr(aK.REQUEST_PROXY_TICKET_REFRESH),
      Rv = Wr(aK.SHARE_INTERACTION),
      tv = Wr(aK.SHARE_LINK);
    class Av extends Error {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Ex), this.code = xx, this.message = Ex, this.name = "Discord SDK Error"
      }
    }
    const bv = ["log", "warn", "debug", "info", "error"];
    var Qv = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let nv;
    const wv = new Uint8Array(16);
    const Dv = [];
    for (let dB = 0; dB < 256; ++dB) Dv.push((dB + 256).toString(16).slice(1));

    function Fv(xx, Ex, Hx) {
      if (Qv.randomUUID && !Ex && !xx) return Qv.randomUUID();
      const Kx = (xx = xx || {}).random ?? xx.rng?.() ?? function() {
        if (!nv) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          nv = crypto.getRandomValues.bind(crypto)
        }
        return nv(wv)
      }();
      if (Kx.length < 16) throw new Error("Random bytes length must be >= 16");
      return Kx[6] = 15 & Kx[6] | 64, Kx[8] = 63 & Kx[8] | 128,
        function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (Dv[xx[Ex + 0]] + Dv[xx[Ex + 1]] + Dv[xx[Ex + 2]] + Dv[xx[Ex + 3]] + "-" + Dv[xx[Ex + 4]] + Dv[xx[Ex + 5]] + "-" + Dv[xx[Ex + 6]] + Dv[xx[Ex + 7]] + "-" + Dv[xx[Ex + 8]] + Dv[xx[Ex + 9]] + "-" + Dv[xx[Ex + 10]] + Dv[xx[Ex + 11]] + Dv[xx[Ex + 12]] + Dv[xx[Ex + 13]] + Dv[xx[Ex + 14]] + Dv[xx[Ex + 15]]).toLowerCase()
        }(Kx)
    }
    var Xv;
    ! function(xx) {
      xx[xx.HANDSHAKE = 0] = "HANDSHAKE", xx[xx.FRAME = 1] = "FRAME", xx[xx.CLOSE = 2] = "CLOSE", xx[xx.HELLO = 3] = "HELLO"
    }(Xv || (Xv = {}));
    const qv = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class gv {
      getTransfer(xx) {
        var Ex;
        switch (xx.cmd) {
          case QK.SUBSCRIBE:
          case QK.UNSUBSCRIBE:
            return;
          default:
            return null !== (Ex = xx.transfer) && void 0 !== Ex ? Ex : void 0
        }
      }
      constructor(xx, Ex) {
        var Hx;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new px, this.pendingCommands = new Map, this.sendCommand = xx => {
            var Ex;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Hx = Fv();
            null === (Ex = this.source) || void 0 === Ex || Ex.postMessage([Xv.FRAME, Object.assign(Object.assign({}, xx), {
              nonce: Hx
            })], this.sourceOrigin, this.getTransfer(xx));
            return new Promise(((xx, Ex) => {
              this.pendingCommands.set(Hx, {
                resolve: xx,
                reject: Ex
              })
            }))
          }, this.commands = (Hx = this.sendCommand, {
            authorize: ir(Hx),
            captureLog: zr(Hx),
            encourageHardwareAcceleration: Nr(Hx),
            getChannel: Cr(Hx),
            getChannelPermissions: Ev(Hx),
            getEntitlements: sr(Hx),
            getPlatformBehaviors: Hv(Hx),
            getSkus: xv(Hx),
            openExternalLink: Kv(Hx),
            openInviteDialog: rv(Hx),
            setActivity: vv(Hx),
            setConfig: Bv(Hx),
            setOrientationLockState: fv(Hx),
            startPurchase: cv(Hx),
            userSettingsGetLocale: Tv(Hx),
            getInstanceConnectedParticipants: hv(Hx),
            authenticate: pv(Hx),
            getActivityInstanceConnectedParticipants: hv(Hx),
            getQuest: Pv(Hx),
            getQuestEnrollmentStatus: Zv(Hx),
            getRelationships: jv(Hx),
            getUser: Yv(Hx),
            initiateImageUpload: Sv(Hx),
            inviteUserEmbedded: dv(Hx),
            openShareMomentDialog: Gv(Hx),
            questStartTimer: uv(Hx),
            requestProxyTicketRefresh: av(Hx),
            shareInteraction: Rv(Hx),
            shareLink: tv(Hx)
          }), this.handleMessage = xx => {
            if (!qv.has(xx.origin)) return;
            const Ex = xx.data;
            if (!Array.isArray(Ex)) return;
            const [Hx, Kx] = Ex;
            switch (Hx) {
              case Xv.HELLO:
                return;
              case Xv.CLOSE:
                return this.handleClose(Kx);
              case Xv.HANDSHAKE:
                return this.handleHandshake();
              case Xv.FRAME:
                return this.handleFrame(Kx);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = xx, this.configuration = null !== Ex && void 0 !== Ex ? Ex : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = CH.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Kx = new URLSearchParams(this._getSearch()),
          rx = Kx.get("frame_id");
        if (!rx) throw new Error("frame_id query param is not defined");
        this.frameId = rx;
        const vx = Kx.get("instance_id");
        if (!vx) throw new Error("instance_id query param is not defined");
        this.instanceId = vx;
        const Bx = Kx.get("platform");
        if (!Bx) throw new Error("platform query param is not defined");
        if (Bx !== CH.DESKTOP && Bx !== CH.MOBILE) throw new Error(`Invalid query param "platform" of "${Bx}". Valid values are "${CH.DESKTOP}" or "${CH.MOBILE}"`);
        this.platform = Bx, this.customId = Kx.get("custom_id"), this.referrerId = Kx.get("referrer_id"), this.guildId = Kx.get("guild_id"), this.channelId = Kx.get("channel_id"), this.locationId = Kx.get("location_id"), this.mobileAppVersion = Kx.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var xx;
          return [null !== (xx = window.parent.opener) && void 0 !== xx ? xx : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(xx, Ex) {
        var Hx;
        window.removeEventListener("message", this.handleMessage);
        const Kx = Fv();
        null === (Hx = this.source) || void 0 === Hx || Hx.postMessage([Xv.CLOSE, {
          code: xx,
          message: Ex,
          nonce: Kx
        }], this.sourceOrigin)
      }
      async subscribe(xx, Ex) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
        const [vx] = Kx, Bx = this.eventBus.listenerCount(xx), ox = this.eventBus.on(xx, Ex);
        return Object.values(Zr).includes(xx) && xx !== Zr.READY && 0 === Bx && await this.sendCommand({
          cmd: QK.SUBSCRIBE,
          args: vx,
          evt: xx
        }), ox
      }
      async unsubscribe(xx, Ex) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
        const [vx] = Kx;
        return xx !== Zr.READY && 1 === this.eventBus.listenerCount(xx) && await this.sendCommand({
          cmd: QK.UNSUBSCRIBE,
          evt: xx,
          args: vx
        }), this.eventBus.off(xx, Ex)
      }
      async ready() {
        this.isReady || await new Promise((xx => {
          this.eventBus.once(Zr.READY, xx)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (xx) {
          return -1
        }
        return -1
      }
      handshake() {
        var xx;
        const Ex = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Hx = this.parseMajorMobileVersion();
        (this.platform === CH.DESKTOP || Hx >= 250) && (Ex.sdk_version = this.sdkVersion), null === (xx = this.source) || void 0 === xx || xx.postMessage([Xv.HANDSHAKE, Ex], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Zr.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const xx = (xx, Ex) => {
          this.commands.captureLog({
            level: xx,
            message: Ex
          })
        };
        bv.forEach((Ex => {
          ! function(xx, Ex, Hx) {
            const Kx = xx[Ex],
              rx = xx;
            Kx && (xx[Ex] = function() {
              const xx = [].slice.call(arguments),
                vx = "" + xx.join(" ");
              Hx(Ex, vx), Kx.apply(rx, xx)
            })
          }(console, Ex, xx)
        }))
      }
      handleClose(xx) {
        er.parse(xx)
      }
      handleHandshake() {}
      handleFrame(xx) {
        var Ex, Hx;
        let Kx;
        try {
          Kx = Lr(xx)
        } catch (rx) {
          return console.error("Failed to parse", xx), void console.error(rx)
        }
        if ("DISPATCH" === Kx.cmd) this.eventBus.emit(Kx.evt, Kx.data);
        else {
          if (Kx.evt === Pr) {
            if (null != Kx.nonce) return null === (Ex = this.pendingCommands.get(Kx.nonce)) || void 0 === Ex || Ex.reject(Kx.data), void this.pendingCommands.delete(Kx.nonce);
            this.eventBus.emit("error", new Av(Kx.data.code, Kx.data.message))
          }
          if (null == Kx.nonce) return void console.error("Missing nonce", xx);
          null === (Hx = this.pendingCommands.get(Kx.nonce)) || void 0 === Hx || Hx.resolve(Kx), this.pendingCommands.delete(Kx.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Vv, Iv = 1e9,
      lv = !0,
      yv = "[DecimalError] ",
      Uv = yv + "Invalid argument: ",
      kv = yv + "Exponent out of range: ",
      Mv = Math.floor,
      Jv = Math.pow,
      ev = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      mv = 1e7,
      Lv = 9007199254740991,
      Ov = Mv(1286742750677284.5),
      Wv = {};

    function iv(xx, Ex) {
      var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx = xx.constructor,
        px = Tx.precision;
      if (!xx.s || !Ex.s) return Ex.s || (Ex = new Tx(xx)), lv ? vB(Ex, px) : Ex;
      if (fx = xx.d, cx = Ex.d, Bx = xx.e, rx = Ex.e, fx = fx.slice(), vx = Bx - rx) {
        for (vx < 0 ? (Kx = fx, vx = -vx, ox = cx.length) : (Kx = cx, rx = Bx, ox = fx.length), vx > (ox = (Bx = Math.ceil(px / 7)) > ox ? Bx + 1 : ox + 1) && (vx = ox, Kx.length = 1), Kx.reverse(); vx--;) Kx.push(0);
        Kx.reverse()
      }
      for ((ox = fx.length) - (vx = cx.length) < 0 && (vx = ox, Kx = cx, cx = fx, fx = Kx), Hx = 0; vx;) Hx = (fx[--vx] = fx[vx] + cx[vx] + Hx) / mv | 0, fx[vx] %= mv;
      for (Hx && (fx.unshift(Hx), ++rx), ox = fx.length; 0 == fx[--ox];) fx.pop();
      return Ex.d = fx, Ex.e = rx, lv ? vB(Ex, px) : Ex
    }

    function zv(xx, Ex, Hx) {
      if (xx !== ~~xx || xx < Ex || xx > Hx) throw Error(Uv + xx)
    }

    function Nv(xx) {
      var Ex, Hx, Kx, rx = xx.length - 1,
        vx = "",
        Bx = xx[0];
      if (rx > 0) {
        for (vx += Bx, Ex = 1; Ex < rx; Ex++)(Hx = 7 - (Kx = xx[Ex] + "").length) && (vx += HB(Hx)), vx += Kx;
        (Hx = 7 - (Kx = (Bx = xx[Ex]) + "").length) && (vx += HB(Hx))
      } else if (0 === Bx) return "0";
      for (; Bx % 10 === 0;) Bx /= 10;
      return vx + Bx
    }
    Wv.absoluteValue = Wv.abs = function() {
      var xx = new this.constructor(this);
      return xx.s && (xx.s = 1), xx
    }, Wv.comparedTo = Wv.cmp = function(xx) {
      var Ex, Hx, Kx, rx, vx = this;
      if (xx = new vx.constructor(xx), vx.s !== xx.s) return vx.s || -xx.s;
      if (vx.e !== xx.e) return vx.e > xx.e ^ vx.s < 0 ? 1 : -1;
      for (Ex = 0, Hx = (Kx = vx.d.length) < (rx = xx.d.length) ? Kx : rx; Ex < Hx; ++Ex)
        if (vx.d[Ex] !== xx.d[Ex]) return vx.d[Ex] > xx.d[Ex] ^ vx.s < 0 ? 1 : -1;
      return Kx === rx ? 0 : Kx > rx ^ vx.s < 0 ? 1 : -1
    }, Wv.decimalPlaces = Wv.dp = function() {
      var xx = this,
        Ex = xx.d.length - 1,
        Hx = 7 * (Ex - xx.e);
      if (Ex = xx.d[Ex])
        for (; Ex % 10 == 0; Ex /= 10) Hx--;
      return Hx < 0 ? 0 : Hx
    }, Wv.dividedBy = Wv.div = function(xx) {
      return Cv(this, new this.constructor(xx))
    }, Wv.dividedToIntegerBy = Wv.idiv = function(xx) {
      var Ex = this.constructor;
      return vB(Cv(this, new Ex(xx), 0, 1), Ex.precision)
    }, Wv.equals = Wv.eq = function(xx) {
      return !this.cmp(xx)
    }, Wv.exponent = function() {
      return xB(this)
    }, Wv.greaterThan = Wv.gt = function(xx) {
      return this.cmp(xx) > 0
    }, Wv.greaterThanOrEqualTo = Wv.gte = function(xx) {
      return this.cmp(xx) >= 0
    }, Wv.isInteger = Wv.isint = function() {
      return this.e > this.d.length - 2
    }, Wv.isNegative = Wv.isneg = function() {
      return this.s < 0
    }, Wv.isPositive = Wv.ispos = function() {
      return this.s > 0
    }, Wv.isZero = function() {
      return 0 === this.s
    }, Wv.lessThan = Wv.lt = function(xx) {
      return this.cmp(xx) < 0
    }, Wv.lessThanOrEqualTo = Wv.lte = function(xx) {
      return this.cmp(xx) < 1
    }, Wv.logarithm = Wv.log = function(xx) {
      var Ex, Hx = this,
        Kx = Hx.constructor,
        rx = Kx.precision,
        vx = rx + 5;
      if (void 0 === xx) xx = new Kx(10);
      else if ((xx = new Kx(xx)).s < 1 || xx.eq(Vv)) throw Error(yv + "NaN");
      if (Hx.s < 1) throw Error(yv + (Hx.s ? "NaN" : "-Infinity"));
      return Hx.eq(Vv) ? new Kx(0) : (lv = !1, Ex = Cv(KB(Hx, vx), KB(xx, vx), vx), lv = !0, vB(Ex, rx))
    }, Wv.minus = Wv.sub = function(xx) {
      var Ex = this;
      return xx = new Ex.constructor(xx), Ex.s == xx.s ? BB(Ex, xx) : iv(Ex, (xx.s = -xx.s, xx))
    }, Wv.modulo = Wv.mod = function(xx) {
      var Ex, Hx = this,
        Kx = Hx.constructor,
        rx = Kx.precision;
      if (!(xx = new Kx(xx)).s) throw Error(yv + "NaN");
      return Hx.s ? (lv = !1, Ex = Cv(Hx, xx, 0, 1).times(xx), lv = !0, Hx.minus(Ex)) : vB(new Kx(Hx), rx)
    }, Wv.naturalExponential = Wv.exp = function() {
      return sv(this)
    }, Wv.naturalLogarithm = Wv.ln = function() {
      return KB(this)
    }, Wv.negated = Wv.neg = function() {
      var xx = new this.constructor(this);
      return xx.s = -xx.s || 0, xx
    }, Wv.plus = Wv.add = function(xx) {
      var Ex = this;
      return xx = new Ex.constructor(xx), Ex.s == xx.s ? iv(Ex, xx) : BB(Ex, (xx.s = -xx.s, xx))
    }, Wv.precision = Wv.sd = function(xx) {
      var Ex, Hx, Kx, rx = this;
      if (void 0 !== xx && xx !== !!xx && 1 !== xx && 0 !== xx) throw Error(Uv + xx);
      if (Ex = xB(rx) + 1, Hx = 7 * (Kx = rx.d.length - 1) + 1, Kx = rx.d[Kx]) {
        for (; Kx % 10 == 0; Kx /= 10) Hx--;
        for (Kx = rx.d[0]; Kx >= 10; Kx /= 10) Hx++
      }
      return xx && Ex > Hx ? Ex : Hx
    }, Wv.squareRoot = Wv.sqrt = function() {
      var xx, Ex, Hx, Kx, rx, vx, Bx, ox = this,
        fx = ox.constructor;
      if (ox.s < 1) {
        if (!ox.s) return new fx(0);
        throw Error(yv + "NaN")
      }
      for (xx = xB(ox), lv = !1, 0 == (rx = Math.sqrt(+ox)) || rx == 1 / 0 ? (((Ex = Nv(ox.d)).length + xx) % 2 == 0 && (Ex += "0"), rx = Math.sqrt(Ex), xx = Mv((xx + 1) / 2) - (xx < 0 || xx % 2), Kx = new fx(Ex = rx == 1 / 0 ? "5e" + xx : (Ex = rx.toExponential()).slice(0, Ex.indexOf("e") + 1) + xx)) : Kx = new fx(rx.toString()), rx = Bx = (Hx = fx.precision) + 3;;)
        if (Kx = (vx = Kx).plus(Cv(ox, vx, Bx + 2)).times(.5), Nv(vx.d).slice(0, Bx) === (Ex = Nv(Kx.d)).slice(0, Bx)) {
          if (Ex = Ex.slice(Bx - 3, Bx + 1), rx == Bx && "4999" == Ex) {
            if (vB(vx, Hx + 1, 0), vx.times(vx).eq(ox)) {
              Kx = vx;
              break
            }
          } else if ("9999" != Ex) break;
          Bx += 4
        } return lv = !0, vB(Kx, Hx)
    }, Wv.times = Wv.mul = function(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx = this,
        px = Tx.constructor,
        hx = Tx.d,
        Px = (xx = new px(xx)).d;
      if (!Tx.s || !xx.s) return new px(0);
      for (xx.s *= Tx.s, Hx = Tx.e + xx.e, (fx = hx.length) < (cx = Px.length) && (vx = hx, hx = Px, Px = vx, Bx = fx, fx = cx, cx = Bx), vx = [], Kx = Bx = fx + cx; Kx--;) vx.push(0);
      for (Kx = cx; --Kx >= 0;) {
        for (Ex = 0, rx = fx + Kx; rx > Kx;) ox = vx[rx] + Px[Kx] * hx[rx - Kx - 1] + Ex, vx[rx--] = ox % mv | 0, Ex = ox / mv | 0;
        vx[rx] = (vx[rx] + Ex) % mv | 0
      }
      for (; !vx[--Bx];) vx.pop();
      return Ex ? ++Hx : vx.shift(), xx.d = vx, xx.e = Hx, lv ? vB(xx, px.precision) : xx
    }, Wv.toDecimalPlaces = Wv.todp = function(xx, Ex) {
      var Hx = this,
        Kx = Hx.constructor;
      return Hx = new Kx(Hx), void 0 === xx ? Hx : (zv(xx, 0, Iv), void 0 === Ex ? Ex = Kx.rounding : zv(Ex, 0, 8), vB(Hx, xx + xB(Hx) + 1, Ex))
    }, Wv.toExponential = function(xx, Ex) {
      var Hx, Kx = this,
        rx = Kx.constructor;
      return void 0 === xx ? Hx = oB(Kx, !0) : (zv(xx, 0, Iv), void 0 === Ex ? Ex = rx.rounding : zv(Ex, 0, 8), Hx = oB(Kx = vB(new rx(Kx), xx + 1, Ex), !0, xx + 1)), Hx
    }, Wv.toFixed = function(xx, Ex) {
      var Hx, Kx, rx = this,
        vx = rx.constructor;
      return void 0 === xx ? oB(rx) : (zv(xx, 0, Iv), void 0 === Ex ? Ex = vx.rounding : zv(Ex, 0, 8), Hx = oB((Kx = vB(new vx(rx), xx + xB(rx) + 1, Ex)).abs(), !1, xx + xB(Kx) + 1), rx.isneg() && !rx.isZero() ? "-" + Hx : Hx)
    }, Wv.toInteger = Wv.toint = function() {
      var xx = this,
        Ex = xx.constructor;
      return vB(new Ex(xx), xB(xx) + 1, Ex.rounding)
    }, Wv.toNumber = function() {
      return +this
    }, Wv.toPower = Wv.pow = function(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, ox = this,
        fx = ox.constructor,
        cx = +(xx = new fx(xx));
      if (!xx.s) return new fx(Vv);
      if (!(ox = new fx(ox)).s) {
        if (xx.s < 1) throw Error(yv + "Infinity");
        return ox
      }
      if (ox.eq(Vv)) return ox;
      if (Kx = fx.precision, xx.eq(Vv)) return vB(ox, Kx);
      if (Bx = (Ex = xx.e) >= (Hx = xx.d.length - 1), vx = ox.s, Bx) {
        if ((Hx = cx < 0 ? -cx : cx) <= Lv) {
          for (rx = new fx(Vv), Ex = Math.ceil(Kx / 7 + 4), lv = !1; Hx % 2 && fB((rx = rx.times(ox)).d, Ex), 0 !== (Hx = Mv(Hx / 2));) fB((ox = ox.times(ox)).d, Ex);
          return lv = !0, xx.s < 0 ? new fx(Vv).div(rx) : vB(rx, Kx)
        }
      } else if (vx < 0) throw Error(yv + "NaN");
      return vx = vx < 0 && 1 & xx.d[Math.max(Ex, Hx)] ? -1 : 1, ox.s = 1, lv = !1, rx = xx.times(KB(ox, Kx + 12)), lv = !0, (rx = sv(rx)).s = vx, rx
    }, Wv.toPrecision = function(xx, Ex) {
      var Hx, Kx, rx = this,
        vx = rx.constructor;
      return void 0 === xx ? Kx = oB(rx, (Hx = xB(rx)) <= vx.toExpNeg || Hx >= vx.toExpPos) : (zv(xx, 1, Iv), void 0 === Ex ? Ex = vx.rounding : zv(Ex, 0, 8), Kx = oB(rx = vB(new vx(rx), xx, Ex), xx <= (Hx = xB(rx)) || Hx <= vx.toExpNeg, xx)), Kx
    }, Wv.toSignificantDigits = Wv.tosd = function(xx, Ex) {
      var Hx = this.constructor;
      return void 0 === xx ? (xx = Hx.precision, Ex = Hx.rounding) : (zv(xx, 1, Iv), void 0 === Ex ? Ex = Hx.rounding : zv(Ex, 0, 8)), vB(new Hx(this), xx, Ex)
    }, Wv.toString = Wv.valueOf = Wv.val = Wv.toJSON = Wv[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var xx = this,
        Ex = xB(xx),
        Hx = xx.constructor;
      return oB(xx, Ex <= Hx.toExpNeg || Ex >= Hx.toExpPos)
    };
    var Cv = function() {
      function xx(xx, Ex) {
        var Hx, Kx = 0,
          rx = xx.length;
        for (xx = xx.slice(); rx--;) Hx = xx[rx] * Ex + Kx, xx[rx] = Hx % mv | 0, Kx = Hx / mv | 0;
        return Kx && xx.unshift(Kx), xx
      }

      function Ex(xx, Ex, Hx, Kx) {
        var rx, vx;
        if (Hx != Kx) vx = Hx > Kx ? 1 : -1;
        else
          for (rx = vx = 0; rx < Hx; rx++)
            if (xx[rx] != Ex[rx]) {
              vx = xx[rx] > Ex[rx] ? 1 : -1;
              break
            } return vx
      }

      function Hx(xx, Ex, Hx) {
        for (var Kx = 0; Hx--;) xx[Hx] -= Kx, Kx = xx[Hx] < Ex[Hx] ? 1 : 0, xx[Hx] = Kx * mv + xx[Hx] - Ex[Hx];
        for (; !xx[0] && xx.length > 1;) xx.shift()
      }
      return function(Kx, rx, vx, Bx) {
        var ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx = Kx.constructor,
          Qx = Kx.s == rx.s ? 1 : -1,
          nx = Kx.d,
          wx = rx.d;
        if (!Kx.s) return new bx(Kx);
        if (!rx.s) throw Error(yv + "Division by zero");
        for (fx = Kx.e - rx.e, tx = wx.length, ax = nx.length, Zx = (Px = new bx(Qx)).d = [], cx = 0; wx[cx] == (nx[cx] || 0);) ++cx;
        if (wx[cx] > (nx[cx] || 0) && --fx, (dx = null == vx ? vx = bx.precision : Bx ? vx + (xB(Kx) - xB(rx)) + 1 : vx) < 0) return new bx(0);
        if (dx = dx / 7 + 2 | 0, cx = 0, 1 == tx)
          for (Tx = 0, wx = wx[0], dx++;
            (cx < ax || Tx) && dx--; cx++) Gx = Tx * mv + (nx[cx] || 0), Zx[cx] = Gx / wx | 0, Tx = Gx % wx | 0;
        else {
          for ((Tx = mv / (wx[0] + 1) | 0) > 1 && (wx = xx(wx, Tx), nx = xx(nx, Tx), tx = wx.length, ax = nx.length), ux = tx, Yx = (jx = nx.slice(0, tx)).length; Yx < tx;) jx[Yx++] = 0;
          (Ax = wx.slice()).unshift(0), Rx = wx[0], wx[1] >= mv / 2 && ++Rx;
          do {
            Tx = 0, (ox = Ex(wx, jx, tx, Yx)) < 0 ? (Sx = jx[0], tx != Yx && (Sx = Sx * mv + (jx[1] || 0)), (Tx = Sx / Rx | 0) > 1 ? (Tx >= mv && (Tx = mv - 1), 1 == (ox = Ex(px = xx(wx, Tx), jx, hx = px.length, Yx = jx.length)) && (Tx--, Hx(px, tx < hx ? Ax : wx, hx))) : (0 == Tx && (ox = Tx = 1), px = wx.slice()), (hx = px.length) < Yx && px.unshift(0), Hx(jx, px, Yx), -1 == ox && (ox = Ex(wx, jx, tx, Yx = jx.length)) < 1 && (Tx++, Hx(jx, tx < Yx ? Ax : wx, Yx)), Yx = jx.length) : 0 === ox && (Tx++, jx = [0]), Zx[cx++] = Tx, ox && jx[0] ? jx[Yx++] = nx[ux] || 0 : (jx = [nx[ux]], Yx = 1)
          } while ((ux++ < ax || void 0 !== jx[0]) && dx--)
        }
        return Zx[0] || Zx.shift(), Px.e = fx, vB(Px, Bx ? vx + xB(Px) + 1 : vx)
      }
    }();

    function sv(xx, Ex) {
      var Hx, Kx, rx, vx, Bx, ox = 0,
        fx = 0,
        cx = xx.constructor,
        Tx = cx.precision;
      if (xB(xx) > 16) throw Error(kv + xB(xx));
      if (!xx.s) return new cx(Vv);
      for (null == Ex ? (lv = !1, Bx = Tx) : Bx = Ex, vx = new cx(.03125); xx.abs().gte(.1);) xx = xx.times(vx), fx += 5;
      for (Bx += Math.log(Jv(2, fx)) / Math.LN10 * 2 + 5 | 0, Hx = Kx = rx = new cx(Vv), cx.precision = Bx;;) {
        if (Kx = vB(Kx.times(xx), Bx), Hx = Hx.times(++ox), Nv((vx = rx.plus(Cv(Kx, Hx, Bx))).d).slice(0, Bx) === Nv(rx.d).slice(0, Bx)) {
          for (; fx--;) rx = vB(rx.times(rx), Bx);
          return cx.precision = Tx, null == Ex ? (lv = !0, vB(rx, Tx)) : rx
        }
        rx = vx
      }
    }

    function xB(xx) {
      for (var Ex = 7 * xx.e, Hx = xx.d[0]; Hx >= 10; Hx /= 10) Ex++;
      return Ex
    }

    function EB(xx, Ex, Hx) {
      if (Ex > xx.LN10.sd()) throw lv = !0, Hx && (xx.precision = Hx), Error(yv + "LN10 precision limit exceeded");
      return vB(new xx(xx.LN10), Ex)
    }

    function HB(xx) {
      for (var Ex = ""; xx--;) Ex += "0";
      return Ex
    }

    function KB(xx, Ex) {
      var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px = 1,
        hx = xx,
        Px = hx.d,
        Zx = hx.constructor,
        jx = Zx.precision;
      if (hx.s < 1) throw Error(yv + (hx.s ? "NaN" : "-Infinity"));
      if (hx.eq(Vv)) return new Zx(0);
      if (null == Ex ? (lv = !1, cx = jx) : cx = Ex, hx.eq(10)) return null == Ex && (lv = !0), EB(Zx, cx);
      if (cx += 10, Zx.precision = cx, Kx = (Hx = Nv(Px)).charAt(0), vx = xB(hx), !(Math.abs(vx) < 15e14)) return fx = EB(Zx, cx + 2, jx).times(vx + ""), hx = KB(new Zx(Kx + "." + Hx.slice(1)), cx - 10).plus(fx), Zx.precision = jx, null == Ex ? (lv = !0, vB(hx, jx)) : hx;
      for (; Kx < 7 && 1 != Kx || 1 == Kx && Hx.charAt(1) > 3;) Kx = (Hx = Nv((hx = hx.times(xx)).d)).charAt(0), px++;
      for (vx = xB(hx), Kx > 1 ? (hx = new Zx("0." + Hx), vx++) : hx = new Zx(Kx + "." + Hx.slice(1)), ox = Bx = hx = Cv(hx.minus(Vv), hx.plus(Vv), cx), Tx = vB(hx.times(hx), cx), rx = 3;;) {
        if (Bx = vB(Bx.times(Tx), cx), Nv((fx = ox.plus(Cv(Bx, new Zx(rx), cx))).d).slice(0, cx) === Nv(ox.d).slice(0, cx)) return ox = ox.times(2), 0 !== vx && (ox = ox.plus(EB(Zx, cx + 2, jx).times(vx + ""))), ox = Cv(ox, new Zx(px), cx), Zx.precision = jx, null == Ex ? (lv = !0, vB(ox, jx)) : ox;
        ox = fx, rx += 2
      }
    }

    function rB(xx, Ex) {
      var Hx, Kx, rx;
      for ((Hx = Ex.indexOf(".")) > -1 && (Ex = Ex.replace(".", "")), (Kx = Ex.search(/e/i)) > 0 ? (Hx < 0 && (Hx = Kx), Hx += +Ex.slice(Kx + 1), Ex = Ex.substring(0, Kx)) : Hx < 0 && (Hx = Ex.length), Kx = 0; 48 === Ex.charCodeAt(Kx);) ++Kx;
      for (rx = Ex.length; 48 === Ex.charCodeAt(rx - 1);) --rx;
      if (Ex = Ex.slice(Kx, rx)) {
        if (rx -= Kx, Hx = Hx - Kx - 1, xx.e = Mv(Hx / 7), xx.d = [], Kx = (Hx + 1) % 7, Hx < 0 && (Kx += 7), Kx < rx) {
          for (Kx && xx.d.push(+Ex.slice(0, Kx)), rx -= 7; Kx < rx;) xx.d.push(+Ex.slice(Kx, Kx += 7));
          Kx = 7 - (Ex = Ex.slice(Kx)).length
        } else Kx -= rx;
        for (; Kx--;) Ex += "0";
        if (xx.d.push(+Ex), lv && (xx.e > Ov || xx.e < -Ov)) throw Error(kv + Hx)
      } else xx.s = 0, xx.e = 0, xx.d = [0];
      return xx
    }

    function vB(xx, Ex, Hx) {
      var Kx, rx, vx, Bx, ox, fx, cx, Tx, px = xx.d;
      for (Bx = 1, vx = px[0]; vx >= 10; vx /= 10) Bx++;
      if ((Kx = Ex - Bx) < 0) Kx += 7, rx = Ex, cx = px[Tx = 0];
      else {
        if ((Tx = Math.ceil((Kx + 1) / 7)) >= (vx = px.length)) return xx;
        for (cx = vx = px[Tx], Bx = 1; vx >= 10; vx /= 10) Bx++;
        rx = (Kx %= 7) - 7 + Bx
      }
      if (void 0 !== Hx && (ox = cx / (vx = Jv(10, Bx - rx - 1)) % 10 | 0, fx = Ex < 0 || void 0 !== px[Tx + 1] || cx % vx, fx = Hx < 4 ? (ox || fx) && (0 == Hx || Hx == (xx.s < 0 ? 3 : 2)) : ox > 5 || 5 == ox && (4 == Hx || fx || 6 == Hx && (Kx > 0 ? rx > 0 ? cx / Jv(10, Bx - rx) : 0 : px[Tx - 1]) % 10 & 1 || Hx == (xx.s < 0 ? 8 : 7))), Ex < 1 || !px[0]) return fx ? (vx = xB(xx), px.length = 1, Ex = Ex - vx - 1, px[0] = Jv(10, (7 - Ex % 7) % 7), xx.e = Mv(-Ex / 7) || 0) : (px.length = 1, px[0] = xx.e = xx.s = 0), xx;
      if (0 == Kx ? (px.length = Tx, vx = 1, Tx--) : (px.length = Tx + 1, vx = Jv(10, 7 - Kx), px[Tx] = rx > 0 ? (cx / Jv(10, Bx - rx) % Jv(10, rx) | 0) * vx : 0), fx)
        for (;;) {
          if (0 == Tx) {
            (px[0] += vx) == mv && (px[0] = 1, ++xx.e);
            break
          }
          if (px[Tx] += vx, px[Tx] != mv) break;
          px[Tx--] = 0, vx = 1
        }
      for (Kx = px.length; 0 === px[--Kx];) px.pop();
      if (lv && (xx.e > Ov || xx.e < -Ov)) throw Error(kv + xB(xx));
      return xx
    }

    function BB(xx, Ex) {
      var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx = xx.constructor,
        Px = hx.precision;
      if (!xx.s || !Ex.s) return Ex.s ? Ex.s = -Ex.s : Ex = new hx(xx), lv ? vB(Ex, Px) : Ex;
      if (fx = xx.d, px = Ex.d, Kx = Ex.e, cx = xx.e, fx = fx.slice(), Bx = cx - Kx) {
        for ((Tx = Bx < 0) ? (Hx = fx, Bx = -Bx, ox = px.length) : (Hx = px, Kx = cx, ox = fx.length), Bx > (rx = Math.max(Math.ceil(Px / 7), ox) + 2) && (Bx = rx, Hx.length = 1), Hx.reverse(), rx = Bx; rx--;) Hx.push(0);
        Hx.reverse()
      } else {
        for ((Tx = (rx = fx.length) < (ox = px.length)) && (ox = rx), rx = 0; rx < ox; rx++)
          if (fx[rx] != px[rx]) {
            Tx = fx[rx] < px[rx];
            break
          } Bx = 0
      }
      for (Tx && (Hx = fx, fx = px, px = Hx, Ex.s = -Ex.s), ox = fx.length, rx = px.length - ox; rx > 0; --rx) fx[ox++] = 0;
      for (rx = px.length; rx > Bx;) {
        if (fx[--rx] < px[rx]) {
          for (vx = rx; vx && 0 === fx[--vx];) fx[vx] = mv - 1;
          --fx[vx], fx[rx] += mv
        }
        fx[rx] -= px[rx]
      }
      for (; 0 === fx[--ox];) fx.pop();
      for (; 0 === fx[0]; fx.shift()) --Kx;
      return fx[0] ? (Ex.d = fx, Ex.e = Kx, lv ? vB(Ex, Px) : Ex) : new hx(0)
    }

    function oB(xx, Ex, Hx) {
      var Kx, rx = xB(xx),
        vx = Nv(xx.d),
        Bx = vx.length;
      return Ex ? (Hx && (Kx = Hx - Bx) > 0 ? vx = vx.charAt(0) + "." + vx.slice(1) + HB(Kx) : Bx > 1 && (vx = vx.charAt(0) + "." + vx.slice(1)), vx = vx + (rx < 0 ? "e" : "e+") + rx) : rx < 0 ? (vx = "0." + HB(-rx - 1) + vx, Hx && (Kx = Hx - Bx) > 0 && (vx += HB(Kx))) : rx >= Bx ? (vx += HB(rx + 1 - Bx), Hx && (Kx = Hx - rx - 1) > 0 && (vx = vx + "." + HB(Kx))) : ((Kx = rx + 1) < Bx && (vx = vx.slice(0, Kx) + "." + vx.slice(Kx)), Hx && (Kx = Hx - Bx) > 0 && (rx + 1 === Bx && (vx += "."), vx += HB(Kx))), xx.s < 0 ? "-" + vx : vx
    }

    function fB(xx, Ex) {
      if (xx.length > Ex) return xx.length = Ex, !0
    }

    function cB(xx) {
      if (!xx || "object" !== typeof xx) throw Error(yv + "Object expected");
      var Ex, Hx, Kx, rx = ["precision", 1, Iv, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Ex = 0; Ex < rx.length; Ex += 3)
        if (void 0 !== (Kx = xx[Hx = rx[Ex]])) {
          if (!(Mv(Kx) === Kx && Kx >= rx[Ex + 1] && Kx <= rx[Ex + 2])) throw Error(Uv + Hx + ": " + Kx);
          this[Hx] = Kx
        } if (void 0 !== (Kx = xx[Hx = "LN10"])) {
        if (Kx != Math.LN10) throw Error(Uv + Hx + ": " + Kx);
        this[Hx] = new this(Kx)
      }
      return this
    }
    var TB = function xx(Ex) {
      var Hx, Kx, rx;

      function vx(xx) {
        var Ex = this;
        if (!(Ex instanceof vx)) return new vx(xx);
        if (Ex.constructor = vx, xx instanceof vx) return Ex.s = xx.s, Ex.e = xx.e, void(Ex.d = (xx = xx.d) ? xx.slice() : xx);
        if ("number" === typeof xx) {
          if (0 * xx !== 0) throw Error(Uv + xx);
          if (xx > 0) Ex.s = 1;
          else {
            if (!(xx < 0)) return Ex.s = 0, Ex.e = 0, void(Ex.d = [0]);
            xx = -xx, Ex.s = -1
          }
          return xx === ~~xx && xx < 1e7 ? (Ex.e = 0, void(Ex.d = [xx])) : rB(Ex, xx.toString())
        }
        if ("string" !== typeof xx) throw Error(Uv + xx);
        if (45 === xx.charCodeAt(0) ? (xx = xx.slice(1), Ex.s = -1) : Ex.s = 1, !ev.test(xx)) throw Error(Uv + xx);
        rB(Ex, xx)
      }
      if (vx.prototype = Wv, vx.ROUND_UP = 0, vx.ROUND_DOWN = 1, vx.ROUND_CEIL = 2, vx.ROUND_FLOOR = 3, vx.ROUND_HALF_UP = 4, vx.ROUND_HALF_DOWN = 5, vx.ROUND_HALF_EVEN = 6, vx.ROUND_HALF_CEIL = 7, vx.ROUND_HALF_FLOOR = 8, vx.clone = xx, vx.config = vx.set = cB, void 0 === Ex && (Ex = {}), Ex)
        for (rx = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Hx = 0; Hx < rx.length;) Ex.hasOwnProperty(Kx = rx[Hx++]) || (Ex[Kx] = this[Kx]);
      return vx.config(Ex), vx
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Vv = new TB(1);
    var pB, hB = TB;
    ! function(xx) {
      xx.AED = "aed", xx.AFN = "afn", xx.ALL = "all", xx.AMD = "amd", xx.ANG = "ang", xx.AOA = "aoa", xx.ARS = "ars", xx.AUD = "aud", xx.AWG = "awg", xx.AZN = "azn", xx.BAM = "bam", xx.BBD = "bbd", xx.BDT = "bdt", xx.BGN = "bgn", xx.BHD = "bhd", xx.BIF = "bif", xx.BMD = "bmd", xx.BND = "bnd", xx.BOB = "bob", xx.BOV = "bov", xx.BRL = "brl", xx.BSD = "bsd", xx.BTN = "btn", xx.BWP = "bwp", xx.BYN = "byn", xx.BYR = "byr", xx.BZD = "bzd", xx.CAD = "cad", xx.CDF = "cdf", xx.CHE = "che", xx.CHF = "chf", xx.CHW = "chw", xx.CLF = "clf", xx.CLP = "clp", xx.CNY = "cny", xx.COP = "cop", xx.COU = "cou", xx.CRC = "crc", xx.CUC = "cuc", xx.CUP = "cup", xx.CVE = "cve", xx.CZK = "czk", xx.DJF = "djf", xx.DKK = "dkk", xx.DOP = "dop", xx.DZD = "dzd", xx.EGP = "egp", xx.ERN = "ern", xx.ETB = "etb", xx.EUR = "eur", xx.FJD = "fjd", xx.FKP = "fkp", xx.GBP = "gbp", xx.GEL = "gel", xx.GHS = "ghs", xx.GIP = "gip", xx.GMD = "gmd", xx.GNF = "gnf", xx.GTQ = "gtq", xx.GYD = "gyd", xx.HKD = "hkd", xx.HNL = "hnl", xx.HRK = "hrk", xx.HTG = "htg", xx.HUF = "huf", xx.IDR = "idr", xx.ILS = "ils", xx.INR = "inr", xx.IQD = "iqd", xx.IRR = "irr", xx.ISK = "isk", xx.JMD = "jmd", xx.JOD = "jod", xx.JPY = "jpy", xx.KES = "kes", xx.KGS = "kgs", xx.KHR = "khr", xx.KMF = "kmf", xx.KPW = "kpw", xx.KRW = "krw", xx.KWD = "kwd", xx.KYD = "kyd", xx.KZT = "kzt", xx.LAK = "lak", xx.LBP = "lbp", xx.LKR = "lkr", xx.LRD = "lrd", xx.LSL = "lsl", xx.LTL = "ltl", xx.LVL = "lvl", xx.LYD = "lyd", xx.MAD = "mad", xx.MDL = "mdl", xx.MGA = "mga", xx.MKD = "mkd", xx.MMK = "mmk", xx.MNT = "mnt", xx.MOP = "mop", xx.MRO = "mro", xx.MUR = "mur", xx.MVR = "mvr", xx.MWK = "mwk", xx.MXN = "mxn", xx.MXV = "mxv", xx.MYR = "myr", xx.MZN = "mzn", xx.NAD = "nad", xx.NGN = "ngn", xx.NIO = "nio", xx.NOK = "nok", xx.NPR = "npr", xx.NZD = "nzd", xx.OMR = "omr", xx.PAB = "pab", xx.PEN = "pen", xx.PGK = "pgk", xx.PHP = "php", xx.PKR = "pkr", xx.PLN = "pln", xx.PYG = "pyg", xx.QAR = "qar", xx.RON = "ron", xx.RSD = "rsd", xx.RUB = "rub", xx.RWF = "rwf", xx.SAR = "sar", xx.SBD = "sbd", xx.SCR = "scr", xx.SDG = "sdg", xx.SEK = "sek", xx.SGD = "sgd", xx.SHP = "shp", xx.SLL = "sll", xx.SOS = "sos", xx.SRD = "srd", xx.SSP = "ssp", xx.STD = "std", xx.SVC = "svc", xx.SYP = "syp", xx.SZL = "szl", xx.THB = "thb", xx.TJS = "tjs", xx.TMT = "tmt", xx.TND = "tnd", xx.TOP = "top", xx.TRY = "try", xx.TTD = "ttd", xx.TWD = "twd", xx.TZS = "tzs", xx.UAH = "uah", xx.UGX = "ugx", xx.USD = "usd", xx.USN = "usn", xx.USS = "uss", xx.UYI = "uyi", xx.UYU = "uyu", xx.UZS = "uzs", xx.VEF = "vef", xx.VND = "vnd", xx.VUV = "vuv", xx.WST = "wst", xx.XAF = "xaf", xx.XAG = "xag", xx.XAU = "xau", xx.XBA = "xba", xx.XBB = "xbb", xx.XBC = "xbc", xx.XBD = "xbd", xx.XCD = "xcd", xx.XDR = "xdr", xx.XFU = "xfu", xx.XOF = "xof", xx.XPD = "xpd", xx.XPF = "xpf", xx.XPT = "xpt", xx.XSU = "xsu", xx.XTS = "xts", xx.XUA = "xua", xx.YER = "yer", xx.ZAR = "zar", xx.ZMW = "zmw", xx.ZWL = "zwl"
    }(pB || (pB = {}));
    const PB = {
      [pB.AED]: 2,
      [pB.AFN]: 2,
      [pB.ALL]: 2,
      [pB.AMD]: 2,
      [pB.ANG]: 2,
      [pB.AOA]: 2,
      [pB.ARS]: 2,
      [pB.AUD]: 2,
      [pB.AWG]: 2,
      [pB.AZN]: 2,
      [pB.BAM]: 2,
      [pB.BBD]: 2,
      [pB.BDT]: 2,
      [pB.BGN]: 2,
      [pB.BHD]: 3,
      [pB.BIF]: 0,
      [pB.BMD]: 2,
      [pB.BND]: 2,
      [pB.BOB]: 2,
      [pB.BOV]: 2,
      [pB.BRL]: 2,
      [pB.BSD]: 2,
      [pB.BTN]: 2,
      [pB.BWP]: 2,
      [pB.BYR]: 0,
      [pB.BYN]: 2,
      [pB.BZD]: 2,
      [pB.CAD]: 2,
      [pB.CDF]: 2,
      [pB.CHE]: 2,
      [pB.CHF]: 2,
      [pB.CHW]: 2,
      [pB.CLF]: 0,
      [pB.CLP]: 0,
      [pB.CNY]: 2,
      [pB.COP]: 2,
      [pB.COU]: 2,
      [pB.CRC]: 2,
      [pB.CUC]: 2,
      [pB.CUP]: 2,
      [pB.CVE]: 2,
      [pB.CZK]: 2,
      [pB.DJF]: 0,
      [pB.DKK]: 2,
      [pB.DOP]: 2,
      [pB.DZD]: 2,
      [pB.EGP]: 2,
      [pB.ERN]: 2,
      [pB.ETB]: 2,
      [pB.EUR]: 2,
      [pB.FJD]: 2,
      [pB.FKP]: 2,
      [pB.GBP]: 2,
      [pB.GEL]: 2,
      [pB.GHS]: 2,
      [pB.GIP]: 2,
      [pB.GMD]: 2,
      [pB.GNF]: 0,
      [pB.GTQ]: 2,
      [pB.GYD]: 2,
      [pB.HKD]: 2,
      [pB.HNL]: 2,
      [pB.HRK]: 2,
      [pB.HTG]: 2,
      [pB.HUF]: 2,
      [pB.IDR]: 2,
      [pB.ILS]: 2,
      [pB.INR]: 2,
      [pB.IQD]: 3,
      [pB.IRR]: 2,
      [pB.ISK]: 0,
      [pB.JMD]: 2,
      [pB.JOD]: 3,
      [pB.JPY]: 0,
      [pB.KES]: 2,
      [pB.KGS]: 2,
      [pB.KHR]: 2,
      [pB.KMF]: 0,
      [pB.KPW]: 2,
      [pB.KRW]: 0,
      [pB.KWD]: 3,
      [pB.KYD]: 2,
      [pB.KZT]: 2,
      [pB.LAK]: 2,
      [pB.LBP]: 2,
      [pB.LKR]: 2,
      [pB.LRD]: 2,
      [pB.LSL]: 2,
      [pB.LTL]: 2,
      [pB.LVL]: 2,
      [pB.LYD]: 3,
      [pB.MAD]: 2,
      [pB.MDL]: 2,
      [pB.MGA]: 2,
      [pB.MKD]: 2,
      [pB.MMK]: 2,
      [pB.MNT]: 2,
      [pB.MOP]: 2,
      [pB.MRO]: 2,
      [pB.MUR]: 2,
      [pB.MVR]: 2,
      [pB.MWK]: 2,
      [pB.MXN]: 2,
      [pB.MXV]: 2,
      [pB.MYR]: 2,
      [pB.MZN]: 2,
      [pB.NAD]: 2,
      [pB.NGN]: 2,
      [pB.NIO]: 2,
      [pB.NOK]: 2,
      [pB.NPR]: 2,
      [pB.NZD]: 2,
      [pB.OMR]: 3,
      [pB.PAB]: 2,
      [pB.PEN]: 2,
      [pB.PGK]: 2,
      [pB.PHP]: 2,
      [pB.PKR]: 2,
      [pB.PLN]: 2,
      [pB.PYG]: 0,
      [pB.QAR]: 2,
      [pB.RON]: 2,
      [pB.RSD]: 2,
      [pB.RUB]: 2,
      [pB.RWF]: 0,
      [pB.SAR]: 2,
      [pB.SBD]: 2,
      [pB.SCR]: 2,
      [pB.SDG]: 2,
      [pB.SEK]: 2,
      [pB.SGD]: 2,
      [pB.SHP]: 2,
      [pB.SLL]: 2,
      [pB.SOS]: 2,
      [pB.SRD]: 2,
      [pB.SSP]: 2,
      [pB.STD]: 2,
      [pB.SVC]: 2,
      [pB.SYP]: 2,
      [pB.SZL]: 2,
      [pB.THB]: 2,
      [pB.TJS]: 2,
      [pB.TMT]: 2,
      [pB.TND]: 3,
      [pB.TOP]: 2,
      [pB.TRY]: 2,
      [pB.TTD]: 2,
      [pB.TWD]: 2,
      [pB.TZS]: 2,
      [pB.UAH]: 2,
      [pB.UGX]: 0,
      [pB.USD]: 2,
      [pB.USN]: 2,
      [pB.USS]: 2,
      [pB.UYI]: 0,
      [pB.UYU]: 2,
      [pB.UZS]: 2,
      [pB.VEF]: 2,
      [pB.VND]: 0,
      [pB.VUV]: 0,
      [pB.WST]: 2,
      [pB.XAF]: 0,
      [pB.XAG]: 0,
      [pB.XAU]: 0,
      [pB.XBA]: 0,
      [pB.XBB]: 0,
      [pB.XBC]: 0,
      [pB.XBD]: 0,
      [pB.XCD]: 2,
      [pB.XDR]: 0,
      [pB.XFU]: 0,
      [pB.XOF]: 0,
      [pB.XPD]: 0,
      [pB.XPF]: 0,
      [pB.XPT]: 0,
      [pB.XSU]: 0,
      [pB.XTS]: 0,
      [pB.XUA]: 0,
      [pB.YER]: 2,
      [pB.ZAR]: 2,
      [pB.ZMW]: 2,
      [pB.ZWL]: 2
    };
    var ZB, jB = {
        formatPrice: function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Hx,
            currency: Kx
          } = xx;
          return Intl.NumberFormat(Ex, {
            style: "currency",
            currency: Kx
          }).format(function(xx, Ex) {
            const Hx = PB[Ex];
            if (null == Hx) return console.warn(`Unexpected currency ${Ex}`), xx;
            return new hB(xx).dividedBy(10 ** Hx).toNumber()
          }(Hx, Kx))
        }
      },
      YB = {
        exports: {}
      };
    ZB || (ZB = 1, function(xx, Ex) {
      var Hx = "__lodash_hash_undefined__",
        Kx = 9007199254740991,
        vx = "[object Arguments]",
        Bx = "[object Array]",
        ox = "[object Boolean]",
        fx = "[object Date]",
        cx = "[object Error]",
        Tx = "[object Function]",
        px = "[object Map]",
        hx = "[object Number]",
        Px = "[object Object]",
        Zx = "[object Promise]",
        jx = "[object RegExp]",
        Yx = "[object Set]",
        Sx = "[object String]",
        dx = "[object Symbol]",
        Gx = "[object WeakMap]",
        ux = "[object ArrayBuffer]",
        ax = "[object DataView]",
        Rx = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        tx = /^\w*$/,
        Ax = /^\./,
        bx = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Qx = /\\(\\)?/g,
        nx = /^\[object .+?Constructor\]$/,
        wx = /^(?:0|[1-9]\d*)$/,
        Dx = {};
      Dx["[object Float32Array]"] = Dx["[object Float64Array]"] = Dx["[object Int8Array]"] = Dx["[object Int16Array]"] = Dx["[object Int32Array]"] = Dx["[object Uint8Array]"] = Dx["[object Uint8ClampedArray]"] = Dx["[object Uint16Array]"] = Dx["[object Uint32Array]"] = !0, Dx[vx] = Dx[Bx] = Dx[ux] = Dx[ox] = Dx[ax] = Dx[fx] = Dx[cx] = Dx[Tx] = Dx[px] = Dx[hx] = Dx[Px] = Dx[jx] = Dx[Yx] = Dx[Sx] = Dx[Gx] = !1;
      var Fx = "object" == typeof rx && rx && rx.Object === Object && rx,
        Xx = "object" == typeof self && self && self.Object === Object && self,
        qx = Fx || Xx || Function("return this")(),
        gx = Ex && !Ex.nodeType && Ex,
        Vx = gx && xx && !xx.nodeType && xx,
        Ix = Vx && Vx.exports === gx && Fx.process,
        lx = function() {
          try {
            return Ix && Ix.binding("util")
          } catch (xx) {}
        }(),
        yx = lx && lx.isTypedArray;

      function Ux(xx, Ex) {
        for (var Hx = -1, Kx = xx ? xx.length : 0; ++Hx < Kx && !1 !== Ex(xx[Hx], Hx, xx););
        return xx
      }

      function kx(xx, Ex) {
        for (var Hx = -1, Kx = xx ? xx.length : 0; ++Hx < Kx;)
          if (Ex(xx[Hx], Hx, xx)) return !0;
        return !1
      }

      function Mx(xx) {
        var Ex = !1;
        if (null != xx && "function" != typeof xx.toString) try {
          Ex = !!(xx + "")
        } catch (Hx) {}
        return Ex
      }

      function Jx(xx) {
        var Ex = -1,
          Hx = Array(xx.size);
        return xx.forEach((function(xx, Kx) {
          Hx[++Ex] = [Kx, xx]
        })), Hx
      }

      function ex(xx, Ex) {
        return function(Hx) {
          return xx(Ex(Hx))
        }
      }

      function mx(xx) {
        var Ex = -1,
          Hx = Array(xx.size);
        return xx.forEach((function(xx) {
          Hx[++Ex] = xx
        })), Hx
      }
      var Lx = Array.prototype,
        Ox = Function.prototype,
        Wx = Object.prototype,
        ix = qx["__core-js_shared__"],
        zx = function() {
          var xx = /[^.]+$/.exec(ix && ix.keys && ix.keys.IE_PROTO || "");
          return xx ? "Symbol(src)_1." + xx : ""
        }(),
        Nx = Ox.toString,
        Cx = Wx.hasOwnProperty,
        sx = Wx.toString,
        xE = RegExp("^" + Nx.call(Cx).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        EE = qx.Symbol,
        HE = qx.Uint8Array,
        KE = ex(Object.getPrototypeOf, Object),
        rE = Object.create,
        vE = Wx.propertyIsEnumerable,
        BE = Lx.splice,
        oE = ex(Object.keys, Object),
        fE = ME(qx, "DataView"),
        cE = ME(qx, "Map"),
        TE = ME(qx, "Promise"),
        pE = ME(qx, "Set"),
        hE = ME(qx, "WeakMap"),
        PE = ME(Object, "create"),
        ZE = zE(fE),
        jE = zE(cE),
        YE = zE(TE),
        SE = zE(pE),
        dE = zE(hE),
        GE = EE ? EE.prototype : void 0,
        uE = GE ? GE.valueOf : void 0,
        aE = GE ? GE.toString : void 0;

      function RE(xx) {
        var Ex = -1,
          Hx = xx ? xx.length : 0;
        for (this.clear(); ++Ex < Hx;) {
          var Kx = xx[Ex];
          this.set(Kx[0], Kx[1])
        }
      }

      function tE(xx) {
        var Ex = -1,
          Hx = xx ? xx.length : 0;
        for (this.clear(); ++Ex < Hx;) {
          var Kx = xx[Ex];
          this.set(Kx[0], Kx[1])
        }
      }

      function AE(xx) {
        var Ex = -1,
          Hx = xx ? xx.length : 0;
        for (this.clear(); ++Ex < Hx;) {
          var Kx = xx[Ex];
          this.set(Kx[0], Kx[1])
        }
      }

      function bE(xx) {
        var Ex = -1,
          Hx = xx ? xx.length : 0;
        for (this.__data__ = new AE; ++Ex < Hx;) this.add(xx[Ex])
      }

      function QE(xx) {
        this.__data__ = new tE(xx)
      }

      function nE(xx, Ex) {
        var Hx = xH(xx) || sE(xx) ? function(xx, Ex) {
            for (var Hx = -1, Kx = Array(xx); ++Hx < xx;) Kx[Hx] = Ex(Hx);
            return Kx
          }(xx.length, String) : [],
          Kx = Hx.length,
          rx = !!Kx;
        for (var vx in xx) !Cx.call(xx, vx) || rx && ("length" == vx || eE(vx, Kx)) || Hx.push(vx);
        return Hx
      }

      function wE(xx, Ex) {
        for (var Hx = xx.length; Hx--;)
          if (CE(xx[Hx][0], Ex)) return Hx;
        return -1
      }
      RE.prototype.clear = function() {
        this.__data__ = PE ? PE(null) : {}
      }, RE.prototype.delete = function(xx) {
        return this.has(xx) && delete this.__data__[xx]
      }, RE.prototype.get = function(xx) {
        var Ex = this.__data__;
        if (PE) {
          var Kx = Ex[xx];
          return Kx === Hx ? void 0 : Kx
        }
        return Cx.call(Ex, xx) ? Ex[xx] : void 0
      }, RE.prototype.has = function(xx) {
        var Ex = this.__data__;
        return PE ? void 0 !== Ex[xx] : Cx.call(Ex, xx)
      }, RE.prototype.set = function(xx, Ex) {
        return this.__data__[xx] = PE && void 0 === Ex ? Hx : Ex, this
      }, tE.prototype.clear = function() {
        this.__data__ = []
      }, tE.prototype.delete = function(xx) {
        var Ex = this.__data__,
          Hx = wE(Ex, xx);
        return !(Hx < 0) && (Hx == Ex.length - 1 ? Ex.pop() : BE.call(Ex, Hx, 1), !0)
      }, tE.prototype.get = function(xx) {
        var Ex = this.__data__,
          Hx = wE(Ex, xx);
        return Hx < 0 ? void 0 : Ex[Hx][1]
      }, tE.prototype.has = function(xx) {
        return wE(this.__data__, xx) > -1
      }, tE.prototype.set = function(xx, Ex) {
        var Hx = this.__data__,
          Kx = wE(Hx, xx);
        return Kx < 0 ? Hx.push([xx, Ex]) : Hx[Kx][1] = Ex, this
      }, AE.prototype.clear = function() {
        this.__data__ = {
          hash: new RE,
          map: new(cE || tE),
          string: new RE
        }
      }, AE.prototype.delete = function(xx) {
        return kE(this, xx).delete(xx)
      }, AE.prototype.get = function(xx) {
        return kE(this, xx).get(xx)
      }, AE.prototype.has = function(xx) {
        return kE(this, xx).has(xx)
      }, AE.prototype.set = function(xx, Ex) {
        return kE(this, xx).set(xx, Ex), this
      }, bE.prototype.add = bE.prototype.push = function(xx) {
        return this.__data__.set(xx, Hx), this
      }, bE.prototype.has = function(xx) {
        return this.__data__.has(xx)
      }, QE.prototype.clear = function() {
        this.__data__ = new tE
      }, QE.prototype.delete = function(xx) {
        return this.__data__.delete(xx)
      }, QE.prototype.get = function(xx) {
        return this.__data__.get(xx)
      }, QE.prototype.has = function(xx) {
        return this.__data__.has(xx)
      }, QE.prototype.set = function(xx, Ex) {
        var Hx = this.__data__;
        if (Hx instanceof tE) {
          var Kx = Hx.__data__;
          if (!cE || Kx.length < 199) return Kx.push([xx, Ex]), this;
          Hx = this.__data__ = new AE(Kx)
        }
        return Hx.set(xx, Ex), this
      };
      var DE = function(xx, Ex, Hx) {
        for (var Kx = -1, rx = Object(xx), vx = Hx(xx), Bx = vx.length; Bx--;) {
          var ox = vx[++Kx];
          if (!1 === Ex(rx[ox], ox, rx)) break
        }
        return xx
      };

      function FE(xx, Ex) {
        return xx && DE(xx, Ex, cH)
      }

      function XE(xx, Ex) {
        for (var Hx = 0, Kx = (Ex = mE(Ex, xx) ? [Ex] : yE(Ex)).length; null != xx && Hx < Kx;) xx = xx[iE(Ex[Hx++])];
        return Hx && Hx == Kx ? xx : void 0
      }

      function qE(xx, Ex) {
        return null != xx && Ex in Object(xx)
      }

      function gE(xx, Ex, Hx, Kx, rx) {
        return xx === Ex || (null == xx || null == Ex || !rH(xx) && !vH(Ex) ? xx !== xx && Ex !== Ex : function(xx, Ex, Hx, Kx, rx, Tx) {
          var Zx = xH(xx),
            Gx = xH(Ex),
            Rx = Bx,
            tx = Bx;
          Zx || (Rx = (Rx = JE(xx)) == vx ? Px : Rx), Gx || (tx = (tx = JE(Ex)) == vx ? Px : tx);
          var Ax = Rx == Px && !Mx(xx),
            bx = tx == Px && !Mx(Ex),
            Qx = Rx == tx;
          if (Qx && !Ax) return Tx || (Tx = new QE), Zx || fH(xx) ? UE(xx, Ex, Hx, Kx, rx, Tx) : function(xx, Ex, Hx, Kx, rx, vx, Bx) {
            switch (Hx) {
              case ax:
                if (xx.byteLength != Ex.byteLength || xx.byteOffset != Ex.byteOffset) return !1;
                xx = xx.buffer, Ex = Ex.buffer;
              case ux:
                return !(xx.byteLength != Ex.byteLength || !Kx(new HE(xx), new HE(Ex)));
              case ox:
              case fx:
              case hx:
                return CE(+xx, +Ex);
              case cx:
                return xx.name == Ex.name && xx.message == Ex.message;
              case jx:
              case Sx:
                return xx == Ex + "";
              case px:
                var Tx = Jx;
              case Yx:
                var Px = 2 & vx;
                if (Tx || (Tx = mx), xx.size != Ex.size && !Px) return !1;
                var Zx = Bx.get(xx);
                if (Zx) return Zx == Ex;
                vx |= 1, Bx.set(xx, Ex);
                var Gx = UE(Tx(xx), Tx(Ex), Kx, rx, vx, Bx);
                return Bx.delete(xx), Gx;
              case dx:
                if (uE) return uE.call(xx) == uE.call(Ex)
            }
            return !1
          }(xx, Ex, Rx, Hx, Kx, rx, Tx);
          if (!(2 & rx)) {
            var nx = Ax && Cx.call(xx, "__wrapped__"),
              wx = bx && Cx.call(Ex, "__wrapped__");
            if (nx || wx) {
              var Dx = nx ? xx.value() : xx,
                Fx = wx ? Ex.value() : Ex;
              return Tx || (Tx = new QE), Hx(Dx, Fx, Kx, rx, Tx)
            }
          }
          return !!Qx && (Tx || (Tx = new QE), function(xx, Ex, Hx, Kx, rx, vx) {
            var Bx = 2 & rx,
              ox = cH(xx),
              fx = ox.length,
              cx = cH(Ex),
              Tx = cx.length;
            if (fx != Tx && !Bx) return !1;
            for (var px = fx; px--;) {
              var hx = ox[px];
              if (!(Bx ? hx in Ex : Cx.call(Ex, hx))) return !1
            }
            var Px = vx.get(xx);
            if (Px && vx.get(Ex)) return Px == Ex;
            var Zx = !0;
            vx.set(xx, Ex), vx.set(Ex, xx);
            for (var jx = Bx; ++px < fx;) {
              var Yx = xx[hx = ox[px]],
                Sx = Ex[hx];
              if (Kx) var dx = Bx ? Kx(Sx, Yx, hx, Ex, xx, vx) : Kx(Yx, Sx, hx, xx, Ex, vx);
              if (!(void 0 === dx ? Yx === Sx || Hx(Yx, Sx, Kx, rx, vx) : dx)) {
                Zx = !1;
                break
              }
              jx || (jx = "constructor" == hx)
            }
            if (Zx && !jx) {
              var Gx = xx.constructor,
                ux = Ex.constructor;
              Gx == ux || !("constructor" in xx) || !("constructor" in Ex) || "function" == typeof Gx && Gx instanceof Gx && "function" == typeof ux && ux instanceof ux || (Zx = !1)
            }
            return vx.delete(xx), vx.delete(Ex), Zx
          }(xx, Ex, Hx, Kx, rx, Tx))
        }(xx, Ex, gE, Hx, Kx, rx))
      }

      function VE(xx) {
        return !(!rH(xx) || (Ex = xx, zx && zx in Ex)) && (HH(xx) || Mx(xx) ? xE : nx).test(zE(xx));
        var Ex
      }

      function IE(xx) {
        return "function" == typeof xx ? xx : null == xx ? TH : "object" == typeof xx ? xH(xx) ? (Ex = xx[0], Hx = xx[1], mE(Ex) && LE(Hx) ? OE(iE(Ex), Hx) : function(xx) {
          var Kx = function(xx, Ex, Hx) {
            var Kx = null == xx ? void 0 : XE(xx, Ex);
            return void 0 === Kx ? Hx : Kx
          }(xx, Ex);
          return void 0 === Kx && Kx === Hx ? function(xx, Ex) {
            return null != xx && function(xx, Ex, Hx) {
              Ex = mE(Ex, xx) ? [Ex] : yE(Ex);
              for (var Kx, rx = -1, vx = Ex.length; ++rx < vx;) {
                var Bx = iE(Ex[rx]);
                if (!(Kx = null != xx && Hx(xx, Bx))) break;
                xx = xx[Bx]
              }
              return Kx || !!(vx = xx ? xx.length : 0) && KH(vx) && eE(Bx, vx) && (xH(xx) || sE(xx))
            }(xx, Ex, qE)
          }(xx, Ex) : gE(Hx, Kx, void 0, 3)
        }) : function(xx) {
          var Ex = function(xx) {
            for (var Ex = cH(xx), Hx = Ex.length; Hx--;) {
              var Kx = Ex[Hx],
                rx = xx[Kx];
              Ex[Hx] = [Kx, rx, LE(rx)]
            }
            return Ex
          }(xx);
          return 1 == Ex.length && Ex[0][2] ? OE(Ex[0][0], Ex[0][1]) : function(Hx) {
            return Hx === xx || function(xx, Ex, Hx, Kx) {
              var rx = Hx.length,
                vx = rx;
              if (null == xx) return !vx;
              for (xx = Object(xx); rx--;) {
                var Bx = Hx[rx];
                if (Bx[2] ? Bx[1] !== xx[Bx[0]] : !(Bx[0] in xx)) return !1
              }
              for (; ++rx < vx;) {
                var ox = (Bx = Hx[rx])[0],
                  fx = xx[ox],
                  cx = Bx[1];
                if (Bx[2]) {
                  if (void 0 === fx && !(ox in xx)) return !1
                } else if (!gE(cx, fx, Kx, 3, new QE)) return !1
              }
              return !0
            }(Hx, 0, Ex)
          }
        }(xx) : function(xx) {
          return mE(xx) ? (Ex = iE(xx), function(xx) {
            return null == xx ? void 0 : xx[Ex]
          }) : function(xx) {
            return function(Ex) {
              return XE(Ex, xx)
            }
          }(xx);
          var Ex
        }(xx);
        var Ex, Hx
      }

      function lE(xx) {
        if (! function(xx) {
            var Ex = xx && xx.constructor,
              Hx = "function" == typeof Ex && Ex.prototype || Wx;
            return xx === Hx
          }(xx)) return oE(xx);
        var Ex = [];
        for (var Hx in Object(xx)) Cx.call(xx, Hx) && "constructor" != Hx && Ex.push(Hx);
        return Ex
      }

      function yE(xx) {
        return xH(xx) ? xx : WE(xx)
      }

      function UE(xx, Ex, Hx, Kx, rx, vx) {
        var Bx = 2 & rx,
          ox = xx.length,
          fx = Ex.length;
        if (ox != fx && !(Bx && fx > ox)) return !1;
        var cx = vx.get(xx);
        if (cx && vx.get(Ex)) return cx == Ex;
        var Tx = -1,
          px = !0,
          hx = 1 & rx ? new bE : void 0;
        for (vx.set(xx, Ex), vx.set(Ex, xx); ++Tx < ox;) {
          var Px = xx[Tx],
            Zx = Ex[Tx];
          if (Kx) var jx = Bx ? Kx(Zx, Px, Tx, Ex, xx, vx) : Kx(Px, Zx, Tx, xx, Ex, vx);
          if (void 0 !== jx) {
            if (jx) continue;
            px = !1;
            break
          }
          if (hx) {
            if (!kx(Ex, (function(xx, Ex) {
                if (!hx.has(Ex) && (Px === xx || Hx(Px, xx, Kx, rx, vx))) return hx.add(Ex)
              }))) {
              px = !1;
              break
            }
          } else if (Px !== Zx && !Hx(Px, Zx, Kx, rx, vx)) {
            px = !1;
            break
          }
        }
        return vx.delete(xx), vx.delete(Ex), px
      }

      function kE(xx, Ex) {
        var Hx = xx.__data__;
        return function(xx) {
          var Ex = typeof xx;
          return "string" == Ex || "number" == Ex || "symbol" == Ex || "boolean" == Ex ? "__proto__" !== xx : null === xx
        }(Ex) ? Hx["string" == typeof Ex ? "string" : "hash"] : Hx.map
      }

      function ME(xx, Ex) {
        var Hx = function(xx, Ex) {
          return null == xx ? void 0 : xx[Ex]
        }(xx, Ex);
        return VE(Hx) ? Hx : void 0
      }
      var JE = function(xx) {
        return sx.call(xx)
      };

      function eE(xx, Ex) {
        return !!(Ex = null == Ex ? Kx : Ex) && ("number" == typeof xx || wx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Ex
      }

      function mE(xx, Ex) {
        if (xH(xx)) return !1;
        var Hx = typeof xx;
        return !("number" != Hx && "symbol" != Hx && "boolean" != Hx && null != xx && !BH(xx)) || tx.test(xx) || !Rx.test(xx) || null != Ex && xx in Object(Ex)
      }

      function LE(xx) {
        return xx === xx && !rH(xx)
      }

      function OE(xx, Ex) {
        return function(Hx) {
          return null != Hx && Hx[xx] === Ex && (void 0 !== Ex || xx in Object(Hx))
        }
      }(fE && JE(new fE(new ArrayBuffer(1))) != ax || cE && JE(new cE) != px || TE && JE(TE.resolve()) != Zx || pE && JE(new pE) != Yx || hE && JE(new hE) != Gx) && (JE = function(xx) {
        var Ex = sx.call(xx),
          Hx = Ex == Px ? xx.constructor : void 0,
          Kx = Hx ? zE(Hx) : void 0;
        if (Kx) switch (Kx) {
          case ZE:
            return ax;
          case jE:
            return px;
          case YE:
            return Zx;
          case SE:
            return Yx;
          case dE:
            return Gx
        }
        return Ex
      });
      var WE = NE((function(xx) {
        var Ex;
        xx = null == (Ex = xx) ? "" : function(xx) {
          if ("string" == typeof xx) return xx;
          if (BH(xx)) return aE ? aE.call(xx) : "";
          var Ex = xx + "";
          return "0" == Ex && 1 / xx == -1 / 0 ? "-0" : Ex
        }(Ex);
        var Hx = [];
        return Ax.test(xx) && Hx.push(""), xx.replace(bx, (function(xx, Ex, Kx, rx) {
          Hx.push(Kx ? rx.replace(Qx, "$1") : Ex || xx)
        })), Hx
      }));

      function iE(xx) {
        if ("string" == typeof xx || BH(xx)) return xx;
        var Ex = xx + "";
        return "0" == Ex && 1 / xx == -1 / 0 ? "-0" : Ex
      }

      function zE(xx) {
        if (null != xx) {
          try {
            return Nx.call(xx)
          } catch (Ex) {}
          try {
            return xx + ""
          } catch (Ex) {}
        }
        return ""
      }

      function NE(xx, Ex) {
        if ("function" != typeof xx || Ex && "function" != typeof Ex) throw new TypeError("Expected a function");
        var Hx = function() {
          var Kx = arguments,
            rx = Ex ? Ex.apply(this, Kx) : Kx[0],
            vx = Hx.cache;
          if (vx.has(rx)) return vx.get(rx);
          var Bx = xx.apply(this, Kx);
          return Hx.cache = vx.set(rx, Bx), Bx
        };
        return Hx.cache = new(NE.Cache || AE), Hx
      }

      function CE(xx, Ex) {
        return xx === Ex || xx !== xx && Ex !== Ex
      }

      function sE(xx) {
        return function(xx) {
          return vH(xx) && EH(xx)
        }(xx) && Cx.call(xx, "callee") && (!vE.call(xx, "callee") || sx.call(xx) == vx)
      }
      NE.Cache = AE;
      var xH = Array.isArray;

      function EH(xx) {
        return null != xx && KH(xx.length) && !HH(xx)
      }

      function HH(xx) {
        var Ex = rH(xx) ? sx.call(xx) : "";
        return Ex == Tx || "[object GeneratorFunction]" == Ex
      }

      function KH(xx) {
        return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= Kx
      }

      function rH(xx) {
        var Ex = typeof xx;
        return !!xx && ("object" == Ex || "function" == Ex)
      }

      function vH(xx) {
        return !!xx && "object" == typeof xx
      }

      function BH(xx) {
        return "symbol" == typeof xx || vH(xx) && sx.call(xx) == dx
      }
      var oH, fH = yx ? (oH = yx, function(xx) {
        return oH(xx)
      }) : function(xx) {
        return vH(xx) && KH(xx.length) && !!Dx[sx.call(xx)]
      };

      function cH(xx) {
        return EH(xx) ? nE(xx) : lE(xx)
      }

      function TH(xx) {
        return xx
      }
      xx.exports = function(xx, Ex, Hx) {
        var Kx, rx = xH(xx) || fH(xx);
        if (Ex = IE(Ex), null == Hx)
          if (rx || rH(xx)) {
            var vx = xx.constructor;
            Hx = rx ? xH(xx) ? new vx : [] : HH(vx) && rH(Kx = KE(xx)) ? rE(Kx) : {}
          } else Hx = {};
        return (rx ? Ux : FE)(xx, (function(xx, Kx, rx) {
          return Ex(Hx, xx, Kx, rx)
        })), Hx
      }
    }(YB, YB.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: SB
    } = Kx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);