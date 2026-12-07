export const id = 172;
export const ids = [172];
export const modules = {
  8785: (xx, px, gx) => {
    gx.d(px, {
      d: () => JU,
      h: () => Ag,
      j: () => Ib,
      m: () => Eg
    });
    var Zx = {};
    gx.r(Zx), gx.d(Zx, {
      d: () => WZ,
      i: () => VZ,
      e: () => OZ,
      l: () => CZ,
      m: () => TZ,
      n: () => kP,
      r: () => XZ,
      o: () => yZ,
      v: () => wP,
      z: () => PP,
      A: () => aP,
      C: () => HZ,
      F: () => BZ,
      J: () => bP,
      L: () => zP,
      N: () => sP,
      S: () => eZ,
      R: () => QZ,
      W: () => fP,
      _: () => FP
    });
    var Px = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Ux(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }
    var bx, Fx = {
      exports: {}
    };
    var fx, zx, kx = (bx || (bx = 1, function(xx) {
        var px = Object.prototype.hasOwnProperty,
          gx = "~";

        function Zx() {}

        function Px(xx, px, gx) {
          this.bs = xx, this.context = px, this.once = gx || !1
        }

        function Ux(xx, px, Zx, Ux, bx) {
          if ("function" !== typeof Zx) throw new TypeError("The listener must be a function");
          var Fx = new Px(Zx, Ux || xx, bx),
            fx = gx ? gx + px : px;
          return xx._events[fx] ? xx._events[fx].bs ? xx._events[fx] = [xx._events[fx], Fx] : xx._events[fx].push(Fx) : (xx._events[fx] = Fx, xx._eventsCount++), xx
        }

        function bx(xx, px) {
          0 === --xx._eventsCount ? xx._events = new Zx : delete xx._events[px]
        }

        function Fx() {
          this._events = new Zx, this._eventsCount = 0
        }
        Object.create && (Zx.prototype = Object.create(null), (new Zx).__proto__ || (gx = !1)), Fx.prototype.eventNames = function() {
          var xx, Zx, Px = [];
          if (0 === this._eventsCount) return Px;
          for (Zx in xx = this._events) px.call(xx, Zx) && Px.push(gx ? Zx.slice(1) : Zx);
          return Object.getOwnPropertySymbols ? Px.concat(Object.getOwnPropertySymbols(xx)) : Px
        }, Fx.prototype.listeners = function(xx) {
          var px = gx ? gx + xx : xx,
            Zx = this._events[px];
          if (!Zx) return [];
          if (Zx.bs) return [Zx.bs];
          for (var Px = 0, Ux = Zx.length, bx = new Array(Ux); Px < Ux; Px++) bx[Px] = Zx[Px].bs;
          return bx
        }, Fx.prototype.listenerCount = function(xx) {
          var px = gx ? gx + xx : xx,
            Zx = this._events[px];
          return Zx ? Zx.bs ? 1 : Zx.length : 0
        }, Fx.prototype.emit = function(xx, px, Zx, Px, Ux, bx) {
          var Fx = gx ? gx + xx : xx;
          if (!this._events[Fx]) return !1;
          var fx, zx, kx = this._events[Fx],
            sx = arguments.length;
          if (kx.bs) {
            switch (kx.once && this.removeListener(xx, kx.bs, void 0, !0), sx) {
              case 1:
                return kx.bs.call(kx.context), !0;
              case 2:
                return kx.bs.call(kx.context, px), !0;
              case 3:
                return kx.bs.call(kx.context, px, Zx), !0;
              case 4:
                return kx.bs.call(kx.context, px, Zx, Px), !0;
              case 5:
                return kx.bs.call(kx.context, px, Zx, Px, Ux), !0;
              case 6:
                return kx.bs.call(kx.context, px, Zx, Px, Ux, bx), !0
            }
            for (zx = 1, fx = new Array(sx - 1); zx < sx; zx++) fx[zx - 1] = arguments[zx];
            kx.bs.apply(kx.context, fx)
          } else {
            var ax, wx = kx.length;
            for (zx = 0; zx < wx; zx++) switch (kx[zx].once && this.removeListener(xx, kx[zx].bs, void 0, !0), sx) {
              case 1:
                kx[zx].bs.call(kx[zx].context);
                break;
              case 2:
                kx[zx].bs.call(kx[zx].context, px);
                break;
              case 3:
                kx[zx].bs.call(kx[zx].context, px, Zx);
                break;
              case 4:
                kx[zx].bs.call(kx[zx].context, px, Zx, Px);
                break;
              default:
                if (!fx)
                  for (ax = 1, fx = new Array(sx - 1); ax < sx; ax++) fx[ax - 1] = arguments[ax];
                kx[zx].bs.apply(kx[zx].context, fx)
            }
          }
          return !0
        }, Fx.prototype.on = function(xx, px, gx) {
          return Ux(this, xx, px, gx, !1)
        }, Fx.prototype.once = function(xx, px, gx) {
          return Ux(this, xx, px, gx, !0)
        }, Fx.prototype.removeListener = function(xx, px, Zx, Px) {
          var Ux = gx ? gx + xx : xx;
          if (!this._events[Ux]) return this;
          if (!px) return bx(this, Ux), this;
          var Fx = this._events[Ux];
          if (Fx.bs) Fx.bs !== px || Px && !Fx.once || Zx && Fx.context !== Zx || bx(this, Ux);
          else {
            for (var fx = 0, zx = [], kx = Fx.length; fx < kx; fx++)(Fx[fx].bs !== px || Px && !Fx[fx].once || Zx && Fx[fx].context !== Zx) && zx.push(Fx[fx]);
            zx.length ? this._events[Ux] = 1 === zx.length ? zx[0] : zx : bx(this, Ux)
          }
          return this
        }, Fx.prototype.AI = function(xx) {
          var px;
          return xx ? (px = gx ? gx + xx : xx, this._events[px] && bx(this, px)) : (this._events = new Zx, this._eventsCount = 0), this
        }, Fx.prototype.off = Fx.prototype.removeListener, Fx.prototype.addListener = Fx.prototype.on, Fx.prefixed = gx, Fx.EventEmitter = Fx, xx.exports = Fx
      }(Fx)), Fx.exports),
      sx = Ux(kx);
    ! function(xx) {
      xx.assertEqual = xx => xx, xx.assertIs = function(xx) {}, xx.assertNever = function(xx) {
        throw new Error
      }, xx.arrayToEnum = xx => {
        const px = {};
        for (const gx of xx) px[gx] = gx;
        return px
      }, xx.getValidEnumValues = px => {
        const gx = xx.objectKeys(px).filter((xx => "number" !== typeof px[px[xx]])),
          Zx = {};
        for (const xx of gx) Zx[xx] = px[xx];
        return xx.objectValues(Zx)
      }, xx.objectValues = px => xx.objectKeys(px).map((function(xx) {
        return px[xx]
      })), xx.objectKeys = "function" === typeof Object.keys ? xx => Object.keys(xx) : xx => {
        const px = [];
        for (const gx in xx) Object.prototype.hasOwnProperty.call(xx, gx) && px.push(gx);
        return px
      }, xx.find = (xx, px) => {
        for (const gx of xx)
          if (px(gx)) return gx
      }, xx.isInteger = "function" === typeof Number.isInteger ? xx => Number.isInteger(xx) : xx => "number" === typeof xx && isFinite(xx) && Math.floor(xx) === xx, xx.joinValues = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return xx.map((xx => "string" === typeof xx ? `'${xx}'` : xx)).join(px)
      }, xx.jsonStringifyReplacer = (xx, px) => "bigint" === typeof px ? px.toString() : px
    }(fx || (fx = {})),
    function(xx) {
      xx.mergeShapes = (xx, px) => ({
        ...xx,
        ...px
      })
    }(zx || (zx = {}));
    const ax = fx.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      wx = xx => {
        switch (typeof xx) {
          case "undefined":
            return ax.undefined;
          case "string":
            return ax.string;
          case "number":
            return isNaN(xx) ? ax.nan : ax.number;
          case "boolean":
            return ax.boolean;
          case "function":
            return ax.function;
          case "bigint":
            return ax.bigint;
          case "symbol":
            return ax.symbol;
          case "object":
            return Array.isArray(xx) ? ax.array : null === xx ? ax.null : xx.then && "function" === typeof xx.then && xx.catch && "function" === typeof xx.catch ? ax.promise : "undefined" !== typeof Map && xx instanceof Map ? ax.map : "undefined" !== typeof Set && xx instanceof Set ? ax.set : "undefined" !== typeof Date && xx instanceof Date ? ax.date : ax.object;
          default:
            return ax.unknown
        }
      },
      Nx = fx.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class lx extends Error {
      constructor(xx) {
        var px;
        super(), px = this, this.issues = [], this.addIssue = xx => {
          this.issues = [...this.issues, xx]
        }, this.addIssues = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          px.issues = [...px.issues, ...xx]
        };
        const gx = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, gx) : this.__proto__ = gx, this.name = "ZodError", this.issues = xx
      }
      get errors() {
        return this.issues
      }
      format(xx) {
        const px = xx || function(xx) {
            return xx.message
          },
          gx = {
            _errors: []
          },
          Zx = xx => {
            for (const Px of xx.issues)
              if ("invalid_union" === Px.code) Px.unionErrors.map(Zx);
              else if ("invalid_return_type" === Px.code) Zx(Px.returnTypeError);
            else if ("invalid_arguments" === Px.code) Zx(Px.argumentsError);
            else if (0 === Px.path.length) gx._errors.push(px(Px));
            else {
              let xx = gx,
                Zx = 0;
              for (; Zx < Px.path.length;) {
                const gx = Px.path[Zx];
                Zx === Px.path.length - 1 ? (xx[gx] = xx[gx] || {
                  _errors: []
                }, xx[gx]._errors.push(px(Px))) : xx[gx] = xx[gx] || {
                  _errors: []
                }, xx = xx[gx], Zx++
              }
            }
          };
        return Zx(this), gx
      }
      static assert(xx) {
        if (!(xx instanceof lx)) throw new Error(`Not a ZodError: ${xx}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, fx.jsonStringifyReplacer, 2)
      }
      get ds() {
        return 0 === this.issues.length
      }
      flatten() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xx => xx.message;
        const px = {},
          gx = [];
        for (const Zx of this.issues) Zx.path.length > 0 ? (px[Zx.path[0]] = px[Zx.path[0]] || [], px[Zx.path[0]].push(xx(Zx))) : gx.push(xx(Zx));
        return {
          formErrors: gx,
          fieldErrors: px
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    lx.create = xx => new lx(xx);
    const Ix = (xx, px) => {
      let gx;
      switch (xx.code) {
        case Nx.invalid_type:
          gx = xx.received === ax.undefined ? "Required" : `Expected ${xx.expected}, received ${xx.received}`;
          break;
        case Nx.invalid_literal:
          gx = `Invalid literal value, expected ${JSON.stringify(xx.expected,fx.jsonStringifyReplacer)}`;
          break;
        case Nx.unrecognized_keys:
          gx = `Unrecognized key(s) in object: ${fx.joinValues(xx.keys,", ")}`;
          break;
        case Nx.invalid_union:
          gx = "Invalid input";
          break;
        case Nx.invalid_union_discriminator:
          gx = `Invalid discriminator value. Expected ${fx.joinValues(xx.options)}`;
          break;
        case Nx.invalid_enum_value:
          gx = `Invalid enum value. Expected ${fx.joinValues(xx.options)}, received '${xx.received}'`;
          break;
        case Nx.invalid_arguments:
          gx = "Invalid function arguments";
          break;
        case Nx.invalid_return_type:
          gx = "Invalid function return type";
          break;
        case Nx.invalid_date:
          gx = "Invalid date";
          break;
        case Nx.invalid_string:
          "object" === typeof xx.validation ? "includes" in xx.validation ? (gx = `Invalid input: must include "${xx.validation.includes}"`, "number" === typeof xx.validation.position && (gx = `${gx} at one or more positions greater than or equal to ${xx.validation.position}`)) : "startsWith" in xx.validation ? gx = `Invalid input: must start with "${xx.validation.startsWith}"` : "endsWith" in xx.validation ? gx = `Invalid input: must end with "${xx.validation.endsWith}"` : fx.assertNever(xx.validation) : gx = "regex" !== xx.validation ? `Invalid ${xx.validation}` : "Invalid";
          break;
        case Nx.too_small:
          gx = "array" === xx.type ? `Array must contain ${xx.exact?"exactly":xx.inclusive?"at least":"more than"} ${xx.minimum} element(s)` : "string" === xx.type ? `String must contain ${xx.exact?"exactly":xx.inclusive?"at least":"over"} ${xx.minimum} character(s)` : "number" === xx.type ? `Number must be ${xx.exact?"exactly equal to ":xx.inclusive?"greater than or equal to ":"greater than "}${xx.minimum}` : "date" === xx.type ? `Date must be ${xx.exact?"exactly equal to ":xx.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(xx.minimum))}` : "Invalid input";
          break;
        case Nx.too_big:
          gx = "array" === xx.type ? `Array must contain ${xx.exact?"exactly":xx.inclusive?"at most":"less than"} ${xx.maximum} element(s)` : "string" === xx.type ? `String must contain ${xx.exact?"exactly":xx.inclusive?"at most":"under"} ${xx.maximum} character(s)` : "number" === xx.type ? `Number must be ${xx.exact?"exactly":xx.inclusive?"less than or equal to":"less than"} ${xx.maximum}` : "bigint" === xx.type ? `BigInt must be ${xx.exact?"exactly":xx.inclusive?"less than or equal to":"less than"} ${xx.maximum}` : "date" === xx.type ? `Date must be ${xx.exact?"exactly":xx.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(xx.maximum))}` : "Invalid input";
          break;
        case Nx.custom:
          gx = "Invalid input";
          break;
        case Nx.invalid_intersection_types:
          gx = "Intersection results could not be merged";
          break;
        case Nx.not_multiple_of:
          gx = `Number must be a multiple of ${xx.multipleOf}`;
          break;
        case Nx.not_finite:
          gx = "Number must be finite";
          break;
        default:
          gx = px.defaultError, fx.assertNever(xx)
      }
      return {
        message: gx
      }
    };
    let cx = Ix;

    function vx() {
      return cx
    }
    const dx = xx => {
      const {
        data: px,
        path: gx,
        errorMaps: Zx,
        issueData: Px
      } = xx, Ux = [...gx, ...Px.path || []], bx = {
        ...Px,
        path: Ux
      };
      if (void 0 !== Px.message) return {
        ...Px,
        path: Ux,
        message: Px.message
      };
      let Fx = "";
      const fx = Zx.filter((xx => !!xx)).slice().reverse();
      for (const zx of fx) Fx = zx(bx, {
        data: px,
        defaultError: Fx
      }).message;
      return {
        ...Px,
        path: Ux,
        message: Fx
      }
    };

    function Yx(xx, px) {
      const gx = vx(),
        Zx = dx({
          issueData: px,
          data: xx.data,
          path: xx.path,
          errorMaps: [xx.common.contextualErrorMap, xx.schemaErrorMap, gx, gx === Ix ? void 0 : Ix].filter((xx => !!xx))
        });
      xx.common.issues.push(Zx)
    }
    class qx {
      constructor() {
        this.value = "valid"
      }
      AN() {
        "valid" === this.value && (this.value = "AN")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(xx, px) {
        const gx = [];
        for (const Zx of px) {
          if ("aborted" === Zx.status) return hx;
          "AN" === Zx.status && xx.AN(), gx.push(Zx.value)
        }
        return {
          status: xx.value,
          value: gx
        }
      }
      static async mergeObjectAsync(xx, px) {
        const gx = [];
        for (const Zx of px) {
          const xx = await Zx.key,
            px = await Zx.value;
          gx.push({
            key: xx,
            value: px
          })
        }
        return qx.mergeObjectSync(xx, gx)
      }
      static mergeObjectSync(xx, px) {
        const gx = {};
        for (const Zx of px) {
          const {
            key: px,
            value: Px
          } = Zx;
          if ("aborted" === px.status) return hx;
          if ("aborted" === Px.status) return hx;
          "AN" === px.status && xx.AN(), "AN" === Px.status && xx.AN(), "__proto__" === px.value || "undefined" === typeof Px.value && !Zx.alwaysSet || (gx[px.value] = Px.value)
        }
        return {
          status: xx.value,
          value: gx
        }
      }
    }
    const hx = Object.freeze({
        status: "aborted"
      }),
      nx = xx => ({
        status: "AN",
        value: xx
      }),
      ox = xx => ({
        status: "valid",
        value: xx
      }),
      Lx = xx => "aborted" === xx.status,
      Tx = xx => "AN" === xx.status,
      Cx = xx => "valid" === xx.status,
      Hx = xx => "undefined" !== typeof Promise && xx instanceof Promise;

    function Bx(xx, px, gx, Zx) {
      if ("function" === typeof px ? xx !== px || !Zx : !px.has(xx)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return px.get(xx)
    }

    function ex(xx, px, gx, Zx, Px) {
      if ("function" === typeof px ? xx !== px || !Px : !px.has(xx)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return px.set(xx, gx), gx
    }
    var Xx, yx, Dx;
    "function" === typeof SuppressedError && SuppressedError,
      function(xx) {
        xx.errToObj = xx => "string" === typeof xx ? {
          message: xx
        } : xx || {}, xx.toString = xx => "string" === typeof xx ? xx : null === xx || void 0 === xx ? void 0 : xx.message
      }(Xx || (Xx = {}));
    class Jx {
      constructor(xx, px, gx, Zx) {
        this._cachedPath = [], this.parent = xx, this.data = px, this._path = gx, this._key = Zx
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Qx = (xx, px) => {
      if (Cx(px)) return {
        success: !0,
        data: px.value
      };
      if (!xx.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const px = new lx(xx.common.issues);
          return this._error = px, this._error
        }
      }
    };

    function Kx(xx) {
      if (!xx) return {};
      const {
        errorMap: px,
        invalid_type_error: gx,
        required_error: Zx,
        description: Px
      } = xx;
      if (px && (gx || Zx)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (px) return {
        errorMap: px,
        description: Px
      };
      return {
        errorMap: (px, Px) => {
          var Ux, bx;
          const {
            message: Fx
          } = xx;
          return "invalid_enum_value" === px.code ? {
            message: null !== Fx && void 0 !== Fx ? Fx : Px.defaultError
          } : "undefined" === typeof Px.data ? {
            message: null !== (Ux = null !== Fx && void 0 !== Fx ? Fx : Zx) && void 0 !== Ux ? Ux : Px.defaultError
          } : "invalid_type" !== px.code ? {
            message: Px.defaultError
          } : {
            message: null !== (bx = null !== Fx && void 0 !== Fx ? Fx : gx) && void 0 !== bx ? bx : Px.defaultError
          }
        },
        description: Px
      }
    }
    class Wx {
      constructor(xx) {
        this.spa = this.safeParseAsync, this._def = xx, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(xx) {
        return wx(xx.data)
      }
      _getOrReturnCtx(xx, px) {
        return px || {
          common: xx.parent.common,
          data: xx.data,
          parsedType: wx(xx.data),
          schemaErrorMap: this._def.errorMap,
          path: xx.path,
          parent: xx.parent
        }
      }
      _processInputParams(xx) {
        return {
          status: new qx,
          ctx: {
            common: xx.parent.common,
            data: xx.data,
            parsedType: wx(xx.data),
            schemaErrorMap: this._def.errorMap,
            path: xx.path,
            parent: xx.parent
          }
        }
      }
      _parseSync(xx) {
        const px = this._parse(xx);
        if (Hx(px)) throw new Error("Synchronous parse encountered promise.");
        return px
      }
      _parseAsync(xx) {
        const px = this._parse(xx);
        return Promise.resolve(px)
      }
      parse(xx, px) {
        const gx = this.safeParse(xx, px);
        if (gx.success) return gx.data;
        throw gx.error
      }
      safeParse(xx, px) {
        var gx;
        const Zx = {
            common: {
              issues: [],
              async: null !== (gx = null === px || void 0 === px ? void 0 : px.async) && void 0 !== gx && gx,
              contextualErrorMap: null === px || void 0 === px ? void 0 : px.errorMap
            },
            path: (null === px || void 0 === px ? void 0 : px.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: xx,
            parsedType: wx(xx)
          },
          Px = this._parseSync({
            data: xx,
            path: Zx.path,
            parent: Zx
          });
        return Qx(Zx, Px)
      }
      async parseAsync(xx, px) {
        const gx = await this.safeParseAsync(xx, px);
        if (gx.success) return gx.data;
        throw gx.error
      }
      async safeParseAsync(xx, px) {
        const gx = {
            common: {
              issues: [],
              contextualErrorMap: null === px || void 0 === px ? void 0 : px.errorMap,
              async: !0
            },
            path: (null === px || void 0 === px ? void 0 : px.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: xx,
            parsedType: wx(xx)
          },
          Zx = this._parse({
            data: xx,
            path: gx.path,
            parent: gx
          }),
          Px = await (Hx(Zx) ? Zx : Promise.resolve(Zx));
        return Qx(gx, Px)
      }
      refine(xx, px) {
        const gx = xx => "string" === typeof px || "undefined" === typeof px ? {
          message: px
        } : "function" === typeof px ? px(xx) : px;
        return this._refinement(((px, Zx) => {
          const Px = xx(px),
            Ux = () => Zx.addIssue({
              code: Nx.custom,
              ...gx(px)
            });
          return "undefined" !== typeof Promise && Px instanceof Promise ? Px.then((xx => !!xx || (Ux(), !1))) : !!Px || (Ux(), !1)
        }))
      }
      refinement(xx, px) {
        return this._refinement(((gx, Zx) => !!xx(gx) || (Zx.addIssue("function" === typeof px ? px(gx, Zx) : px), !1)))
      }
      _refinement(xx) {
        return new Jp({
          schema: this,
          typeName: mp.ZodEffects,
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
        return Qp.create(this, this._def)
      }
      nullable() {
        return Kp.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return lp.create(this, this._def)
      }
      promise() {
        return Dp.create(this, this._def)
      }
      or(xx) {
        return vp.create([this, xx], this._def)
      }
      and(xx) {
        return hp.create(this, xx, this._def)
      }
      transform(xx) {
        return new Jp({
          ...Kx(this._def),
          schema: this,
          typeName: mp.ZodEffects,
          effect: {
            type: "transform",
            transform: xx
          }
        })
      }
      default (xx) {
        const px = "function" === typeof xx ? xx : () => xx;
        return new Wp({
          ...Kx(this._def),
          innerType: this,
          defaultValue: px,
          typeName: mp.ZodDefault
        })
      }
      brand() {
        return new Mp({
          typeName: mp.ZodBranded,
          type: this,
          ...Kx(this._def)
        })
      } catch (xx) {
        const px = "function" === typeof xx ? xx : () => xx;
        return new tp({
          ...Kx(this._def),
          innerType: this,
          catchValue: px,
          typeName: mp.ZodCatch
        })
      }
      describe(xx) {
        return new(0, this.constructor)({
          ...this._def,
          description: xx
        })
      }
      pipe(xx) {
        return Gp.create(this, xx)
      }
      readonly() {
        return Sp.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const tx = /^c[^\s-]{8,}$/i,
      Ox = /^[0-9a-z]+$/,
      Vx = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Mx = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Gx = /^[a-z0-9_-]{21}$/i,
      Sx = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      ux = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let ix;
    const rx = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      mx = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Ex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      jx = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Rx = new RegExp(`^${jx}$`);

    function Ax(xx) {
      let px = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return xx.precision ? px = `${px}\\.\\d{${xx.precision}}` : null == xx.precision && (px = `${px}(\\.\\d+)?`), px
    }

    function xp(xx) {
      let px = `${jx}T${Ax(xx)}`;
      const gx = [];
      return gx.push(xx.local ? "Z?" : "Z"), xx.offset && gx.push("([+-]\\d{2}:?\\d{2})"), px = `${px}(${gx.join("|")})`, new RegExp(`^${px}$`)
    }

    function pp(xx, px) {
      return !("v4" !== px && px || !rx.test(xx)) || !("v6" !== px && px || !mx.test(xx))
    }
    class gp extends Wx {
      _parse(xx) {
        this._def.coerce && (xx.data = String(xx.data));
        if (this._getType(xx) !== ax.string) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.string,
            received: px.parsedType
          }), hx
        }
        const px = new qx;
        let gx;
        for (const Px of this._def.checks)
          if ("min" === Px.kind) xx.data.length < Px.value && (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
            code: Nx.too_small,
            minimum: Px.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Px.message
          }), px.AN());
          else if ("max" === Px.kind) xx.data.length > Px.value && (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          code: Nx.too_big,
          maximum: Px.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Px.message
        }), px.AN());
        else if ("length" === Px.kind) {
          const Zx = xx.data.length > Px.value,
            Ux = xx.data.length < Px.value;
          (Zx || Ux) && (gx = this._getOrReturnCtx(xx, gx), Zx ? Yx(gx, {
            code: Nx.too_big,
            maximum: Px.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Px.message
          }) : Ux && Yx(gx, {
            code: Nx.too_small,
            minimum: Px.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Px.message
          }), px.AN())
        } else if ("email" === Px.kind) ux.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "email",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("emoji" === Px.kind) ix || (ix = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), ix.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "emoji",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("uuid" === Px.kind) Mx.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "uuid",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("nanoid" === Px.kind) Gx.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "nanoid",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("cuid" === Px.kind) tx.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "cuid",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("cuid2" === Px.kind) Ox.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "cuid2",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("ulid" === Px.kind) Vx.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "ulid",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN());
        else if ("url" === Px.kind) try {
          new URL(xx.data)
        } catch (Zx) {
          gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
            validation: "url",
            code: Nx.invalid_string,
            message: Px.message
          }), px.AN()
        } else if ("regex" === Px.kind) {
          Px.regex.lastIndex = 0;
          Px.regex.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
            validation: "regex",
            code: Nx.invalid_string,
            message: Px.message
          }), px.AN())
        } else if ("trim" === Px.kind) xx.data = xx.data.trim();
        else if ("includes" === Px.kind) xx.data.includes(Px.value, Px.position) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          code: Nx.invalid_string,
          validation: {
            includes: Px.value,
            position: Px.position
          },
          message: Px.message
        }), px.AN());
        else if ("toLowerCase" === Px.kind) xx.data = xx.data.toLowerCase();
        else if ("toUpperCase" === Px.kind) xx.data = xx.data.toUpperCase();
        else if ("startsWith" === Px.kind) xx.data.startsWith(Px.value) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          code: Nx.invalid_string,
          validation: {
            startsWith: Px.value
          },
          message: Px.message
        }), px.AN());
        else if ("endsWith" === Px.kind) xx.data.endsWith(Px.value) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          code: Nx.invalid_string,
          validation: {
            endsWith: Px.value
          },
          message: Px.message
        }), px.AN());
        else if ("datetime" === Px.kind) {
          xp(Px).test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
            code: Nx.invalid_string,
            validation: "datetime",
            message: Px.message
          }), px.AN())
        } else if ("date" === Px.kind) {
          Rx.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
            code: Nx.invalid_string,
            validation: "date",
            message: Px.message
          }), px.AN())
        } else if ("time" === Px.kind) {
          new RegExp(`^${Ax(Px)}$`).test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
            code: Nx.invalid_string,
            validation: "time",
            message: Px.message
          }), px.AN())
        } else "duration" === Px.kind ? Sx.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "duration",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN()) : "ip" === Px.kind ? pp(xx.data, Px.version) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "ip",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN()) : "base64" === Px.kind ? Ex.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          validation: "base64",
          code: Nx.invalid_string,
          message: Px.message
        }), px.AN()) : fx.assertNever(Px);
        return {
          status: px.value,
          value: xx.data
        }
      }
      _regex(xx, px, gx) {
        return this.refinement((px => xx.test(px)), {
          validation: px,
          code: Nx.invalid_string,
          ...Xx.errToObj(gx)
        })
      }
      _addCheck(xx) {
        return new gp({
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
        var px, gx;
        return "string" === typeof xx ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: xx
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === xx || void 0 === xx ? void 0 : xx.precision) ? null : null === xx || void 0 === xx ? void 0 : xx.precision,
          offset: null !== (px = null === xx || void 0 === xx ? void 0 : xx.offset) && void 0 !== px && px,
          local: null !== (gx = null === xx || void 0 === xx ? void 0 : xx.local) && void 0 !== gx && gx,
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
      regex(xx, px) {
        return this._addCheck({
          kind: "regex",
          regex: xx,
          ...Xx.errToObj(px)
        })
      }
      includes(xx, px) {
        return this._addCheck({
          kind: "includes",
          value: xx,
          position: null === px || void 0 === px ? void 0 : px.position,
          ...Xx.errToObj(null === px || void 0 === px ? void 0 : px.message)
        })
      }
      startsWith(xx, px) {
        return this._addCheck({
          kind: "startsWith",
          value: xx,
          ...Xx.errToObj(px)
        })
      }
      endsWith(xx, px) {
        return this._addCheck({
          kind: "endsWith",
          value: xx,
          ...Xx.errToObj(px)
        })
      }
      min(xx, px) {
        return this._addCheck({
          kind: "min",
          value: xx,
          ...Xx.errToObj(px)
        })
      }
      max(xx, px) {
        return this._addCheck({
          kind: "max",
          value: xx,
          ...Xx.errToObj(px)
        })
      }
      length(xx, px) {
        return this._addCheck({
          kind: "length",
          value: xx,
          ...Xx.errToObj(px)
        })
      }
      nonempty(xx) {
        return this.min(1, Xx.errToObj(xx))
      }
      trim() {
        return new gp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new gp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new gp({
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
        for (const px of this._def.checks) "min" === px.kind && (null === xx || px.value > xx) && (xx = px.value);
        return xx
      }
      get maxLength() {
        let xx = null;
        for (const px of this._def.checks) "max" === px.kind && (null === xx || px.value < xx) && (xx = px.value);
        return xx
      }
    }

    function Zp(xx, px) {
      const gx = (xx.toString().split(".")[1] || "").length,
        Zx = (px.toString().split(".")[1] || "").length,
        Px = gx > Zx ? gx : Zx;
      return parseInt(xx.toFixed(Px).replace(".", "")) % parseInt(px.toFixed(Px).replace(".", "")) / Math.pow(10, Px)
    }
    gp.create = xx => {
      var px;
      return new gp({
        checks: [],
        typeName: mp.ZodString,
        coerce: null !== (px = null === xx || void 0 === xx ? void 0 : xx.coerce) && void 0 !== px && px,
        ...Kx(xx)
      })
    };
    class Pp extends Wx {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(xx) {
        this._def.coerce && (xx.data = Number(xx.data));
        if (this._getType(xx) !== ax.number) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.number,
            received: px.parsedType
          }), hx
        }
        let px;
        const gx = new qx;
        for (const Zx of this._def.checks)
          if ("int" === Zx.kind) fx.isInteger(xx.data) || (px = this._getOrReturnCtx(xx, px), Yx(px, {
            code: Nx.invalid_type,
            expected: "integer",
            received: "float",
            message: Zx.message
          }), gx.AN());
          else if ("min" === Zx.kind) {
          (Zx.inclusive ? xx.data < Zx.value : xx.data <= Zx.value) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
            code: Nx.too_small,
            minimum: Zx.value,
            type: "number",
            inclusive: Zx.inclusive,
            exact: !1,
            message: Zx.message
          }), gx.AN())
        } else if ("max" === Zx.kind) {
          (Zx.inclusive ? xx.data > Zx.value : xx.data >= Zx.value) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
            code: Nx.too_big,
            maximum: Zx.value,
            type: "number",
            inclusive: Zx.inclusive,
            exact: !1,
            message: Zx.message
          }), gx.AN())
        } else "multipleOf" === Zx.kind ? 0 !== Zp(xx.data, Zx.value) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
          code: Nx.not_multiple_of,
          multipleOf: Zx.value,
          message: Zx.message
        }), gx.AN()) : "finite" === Zx.kind ? Number.isFinite(xx.data) || (px = this._getOrReturnCtx(xx, px), Yx(px, {
          code: Nx.not_finite,
          message: Zx.message
        }), gx.AN()) : fx.assertNever(Zx);
        return {
          status: gx.value,
          value: xx.data
        }
      }
      gte(xx, px) {
        return this.setLimit("min", xx, !0, Xx.toString(px))
      }
      gt(xx, px) {
        return this.setLimit("min", xx, !1, Xx.toString(px))
      }
      lte(xx, px) {
        return this.setLimit("max", xx, !0, Xx.toString(px))
      }
      lt(xx, px) {
        return this.setLimit("max", xx, !1, Xx.toString(px))
      }
      setLimit(xx, px, gx, Zx) {
        return new Pp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: xx,
            value: px,
            inclusive: gx,
            message: Xx.toString(Zx)
          }]
        })
      }
      _addCheck(xx) {
        return new Pp({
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
      multipleOf(xx, px) {
        return this._addCheck({
          kind: "multipleOf",
          value: xx,
          message: Xx.toString(px)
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
        for (const px of this._def.checks) "min" === px.kind && (null === xx || px.value > xx) && (xx = px.value);
        return xx
      }
      get maxValue() {
        let xx = null;
        for (const px of this._def.checks) "max" === px.kind && (null === xx || px.value < xx) && (xx = px.value);
        return xx
      }
      get isInt() {
        return !!this._def.checks.find((xx => "int" === xx.kind || "multipleOf" === xx.kind && fx.isInteger(xx.value)))
      }
      get isFinite() {
        let xx = null,
          px = null;
        for (const gx of this._def.checks) {
          if ("finite" === gx.kind || "int" === gx.kind || "multipleOf" === gx.kind) return !0;
          "min" === gx.kind ? (null === px || gx.value > px) && (px = gx.value) : "max" === gx.kind && (null === xx || gx.value < xx) && (xx = gx.value)
        }
        return Number.isFinite(px) && Number.isFinite(xx)
      }
    }
    Pp.create = xx => new Pp({
      checks: [],
      typeName: mp.ZodNumber,
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      ...Kx(xx)
    });
    class Up extends Wx {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(xx) {
        this._def.coerce && (xx.data = BigInt(xx.data));
        if (this._getType(xx) !== ax.bigint) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.bigint,
            received: px.parsedType
          }), hx
        }
        let px;
        const gx = new qx;
        for (const Zx of this._def.checks)
          if ("min" === Zx.kind) {
            (Zx.inclusive ? xx.data < Zx.value : xx.data <= Zx.value) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
              code: Nx.too_small,
              type: "bigint",
              minimum: Zx.value,
              inclusive: Zx.inclusive,
              message: Zx.message
            }), gx.AN())
          } else if ("max" === Zx.kind) {
          (Zx.inclusive ? xx.data > Zx.value : xx.data >= Zx.value) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
            code: Nx.too_big,
            type: "bigint",
            maximum: Zx.value,
            inclusive: Zx.inclusive,
            message: Zx.message
          }), gx.AN())
        } else "multipleOf" === Zx.kind ? xx.data % Zx.value !== BigInt(0) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
          code: Nx.not_multiple_of,
          multipleOf: Zx.value,
          message: Zx.message
        }), gx.AN()) : fx.assertNever(Zx);
        return {
          status: gx.value,
          value: xx.data
        }
      }
      gte(xx, px) {
        return this.setLimit("min", xx, !0, Xx.toString(px))
      }
      gt(xx, px) {
        return this.setLimit("min", xx, !1, Xx.toString(px))
      }
      lte(xx, px) {
        return this.setLimit("max", xx, !0, Xx.toString(px))
      }
      lt(xx, px) {
        return this.setLimit("max", xx, !1, Xx.toString(px))
      }
      setLimit(xx, px, gx, Zx) {
        return new Up({
          ...this._def,
          checks: [...this._def.checks, {
            kind: xx,
            value: px,
            inclusive: gx,
            message: Xx.toString(Zx)
          }]
        })
      }
      _addCheck(xx) {
        return new Up({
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
      multipleOf(xx, px) {
        return this._addCheck({
          kind: "multipleOf",
          value: xx,
          message: Xx.toString(px)
        })
      }
      get minValue() {
        let xx = null;
        for (const px of this._def.checks) "min" === px.kind && (null === xx || px.value > xx) && (xx = px.value);
        return xx
      }
      get maxValue() {
        let xx = null;
        for (const px of this._def.checks) "max" === px.kind && (null === xx || px.value < xx) && (xx = px.value);
        return xx
      }
    }
    Up.create = xx => {
      var px;
      return new Up({
        checks: [],
        typeName: mp.ZodBigInt,
        coerce: null !== (px = null === xx || void 0 === xx ? void 0 : xx.coerce) && void 0 !== px && px,
        ...Kx(xx)
      })
    };
    class bp extends Wx {
      _parse(xx) {
        this._def.coerce && (xx.data = Boolean(xx.data));
        if (this._getType(xx) !== ax.boolean) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.boolean,
            received: px.parsedType
          }), hx
        }
        return ox(xx.data)
      }
    }
    bp.create = xx => new bp({
      typeName: mp.ZodBoolean,
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      ...Kx(xx)
    });
    class Fp extends Wx {
      _parse(xx) {
        this._def.coerce && (xx.data = new Date(xx.data));
        if (this._getType(xx) !== ax.date) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.date,
            received: px.parsedType
          }), hx
        }
        if (isNaN(xx.data.getTime())) {
          return Yx(this._getOrReturnCtx(xx), {
            code: Nx.invalid_date
          }), hx
        }
        const px = new qx;
        let gx;
        for (const Zx of this._def.checks) "min" === Zx.kind ? xx.data.getTime() < Zx.value && (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          code: Nx.too_small,
          message: Zx.message,
          inclusive: !0,
          exact: !1,
          minimum: Zx.value,
          type: "date"
        }), px.AN()) : "max" === Zx.kind ? xx.data.getTime() > Zx.value && (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
          code: Nx.too_big,
          message: Zx.message,
          inclusive: !0,
          exact: !1,
          maximum: Zx.value,
          type: "date"
        }), px.AN()) : fx.assertNever(Zx);
        return {
          status: px.value,
          value: new Date(xx.data.getTime())
        }
      }
      _addCheck(xx) {
        return new Fp({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      min(xx, px) {
        return this._addCheck({
          kind: "min",
          value: xx.getTime(),
          message: Xx.toString(px)
        })
      }
      max(xx, px) {
        return this._addCheck({
          kind: "max",
          value: xx.getTime(),
          message: Xx.toString(px)
        })
      }
      get minDate() {
        let xx = null;
        for (const px of this._def.checks) "min" === px.kind && (null === xx || px.value > xx) && (xx = px.value);
        return null != xx ? new Date(xx) : null
      }
      get maxDate() {
        let xx = null;
        for (const px of this._def.checks) "max" === px.kind && (null === xx || px.value < xx) && (xx = px.value);
        return null != xx ? new Date(xx) : null
      }
    }
    Fp.create = xx => new Fp({
      checks: [],
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      typeName: mp.ZodDate,
      ...Kx(xx)
    });
    class fp extends Wx {
      _parse(xx) {
        if (this._getType(xx) !== ax.symbol) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.symbol,
            received: px.parsedType
          }), hx
        }
        return ox(xx.data)
      }
    }
    fp.create = xx => new fp({
      typeName: mp.ZodSymbol,
      ...Kx(xx)
    });
    class zp extends Wx {
      _parse(xx) {
        if (this._getType(xx) !== ax.undefined) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.undefined,
            received: px.parsedType
          }), hx
        }
        return ox(xx.data)
      }
    }
    zp.create = xx => new zp({
      typeName: mp.ZodUndefined,
      ...Kx(xx)
    });
    class kp extends Wx {
      _parse(xx) {
        if (this._getType(xx) !== ax.null) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.null,
            received: px.parsedType
          }), hx
        }
        return ox(xx.data)
      }
    }
    kp.create = xx => new kp({
      typeName: mp.ZodNull,
      ...Kx(xx)
    });
    class sp extends Wx {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(xx) {
        return ox(xx.data)
      }
    }
    sp.create = xx => new sp({
      typeName: mp.ZodAny,
      ...Kx(xx)
    });
    class ap extends Wx {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(xx) {
        return ox(xx.data)
      }
    }
    ap.create = xx => new ap({
      typeName: mp.ZodUnknown,
      ...Kx(xx)
    });
    class wp extends Wx {
      _parse(xx) {
        const px = this._getOrReturnCtx(xx);
        return Yx(px, {
          code: Nx.invalid_type,
          expected: ax.never,
          received: px.parsedType
        }), hx
      }
    }
    wp.create = xx => new wp({
      typeName: mp.ZodNever,
      ...Kx(xx)
    });
    class Np extends Wx {
      _parse(xx) {
        if (this._getType(xx) !== ax.undefined) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.void,
            received: px.parsedType
          }), hx
        }
        return ox(xx.data)
      }
    }
    Np.create = xx => new Np({
      typeName: mp.ZodVoid,
      ...Kx(xx)
    });
    class lp extends Wx {
      _parse(xx) {
        const {
          ctx: px,
          status: gx
        } = this._processInputParams(xx), Zx = this._def;
        if (px.parsedType !== ax.array) return Yx(px, {
          code: Nx.invalid_type,
          expected: ax.array,
          received: px.parsedType
        }), hx;
        if (null !== Zx.exactLength) {
          const xx = px.data.length > Zx.exactLength.value,
            Px = px.data.length < Zx.exactLength.value;
          (xx || Px) && (Yx(px, {
            code: xx ? Nx.too_big : Nx.too_small,
            minimum: Px ? Zx.exactLength.value : void 0,
            maximum: xx ? Zx.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Zx.exactLength.message
          }), gx.AN())
        }
        if (null !== Zx.minLength && px.data.length < Zx.minLength.value && (Yx(px, {
            code: Nx.too_small,
            minimum: Zx.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Zx.minLength.message
          }), gx.AN()), null !== Zx.maxLength && px.data.length > Zx.maxLength.value && (Yx(px, {
            code: Nx.too_big,
            maximum: Zx.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Zx.maxLength.message
          }), gx.AN()), px.common.async) return Promise.all([...px.data].map(((xx, gx) => Zx.type._parseAsync(new Jx(px, xx, px.path, gx))))).then((xx => qx.mergeArray(gx, xx)));
        const Px = [...px.data].map(((xx, gx) => Zx.type._parseSync(new Jx(px, xx, px.path, gx))));
        return qx.mergeArray(gx, Px)
      }
      get element() {
        return this._def.type
      }
      min(xx, px) {
        return new lp({
          ...this._def,
          minLength: {
            value: xx,
            message: Xx.toString(px)
          }
        })
      }
      max(xx, px) {
        return new lp({
          ...this._def,
          maxLength: {
            value: xx,
            message: Xx.toString(px)
          }
        })
      }
      length(xx, px) {
        return new lp({
          ...this._def,
          exactLength: {
            value: xx,
            message: Xx.toString(px)
          }
        })
      }
      nonempty(xx) {
        return this.min(1, xx)
      }
    }

    function Ip(xx) {
      if (xx instanceof cp) {
        const px = {};
        for (const gx in xx.shape) {
          const Zx = xx.shape[gx];
          px[gx] = Qp.create(Ip(Zx))
        }
        return new cp({
          ...xx._def,
          shape: () => px
        })
      }
      return xx instanceof lp ? new lp({
        ...xx._def,
        type: Ip(xx.element)
      }) : xx instanceof Qp ? Qp.create(Ip(xx.unwrap())) : xx instanceof Kp ? Kp.create(Ip(xx.unwrap())) : xx instanceof np ? np.create(xx.items.map((xx => Ip(xx)))) : xx
    }
    lp.create = (xx, px) => new lp({
      type: xx,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: mp.ZodArray,
      ...Kx(px)
    });
    class cp extends Wx {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const xx = this._def.shape(),
          px = fx.objectKeys(xx);
        return this._cached = {
          shape: xx,
          keys: px
        }
      }
      _parse(xx) {
        if (this._getType(xx) !== ax.object) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.object,
            received: px.parsedType
          }), hx
        }
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx), {
          shape: Zx,
          keys: Px
        } = this._getCached(), Ux = [];
        if (!(this._def.catchall instanceof wp && "strip" === this._def.unknownKeys))
          for (const Fx in gx.data) Px.includes(Fx) || Ux.push(Fx);
        const bx = [];
        for (const Fx of Px) {
          const xx = Zx[Fx],
            px = gx.data[Fx];
          bx.push({
            key: {
              status: "valid",
              value: Fx
            },
            value: xx._parse(new Jx(gx, px, gx.path, Fx)),
            alwaysSet: Fx in gx.data
          })
        }
        if (this._def.catchall instanceof wp) {
          const xx = this._def.unknownKeys;
          if ("passthrough" === xx)
            for (const px of Ux) bx.push({
              key: {
                status: "valid",
                value: px
              },
              value: {
                status: "valid",
                value: gx.data[px]
              }
            });
          else if ("strict" === xx) Ux.length > 0 && (Yx(gx, {
            code: Nx.unrecognized_keys,
            keys: Ux
          }), px.AN());
          else if ("strip" !== xx) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const xx = this._def.catchall;
          for (const px of Ux) {
            const Zx = gx.data[px];
            bx.push({
              key: {
                status: "valid",
                value: px
              },
              value: xx._parse(new Jx(gx, Zx, gx.path, px)),
              alwaysSet: px in gx.data
            })
          }
        }
        return gx.common.async ? Promise.resolve().then((async () => {
          const xx = [];
          for (const px of bx) {
            const gx = await px.key,
              Zx = await px.value;
            xx.push({
              key: gx,
              value: Zx,
              alwaysSet: px.alwaysSet
            })
          }
          return xx
        })).then((xx => qx.mergeObjectSync(px, xx))) : qx.mergeObjectSync(px, bx)
      }
      get shape() {
        return this._def.shape()
      }
      strict(xx) {
        return Xx.errToObj, new cp({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== xx ? {
            errorMap: (px, gx) => {
              var Zx, Px, Ux, bx;
              const Fx = null !== (Ux = null === (Px = (Zx = this._def).errorMap) || void 0 === Px ? void 0 : Px.call(Zx, px, gx).message) && void 0 !== Ux ? Ux : gx.defaultError;
              return "unrecognized_keys" === px.code ? {
                message: null !== (bx = Xx.errToObj(xx).message) && void 0 !== bx ? bx : Fx
              } : {
                message: Fx
              }
            }
          } : {}
        })
      }
      strip() {
        return new cp({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new cp({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(xx) {
        return new cp({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...xx
          })
        })
      }
      merge(xx) {
        return new cp({
          unknownKeys: xx._def.unknownKeys,
          catchall: xx._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...xx._def.shape()
          }),
          typeName: mp.ZodObject
        })
      }
      setKey(xx, px) {
        return this.augment({
          [xx]: px
        })
      }
      catchall(xx) {
        return new cp({
          ...this._def,
          catchall: xx
        })
      }
      Cw(xx) {
        const px = {};
        return fx.objectKeys(xx).forEach((gx => {
          xx[gx] && this.shape[gx] && (px[gx] = this.shape[gx])
        })), new cp({
          ...this._def,
          shape: () => px
        })
      }
      omit(xx) {
        const px = {};
        return fx.objectKeys(this.shape).forEach((gx => {
          xx[gx] || (px[gx] = this.shape[gx])
        })), new cp({
          ...this._def,
          shape: () => px
        })
      }
      deepPartial() {
        return Ip(this)
      }
      partial(xx) {
        const px = {};
        return fx.objectKeys(this.shape).forEach((gx => {
          const Zx = this.shape[gx];
          xx && !xx[gx] ? px[gx] = Zx : px[gx] = Zx.optional()
        })), new cp({
          ...this._def,
          shape: () => px
        })
      }
      required(xx) {
        const px = {};
        return fx.objectKeys(this.shape).forEach((gx => {
          if (xx && !xx[gx]) px[gx] = this.shape[gx];
          else {
            let xx = this.shape[gx];
            for (; xx instanceof Qp;) xx = xx._def.innerType;
            px[gx] = xx
          }
        })), new cp({
          ...this._def,
          shape: () => px
        })
      }
      keyof() {
        return ep(fx.objectKeys(this.shape))
      }
    }
    cp.create = (xx, px) => new cp({
      shape: () => xx,
      unknownKeys: "strip",
      catchall: wp.create(),
      typeName: mp.ZodObject,
      ...Kx(px)
    }), cp.strictCreate = (xx, px) => new cp({
      shape: () => xx,
      unknownKeys: "strict",
      catchall: wp.create(),
      typeName: mp.ZodObject,
      ...Kx(px)
    }), cp.lazycreate = (xx, px) => new cp({
      shape: xx,
      unknownKeys: "strip",
      catchall: wp.create(),
      typeName: mp.ZodObject,
      ...Kx(px)
    });
    class vp extends Wx {
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx), gx = this._def.options;
        if (px.common.async) return Promise.all(gx.map((async xx => {
          const gx = {
            ...px,
            common: {
              ...px.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await xx._parseAsync({
              data: px.data,
              path: px.path,
              parent: gx
            }),
            ctx: gx
          }
        }))).then((function(xx) {
          for (const px of xx)
            if ("valid" === px.result.status) return px.result;
          for (const Zx of xx)
            if ("AN" === Zx.result.status) return px.common.issues.push(...Zx.ctx.common.issues), Zx.result;
          const gx = xx.map((xx => new lx(xx.ctx.common.issues)));
          return Yx(px, {
            code: Nx.invalid_union,
            unionErrors: gx
          }), hx
        }));
        {
          let xx;
          const Zx = [];
          for (const Ux of gx) {
            const gx = {
                ...px,
                common: {
                  ...px.common,
                  issues: []
                },
                parent: null
              },
              Px = Ux._parseSync({
                data: px.data,
                path: px.path,
                parent: gx
              });
            if ("valid" === Px.status) return Px;
            "AN" !== Px.status || xx || (xx = {
              result: Px,
              ctx: gx
            }), gx.common.issues.length && Zx.push(gx.common.issues)
          }
          if (xx) return px.common.issues.push(...xx.ctx.common.issues), xx.result;
          const Px = Zx.map((xx => new lx(xx)));
          return Yx(px, {
            code: Nx.invalid_union,
            unionErrors: Px
          }), hx
        }
      }
      get options() {
        return this._def.options
      }
    }
    vp.create = (xx, px) => new vp({
      options: xx,
      typeName: mp.ZodUnion,
      ...Kx(px)
    });
    const dp = xx => xx instanceof Hp ? dp(xx.schema) : xx instanceof Jp ? dp(xx.innerType()) : xx instanceof Bp ? [xx.value] : xx instanceof Xp ? xx.options : xx instanceof yp ? fx.objectValues(xx.enum) : xx instanceof Wp ? dp(xx._def.innerType) : xx instanceof zp ? [void 0] : xx instanceof kp ? [null] : xx instanceof Qp ? [void 0, ...dp(xx.unwrap())] : xx instanceof Kp ? [null, ...dp(xx.unwrap())] : xx instanceof Mp || xx instanceof Sp ? dp(xx.unwrap()) : xx instanceof tp ? dp(xx._def.innerType) : [];
    class Yp extends Wx {
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx);
        if (px.parsedType !== ax.object) return Yx(px, {
          code: Nx.invalid_type,
          expected: ax.object,
          received: px.parsedType
        }), hx;
        const gx = this.discriminator,
          Zx = px.data[gx],
          Px = this.optionsMap.get(Zx);
        return Px ? px.common.async ? Px._parseAsync({
          data: px.data,
          path: px.path,
          parent: px
        }) : Px._parseSync({
          data: px.data,
          path: px.path,
          parent: px
        }) : (Yx(px, {
          code: Nx.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [gx]
        }), hx)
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
      static create(xx, px, gx) {
        const Zx = new Map;
        for (const Px of px) {
          const px = dp(Px.shape[xx]);
          if (!px.length) throw new Error(`A discriminator value for key \`${xx}\` could not be extracted from all schema options`);
          for (const gx of px) {
            if (Zx.has(gx)) throw new Error(`Discriminator property ${String(xx)} has duplicate value ${String(gx)}`);
            Zx.set(gx, Px)
          }
        }
        return new Yp({
          typeName: mp.ZodDiscriminatedUnion,
          discriminator: xx,
          options: px,
          optionsMap: Zx,
          ...Kx(gx)
        })
      }
    }

    function qp(xx, px) {
      const gx = wx(xx),
        Zx = wx(px);
      if (xx === px) return {
        valid: !0,
        data: xx
      };
      if (gx === ax.object && Zx === ax.object) {
        const gx = fx.objectKeys(px),
          Zx = fx.objectKeys(xx).filter((xx => -1 !== gx.indexOf(xx))),
          Px = {
            ...xx,
            ...px
          };
        for (const Ux of Zx) {
          const gx = qp(xx[Ux], px[Ux]);
          if (!gx.valid) return {
            valid: !1
          };
          Px[Ux] = gx.data
        }
        return {
          valid: !0,
          data: Px
        }
      }
      if (gx === ax.array && Zx === ax.array) {
        if (xx.length !== px.length) return {
          valid: !1
        };
        const gx = [];
        for (let Zx = 0; Zx < xx.length; Zx++) {
          const Px = qp(xx[Zx], px[Zx]);
          if (!Px.valid) return {
            valid: !1
          };
          gx.push(Px.data)
        }
        return {
          valid: !0,
          data: gx
        }
      }
      return gx === ax.date && Zx === ax.date && +xx === +px ? {
        valid: !0,
        data: xx
      } : {
        valid: !1
      }
    }
    class hp extends Wx {
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx), Zx = (xx, Zx) => {
          if (Lx(xx) || Lx(Zx)) return hx;
          const Px = qp(xx.value, Zx.value);
          return Px.valid ? ((Tx(xx) || Tx(Zx)) && px.AN(), {
            status: px.value,
            value: Px.data
          }) : (Yx(gx, {
            code: Nx.invalid_intersection_types
          }), hx)
        };
        return gx.common.async ? Promise.all([this._def.left._parseAsync({
          data: gx.data,
          path: gx.path,
          parent: gx
        }), this._def.right._parseAsync({
          data: gx.data,
          path: gx.path,
          parent: gx
        })]).then((xx => {
          let [px, gx] = xx;
          return Zx(px, gx)
        })) : Zx(this._def.left._parseSync({
          data: gx.data,
          path: gx.path,
          parent: gx
        }), this._def.right._parseSync({
          data: gx.data,
          path: gx.path,
          parent: gx
        }))
      }
    }
    hp.create = (xx, px, gx) => new hp({
      left: xx,
      right: px,
      typeName: mp.ZodIntersection,
      ...Kx(gx)
    });
    class np extends Wx {
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx);
        if (gx.parsedType !== ax.array) return Yx(gx, {
          code: Nx.invalid_type,
          expected: ax.array,
          received: gx.parsedType
        }), hx;
        if (gx.data.length < this._def.items.length) return Yx(gx, {
          code: Nx.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), hx;
        !this._def.rest && gx.data.length > this._def.items.length && (Yx(gx, {
          code: Nx.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), px.AN());
        const Zx = [...gx.data].map(((xx, px) => {
          const Zx = this._def.items[px] || this._def.rest;
          return Zx ? Zx._parse(new Jx(gx, xx, gx.path, px)) : null
        })).filter((xx => !!xx));
        return gx.common.async ? Promise.all(Zx).then((xx => qx.mergeArray(px, xx))) : qx.mergeArray(px, Zx)
      }
      get items() {
        return this._def.items
      }
      rest(xx) {
        return new np({
          ...this._def,
          rest: xx
        })
      }
    }
    np.create = (xx, px) => {
      if (!Array.isArray(xx)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new np({
        items: xx,
        typeName: mp.ZodTuple,
        rest: null,
        ...Kx(px)
      })
    };
    class op extends Wx {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx);
        if (gx.parsedType !== ax.object) return Yx(gx, {
          code: Nx.invalid_type,
          expected: ax.object,
          received: gx.parsedType
        }), hx;
        const Zx = [],
          Px = this._def.keyType,
          Ux = this._def.valueType;
        for (const bx in gx.data) Zx.push({
          key: Px._parse(new Jx(gx, bx, gx.path, bx)),
          value: Ux._parse(new Jx(gx, gx.data[bx], gx.path, bx)),
          alwaysSet: bx in gx.data
        });
        return gx.common.async ? qx.mergeObjectAsync(px, Zx) : qx.mergeObjectSync(px, Zx)
      }
      get element() {
        return this._def.valueType
      }
      static create(xx, px, gx) {
        return new op(px instanceof Wx ? {
          keyType: xx,
          valueType: px,
          typeName: mp.ZodRecord,
          ...Kx(gx)
        } : {
          keyType: gp.create(),
          valueType: xx,
          typeName: mp.ZodRecord,
          ...Kx(px)
        })
      }
    }
    class Lp extends Wx {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx);
        if (gx.parsedType !== ax.map) return Yx(gx, {
          code: Nx.invalid_type,
          expected: ax.map,
          received: gx.parsedType
        }), hx;
        const Zx = this._def.keyType,
          Px = this._def.valueType,
          Ux = [...gx.data.entries()].map(((xx, px) => {
            let [Ux, bx] = xx;
            return {
              key: Zx._parse(new Jx(gx, Ux, gx.path, [px, "key"])),
              value: Px._parse(new Jx(gx, bx, gx.path, [px, "value"]))
            }
          }));
        if (gx.common.async) {
          const xx = new Map;
          return Promise.resolve().then((async () => {
            for (const gx of Ux) {
              const Zx = await gx.key,
                Px = await gx.value;
              if ("aborted" === Zx.status || "aborted" === Px.status) return hx;
              "AN" !== Zx.status && "AN" !== Px.status || px.AN(), xx.set(Zx.value, Px.value)
            }
            return {
              status: px.value,
              value: xx
            }
          }))
        } {
          const xx = new Map;
          for (const gx of Ux) {
            const Zx = gx.key,
              Px = gx.value;
            if ("aborted" === Zx.status || "aborted" === Px.status) return hx;
            "AN" !== Zx.status && "AN" !== Px.status || px.AN(), xx.set(Zx.value, Px.value)
          }
          return {
            status: px.value,
            value: xx
          }
        }
      }
    }
    Lp.create = (xx, px, gx) => new Lp({
      valueType: px,
      keyType: xx,
      typeName: mp.ZodMap,
      ...Kx(gx)
    });
    class Tp extends Wx {
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx);
        if (gx.parsedType !== ax.set) return Yx(gx, {
          code: Nx.invalid_type,
          expected: ax.set,
          received: gx.parsedType
        }), hx;
        const Zx = this._def;
        null !== Zx.minSize && gx.data.size < Zx.minSize.value && (Yx(gx, {
          code: Nx.too_small,
          minimum: Zx.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Zx.minSize.message
        }), px.AN()), null !== Zx.maxSize && gx.data.size > Zx.maxSize.value && (Yx(gx, {
          code: Nx.too_big,
          maximum: Zx.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Zx.maxSize.message
        }), px.AN());
        const Px = this._def.valueType;

        function Ux(xx) {
          const gx = new Set;
          for (const Zx of xx) {
            if ("aborted" === Zx.status) return hx;
            "AN" === Zx.status && px.AN(), gx.add(Zx.value)
          }
          return {
            status: px.value,
            value: gx
          }
        }
        const bx = [...gx.data.values()].map(((xx, px) => Px._parse(new Jx(gx, xx, gx.path, px))));
        return gx.common.async ? Promise.all(bx).then((xx => Ux(xx))) : Ux(bx)
      }
      min(xx, px) {
        return new Tp({
          ...this._def,
          minSize: {
            value: xx,
            message: Xx.toString(px)
          }
        })
      }
      max(xx, px) {
        return new Tp({
          ...this._def,
          maxSize: {
            value: xx,
            message: Xx.toString(px)
          }
        })
      }
      size(xx, px) {
        return this.min(xx, px).max(xx, px)
      }
      nonempty(xx) {
        return this.min(1, xx)
      }
    }
    Tp.create = (xx, px) => new Tp({
      valueType: xx,
      minSize: null,
      maxSize: null,
      typeName: mp.ZodSet,
      ...Kx(px)
    });
    class Cp extends Wx {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx);
        if (px.parsedType !== ax.function) return Yx(px, {
          code: Nx.invalid_type,
          expected: ax.function,
          received: px.parsedType
        }), hx;

        function gx(xx, gx) {
          return dx({
            data: xx,
            path: px.path,
            errorMaps: [px.common.contextualErrorMap, px.schemaErrorMap, vx(), Ix].filter((xx => !!xx)),
            issueData: {
              code: Nx.invalid_arguments,
              argumentsError: gx
            }
          })
        }

        function Zx(xx, gx) {
          return dx({
            data: xx,
            path: px.path,
            errorMaps: [px.common.contextualErrorMap, px.schemaErrorMap, vx(), Ix].filter((xx => !!xx)),
            issueData: {
              code: Nx.invalid_return_type,
              returnTypeError: gx
            }
          })
        }
        const Px = {
            errorMap: px.common.contextualErrorMap
          },
          Ux = px.data;
        if (this._def.returns instanceof Dp) {
          const xx = this;
          return ox((async function() {
            for (var px = arguments.length, bx = new Array(px), Fx = 0; Fx < px; Fx++) bx[Fx] = arguments[Fx];
            const fx = new lx([]),
              zx = await xx._def.args.parseAsync(bx, Px).catch((xx => {
                throw fx.addIssue(gx(bx, xx)), fx
              })),
              kx = await Reflect.apply(Ux, this, zx);
            return await xx._def.returns._def.type.parseAsync(kx, Px).catch((xx => {
              throw fx.addIssue(Zx(kx, xx)), fx
            }))
          }))
        } {
          const xx = this;
          return ox((function() {
            for (var px = arguments.length, bx = new Array(px), Fx = 0; Fx < px; Fx++) bx[Fx] = arguments[Fx];
            const fx = xx._def.args.safeParse(bx, Px);
            if (!fx.success) throw new lx([gx(bx, fx.error)]);
            const zx = Reflect.apply(Ux, this, fx.data),
              kx = xx._def.returns.safeParse(zx, Px);
            if (!kx.success) throw new lx([Zx(zx, kx.error)]);
            return kx.data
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
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return new Cp({
          ...this._def,
          args: np.create(px).rest(ap.create())
        })
      }
      returns(xx) {
        return new Cp({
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
      static create(xx, px, gx) {
        return new Cp({
          args: xx || np.create([]).rest(ap.create()),
          returns: px || ap.create(),
          typeName: mp.ZodFunction,
          ...Kx(gx)
        })
      }
    }
    class Hp extends Wx {
      get schema() {
        return this._def.getter()
      }
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx);
        return this._def.getter()._parse({
          data: px.data,
          path: px.path,
          parent: px
        })
      }
    }
    Hp.create = (xx, px) => new Hp({
      getter: xx,
      typeName: mp.ZodLazy,
      ...Kx(px)
    });
    class Bp extends Wx {
      _parse(xx) {
        if (xx.data !== this._def.value) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            received: px.data,
            code: Nx.invalid_literal,
            expected: this._def.value
          }), hx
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

    function ep(xx, px) {
      return new Xp({
        values: xx,
        typeName: mp.ZodEnum,
        ...Kx(px)
      })
    }
    Bp.create = (xx, px) => new Bp({
      value: xx,
      typeName: mp.ZodLiteral,
      ...Kx(px)
    });
    class Xp extends Wx {
      constructor() {
        super(...arguments), yx.set(this, void 0)
      }
      _parse(xx) {
        if ("string" !== typeof xx.data) {
          const px = this._getOrReturnCtx(xx),
            gx = this._def.values;
          return Yx(px, {
            expected: fx.joinValues(gx),
            received: px.parsedType,
            code: Nx.invalid_type
          }), hx
        }
        if (Bx(this, yx) || ex(this, yx, new Set(this._def.values)), !Bx(this, yx).has(xx.data)) {
          const px = this._getOrReturnCtx(xx),
            gx = this._def.values;
          return Yx(px, {
            received: px.data,
            code: Nx.invalid_enum_value,
            options: gx
          }), hx
        }
        return ox(xx.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const xx = {};
        for (const px of this._def.values) xx[px] = px;
        return xx
      }
      get Values() {
        const xx = {};
        for (const px of this._def.values) xx[px] = px;
        return xx
      }
      get Enum() {
        const xx = {};
        for (const px of this._def.values) xx[px] = px;
        return xx
      }
      extract(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Xp.create(xx, {
          ...this._def,
          ...px
        })
      }
      exclude(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Xp.create(this.options.filter((px => !xx.includes(px))), {
          ...this._def,
          ...px
        })
      }
    }
    yx = new WeakMap, Xp.create = ep;
    class yp extends Wx {
      constructor() {
        super(...arguments), Dx.set(this, void 0)
      }
      _parse(xx) {
        const px = fx.getValidEnumValues(this._def.values),
          gx = this._getOrReturnCtx(xx);
        if (gx.parsedType !== ax.string && gx.parsedType !== ax.number) {
          const xx = fx.objectValues(px);
          return Yx(gx, {
            expected: fx.joinValues(xx),
            received: gx.parsedType,
            code: Nx.invalid_type
          }), hx
        }
        if (Bx(this, Dx) || ex(this, Dx, new Set(fx.getValidEnumValues(this._def.values))), !Bx(this, Dx).has(xx.data)) {
          const xx = fx.objectValues(px);
          return Yx(gx, {
            received: gx.data,
            code: Nx.invalid_enum_value,
            options: xx
          }), hx
        }
        return ox(xx.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Dx = new WeakMap, yp.create = (xx, px) => new yp({
      values: xx,
      typeName: mp.ZodNativeEnum,
      ...Kx(px)
    });
    class Dp extends Wx {
      unwrap() {
        return this._def.type
      }
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx);
        if (px.parsedType !== ax.promise && !1 === px.common.async) return Yx(px, {
          code: Nx.invalid_type,
          expected: ax.promise,
          received: px.parsedType
        }), hx;
        const gx = px.parsedType === ax.promise ? px.data : Promise.resolve(px.data);
        return ox(gx.then((xx => this._def.type.parseAsync(xx, {
          path: px.path,
          errorMap: px.common.contextualErrorMap
        }))))
      }
    }
    Dp.create = (xx, px) => new Dp({
      type: xx,
      typeName: mp.ZodPromise,
      ...Kx(px)
    });
    class Jp extends Wx {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === mp.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx), Zx = this._def.effect || null, Px = {
          addIssue: xx => {
            Yx(gx, xx), xx.fatal ? px.abort() : px.AN()
          },
          get path() {
            return gx.path
          }
        };
        if (Px.addIssue = Px.addIssue.bind(Px), "preprocess" === Zx.type) {
          const xx = Zx.transform(gx.data, Px);
          if (gx.common.async) return Promise.resolve(xx).then((async xx => {
            if ("aborted" === px.value) return hx;
            const Zx = await this._def.schema._parseAsync({
              data: xx,
              path: gx.path,
              parent: gx
            });
            return "aborted" === Zx.status ? hx : "AN" === Zx.status || "AN" === px.value ? nx(Zx.value) : Zx
          }));
          {
            if ("aborted" === px.value) return hx;
            const Zx = this._def.schema._parseSync({
              data: xx,
              path: gx.path,
              parent: gx
            });
            return "aborted" === Zx.status ? hx : "AN" === Zx.status || "AN" === px.value ? nx(Zx.value) : Zx
          }
        }
        if ("refinement" === Zx.type) {
          const xx = xx => {
            const px = Zx.refinement(xx, Px);
            if (gx.common.async) return Promise.resolve(px);
            if (px instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return xx
          };
          if (!1 === gx.common.async) {
            const Zx = this._def.schema._parseSync({
              data: gx.data,
              path: gx.path,
              parent: gx
            });
            return "aborted" === Zx.status ? hx : ("AN" === Zx.status && px.AN(), xx(Zx.value), {
              status: px.value,
              value: Zx.value
            })
          }
          return this._def.schema._parseAsync({
            data: gx.data,
            path: gx.path,
            parent: gx
          }).then((gx => "aborted" === gx.status ? hx : ("AN" === gx.status && px.AN(), xx(gx.value).then((() => ({
            status: px.value,
            value: gx.value
          }))))))
        }
        if ("transform" === Zx.type) {
          if (!1 === gx.common.async) {
            const xx = this._def.schema._parseSync({
              data: gx.data,
              path: gx.path,
              parent: gx
            });
            if (!Cx(xx)) return xx;
            const Ux = Zx.transform(xx.value, Px);
            if (Ux instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: px.value,
              value: Ux
            }
          }
          return this._def.schema._parseAsync({
            data: gx.data,
            path: gx.path,
            parent: gx
          }).then((xx => Cx(xx) ? Promise.resolve(Zx.transform(xx.value, Px)).then((xx => ({
            status: px.value,
            value: xx
          }))) : xx))
        }
        fx.assertNever(Zx)
      }
    }
    Jp.create = (xx, px, gx) => new Jp({
      schema: xx,
      typeName: mp.ZodEffects,
      effect: px,
      ...Kx(gx)
    }), Jp.createWithPreprocess = (xx, px, gx) => new Jp({
      schema: px,
      effect: {
        type: "preprocess",
        transform: xx
      },
      typeName: mp.ZodEffects,
      ...Kx(gx)
    });
    class Qp extends Wx {
      _parse(xx) {
        return this._getType(xx) === ax.undefined ? ox(void 0) : this._def.innerType._parse(xx)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Qp.create = (xx, px) => new Qp({
      innerType: xx,
      typeName: mp.ZodOptional,
      ...Kx(px)
    });
    class Kp extends Wx {
      _parse(xx) {
        return this._getType(xx) === ax.null ? ox(null) : this._def.innerType._parse(xx)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Kp.create = (xx, px) => new Kp({
      innerType: xx,
      typeName: mp.ZodNullable,
      ...Kx(px)
    });
    class Wp extends Wx {
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx);
        let gx = px.data;
        return px.parsedType === ax.undefined && (gx = this._def.defaultValue()), this._def.innerType._parse({
          data: gx,
          path: px.path,
          parent: px
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Wp.create = (xx, px) => new Wp({
      innerType: xx,
      typeName: mp.ZodDefault,
      defaultValue: "function" === typeof px.default ? px.default : () => px.default,
      ...Kx(px)
    });
    class tp extends Wx {
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx), gx = {
          ...px,
          common: {
            ...px.common,
            issues: []
          }
        }, Zx = this._def.innerType._parse({
          data: gx.data,
          path: gx.path,
          parent: {
            ...gx
          }
        });
        return Hx(Zx) ? Zx.then((xx => ({
          status: "valid",
          value: "valid" === xx.status ? xx.value : this._def.catchValue({
            get error() {
              return new lx(gx.common.issues)
            },
            input: gx.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Zx.status ? Zx.value : this._def.catchValue({
            get error() {
              return new lx(gx.common.issues)
            },
            input: gx.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    tp.create = (xx, px) => new tp({
      innerType: xx,
      typeName: mp.ZodCatch,
      catchValue: "function" === typeof px.catch ? px.catch : () => px.catch,
      ...Kx(px)
    });
    class Op extends Wx {
      _parse(xx) {
        if (this._getType(xx) !== ax.nan) {
          const px = this._getOrReturnCtx(xx);
          return Yx(px, {
            code: Nx.invalid_type,
            expected: ax.nan,
            received: px.parsedType
          }), hx
        }
        return {
          status: "valid",
          value: xx.data
        }
      }
    }
    Op.create = xx => new Op({
      typeName: mp.ZodNaN,
      ...Kx(xx)
    });
    const Vp = Symbol("zod_brand");
    class Mp extends Wx {
      _parse(xx) {
        const {
          ctx: px
        } = this._processInputParams(xx), gx = px.data;
        return this._def.type._parse({
          data: gx,
          path: px.path,
          parent: px
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Gp extends Wx {
      _parse(xx) {
        const {
          status: px,
          ctx: gx
        } = this._processInputParams(xx);
        if (gx.common.async) {
          return (async () => {
            const xx = await this._def.in._parseAsync({
              data: gx.data,
              path: gx.path,
              parent: gx
            });
            return "aborted" === xx.status ? hx : "AN" === xx.status ? (px.AN(), nx(xx.value)) : this._def.out._parseAsync({
              data: xx.value,
              path: gx.path,
              parent: gx
            })
          })()
        } {
          const xx = this._def.in._parseSync({
            data: gx.data,
            path: gx.path,
            parent: gx
          });
          return "aborted" === xx.status ? hx : "AN" === xx.status ? (px.AN(), {
            status: "AN",
            value: xx.value
          }) : this._def.out._parseSync({
            data: xx.value,
            path: gx.path,
            parent: gx
          })
        }
      }
      static create(xx, px) {
        return new Gp({
          in: xx,
          out: px,
          typeName: mp.ZodPipeline
        })
      }
    }
    class Sp extends Wx {
      _parse(xx) {
        const px = this._def.innerType._parse(xx),
          gx = xx => (Cx(xx) && (xx.value = Object.freeze(xx.value)), xx);
        return Hx(px) ? px.then((xx => gx(xx))) : gx(px)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function ip(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gx = arguments.length > 2 ? arguments[2] : void 0;
      return xx ? sp.create().superRefine(((Zx, Px) => {
        var Ux, bx;
        if (!xx(Zx)) {
          const xx = "function" === typeof px ? px(Zx) : "string" === typeof px ? {
              message: px
            } : px,
            Fx = null === (bx = null !== (Ux = xx.fatal) && void 0 !== Ux ? Ux : gx) || void 0 === bx || bx,
            fx = "string" === typeof xx ? {
              message: xx
            } : xx;
          Px.addIssue({
            code: "custom",
            ...fx,
            fatal: Fx
          })
        }
      })) : sp.create()
    }
    Sp.create = (xx, px) => new Sp({
      innerType: xx,
      typeName: mp.ZodReadonly,
      ...Kx(px)
    });
    const rp = {
      object: cp.lazycreate
    };
    var mp;
    ! function(xx) {
      xx.ZodString = "ZodString", xx.ZodNumber = "ZodNumber", xx.ZodNaN = "ZodNaN", xx.ZodBigInt = "ZodBigInt", xx.ZodBoolean = "ZodBoolean", xx.ZodDate = "ZodDate", xx.ZodSymbol = "ZodSymbol", xx.ZodUndefined = "ZodUndefined", xx.ZodNull = "ZodNull", xx.ZodAny = "ZodAny", xx.ZodUnknown = "ZodUnknown", xx.ZodNever = "ZodNever", xx.ZodVoid = "ZodVoid", xx.ZodArray = "ZodArray", xx.ZodObject = "ZodObject", xx.ZodUnion = "ZodUnion", xx.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", xx.ZodIntersection = "ZodIntersection", xx.ZodTuple = "ZodTuple", xx.ZodRecord = "ZodRecord", xx.ZodMap = "ZodMap", xx.ZodSet = "ZodSet", xx.ZodFunction = "ZodFunction", xx.ZodLazy = "ZodLazy", xx.ZodLiteral = "ZodLiteral", xx.ZodEnum = "ZodEnum", xx.ZodEffects = "ZodEffects", xx.ZodNativeEnum = "ZodNativeEnum", xx.ZodOptional = "ZodOptional", xx.ZodNullable = "ZodNullable", xx.ZodDefault = "ZodDefault", xx.ZodCatch = "ZodCatch", xx.ZodPromise = "ZodPromise", xx.ZodBranded = "ZodBranded", xx.ZodPipeline = "ZodPipeline", xx.ZodReadonly = "ZodReadonly"
    }(mp || (mp = {}));
    const Ep = gp.create,
      jp = Pp.create,
      Rp = Op.create,
      Ap = Up.create,
      xg = bp.create,
      pg = Fp.create,
      gg = fp.create,
      Zg = zp.create,
      Pg = kp.create,
      Ug = sp.create,
      bg = ap.create,
      Fg = wp.create,
      fg = Np.create,
      zg = lp.create,
      kg = cp.create,
      sg = cp.strictCreate,
      ag = vp.create,
      wg = Yp.create,
      Ng = hp.create,
      lg = np.create,
      Ig = op.create,
      cg = Lp.create,
      vg = Tp.create,
      dg = Cp.create,
      Yg = Hp.create,
      qg = Bp.create,
      hg = Xp.create,
      ng = yp.create,
      og = Dp.create,
      Lg = Jp.create,
      Tg = Qp.create,
      Cg = Kp.create,
      Hg = Jp.createWithPreprocess,
      Bg = Gp.create,
      eg = {
        string: xx => gp.create({
          ...xx,
          coerce: !0
        }),
        number: xx => Pp.create({
          ...xx,
          coerce: !0
        }),
        boolean: xx => bp.create({
          ...xx,
          coerce: !0
        }),
        bigint: xx => Up.create({
          ...xx,
          coerce: !0
        }),
        date: xx => Fp.create({
          ...xx,
          coerce: !0
        })
      },
      Xg = hx;
    var yg, Dg = Object.freeze({
        __proto__: null,
        defaultErrorMap: Ix,
        setErrorMap: function(xx) {
          cx = xx
        },
        getErrorMap: vx,
        makeIssue: dx,
        EMPTY_PATH: [],
        addIssueToContext: Yx,
        ParseStatus: qx,
        INVALID: hx,
        DIRTY: nx,
        OK: ox,
        isAborted: Lx,
        isDirty: Tx,
        isValid: Cx,
        isAsync: Hx,
        get util() {
          return fx
        },
        get objectUtil() {
          return zx
        },
        ZodParsedType: ax,
        getParsedType: wx,
        ZodType: Wx,
        datetimeRegex: xp,
        ZodString: gp,
        ZodNumber: Pp,
        ZodBigInt: Up,
        ZodBoolean: bp,
        ZodDate: Fp,
        ZodSymbol: fp,
        ZodUndefined: zp,
        ZodNull: kp,
        ZodAny: sp,
        ZodUnknown: ap,
        ZodNever: wp,
        ZodVoid: Np,
        ZodArray: lp,
        ZodObject: cp,
        ZodUnion: vp,
        ZodDiscriminatedUnion: Yp,
        ZodIntersection: hp,
        ZodTuple: np,
        ZodRecord: op,
        ZodMap: Lp,
        ZodSet: Tp,
        ZodFunction: Cp,
        ZodLazy: Hp,
        ZodLiteral: Bp,
        ZodEnum: Xp,
        ZodNativeEnum: yp,
        ZodPromise: Dp,
        ZodEffects: Jp,
        ZodTransformer: Jp,
        ZodOptional: Qp,
        ZodNullable: Kp,
        ZodDefault: Wp,
        ZodCatch: tp,
        ZodNaN: Op,
        BRAND: Vp,
        ZodBranded: Mp,
        ZodPipeline: Gp,
        ZodReadonly: Sp,
        custom: ip,
        Schema: Wx,
        ZodSchema: Wx,
        late: rp,
        get ZodFirstPartyTypeKind() {
          return mp
        },
        coerce: eg,
        any: Ug,
        array: zg,
        bigint: Ap,
        boolean: xg,
        date: pg,
        discriminatedUnion: wg,
        effect: Lg,
        enum: hg,
        function: dg,
        instanceof: function(xx) {
          return ip((px => px instanceof xx), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${xx.name}`
          })
        },
        intersection: Ng,
        lazy: Yg,
        literal: qg,
        map: cg,
        nan: Rp,
        nativeEnum: ng,
        never: Fg,
        null: Pg,
        nullable: Cg,
        number: jp,
        object: kg,
        oboolean: () => xg().optional(),
        onumber: () => jp().optional(),
        optional: Tg,
        ostring: () => Ep().optional(),
        pipeline: Bg,
        preprocess: Hg,
        promise: og,
        record: Ig,
        set: vg,
        strictObject: sg,
        string: Ep,
        symbol: gg,
        transformer: Lg,
        tuple: lg,
        undefined: Zg,
        union: ag,
        unknown: bg,
        void: fg,
        NEVER: Xg,
        ZodIssueCode: Nx,
        quotelessJson: xx => JSON.stringify(xx, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: lx
      }),
      Jg = {
        exports: {}
      };
    var Qg = (yg || (yg = 1, function(xx) {
        var px = function(xx) {
          var gx = 1e7,
            Zx = 9007199254740992,
            Px = ax(Zx),
            Ux = "0123456789abcdefghijklmnopqrstuvwxyz",
            bx = "function" === typeof BigInt;

          function Fx(xx, px, gx, Zx) {
            return "undefined" === typeof xx ? Fx[0] : "undefined" === typeof px || 10 === +px && !gx ? jx(xx) : ux(xx, px, gx, Zx)
          }

          function fx(xx, px) {
            this.value = xx, this.sign = px, this.isSmall = !1
          }

          function zx(xx) {
            this.value = xx, this.sign = xx < 0, this.isSmall = !0
          }

          function kx(xx) {
            this.value = xx
          }

          function sx(xx) {
            return -Zx < xx && xx < Zx
          }

          function ax(xx) {
            return xx < 1e7 ? [xx] : xx < 1e14 ? [xx % 1e7, Math.floor(xx / 1e7)] : [xx % 1e7, Math.floor(xx / 1e7) % 1e7, Math.floor(xx / 1e14)]
          }

          function wx(xx) {
            Nx(xx);
            var px = xx.length;
            if (px < 4 && ex(xx, Px) < 0) switch (px) {
              case 0:
                return 0;
              case 1:
                return xx[0];
              case 2:
                return xx[0] + xx[1] * gx;
              default:
                return xx[0] + (xx[1] + xx[2] * gx) * gx
            }
            return xx
          }

          function Nx(xx) {
            for (var px = xx.length; 0 === xx[--px];);
            xx.length = px + 1
          }

          function lx(xx) {
            for (var px = new Array(xx), gx = -1; ++gx < xx;) px[gx] = 0;
            return px
          }

          function Ix(xx) {
            return xx > 0 ? Math.floor(xx) : Math.ceil(xx)
          }

          function cx(xx, px) {
            var Zx, Px, Ux = xx.length,
              bx = px.length,
              Fx = new Array(Ux),
              fx = 0,
              zx = gx;
            for (Px = 0; Px < bx; Px++) fx = (Zx = xx[Px] + px[Px] + fx) >= zx ? 1 : 0, Fx[Px] = Zx - fx * zx;
            for (; Px < Ux;) fx = (Zx = xx[Px] + fx) === zx ? 1 : 0, Fx[Px++] = Zx - fx * zx;
            return fx > 0 && Fx.push(fx), Fx
          }

          function vx(xx, px) {
            return xx.length >= px.length ? cx(xx, px) : cx(px, xx)
          }

          function dx(xx, px) {
            var Zx, Px, Ux = xx.length,
              bx = new Array(Ux),
              Fx = gx;
            for (Px = 0; Px < Ux; Px++) Zx = xx[Px] - Fx + px, px = Math.floor(Zx / Fx), bx[Px] = Zx - px * Fx, px += 1;
            for (; px > 0;) bx[Px++] = px % Fx, px = Math.floor(px / Fx);
            return bx
          }

          function Yx(xx, px) {
            var Zx, Px, Ux = xx.length,
              bx = px.length,
              Fx = new Array(Ux),
              fx = 0,
              zx = gx;
            for (Zx = 0; Zx < bx; Zx++)(Px = xx[Zx] - fx - px[Zx]) < 0 ? (Px += zx, fx = 1) : fx = 0, Fx[Zx] = Px;
            for (Zx = bx; Zx < Ux; Zx++) {
              if (!((Px = xx[Zx] - fx) < 0)) {
                Fx[Zx++] = Px;
                break
              }
              Px += zx, Fx[Zx] = Px
            }
            for (; Zx < Ux; Zx++) Fx[Zx] = xx[Zx];
            return Nx(Fx), Fx
          }

          function qx(xx, px, Zx) {
            var Px, Ux, bx = xx.length,
              Fx = new Array(bx),
              kx = -px,
              sx = gx;
            for (Px = 0; Px < bx; Px++) Ux = xx[Px] + kx, kx = Math.floor(Ux / sx), Ux %= sx, Fx[Px] = Ux < 0 ? Ux + sx : Ux;
            return "number" === typeof(Fx = wx(Fx)) ? (Zx && (Fx = -Fx), new zx(Fx)) : new fx(Fx, Zx)
          }

          function hx(xx, px) {
            var Zx, Px, Ux, bx, Fx = xx.length,
              fx = px.length,
              zx = lx(Fx + fx),
              kx = gx;
            for (Ux = 0; Ux < Fx; ++Ux) {
              bx = xx[Ux];
              for (var sx = 0; sx < fx; ++sx) Zx = bx * px[sx] + zx[Ux + sx], Px = Math.floor(Zx / kx), zx[Ux + sx] = Zx - Px * kx, zx[Ux + sx + 1] += Px
            }
            return Nx(zx), zx
          }

          function nx(xx, px) {
            var Zx, Px, Ux = xx.length,
              bx = new Array(Ux),
              Fx = gx,
              fx = 0;
            for (Px = 0; Px < Ux; Px++) Zx = xx[Px] * px + fx, fx = Math.floor(Zx / Fx), bx[Px] = Zx - fx * Fx;
            for (; fx > 0;) bx[Px++] = fx % Fx, fx = Math.floor(fx / Fx);
            return bx
          }

          function ox(xx, px) {
            for (var gx = []; px-- > 0;) gx.push(0);
            return gx.concat(xx)
          }

          function Lx(xx, px) {
            var gx = Math.max(xx.length, px.length);
            if (gx <= 30) return hx(xx, px);
            gx = Math.ceil(gx / 2);
            var Zx = xx.slice(gx),
              Px = xx.slice(0, gx),
              Ux = px.slice(gx),
              bx = px.slice(0, gx),
              Fx = Lx(Px, bx),
              fx = Lx(Zx, Ux),
              zx = Lx(vx(Px, Zx), vx(bx, Ux)),
              kx = vx(vx(Fx, ox(Yx(Yx(zx, Fx), fx), gx)), ox(fx, 2 * gx));
            return Nx(kx), kx
          }

          function Tx(xx, px, Zx) {
            return new fx(xx < gx ? nx(px, xx) : hx(px, ax(xx)), Zx)
          }

          function Cx(xx) {
            var px, Zx, Px, Ux, bx = xx.length,
              Fx = lx(bx + bx),
              fx = gx;
            for (Px = 0; Px < bx; Px++) {
              Zx = 0 - (Ux = xx[Px]) * Ux;
              for (var zx = Px; zx < bx; zx++) px = Ux * xx[zx] * 2 + Fx[Px + zx] + Zx, Zx = Math.floor(px / fx), Fx[Px + zx] = px - Zx * fx;
              Fx[Px + bx] = Zx
            }
            return Nx(Fx), Fx
          }

          function Hx(xx, px) {
            var Zx, Px, Ux, bx, Fx = xx.length,
              fx = lx(Fx),
              zx = gx;
            for (Ux = 0, Zx = Fx - 1; Zx >= 0; --Zx) Ux = (bx = Ux * zx + xx[Zx]) - (Px = Ix(bx / px)) * px, fx[Zx] = 0 | Px;
            return [fx, 0 | Ux]
          }

          function Bx(xx, px) {
            var Zx, Px = jx(px);
            if (bx) return [new kx(xx.value / Px.value), new kx(xx.value % Px.value)];
            var Ux, sx = xx.value,
              cx = Px.value;
            if (0 === cx) throw new Error("Cannot divide by zero");
            if (xx.isSmall) return Px.isSmall ? [new zx(Ix(sx / cx)), new zx(sx % cx)] : [Fx[0], xx];
            if (Px.isSmall) {
              if (1 === cx) return [xx, Fx[0]];
              if (-1 == cx) return [xx.kI(), Fx[0]];
              var vx = Math.abs(cx);
              if (vx < gx) {
                Ux = wx((Zx = Hx(sx, vx))[0]);
                var dx = Zx[1];
                return xx.sign && (dx = -dx), "number" === typeof Ux ? (xx.sign !== Px.sign && (Ux = -Ux), [new zx(Ux), new zx(dx)]) : [new fx(Ux, xx.sign !== Px.sign), new zx(dx)]
              }
              cx = ax(vx)
            }
            var qx = ex(sx, cx);
            if (-1 === qx) return [Fx[0], xx];
            if (0 === qx) return [Fx[xx.sign === Px.sign ? 1 : -1], Fx[0]];
            Zx = sx.length + cx.length <= 200 ? function(xx, px) {
              var Zx, Px, Ux, bx, Fx, fx, zx, kx = xx.length,
                sx = px.length,
                ax = gx,
                Nx = lx(px.length),
                Ix = px[sx - 1],
                cx = Math.ceil(ax / (2 * Ix)),
                vx = nx(xx, cx),
                dx = nx(px, cx);
              for (vx.length <= kx && vx.push(0), dx.push(0), Ix = dx[sx - 1], Px = kx - sx; Px >= 0; Px--) {
                for (Zx = ax - 1, vx[Px + sx] !== Ix && (Zx = Math.floor((vx[Px + sx] * ax + vx[Px + sx - 1]) / Ix)), Ux = 0, bx = 0, fx = dx.length, Fx = 0; Fx < fx; Fx++) Ux += Zx * dx[Fx], zx = Math.floor(Ux / ax), bx += vx[Px + Fx] - (Ux - zx * ax), Ux = zx, bx < 0 ? (vx[Px + Fx] = bx + ax, bx = -1) : (vx[Px + Fx] = bx, bx = 0);
                for (; 0 !== bx;) {
                  for (Zx -= 1, Ux = 0, Fx = 0; Fx < fx; Fx++)(Ux += vx[Px + Fx] - ax + dx[Fx]) < 0 ? (vx[Px + Fx] = Ux + ax, Ux = 0) : (vx[Px + Fx] = Ux, Ux = 1);
                  bx += Ux
                }
                Nx[Px] = Zx
              }
              return vx = Hx(vx, cx)[0], [wx(Nx), wx(vx)]
            }(sx, cx) : function(xx, px) {
              for (var Zx, Px, Ux, bx, Fx, fx = xx.length, zx = px.length, kx = [], sx = [], ax = gx; fx;)
                if (sx.unshift(xx[--fx]), Nx(sx), ex(sx, px) < 0) kx.push(0);
                else {
                  Ux = sx[(Px = sx.length) - 1] * ax + sx[Px - 2], bx = px[zx - 1] * ax + px[zx - 2], Px > zx && (Ux = (Ux + 1) * ax), Zx = Math.ceil(Ux / bx);
                  do {
                    if (ex(Fx = nx(px, Zx), sx) <= 0) break;
                    Zx--
                  } while (Zx);
                  kx.push(Zx), sx = Yx(sx, Fx)
                } return kx.reverse(), [wx(kx), wx(sx)]
            }(sx, cx), Ux = Zx[0];
            var hx = xx.sign !== Px.sign,
              ox = Zx[1],
              Lx = xx.sign;
            return "number" === typeof Ux ? (hx && (Ux = -Ux), Ux = new zx(Ux)) : Ux = new fx(Ux, hx), "number" === typeof ox ? (Lx && (ox = -ox), ox = new zx(ox)) : ox = new fx(ox, Lx), [Ux, ox]
          }

          function ex(xx, px) {
            if (xx.length !== px.length) return xx.length > px.length ? 1 : -1;
            for (var gx = xx.length - 1; gx >= 0; gx--)
              if (xx[gx] !== px[gx]) return xx[gx] > px[gx] ? 1 : -1;
            return 0
          }

          function Xx(xx) {
            var px = xx.abs();
            return !px.isUnit() && (!!(px.equals(2) || px.equals(3) || px.equals(5)) || !(px.isEven() || px.isDivisibleBy(3) || px.isDivisibleBy(5)) && (!!px.lesser(49) || void 0))
          }

          function yx(xx, gx) {
            for (var Zx, Px, Ux, bx = xx.prev(), Fx = bx, fx = 0; Fx.isEven();) Fx = Fx.divide(2), fx++;
            xx: for (Px = 0; Px < gx.length; Px++)
              if (!xx.lesser(gx[Px]) && !(Ux = px(gx[Px]).modPow(Fx, xx)).isUnit() && !Ux.equals(bx)) {
                for (Zx = fx - 1; 0 != Zx; Zx--) {
                  if ((Ux = Ux.square().mod(xx)).isUnit()) return !1;
                  if (Ux.equals(bx)) continue xx
                }
                return !1
              }
            return !0
          }
          fx.prototype = Object.create(Fx.prototype), zx.prototype = Object.create(Fx.prototype), kx.prototype = Object.create(Fx.prototype), fx.prototype.add = function(xx) {
            var px = jx(xx);
            if (this.sign !== px.sign) return this.subtract(px.kI());
            var gx = this.value,
              Zx = px.value;
            return px.isSmall ? new fx(dx(gx, Math.abs(Zx)), this.sign) : new fx(vx(gx, Zx), this.sign)
          }, fx.prototype.plus = fx.prototype.add, zx.prototype.add = function(xx) {
            var px = jx(xx),
              gx = this.value;
            if (gx < 0 !== px.sign) return this.subtract(px.kI());
            var Zx = px.value;
            if (px.isSmall) {
              if (sx(gx + Zx)) return new zx(gx + Zx);
              Zx = ax(Math.abs(Zx))
            }
            return new fx(dx(Zx, Math.abs(gx)), gx < 0)
          }, zx.prototype.plus = zx.prototype.add, kx.prototype.add = function(xx) {
            return new kx(this.value + jx(xx).value)
          }, kx.prototype.plus = kx.prototype.add, fx.prototype.subtract = function(xx) {
            var px = jx(xx);
            if (this.sign !== px.sign) return this.add(px.kI());
            var gx = this.value,
              Zx = px.value;
            return px.isSmall ? qx(gx, Math.abs(Zx), this.sign) : function(xx, px, gx) {
              var Zx;
              return ex(xx, px) >= 0 ? Zx = Yx(xx, px) : (Zx = Yx(px, xx), gx = !gx), "number" === typeof(Zx = wx(Zx)) ? (gx && (Zx = -Zx), new zx(Zx)) : new fx(Zx, gx)
            }(gx, Zx, this.sign)
          }, fx.prototype.minus = fx.prototype.subtract, zx.prototype.subtract = function(xx) {
            var px = jx(xx),
              gx = this.value;
            if (gx < 0 !== px.sign) return this.add(px.kI());
            var Zx = px.value;
            return px.isSmall ? new zx(gx - Zx) : qx(Zx, Math.abs(gx), gx >= 0)
          }, zx.prototype.minus = zx.prototype.subtract, kx.prototype.subtract = function(xx) {
            return new kx(this.value - jx(xx).value)
          }, kx.prototype.minus = kx.prototype.subtract, fx.prototype.kI = function() {
            return new fx(this.value, !this.sign)
          }, zx.prototype.kI = function() {
            var xx = this.sign,
              px = new zx(-this.value);
            return px.sign = !xx, px
          }, kx.prototype.kI = function() {
            return new kx(-this.value)
          }, fx.prototype.abs = function() {
            return new fx(this.value, !1)
          }, zx.prototype.abs = function() {
            return new zx(Math.abs(this.value))
          }, kx.prototype.abs = function() {
            return new kx(this.value >= 0 ? this.value : -this.value)
          }, fx.prototype.multiply = function(xx) {
            var px, Zx, Px, Ux = jx(xx),
              bx = this.value,
              zx = Ux.value,
              kx = this.sign !== Ux.sign;
            if (Ux.isSmall) {
              if (0 === zx) return Fx[0];
              if (1 === zx) return this;
              if (-1 === zx) return this.kI();
              if ((px = Math.abs(zx)) < gx) return new fx(nx(bx, px), kx);
              zx = ax(px)
            }
            return Zx = bx.length, Px = zx.length, new fx(-.012 * Zx - .012 * Px + 15e-6 * Zx * Px > 0 ? Lx(bx, zx) : hx(bx, zx), kx)
          }, fx.prototype.times = fx.prototype.multiply, zx.prototype._multiplyBySmall = function(xx) {
            return sx(xx.value * this.value) ? new zx(xx.value * this.value) : Tx(Math.abs(xx.value), ax(Math.abs(this.value)), this.sign !== xx.sign)
          }, fx.prototype._multiplyBySmall = function(xx) {
            return 0 === xx.value ? Fx[0] : 1 === xx.value ? this : -1 === xx.value ? this.kI() : Tx(Math.abs(xx.value), this.value, this.sign !== xx.sign)
          }, zx.prototype.multiply = function(xx) {
            return jx(xx)._multiplyBySmall(this)
          }, zx.prototype.times = zx.prototype.multiply, kx.prototype.multiply = function(xx) {
            return new kx(this.value * jx(xx).value)
          }, kx.prototype.times = kx.prototype.multiply, fx.prototype.square = function() {
            return new fx(Cx(this.value), !1)
          }, zx.prototype.square = function() {
            var xx = this.value * this.value;
            return sx(xx) ? new zx(xx) : new fx(Cx(ax(Math.abs(this.value))), !1)
          }, kx.prototype.square = function(xx) {
            return new kx(this.value * this.value)
          }, fx.prototype.divmod = function(xx) {
            var px = Bx(this, xx);
            return {
              quotient: px[0],
              remainder: px[1]
            }
          }, kx.prototype.divmod = zx.prototype.divmod = fx.prototype.divmod, fx.prototype.divide = function(xx) {
            return Bx(this, xx)[0]
          }, kx.prototype.over = kx.prototype.divide = function(xx) {
            return new kx(this.value / jx(xx).value)
          }, zx.prototype.over = zx.prototype.divide = fx.prototype.over = fx.prototype.divide, fx.prototype.mod = function(xx) {
            return Bx(this, xx)[1]
          }, kx.prototype.mod = kx.prototype.remainder = function(xx) {
            return new kx(this.value % jx(xx).value)
          }, zx.prototype.remainder = zx.prototype.mod = fx.prototype.remainder = fx.prototype.mod, fx.prototype.pow = function(xx) {
            var px, gx, Zx, Px = jx(xx),
              Ux = this.value,
              bx = Px.value;
            if (0 === bx) return Fx[1];
            if (0 === Ux) return Fx[0];
            if (1 === Ux) return Fx[1];
            if (-1 === Ux) return Px.isEven() ? Fx[1] : Fx[-1];
            if (Px.sign) return Fx[0];
            if (!Px.isSmall) throw new Error("The exponent " + Px.toString() + " is too large.");
            if (this.isSmall && sx(px = Math.pow(Ux, bx))) return new zx(Ix(px));
            for (gx = this, Zx = Fx[1]; !0 & bx && (Zx = Zx.times(gx), --bx), 0 !== bx;) bx /= 2, gx = gx.square();
            return Zx
          }, zx.prototype.pow = fx.prototype.pow, kx.prototype.pow = function(xx) {
            var px = jx(xx),
              gx = this.value,
              Zx = px.value,
              Px = BigInt(0),
              Ux = BigInt(1),
              bx = BigInt(2);
            if (Zx === Px) return Fx[1];
            if (gx === Px) return Fx[0];
            if (gx === Ux) return Fx[1];
            if (gx === BigInt(-1)) return px.isEven() ? Fx[1] : Fx[-1];
            if (px.isNegative()) return new kx(Px);
            for (var fx = this, zx = Fx[1];
              (Zx & Ux) === Ux && (zx = zx.times(fx), --Zx), Zx !== Px;) Zx /= bx, fx = fx.square();
            return zx
          }, fx.prototype.modPow = function(xx, px) {
            if (xx = jx(xx), (px = jx(px)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var gx = Fx[1],
              Zx = this.mod(px);
            for (xx.isNegative() && (xx = xx.multiply(Fx[-1]), Zx = Zx.modInv(px)); xx.isPositive();) {
              if (Zx.isZero()) return Fx[0];
              xx.isOdd() && (gx = gx.multiply(Zx).mod(px)), xx = xx.divide(2), Zx = Zx.square().mod(px)
            }
            return gx
          }, kx.prototype.modPow = zx.prototype.modPow = fx.prototype.modPow, fx.prototype.compareAbs = function(xx) {
            var px = jx(xx),
              gx = this.value,
              Zx = px.value;
            return px.isSmall ? 1 : ex(gx, Zx)
          }, zx.prototype.compareAbs = function(xx) {
            var px = jx(xx),
              gx = Math.abs(this.value),
              Zx = px.value;
            return px.isSmall ? gx === (Zx = Math.abs(Zx)) ? 0 : gx > Zx ? 1 : -1 : -1
          }, kx.prototype.compareAbs = function(xx) {
            var px = this.value,
              gx = jx(xx).value;
            return (px = px >= 0 ? px : -px) === (gx = gx >= 0 ? gx : -gx) ? 0 : px > gx ? 1 : -1
          }, fx.prototype.compare = function(xx) {
            if (xx === 1 / 0) return -1;
            if (xx === -1 / 0) return 1;
            var px = jx(xx),
              gx = this.value,
              Zx = px.value;
            return this.sign !== px.sign ? px.sign ? 1 : -1 : px.isSmall ? this.sign ? -1 : 1 : ex(gx, Zx) * (this.sign ? -1 : 1)
          }, fx.prototype.compareTo = fx.prototype.compare, zx.prototype.compare = function(xx) {
            if (xx === 1 / 0) return -1;
            if (xx === -1 / 0) return 1;
            var px = jx(xx),
              gx = this.value,
              Zx = px.value;
            return px.isSmall ? gx == Zx ? 0 : gx > Zx ? 1 : -1 : gx < 0 !== px.sign ? gx < 0 ? -1 : 1 : gx < 0 ? 1 : -1
          }, zx.prototype.compareTo = zx.prototype.compare, kx.prototype.compare = function(xx) {
            if (xx === 1 / 0) return -1;
            if (xx === -1 / 0) return 1;
            var px = this.value,
              gx = jx(xx).value;
            return px === gx ? 0 : px > gx ? 1 : -1
          }, kx.prototype.compareTo = kx.prototype.compare, fx.prototype.equals = function(xx) {
            return 0 === this.compare(xx)
          }, kx.prototype.eq = kx.prototype.equals = zx.prototype.eq = zx.prototype.equals = fx.prototype.eq = fx.prototype.equals, fx.prototype.notEquals = function(xx) {
            return 0 !== this.compare(xx)
          }, kx.prototype.neq = kx.prototype.notEquals = zx.prototype.neq = zx.prototype.notEquals = fx.prototype.neq = fx.prototype.notEquals, fx.prototype.greater = function(xx) {
            return this.compare(xx) > 0
          }, kx.prototype.gt = kx.prototype.greater = zx.prototype.gt = zx.prototype.greater = fx.prototype.gt = fx.prototype.greater, fx.prototype.lesser = function(xx) {
            return this.compare(xx) < 0
          }, kx.prototype.lt = kx.prototype.lesser = zx.prototype.lt = zx.prototype.lesser = fx.prototype.lt = fx.prototype.lesser, fx.prototype.greaterOrEquals = function(xx) {
            return this.compare(xx) >= 0
          }, kx.prototype.geq = kx.prototype.greaterOrEquals = zx.prototype.geq = zx.prototype.greaterOrEquals = fx.prototype.geq = fx.prototype.greaterOrEquals, fx.prototype.lesserOrEquals = function(xx) {
            return this.compare(xx) <= 0
          }, kx.prototype.leq = kx.prototype.lesserOrEquals = zx.prototype.leq = zx.prototype.lesserOrEquals = fx.prototype.leq = fx.prototype.lesserOrEquals, fx.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, zx.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, kx.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, fx.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, zx.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, kx.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, fx.prototype.isPositive = function() {
            return !this.sign
          }, zx.prototype.isPositive = function() {
            return this.value > 0
          }, kx.prototype.isPositive = zx.prototype.isPositive, fx.prototype.isNegative = function() {
            return this.sign
          }, zx.prototype.isNegative = function() {
            return this.value < 0
          }, kx.prototype.isNegative = zx.prototype.isNegative, fx.prototype.isUnit = function() {
            return !1
          }, zx.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, kx.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, fx.prototype.isZero = function() {
            return !1
          }, zx.prototype.isZero = function() {
            return 0 === this.value
          }, kx.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, fx.prototype.isDivisibleBy = function(xx) {
            var px = jx(xx);
            return !px.isZero() && (!!px.isUnit() || (0 === px.compareAbs(2) ? this.isEven() : this.mod(px).isZero()))
          }, kx.prototype.isDivisibleBy = zx.prototype.isDivisibleBy = fx.prototype.isDivisibleBy, fx.prototype.isPrime = function(gx) {
            var Zx = Xx(this);
            if (Zx !== xx) return Zx;
            var Px = this.abs(),
              Ux = Px.bitLength();
            if (Ux <= 64) return yx(Px, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var bx = Math.log(2) * Ux.toJSNumber(), Fx = Math.ceil(!0 === gx ? 2 * Math.pow(bx, 2) : bx), fx = [], zx = 0; zx < Fx; zx++) fx.push(px(zx + 2));
            return yx(Px, fx)
          }, kx.prototype.isPrime = zx.prototype.isPrime = fx.prototype.isPrime, fx.prototype.isProbablePrime = function(gx, Zx) {
            var Px = Xx(this);
            if (Px !== xx) return Px;
            for (var Ux = this.abs(), bx = gx === xx ? 5 : gx, Fx = [], fx = 0; fx < bx; fx++) Fx.push(px.randBetween(2, Ux.minus(2), Zx));
            return yx(Ux, Fx)
          }, kx.prototype.isProbablePrime = zx.prototype.isProbablePrime = fx.prototype.isProbablePrime, fx.prototype.modInv = function(xx) {
            for (var gx, Zx, Px, Ux = px.zero, bx = px.one, Fx = jx(xx), fx = this.abs(); !fx.isZero();) gx = Fx.divide(fx), Zx = Ux, Px = Fx, Ux = bx, Fx = fx, bx = Zx.subtract(gx.multiply(bx)), fx = Px.subtract(gx.multiply(fx));
            if (!Fx.isUnit()) throw new Error(this.toString() + " and " + xx.toString() + " are not co-prime");
            return -1 === Ux.compare(0) && (Ux = Ux.add(xx)), this.isNegative() ? Ux.kI() : Ux
          }, kx.prototype.modInv = zx.prototype.modInv = fx.prototype.modInv, fx.prototype.next = function() {
            var xx = this.value;
            return this.sign ? qx(xx, 1, this.sign) : new fx(dx(xx, 1), this.sign)
          }, zx.prototype.next = function() {
            var xx = this.value;
            return xx + 1 < Zx ? new zx(xx + 1) : new fx(Px, !1)
          }, kx.prototype.next = function() {
            return new kx(this.value + BigInt(1))
          }, fx.prototype.prev = function() {
            var xx = this.value;
            return this.sign ? new fx(dx(xx, 1), !0) : qx(xx, 1, this.sign)
          }, zx.prototype.prev = function() {
            var xx = this.value;
            return xx - 1 > -Zx ? new zx(xx - 1) : new fx(Px, !0)
          }, kx.prototype.prev = function() {
            return new kx(this.value - BigInt(1))
          };
          for (var Dx = [1]; 2 * Dx[Dx.length - 1] <= gx;) Dx.push(2 * Dx[Dx.length - 1]);
          var Jx = Dx.length,
            Qx = Dx[Jx - 1];

          function Kx(xx) {
            return Math.abs(xx) <= gx
          }

          function Wx(xx, gx, Zx) {
            gx = jx(gx);
            for (var Px = xx.isNegative(), Ux = gx.isNegative(), bx = Px ? xx.not() : xx, Fx = Ux ? gx.not() : gx, fx = 0, zx = 0, kx = null, sx = null, ax = []; !bx.isZero() || !Fx.isZero();) fx = (kx = Bx(bx, Qx))[1].toJSNumber(), Px && (fx = Qx - 1 - fx), zx = (sx = Bx(Fx, Qx))[1].toJSNumber(), Ux && (zx = Qx - 1 - zx), bx = kx[0], Fx = sx[0], ax.push(Zx(fx, zx));
            for (var wx = 0 !== Zx(Px ? 1 : 0, Ux ? 1 : 0) ? px(-1) : px(0), Nx = ax.length - 1; Nx >= 0; Nx -= 1) wx = wx.multiply(Qx).add(px(ax[Nx]));
            return wx
          }
          fx.prototype.shiftLeft = function(xx) {
            var px = jx(xx).toJSNumber();
            if (!Kx(px)) throw new Error(String(px) + " is too large for shifting.");
            if (px < 0) return this.shiftRight(-px);
            var gx = this;
            if (gx.isZero()) return gx;
            for (; px >= Jx;) gx = gx.multiply(Qx), px -= Jx - 1;
            return gx.multiply(Dx[px])
          }, kx.prototype.shiftLeft = zx.prototype.shiftLeft = fx.prototype.shiftLeft, fx.prototype.shiftRight = function(xx) {
            var px, gx = jx(xx).toJSNumber();
            if (!Kx(gx)) throw new Error(String(gx) + " is too large for shifting.");
            if (gx < 0) return this.shiftLeft(-gx);
            for (var Zx = this; gx >= Jx;) {
              if (Zx.isZero() || Zx.isNegative() && Zx.isUnit()) return Zx;
              Zx = (px = Bx(Zx, Qx))[1].isNegative() ? px[0].prev() : px[0], gx -= Jx - 1
            }
            return (px = Bx(Zx, Dx[gx]))[1].isNegative() ? px[0].prev() : px[0]
          }, kx.prototype.shiftRight = zx.prototype.shiftRight = fx.prototype.shiftRight, fx.prototype.not = function() {
            return this.kI().prev()
          }, kx.prototype.not = zx.prototype.not = fx.prototype.not, fx.prototype.and = function(xx) {
            return Wx(this, xx, (function(xx, px) {
              return xx & px
            }))
          }, kx.prototype.and = zx.prototype.and = fx.prototype.and, fx.prototype.or = function(xx) {
            return Wx(this, xx, (function(xx, px) {
              return xx | px
            }))
          }, kx.prototype.or = zx.prototype.or = fx.prototype.or, fx.prototype.xor = function(xx) {
            return Wx(this, xx, (function(xx, px) {
              return xx ^ px
            }))
          }, kx.prototype.xor = zx.prototype.xor = fx.prototype.xor;
          var tx = 1 << 30;

          function Ox(xx) {
            var px = xx.value,
              Zx = "number" === typeof px ? px | tx : "bigint" === typeof px ? px | BigInt(tx) : px[0] + px[1] * gx | 1073758208;
            return Zx & -Zx
          }

          function Vx(xx, gx) {
            if (gx.compareTo(xx) <= 0) {
              var Zx = Vx(xx, gx.square(gx)),
                Px = Zx.p,
                Ux = Zx.e,
                bx = Px.multiply(gx);
              return bx.compareTo(xx) <= 0 ? {
                p: bx,
                e: 2 * Ux + 1
              } : {
                p: Px,
                e: 2 * Ux
              }
            }
            return {
              p: px(1),
              e: 0
            }
          }

          function Mx(xx, px) {
            return xx = jx(xx), px = jx(px), xx.greater(px) ? xx : px
          }

          function Gx(xx, px) {
            return xx = jx(xx), px = jx(px), xx.lesser(px) ? xx : px
          }

          function Sx(xx, px) {
            if (xx = jx(xx).abs(), px = jx(px).abs(), xx.equals(px)) return xx;
            if (xx.isZero()) return px;
            if (px.isZero()) return xx;
            for (var gx, Zx, Px = Fx[1]; xx.isEven() && px.isEven();) gx = Gx(Ox(xx), Ox(px)), xx = xx.divide(gx), px = px.divide(gx), Px = Px.multiply(gx);
            for (; xx.isEven();) xx = xx.divide(Ox(xx));
            do {
              for (; px.isEven();) px = px.divide(Ox(px));
              xx.greater(px) && (Zx = px, px = xx, xx = Zx), px = px.subtract(xx)
            } while (!px.isZero());
            return Px.isUnit() ? xx : xx.multiply(Px)
          }
          fx.prototype.bitLength = function() {
            var xx = this;
            return xx.compareTo(px(0)) < 0 && (xx = xx.kI().subtract(px(1))), 0 === xx.compareTo(px(0)) ? px(0) : px(Vx(xx, px(2)).e).add(px(1))
          }, kx.prototype.bitLength = zx.prototype.bitLength = fx.prototype.bitLength;
          var ux = function(xx, px, gx, Zx) {
            gx = gx || Ux, xx = String(xx), Zx || (xx = xx.toLowerCase(), gx = gx.toLowerCase());
            var Px, bx = xx.length,
              Fx = Math.abs(px),
              fx = {};
            for (Px = 0; Px < gx.length; Px++) fx[gx[Px]] = Px;
            for (Px = 0; Px < bx; Px++)
              if ("-" !== (sx = xx[Px]) && sx in fx && fx[sx] >= Fx) {
                if ("1" === sx && 1 === Fx) continue;
                throw new Error(sx + " is not a valid digit in base " + px + ".")
              } px = jx(px);
            var zx = [],
              kx = "-" === xx[0];
            for (Px = kx ? 1 : 0; Px < xx.length; Px++) {
              var sx;
              if ((sx = xx[Px]) in fx) zx.push(jx(fx[sx]));
              else {
                if ("<" !== sx) throw new Error(sx + " is not a valid character");
                var ax = Px;
                do {
                  Px++
                } while (">" !== xx[Px] && Px < xx.length);
                zx.push(jx(xx.slice(ax + 1, Px)))
              }
            }
            return ix(zx, px, kx)
          };

          function ix(xx, px, gx) {
            var Zx, Px = Fx[0],
              Ux = Fx[1];
            for (Zx = xx.length - 1; Zx >= 0; Zx--) Px = Px.add(xx[Zx].times(Ux)), Ux = Ux.times(px);
            return gx ? Px.kI() : Px
          }

          function rx(xx, gx) {
            if ((gx = px(gx)).isZero()) {
              if (xx.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (gx.equals(-1)) {
              if (xx.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (xx.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-xx.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Zx = Array.apply(null, Array(xx.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Zx.unshift([1]), {
                value: [].concat.apply([], Zx),
                isNegative: !1
              }
            }
            var Px = !1;
            if (xx.isNegative() && gx.isPositive() && (Px = !0, xx = xx.abs()), gx.isUnit()) return xx.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(xx.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Px
            };
            for (var Ux, bx = [], Fx = xx; Fx.isNegative() || Fx.compareAbs(gx) >= 0;) {
              Ux = Fx.divmod(gx), Fx = Ux.quotient;
              var fx = Ux.remainder;
              fx.isNegative() && (fx = gx.minus(fx).abs(), Fx = Fx.next()), bx.push(fx.toJSNumber())
            }
            return bx.push(Fx.toJSNumber()), {
              value: bx.reverse(),
              isNegative: Px
            }
          }

          function mx(xx, px, gx) {
            var Zx = rx(xx, px);
            return (Zx.isNegative ? "-" : "") + Zx.value.map((function(xx) {
              return function(xx, px) {
                return xx < (px = px || Ux).length ? px[xx] : "<" + xx + ">"
              }(xx, gx)
            })).join("")
          }

          function Ex(xx) {
            if (sx(+xx)) {
              var px = +xx;
              if (px === Ix(px)) return bx ? new kx(BigInt(px)) : new zx(px);
              throw new Error("Invalid integer: " + xx)
            }
            var gx = "-" === xx[0];
            gx && (xx = xx.slice(1));
            var Zx = xx.split(/e/i);
            if (Zx.length > 2) throw new Error("Invalid integer: " + Zx.join("e"));
            if (2 === Zx.length) {
              var Px = Zx[1];
              if ("+" === Px[0] && (Px = Px.slice(1)), (Px = +Px) !== Ix(Px) || !sx(Px)) throw new Error("Invalid integer: " + Px + " is not a valid exponent.");
              var Ux = Zx[0],
                Fx = Ux.indexOf(".");
              if (Fx >= 0 && (Px -= Ux.length - Fx - 1, Ux = Ux.slice(0, Fx) + Ux.slice(Fx + 1)), Px < 0) throw new Error("Cannot include negative exponent part for integers");
              xx = Ux += new Array(Px + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(xx)) throw new Error("Invalid integer: " + xx);
            if (bx) return new kx(BigInt(gx ? "-" + xx : xx));
            for (var ax = [], wx = xx.length, lx = wx - 7; wx > 0;) ax.push(+xx.slice(lx, wx)), (lx -= 7) < 0 && (lx = 0), wx -= 7;
            return Nx(ax), new fx(ax, gx)
          }

          function jx(xx) {
            return "number" === typeof xx ? function(xx) {
              if (bx) return new kx(BigInt(xx));
              if (sx(xx)) {
                if (xx !== Ix(xx)) throw new Error(xx + " is not an integer.");
                return new zx(xx)
              }
              return Ex(xx.toString())
            }(xx) : "string" === typeof xx ? Ex(xx) : "bigint" === typeof xx ? new kx(xx) : xx
          }
          fx.prototype.toArray = function(xx) {
            return rx(this, xx)
          }, zx.prototype.toArray = function(xx) {
            return rx(this, xx)
          }, kx.prototype.toArray = function(xx) {
            return rx(this, xx)
          }, fx.prototype.toString = function(px, gx) {
            if (px === xx && (px = 10), 10 !== px || gx) return mx(this, px, gx);
            for (var Zx, Px = this.value, Ux = Px.length, bx = String(Px[--Ux]); --Ux >= 0;) Zx = String(Px[Ux]), bx += "0000000".slice(Zx.length) + Zx;
            return (this.sign ? "-" : "") + bx
          }, zx.prototype.toString = function(px, gx) {
            return px === xx && (px = 10), 10 != px || gx ? mx(this, px, gx) : String(this.value)
          }, kx.prototype.toString = zx.prototype.toString, kx.prototype.toJSON = fx.prototype.toJSON = zx.prototype.toJSON = function() {
            return this.toString()
          }, fx.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, fx.prototype.toJSNumber = fx.prototype.valueOf, zx.prototype.valueOf = function() {
            return this.value
          }, zx.prototype.toJSNumber = zx.prototype.valueOf, kx.prototype.valueOf = kx.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Rx = 0; Rx < 1e3; Rx++) Fx[Rx] = jx(Rx), Rx > 0 && (Fx[-Rx] = jx(-Rx));
          return Fx.one = Fx[1], Fx.zero = Fx[0], Fx.minusOne = Fx[-1], Fx.max = Mx, Fx.min = Gx, Fx.gcd = Sx, Fx.lcm = function(xx, px) {
            return xx = jx(xx).abs(), px = jx(px).abs(), xx.divide(Sx(xx, px)).multiply(px)
          }, Fx.isInstance = function(xx) {
            return xx instanceof fx || xx instanceof zx || xx instanceof kx
          }, Fx.randBetween = function(xx, px, Zx) {
            xx = jx(xx), px = jx(px);
            var Px = Zx || Math.random,
              Ux = Gx(xx, px),
              bx = Mx(xx, px).subtract(Ux).add(1);
            if (bx.isSmall) return Ux.add(Math.floor(Px() * bx));
            for (var fx = rx(bx, gx).value, zx = [], kx = !0, sx = 0; sx < fx.length; sx++) {
              var ax = kx ? fx[sx] + (sx + 1 < fx.length ? fx[sx + 1] / gx : 0) : gx,
                wx = Ix(Px() * ax);
              zx.push(wx), wx < fx[sx] && (kx = !1)
            }
            return Ux.add(Fx.ps(zx, gx, !1))
          }, Fx.ps = function(xx, px, gx) {
            return ix(xx.map(jx), jx(px || 10), gx)
          }, Fx
        }();
        xx.hasOwnProperty("exports") && (xx.exports = px)
      }(Jg)), Jg.exports),
      Kg = Ux(Qg);

    function Wg(xx, px, gx) {
      let Zx = 0;
      for (let Px = 0; Px < gx; Px++) {
        const gx = xx[px + Px];
        if (void 0 === gx) break;
        Zx += gx * 16 ** Px
      }
      return Zx
    }

    function tg(xx) {
      const px = [];
      for (let gx = 0; gx < xx.length; gx++) {
        let Zx = Number(xx[gx]);
        for (let xx = 0; Zx || xx < px.length; xx++) Zx += 10 * (px[xx] || 0), px[xx] = Zx % 16, Zx = (Zx - px[xx]) / 16
      }
      return px
    }
    class Og {
      static fromString(xx) {
        return new Og(function(xx) {
          const px = tg(xx),
            gx = Array(4);
          for (let Zx = 0; Zx < 4; Zx++) gx[3 - Zx] = Wg(px, 4 * Zx, 4);
          return gx
        }(xx), xx)
      }
      static fromBit(xx) {
        const px = Array(4),
          gx = Math.floor(xx / 16);
        for (let Zx = 0; Zx < 4; Zx++) px[3 - Zx] = Zx === gx ? 1 << xx - 16 * gx : 0;
        return new Og(px)
      }
      constructor(xx, px) {
        this.parts = xx, this.str = px
      }
      and(xx) {
        let {
          parts: px
        } = xx;
        return new Og(this.parts.map(((xx, gx) => xx & px[gx])))
      }
      or(xx) {
        let {
          parts: px
        } = xx;
        return new Og(this.parts.map(((xx, gx) => xx | px[gx])))
      }
      xor(xx) {
        let {
          parts: px
        } = xx;
        return new Og(this.parts.map(((xx, gx) => xx ^ px[gx])))
      }
      not() {
        return new Og(this.parts.map((xx => ~xx)))
      }
      equals(xx) {
        let {
          parts: px
        } = xx;
        return this.parts.every(((xx, gx) => xx === px[gx]))
      }
      toString() {
        if (null != this.str) return this.str;
        const xx = new Array(16);
        return this.parts.forEach(((px, gx) => {
          const Zx = tg(px.toString());
          for (let Px = 0; Px < 4; Px++) xx[Px + 4 * gx] = Zx[3 - Px] || 0
        })), this.str = Kg.ps(xx, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Vg = function() {
      try {
        return BigInt, !0
      } catch (xx) {
        return !1
      }
    }();
    Vg && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Mg = {},
      Gg = Vg ? function(xx) {
        return BigInt(xx)
      } : function(xx) {
        return xx instanceof Og ? xx : ("number" === typeof xx && (xx = xx.toString()), null != Mg[xx] || (Mg[xx] = Og.fromString(xx)), Mg[xx])
      },
      Sg = Gg(0),
      ug = Vg ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sg)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sg;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg).and(xx)
      },
      ig = Vg ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sg)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sg;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg).or(xx)
      },
      rg = Vg ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sg)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sg;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg).xor(xx)
      },
      mg = Vg ? function(xx, px) {
        return xx === px
      } : function(xx, px) {
        return null == xx || null == px ? xx == px : xx.equals(px)
      };
    var Eg, jg, Rg, Ag, xZ = {
      combine: function() {
        let xx = arguments.length <= 0 ? void 0 : arguments[0];
        for (let px = 1; px < arguments.length; px++) xx = ig(xx, px < 0 || arguments.length <= px ? void 0 : arguments[px]);
        return xx
      },
      add: function(xx, px) {
        return px === Sg ? xx : ig(xx, px)
      },
      remove: function(xx, px) {
        return px === Sg ? xx : rg(xx, ug(xx, px))
      },
      filter: ug,
      invert: Vg ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sg).not()
      },
      has: function(xx, px) {
        return mg(ug(xx, px), px)
      },
      hasAny: function(xx, px) {
        return !mg(ug(xx, px), Sg)
      },
      equals: mg,
      deserialize: Gg,
      getFlag: Vg ? function(xx) {
        return BigInt(1) << BigInt(xx)
      } : function(xx) {
        return Og.fromBit(xx)
      }
    };
    ! function(xx) {
      xx[xx.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", xx[xx.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", xx[xx.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", xx[xx.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", xx[xx.RATELIMITED = 4002] = "RATELIMITED", xx[xx.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", xx[xx.INVALID_VERSION = 4004] = "INVALID_VERSION", xx[xx.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Eg || (Eg = {})),
    function(xx) {
      xx[xx.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", xx[xx.INVALID_COMMAND = 4002] = "INVALID_COMMAND", xx[xx.INVALID_GUILD = 4003] = "INVALID_GUILD", xx[xx.INVALID_EVENT = 4004] = "INVALID_EVENT", xx[xx.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", xx[xx.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", xx[xx.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", xx[xx.INVALID_TOKEN = 4009] = "INVALID_TOKEN", xx[xx.INVALID_USER = 4010] = "INVALID_USER"
    }(jg || (jg = {})),
    function(xx) {
      xx.LANDSCAPE = "landscape", xx.PORTRAIT = "portrait"
    }(Rg || (Rg = {})),
    function(xx) {
      xx.MOBILE = "mobile", xx.DESKTOP = "desktop"
    }(Ag || (Ag = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: xZ.getFlag(0),
      KICK_MEMBERS: xZ.getFlag(1),
      BAN_MEMBERS: xZ.getFlag(2),
      ADMINISTRATOR: xZ.getFlag(3),
      MANAGE_CHANNELS: xZ.getFlag(4),
      MANAGE_GUILD: xZ.getFlag(5),
      ADD_REACTIONS: xZ.getFlag(6),
      VIEW_AUDIT_LOG: xZ.getFlag(7),
      PRIORITY_SPEAKER: xZ.getFlag(8),
      STREAM: xZ.getFlag(9),
      VIEW_CHANNEL: xZ.getFlag(10),
      SEND_MESSAGES: xZ.getFlag(11),
      SEND_TTS_MESSAGES: xZ.getFlag(12),
      MANAGE_MESSAGES: xZ.getFlag(13),
      EMBED_LINKS: xZ.getFlag(14),
      ATTACH_FILES: xZ.getFlag(15),
      READ_MESSAGE_HISTORY: xZ.getFlag(16),
      MENTION_EVERYONE: xZ.getFlag(17),
      USE_EXTERNAL_EMOJIS: xZ.getFlag(18),
      VIEW_GUILD_INSIGHTS: xZ.getFlag(19),
      CONNECT: xZ.getFlag(20),
      SPEAK: xZ.getFlag(21),
      MUTE_MEMBERS: xZ.getFlag(22),
      DEAFEN_MEMBERS: xZ.getFlag(23),
      MOVE_MEMBERS: xZ.getFlag(24),
      USE_VAD: xZ.getFlag(25),
      CHANGE_NICKNAME: xZ.getFlag(26),
      MANAGE_NICKNAMES: xZ.getFlag(27),
      MANAGE_ROLES: xZ.getFlag(28),
      MANAGE_WEBHOOKS: xZ.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: xZ.getFlag(30),
      USE_APPLICATION_COMMANDS: xZ.getFlag(31),
      REQUEST_TO_SPEAK: xZ.getFlag(32),
      MANAGE_EVENTS: xZ.getFlag(33),
      MANAGE_THREADS: xZ.getFlag(34),
      CREATE_PUBLIC_THREADS: xZ.getFlag(35),
      CREATE_PRIVATE_THREADS: xZ.getFlag(36),
      USE_EXTERNAL_STICKERS: xZ.getFlag(37),
      SEND_MESSAGES_IN_THREADS: xZ.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: xZ.getFlag(39),
      MODERATE_MEMBERS: xZ.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: xZ.getFlag(41),
      USE_SOUNDBOARD: xZ.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: xZ.getFlag(43),
      CREATE_EVENTS: xZ.getFlag(44),
      USE_EXTERNAL_SOUNDS: xZ.getFlag(45),
      SEND_VOICE_MESSAGES: xZ.getFlag(46),
      SEND_POLLS: xZ.getFlag(49),
      USE_EXTERNAL_APPS: xZ.getFlag(50)
    });

    function pZ(xx) {
      return Hg((px => {
        var gx;
        const [Zx] = null !== (gx = Object.entries(xx).find((xx => {
          let [, gx] = xx;
          return gx === px
        }))) && void 0 !== gx ? gx : [];
        return null != px && void 0 === Zx ? xx.UNHANDLED : px
      }), Ep().or(jp()))
    }

    function gZ(xx) {
      const px = ip().transform((px => {
        const gx = xx.safeParse(px);
        return gx.success ? gx.data : xx._def.defaultValue()
      }));
      return px.overlayType = xx, px
    }
    const ZZ = Dg.object({
        image_url: Dg.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      PZ = Dg.object({
        mediaUrl: Dg.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      UZ = Dg.object({
        access_token: Dg.union([Dg.string(), Dg.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      bZ = Dg.object({
        access_token: Dg.string(),
        user: Dg.object({
          username: Dg.string(),
          discriminator: Dg.string(),
          id: Dg.string(),
          avatar: Dg.union([Dg.string(), Dg.null()]).optional(),
          public_flags: Dg.number(),
          global_name: Dg.union([Dg.string(), Dg.null()]).optional()
        }),
        scopes: Dg.array(gZ(Dg.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Dg.literal(-1)).default(-1))),
        expires: Dg.string(),
        application: Dg.object({
          description: Dg.string(),
          icon: Dg.union([Dg.string(), Dg.null()]).optional(),
          id: Dg.string(),
          rpc_origins: Dg.array(Dg.string()).optional(),
          name: Dg.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      FZ = Dg.object({
        participants: Dg.array(Dg.object({
          id: Dg.string(),
          username: Dg.string(),
          global_name: Dg.union([Dg.string(), Dg.null()]).optional(),
          discriminator: Dg.string(),
          avatar: Dg.union([Dg.string(), Dg.null()]).optional(),
          flags: Dg.number(),
          bot: Dg.boolean(),
          avatar_decoration_data: Dg.union([Dg.object({
            asset: Dg.union([Dg.string(), Dg.null()]).optional(),
            skuId: Dg.string().optional(),
            expiresAt: Dg.number().optional()
          }), Dg.null()]).optional(),
          premium_type: Dg.union([Dg.number(), Dg.null()]).optional(),
          nickname: Dg.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      fZ = Dg.object({
        command: Dg.string(),
        options: Dg.array(Dg.object({
          name: Dg.string(),
          value: Dg.string()
        })).optional(),
        content: Dg.string().max(2e3).optional(),
        require_launch_channel: Dg.boolean().optional(),
        preview_image: Dg.object({
          height: Dg.number(),
          url: Dg.string(),
          width: Dg.number()
        }).optional(),
        components: Dg.array(Dg.object({
          type: Dg.literal(1),
          components: Dg.array(Dg.object({
            type: Dg.literal(2),
            style: Dg.number().gte(1).lte(5),
            label: Dg.string().max(80).optional(),
            custom_id: Dg.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Dg.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      zZ = Dg.object({
        success: Dg.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      kZ = Dg.object({
        custom_id: Dg.string().max(64).optional(),
        message: Dg.string().max(1e3),
        link_id: Dg.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      sZ = Dg.object({
        success: Dg.boolean(),
        didCopyLink: Dg.boolean(),
        didSendMessage: Dg.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      aZ = Dg.object({
        relationships: Dg.array(Dg.object({
          type: Dg.number(),
          user: Dg.object({
            id: Dg.string(),
            username: Dg.string(),
            global_name: Dg.union([Dg.string(), Dg.null()]).optional(),
            discriminator: Dg.string(),
            avatar: Dg.union([Dg.string(), Dg.null()]).optional(),
            flags: Dg.number(),
            bot: Dg.boolean(),
            avatar_decoration_data: Dg.union([Dg.object({
              asset: Dg.union([Dg.string(), Dg.null()]).optional(),
              skuId: Dg.string().optional(),
              expiresAt: Dg.number().optional()
            }), Dg.null()]).optional(),
            premium_type: Dg.union([Dg.number(), Dg.null()]).optional()
          }),
          presence: Dg.object({
            status: Dg.string(),
            activity: Dg.union([Dg.object({
              session_id: Dg.string().optional(),
              type: Dg.number().optional(),
              name: Dg.string(),
              url: Dg.union([Dg.string(), Dg.null()]).optional(),
              application_id: Dg.string().optional(),
              status_display_type: Dg.number().optional(),
              state: Dg.string().optional(),
              state_url: Dg.string().optional(),
              details: Dg.string().optional(),
              details_url: Dg.string().optional(),
              emoji: Dg.union([Dg.object({
                name: Dg.string(),
                id: Dg.union([Dg.string(), Dg.null()]).optional(),
                animated: Dg.union([Dg.boolean(), Dg.null()]).optional()
              }), Dg.null()]).optional(),
              assets: Dg.object({
                large_image: Dg.string().optional(),
                large_text: Dg.string().optional(),
                large_url: Dg.string().optional(),
                small_image: Dg.string().optional(),
                small_text: Dg.string().optional(),
                small_url: Dg.string().optional()
              }).optional(),
              timestamps: Dg.object({
                start: Dg.number().optional(),
                end: Dg.number().optional()
              }).optional(),
              party: Dg.object({
                id: Dg.string().optional(),
                size: Dg.array(Dg.number()).min(2).max(2).optional(),
                privacy: Dg.number().optional()
              }).optional(),
              secrets: Dg.object({
                match: Dg.string().optional(),
                join: Dg.string().optional()
              }).optional(),
              sync_id: Dg.string().optional(),
              created_at: Dg.number().optional(),
              instance: Dg.boolean().optional(),
              flags: Dg.number().optional(),
              metadata: Dg.object({}).optional(),
              platform: Dg.string().optional(),
              supported_platforms: Dg.array(Dg.string()).optional(),
              buttons: Dg.array(Dg.string()).optional(),
              hangStatus: Dg.string().optional()
            }), Dg.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      wZ = Dg.object({
        user_id: Dg.string(),
        content: Dg.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      NZ = Dg.object({
        id: Dg.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      lZ = Dg.union([Dg.object({
        id: Dg.string(),
        username: Dg.string(),
        global_name: Dg.union([Dg.string(), Dg.null()]).optional(),
        discriminator: Dg.string(),
        avatar: Dg.union([Dg.string(), Dg.null()]).optional(),
        flags: Dg.number(),
        bot: Dg.boolean(),
        avatar_decoration_data: Dg.union([Dg.object({
          asset: Dg.union([Dg.string(), Dg.null()]).optional(),
          skuId: Dg.string().optional(),
          expiresAt: Dg.number().optional()
        }), Dg.null()]).optional(),
        premium_type: Dg.union([Dg.number(), Dg.null()]).optional()
      }), Dg.null()]),
      IZ = Dg.object({
        quest_id: Dg.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      cZ = Dg.object({
        quest_id: Dg.string(),
        is_enrolled: Dg.boolean(),
        enrolled_at: Dg.union([Dg.string(), Dg.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      vZ = Dg.object({
        quest_id: Dg.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      dZ = Dg.object({
        success: Dg.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      YZ = Dg.object({
        quest_id: Dg.string(),
        enrolled_at: Dg.union([Dg.string(), Dg.null()]).optional(),
        completed_at: Dg.union([Dg.string(), Dg.null()]).optional(),
        external_cta_url: Dg.string()
      }).describe('Response for "GET_QUEST" Command'),
      qZ = Dg.object({
        ticket: Dg.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var hZ;
    ! function(xx) {
      xx.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", xx.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", xx.AUTHENTICATE = "AUTHENTICATE", xx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", xx.SHARE_INTERACTION = "SHARE_INTERACTION", xx.SHARE_LINK = "SHARE_LINK", xx.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", xx.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", xx.GET_USER = "GET_USER", xx.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", xx.QUEST_START_TIMER = "QUEST_START_TIMER", xx.GET_QUEST = "GET_QUEST", xx.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(hZ || (hZ = {}));
    const nZ = Dg.object({}).optional().nullable(),
      oZ = Dg.void(),
      LZ = {
        [hZ.INITIATE_IMAGE_UPLOAD]: {
          request: oZ,
          response: ZZ
        },
        [hZ.OPEN_SHARE_MOMENT_DIALOG]: {
          request: PZ,
          response: nZ
        },
        [hZ.AUTHENTICATE]: {
          request: UZ,
          response: bZ
        },
        [hZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: oZ,
          response: FZ
        },
        [hZ.SHARE_INTERACTION]: {
          request: fZ,
          response: zZ
        },
        [hZ.SHARE_LINK]: {
          request: kZ,
          response: sZ
        },
        [hZ.GET_RELATIONSHIPS]: {
          request: oZ,
          response: aZ
        },
        [hZ.INVITE_USER_EMBEDDED]: {
          request: wZ,
          response: nZ
        },
        [hZ.GET_USER]: {
          request: NZ,
          response: lZ
        },
        [hZ.GET_QUEST_ENROLLMENT_STATUS]: {
          request: IZ,
          response: cZ
        },
        [hZ.QUEST_START_TIMER]: {
          request: vZ,
          response: dZ
        },
        [hZ.GET_QUEST]: {
          request: oZ,
          response: YZ
        },
        [hZ.REQUEST_PROXY_TICKET_REFRESH]: {
          request: oZ,
          response: qZ
        }
      },
      TZ = "DISPATCH";
    var CZ;
    ! function(xx) {
      xx.AUTHORIZE = "AUTHORIZE", xx.GET_GUILDS = "GET_GUILDS", xx.GET_GUILD = "GET_GUILD", xx.GET_CHANNEL = "GET_CHANNEL", xx.GET_CHANNELS = "GET_CHANNELS", xx.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", xx.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", xx.SUBSCRIBE = "SUBSCRIBE", xx.UNSUBSCRIBE = "UNSUBSCRIBE", xx.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", xx.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", xx.SET_ACTIVITY = "SET_ACTIVITY", xx.GET_SKUS = "GET_SKUS", xx.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", xx.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", xx.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", xx.START_PURCHASE = "START_PURCHASE", xx.SET_CONFIG = "SET_CONFIG", xx.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", xx.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", xx.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", xx.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", xx.CAPTURE_LOG = "CAPTURE_LOG", xx.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", xx.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", xx.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", xx.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", xx.AUTHENTICATE = "AUTHENTICATE", xx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", xx.GET_QUEST = "GET_QUEST", xx.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", xx.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", xx.GET_USER = "GET_USER", xx.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", xx.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", xx.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", xx.QUEST_START_TIMER = "QUEST_START_TIMER", xx.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", xx.SHARE_INTERACTION = "SHARE_INTERACTION", xx.SHARE_LINK = "SHARE_LINK"
    }(CZ || (CZ = {}));
    const HZ = kg({
        cmd: Ep(),
        data: bg(),
        evt: Pg(),
        nonce: Ep()
      }).passthrough(),
      BZ = (pZ(Object.assign(Object.assign({}, bZ.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), aZ.shape.relationships.element),
      eZ = kg({
        id: Ep(),
        username: Ep(),
        discriminator: Ep(),
        global_name: Ep().optional().nullable(),
        avatar: Ep().optional().nullable(),
        avatar_decoration_data: kg({
          asset: Ep(),
          sku_id: Ep().optional()
        }).nullable(),
        bot: xg(),
        flags: jp().optional().nullable(),
        premium_type: jp().optional().nullable()
      }),
      XZ = kg({
        user: eZ,
        nick: Ep().optional().nullable(),
        roles: zg(Ep()),
        joined_at: Ep(),
        deaf: xg(),
        mute: xg()
      }),
      yZ = kg({
        user_id: Ep(),
        nick: Ep().optional().nullable(),
        guild_id: Ep(),
        avatar: Ep().optional().nullable(),
        avatar_decoration_data: kg({
          asset: Ep(),
          sku_id: Ep().optional().nullable()
        }).optional().nullable(),
        color_string: Ep().optional().nullable()
      }),
      DZ = kg({
        id: Ep(),
        name: Ep().optional().nullable(),
        roles: zg(Ep()).optional().nullable(),
        user: eZ.optional().nullable(),
        require_colons: xg().optional().nullable(),
        managed: xg().optional().nullable(),
        animated: xg().optional().nullable(),
        available: xg().optional().nullable()
      }),
      JZ = kg({
        mute: xg(),
        deaf: xg(),
        self_mute: xg(),
        self_deaf: xg(),
        suppress: xg()
      }),
      QZ = kg({
        mute: xg(),
        nick: Ep(),
        user: eZ,
        voice_state: JZ,
        volume: jp()
      }),
      KZ = pZ({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      WZ = kg({
        name: Ep(),
        type: jp(),
        url: Ep().optional().nullable(),
        created_at: jp().optional().nullable(),
        timestamps: kg({
          start: jp(),
          end: jp()
        }).partial().optional().nullable(),
        application_id: Ep().optional().nullable(),
        details: Ep().optional().nullable(),
        details_url: Ep().url().optional().nullable(),
        state: Ep().optional().nullable(),
        state_url: Ep().url().optional().nullable(),
        emoji: DZ.optional().nullable(),
        party: kg({
          id: Ep().optional().nullable(),
          size: zg(jp()).optional().nullable()
        }).optional().nullable(),
        assets: kg({
          large_image: Ep().nullable(),
          large_text: Ep().nullable(),
          large_url: Ep().url().optional().nullable(),
          small_image: Ep().nullable(),
          small_text: Ep().nullable(),
          small_url: Ep().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: kg({
          join: Ep(),
          match: Ep()
        }).partial().optional().nullable(),
        instance: xg().optional().nullable(),
        flags: jp().optional().nullable()
      }),
      tZ = kg({
        id: Ep(),
        type: pZ({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Ep(),
        deny: Ep()
      }),
      OZ = {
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
      VZ = kg({
        id: Ep(),
        type: pZ(OZ),
        guild_id: Ep().optional().nullable(),
        position: jp().optional().nullable(),
        permission_overwrites: zg(tZ).optional().nullable(),
        name: Ep().optional().nullable(),
        topic: Ep().optional().nullable(),
        nsfw: xg().optional().nullable(),
        last_message_id: Ep().optional().nullable(),
        bitrate: jp().optional().nullable(),
        user_limit: jp().optional().nullable(),
        rate_limit_per_user: jp().optional().nullable(),
        recipients: zg(eZ).optional().nullable(),
        icon: Ep().optional().nullable(),
        owner_id: Ep().optional().nullable(),
        application_id: Ep().optional().nullable(),
        parent_id: Ep().optional().nullable(),
        last_pin_timestamp: Ep().optional().nullable()
      }),
      MZ = kg({
        user: eZ,
        guild_id: Ep(),
        status: KZ,
        activities: zg(WZ),
        client_status: kg({
          desktop: KZ,
          mobile: KZ,
          web: KZ
        }).partial()
      }),
      GZ = kg({
        id: Ep(),
        name: Ep(),
        color: jp(),
        hoist: xg(),
        position: jp(),
        permissions: Ep(),
        managed: xg(),
        mentionable: xg()
      }),
      SZ = (kg({
        id: Ep(),
        name: Ep(),
        owner_id: Ep(),
        icon: Ep().nullable(),
        icon_hash: Ep().optional().nullable(),
        splash: Ep().nullable(),
        discovery_splash: Ep().nullable(),
        owner: xg().optional().nullable(),
        permissions: Ep().optional().nullable(),
        region: Ep(),
        afk_channel_id: Ep().nullable(),
        afk_timeout: jp(),
        widget_enabled: xg().optional().nullable(),
        widget_channel_id: Ep().optional().nullable(),
        verification_level: jp(),
        default_message_notifications: jp(),
        explicit_content_filter: jp(),
        roles: zg(GZ),
        emojis: zg(DZ),
        features: zg(Ep()),
        mfa_level: jp(),
        application_id: Ep().nullable(),
        system_channel_id: Ep().nullable(),
        system_channel_flags: jp(),
        rules_channel_id: Ep().nullable(),
        joined_at: Ep().optional().nullable(),
        large: xg().optional().nullable(),
        unavailable: xg().optional().nullable(),
        member_count: jp().optional().nullable(),
        voice_states: zg(JZ).optional().nullable(),
        members: zg(XZ).optional().nullable(),
        channels: zg(VZ).optional().nullable(),
        presences: zg(MZ).optional().nullable(),
        max_presences: jp().optional().nullable(),
        max_members: jp().optional().nullable(),
        vanity_url_code: Ep().nullable(),
        description: Ep().nullable(),
        banner: Ep().nullable(),
        premium_tier: jp(),
        premium_subscription_count: jp().optional().nullable(),
        preferred_locale: Ep(),
        public_updates_channel_id: Ep().nullable(),
        max_video_channel_users: jp().optional().nullable(),
        approximate_member_count: jp().optional().nullable(),
        approximate_presence_count: jp().optional().nullable()
      }), kg({
        id: Ep(),
        guild_id: Ep(),
        type: jp(),
        name: Ep()
      })),
      uZ = kg({
        id: Ep(),
        filename: Ep(),
        size: jp(),
        url: Ep(),
        proxy_url: Ep(),
        height: jp().optional().nullable(),
        width: jp().optional().nullable()
      }),
      iZ = kg({
        text: Ep(),
        icon_url: Ep().optional().nullable(),
        proxy_icon_url: Ep().optional().nullable()
      }),
      rZ = kg({
        url: Ep().optional().nullable(),
        proxy_url: Ep().optional().nullable(),
        height: jp().optional().nullable(),
        width: jp().optional().nullable()
      }),
      mZ = rZ.omit({
        proxy_url: !0
      }),
      EZ = kg({
        name: Ep().optional().nullable(),
        url: Ep().optional().nullable()
      }),
      jZ = kg({
        name: Ep().optional().nullable(),
        url: Ep().optional().nullable(),
        icon_url: Ep().optional().nullable(),
        proxy_icon_url: Ep().optional().nullable()
      }),
      RZ = kg({
        name: Ep(),
        value: Ep(),
        inline: xg()
      }),
      AZ = kg({
        title: Ep().optional().nullable(),
        type: Ep().optional().nullable(),
        description: Ep().optional().nullable(),
        url: Ep().optional().nullable(),
        timestamp: Ep().optional().nullable(),
        color: jp().optional().nullable(),
        footer: iZ.optional().nullable(),
        image: rZ.optional().nullable(),
        thumbnail: rZ.optional().nullable(),
        video: mZ.optional().nullable(),
        provider: EZ.optional().nullable(),
        author: jZ.optional().nullable(),
        fields: zg(RZ).optional().nullable()
      }),
      xP = kg({
        count: jp(),
        me: xg(),
        emoji: DZ
      }),
      pP = kg({
        type: jp(),
        party_id: Ep().optional().nullable()
      }),
      gP = kg({
        id: Ep(),
        cover_image: Ep().optional().nullable(),
        description: Ep(),
        icon: Ep().optional().nullable(),
        name: Ep()
      }),
      ZP = kg({
        message_id: Ep().optional().nullable(),
        channel_id: Ep().optional().nullable(),
        guild_id: Ep().optional().nullable()
      }),
      PP = kg({
        id: Ep(),
        channel_id: Ep(),
        guild_id: Ep().optional().nullable(),
        author: eZ.optional().nullable(),
        member: XZ.optional().nullable(),
        content: Ep(),
        timestamp: Ep(),
        edited_timestamp: Ep().optional().nullable(),
        tts: xg(),
        mention_everyone: xg(),
        mentions: zg(eZ),
        mention_roles: zg(Ep()),
        mention_channels: zg(SZ),
        attachments: zg(uZ),
        embeds: zg(AZ),
        reactions: zg(xP).optional().nullable(),
        nonce: ag([Ep(), jp()]).optional().nullable(),
        pinned: xg(),
        webhook_id: Ep().optional().nullable(),
        type: jp(),
        activity: pP.optional().nullable(),
        application: gP.optional().nullable(),
        message_reference: ZP.optional().nullable(),
        flags: jp().optional().nullable(),
        stickers: zg(bg()).optional().nullable(),
        referenced_message: bg().optional().nullable()
      }),
      UP = kg({
        id: Ep(),
        name: Ep()
      }),
      bP = kg({
        type: pZ({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: jp(),
        name: Ep()
      }),
      FP = kg({
        type: pZ({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: xg(),
        threshold: jp(),
        shortcut: zg(bP),
        delay: jp()
      }),
      fP = kg({
        device_id: Ep(),
        volume: jp(),
        available_devices: zg(UP)
      }),
      zP = (kg({
        type: pZ({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Ep(),
        vendor: kg({
          name: Ep(),
          url: Ep()
        }),
        model: kg({
          name: Ep(),
          url: Ep()
        }),
        related: zg(Ep()),
        echo_cancellation: xg().optional().nullable(),
        noise_suppression: xg().optional().nullable(),
        automatic_gain_control: xg().optional().nullable(),
        hardware_mute: xg().optional().nullable()
      }), kg({
        id: Ep(),
        name: Ep(),
        type: pZ({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: kg({
          amount: jp(),
          currency: Ep()
        }),
        application_id: Ep(),
        flags: jp(),
        release_date: Ep().nullable()
      })),
      kP = kg({
        id: Ep(),
        sku_id: Ep(),
        application_id: Ep(),
        user_id: Ep(),
        gift_code_flags: jp(),
        type: pZ({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Ep().optional().nullable(),
        branches: zg(Ep()).optional().nullable(),
        starts_at: Ep().optional().nullable(),
        ends_at: Ep().optional().nullable(),
        parent_id: Ep().optional().nullable(),
        consumed: xg().optional().nullable(),
        deleted: xg().optional().nullable(),
        gift_code_batch_id: Ep().optional().nullable()
      }),
      sP = (pZ({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), pZ({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      aP = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      wP = (pZ(aP), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      NP = (pZ(wP), "ERROR");
    var lP;
    ! function(xx) {
      xx.READY = "READY", xx.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", xx.SPEAKING_START = "SPEAKING_START", xx.SPEAKING_STOP = "SPEAKING_STOP", xx.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", xx.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", xx.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", xx.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", xx.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", xx.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", xx.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", xx.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", xx.ACTIVITY_JOIN = "ACTIVITY_JOIN", xx.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(lP || (lP = {}));
    const IP = HZ.extend({
        evt: ng(lP),
        nonce: Ep().nullable(),
        cmd: qg(TZ),
        data: kg({}).passthrough()
      }),
      cP = HZ.extend({
        evt: qg(NP),
        data: kg({
          code: jp(),
          message: Ep().optional()
        }).passthrough(),
        cmd: ng(CZ),
        nonce: Ep().nullable()
      }),
      vP = IP.extend({
        evt: Ep()
      }),
      dP = ag([IP, vP, cP]);
    const YP = {
      [lP.READY]: {
        payload: IP.extend({
          evt: qg(lP.READY),
          data: kg({
            v: jp(),
            config: kg({
              cdn_host: Ep().optional(),
              api_endpoint: Ep(),
              environment: Ep()
            }),
            user: kg({
              id: Ep(),
              username: Ep(),
              discriminator: Ep(),
              avatar: Ep().optional()
            }).optional()
          })
        })
      },
      [lP.VOICE_STATE_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.VOICE_STATE_UPDATE),
          data: QZ
        }),
        subscribeArgs: kg({
          channel_id: Ep()
        })
      },
      [lP.SPEAKING_START]: {
        payload: IP.extend({
          evt: qg(lP.SPEAKING_START),
          data: kg({
            lobby_id: Ep().optional(),
            channel_id: Ep().optional(),
            user_id: Ep()
          })
        }),
        subscribeArgs: kg({
          lobby_id: Ep().nullable().optional(),
          channel_id: Ep().nullable().optional()
        })
      },
      [lP.SPEAKING_STOP]: {
        payload: IP.extend({
          evt: qg(lP.SPEAKING_STOP),
          data: kg({
            lobby_id: Ep().optional(),
            channel_id: Ep().optional(),
            user_id: Ep()
          })
        }),
        subscribeArgs: kg({
          lobby_id: Ep().nullable().optional(),
          channel_id: Ep().nullable().optional()
        })
      },
      [lP.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: kg({
            layout_mode: pZ(wP)
          })
        })
      },
      [lP.ORIENTATION_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.ORIENTATION_UPDATE),
          data: kg({
            screen_orientation: pZ(aP),
            orientation: ng(Rg)
          })
        })
      },
      [lP.CURRENT_USER_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.CURRENT_USER_UPDATE),
          data: eZ
        })
      },
      [lP.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.CURRENT_GUILD_MEMBER_UPDATE),
          data: yZ
        }),
        subscribeArgs: kg({
          guild_id: Ep()
        })
      },
      [lP.ENTITLEMENT_CREATE]: {
        payload: IP.extend({
          evt: qg(lP.ENTITLEMENT_CREATE),
          data: kg({
            entitlement: kP
          })
        })
      },
      [lP.THERMAL_STATE_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.THERMAL_STATE_UPDATE),
          data: kg({
            thermal_state: sP
          })
        })
      },
      [lP.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: kg({
            participants: FZ.shape.participants
          })
        })
      },
      [lP.RELATIONSHIP_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.RELATIONSHIP_UPDATE),
          data: BZ
        })
      },
      [lP.ACTIVITY_JOIN]: {
        payload: IP.extend({
          evt: qg(lP.ACTIVITY_JOIN),
          data: kg({
            applicationId: Ep(),
            secret: Ep()
          })
        })
      },
      [lP.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: IP.extend({
          evt: qg(lP.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: kg({
            quest_id: Ep(),
            is_enrolled: xg(),
            enrolled_at: Ep().date()
          })
        })
      }
    };
    const qP = kg({}).nullable(),
      hP = kg({
        code: Ep()
      }),
      nP = kg({
        guilds: zg(kg({
          id: Ep(),
          name: Ep()
        }))
      }),
      oP = kg({
        id: Ep(),
        name: Ep(),
        icon_url: Ep().optional(),
        members: zg(XZ)
      }),
      LP = kg({
        id: Ep(),
        type: pZ(OZ),
        guild_id: Ep().optional().nullable(),
        name: Ep().optional().nullable(),
        topic: Ep().optional().nullable(),
        bitrate: jp().optional().nullable(),
        user_limit: jp().optional().nullable(),
        position: jp().optional().nullable(),
        voice_states: zg(QZ),
        messages: zg(PP)
      }),
      TP = kg({
        channels: zg(VZ)
      }),
      CP = (LP.nullable(), LP.nullable()),
      HP = LP.nullable(),
      BP = (kg({
        input: fP,
        output: fP,
        mode: FP,
        automatic_gain_control: xg(),
        echo_cancellation: xg(),
        noise_suppression: xg(),
        qos: xg(),
        silence_warning: xg(),
        deaf: xg(),
        mute: xg()
      }), kg({
        evt: Ep()
      })),
      eP = kg({
        shortcut: bP
      }),
      XP = WZ,
      yP = kg({
        skus: zg(zP)
      }),
      DP = kg({
        entitlements: zg(kP)
      }),
      JP = zg(kP).nullable(),
      QP = kg({
        use_interactive_pip: xg()
      }),
      KP = kg({
        locale: Ep()
      }),
      WP = kg({
        enabled: xg()
      }),
      tP = kg({
        permissions: Ap().or(Ep())
      }),
      OP = gZ(kg({
        opened: xg().or(Pg())
      }).default({
        opened: null
      })),
      VP = kg({
        iosKeyboardResizesView: Tg(xg())
      }),
      MP = HZ.extend({
        cmd: ng(CZ),
        evt: Pg()
      });

    function GP(xx) {
      let {
        cmd: px,
        data: gx
      } = xx;
      switch (px) {
        case CZ.AUTHORIZE:
          return hP.parse(gx);
        case CZ.CAPTURE_SHORTCUT:
          return eP.parse(gx);
        case CZ.ENCOURAGE_HW_ACCELERATION:
          return WP.parse(gx);
        case CZ.GET_CHANNEL:
          return LP.parse(gx);
        case CZ.GET_CHANNELS:
          return TP.parse(gx);
        case CZ.GET_CHANNEL_PERMISSIONS:
          return tP.parse(gx);
        case CZ.GET_GUILD:
          return oP.parse(gx);
        case CZ.GET_GUILDS:
          return nP.parse(gx);
        case CZ.GET_PLATFORM_BEHAVIORS:
          return VP.parse(gx);
        case CZ.GET_CHANNEL:
          return LP.parse(gx);
        case CZ.SELECT_TEXT_CHANNEL:
          return HP.parse(gx);
        case CZ.SELECT_VOICE_CHANNEL:
          return CP.parse(gx);
        case CZ.SET_ACTIVITY:
          return XP.parse(gx);
        case CZ.GET_SKUS_EMBEDDED:
          return yP.parse(gx);
        case CZ.GET_ENTITLEMENTS_EMBEDDED:
          return DP.parse(gx);
        case CZ.SET_CONFIG:
          return QP.parse(gx);
        case CZ.START_PURCHASE:
          return JP.parse(gx);
        case CZ.SUBSCRIBE:
        case CZ.UNSUBSCRIBE:
          return BP.parse(gx);
        case CZ.USER_SETTINGS_GET_LOCALE:
          return KP.parse(gx);
        case CZ.OPEN_EXTERNAL_LINK:
          return OP.parse(gx);
        case CZ.SET_ORIENTATION_LOCK_STATE:
        case CZ.SET_CERTIFIED_DEVICES:
        case CZ.SEND_ANALYTICS_EVENT:
        case CZ.OPEN_INVITE_DIALOG:
        case CZ.CAPTURE_LOG:
        case CZ.GET_SKUS:
        case CZ.GET_ENTITLEMENTS:
          return qP.parse(gx);
        case CZ.AUTHENTICATE:
        case CZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case CZ.GET_QUEST:
        case CZ.GET_QUEST_ENROLLMENT_STATUS:
        case CZ.GET_RELATIONSHIPS:
        case CZ.GET_USER:
        case CZ.INITIATE_IMAGE_UPLOAD:
        case CZ.INVITE_USER_EMBEDDED:
        case CZ.OPEN_SHARE_MOMENT_DIALOG:
        case CZ.QUEST_START_TIMER:
        case CZ.REQUEST_PROXY_TICKET_REFRESH:
        case CZ.SHARE_INTERACTION:
        case CZ.SHARE_LINK:
          const {
            response: xx
          } = LZ[px];
          return xx.parse(gx);
        default:
          ! function(xx, px) {
            throw px
          }(0, new Error(`Unrecognized command ${px}`))
      }
    }
    kg({
      frame_id: Ep(),
      platform: ng(Ag).optional().nullable()
    }), kg({
      v: qg(1),
      encoding: qg("json").optional(),
      client_id: Ep(),
      frame_id: Ep()
    });
    const SP = kg({
        code: jp(),
        message: Ep().optional()
      }),
      uP = kg({
        evt: Ep().nullable(),
        nonce: Ep().nullable(),
        data: bg().nullable(),
        cmd: Ep()
      }).passthrough();

    function iP(xx) {
      const px = uP.parse(xx);
      return null != px.evt ? px.evt === NP ? cP.parse(px) : function(xx) {
        const px = xx.evt;
        if (!(px in lP)) throw new Error(`Unrecognized event type ${xx.evt}`);
        return YP[px].payload.parse(xx)
      }(dP.parse(px)) : function(xx) {
        return Object.assign(Object.assign({}, xx), {
          data: GP(xx)
        })
      }(MP.passthrough().parse(px))
    }

    function rP(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Px = HZ.extend({
        cmd: qg(px),
        data: gx
      });
      return async gx => {
        const Ux = await xx({
          cmd: px,
          args: gx,
          transfer: Zx(gx)
        });
        return Px.parse(Ux).data
      }
    }

    function mP(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const gx = LZ[xx].response,
        Zx = HZ.extend({
          cmd: qg(xx),
          data: gx
        });
      return gx => async Px => {
        const Ux = await gx({
          cmd: xx,
          args: Px,
          transfer: px(Px)
        });
        return Zx.parse(Ux).data
      }
    }
    const EP = xx => rP(xx, CZ.AUTHORIZE, hP),
      jP = xx => rP(xx, CZ.CAPTURE_LOG, qP),
      RP = xx => rP(xx, CZ.ENCOURAGE_HW_ACCELERATION, WP),
      AP = xx => rP(xx, CZ.GET_CHANNEL, LP),
      xU = xx => rP(xx, CZ.GET_ENTITLEMENTS_EMBEDDED, DP),
      pU = xx => rP(xx, CZ.GET_SKUS_EMBEDDED, yP),
      gU = xx => rP(xx, CZ.GET_CHANNEL_PERMISSIONS, tP),
      ZU = xx => rP(xx, CZ.GET_PLATFORM_BEHAVIORS, VP),
      PU = xx => rP(xx, CZ.OPEN_EXTERNAL_LINK, OP),
      UU = xx => rP(xx, CZ.OPEN_INVITE_DIALOG, qP);
    WZ.Cw({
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
      type: WZ.shape.type.optional(),
      instance: WZ.shape.instance.optional()
    }).nullable();
    const bU = xx => rP(xx, CZ.SET_ACTIVITY, XP),
      FU = xx => rP(xx, CZ.SET_CONFIG, QP);
    const fU = xx => ({
        lock_state: xx.lock_state,
        picture_in_picture_lock_state: xx.picture_in_picture_lock_state
      }),
      zU = xx => function(xx) {
        let {
          sendCommand: px,
          cmd: gx,
          response: Zx,
          fallbackTransform: Px,
          transferTransform: Ux = () => {}
        } = xx;
        const bx = HZ.extend({
          cmd: qg(gx),
          data: Zx
        });
        return async xx => {
          try {
            const Zx = await px({
              cmd: gx,
              args: xx,
              transfer: Ux(xx)
            });
            return bx.parse(Zx).data
          } catch (Zx) {
            if (Zx.code === jg.INVALID_PAYLOAD) {
              const Zx = Px(xx),
                Fx = await px({
                  cmd: gx,
                  args: Zx,
                  transfer: Ux(Zx)
                });
              return bx.parse(Fx).data
            }
            throw Zx
          }
        }
      }({
        sendCommand: xx,
        cmd: CZ.SET_ORIENTATION_LOCK_STATE,
        response: qP,
        fallbackTransform: fU
      }),
      kU = xx => rP(xx, CZ.START_PURCHASE, JP),
      sU = xx => rP(xx, CZ.USER_SETTINGS_GET_LOCALE, KP),
      aU = mP(hZ.AUTHENTICATE),
      wU = mP(hZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      NU = mP(hZ.GET_QUEST),
      lU = mP(hZ.GET_QUEST_ENROLLMENT_STATUS),
      IU = mP(hZ.GET_RELATIONSHIPS),
      cU = mP(hZ.GET_USER),
      vU = mP(hZ.INITIATE_IMAGE_UPLOAD),
      dU = mP(hZ.INVITE_USER_EMBEDDED),
      YU = mP(hZ.OPEN_SHARE_MOMENT_DIALOG),
      qU = mP(hZ.QUEST_START_TIMER),
      hU = mP(hZ.REQUEST_PROXY_TICKET_REFRESH),
      nU = mP(hZ.SHARE_INTERACTION),
      oU = mP(hZ.SHARE_LINK);
    class LU extends Error {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(px), this.code = xx, this.message = px, this.name = "Discord SDK Error"
      }
    }
    const TU = ["log", "warn", "debug", "info", "error"];
    var CU = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let HU;
    const BU = new Uint8Array(16);
    const eU = [];
    for (let db = 0; db < 256; ++db) eU.push((db + 256).toString(16).slice(1));

    function XU(xx, px, gx) {
      if (CU.randomUUID && !px && !xx) return CU.randomUUID();
      const Zx = (xx = xx || {}).random ?? xx.rng?.() ?? function() {
        if (!HU) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          HU = crypto.getRandomValues.bind(crypto)
        }
        return HU(BU)
      }();
      if (Zx.length < 16) throw new Error("Random bytes length must be >= 16");
      return Zx[6] = 15 & Zx[6] | 64, Zx[8] = 63 & Zx[8] | 128,
        function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (eU[xx[px + 0]] + eU[xx[px + 1]] + eU[xx[px + 2]] + eU[xx[px + 3]] + "-" + eU[xx[px + 4]] + eU[xx[px + 5]] + "-" + eU[xx[px + 6]] + eU[xx[px + 7]] + "-" + eU[xx[px + 8]] + eU[xx[px + 9]] + "-" + eU[xx[px + 10]] + eU[xx[px + 11]] + eU[xx[px + 12]] + eU[xx[px + 13]] + eU[xx[px + 14]] + eU[xx[px + 15]]).toLowerCase()
        }(Zx)
    }
    var yU;
    ! function(xx) {
      xx[xx.HANDSHAKE = 0] = "HANDSHAKE", xx[xx.FRAME = 1] = "FRAME", xx[xx.CLOSE = 2] = "CLOSE", xx[xx.HELLO = 3] = "HELLO"
    }(yU || (yU = {}));
    const DU = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class JU {
      getTransfer(xx) {
        var px;
        switch (xx.cmd) {
          case CZ.SUBSCRIBE:
          case CZ.UNSUBSCRIBE:
            return;
          default:
            return null !== (px = xx.transfer) && void 0 !== px ? px : void 0
        }
      }
      constructor(xx, px) {
        var gx;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new sx, this.pendingCommands = new Map, this.sendCommand = xx => {
            var px;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const gx = XU();
            null === (px = this.source) || void 0 === px || px.postMessage([yU.FRAME, Object.assign(Object.assign({}, xx), {
              nonce: gx
            })], this.sourceOrigin, this.getTransfer(xx));
            return new Promise(((xx, px) => {
              this.pendingCommands.set(gx, {
                resolve: xx,
                reject: px
              })
            }))
          }, this.commands = (gx = this.sendCommand, {
            authorize: EP(gx),
            captureLog: jP(gx),
            encourageHardwareAcceleration: RP(gx),
            getChannel: AP(gx),
            getChannelPermissions: gU(gx),
            getEntitlements: xU(gx),
            getPlatformBehaviors: ZU(gx),
            getSkus: pU(gx),
            openExternalLink: PU(gx),
            openInviteDialog: UU(gx),
            setActivity: bU(gx),
            setConfig: FU(gx),
            setOrientationLockState: zU(gx),
            startPurchase: kU(gx),
            userSettingsGetLocale: sU(gx),
            getInstanceConnectedParticipants: wU(gx),
            authenticate: aU(gx),
            getActivityInstanceConnectedParticipants: wU(gx),
            getQuest: NU(gx),
            getQuestEnrollmentStatus: lU(gx),
            getRelationships: IU(gx),
            getUser: cU(gx),
            initiateImageUpload: vU(gx),
            inviteUserEmbedded: dU(gx),
            openShareMomentDialog: YU(gx),
            questStartTimer: qU(gx),
            requestProxyTicketRefresh: hU(gx),
            shareInteraction: nU(gx),
            shareLink: oU(gx)
          }), this.handleMessage = xx => {
            if (!DU.has(xx.origin)) return;
            const px = xx.data;
            if (!Array.isArray(px)) return;
            const [gx, Zx] = px;
            switch (gx) {
              case yU.HELLO:
                return;
              case yU.CLOSE:
                return this.handleClose(Zx);
              case yU.HANDSHAKE:
                return this.handleHandshake();
              case yU.FRAME:
                return this.handleFrame(Zx);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = xx, this.configuration = null !== px && void 0 !== px ? px : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Ag.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Zx = new URLSearchParams(this._getSearch()),
          Px = Zx.get("frame_id");
        if (!Px) throw new Error("frame_id query param is not defined");
        this.frameId = Px;
        const Ux = Zx.get("instance_id");
        if (!Ux) throw new Error("instance_id query param is not defined");
        this.instanceId = Ux;
        const bx = Zx.get("platform");
        if (!bx) throw new Error("platform query param is not defined");
        if (bx !== Ag.DESKTOP && bx !== Ag.MOBILE) throw new Error(`Invalid query param "platform" of "${bx}". Valid values are "${Ag.DESKTOP}" or "${Ag.MOBILE}"`);
        this.platform = bx, this.customId = Zx.get("custom_id"), this.referrerId = Zx.get("referrer_id"), this.guildId = Zx.get("guild_id"), this.channelId = Zx.get("channel_id"), this.locationId = Zx.get("location_id"), this.mobileAppVersion = Zx.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var xx;
          return [null !== (xx = window.parent.opener) && void 0 !== xx ? xx : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(xx, px) {
        var gx;
        window.removeEventListener("message", this.handleMessage);
        const Zx = XU();
        null === (gx = this.source) || void 0 === gx || gx.postMessage([yU.CLOSE, {
          code: xx,
          message: px,
          nonce: Zx
        }], this.sourceOrigin)
      }
      async subscribe(xx, px) {
        for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
        const [Ux] = Zx, bx = this.eventBus.listenerCount(xx), Fx = this.eventBus.on(xx, px);
        return Object.values(lP).includes(xx) && xx !== lP.READY && 0 === bx && await this.sendCommand({
          cmd: CZ.SUBSCRIBE,
          args: Ux,
          evt: xx
        }), Fx
      }
      async unsubscribe(xx, px) {
        for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
        const [Ux] = Zx;
        return xx !== lP.READY && 1 === this.eventBus.listenerCount(xx) && await this.sendCommand({
          cmd: CZ.UNSUBSCRIBE,
          evt: xx,
          args: Ux
        }), this.eventBus.off(xx, px)
      }
      async ready() {
        this.isReady || await new Promise((xx => {
          this.eventBus.once(lP.READY, xx)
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
        const px = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          gx = this.parseMajorMobileVersion();
        (this.platform === Ag.DESKTOP || gx >= 250) && (px.sdk_version = this.sdkVersion), null === (xx = this.source) || void 0 === xx || xx.postMessage([yU.HANDSHAKE, px], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(lP.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const xx = (xx, px) => {
          this.commands.captureLog({
            level: xx,
            message: px
          })
        };
        TU.forEach((px => {
          ! function(xx, px, gx) {
            const Zx = xx[px],
              Px = xx;
            Zx && (xx[px] = function() {
              const xx = [].slice.call(arguments),
                Ux = "" + xx.join(" ");
              gx(px, Ux), Zx.apply(Px, xx)
            })
          }(console, px, xx)
        }))
      }
      handleClose(xx) {
        SP.parse(xx)
      }
      handleHandshake() {}
      handleFrame(xx) {
        var px, gx;
        let Zx;
        try {
          Zx = iP(xx)
        } catch (Px) {
          return console.error("Failed to parse", xx), void console.error(Px)
        }
        if ("DISPATCH" === Zx.cmd) this.eventBus.emit(Zx.evt, Zx.data);
        else {
          if (Zx.evt === NP) {
            if (null != Zx.nonce) return null === (px = this.pendingCommands.get(Zx.nonce)) || void 0 === px || px.reject(Zx.data), void this.pendingCommands.delete(Zx.nonce);
            this.eventBus.emit("error", new LU(Zx.data.code, Zx.data.message))
          }
          if (null == Zx.nonce) return void console.error("Missing nonce", xx);
          null === (gx = this.pendingCommands.get(Zx.nonce)) || void 0 === gx || gx.resolve(Zx), this.pendingCommands.delete(Zx.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var QU, KU = 1e9,
      WU = !0,
      tU = "[DecimalError] ",
      OU = tU + "Invalid argument: ",
      VU = tU + "Exponent out of range: ",
      MU = Math.floor,
      GU = Math.pow,
      SU = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      uU = 1e7,
      iU = 9007199254740991,
      rU = MU(1286742750677284.5),
      mU = {};

    function EU(xx, px) {
      var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx = xx.constructor,
        sx = kx.precision;
      if (!xx.s || !px.s) return px.s || (px = new kx(xx)), WU ? bb(px, sx) : px;
      if (fx = xx.d, zx = px.d, bx = xx.e, Px = px.e, fx = fx.slice(), Ux = bx - Px) {
        for (Ux < 0 ? (Zx = fx, Ux = -Ux, Fx = zx.length) : (Zx = zx, Px = bx, Fx = fx.length), Ux > (Fx = (bx = Math.ceil(sx / 7)) > Fx ? bx + 1 : Fx + 1) && (Ux = Fx, Zx.length = 1), Zx.reverse(); Ux--;) Zx.push(0);
        Zx.reverse()
      }
      for ((Fx = fx.length) - (Ux = zx.length) < 0 && (Ux = Fx, Zx = zx, zx = fx, fx = Zx), gx = 0; Ux;) gx = (fx[--Ux] = fx[Ux] + zx[Ux] + gx) / uU | 0, fx[Ux] %= uU;
      for (gx && (fx.unshift(gx), ++Px), Fx = fx.length; 0 == fx[--Fx];) fx.pop();
      return px.d = fx, px.e = Px, WU ? bb(px, sx) : px
    }

    function jU(xx, px, gx) {
      if (xx !== ~~xx || xx < px || xx > gx) throw Error(OU + xx)
    }

    function RU(xx) {
      var px, gx, Zx, Px = xx.length - 1,
        Ux = "",
        bx = xx[0];
      if (Px > 0) {
        for (Ux += bx, px = 1; px < Px; px++)(gx = 7 - (Zx = xx[px] + "").length) && (Ux += Zb(gx)), Ux += Zx;
        (gx = 7 - (Zx = (bx = xx[px]) + "").length) && (Ux += Zb(gx))
      } else if (0 === bx) return "0";
      for (; bx % 10 === 0;) bx /= 10;
      return Ux + bx
    }
    mU.absoluteValue = mU.abs = function() {
      var xx = new this.constructor(this);
      return xx.s && (xx.s = 1), xx
    }, mU.comparedTo = mU.cmp = function(xx) {
      var px, gx, Zx, Px, Ux = this;
      if (xx = new Ux.constructor(xx), Ux.s !== xx.s) return Ux.s || -xx.s;
      if (Ux.e !== xx.e) return Ux.e > xx.e ^ Ux.s < 0 ? 1 : -1;
      for (px = 0, gx = (Zx = Ux.d.length) < (Px = xx.d.length) ? Zx : Px; px < gx; ++px)
        if (Ux.d[px] !== xx.d[px]) return Ux.d[px] > xx.d[px] ^ Ux.s < 0 ? 1 : -1;
      return Zx === Px ? 0 : Zx > Px ^ Ux.s < 0 ? 1 : -1
    }, mU.decimalPlaces = mU.dp = function() {
      var xx = this,
        px = xx.d.length - 1,
        gx = 7 * (px - xx.e);
      if (px = xx.d[px])
        for (; px % 10 == 0; px /= 10) gx--;
      return gx < 0 ? 0 : gx
    }, mU.dividedBy = mU.div = function(xx) {
      return AU(this, new this.constructor(xx))
    }, mU.dividedToIntegerBy = mU.idiv = function(xx) {
      var px = this.constructor;
      return bb(AU(this, new px(xx), 0, 1), px.precision)
    }, mU.equals = mU.eq = function(xx) {
      return !this.cmp(xx)
    }, mU.exponent = function() {
      return pb(this)
    }, mU.greaterThan = mU.gt = function(xx) {
      return this.cmp(xx) > 0
    }, mU.greaterThanOrEqualTo = mU.gte = function(xx) {
      return this.cmp(xx) >= 0
    }, mU.isInteger = mU.isint = function() {
      return this.e > this.d.length - 2
    }, mU.isNegative = mU.isneg = function() {
      return this.s < 0
    }, mU.isPositive = mU.ispos = function() {
      return this.s > 0
    }, mU.isZero = function() {
      return 0 === this.s
    }, mU.lessThan = mU.lt = function(xx) {
      return this.cmp(xx) < 0
    }, mU.lessThanOrEqualTo = mU.lte = function(xx) {
      return this.cmp(xx) < 1
    }, mU.logarithm = mU.log = function(xx) {
      var px, gx = this,
        Zx = gx.constructor,
        Px = Zx.precision,
        Ux = Px + 5;
      if (void 0 === xx) xx = new Zx(10);
      else if ((xx = new Zx(xx)).s < 1 || xx.eq(QU)) throw Error(tU + "NaN");
      if (gx.s < 1) throw Error(tU + (gx.s ? "NaN" : "-Infinity"));
      return gx.eq(QU) ? new Zx(0) : (WU = !1, px = AU(Pb(gx, Ux), Pb(xx, Ux), Ux), WU = !0, bb(px, Px))
    }, mU.minus = mU.sub = function(xx) {
      var px = this;
      return xx = new px.constructor(xx), px.s == xx.s ? Fb(px, xx) : EU(px, (xx.s = -xx.s, xx))
    }, mU.modulo = mU.mod = function(xx) {
      var px, gx = this,
        Zx = gx.constructor,
        Px = Zx.precision;
      if (!(xx = new Zx(xx)).s) throw Error(tU + "NaN");
      return gx.s ? (WU = !1, px = AU(gx, xx, 0, 1).times(xx), WU = !0, gx.minus(px)) : bb(new Zx(gx), Px)
    }, mU.naturalExponential = mU.exp = function() {
      return xb(this)
    }, mU.naturalLogarithm = mU.ln = function() {
      return Pb(this)
    }, mU.negated = mU.neg = function() {
      var xx = new this.constructor(this);
      return xx.s = -xx.s || 0, xx
    }, mU.plus = mU.add = function(xx) {
      var px = this;
      return xx = new px.constructor(xx), px.s == xx.s ? EU(px, xx) : Fb(px, (xx.s = -xx.s, xx))
    }, mU.precision = mU.sd = function(xx) {
      var px, gx, Zx, Px = this;
      if (void 0 !== xx && xx !== !!xx && 1 !== xx && 0 !== xx) throw Error(OU + xx);
      if (px = pb(Px) + 1, gx = 7 * (Zx = Px.d.length - 1) + 1, Zx = Px.d[Zx]) {
        for (; Zx % 10 == 0; Zx /= 10) gx--;
        for (Zx = Px.d[0]; Zx >= 10; Zx /= 10) gx++
      }
      return xx && px > gx ? px : gx
    }, mU.squareRoot = mU.sqrt = function() {
      var xx, px, gx, Zx, Px, Ux, bx, Fx = this,
        fx = Fx.constructor;
      if (Fx.s < 1) {
        if (!Fx.s) return new fx(0);
        throw Error(tU + "NaN")
      }
      for (xx = pb(Fx), WU = !1, 0 == (Px = Math.sqrt(+Fx)) || Px == 1 / 0 ? (((px = RU(Fx.d)).length + xx) % 2 == 0 && (px += "0"), Px = Math.sqrt(px), xx = MU((xx + 1) / 2) - (xx < 0 || xx % 2), Zx = new fx(px = Px == 1 / 0 ? "5e" + xx : (px = Px.toExponential()).slice(0, px.indexOf("e") + 1) + xx)) : Zx = new fx(Px.toString()), Px = bx = (gx = fx.precision) + 3;;)
        if (Zx = (Ux = Zx).plus(AU(Fx, Ux, bx + 2)).times(.5), RU(Ux.d).slice(0, bx) === (px = RU(Zx.d)).slice(0, bx)) {
          if (px = px.slice(bx - 3, bx + 1), Px == bx && "4999" == px) {
            if (bb(Ux, gx + 1, 0), Ux.times(Ux).eq(Fx)) {
              Zx = Ux;
              break
            }
          } else if ("9999" != px) break;
          bx += 4
        } return WU = !0, bb(Zx, gx)
    }, mU.times = mU.mul = function(xx) {
      var px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx = this,
        sx = kx.constructor,
        ax = kx.d,
        wx = (xx = new sx(xx)).d;
      if (!kx.s || !xx.s) return new sx(0);
      for (xx.s *= kx.s, gx = kx.e + xx.e, (fx = ax.length) < (zx = wx.length) && (Ux = ax, ax = wx, wx = Ux, bx = fx, fx = zx, zx = bx), Ux = [], Zx = bx = fx + zx; Zx--;) Ux.push(0);
      for (Zx = zx; --Zx >= 0;) {
        for (px = 0, Px = fx + Zx; Px > Zx;) Fx = Ux[Px] + wx[Zx] * ax[Px - Zx - 1] + px, Ux[Px--] = Fx % uU | 0, px = Fx / uU | 0;
        Ux[Px] = (Ux[Px] + px) % uU | 0
      }
      for (; !Ux[--bx];) Ux.pop();
      return px ? ++gx : Ux.shift(), xx.d = Ux, xx.e = gx, WU ? bb(xx, sx.precision) : xx
    }, mU.toDecimalPlaces = mU.todp = function(xx, px) {
      var gx = this,
        Zx = gx.constructor;
      return gx = new Zx(gx), void 0 === xx ? gx : (jU(xx, 0, KU), void 0 === px ? px = Zx.rounding : jU(px, 0, 8), bb(gx, xx + pb(gx) + 1, px))
    }, mU.toExponential = function(xx, px) {
      var gx, Zx = this,
        Px = Zx.constructor;
      return void 0 === xx ? gx = fb(Zx, !0) : (jU(xx, 0, KU), void 0 === px ? px = Px.rounding : jU(px, 0, 8), gx = fb(Zx = bb(new Px(Zx), xx + 1, px), !0, xx + 1)), gx
    }, mU.toFixed = function(xx, px) {
      var gx, Zx, Px = this,
        Ux = Px.constructor;
      return void 0 === xx ? fb(Px) : (jU(xx, 0, KU), void 0 === px ? px = Ux.rounding : jU(px, 0, 8), gx = fb((Zx = bb(new Ux(Px), xx + pb(Px) + 1, px)).abs(), !1, xx + pb(Zx) + 1), Px.isneg() && !Px.isZero() ? "-" + gx : gx)
    }, mU.toInteger = mU.toint = function() {
      var xx = this,
        px = xx.constructor;
      return bb(new px(xx), pb(xx) + 1, px.rounding)
    }, mU.toNumber = function() {
      return +this
    }, mU.toPower = mU.pow = function(xx) {
      var px, gx, Zx, Px, Ux, bx, Fx = this,
        fx = Fx.constructor,
        zx = +(xx = new fx(xx));
      if (!xx.s) return new fx(QU);
      if (!(Fx = new fx(Fx)).s) {
        if (xx.s < 1) throw Error(tU + "Infinity");
        return Fx
      }
      if (Fx.eq(QU)) return Fx;
      if (Zx = fx.precision, xx.eq(QU)) return bb(Fx, Zx);
      if (bx = (px = xx.e) >= (gx = xx.d.length - 1), Ux = Fx.s, bx) {
        if ((gx = zx < 0 ? -zx : zx) <= iU) {
          for (Px = new fx(QU), px = Math.ceil(Zx / 7 + 4), WU = !1; gx % 2 && zb((Px = Px.times(Fx)).d, px), 0 !== (gx = MU(gx / 2));) zb((Fx = Fx.times(Fx)).d, px);
          return WU = !0, xx.s < 0 ? new fx(QU).div(Px) : bb(Px, Zx)
        }
      } else if (Ux < 0) throw Error(tU + "NaN");
      return Ux = Ux < 0 && 1 & xx.d[Math.max(px, gx)] ? -1 : 1, Fx.s = 1, WU = !1, Px = xx.times(Pb(Fx, Zx + 12)), WU = !0, (Px = xb(Px)).s = Ux, Px
    }, mU.toPrecision = function(xx, px) {
      var gx, Zx, Px = this,
        Ux = Px.constructor;
      return void 0 === xx ? Zx = fb(Px, (gx = pb(Px)) <= Ux.toExpNeg || gx >= Ux.toExpPos) : (jU(xx, 1, KU), void 0 === px ? px = Ux.rounding : jU(px, 0, 8), Zx = fb(Px = bb(new Ux(Px), xx, px), xx <= (gx = pb(Px)) || gx <= Ux.toExpNeg, xx)), Zx
    }, mU.toSignificantDigits = mU.tosd = function(xx, px) {
      var gx = this.constructor;
      return void 0 === xx ? (xx = gx.precision, px = gx.rounding) : (jU(xx, 1, KU), void 0 === px ? px = gx.rounding : jU(px, 0, 8)), bb(new gx(this), xx, px)
    }, mU.toString = mU.valueOf = mU.val = mU.toJSON = mU[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var xx = this,
        px = pb(xx),
        gx = xx.constructor;
      return fb(xx, px <= gx.toExpNeg || px >= gx.toExpPos)
    };
    var AU = function() {
      function xx(xx, px) {
        var gx, Zx = 0,
          Px = xx.length;
        for (xx = xx.slice(); Px--;) gx = xx[Px] * px + Zx, xx[Px] = gx % uU | 0, Zx = gx / uU | 0;
        return Zx && xx.unshift(Zx), xx
      }

      function px(xx, px, gx, Zx) {
        var Px, Ux;
        if (gx != Zx) Ux = gx > Zx ? 1 : -1;
        else
          for (Px = Ux = 0; Px < gx; Px++)
            if (xx[Px] != px[Px]) {
              Ux = xx[Px] > px[Px] ? 1 : -1;
              break
            } return Ux
      }

      function gx(xx, px, gx) {
        for (var Zx = 0; gx--;) xx[gx] -= Zx, Zx = xx[gx] < px[gx] ? 1 : 0, xx[gx] = Zx * uU + xx[gx] - px[gx];
        for (; !xx[0] && xx.length > 1;) xx.shift()
      }
      return function(Zx, Px, Ux, bx) {
        var Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx = Zx.constructor,
          Tx = Zx.s == Px.s ? 1 : -1,
          Cx = Zx.d,
          Hx = Px.d;
        if (!Zx.s) return new Lx(Zx);
        if (!Px.s) throw Error(tU + "Division by zero");
        for (fx = Zx.e - Px.e, nx = Hx.length, qx = Cx.length, Nx = (wx = new Lx(Tx)).d = [], zx = 0; Hx[zx] == (Cx[zx] || 0);) ++zx;
        if (Hx[zx] > (Cx[zx] || 0) && --fx, (vx = null == Ux ? Ux = Lx.precision : bx ? Ux + (pb(Zx) - pb(Px)) + 1 : Ux) < 0) return new Lx(0);
        if (vx = vx / 7 + 2 | 0, zx = 0, 1 == nx)
          for (kx = 0, Hx = Hx[0], vx++;
            (zx < qx || kx) && vx--; zx++) dx = kx * uU + (Cx[zx] || 0), Nx[zx] = dx / Hx | 0, kx = dx % Hx | 0;
        else {
          for ((kx = uU / (Hx[0] + 1) | 0) > 1 && (Hx = xx(Hx, kx), Cx = xx(Cx, kx), nx = Hx.length, qx = Cx.length), Yx = nx, Ix = (lx = Cx.slice(0, nx)).length; Ix < nx;) lx[Ix++] = 0;
          (ox = Hx.slice()).unshift(0), hx = Hx[0], Hx[1] >= uU / 2 && ++hx;
          do {
            kx = 0, (Fx = px(Hx, lx, nx, Ix)) < 0 ? (cx = lx[0], nx != Ix && (cx = cx * uU + (lx[1] || 0)), (kx = cx / hx | 0) > 1 ? (kx >= uU && (kx = uU - 1), 1 == (Fx = px(sx = xx(Hx, kx), lx, ax = sx.length, Ix = lx.length)) && (kx--, gx(sx, nx < ax ? ox : Hx, ax))) : (0 == kx && (Fx = kx = 1), sx = Hx.slice()), (ax = sx.length) < Ix && sx.unshift(0), gx(lx, sx, Ix), -1 == Fx && (Fx = px(Hx, lx, nx, Ix = lx.length)) < 1 && (kx++, gx(lx, nx < Ix ? ox : Hx, Ix)), Ix = lx.length) : 0 === Fx && (kx++, lx = [0]), Nx[zx++] = kx, Fx && lx[0] ? lx[Ix++] = Cx[Yx] || 0 : (lx = [Cx[Yx]], Ix = 1)
          } while ((Yx++ < qx || void 0 !== lx[0]) && vx--)
        }
        return Nx[0] || Nx.shift(), wx.e = fx, bb(wx, bx ? Ux + pb(wx) + 1 : Ux)
      }
    }();

    function xb(xx, px) {
      var gx, Zx, Px, Ux, bx, Fx = 0,
        fx = 0,
        zx = xx.constructor,
        kx = zx.precision;
      if (pb(xx) > 16) throw Error(VU + pb(xx));
      if (!xx.s) return new zx(QU);
      for (null == px ? (WU = !1, bx = kx) : bx = px, Ux = new zx(.03125); xx.abs().gte(.1);) xx = xx.times(Ux), fx += 5;
      for (bx += Math.log(GU(2, fx)) / Math.LN10 * 2 + 5 | 0, gx = Zx = Px = new zx(QU), zx.precision = bx;;) {
        if (Zx = bb(Zx.times(xx), bx), gx = gx.times(++Fx), RU((Ux = Px.plus(AU(Zx, gx, bx))).d).slice(0, bx) === RU(Px.d).slice(0, bx)) {
          for (; fx--;) Px = bb(Px.times(Px), bx);
          return zx.precision = kx, null == px ? (WU = !0, bb(Px, kx)) : Px
        }
        Px = Ux
      }
    }

    function pb(xx) {
      for (var px = 7 * xx.e, gx = xx.d[0]; gx >= 10; gx /= 10) px++;
      return px
    }

    function gb(xx, px, gx) {
      if (px > xx.LN10.sd()) throw WU = !0, gx && (xx.precision = gx), Error(tU + "LN10 precision limit exceeded");
      return bb(new xx(xx.LN10), px)
    }

    function Zb(xx) {
      for (var px = ""; xx--;) px += "0";
      return px
    }

    function Pb(xx, px) {
      var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx = 1,
        ax = xx,
        wx = ax.d,
        Nx = ax.constructor,
        lx = Nx.precision;
      if (ax.s < 1) throw Error(tU + (ax.s ? "NaN" : "-Infinity"));
      if (ax.eq(QU)) return new Nx(0);
      if (null == px ? (WU = !1, zx = lx) : zx = px, ax.eq(10)) return null == px && (WU = !0), gb(Nx, zx);
      if (zx += 10, Nx.precision = zx, Zx = (gx = RU(wx)).charAt(0), Ux = pb(ax), !(Math.abs(Ux) < 15e14)) return fx = gb(Nx, zx + 2, lx).times(Ux + ""), ax = Pb(new Nx(Zx + "." + gx.slice(1)), zx - 10).plus(fx), Nx.precision = lx, null == px ? (WU = !0, bb(ax, lx)) : ax;
      for (; Zx < 7 && 1 != Zx || 1 == Zx && gx.charAt(1) > 3;) Zx = (gx = RU((ax = ax.times(xx)).d)).charAt(0), sx++;
      for (Ux = pb(ax), Zx > 1 ? (ax = new Nx("0." + gx), Ux++) : ax = new Nx(Zx + "." + gx.slice(1)), Fx = bx = ax = AU(ax.minus(QU), ax.plus(QU), zx), kx = bb(ax.times(ax), zx), Px = 3;;) {
        if (bx = bb(bx.times(kx), zx), RU((fx = Fx.plus(AU(bx, new Nx(Px), zx))).d).slice(0, zx) === RU(Fx.d).slice(0, zx)) return Fx = Fx.times(2), 0 !== Ux && (Fx = Fx.plus(gb(Nx, zx + 2, lx).times(Ux + ""))), Fx = AU(Fx, new Nx(sx), zx), Nx.precision = lx, null == px ? (WU = !0, bb(Fx, lx)) : Fx;
        Fx = fx, Px += 2
      }
    }

    function Ub(xx, px) {
      var gx, Zx, Px;
      for ((gx = px.indexOf(".")) > -1 && (px = px.replace(".", "")), (Zx = px.search(/e/i)) > 0 ? (gx < 0 && (gx = Zx), gx += +px.slice(Zx + 1), px = px.substring(0, Zx)) : gx < 0 && (gx = px.length), Zx = 0; 48 === px.charCodeAt(Zx);) ++Zx;
      for (Px = px.length; 48 === px.charCodeAt(Px - 1);) --Px;
      if (px = px.slice(Zx, Px)) {
        if (Px -= Zx, gx = gx - Zx - 1, xx.e = MU(gx / 7), xx.d = [], Zx = (gx + 1) % 7, gx < 0 && (Zx += 7), Zx < Px) {
          for (Zx && xx.d.push(+px.slice(0, Zx)), Px -= 7; Zx < Px;) xx.d.push(+px.slice(Zx, Zx += 7));
          Zx = 7 - (px = px.slice(Zx)).length
        } else Zx -= Px;
        for (; Zx--;) px += "0";
        if (xx.d.push(+px), WU && (xx.e > rU || xx.e < -rU)) throw Error(VU + gx)
      } else xx.s = 0, xx.e = 0, xx.d = [0];
      return xx
    }

    function bb(xx, px, gx) {
      var Zx, Px, Ux, bx, Fx, fx, zx, kx, sx = xx.d;
      for (bx = 1, Ux = sx[0]; Ux >= 10; Ux /= 10) bx++;
      if ((Zx = px - bx) < 0) Zx += 7, Px = px, zx = sx[kx = 0];
      else {
        if ((kx = Math.ceil((Zx + 1) / 7)) >= (Ux = sx.length)) return xx;
        for (zx = Ux = sx[kx], bx = 1; Ux >= 10; Ux /= 10) bx++;
        Px = (Zx %= 7) - 7 + bx
      }
      if (void 0 !== gx && (Fx = zx / (Ux = GU(10, bx - Px - 1)) % 10 | 0, fx = px < 0 || void 0 !== sx[kx + 1] || zx % Ux, fx = gx < 4 ? (Fx || fx) && (0 == gx || gx == (xx.s < 0 ? 3 : 2)) : Fx > 5 || 5 == Fx && (4 == gx || fx || 6 == gx && (Zx > 0 ? Px > 0 ? zx / GU(10, bx - Px) : 0 : sx[kx - 1]) % 10 & 1 || gx == (xx.s < 0 ? 8 : 7))), px < 1 || !sx[0]) return fx ? (Ux = pb(xx), sx.length = 1, px = px - Ux - 1, sx[0] = GU(10, (7 - px % 7) % 7), xx.e = MU(-px / 7) || 0) : (sx.length = 1, sx[0] = xx.e = xx.s = 0), xx;
      if (0 == Zx ? (sx.length = kx, Ux = 1, kx--) : (sx.length = kx + 1, Ux = GU(10, 7 - Zx), sx[kx] = Px > 0 ? (zx / GU(10, bx - Px) % GU(10, Px) | 0) * Ux : 0), fx)
        for (;;) {
          if (0 == kx) {
            (sx[0] += Ux) == uU && (sx[0] = 1, ++xx.e);
            break
          }
          if (sx[kx] += Ux, sx[kx] != uU) break;
          sx[kx--] = 0, Ux = 1
        }
      for (Zx = sx.length; 0 === sx[--Zx];) sx.pop();
      if (WU && (xx.e > rU || xx.e < -rU)) throw Error(VU + pb(xx));
      return xx
    }

    function Fb(xx, px) {
      var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax = xx.constructor,
        wx = ax.precision;
      if (!xx.s || !px.s) return px.s ? px.s = -px.s : px = new ax(xx), WU ? bb(px, wx) : px;
      if (fx = xx.d, sx = px.d, Zx = px.e, zx = xx.e, fx = fx.slice(), bx = zx - Zx) {
        for ((kx = bx < 0) ? (gx = fx, bx = -bx, Fx = sx.length) : (gx = sx, Zx = zx, Fx = fx.length), bx > (Px = Math.max(Math.ceil(wx / 7), Fx) + 2) && (bx = Px, gx.length = 1), gx.reverse(), Px = bx; Px--;) gx.push(0);
        gx.reverse()
      } else {
        for ((kx = (Px = fx.length) < (Fx = sx.length)) && (Fx = Px), Px = 0; Px < Fx; Px++)
          if (fx[Px] != sx[Px]) {
            kx = fx[Px] < sx[Px];
            break
          } bx = 0
      }
      for (kx && (gx = fx, fx = sx, sx = gx, px.s = -px.s), Fx = fx.length, Px = sx.length - Fx; Px > 0; --Px) fx[Fx++] = 0;
      for (Px = sx.length; Px > bx;) {
        if (fx[--Px] < sx[Px]) {
          for (Ux = Px; Ux && 0 === fx[--Ux];) fx[Ux] = uU - 1;
          --fx[Ux], fx[Px] += uU
        }
        fx[Px] -= sx[Px]
      }
      for (; 0 === fx[--Fx];) fx.pop();
      for (; 0 === fx[0]; fx.shift()) --Zx;
      return fx[0] ? (px.d = fx, px.e = Zx, WU ? bb(px, wx) : px) : new ax(0)
    }

    function fb(xx, px, gx) {
      var Zx, Px = pb(xx),
        Ux = RU(xx.d),
        bx = Ux.length;
      return px ? (gx && (Zx = gx - bx) > 0 ? Ux = Ux.charAt(0) + "." + Ux.slice(1) + Zb(Zx) : bx > 1 && (Ux = Ux.charAt(0) + "." + Ux.slice(1)), Ux = Ux + (Px < 0 ? "e" : "e+") + Px) : Px < 0 ? (Ux = "0." + Zb(-Px - 1) + Ux, gx && (Zx = gx - bx) > 0 && (Ux += Zb(Zx))) : Px >= bx ? (Ux += Zb(Px + 1 - bx), gx && (Zx = gx - Px - 1) > 0 && (Ux = Ux + "." + Zb(Zx))) : ((Zx = Px + 1) < bx && (Ux = Ux.slice(0, Zx) + "." + Ux.slice(Zx)), gx && (Zx = gx - bx) > 0 && (Px + 1 === bx && (Ux += "."), Ux += Zb(Zx))), xx.s < 0 ? "-" + Ux : Ux
    }

    function zb(xx, px) {
      if (xx.length > px) return xx.length = px, !0
    }

    function kb(xx) {
      if (!xx || "object" !== typeof xx) throw Error(tU + "Object expected");
      var px, gx, Zx, Px = ["precision", 1, KU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (px = 0; px < Px.length; px += 3)
        if (void 0 !== (Zx = xx[gx = Px[px]])) {
          if (!(MU(Zx) === Zx && Zx >= Px[px + 1] && Zx <= Px[px + 2])) throw Error(OU + gx + ": " + Zx);
          this[gx] = Zx
        } if (void 0 !== (Zx = xx[gx = "LN10"])) {
        if (Zx != Math.LN10) throw Error(OU + gx + ": " + Zx);
        this[gx] = new this(Zx)
      }
      return this
    }
    var sb = function xx(px) {
      var gx, Zx, Px;

      function Ux(xx) {
        var px = this;
        if (!(px instanceof Ux)) return new Ux(xx);
        if (px.constructor = Ux, xx instanceof Ux) return px.s = xx.s, px.e = xx.e, void(px.d = (xx = xx.d) ? xx.slice() : xx);
        if ("number" === typeof xx) {
          if (0 * xx !== 0) throw Error(OU + xx);
          if (xx > 0) px.s = 1;
          else {
            if (!(xx < 0)) return px.s = 0, px.e = 0, void(px.d = [0]);
            xx = -xx, px.s = -1
          }
          return xx === ~~xx && xx < 1e7 ? (px.e = 0, void(px.d = [xx])) : Ub(px, xx.toString())
        }
        if ("string" !== typeof xx) throw Error(OU + xx);
        if (45 === xx.charCodeAt(0) ? (xx = xx.slice(1), px.s = -1) : px.s = 1, !SU.test(xx)) throw Error(OU + xx);
        Ub(px, xx)
      }
      if (Ux.prototype = mU, Ux.ROUND_UP = 0, Ux.ROUND_DOWN = 1, Ux.ROUND_CEIL = 2, Ux.ROUND_FLOOR = 3, Ux.ROUND_HALF_UP = 4, Ux.ROUND_HALF_DOWN = 5, Ux.ROUND_HALF_EVEN = 6, Ux.ROUND_HALF_CEIL = 7, Ux.ROUND_HALF_FLOOR = 8, Ux.clone = xx, Ux.config = Ux.set = kb, void 0 === px && (px = {}), px)
        for (Px = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], gx = 0; gx < Px.length;) px.hasOwnProperty(Zx = Px[gx++]) || (px[Zx] = this[Zx]);
      return Ux.config(px), Ux
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    QU = new sb(1);
    var ab, wb = sb;
    ! function(xx) {
      xx.AED = "aed", xx.AFN = "afn", xx.ALL = "all", xx.AMD = "amd", xx.ANG = "ang", xx.AOA = "aoa", xx.ARS = "ars", xx.AUD = "aud", xx.AWG = "awg", xx.AZN = "azn", xx.BAM = "bam", xx.BBD = "bbd", xx.BDT = "bdt", xx.BGN = "bgn", xx.BHD = "bhd", xx.BIF = "bif", xx.BMD = "bmd", xx.BND = "bnd", xx.BOB = "bob", xx.BOV = "bov", xx.BRL = "brl", xx.BSD = "bsd", xx.BTN = "btn", xx.BWP = "bwp", xx.BYN = "byn", xx.BYR = "byr", xx.BZD = "bzd", xx.CAD = "cad", xx.CDF = "cdf", xx.CHE = "che", xx.CHF = "chf", xx.CHW = "chw", xx.CLF = "clf", xx.CLP = "clp", xx.CNY = "cny", xx.COP = "cop", xx.COU = "cou", xx.CRC = "crc", xx.CUC = "cuc", xx.CUP = "cup", xx.CVE = "cve", xx.CZK = "czk", xx.DJF = "djf", xx.DKK = "dkk", xx.DOP = "dop", xx.DZD = "dzd", xx.EGP = "egp", xx.ERN = "ern", xx.ETB = "etb", xx.EUR = "eur", xx.FJD = "fjd", xx.FKP = "fkp", xx.GBP = "gbp", xx.GEL = "gel", xx.GHS = "ghs", xx.GIP = "gip", xx.GMD = "gmd", xx.GNF = "gnf", xx.GTQ = "gtq", xx.GYD = "gyd", xx.HKD = "hkd", xx.HNL = "hnl", xx.HRK = "hrk", xx.HTG = "htg", xx.HUF = "huf", xx.IDR = "idr", xx.ILS = "ils", xx.INR = "inr", xx.IQD = "iqd", xx.IRR = "irr", xx.ISK = "isk", xx.JMD = "jmd", xx.JOD = "jod", xx.JPY = "jpy", xx.KES = "kes", xx.KGS = "kgs", xx.KHR = "khr", xx.KMF = "kmf", xx.KPW = "kpw", xx.KRW = "krw", xx.KWD = "kwd", xx.KYD = "kyd", xx.KZT = "kzt", xx.LAK = "lak", xx.LBP = "lbp", xx.LKR = "lkr", xx.LRD = "lrd", xx.LSL = "lsl", xx.LTL = "ltl", xx.LVL = "lvl", xx.LYD = "lyd", xx.MAD = "mad", xx.MDL = "mdl", xx.MGA = "mga", xx.MKD = "mkd", xx.MMK = "mmk", xx.MNT = "mnt", xx.MOP = "mop", xx.MRO = "mro", xx.MUR = "mur", xx.MVR = "mvr", xx.MWK = "mwk", xx.MXN = "mxn", xx.MXV = "mxv", xx.MYR = "myr", xx.MZN = "mzn", xx.NAD = "nad", xx.NGN = "ngn", xx.NIO = "nio", xx.NOK = "nok", xx.NPR = "npr", xx.NZD = "nzd", xx.OMR = "omr", xx.PAB = "pab", xx.PEN = "pen", xx.PGK = "pgk", xx.PHP = "php", xx.PKR = "pkr", xx.PLN = "pln", xx.PYG = "pyg", xx.QAR = "qar", xx.RON = "ron", xx.RSD = "rsd", xx.RUB = "rub", xx.RWF = "rwf", xx.SAR = "sar", xx.SBD = "sbd", xx.SCR = "scr", xx.SDG = "sdg", xx.SEK = "sek", xx.SGD = "sgd", xx.SHP = "shp", xx.SLL = "sll", xx.SOS = "sos", xx.SRD = "srd", xx.SSP = "ssp", xx.STD = "std", xx.SVC = "svc", xx.SYP = "syp", xx.SZL = "szl", xx.THB = "thb", xx.TJS = "tjs", xx.TMT = "tmt", xx.TND = "tnd", xx.TOP = "top", xx.TRY = "try", xx.TTD = "ttd", xx.TWD = "twd", xx.TZS = "tzs", xx.UAH = "uah", xx.UGX = "ugx", xx.USD = "usd", xx.USN = "usn", xx.USS = "uss", xx.UYI = "uyi", xx.UYU = "uyu", xx.UZS = "uzs", xx.VEF = "vef", xx.VND = "vnd", xx.VUV = "vuv", xx.WST = "wst", xx.XAF = "xaf", xx.XAG = "xag", xx.XAU = "xau", xx.XBA = "xba", xx.XBB = "xbb", xx.XBC = "xbc", xx.XBD = "xbd", xx.XCD = "xcd", xx.XDR = "xdr", xx.XFU = "xfu", xx.XOF = "xof", xx.XPD = "xpd", xx.XPF = "xpf", xx.XPT = "xpt", xx.XSU = "xsu", xx.XTS = "xts", xx.XUA = "xua", xx.YER = "yer", xx.ZAR = "zar", xx.ZMW = "zmw", xx.ZWL = "zwl"
    }(ab || (ab = {}));
    const Nb = {
      [ab.AED]: 2,
      [ab.AFN]: 2,
      [ab.ALL]: 2,
      [ab.AMD]: 2,
      [ab.ANG]: 2,
      [ab.AOA]: 2,
      [ab.ARS]: 2,
      [ab.AUD]: 2,
      [ab.AWG]: 2,
      [ab.AZN]: 2,
      [ab.BAM]: 2,
      [ab.BBD]: 2,
      [ab.BDT]: 2,
      [ab.BGN]: 2,
      [ab.BHD]: 3,
      [ab.BIF]: 0,
      [ab.BMD]: 2,
      [ab.BND]: 2,
      [ab.BOB]: 2,
      [ab.BOV]: 2,
      [ab.BRL]: 2,
      [ab.BSD]: 2,
      [ab.BTN]: 2,
      [ab.BWP]: 2,
      [ab.BYR]: 0,
      [ab.BYN]: 2,
      [ab.BZD]: 2,
      [ab.CAD]: 2,
      [ab.CDF]: 2,
      [ab.CHE]: 2,
      [ab.CHF]: 2,
      [ab.CHW]: 2,
      [ab.CLF]: 0,
      [ab.CLP]: 0,
      [ab.CNY]: 2,
      [ab.COP]: 2,
      [ab.COU]: 2,
      [ab.CRC]: 2,
      [ab.CUC]: 2,
      [ab.CUP]: 2,
      [ab.CVE]: 2,
      [ab.CZK]: 2,
      [ab.DJF]: 0,
      [ab.DKK]: 2,
      [ab.DOP]: 2,
      [ab.DZD]: 2,
      [ab.EGP]: 2,
      [ab.ERN]: 2,
      [ab.ETB]: 2,
      [ab.EUR]: 2,
      [ab.FJD]: 2,
      [ab.FKP]: 2,
      [ab.GBP]: 2,
      [ab.GEL]: 2,
      [ab.GHS]: 2,
      [ab.GIP]: 2,
      [ab.GMD]: 2,
      [ab.GNF]: 0,
      [ab.GTQ]: 2,
      [ab.GYD]: 2,
      [ab.HKD]: 2,
      [ab.HNL]: 2,
      [ab.HRK]: 2,
      [ab.HTG]: 2,
      [ab.HUF]: 2,
      [ab.IDR]: 2,
      [ab.ILS]: 2,
      [ab.INR]: 2,
      [ab.IQD]: 3,
      [ab.IRR]: 2,
      [ab.ISK]: 0,
      [ab.JMD]: 2,
      [ab.JOD]: 3,
      [ab.JPY]: 0,
      [ab.KES]: 2,
      [ab.KGS]: 2,
      [ab.KHR]: 2,
      [ab.KMF]: 0,
      [ab.KPW]: 2,
      [ab.KRW]: 0,
      [ab.KWD]: 3,
      [ab.KYD]: 2,
      [ab.KZT]: 2,
      [ab.LAK]: 2,
      [ab.LBP]: 2,
      [ab.LKR]: 2,
      [ab.LRD]: 2,
      [ab.LSL]: 2,
      [ab.LTL]: 2,
      [ab.LVL]: 2,
      [ab.LYD]: 3,
      [ab.MAD]: 2,
      [ab.MDL]: 2,
      [ab.MGA]: 2,
      [ab.MKD]: 2,
      [ab.MMK]: 2,
      [ab.MNT]: 2,
      [ab.MOP]: 2,
      [ab.MRO]: 2,
      [ab.MUR]: 2,
      [ab.MVR]: 2,
      [ab.MWK]: 2,
      [ab.MXN]: 2,
      [ab.MXV]: 2,
      [ab.MYR]: 2,
      [ab.MZN]: 2,
      [ab.NAD]: 2,
      [ab.NGN]: 2,
      [ab.NIO]: 2,
      [ab.NOK]: 2,
      [ab.NPR]: 2,
      [ab.NZD]: 2,
      [ab.OMR]: 3,
      [ab.PAB]: 2,
      [ab.PEN]: 2,
      [ab.PGK]: 2,
      [ab.PHP]: 2,
      [ab.PKR]: 2,
      [ab.PLN]: 2,
      [ab.PYG]: 0,
      [ab.QAR]: 2,
      [ab.RON]: 2,
      [ab.RSD]: 2,
      [ab.RUB]: 2,
      [ab.RWF]: 0,
      [ab.SAR]: 2,
      [ab.SBD]: 2,
      [ab.SCR]: 2,
      [ab.SDG]: 2,
      [ab.SEK]: 2,
      [ab.SGD]: 2,
      [ab.SHP]: 2,
      [ab.SLL]: 2,
      [ab.SOS]: 2,
      [ab.SRD]: 2,
      [ab.SSP]: 2,
      [ab.STD]: 2,
      [ab.SVC]: 2,
      [ab.SYP]: 2,
      [ab.SZL]: 2,
      [ab.THB]: 2,
      [ab.TJS]: 2,
      [ab.TMT]: 2,
      [ab.TND]: 3,
      [ab.TOP]: 2,
      [ab.TRY]: 2,
      [ab.TTD]: 2,
      [ab.TWD]: 2,
      [ab.TZS]: 2,
      [ab.UAH]: 2,
      [ab.UGX]: 0,
      [ab.USD]: 2,
      [ab.USN]: 2,
      [ab.USS]: 2,
      [ab.UYI]: 0,
      [ab.UYU]: 2,
      [ab.UZS]: 2,
      [ab.VEF]: 2,
      [ab.VND]: 0,
      [ab.VUV]: 0,
      [ab.WST]: 2,
      [ab.XAF]: 0,
      [ab.XAG]: 0,
      [ab.XAU]: 0,
      [ab.XBA]: 0,
      [ab.XBB]: 0,
      [ab.XBC]: 0,
      [ab.XBD]: 0,
      [ab.XCD]: 2,
      [ab.XDR]: 0,
      [ab.XFU]: 0,
      [ab.XOF]: 0,
      [ab.XPD]: 0,
      [ab.XPF]: 0,
      [ab.XPT]: 0,
      [ab.XSU]: 0,
      [ab.XTS]: 0,
      [ab.XUA]: 0,
      [ab.YER]: 2,
      [ab.ZAR]: 2,
      [ab.ZMW]: 2,
      [ab.ZWL]: 2
    };
    var lb, Ib = {
        formatPrice: function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: gx,
            currency: Zx
          } = xx;
          return Intl.NumberFormat(px, {
            style: "currency",
            currency: Zx
          }).format(function(xx, px) {
            const gx = Nb[px];
            if (null == gx) return console.warn(`Unexpected currency ${px}`), xx;
            return new wb(xx).dividedBy(10 ** gx).toNumber()
          }(gx, Zx))
        }
      },
      cb = {
        exports: {}
      };
    lb || (lb = 1, function(xx, px) {
      var gx = "__lodash_hash_undefined__",
        Zx = 9007199254740991,
        Ux = "[object Arguments]",
        bx = "[object Array]",
        Fx = "[object Boolean]",
        fx = "[object Date]",
        zx = "[object Error]",
        kx = "[object Function]",
        sx = "[object Map]",
        ax = "[object Number]",
        wx = "[object Object]",
        Nx = "[object Promise]",
        lx = "[object RegExp]",
        Ix = "[object Set]",
        cx = "[object String]",
        vx = "[object Symbol]",
        dx = "[object WeakMap]",
        Yx = "[object ArrayBuffer]",
        qx = "[object DataView]",
        hx = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        nx = /^\w*$/,
        ox = /^\./,
        Lx = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Tx = /\\(\\)?/g,
        Cx = /^\[object .+?Constructor\]$/,
        Hx = /^(?:0|[1-9]\d*)$/,
        Bx = {};
      Bx["[object Float32Array]"] = Bx["[object Float64Array]"] = Bx["[object Int8Array]"] = Bx["[object Int16Array]"] = Bx["[object Int32Array]"] = Bx["[object Uint8Array]"] = Bx["[object Uint8ClampedArray]"] = Bx["[object Uint16Array]"] = Bx["[object Uint32Array]"] = !0, Bx[Ux] = Bx[bx] = Bx[Yx] = Bx[Fx] = Bx[qx] = Bx[fx] = Bx[zx] = Bx[kx] = Bx[sx] = Bx[ax] = Bx[wx] = Bx[lx] = Bx[Ix] = Bx[cx] = Bx[dx] = !1;
      var ex = "object" == typeof Px && Px && Px.Object === Object && Px,
        Xx = "object" == typeof self && self && self.Object === Object && self,
        yx = ex || Xx || Function("return this")(),
        Dx = px && !px.nodeType && px,
        Jx = Dx && xx && !xx.nodeType && xx,
        Qx = Jx && Jx.exports === Dx && ex.process,
        Kx = function() {
          try {
            return Qx && Qx.binding("util")
          } catch (xx) {}
        }(),
        Wx = Kx && Kx.isTypedArray;

      function tx(xx, px) {
        for (var gx = -1, Zx = xx ? xx.length : 0; ++gx < Zx && !1 !== px(xx[gx], gx, xx););
        return xx
      }

      function Ox(xx, px) {
        for (var gx = -1, Zx = xx ? xx.length : 0; ++gx < Zx;)
          if (px(xx[gx], gx, xx)) return !0;
        return !1
      }

      function Vx(xx) {
        var px = !1;
        if (null != xx && "function" != typeof xx.toString) try {
          px = !!(xx + "")
        } catch (gx) {}
        return px
      }

      function Mx(xx) {
        var px = -1,
          gx = Array(xx.size);
        return xx.forEach((function(xx, Zx) {
          gx[++px] = [Zx, xx]
        })), gx
      }

      function Gx(xx, px) {
        return function(gx) {
          return xx(px(gx))
        }
      }

      function Sx(xx) {
        var px = -1,
          gx = Array(xx.size);
        return xx.forEach((function(xx) {
          gx[++px] = xx
        })), gx
      }
      var ux = Array.prototype,
        ix = Function.prototype,
        rx = Object.prototype,
        mx = yx["__core-js_shared__"],
        Ex = function() {
          var xx = /[^.]+$/.exec(mx && mx.keys && mx.keys.IE_PROTO || "");
          return xx ? "Symbol(src)_1." + xx : ""
        }(),
        jx = ix.toString,
        Rx = rx.hasOwnProperty,
        Ax = rx.toString,
        xp = RegExp("^" + jx.call(Rx).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        pp = yx.Symbol,
        gp = yx.Uint8Array,
        Zp = Gx(Object.getPrototypeOf, Object),
        Pp = Object.create,
        Up = rx.propertyIsEnumerable,
        bp = ux.splice,
        Fp = Gx(Object.keys, Object),
        fp = Vp(yx, "DataView"),
        zp = Vp(yx, "Map"),
        kp = Vp(yx, "Promise"),
        sp = Vp(yx, "Set"),
        ap = Vp(yx, "WeakMap"),
        wp = Vp(Object, "create"),
        Np = jp(fp),
        lp = jp(zp),
        Ip = jp(kp),
        cp = jp(sp),
        vp = jp(ap),
        dp = pp ? pp.prototype : void 0,
        Yp = dp ? dp.valueOf : void 0,
        qp = dp ? dp.toString : void 0;

      function hp(xx) {
        var px = -1,
          gx = xx ? xx.length : 0;
        for (this.clear(); ++px < gx;) {
          var Zx = xx[px];
          this.set(Zx[0], Zx[1])
        }
      }

      function np(xx) {
        var px = -1,
          gx = xx ? xx.length : 0;
        for (this.clear(); ++px < gx;) {
          var Zx = xx[px];
          this.set(Zx[0], Zx[1])
        }
      }

      function op(xx) {
        var px = -1,
          gx = xx ? xx.length : 0;
        for (this.clear(); ++px < gx;) {
          var Zx = xx[px];
          this.set(Zx[0], Zx[1])
        }
      }

      function Lp(xx) {
        var px = -1,
          gx = xx ? xx.length : 0;
        for (this.__data__ = new op; ++px < gx;) this.add(xx[px])
      }

      function Tp(xx) {
        this.__data__ = new np(xx)
      }

      function Cp(xx, px) {
        var gx = pg(xx) || xg(xx) ? function(xx, px) {
            for (var gx = -1, Zx = Array(xx); ++gx < xx;) Zx[gx] = px(gx);
            return Zx
          }(xx.length, String) : [],
          Zx = gx.length,
          Px = !!Zx;
        for (var Ux in xx) !Rx.call(xx, Ux) || Px && ("length" == Ux || Gp(Ux, Zx)) || gx.push(Ux);
        return gx
      }

      function Hp(xx, px) {
        for (var gx = xx.length; gx--;)
          if (Ap(xx[gx][0], px)) return gx;
        return -1
      }
      hp.prototype.clear = function() {
        this.__data__ = wp ? wp(null) : {}
      }, hp.prototype.delete = function(xx) {
        return this.has(xx) && delete this.__data__[xx]
      }, hp.prototype.get = function(xx) {
        var px = this.__data__;
        if (wp) {
          var Zx = px[xx];
          return Zx === gx ? void 0 : Zx
        }
        return Rx.call(px, xx) ? px[xx] : void 0
      }, hp.prototype.has = function(xx) {
        var px = this.__data__;
        return wp ? void 0 !== px[xx] : Rx.call(px, xx)
      }, hp.prototype.set = function(xx, px) {
        return this.__data__[xx] = wp && void 0 === px ? gx : px, this
      }, np.prototype.clear = function() {
        this.__data__ = []
      }, np.prototype.delete = function(xx) {
        var px = this.__data__,
          gx = Hp(px, xx);
        return !(gx < 0) && (gx == px.length - 1 ? px.pop() : bp.call(px, gx, 1), !0)
      }, np.prototype.get = function(xx) {
        var px = this.__data__,
          gx = Hp(px, xx);
        return gx < 0 ? void 0 : px[gx][1]
      }, np.prototype.has = function(xx) {
        return Hp(this.__data__, xx) > -1
      }, np.prototype.set = function(xx, px) {
        var gx = this.__data__,
          Zx = Hp(gx, xx);
        return Zx < 0 ? gx.push([xx, px]) : gx[Zx][1] = px, this
      }, op.prototype.clear = function() {
        this.__data__ = {
          hash: new hp,
          map: new(zp || np),
          string: new hp
        }
      }, op.prototype.delete = function(xx) {
        return Op(this, xx).delete(xx)
      }, op.prototype.get = function(xx) {
        return Op(this, xx).get(xx)
      }, op.prototype.has = function(xx) {
        return Op(this, xx).has(xx)
      }, op.prototype.set = function(xx, px) {
        return Op(this, xx).set(xx, px), this
      }, Lp.prototype.add = Lp.prototype.push = function(xx) {
        return this.__data__.set(xx, gx), this
      }, Lp.prototype.has = function(xx) {
        return this.__data__.has(xx)
      }, Tp.prototype.clear = function() {
        this.__data__ = new np
      }, Tp.prototype.delete = function(xx) {
        return this.__data__.delete(xx)
      }, Tp.prototype.get = function(xx) {
        return this.__data__.get(xx)
      }, Tp.prototype.has = function(xx) {
        return this.__data__.has(xx)
      }, Tp.prototype.set = function(xx, px) {
        var gx = this.__data__;
        if (gx instanceof np) {
          var Zx = gx.__data__;
          if (!zp || Zx.length < 199) return Zx.push([xx, px]), this;
          gx = this.__data__ = new op(Zx)
        }
        return gx.set(xx, px), this
      };
      var Bp = function(xx, px, gx) {
        for (var Zx = -1, Px = Object(xx), Ux = gx(xx), bx = Ux.length; bx--;) {
          var Fx = Ux[++Zx];
          if (!1 === px(Px[Fx], Fx, Px)) break
        }
        return xx
      };

      function ep(xx, px) {
        return xx && Bp(xx, px, kg)
      }

      function Xp(xx, px) {
        for (var gx = 0, Zx = (px = Sp(px, xx) ? [px] : Wp(px)).length; null != xx && gx < Zx;) xx = xx[Ep(px[gx++])];
        return gx && gx == Zx ? xx : void 0
      }

      function yp(xx, px) {
        return null != xx && px in Object(xx)
      }

      function Dp(xx, px, gx, Zx, Px) {
        return xx === px || (null == xx || null == px || !Ug(xx) && !bg(px) ? xx !== xx && px !== px : function(xx, px, gx, Zx, Px, kx) {
          var Nx = pg(xx),
            dx = pg(px),
            hx = bx,
            nx = bx;
          Nx || (hx = (hx = Mp(xx)) == Ux ? wx : hx), dx || (nx = (nx = Mp(px)) == Ux ? wx : nx);
          var ox = hx == wx && !Vx(xx),
            Lx = nx == wx && !Vx(px),
            Tx = hx == nx;
          if (Tx && !ox) return kx || (kx = new Tp), Nx || zg(xx) ? tp(xx, px, gx, Zx, Px, kx) : function(xx, px, gx, Zx, Px, Ux, bx) {
            switch (gx) {
              case qx:
                if (xx.byteLength != px.byteLength || xx.byteOffset != px.byteOffset) return !1;
                xx = xx.buffer, px = px.buffer;
              case Yx:
                return !(xx.byteLength != px.byteLength || !Zx(new gp(xx), new gp(px)));
              case Fx:
              case fx:
              case ax:
                return Ap(+xx, +px);
              case zx:
                return xx.name == px.name && xx.message == px.message;
              case lx:
              case cx:
                return xx == px + "";
              case sx:
                var kx = Mx;
              case Ix:
                var wx = 2 & Ux;
                if (kx || (kx = Sx), xx.size != px.size && !wx) return !1;
                var Nx = bx.get(xx);
                if (Nx) return Nx == px;
                Ux |= 1, bx.set(xx, px);
                var dx = tp(kx(xx), kx(px), Zx, Px, Ux, bx);
                return bx.delete(xx), dx;
              case vx:
                if (Yp) return Yp.call(xx) == Yp.call(px)
            }
            return !1
          }(xx, px, hx, gx, Zx, Px, kx);
          if (!(2 & Px)) {
            var Cx = ox && Rx.call(xx, "__wrapped__"),
              Hx = Lx && Rx.call(px, "__wrapped__");
            if (Cx || Hx) {
              var Bx = Cx ? xx.value() : xx,
                ex = Hx ? px.value() : px;
              return kx || (kx = new Tp), gx(Bx, ex, Zx, Px, kx)
            }
          }
          return !!Tx && (kx || (kx = new Tp), function(xx, px, gx, Zx, Px, Ux) {
            var bx = 2 & Px,
              Fx = kg(xx),
              fx = Fx.length,
              zx = kg(px),
              kx = zx.length;
            if (fx != kx && !bx) return !1;
            for (var sx = fx; sx--;) {
              var ax = Fx[sx];
              if (!(bx ? ax in px : Rx.call(px, ax))) return !1
            }
            var wx = Ux.get(xx);
            if (wx && Ux.get(px)) return wx == px;
            var Nx = !0;
            Ux.set(xx, px), Ux.set(px, xx);
            for (var lx = bx; ++sx < fx;) {
              var Ix = xx[ax = Fx[sx]],
                cx = px[ax];
              if (Zx) var vx = bx ? Zx(cx, Ix, ax, px, xx, Ux) : Zx(Ix, cx, ax, xx, px, Ux);
              if (!(void 0 === vx ? Ix === cx || gx(Ix, cx, Zx, Px, Ux) : vx)) {
                Nx = !1;
                break
              }
              lx || (lx = "constructor" == ax)
            }
            if (Nx && !lx) {
              var dx = xx.constructor,
                Yx = px.constructor;
              dx == Yx || !("constructor" in xx) || !("constructor" in px) || "function" == typeof dx && dx instanceof dx && "function" == typeof Yx && Yx instanceof Yx || (Nx = !1)
            }
            return Ux.delete(xx), Ux.delete(px), Nx
          }(xx, px, gx, Zx, Px, kx))
        }(xx, px, Dp, gx, Zx, Px))
      }

      function Jp(xx) {
        return !(!Ug(xx) || (px = xx, Ex && Ex in px)) && (Zg(xx) || Vx(xx) ? xp : Cx).test(jp(xx));
        var px
      }

      function Qp(xx) {
        return "function" == typeof xx ? xx : null == xx ? sg : "object" == typeof xx ? pg(xx) ? (px = xx[0], gx = xx[1], Sp(px) && ip(gx) ? rp(Ep(px), gx) : function(xx) {
          var Zx = function(xx, px, gx) {
            var Zx = null == xx ? void 0 : Xp(xx, px);
            return void 0 === Zx ? gx : Zx
          }(xx, px);
          return void 0 === Zx && Zx === gx ? function(xx, px) {
            return null != xx && function(xx, px, gx) {
              px = Sp(px, xx) ? [px] : Wp(px);
              for (var Zx, Px = -1, Ux = px.length; ++Px < Ux;) {
                var bx = Ep(px[Px]);
                if (!(Zx = null != xx && gx(xx, bx))) break;
                xx = xx[bx]
              }
              return Zx || !!(Ux = xx ? xx.length : 0) && Pg(Ux) && Gp(bx, Ux) && (pg(xx) || xg(xx))
            }(xx, px, yp)
          }(xx, px) : Dp(gx, Zx, void 0, 3)
        }) : function(xx) {
          var px = function(xx) {
            for (var px = kg(xx), gx = px.length; gx--;) {
              var Zx = px[gx],
                Px = xx[Zx];
              px[gx] = [Zx, Px, ip(Px)]
            }
            return px
          }(xx);
          return 1 == px.length && px[0][2] ? rp(px[0][0], px[0][1]) : function(gx) {
            return gx === xx || function(xx, px, gx, Zx) {
              var Px = gx.length,
                Ux = Px;
              if (null == xx) return !Ux;
              for (xx = Object(xx); Px--;) {
                var bx = gx[Px];
                if (bx[2] ? bx[1] !== xx[bx[0]] : !(bx[0] in xx)) return !1
              }
              for (; ++Px < Ux;) {
                var Fx = (bx = gx[Px])[0],
                  fx = xx[Fx],
                  zx = bx[1];
                if (bx[2]) {
                  if (void 0 === fx && !(Fx in xx)) return !1
                } else if (!Dp(zx, fx, Zx, 3, new Tp)) return !1
              }
              return !0
            }(gx, 0, px)
          }
        }(xx) : function(xx) {
          return Sp(xx) ? (px = Ep(xx), function(xx) {
            return null == xx ? void 0 : xx[px]
          }) : function(xx) {
            return function(px) {
              return Xp(px, xx)
            }
          }(xx);
          var px
        }(xx);
        var px, gx
      }

      function Kp(xx) {
        if (! function(xx) {
            var px = xx && xx.constructor,
              gx = "function" == typeof px && px.prototype || rx;
            return xx === gx
          }(xx)) return Fp(xx);
        var px = [];
        for (var gx in Object(xx)) Rx.call(xx, gx) && "constructor" != gx && px.push(gx);
        return px
      }

      function Wp(xx) {
        return pg(xx) ? xx : mp(xx)
      }

      function tp(xx, px, gx, Zx, Px, Ux) {
        var bx = 2 & Px,
          Fx = xx.length,
          fx = px.length;
        if (Fx != fx && !(bx && fx > Fx)) return !1;
        var zx = Ux.get(xx);
        if (zx && Ux.get(px)) return zx == px;
        var kx = -1,
          sx = !0,
          ax = 1 & Px ? new Lp : void 0;
        for (Ux.set(xx, px), Ux.set(px, xx); ++kx < Fx;) {
          var wx = xx[kx],
            Nx = px[kx];
          if (Zx) var lx = bx ? Zx(Nx, wx, kx, px, xx, Ux) : Zx(wx, Nx, kx, xx, px, Ux);
          if (void 0 !== lx) {
            if (lx) continue;
            sx = !1;
            break
          }
          if (ax) {
            if (!Ox(px, (function(xx, px) {
                if (!ax.has(px) && (wx === xx || gx(wx, xx, Zx, Px, Ux))) return ax.add(px)
              }))) {
              sx = !1;
              break
            }
          } else if (wx !== Nx && !gx(wx, Nx, Zx, Px, Ux)) {
            sx = !1;
            break
          }
        }
        return Ux.delete(xx), Ux.delete(px), sx
      }

      function Op(xx, px) {
        var gx = xx.__data__;
        return function(xx) {
          var px = typeof xx;
          return "string" == px || "number" == px || "symbol" == px || "boolean" == px ? "__proto__" !== xx : null === xx
        }(px) ? gx["string" == typeof px ? "string" : "hash"] : gx.map
      }

      function Vp(xx, px) {
        var gx = function(xx, px) {
          return null == xx ? void 0 : xx[px]
        }(xx, px);
        return Jp(gx) ? gx : void 0
      }
      var Mp = function(xx) {
        return Ax.call(xx)
      };

      function Gp(xx, px) {
        return !!(px = null == px ? Zx : px) && ("number" == typeof xx || Hx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < px
      }

      function Sp(xx, px) {
        if (pg(xx)) return !1;
        var gx = typeof xx;
        return !("number" != gx && "symbol" != gx && "boolean" != gx && null != xx && !Fg(xx)) || nx.test(xx) || !hx.test(xx) || null != px && xx in Object(px)
      }

      function ip(xx) {
        return xx === xx && !Ug(xx)
      }

      function rp(xx, px) {
        return function(gx) {
          return null != gx && gx[xx] === px && (void 0 !== px || xx in Object(gx))
        }
      }(fp && Mp(new fp(new ArrayBuffer(1))) != qx || zp && Mp(new zp) != sx || kp && Mp(kp.resolve()) != Nx || sp && Mp(new sp) != Ix || ap && Mp(new ap) != dx) && (Mp = function(xx) {
        var px = Ax.call(xx),
          gx = px == wx ? xx.constructor : void 0,
          Zx = gx ? jp(gx) : void 0;
        if (Zx) switch (Zx) {
          case Np:
            return qx;
          case lp:
            return sx;
          case Ip:
            return Nx;
          case cp:
            return Ix;
          case vp:
            return dx
        }
        return px
      });
      var mp = Rp((function(xx) {
        var px;
        xx = null == (px = xx) ? "" : function(xx) {
          if ("string" == typeof xx) return xx;
          if (Fg(xx)) return qp ? qp.call(xx) : "";
          var px = xx + "";
          return "0" == px && 1 / xx == -1 / 0 ? "-0" : px
        }(px);
        var gx = [];
        return ox.test(xx) && gx.push(""), xx.replace(Lx, (function(xx, px, Zx, Px) {
          gx.push(Zx ? Px.replace(Tx, "$1") : px || xx)
        })), gx
      }));

      function Ep(xx) {
        if ("string" == typeof xx || Fg(xx)) return xx;
        var px = xx + "";
        return "0" == px && 1 / xx == -1 / 0 ? "-0" : px
      }

      function jp(xx) {
        if (null != xx) {
          try {
            return jx.call(xx)
          } catch (px) {}
          try {
            return xx + ""
          } catch (px) {}
        }
        return ""
      }

      function Rp(xx, px) {
        if ("function" != typeof xx || px && "function" != typeof px) throw new TypeError("Expected a function");
        var gx = function() {
          var Zx = arguments,
            Px = px ? px.apply(this, Zx) : Zx[0],
            Ux = gx.cache;
          if (Ux.has(Px)) return Ux.get(Px);
          var bx = xx.apply(this, Zx);
          return gx.cache = Ux.set(Px, bx), bx
        };
        return gx.cache = new(Rp.Cache || op), gx
      }

      function Ap(xx, px) {
        return xx === px || xx !== xx && px !== px
      }

      function xg(xx) {
        return function(xx) {
          return bg(xx) && gg(xx)
        }(xx) && Rx.call(xx, "callee") && (!Up.call(xx, "callee") || Ax.call(xx) == Ux)
      }
      Rp.Cache = op;
      var pg = Array.isArray;

      function gg(xx) {
        return null != xx && Pg(xx.length) && !Zg(xx)
      }

      function Zg(xx) {
        var px = Ug(xx) ? Ax.call(xx) : "";
        return px == kx || "[object GeneratorFunction]" == px
      }

      function Pg(xx) {
        return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= Zx
      }

      function Ug(xx) {
        var px = typeof xx;
        return !!xx && ("object" == px || "function" == px)
      }

      function bg(xx) {
        return !!xx && "object" == typeof xx
      }

      function Fg(xx) {
        return "symbol" == typeof xx || bg(xx) && Ax.call(xx) == vx
      }
      var fg, zg = Wx ? (fg = Wx, function(xx) {
        return fg(xx)
      }) : function(xx) {
        return bg(xx) && Pg(xx.length) && !!Bx[Ax.call(xx)]
      };

      function kg(xx) {
        return gg(xx) ? Cp(xx) : Kp(xx)
      }

      function sg(xx) {
        return xx
      }
      xx.exports = function(xx, px, gx) {
        var Zx, Px = pg(xx) || zg(xx);
        if (px = Qp(px), null == gx)
          if (Px || Ug(xx)) {
            var Ux = xx.constructor;
            gx = Px ? pg(xx) ? new Ux : [] : Zg(Ux) && Ug(Zx = Zp(xx)) ? Pp(Zx) : {}
          } else gx = {};
        return (Px ? tx : ep)(xx, (function(xx, Zx, Px) {
          return px(gx, xx, Zx, Px)
        })), gx
      }
    }(cb, cb.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      l: vb
    } = Zx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);