export const id = 164;
export const ids = [164];
export const modules = {
  8036: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kh,
      g: () => nO
    });
    var rx = {};
    Ox.r(rx), Ox.d(rx, {
      e: () => rr,
      i: () => cr,
      g: () => hr,
      m: () => gO,
      o: () => ZO,
      s: () => Gr,
      u: () => yO,
      w: () => Qr,
      y: () => zr,
      A: () => Mr,
      B: () => CO,
      C: () => Yr,
      E: () => dr,
      H: () => br,
      M: () => kO,
      I: () => Hr,
      P: () => ur,
      R: () => Fr
    });
    var Kx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function hx(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }
    var cx = {
      exports: {}
    };
    ! function(xx) {
      var Hx = Object.prototype.hasOwnProperty,
        Ox = "~";

      function rx() {}

      function Kx(xx, Hx, Ox) {
        this.Go = xx, this.context = Hx, this.once = Ox || !1
      }

      function hx(xx, Hx, rx, hx, cx) {
        if ("function" !== typeof rx) throw new TypeError("The listener must be a function");
        var Jx = new Kx(rx, hx || xx, cx),
          tx = Ox ? Ox + Hx : Hx;
        return xx._events[tx] ? xx._events[tx].Go ? xx._events[tx] = [xx._events[tx], Jx] : xx._events[tx].push(Jx) : (xx._events[tx] = Jx, xx._eventsCount++), xx
      }

      function cx(xx, Hx) {
        0 === --xx._eventsCount ? xx._events = new rx : delete xx._events[Hx]
      }

      function Jx() {
        this._events = new rx, this._eventsCount = 0
      }
      Object.create && (rx.prototype = Object.create(null), (new rx).__proto__ || (Ox = !1)), Jx.prototype.eventNames = function() {
        var xx, rx, Kx = [];
        if (0 === this._eventsCount) return Kx;
        for (rx in xx = this._events) Hx.call(xx, rx) && Kx.push(Ox ? rx.slice(1) : rx);
        return Object.getOwnPropertySymbols ? Kx.concat(Object.getOwnPropertySymbols(xx)) : Kx
      }, Jx.prototype.listeners = function(xx) {
        var Hx = Ox ? Ox + xx : xx,
          rx = this._events[Hx];
        if (!rx) return [];
        if (rx.Go) return [rx.Go];
        for (var Kx = 0, hx = rx.length, cx = new Array(hx); Kx < hx; Kx++) cx[Kx] = rx[Kx].Go;
        return cx
      }, Jx.prototype.listenerCount = function(xx) {
        var Hx = Ox ? Ox + xx : xx,
          rx = this._events[Hx];
        return rx ? rx.Go ? 1 : rx.length : 0
      }, Jx.prototype.emit = function(xx, Hx, rx, Kx, hx, cx) {
        var Jx = Ox ? Ox + xx : xx;
        if (!this._events[Jx]) return !1;
        var tx, Sx, Dx = this._events[Jx],
          ox = arguments.length;
        if (Dx.Go) {
          switch (Dx.once && this.removeListener(xx, Dx.Go, void 0, !0), ox) {
            case 1:
              return Dx.Go.call(Dx.context), !0;
            case 2:
              return Dx.Go.call(Dx.context, Hx), !0;
            case 3:
              return Dx.Go.call(Dx.context, Hx, rx), !0;
            case 4:
              return Dx.Go.call(Dx.context, Hx, rx, Kx), !0;
            case 5:
              return Dx.Go.call(Dx.context, Hx, rx, Kx, hx), !0;
            case 6:
              return Dx.Go.call(Dx.context, Hx, rx, Kx, hx, cx), !0
          }
          for (Sx = 1, tx = new Array(ox - 1); Sx < ox; Sx++) tx[Sx - 1] = arguments[Sx];
          Dx.Go.apply(Dx.context, tx)
        } else {
          var ix, Xx = Dx.length;
          for (Sx = 0; Sx < Xx; Sx++) switch (Dx[Sx].once && this.removeListener(xx, Dx[Sx].Go, void 0, !0), ox) {
            case 1:
              Dx[Sx].Go.call(Dx[Sx].context);
              break;
            case 2:
              Dx[Sx].Go.call(Dx[Sx].context, Hx);
              break;
            case 3:
              Dx[Sx].Go.call(Dx[Sx].context, Hx, rx);
              break;
            case 4:
              Dx[Sx].Go.call(Dx[Sx].context, Hx, rx, Kx);
              break;
            default:
              if (!tx)
                for (ix = 1, tx = new Array(ox - 1); ix < ox; ix++) tx[ix - 1] = arguments[ix];
              Dx[Sx].Go.apply(Dx[Sx].context, tx)
          }
        }
        return !0
      }, Jx.prototype.on = function(xx, Hx, Ox) {
        return hx(this, xx, Hx, Ox, !1)
      }, Jx.prototype.once = function(xx, Hx, Ox) {
        return hx(this, xx, Hx, Ox, !0)
      }, Jx.prototype.removeListener = function(xx, Hx, rx, Kx) {
        var hx = Ox ? Ox + xx : xx;
        if (!this._events[hx]) return this;
        if (!Hx) return cx(this, hx), this;
        var Jx = this._events[hx];
        if (Jx.Go) Jx.Go !== Hx || Kx && !Jx.once || rx && Jx.context !== rx || cx(this, hx);
        else {
          for (var tx = 0, Sx = [], Dx = Jx.length; tx < Dx; tx++)(Jx[tx].Go !== Hx || Kx && !Jx[tx].once || rx && Jx[tx].context !== rx) && Sx.push(Jx[tx]);
          Sx.length ? this._events[hx] = 1 === Sx.length ? Sx[0] : Sx : cx(this, hx)
        }
        return this
      }, Jx.prototype.HA = function(xx) {
        var Hx;
        return xx ? (Hx = Ox ? Ox + xx : xx, this._events[Hx] && cx(this, Hx)) : (this._events = new rx, this._eventsCount = 0), this
      }, Jx.prototype.off = Jx.prototype.removeListener, Jx.prototype.addListener = Jx.prototype.on, Jx.prefixed = Ox, Jx.EventEmitter = Jx, xx.exports = Jx
    }(cx);
    var Jx, tx, Sx = hx(cx.exports);
    ! function(xx) {
      xx.assertEqual = xx => xx, xx.assertIs = function(xx) {}, xx.assertNever = function(xx) {
        throw new Error
      }, xx.arrayToEnum = xx => {
        const Hx = {};
        for (const Ox of xx) Hx[Ox] = Ox;
        return Hx
      }, xx.getValidEnumValues = Hx => {
        const Ox = xx.objectKeys(Hx).filter((xx => "number" !== typeof Hx[Hx[xx]])),
          rx = {};
        for (const xx of Ox) rx[xx] = Hx[xx];
        return xx.objectValues(rx)
      }, xx.objectValues = Hx => xx.objectKeys(Hx).map((function(xx) {
        return Hx[xx]
      })), xx.objectKeys = "function" === typeof Object.keys ? xx => Object.keys(xx) : xx => {
        const Hx = [];
        for (const Ox in xx) Object.prototype.hasOwnProperty.call(xx, Ox) && Hx.push(Ox);
        return Hx
      }, xx.find = (xx, Hx) => {
        for (const Ox of xx)
          if (Hx(Ox)) return Ox
      }, xx.isInteger = "function" === typeof Number.isInteger ? xx => Number.isInteger(xx) : xx => "number" === typeof xx && isFinite(xx) && Math.floor(xx) === xx, xx.joinValues = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return xx.map((xx => "string" === typeof xx ? `'${xx}'` : xx)).join(Hx)
      }, xx.jsonStringifyReplacer = (xx, Hx) => "bigint" === typeof Hx ? Hx.toString() : Hx
    }(Jx || (Jx = {})),
    function(xx) {
      xx.mergeShapes = (xx, Hx) => ({
        ...xx,
        ...Hx
      })
    }(tx || (tx = {}));
    const Dx = Jx.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      ox = xx => {
        switch (typeof xx) {
          case "undefined":
            return Dx.undefined;
          case "string":
            return Dx.string;
          case "number":
            return isNaN(xx) ? Dx.nan : Dx.number;
          case "boolean":
            return Dx.boolean;
          case "function":
            return Dx.function;
          case "bigint":
            return Dx.bigint;
          case "symbol":
            return Dx.symbol;
          case "object":
            return Array.isArray(xx) ? Dx.array : null === xx ? Dx.null : xx.then && "function" === typeof xx.then && xx.catch && "function" === typeof xx.catch ? Dx.promise : "undefined" !== typeof Map && xx instanceof Map ? Dx.map : "undefined" !== typeof Set && xx instanceof Set ? Dx.set : "undefined" !== typeof Date && xx instanceof Date ? Dx.date : Dx.object;
          default:
            return Dx.unknown
        }
      },
      ix = Jx.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Xx extends Error {
      constructor(xx) {
        var Hx;
        super(), Hx = this, this.issues = [], this.addIssue = xx => {
          this.issues = [...this.issues, xx]
        }, this.addIssues = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Hx.issues = [...Hx.issues, ...xx]
        };
        const Ox = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Ox) : this.__proto__ = Ox, this.name = "ZodError", this.issues = xx
      }
      get errors() {
        return this.issues
      }
      format(xx) {
        const Hx = xx || function(xx) {
            return xx.message
          },
          Ox = {
            _errors: []
          },
          rx = xx => {
            for (const Kx of xx.issues)
              if ("invalid_union" === Kx.code) Kx.unionErrors.map(rx);
              else if ("invalid_return_type" === Kx.code) rx(Kx.returnTypeError);
            else if ("invalid_arguments" === Kx.code) rx(Kx.argumentsError);
            else if (0 === Kx.path.length) Ox._errors.push(Hx(Kx));
            else {
              let xx = Ox,
                rx = 0;
              for (; rx < Kx.path.length;) {
                const Ox = Kx.path[rx];
                rx === Kx.path.length - 1 ? (xx[Ox] = xx[Ox] || {
                  _errors: []
                }, xx[Ox]._errors.push(Hx(Kx))) : xx[Ox] = xx[Ox] || {
                  _errors: []
                }, xx = xx[Ox], rx++
              }
            }
          };
        return rx(this), Ox
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Jx.jsonStringifyReplacer, 2)
      }
      get Vo() {
        return 0 === this.issues.length
      }
      flatten() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xx => xx.message;
        const Hx = {},
          Ox = [];
        for (const rx of this.issues) rx.path.length > 0 ? (Hx[rx.path[0]] = Hx[rx.path[0]] || [], Hx[rx.path[0]].push(xx(rx))) : Ox.push(xx(rx));
        return {
          formErrors: Ox,
          fieldErrors: Hx
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Xx.create = xx => new Xx(xx);
    const Ix = (xx, Hx) => {
      let Ox;
      switch (xx.code) {
        case ix.invalid_type:
          Ox = xx.received === Dx.undefined ? "Required" : `Expected ${xx.expected}, received ${xx.received}`;
          break;
        case ix.invalid_literal:
          Ox = `Invalid literal value, expected ${JSON.stringify(xx.expected,Jx.jsonStringifyReplacer)}`;
          break;
        case ix.unrecognized_keys:
          Ox = `Unrecognized key(s) in object: ${Jx.joinValues(xx.keys,", ")}`;
          break;
        case ix.invalid_union:
          Ox = "Invalid input";
          break;
        case ix.invalid_union_discriminator:
          Ox = `Invalid discriminator value. Expected ${Jx.joinValues(xx.options)}`;
          break;
        case ix.invalid_enum_value:
          Ox = `Invalid enum value. Expected ${Jx.joinValues(xx.options)}, received '${xx.received}'`;
          break;
        case ix.invalid_arguments:
          Ox = "Invalid function arguments";
          break;
        case ix.invalid_return_type:
          Ox = "Invalid function return type";
          break;
        case ix.invalid_date:
          Ox = "Invalid date";
          break;
        case ix.invalid_string:
          "object" === typeof xx.validation ? "includes" in xx.validation ? (Ox = `Invalid input: must include "${xx.validation.includes}"`, "number" === typeof xx.validation.position && (Ox = `${Ox} at one or more positions greater than or equal to ${xx.validation.position}`)) : "startsWith" in xx.validation ? Ox = `Invalid input: must start with "${xx.validation.startsWith}"` : "endsWith" in xx.validation ? Ox = `Invalid input: must end with "${xx.validation.endsWith}"` : Jx.assertNever(xx.validation) : Ox = "regex" !== xx.validation ? `Invalid ${xx.validation}` : "Invalid";
          break;
        case ix.too_small:
          Ox = "array" === xx.type ? `Array must contain ${xx.exact?"exactly":xx.inclusive?"at least":"more than"} ${xx.minimum} element(s)` : "string" === xx.type ? `String must contain ${xx.exact?"exactly":xx.inclusive?"at least":"over"} ${xx.minimum} character(s)` : "number" === xx.type ? `Number must be ${xx.exact?"exactly equal to ":xx.inclusive?"greater than or equal to ":"greater than "}${xx.minimum}` : "date" === xx.type ? `Date must be ${xx.exact?"exactly equal to ":xx.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(xx.minimum))}` : "Invalid input";
          break;
        case ix.too_big:
          Ox = "array" === xx.type ? `Array must contain ${xx.exact?"exactly":xx.inclusive?"at most":"less than"} ${xx.maximum} element(s)` : "string" === xx.type ? `String must contain ${xx.exact?"exactly":xx.inclusive?"at most":"under"} ${xx.maximum} character(s)` : "number" === xx.type ? `Number must be ${xx.exact?"exactly":xx.inclusive?"less than or equal to":"less than"} ${xx.maximum}` : "bigint" === xx.type ? `BigInt must be ${xx.exact?"exactly":xx.inclusive?"less than or equal to":"less than"} ${xx.maximum}` : "date" === xx.type ? `Date must be ${xx.exact?"exactly":xx.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(xx.maximum))}` : "Invalid input";
          break;
        case ix.custom:
          Ox = "Invalid input";
          break;
        case ix.invalid_intersection_types:
          Ox = "Intersection results could not be merged";
          break;
        case ix.not_multiple_of:
          Ox = `Number must be a multiple of ${xx.multipleOf}`;
          break;
        case ix.not_finite:
          Ox = "Number must be finite";
          break;
        default:
          Ox = Hx.defaultError, Jx.assertNever(xx)
      }
      return {
        message: Ox
      }
    };
    let jx = Ix;

    function Nx() {
      return jx
    }
    const Ax = xx => {
      const {
        data: Hx,
        path: Ox,
        errorMaps: rx,
        issueData: Kx
      } = xx, hx = [...Ox, ...Kx.path || []], cx = {
        ...Kx,
        path: hx
      };
      let Jx = "";
      const tx = rx.filter((xx => !!xx)).slice().reverse();
      for (const Sx of tx) Jx = Sx(cx, {
        data: Hx,
        defaultError: Jx
      }).message;
      return {
        ...Kx,
        path: hx,
        message: Kx.message || Jx
      }
    };

    function fx(xx, Hx) {
      const Ox = Ax({
        issueData: Hx,
        data: xx.data,
        path: xx.path,
        errorMaps: [xx.common.contextualErrorMap, xx.schemaErrorMap, Nx(), Ix].filter((xx => !!xx))
      });
      xx.common.issues.push(Ox)
    }
    class Tx {
      constructor() {
        this.value = "valid"
      }
      oj() {
        "valid" === this.value && (this.value = "oj")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(xx, Hx) {
        const Ox = [];
        for (const rx of Hx) {
          if ("aborted" === rx.status) return ax;
          "oj" === rx.status && xx.oj(), Ox.push(rx.value)
        }
        return {
          status: xx.value,
          value: Ox
        }
      }
      static async mergeObjectAsync(xx, Hx) {
        const Ox = [];
        for (const rx of Hx) Ox.push({
          key: await rx.key,
          value: await rx.value
        });
        return Tx.mergeObjectSync(xx, Ox)
      }
      static mergeObjectSync(xx, Hx) {
        const Ox = {};
        for (const rx of Hx) {
          const {
            key: Hx,
            value: Kx
          } = rx;
          if ("aborted" === Hx.status) return ax;
          if ("aborted" === Kx.status) return ax;
          "oj" === Hx.status && xx.oj(), "oj" === Kx.status && xx.oj(), "__proto__" === Hx.value || "undefined" === typeof Kx.value && !rx.alwaysSet || (Ox[Hx.value] = Kx.value)
        }
        return {
          status: xx.value,
          value: Ox
        }
      }
    }
    const ax = Object.freeze({
        status: "aborted"
      }),
      Px = xx => ({
        status: "oj",
        value: xx
      }),
      zx = xx => ({
        status: "valid",
        value: xx
      }),
      Wx = xx => "aborted" === xx.status,
      Yx = xx => "oj" === xx.status,
      Fx = xx => "valid" === xx.status,
      ux = xx => "undefined" !== typeof Promise && xx instanceof Promise;
    var dx;
    ! function(xx) {
      xx.errToObj = xx => "string" === typeof xx ? {
        message: xx
      } : xx || {}, xx.toString = xx => "string" === typeof xx ? xx : null === xx || void 0 === xx ? void 0 : xx.message
    }(dx || (dx = {}));
    class Gx {
      constructor(xx, Hx, Ox, rx) {
        this._cachedPath = [], this.parent = xx, this.data = Hx, this._path = Ox, this._key = rx
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const bx = (xx, Hx) => {
      if (Fx(Hx)) return {
        success: !0,
        data: Hx.value
      };
      if (!xx.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Hx = new Xx(xx.common.issues);
          return this._error = Hx, this._error
        }
      }
    };

    function Mx(xx) {
      if (!xx) return {};
      const {
        errorMap: Hx,
        invalid_type_error: Ox,
        required_error: rx,
        description: Kx
      } = xx;
      if (Hx && (Ox || rx)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Hx) return {
        errorMap: Hx,
        description: Kx
      };
      return {
        errorMap: (xx, Hx) => "invalid_type" !== xx.code ? {
          message: Hx.defaultError
        } : "undefined" === typeof Hx.data ? {
          message: null !== rx && void 0 !== rx ? rx : Hx.defaultError
        } : {
          message: null !== Ox && void 0 !== Ox ? Ox : Hx.defaultError
        },
        description: Kx
      }
    }
    class Qx {
      constructor(xx) {
        this.spa = this.safeParseAsync, this._def = xx, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(xx) {
        return ox(xx.data)
      }
      _getOrReturnCtx(xx, Hx) {
        return Hx || {
          common: xx.parent.common,
          data: xx.data,
          parsedType: ox(xx.data),
          schemaErrorMap: this._def.errorMap,
          path: xx.path,
          parent: xx.parent
        }
      }
      _processInputParams(xx) {
        return {
          status: new Tx,
          ctx: {
            common: xx.parent.common,
            data: xx.data,
            parsedType: ox(xx.data),
            schemaErrorMap: this._def.errorMap,
            path: xx.path,
            parent: xx.parent
          }
        }
      }
      _parseSync(xx) {
        const Hx = this._parse(xx);
        if (ux(Hx)) throw new Error("Synchronous parse encountered promise.");
        return Hx
      }
      _parseAsync(xx) {
        const Hx = this._parse(xx);
        return Promise.resolve(Hx)
      }
      parse(xx, Hx) {
        const Ox = this.safeParse(xx, Hx);
        if (Ox.success) return Ox.data;
        throw Ox.error
      }
      safeParse(xx, Hx) {
        var Ox;
        const rx = {
            common: {
              issues: [],
              async: null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.async) && void 0 !== Ox && Ox,
              contextualErrorMap: null === Hx || void 0 === Hx ? void 0 : Hx.errorMap
            },
            path: (null === Hx || void 0 === Hx ? void 0 : Hx.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: xx,
            parsedType: ox(xx)
          },
          Kx = this._parseSync({
            data: xx,
            path: rx.path,
            parent: rx
          });
        return bx(rx, Kx)
      }
      async parseAsync(xx, Hx) {
        const Ox = await this.safeParseAsync(xx, Hx);
        if (Ox.success) return Ox.data;
        throw Ox.error
      }
      async safeParseAsync(xx, Hx) {
        const Ox = {
            common: {
              issues: [],
              contextualErrorMap: null === Hx || void 0 === Hx ? void 0 : Hx.errorMap,
              async: !0
            },
            path: (null === Hx || void 0 === Hx ? void 0 : Hx.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: xx,
            parsedType: ox(xx)
          },
          rx = this._parse({
            data: xx,
            path: Ox.path,
            parent: Ox
          }),
          Kx = await (ux(rx) ? rx : Promise.resolve(rx));
        return bx(Ox, Kx)
      }
      refine(xx, Hx) {
        const Ox = xx => "string" === typeof Hx || "undefined" === typeof Hx ? {
          message: Hx
        } : "function" === typeof Hx ? Hx(xx) : Hx;
        return this._refinement(((Hx, rx) => {
          const Kx = xx(Hx),
            hx = () => rx.addIssue({
              code: ix.custom,
              ...Ox(Hx)
            });
          return "undefined" !== typeof Promise && Kx instanceof Promise ? Kx.then((xx => !!xx || (hx(), !1))) : !!Kx || (hx(), !1)
        }))
      }
      refinement(xx, Hx) {
        return this._refinement(((Ox, rx) => !!xx(Ox) || (rx.addIssue("function" === typeof Hx ? Hx(Ox, rx) : Hx), !1)))
      }
      _refinement(xx) {
        return new aH({
          schema: this,
          typeName: mH.ZodEffects,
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
        return PH.create(this, this._def)
      }
      nullable() {
        return zH.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return HH.create(this, this._def)
      }
      promise() {
        return TH.create(this, this._def)
      }
      or(xx) {
        return KH.create([this, xx], this._def)
      }
      and(xx) {
        return tH.create(this, xx, this._def)
      }
      transform(xx) {
        return new aH({
          ...Mx(this._def),
          schema: this,
          typeName: mH.ZodEffects,
          effect: {
            type: "transform",
            transform: xx
          }
        })
      }
      default (xx) {
        const Hx = "function" === typeof xx ? xx : () => xx;
        return new WH({
          ...Mx(this._def),
          innerType: this,
          defaultValue: Hx,
          typeName: mH.ZodDefault
        })
      }
      brand() {
        return new dH({
          typeName: mH.ZodBranded,
          type: this,
          ...Mx(this._def)
        })
      } catch (xx) {
        const Hx = "function" === typeof xx ? xx : () => xx;
        return new YH({
          ...Mx(this._def),
          innerType: this,
          catchValue: Hx,
          typeName: mH.ZodCatch
        })
      }
      describe(xx) {
        return new(0, this.constructor)({
          ...this._def,
          description: xx
        })
      }
      pipe(xx) {
        return GH.create(this, xx)
      }
      readonly() {
        return bH.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const mx = /^c[^\s-]{8,}$/i,
      sx = /^[a-z][a-z0-9]*$/,
      nx = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      lx = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      ex = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let px;
    const Ex = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      Rx = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class Ux extends Qx {
      _parse(xx) {
        this._def.coerce && (xx.data = String(xx.data));
        if (this._getType(xx) !== Dx.string) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.string,
            received: Hx.parsedType
          }), ax
        }
        const Hx = new Tx;
        let Ox;
        for (const tx of this._def.checks)
          if ("min" === tx.kind) xx.data.length < tx.value && (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
            code: ix.too_small,
            minimum: tx.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: tx.message
          }), Hx.oj());
          else if ("max" === tx.kind) xx.data.length > tx.value && (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          code: ix.too_big,
          maximum: tx.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: tx.message
        }), Hx.oj());
        else if ("length" === tx.kind) {
          const rx = xx.data.length > tx.value,
            Kx = xx.data.length < tx.value;
          (rx || Kx) && (Ox = this._getOrReturnCtx(xx, Ox), rx ? fx(Ox, {
            code: ix.too_big,
            maximum: tx.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: tx.message
          }) : Kx && fx(Ox, {
            code: ix.too_small,
            minimum: tx.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: tx.message
          }), Hx.oj())
        } else if ("email" === tx.kind) ex.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "email",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj());
        else if ("emoji" === tx.kind) px || (px = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), px.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "emoji",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj());
        else if ("uuid" === tx.kind) lx.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "uuid",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj());
        else if ("cuid" === tx.kind) mx.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "cuid",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj());
        else if ("cuid2" === tx.kind) sx.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "cuid2",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj());
        else if ("ulid" === tx.kind) nx.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "ulid",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj());
        else if ("url" === tx.kind) try {
          new URL(xx.data)
        } catch (cx) {
          Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
            validation: "url",
            code: ix.invalid_string,
            message: tx.message
          }), Hx.oj()
        } else if ("regex" === tx.kind) {
          tx.regex.lastIndex = 0;
          tx.regex.test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
            validation: "regex",
            code: ix.invalid_string,
            message: tx.message
          }), Hx.oj())
        } else if ("trim" === tx.kind) xx.data = xx.data.trim();
        else if ("includes" === tx.kind) xx.data.includes(tx.value, tx.position) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          code: ix.invalid_string,
          validation: {
            includes: tx.value,
            position: tx.position
          },
          message: tx.message
        }), Hx.oj());
        else if ("toLowerCase" === tx.kind) xx.data = xx.data.toLowerCase();
        else if ("toUpperCase" === tx.kind) xx.data = xx.data.toUpperCase();
        else if ("startsWith" === tx.kind) xx.data.startsWith(tx.value) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          code: ix.invalid_string,
          validation: {
            startsWith: tx.value
          },
          message: tx.message
        }), Hx.oj());
        else if ("endsWith" === tx.kind) xx.data.endsWith(tx.value) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          code: ix.invalid_string,
          validation: {
            endsWith: tx.value
          },
          message: tx.message
        }), Hx.oj());
        else if ("datetime" === tx.kind) {
          ((hx = tx).precision ? hx.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${hx.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${hx.precision}}Z$`) : 0 === hx.precision ? hx.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : hx.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(xx.data) || (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
            code: ix.invalid_string,
            validation: "datetime",
            message: tx.message
          }), Hx.oj())
        } else "ip" === tx.kind ? (rx = xx.data, ("v4" !== (Kx = tx.version) && Kx || !Ex.test(rx)) && ("v6" !== Kx && Kx || !Rx.test(rx)) && (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          validation: "ip",
          code: ix.invalid_string,
          message: tx.message
        }), Hx.oj())) : Jx.assertNever(tx);
        var rx, Kx, hx;
        return {
          status: Hx.value,
          value: xx.data
        }
      }
      _regex(xx, Hx, Ox) {
        return this.refinement((Hx => xx.test(Hx)), {
          validation: Hx,
          code: ix.invalid_string,
          ...dx.errToObj(Ox)
        })
      }
      _addCheck(xx) {
        return new Ux({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      email(xx) {
        return this._addCheck({
          kind: "email",
          ...dx.errToObj(xx)
        })
      }
      url(xx) {
        return this._addCheck({
          kind: "url",
          ...dx.errToObj(xx)
        })
      }
      emoji(xx) {
        return this._addCheck({
          kind: "emoji",
          ...dx.errToObj(xx)
        })
      }
      uuid(xx) {
        return this._addCheck({
          kind: "uuid",
          ...dx.errToObj(xx)
        })
      }
      cuid(xx) {
        return this._addCheck({
          kind: "cuid",
          ...dx.errToObj(xx)
        })
      }
      cuid2(xx) {
        return this._addCheck({
          kind: "cuid2",
          ...dx.errToObj(xx)
        })
      }
      ulid(xx) {
        return this._addCheck({
          kind: "ulid",
          ...dx.errToObj(xx)
        })
      }
      ip(xx) {
        return this._addCheck({
          kind: "ip",
          ...dx.errToObj(xx)
        })
      }
      datetime(xx) {
        var Hx;
        return "string" === typeof xx ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: xx
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === xx || void 0 === xx ? void 0 : xx.precision) ? null : null === xx || void 0 === xx ? void 0 : xx.precision,
          offset: null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.offset) && void 0 !== Hx && Hx,
          ...dx.errToObj(null === xx || void 0 === xx ? void 0 : xx.message)
        })
      }
      regex(xx, Hx) {
        return this._addCheck({
          kind: "regex",
          regex: xx,
          ...dx.errToObj(Hx)
        })
      }
      includes(xx, Hx) {
        return this._addCheck({
          kind: "includes",
          value: xx,
          position: null === Hx || void 0 === Hx ? void 0 : Hx.position,
          ...dx.errToObj(null === Hx || void 0 === Hx ? void 0 : Hx.message)
        })
      }
      startsWith(xx, Hx) {
        return this._addCheck({
          kind: "startsWith",
          value: xx,
          ...dx.errToObj(Hx)
        })
      }
      endsWith(xx, Hx) {
        return this._addCheck({
          kind: "endsWith",
          value: xx,
          ...dx.errToObj(Hx)
        })
      }
      min(xx, Hx) {
        return this._addCheck({
          kind: "min",
          value: xx,
          ...dx.errToObj(Hx)
        })
      }
      max(xx, Hx) {
        return this._addCheck({
          kind: "max",
          value: xx,
          ...dx.errToObj(Hx)
        })
      }
      length(xx, Hx) {
        return this._addCheck({
          kind: "length",
          value: xx,
          ...dx.errToObj(Hx)
        })
      }
      nonempty(xx) {
        return this.min(1, dx.errToObj(xx))
      }
      trim() {
        return new Ux({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Ux({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Ux({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((xx => "datetime" === xx.kind))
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
      get minLength() {
        let xx = null;
        for (const Hx of this._def.checks) "min" === Hx.kind && (null === xx || Hx.value > xx) && (xx = Hx.value);
        return xx
      }
      get maxLength() {
        let xx = null;
        for (const Hx of this._def.checks) "max" === Hx.kind && (null === xx || Hx.value < xx) && (xx = Hx.value);
        return xx
      }
    }

    function qx(xx, Hx) {
      const Ox = (xx.toString().split(".")[1] || "").length,
        rx = (Hx.toString().split(".")[1] || "").length,
        Kx = Ox > rx ? Ox : rx;
      return parseInt(xx.toFixed(Kx).replace(".", "")) % parseInt(Hx.toFixed(Kx).replace(".", "")) / Math.pow(10, Kx)
    }
    Ux.create = xx => {
      var Hx;
      return new Ux({
        checks: [],
        typeName: mH.ZodString,
        coerce: null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.coerce) && void 0 !== Hx && Hx,
        ...Mx(xx)
      })
    };
    class Lx extends Qx {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(xx) {
        this._def.coerce && (xx.data = Number(xx.data));
        if (this._getType(xx) !== Dx.number) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.number,
            received: Hx.parsedType
          }), ax
        }
        let Hx;
        const Ox = new Tx;
        for (const rx of this._def.checks)
          if ("int" === rx.kind) Jx.isInteger(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
            code: ix.invalid_type,
            expected: "integer",
            received: "float",
            message: rx.message
          }), Ox.oj());
          else if ("min" === rx.kind) {
          (rx.inclusive ? xx.data < rx.value : xx.data <= rx.value) && (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
            code: ix.too_small,
            minimum: rx.value,
            type: "number",
            inclusive: rx.inclusive,
            exact: !1,
            message: rx.message
          }), Ox.oj())
        } else if ("max" === rx.kind) {
          (rx.inclusive ? xx.data > rx.value : xx.data >= rx.value) && (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
            code: ix.too_big,
            maximum: rx.value,
            type: "number",
            inclusive: rx.inclusive,
            exact: !1,
            message: rx.message
          }), Ox.oj())
        } else "multipleOf" === rx.kind ? 0 !== qx(xx.data, rx.value) && (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
          code: ix.not_multiple_of,
          multipleOf: rx.value,
          message: rx.message
        }), Ox.oj()) : "finite" === rx.kind ? Number.isFinite(xx.data) || (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
          code: ix.not_finite,
          message: rx.message
        }), Ox.oj()) : Jx.assertNever(rx);
        return {
          status: Ox.value,
          value: xx.data
        }
      }
      gte(xx, Hx) {
        return this.setLimit("min", xx, !0, dx.toString(Hx))
      }
      gt(xx, Hx) {
        return this.setLimit("min", xx, !1, dx.toString(Hx))
      }
      lte(xx, Hx) {
        return this.setLimit("max", xx, !0, dx.toString(Hx))
      }
      lt(xx, Hx) {
        return this.setLimit("max", xx, !1, dx.toString(Hx))
      }
      setLimit(xx, Hx, Ox, rx) {
        return new Lx({
          ...this._def,
          checks: [...this._def.checks, {
            kind: xx,
            value: Hx,
            inclusive: Ox,
            message: dx.toString(rx)
          }]
        })
      }
      _addCheck(xx) {
        return new Lx({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      int(xx) {
        return this._addCheck({
          kind: "int",
          message: dx.toString(xx)
        })
      }
      positive(xx) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: dx.toString(xx)
        })
      }
      negative(xx) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: dx.toString(xx)
        })
      }
      nonpositive(xx) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: dx.toString(xx)
        })
      }
      nonnegative(xx) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: dx.toString(xx)
        })
      }
      multipleOf(xx, Hx) {
        return this._addCheck({
          kind: "multipleOf",
          value: xx,
          message: dx.toString(Hx)
        })
      }
      finite(xx) {
        return this._addCheck({
          kind: "finite",
          message: dx.toString(xx)
        })
      }
      safe(xx) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: dx.toString(xx)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: dx.toString(xx)
        })
      }
      get minValue() {
        let xx = null;
        for (const Hx of this._def.checks) "min" === Hx.kind && (null === xx || Hx.value > xx) && (xx = Hx.value);
        return xx
      }
      get maxValue() {
        let xx = null;
        for (const Hx of this._def.checks) "max" === Hx.kind && (null === xx || Hx.value < xx) && (xx = Hx.value);
        return xx
      }
      get isInt() {
        return !!this._def.checks.find((xx => "int" === xx.kind || "multipleOf" === xx.kind && Jx.isInteger(xx.value)))
      }
      get isFinite() {
        let xx = null,
          Hx = null;
        for (const Ox of this._def.checks) {
          if ("finite" === Ox.kind || "int" === Ox.kind || "multipleOf" === Ox.kind) return !0;
          "min" === Ox.kind ? (null === Hx || Ox.value > Hx) && (Hx = Ox.value) : "max" === Ox.kind && (null === xx || Ox.value < xx) && (xx = Ox.value)
        }
        return Number.isFinite(Hx) && Number.isFinite(xx)
      }
    }
    Lx.create = xx => new Lx({
      checks: [],
      typeName: mH.ZodNumber,
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      ...Mx(xx)
    });
    class Vx extends Qx {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(xx) {
        this._def.coerce && (xx.data = BigInt(xx.data));
        if (this._getType(xx) !== Dx.bigint) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.bigint,
            received: Hx.parsedType
          }), ax
        }
        let Hx;
        const Ox = new Tx;
        for (const rx of this._def.checks)
          if ("min" === rx.kind) {
            (rx.inclusive ? xx.data < rx.value : xx.data <= rx.value) && (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
              code: ix.too_small,
              type: "bigint",
              minimum: rx.value,
              inclusive: rx.inclusive,
              message: rx.message
            }), Ox.oj())
          } else if ("max" === rx.kind) {
          (rx.inclusive ? xx.data > rx.value : xx.data >= rx.value) && (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
            code: ix.too_big,
            type: "bigint",
            maximum: rx.value,
            inclusive: rx.inclusive,
            message: rx.message
          }), Ox.oj())
        } else "multipleOf" === rx.kind ? xx.data % rx.value !== BigInt(0) && (Hx = this._getOrReturnCtx(xx, Hx), fx(Hx, {
          code: ix.not_multiple_of,
          multipleOf: rx.value,
          message: rx.message
        }), Ox.oj()) : Jx.assertNever(rx);
        return {
          status: Ox.value,
          value: xx.data
        }
      }
      gte(xx, Hx) {
        return this.setLimit("min", xx, !0, dx.toString(Hx))
      }
      gt(xx, Hx) {
        return this.setLimit("min", xx, !1, dx.toString(Hx))
      }
      lte(xx, Hx) {
        return this.setLimit("max", xx, !0, dx.toString(Hx))
      }
      lt(xx, Hx) {
        return this.setLimit("max", xx, !1, dx.toString(Hx))
      }
      setLimit(xx, Hx, Ox, rx) {
        return new Vx({
          ...this._def,
          checks: [...this._def.checks, {
            kind: xx,
            value: Hx,
            inclusive: Ox,
            message: dx.toString(rx)
          }]
        })
      }
      _addCheck(xx) {
        return new Vx({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      positive(xx) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: dx.toString(xx)
        })
      }
      negative(xx) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: dx.toString(xx)
        })
      }
      nonpositive(xx) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: dx.toString(xx)
        })
      }
      nonnegative(xx) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: dx.toString(xx)
        })
      }
      multipleOf(xx, Hx) {
        return this._addCheck({
          kind: "multipleOf",
          value: xx,
          message: dx.toString(Hx)
        })
      }
      get minValue() {
        let xx = null;
        for (const Hx of this._def.checks) "min" === Hx.kind && (null === xx || Hx.value > xx) && (xx = Hx.value);
        return xx
      }
      get maxValue() {
        let xx = null;
        for (const Hx of this._def.checks) "max" === Hx.kind && (null === xx || Hx.value < xx) && (xx = Hx.value);
        return xx
      }
    }
    Vx.create = xx => {
      var Hx;
      return new Vx({
        checks: [],
        typeName: mH.ZodBigInt,
        coerce: null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.coerce) && void 0 !== Hx && Hx,
        ...Mx(xx)
      })
    };
    class wx extends Qx {
      _parse(xx) {
        this._def.coerce && (xx.data = Boolean(xx.data));
        if (this._getType(xx) !== Dx.boolean) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.boolean,
            received: Hx.parsedType
          }), ax
        }
        return zx(xx.data)
      }
    }
    wx.create = xx => new wx({
      typeName: mH.ZodBoolean,
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      ...Mx(xx)
    });
    class Bx extends Qx {
      _parse(xx) {
        this._def.coerce && (xx.data = new Date(xx.data));
        if (this._getType(xx) !== Dx.date) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.date,
            received: Hx.parsedType
          }), ax
        }
        if (isNaN(xx.data.getTime())) {
          return fx(this._getOrReturnCtx(xx), {
            code: ix.invalid_date
          }), ax
        }
        const Hx = new Tx;
        let Ox;
        for (const rx of this._def.checks) "min" === rx.kind ? xx.data.getTime() < rx.value && (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          code: ix.too_small,
          message: rx.message,
          inclusive: !0,
          exact: !1,
          minimum: rx.value,
          type: "date"
        }), Hx.oj()) : "max" === rx.kind ? xx.data.getTime() > rx.value && (Ox = this._getOrReturnCtx(xx, Ox), fx(Ox, {
          code: ix.too_big,
          message: rx.message,
          inclusive: !0,
          exact: !1,
          maximum: rx.value,
          type: "date"
        }), Hx.oj()) : Jx.assertNever(rx);
        return {
          status: Hx.value,
          value: new Date(xx.data.getTime())
        }
      }
      _addCheck(xx) {
        return new Bx({
          ...this._def,
          checks: [...this._def.checks, xx]
        })
      }
      min(xx, Hx) {
        return this._addCheck({
          kind: "min",
          value: xx.getTime(),
          message: dx.toString(Hx)
        })
      }
      max(xx, Hx) {
        return this._addCheck({
          kind: "max",
          value: xx.getTime(),
          message: dx.toString(Hx)
        })
      }
      get minDate() {
        let xx = null;
        for (const Hx of this._def.checks) "min" === Hx.kind && (null === xx || Hx.value > xx) && (xx = Hx.value);
        return null != xx ? new Date(xx) : null
      }
      get maxDate() {
        let xx = null;
        for (const Hx of this._def.checks) "max" === Hx.kind && (null === xx || Hx.value < xx) && (xx = Hx.value);
        return null != xx ? new Date(xx) : null
      }
    }
    Bx.create = xx => new Bx({
      checks: [],
      coerce: (null === xx || void 0 === xx ? void 0 : xx.coerce) || !1,
      typeName: mH.ZodDate,
      ...Mx(xx)
    });
    class Zx extends Qx {
      _parse(xx) {
        if (this._getType(xx) !== Dx.symbol) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.symbol,
            received: Hx.parsedType
          }), ax
        }
        return zx(xx.data)
      }
    }
    Zx.create = xx => new Zx({
      typeName: mH.ZodSymbol,
      ...Mx(xx)
    });
    class gx extends Qx {
      _parse(xx) {
        if (this._getType(xx) !== Dx.undefined) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.undefined,
            received: Hx.parsedType
          }), ax
        }
        return zx(xx.data)
      }
    }
    gx.create = xx => new gx({
      typeName: mH.ZodUndefined,
      ...Mx(xx)
    });
    class Cx extends Qx {
      _parse(xx) {
        if (this._getType(xx) !== Dx.null) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.null,
            received: Hx.parsedType
          }), ax
        }
        return zx(xx.data)
      }
    }
    Cx.create = xx => new Cx({
      typeName: mH.ZodNull,
      ...Mx(xx)
    });
    class kx extends Qx {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(xx) {
        return zx(xx.data)
      }
    }
    kx.create = xx => new kx({
      typeName: mH.ZodAny,
      ...Mx(xx)
    });
    class yx extends Qx {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(xx) {
        return zx(xx.data)
      }
    }
    yx.create = xx => new yx({
      typeName: mH.ZodUnknown,
      ...Mx(xx)
    });
    class vx extends Qx {
      _parse(xx) {
        const Hx = this._getOrReturnCtx(xx);
        return fx(Hx, {
          code: ix.invalid_type,
          expected: Dx.never,
          received: Hx.parsedType
        }), ax
      }
    }
    vx.create = xx => new vx({
      typeName: mH.ZodNever,
      ...Mx(xx)
    });
    class xH extends Qx {
      _parse(xx) {
        if (this._getType(xx) !== Dx.undefined) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.void,
            received: Hx.parsedType
          }), ax
        }
        return zx(xx.data)
      }
    }
    xH.create = xx => new xH({
      typeName: mH.ZodVoid,
      ...Mx(xx)
    });
    class HH extends Qx {
      _parse(xx) {
        const {
          ctx: Hx,
          status: Ox
        } = this._processInputParams(xx), rx = this._def;
        if (Hx.parsedType !== Dx.array) return fx(Hx, {
          code: ix.invalid_type,
          expected: Dx.array,
          received: Hx.parsedType
        }), ax;
        if (null !== rx.exactLength) {
          const xx = Hx.data.length > rx.exactLength.value,
            Kx = Hx.data.length < rx.exactLength.value;
          (xx || Kx) && (fx(Hx, {
            code: xx ? ix.too_big : ix.too_small,
            minimum: Kx ? rx.exactLength.value : void 0,
            maximum: xx ? rx.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: rx.exactLength.message
          }), Ox.oj())
        }
        if (null !== rx.minLength && Hx.data.length < rx.minLength.value && (fx(Hx, {
            code: ix.too_small,
            minimum: rx.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: rx.minLength.message
          }), Ox.oj()), null !== rx.maxLength && Hx.data.length > rx.maxLength.value && (fx(Hx, {
            code: ix.too_big,
            maximum: rx.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: rx.maxLength.message
          }), Ox.oj()), Hx.common.async) return Promise.all([...Hx.data].map(((xx, Ox) => rx.type._parseAsync(new Gx(Hx, xx, Hx.path, Ox))))).then((xx => Tx.mergeArray(Ox, xx)));
        const Kx = [...Hx.data].map(((xx, Ox) => rx.type._parseSync(new Gx(Hx, xx, Hx.path, Ox))));
        return Tx.mergeArray(Ox, Kx)
      }
      get element() {
        return this._def.type
      }
      min(xx, Hx) {
        return new HH({
          ...this._def,
          minLength: {
            value: xx,
            message: dx.toString(Hx)
          }
        })
      }
      max(xx, Hx) {
        return new HH({
          ...this._def,
          maxLength: {
            value: xx,
            message: dx.toString(Hx)
          }
        })
      }
      length(xx, Hx) {
        return new HH({
          ...this._def,
          exactLength: {
            value: xx,
            message: dx.toString(Hx)
          }
        })
      }
      nonempty(xx) {
        return this.min(1, xx)
      }
    }

    function OH(xx) {
      if (xx instanceof rH) {
        const Hx = {};
        for (const Ox in xx.shape) {
          const rx = xx.shape[Ox];
          Hx[Ox] = PH.create(OH(rx))
        }
        return new rH({
          ...xx._def,
          shape: () => Hx
        })
      }
      return xx instanceof HH ? new HH({
        ...xx._def,
        type: OH(xx.element)
      }) : xx instanceof PH ? PH.create(OH(xx.unwrap())) : xx instanceof zH ? zH.create(OH(xx.unwrap())) : xx instanceof SH ? SH.create(xx.items.map((xx => OH(xx)))) : xx
    }
    HH.create = (xx, Hx) => new HH({
      type: xx,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: mH.ZodArray,
      ...Mx(Hx)
    });
    class rH extends Qx {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const xx = this._def.shape(),
          Hx = Jx.objectKeys(xx);
        return this._cached = {
          shape: xx,
          keys: Hx
        }
      }
      _parse(xx) {
        if (this._getType(xx) !== Dx.object) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.object,
            received: Hx.parsedType
          }), ax
        }
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx), {
          shape: rx,
          keys: Kx
        } = this._getCached(), hx = [];
        if (!(this._def.catchall instanceof vx && "strip" === this._def.unknownKeys))
          for (const Jx in Ox.data) Kx.includes(Jx) || hx.push(Jx);
        const cx = [];
        for (const Jx of Kx) {
          const xx = rx[Jx],
            Hx = Ox.data[Jx];
          cx.push({
            key: {
              status: "valid",
              value: Jx
            },
            value: xx._parse(new Gx(Ox, Hx, Ox.path, Jx)),
            alwaysSet: Jx in Ox.data
          })
        }
        if (this._def.catchall instanceof vx) {
          const xx = this._def.unknownKeys;
          if ("passthrough" === xx)
            for (const Hx of hx) cx.push({
              key: {
                status: "valid",
                value: Hx
              },
              value: {
                status: "valid",
                value: Ox.data[Hx]
              }
            });
          else if ("strict" === xx) hx.length > 0 && (fx(Ox, {
            code: ix.unrecognized_keys,
            keys: hx
          }), Hx.oj());
          else if ("strip" !== xx) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const xx = this._def.catchall;
          for (const Hx of hx) {
            const rx = Ox.data[Hx];
            cx.push({
              key: {
                status: "valid",
                value: Hx
              },
              value: xx._parse(new Gx(Ox, rx, Ox.path, Hx)),
              alwaysSet: Hx in Ox.data
            })
          }
        }
        return Ox.common.async ? Promise.resolve().then((async () => {
          const xx = [];
          for (const Hx of cx) {
            const Ox = await Hx.key;
            xx.push({
              key: Ox,
              value: await Hx.value,
              alwaysSet: Hx.alwaysSet
            })
          }
          return xx
        })).then((xx => Tx.mergeObjectSync(Hx, xx))) : Tx.mergeObjectSync(Hx, cx)
      }
      get shape() {
        return this._def.shape()
      }
      strict(xx) {
        return dx.errToObj, new rH({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== xx ? {
            errorMap: (Hx, Ox) => {
              var rx, Kx, hx, cx;
              const Jx = null !== (hx = null === (Kx = (rx = this._def).errorMap) || void 0 === Kx ? void 0 : Kx.call(rx, Hx, Ox).message) && void 0 !== hx ? hx : Ox.defaultError;
              return "unrecognized_keys" === Hx.code ? {
                message: null !== (cx = dx.errToObj(xx).message) && void 0 !== cx ? cx : Jx
              } : {
                message: Jx
              }
            }
          } : {}
        })
      }
      strip() {
        return new rH({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new rH({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(xx) {
        return new rH({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...xx
          })
        })
      }
      merge(xx) {
        return new rH({
          unknownKeys: xx._def.unknownKeys,
          catchall: xx._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...xx._def.shape()
          }),
          typeName: mH.ZodObject
        })
      }
      setKey(xx, Hx) {
        return this.augment({
          [xx]: Hx
        })
      }
      catchall(xx) {
        return new rH({
          ...this._def,
          catchall: xx
        })
      }
      EX(xx) {
        const Hx = {};
        return Jx.objectKeys(xx).forEach((Ox => {
          xx[Ox] && this.shape[Ox] && (Hx[Ox] = this.shape[Ox])
        })), new rH({
          ...this._def,
          shape: () => Hx
        })
      }
      omit(xx) {
        const Hx = {};
        return Jx.objectKeys(this.shape).forEach((Ox => {
          xx[Ox] || (Hx[Ox] = this.shape[Ox])
        })), new rH({
          ...this._def,
          shape: () => Hx
        })
      }
      deepPartial() {
        return OH(this)
      }
      partial(xx) {
        const Hx = {};
        return Jx.objectKeys(this.shape).forEach((Ox => {
          const rx = this.shape[Ox];
          xx && !xx[Ox] ? Hx[Ox] = rx : Hx[Ox] = rx.optional()
        })), new rH({
          ...this._def,
          shape: () => Hx
        })
      }
      required(xx) {
        const Hx = {};
        return Jx.objectKeys(this.shape).forEach((Ox => {
          if (xx && !xx[Ox]) Hx[Ox] = this.shape[Ox];
          else {
            let xx = this.shape[Ox];
            for (; xx instanceof PH;) xx = xx._def.innerType;
            Hx[Ox] = xx
          }
        })), new rH({
          ...this._def,
          shape: () => Hx
        })
      }
      keyof() {
        return NH(Jx.objectKeys(this.shape))
      }
    }
    rH.create = (xx, Hx) => new rH({
      shape: () => xx,
      unknownKeys: "strip",
      catchall: vx.create(),
      typeName: mH.ZodObject,
      ...Mx(Hx)
    }), rH.strictCreate = (xx, Hx) => new rH({
      shape: () => xx,
      unknownKeys: "strict",
      catchall: vx.create(),
      typeName: mH.ZodObject,
      ...Mx(Hx)
    }), rH.lazycreate = (xx, Hx) => new rH({
      shape: xx,
      unknownKeys: "strip",
      catchall: vx.create(),
      typeName: mH.ZodObject,
      ...Mx(Hx)
    });
    class KH extends Qx {
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx), Ox = this._def.options;
        if (Hx.common.async) return Promise.all(Ox.map((async xx => {
          const Ox = {
            ...Hx,
            common: {
              ...Hx.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await xx._parseAsync({
              data: Hx.data,
              path: Hx.path,
              parent: Ox
            }),
            ctx: Ox
          }
        }))).then((function(xx) {
          for (const Hx of xx)
            if ("valid" === Hx.result.status) return Hx.result;
          for (const rx of xx)
            if ("oj" === rx.result.status) return Hx.common.issues.push(...rx.ctx.common.issues), rx.result;
          const Ox = xx.map((xx => new Xx(xx.ctx.common.issues)));
          return fx(Hx, {
            code: ix.invalid_union,
            unionErrors: Ox
          }), ax
        }));
        {
          let xx;
          const rx = [];
          for (const hx of Ox) {
            const Ox = {
                ...Hx,
                common: {
                  ...Hx.common,
                  issues: []
                },
                parent: null
              },
              Kx = hx._parseSync({
                data: Hx.data,
                path: Hx.path,
                parent: Ox
              });
            if ("valid" === Kx.status) return Kx;
            "oj" !== Kx.status || xx || (xx = {
              result: Kx,
              ctx: Ox
            }), Ox.common.issues.length && rx.push(Ox.common.issues)
          }
          if (xx) return Hx.common.issues.push(...xx.ctx.common.issues), xx.result;
          const Kx = rx.map((xx => new Xx(xx)));
          return fx(Hx, {
            code: ix.invalid_union,
            unionErrors: Kx
          }), ax
        }
      }
      get options() {
        return this._def.options
      }
    }
    KH.create = (xx, Hx) => new KH({
      options: xx,
      typeName: mH.ZodUnion,
      ...Mx(Hx)
    });
    const hH = xx => xx instanceof IH ? hH(xx.schema) : xx instanceof aH ? hH(xx.innerType()) : xx instanceof jH ? [xx.value] : xx instanceof AH ? xx.options : xx instanceof fH ? Object.keys(xx.enum) : xx instanceof WH ? hH(xx._def.innerType) : xx instanceof gx ? [void 0] : xx instanceof Cx ? [null] : null;
    class cH extends Qx {
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== Dx.object) return fx(Hx, {
          code: ix.invalid_type,
          expected: Dx.object,
          received: Hx.parsedType
        }), ax;
        const Ox = this.discriminator,
          rx = Hx.data[Ox],
          Kx = this.optionsMap.get(rx);
        return Kx ? Hx.common.async ? Kx._parseAsync({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        }) : Kx._parseSync({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        }) : (fx(Hx, {
          code: ix.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Ox]
        }), ax)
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
      static create(xx, Hx, Ox) {
        const rx = new Map;
        for (const Kx of Hx) {
          const Hx = hH(Kx.shape[xx]);
          if (!Hx) throw new Error(`A discriminator value for key \`${xx}\` could not be extracted from all schema options`);
          for (const Ox of Hx) {
            if (rx.has(Ox)) throw new Error(`Discriminator property ${String(xx)} has duplicate value ${String(Ox)}`);
            rx.set(Ox, Kx)
          }
        }
        return new cH({
          typeName: mH.ZodDiscriminatedUnion,
          discriminator: xx,
          options: Hx,
          optionsMap: rx,
          ...Mx(Ox)
        })
      }
    }

    function JH(xx, Hx) {
      const Ox = ox(xx),
        rx = ox(Hx);
      if (xx === Hx) return {
        valid: !0,
        data: xx
      };
      if (Ox === Dx.object && rx === Dx.object) {
        const Ox = Jx.objectKeys(Hx),
          rx = Jx.objectKeys(xx).filter((xx => -1 !== Ox.indexOf(xx))),
          Kx = {
            ...xx,
            ...Hx
          };
        for (const hx of rx) {
          const Ox = JH(xx[hx], Hx[hx]);
          if (!Ox.valid) return {
            valid: !1
          };
          Kx[hx] = Ox.data
        }
        return {
          valid: !0,
          data: Kx
        }
      }
      if (Ox === Dx.array && rx === Dx.array) {
        if (xx.length !== Hx.length) return {
          valid: !1
        };
        const Ox = [];
        for (let rx = 0; rx < xx.length; rx++) {
          const Kx = JH(xx[rx], Hx[rx]);
          if (!Kx.valid) return {
            valid: !1
          };
          Ox.push(Kx.data)
        }
        return {
          valid: !0,
          data: Ox
        }
      }
      return Ox === Dx.date && rx === Dx.date && +xx === +Hx ? {
        valid: !0,
        data: xx
      } : {
        valid: !1
      }
    }
    class tH extends Qx {
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx), rx = (xx, rx) => {
          if (Wx(xx) || Wx(rx)) return ax;
          const Kx = JH(xx.value, rx.value);
          return Kx.valid ? ((Yx(xx) || Yx(rx)) && Hx.oj(), {
            status: Hx.value,
            value: Kx.data
          }) : (fx(Ox, {
            code: ix.invalid_intersection_types
          }), ax)
        };
        return Ox.common.async ? Promise.all([this._def.left._parseAsync({
          data: Ox.data,
          path: Ox.path,
          parent: Ox
        }), this._def.right._parseAsync({
          data: Ox.data,
          path: Ox.path,
          parent: Ox
        })]).then((xx => {
          let [Hx, Ox] = xx;
          return rx(Hx, Ox)
        })) : rx(this._def.left._parseSync({
          data: Ox.data,
          path: Ox.path,
          parent: Ox
        }), this._def.right._parseSync({
          data: Ox.data,
          path: Ox.path,
          parent: Ox
        }))
      }
    }
    tH.create = (xx, Hx, Ox) => new tH({
      left: xx,
      right: Hx,
      typeName: mH.ZodIntersection,
      ...Mx(Ox)
    });
    class SH extends Qx {
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx);
        if (Ox.parsedType !== Dx.array) return fx(Ox, {
          code: ix.invalid_type,
          expected: Dx.array,
          received: Ox.parsedType
        }), ax;
        if (Ox.data.length < this._def.items.length) return fx(Ox, {
          code: ix.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ax;
        !this._def.rest && Ox.data.length > this._def.items.length && (fx(Ox, {
          code: ix.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Hx.oj());
        const rx = [...Ox.data].map(((xx, Hx) => {
          const rx = this._def.items[Hx] || this._def.rest;
          return rx ? rx._parse(new Gx(Ox, xx, Ox.path, Hx)) : null
        })).filter((xx => !!xx));
        return Ox.common.async ? Promise.all(rx).then((xx => Tx.mergeArray(Hx, xx))) : Tx.mergeArray(Hx, rx)
      }
      get items() {
        return this._def.items
      }
      rest(xx) {
        return new SH({
          ...this._def,
          rest: xx
        })
      }
    }
    SH.create = (xx, Hx) => {
      if (!Array.isArray(xx)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new SH({
        items: xx,
        typeName: mH.ZodTuple,
        rest: null,
        ...Mx(Hx)
      })
    };
    class DH extends Qx {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx);
        if (Ox.parsedType !== Dx.object) return fx(Ox, {
          code: ix.invalid_type,
          expected: Dx.object,
          received: Ox.parsedType
        }), ax;
        const rx = [],
          Kx = this._def.keyType,
          hx = this._def.valueType;
        for (const cx in Ox.data) rx.push({
          key: Kx._parse(new Gx(Ox, cx, Ox.path, cx)),
          value: hx._parse(new Gx(Ox, Ox.data[cx], Ox.path, cx))
        });
        return Ox.common.async ? Tx.mergeObjectAsync(Hx, rx) : Tx.mergeObjectSync(Hx, rx)
      }
      get element() {
        return this._def.valueType
      }
      static create(xx, Hx, Ox) {
        return new DH(Hx instanceof Qx ? {
          keyType: xx,
          valueType: Hx,
          typeName: mH.ZodRecord,
          ...Mx(Ox)
        } : {
          keyType: Ux.create(),
          valueType: xx,
          typeName: mH.ZodRecord,
          ...Mx(Hx)
        })
      }
    }
    class oH extends Qx {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx);
        if (Ox.parsedType !== Dx.map) return fx(Ox, {
          code: ix.invalid_type,
          expected: Dx.map,
          received: Ox.parsedType
        }), ax;
        const rx = this._def.keyType,
          Kx = this._def.valueType,
          hx = [...Ox.data.entries()].map(((xx, Hx) => {
            let [hx, cx] = xx;
            return {
              key: rx._parse(new Gx(Ox, hx, Ox.path, [Hx, "key"])),
              value: Kx._parse(new Gx(Ox, cx, Ox.path, [Hx, "value"]))
            }
          }));
        if (Ox.common.async) {
          const xx = new Map;
          return Promise.resolve().then((async () => {
            for (const Ox of hx) {
              const rx = await Ox.key,
                Kx = await Ox.value;
              if ("aborted" === rx.status || "aborted" === Kx.status) return ax;
              "oj" !== rx.status && "oj" !== Kx.status || Hx.oj(), xx.set(rx.value, Kx.value)
            }
            return {
              status: Hx.value,
              value: xx
            }
          }))
        } {
          const xx = new Map;
          for (const Ox of hx) {
            const rx = Ox.key,
              Kx = Ox.value;
            if ("aborted" === rx.status || "aborted" === Kx.status) return ax;
            "oj" !== rx.status && "oj" !== Kx.status || Hx.oj(), xx.set(rx.value, Kx.value)
          }
          return {
            status: Hx.value,
            value: xx
          }
        }
      }
    }
    oH.create = (xx, Hx, Ox) => new oH({
      valueType: Hx,
      keyType: xx,
      typeName: mH.ZodMap,
      ...Mx(Ox)
    });
    class iH extends Qx {
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx);
        if (Ox.parsedType !== Dx.set) return fx(Ox, {
          code: ix.invalid_type,
          expected: Dx.set,
          received: Ox.parsedType
        }), ax;
        const rx = this._def;
        null !== rx.minSize && Ox.data.size < rx.minSize.value && (fx(Ox, {
          code: ix.too_small,
          minimum: rx.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: rx.minSize.message
        }), Hx.oj()), null !== rx.maxSize && Ox.data.size > rx.maxSize.value && (fx(Ox, {
          code: ix.too_big,
          maximum: rx.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: rx.maxSize.message
        }), Hx.oj());
        const Kx = this._def.valueType;

        function hx(xx) {
          const Ox = new Set;
          for (const rx of xx) {
            if ("aborted" === rx.status) return ax;
            "oj" === rx.status && Hx.oj(), Ox.add(rx.value)
          }
          return {
            status: Hx.value,
            value: Ox
          }
        }
        const cx = [...Ox.data.values()].map(((xx, Hx) => Kx._parse(new Gx(Ox, xx, Ox.path, Hx))));
        return Ox.common.async ? Promise.all(cx).then((xx => hx(xx))) : hx(cx)
      }
      min(xx, Hx) {
        return new iH({
          ...this._def,
          minSize: {
            value: xx,
            message: dx.toString(Hx)
          }
        })
      }
      max(xx, Hx) {
        return new iH({
          ...this._def,
          maxSize: {
            value: xx,
            message: dx.toString(Hx)
          }
        })
      }
      size(xx, Hx) {
        return this.min(xx, Hx).max(xx, Hx)
      }
      nonempty(xx) {
        return this.min(1, xx)
      }
    }
    iH.create = (xx, Hx) => new iH({
      valueType: xx,
      minSize: null,
      maxSize: null,
      typeName: mH.ZodSet,
      ...Mx(Hx)
    });
    class XH extends Qx {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== Dx.function) return fx(Hx, {
          code: ix.invalid_type,
          expected: Dx.function,
          received: Hx.parsedType
        }), ax;

        function Ox(xx, Ox) {
          return Ax({
            data: xx,
            path: Hx.path,
            errorMaps: [Hx.common.contextualErrorMap, Hx.schemaErrorMap, Nx(), Ix].filter((xx => !!xx)),
            issueData: {
              code: ix.invalid_arguments,
              argumentsError: Ox
            }
          })
        }

        function rx(xx, Ox) {
          return Ax({
            data: xx,
            path: Hx.path,
            errorMaps: [Hx.common.contextualErrorMap, Hx.schemaErrorMap, Nx(), Ix].filter((xx => !!xx)),
            issueData: {
              code: ix.invalid_return_type,
              returnTypeError: Ox
            }
          })
        }
        const Kx = {
            errorMap: Hx.common.contextualErrorMap
          },
          hx = Hx.data;
        if (this._def.returns instanceof TH) {
          const xx = this;
          return zx((async function() {
            for (var Hx = arguments.length, cx = new Array(Hx), Jx = 0; Jx < Hx; Jx++) cx[Jx] = arguments[Jx];
            const tx = new Xx([]),
              Sx = await xx._def.args.parseAsync(cx, Kx).catch((xx => {
                throw tx.addIssue(Ox(cx, xx)), tx
              })),
              Dx = await Reflect.apply(hx, this, Sx);
            return await xx._def.returns._def.type.parseAsync(Dx, Kx).catch((xx => {
              throw tx.addIssue(rx(Dx, xx)), tx
            }))
          }))
        } {
          const xx = this;
          return zx((function() {
            for (var Hx = arguments.length, cx = new Array(Hx), Jx = 0; Jx < Hx; Jx++) cx[Jx] = arguments[Jx];
            const tx = xx._def.args.safeParse(cx, Kx);
            if (!tx.success) throw new Xx([Ox(cx, tx.error)]);
            const Sx = Reflect.apply(hx, this, tx.data),
              Dx = xx._def.returns.safeParse(Sx, Kx);
            if (!Dx.success) throw new Xx([rx(Sx, Dx.error)]);
            return Dx.data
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
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return new XH({
          ...this._def,
          args: SH.create(Hx).rest(yx.create())
        })
      }
      returns(xx) {
        return new XH({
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
      static create(xx, Hx, Ox) {
        return new XH({
          args: xx || SH.create([]).rest(yx.create()),
          returns: Hx || yx.create(),
          typeName: mH.ZodFunction,
          ...Mx(Ox)
        })
      }
    }
    class IH extends Qx {
      get schema() {
        return this._def.getter()
      }
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx);
        return this._def.getter()._parse({
          data: Hx.data,
          path: Hx.path,
          parent: Hx
        })
      }
    }
    IH.create = (xx, Hx) => new IH({
      getter: xx,
      typeName: mH.ZodLazy,
      ...Mx(Hx)
    });
    class jH extends Qx {
      _parse(xx) {
        if (xx.data !== this._def.value) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            received: Hx.data,
            code: ix.invalid_literal,
            expected: this._def.value
          }), ax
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

    function NH(xx, Hx) {
      return new AH({
        values: xx,
        typeName: mH.ZodEnum,
        ...Mx(Hx)
      })
    }
    jH.create = (xx, Hx) => new jH({
      value: xx,
      typeName: mH.ZodLiteral,
      ...Mx(Hx)
    });
    class AH extends Qx {
      _parse(xx) {
        if ("string" !== typeof xx.data) {
          const Hx = this._getOrReturnCtx(xx),
            Ox = this._def.values;
          return fx(Hx, {
            expected: Jx.joinValues(Ox),
            received: Hx.parsedType,
            code: ix.invalid_type
          }), ax
        }
        if (-1 === this._def.values.indexOf(xx.data)) {
          const Hx = this._getOrReturnCtx(xx),
            Ox = this._def.values;
          return fx(Hx, {
            received: Hx.data,
            code: ix.invalid_enum_value,
            options: Ox
          }), ax
        }
        return zx(xx.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const xx = {};
        for (const Hx of this._def.values) xx[Hx] = Hx;
        return xx
      }
      get Values() {
        const xx = {};
        for (const Hx of this._def.values) xx[Hx] = Hx;
        return xx
      }
      get Enum() {
        const xx = {};
        for (const Hx of this._def.values) xx[Hx] = Hx;
        return xx
      }
      extract(xx) {
        return AH.create(xx)
      }
      exclude(xx) {
        return AH.create(this.options.filter((Hx => !xx.includes(Hx))))
      }
    }
    AH.create = NH;
    class fH extends Qx {
      _parse(xx) {
        const Hx = Jx.getValidEnumValues(this._def.values),
          Ox = this._getOrReturnCtx(xx);
        if (Ox.parsedType !== Dx.string && Ox.parsedType !== Dx.number) {
          const xx = Jx.objectValues(Hx);
          return fx(Ox, {
            expected: Jx.joinValues(xx),
            received: Ox.parsedType,
            code: ix.invalid_type
          }), ax
        }
        if (-1 === Hx.indexOf(xx.data)) {
          const xx = Jx.objectValues(Hx);
          return fx(Ox, {
            received: Ox.data,
            code: ix.invalid_enum_value,
            options: xx
          }), ax
        }
        return zx(xx.data)
      }
      get enum() {
        return this._def.values
      }
    }
    fH.create = (xx, Hx) => new fH({
      values: xx,
      typeName: mH.ZodNativeEnum,
      ...Mx(Hx)
    });
    class TH extends Qx {
      unwrap() {
        return this._def.type
      }
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx);
        if (Hx.parsedType !== Dx.promise && !1 === Hx.common.async) return fx(Hx, {
          code: ix.invalid_type,
          expected: Dx.promise,
          received: Hx.parsedType
        }), ax;
        const Ox = Hx.parsedType === Dx.promise ? Hx.data : Promise.resolve(Hx.data);
        return zx(Ox.then((xx => this._def.type.parseAsync(xx, {
          path: Hx.path,
          errorMap: Hx.common.contextualErrorMap
        }))))
      }
    }
    TH.create = (xx, Hx) => new TH({
      type: xx,
      typeName: mH.ZodPromise,
      ...Mx(Hx)
    });
    class aH extends Qx {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === mH.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx), rx = this._def.effect || null, Kx = {
          addIssue: xx => {
            fx(Ox, xx), xx.fatal ? Hx.abort() : Hx.oj()
          },
          get path() {
            return Ox.path
          }
        };
        if (Kx.addIssue = Kx.addIssue.bind(Kx), "preprocess" === rx.type) {
          const xx = rx.transform(Ox.data, Kx);
          return Ox.common.issues.length ? {
            status: "oj",
            value: Ox.data
          } : Ox.common.async ? Promise.resolve(xx).then((xx => this._def.schema._parseAsync({
            data: xx,
            path: Ox.path,
            parent: Ox
          }))) : this._def.schema._parseSync({
            data: xx,
            path: Ox.path,
            parent: Ox
          })
        }
        if ("refinement" === rx.type) {
          const xx = xx => {
            const Hx = rx.refinement(xx, Kx);
            if (Ox.common.async) return Promise.resolve(Hx);
            if (Hx instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return xx
          };
          if (!1 === Ox.common.async) {
            const rx = this._def.schema._parseSync({
              data: Ox.data,
              path: Ox.path,
              parent: Ox
            });
            return "aborted" === rx.status ? ax : ("oj" === rx.status && Hx.oj(), xx(rx.value), {
              status: Hx.value,
              value: rx.value
            })
          }
          return this._def.schema._parseAsync({
            data: Ox.data,
            path: Ox.path,
            parent: Ox
          }).then((Ox => "aborted" === Ox.status ? ax : ("oj" === Ox.status && Hx.oj(), xx(Ox.value).then((() => ({
            status: Hx.value,
            value: Ox.value
          }))))))
        }
        if ("transform" === rx.type) {
          if (!1 === Ox.common.async) {
            const xx = this._def.schema._parseSync({
              data: Ox.data,
              path: Ox.path,
              parent: Ox
            });
            if (!Fx(xx)) return xx;
            const hx = rx.transform(xx.value, Kx);
            if (hx instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Hx.value,
              value: hx
            }
          }
          return this._def.schema._parseAsync({
            data: Ox.data,
            path: Ox.path,
            parent: Ox
          }).then((xx => Fx(xx) ? Promise.resolve(rx.transform(xx.value, Kx)).then((xx => ({
            status: Hx.value,
            value: xx
          }))) : xx))
        }
        Jx.assertNever(rx)
      }
    }
    aH.create = (xx, Hx, Ox) => new aH({
      schema: xx,
      typeName: mH.ZodEffects,
      effect: Hx,
      ...Mx(Ox)
    }), aH.createWithPreprocess = (xx, Hx, Ox) => new aH({
      schema: Hx,
      effect: {
        type: "preprocess",
        transform: xx
      },
      typeName: mH.ZodEffects,
      ...Mx(Ox)
    });
    class PH extends Qx {
      _parse(xx) {
        return this._getType(xx) === Dx.undefined ? zx(void 0) : this._def.innerType._parse(xx)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    PH.create = (xx, Hx) => new PH({
      innerType: xx,
      typeName: mH.ZodOptional,
      ...Mx(Hx)
    });
    class zH extends Qx {
      _parse(xx) {
        return this._getType(xx) === Dx.null ? zx(null) : this._def.innerType._parse(xx)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    zH.create = (xx, Hx) => new zH({
      innerType: xx,
      typeName: mH.ZodNullable,
      ...Mx(Hx)
    });
    class WH extends Qx {
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx);
        let Ox = Hx.data;
        return Hx.parsedType === Dx.undefined && (Ox = this._def.defaultValue()), this._def.innerType._parse({
          data: Ox,
          path: Hx.path,
          parent: Hx
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    WH.create = (xx, Hx) => new WH({
      innerType: xx,
      typeName: mH.ZodDefault,
      defaultValue: "function" === typeof Hx.default ? Hx.default : () => Hx.default,
      ...Mx(Hx)
    });
    class YH extends Qx {
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx), Ox = {
          ...Hx,
          common: {
            ...Hx.common,
            issues: []
          }
        }, rx = this._def.innerType._parse({
          data: Ox.data,
          path: Ox.path,
          parent: {
            ...Ox
          }
        });
        return ux(rx) ? rx.then((xx => ({
          status: "valid",
          value: "valid" === xx.status ? xx.value : this._def.catchValue({
            get error() {
              return new Xx(Ox.common.issues)
            },
            input: Ox.data
          })
        }))) : {
          status: "valid",
          value: "valid" === rx.status ? rx.value : this._def.catchValue({
            get error() {
              return new Xx(Ox.common.issues)
            },
            input: Ox.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    YH.create = (xx, Hx) => new YH({
      innerType: xx,
      typeName: mH.ZodCatch,
      catchValue: "function" === typeof Hx.catch ? Hx.catch : () => Hx.catch,
      ...Mx(Hx)
    });
    class FH extends Qx {
      _parse(xx) {
        if (this._getType(xx) !== Dx.nan) {
          const Hx = this._getOrReturnCtx(xx);
          return fx(Hx, {
            code: ix.invalid_type,
            expected: Dx.nan,
            received: Hx.parsedType
          }), ax
        }
        return {
          status: "valid",
          value: xx.data
        }
      }
    }
    FH.create = xx => new FH({
      typeName: mH.ZodNaN,
      ...Mx(xx)
    });
    const uH = Symbol("zod_brand");
    class dH extends Qx {
      _parse(xx) {
        const {
          ctx: Hx
        } = this._processInputParams(xx), Ox = Hx.data;
        return this._def.type._parse({
          data: Ox,
          path: Hx.path,
          parent: Hx
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class GH extends Qx {
      _parse(xx) {
        const {
          status: Hx,
          ctx: Ox
        } = this._processInputParams(xx);
        if (Ox.common.async) {
          return (async () => {
            const xx = await this._def.in._parseAsync({
              data: Ox.data,
              path: Ox.path,
              parent: Ox
            });
            return "aborted" === xx.status ? ax : "oj" === xx.status ? (Hx.oj(), Px(xx.value)) : this._def.out._parseAsync({
              data: xx.value,
              path: Ox.path,
              parent: Ox
            })
          })()
        } {
          const xx = this._def.in._parseSync({
            data: Ox.data,
            path: Ox.path,
            parent: Ox
          });
          return "aborted" === xx.status ? ax : "oj" === xx.status ? (Hx.oj(), {
            status: "oj",
            value: xx.value
          }) : this._def.out._parseSync({
            data: xx.value,
            path: Ox.path,
            parent: Ox
          })
        }
      }
      static create(xx, Hx) {
        return new GH({
          in: xx,
          out: Hx,
          typeName: mH.ZodPipeline
        })
      }
    }
    class bH extends Qx {
      _parse(xx) {
        const Hx = this._def.innerType._parse(xx);
        return Fx(Hx) && (Hx.value = Object.freeze(Hx.value)), Hx
      }
    }
    bH.create = (xx, Hx) => new bH({
      innerType: xx,
      typeName: mH.ZodReadonly,
      ...Mx(Hx)
    });
    const MH = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        return xx ? kx.create().superRefine(((rx, Kx) => {
          var hx, cx;
          if (!xx(rx)) {
            const xx = "function" === typeof Hx ? Hx(rx) : "string" === typeof Hx ? {
                message: Hx
              } : Hx,
              Jx = null === (cx = null !== (hx = xx.fatal) && void 0 !== hx ? hx : Ox) || void 0 === cx || cx,
              tx = "string" === typeof xx ? {
                message: xx
              } : xx;
            Kx.addIssue({
              code: "custom",
              ...tx,
              fatal: Jx
            })
          }
        })) : kx.create()
      },
      QH = {
        object: rH.lazycreate
      };
    var mH;
    ! function(xx) {
      xx.ZodString = "ZodString", xx.ZodNumber = "ZodNumber", xx.ZodNaN = "ZodNaN", xx.ZodBigInt = "ZodBigInt", xx.ZodBoolean = "ZodBoolean", xx.ZodDate = "ZodDate", xx.ZodSymbol = "ZodSymbol", xx.ZodUndefined = "ZodUndefined", xx.ZodNull = "ZodNull", xx.ZodAny = "ZodAny", xx.ZodUnknown = "ZodUnknown", xx.ZodNever = "ZodNever", xx.ZodVoid = "ZodVoid", xx.ZodArray = "ZodArray", xx.ZodObject = "ZodObject", xx.ZodUnion = "ZodUnion", xx.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", xx.ZodIntersection = "ZodIntersection", xx.ZodTuple = "ZodTuple", xx.ZodRecord = "ZodRecord", xx.ZodMap = "ZodMap", xx.ZodSet = "ZodSet", xx.ZodFunction = "ZodFunction", xx.ZodLazy = "ZodLazy", xx.ZodLiteral = "ZodLiteral", xx.ZodEnum = "ZodEnum", xx.ZodEffects = "ZodEffects", xx.ZodNativeEnum = "ZodNativeEnum", xx.ZodOptional = "ZodOptional", xx.ZodNullable = "ZodNullable", xx.ZodDefault = "ZodDefault", xx.ZodCatch = "ZodCatch", xx.ZodPromise = "ZodPromise", xx.ZodBranded = "ZodBranded", xx.ZodPipeline = "ZodPipeline", xx.ZodReadonly = "ZodReadonly"
    }(mH || (mH = {}));
    const sH = Ux.create,
      nH = Lx.create,
      lH = FH.create,
      eH = Vx.create,
      pH = wx.create,
      EH = Bx.create,
      RH = Zx.create,
      UH = gx.create,
      qH = Cx.create,
      LH = kx.create,
      VH = yx.create,
      wH = vx.create,
      BH = xH.create,
      ZH = HH.create,
      gH = rH.create,
      CH = rH.strictCreate,
      kH = KH.create,
      yH = cH.create,
      vH = tH.create,
      xO = SH.create,
      HO = DH.create,
      OO = oH.create,
      rO = iH.create,
      KO = XH.create,
      hO = IH.create,
      cO = jH.create,
      JO = AH.create,
      tO = fH.create,
      SO = TH.create,
      DO = aH.create,
      oO = PH.create,
      iO = zH.create,
      XO = aH.createWithPreprocess,
      IO = GH.create,
      jO = {
        string: xx => Ux.create({
          ...xx,
          coerce: !0
        }),
        number: xx => Lx.create({
          ...xx,
          coerce: !0
        }),
        boolean: xx => wx.create({
          ...xx,
          coerce: !0
        }),
        bigint: xx => Vx.create({
          ...xx,
          coerce: !0
        }),
        date: xx => Bx.create({
          ...xx,
          coerce: !0
        })
      },
      NO = ax;
    var AO = Object.freeze({
        __proto__: null,
        defaultErrorMap: Ix,
        setErrorMap: function(xx) {
          jx = xx
        },
        getErrorMap: Nx,
        makeIssue: Ax,
        EMPTY_PATH: [],
        addIssueToContext: fx,
        ParseStatus: Tx,
        INVALID: ax,
        DIRTY: Px,
        OK: zx,
        isAborted: Wx,
        isDirty: Yx,
        isValid: Fx,
        isAsync: ux,
        get util() {
          return Jx
        },
        get objectUtil() {
          return tx
        },
        ZodParsedType: Dx,
        getParsedType: ox,
        ZodType: Qx,
        ZodString: Ux,
        ZodNumber: Lx,
        ZodBigInt: Vx,
        ZodBoolean: wx,
        ZodDate: Bx,
        ZodSymbol: Zx,
        ZodUndefined: gx,
        ZodNull: Cx,
        ZodAny: kx,
        ZodUnknown: yx,
        ZodNever: vx,
        ZodVoid: xH,
        ZodArray: HH,
        ZodObject: rH,
        ZodUnion: KH,
        ZodDiscriminatedUnion: cH,
        ZodIntersection: tH,
        ZodTuple: SH,
        ZodRecord: DH,
        ZodMap: oH,
        ZodSet: iH,
        ZodFunction: XH,
        ZodLazy: IH,
        ZodLiteral: jH,
        ZodEnum: AH,
        ZodNativeEnum: fH,
        ZodPromise: TH,
        ZodEffects: aH,
        ZodTransformer: aH,
        ZodOptional: PH,
        ZodNullable: zH,
        ZodDefault: WH,
        ZodCatch: YH,
        ZodNaN: FH,
        BRAND: uH,
        ZodBranded: dH,
        ZodPipeline: GH,
        ZodReadonly: bH,
        custom: MH,
        Schema: Qx,
        ZodSchema: Qx,
        late: QH,
        get ZodFirstPartyTypeKind() {
          return mH
        },
        coerce: jO,
        any: LH,
        array: ZH,
        bigint: eH,
        boolean: pH,
        date: EH,
        discriminatedUnion: yH,
        effect: DO,
        enum: JO,
        function: KO,
        instanceof: function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${xx.name}`
          };
          return MH((Hx => Hx instanceof xx), Hx)
        },
        intersection: vH,
        lazy: hO,
        literal: cO,
        map: OO,
        nan: lH,
        nativeEnum: tO,
        never: wH,
        null: qH,
        nullable: iO,
        number: nH,
        object: gH,
        oboolean: () => pH().optional(),
        onumber: () => nH().optional(),
        optional: oO,
        ostring: () => sH().optional(),
        pipeline: IO,
        preprocess: XO,
        promise: SO,
        record: HO,
        set: rO,
        strictObject: CH,
        string: sH,
        symbol: RH,
        transformer: DO,
        tuple: xO,
        undefined: UH,
        union: kH,
        unknown: VH,
        void: BH,
        NEVER: NO,
        ZodIssueCode: ix,
        quotelessJson: xx => JSON.stringify(xx, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Xx
      }),
      fO = {
        exports: {}
      };
    ! function(xx) {
      var Hx = function(xx) {
        var Ox = 1e7,
          rx = 9007199254740992,
          Kx = ix(rx),
          hx = "0123456789abcdefghijklmnopqrstuvwxyz",
          cx = "function" === typeof BigInt;

        function Jx(xx, Hx, Ox, rx) {
          return "undefined" === typeof xx ? Jx[0] : "undefined" !== typeof Hx && (10 !== +Hx || Ox) ? wx(xx, Hx, Ox, rx) : kx(xx)
        }

        function tx(xx, Hx) {
          this.value = xx, this.sign = Hx, this.isSmall = !1
        }

        function Sx(xx) {
          this.value = xx, this.sign = xx < 0, this.isSmall = !0
        }

        function Dx(xx) {
          this.value = xx
        }

        function ox(xx) {
          return -rx < xx && xx < rx
        }

        function ix(xx) {
          return xx < 1e7 ? [xx] : xx < 1e14 ? [xx % 1e7, Math.floor(xx / 1e7)] : [xx % 1e7, Math.floor(xx / 1e7) % 1e7, Math.floor(xx / 1e14)]
        }

        function Xx(xx) {
          Ix(xx);
          var Hx = xx.length;
          if (Hx < 4 && Mx(xx, Kx) < 0) switch (Hx) {
            case 0:
              return 0;
            case 1:
              return xx[0];
            case 2:
              return xx[0] + xx[1] * Ox;
            default:
              return xx[0] + (xx[1] + xx[2] * Ox) * Ox
          }
          return xx
        }

        function Ix(xx) {
          for (var Hx = xx.length; 0 === xx[--Hx];);
          xx.length = Hx + 1
        }

        function jx(xx) {
          for (var Hx = new Array(xx), Ox = -1; ++Ox < xx;) Hx[Ox] = 0;
          return Hx
        }

        function Nx(xx) {
          return xx > 0 ? Math.floor(xx) : Math.ceil(xx)
        }

        function Ax(xx, Hx) {
          var rx, Kx, hx = xx.length,
            cx = Hx.length,
            Jx = new Array(hx),
            tx = 0,
            Sx = Ox;
          for (Kx = 0; Kx < cx; Kx++) tx = (rx = xx[Kx] + Hx[Kx] + tx) >= Sx ? 1 : 0, Jx[Kx] = rx - tx * Sx;
          for (; Kx < hx;) tx = (rx = xx[Kx] + tx) === Sx ? 1 : 0, Jx[Kx++] = rx - tx * Sx;
          return tx > 0 && Jx.push(tx), Jx
        }

        function fx(xx, Hx) {
          return xx.length >= Hx.length ? Ax(xx, Hx) : Ax(Hx, xx)
        }

        function Tx(xx, Hx) {
          var rx, Kx, hx = xx.length,
            cx = new Array(hx),
            Jx = Ox;
          for (Kx = 0; Kx < hx; Kx++) rx = xx[Kx] - Jx + Hx, Hx = Math.floor(rx / Jx), cx[Kx] = rx - Hx * Jx, Hx += 1;
          for (; Hx > 0;) cx[Kx++] = Hx % Jx, Hx = Math.floor(Hx / Jx);
          return cx
        }

        function ax(xx, Hx) {
          var rx, Kx, hx = xx.length,
            cx = Hx.length,
            Jx = new Array(hx),
            tx = 0,
            Sx = Ox;
          for (rx = 0; rx < cx; rx++)(Kx = xx[rx] - tx - Hx[rx]) < 0 ? (Kx += Sx, tx = 1) : tx = 0, Jx[rx] = Kx;
          for (rx = cx; rx < hx; rx++) {
            if (!((Kx = xx[rx] - tx) < 0)) {
              Jx[rx++] = Kx;
              break
            }
            Kx += Sx, Jx[rx] = Kx
          }
          for (; rx < hx; rx++) Jx[rx] = xx[rx];
          return Ix(Jx), Jx
        }

        function Px(xx, Hx, rx) {
          var Kx, hx, cx = xx.length,
            Jx = new Array(cx),
            Dx = -Hx,
            ox = Ox;
          for (Kx = 0; Kx < cx; Kx++) hx = xx[Kx] + Dx, Dx = Math.floor(hx / ox), hx %= ox, Jx[Kx] = hx < 0 ? hx + ox : hx;
          return "number" === typeof(Jx = Xx(Jx)) ? (rx && (Jx = -Jx), new Sx(Jx)) : new tx(Jx, rx)
        }

        function zx(xx, Hx) {
          var rx, Kx, hx, cx, Jx = xx.length,
            tx = Hx.length,
            Sx = jx(Jx + tx),
            Dx = Ox;
          for (hx = 0; hx < Jx; ++hx) {
            cx = xx[hx];
            for (var ox = 0; ox < tx; ++ox) rx = cx * Hx[ox] + Sx[hx + ox], Kx = Math.floor(rx / Dx), Sx[hx + ox] = rx - Kx * Dx, Sx[hx + ox + 1] += Kx
          }
          return Ix(Sx), Sx
        }

        function Wx(xx, Hx) {
          var rx, Kx, hx = xx.length,
            cx = new Array(hx),
            Jx = Ox,
            tx = 0;
          for (Kx = 0; Kx < hx; Kx++) rx = xx[Kx] * Hx + tx, tx = Math.floor(rx / Jx), cx[Kx] = rx - tx * Jx;
          for (; tx > 0;) cx[Kx++] = tx % Jx, tx = Math.floor(tx / Jx);
          return cx
        }

        function Yx(xx, Hx) {
          for (var Ox = []; Hx-- > 0;) Ox.push(0);
          return Ox.concat(xx)
        }

        function Fx(xx, Hx) {
          var Ox = Math.max(xx.length, Hx.length);
          if (Ox <= 30) return zx(xx, Hx);
          Ox = Math.ceil(Ox / 2);
          var rx = xx.slice(Ox),
            Kx = xx.slice(0, Ox),
            hx = Hx.slice(Ox),
            cx = Hx.slice(0, Ox),
            Jx = Fx(Kx, cx),
            tx = Fx(rx, hx),
            Sx = Fx(fx(Kx, rx), fx(cx, hx)),
            Dx = fx(fx(Jx, Yx(ax(ax(Sx, Jx), tx), Ox)), Yx(tx, 2 * Ox));
          return Ix(Dx), Dx
        }

        function ux(xx, Hx, rx) {
          return new tx(xx < Ox ? Wx(Hx, xx) : zx(Hx, ix(xx)), rx)
        }

        function dx(xx) {
          var Hx, rx, Kx, hx, cx = xx.length,
            Jx = jx(cx + cx),
            tx = Ox;
          for (Kx = 0; Kx < cx; Kx++) {
            rx = 0 - (hx = xx[Kx]) * hx;
            for (var Sx = Kx; Sx < cx; Sx++) Hx = hx * xx[Sx] * 2 + Jx[Kx + Sx] + rx, rx = Math.floor(Hx / tx), Jx[Kx + Sx] = Hx - rx * tx;
            Jx[Kx + cx] = rx
          }
          return Ix(Jx), Jx
        }

        function Gx(xx, Hx) {
          var rx, Kx, hx, cx, Jx = xx.length,
            tx = jx(Jx),
            Sx = Ox;
          for (hx = 0, rx = Jx - 1; rx >= 0; --rx) hx = (cx = hx * Sx + xx[rx]) - (Kx = Nx(cx / Hx)) * Hx, tx[rx] = 0 | Kx;
          return [tx, 0 | hx]
        }

        function bx(xx, Hx) {
          var rx, Kx = kx(Hx);
          if (cx) return [new Dx(xx.value / Kx.value), new Dx(xx.value % Kx.value)];
          var hx, ox = xx.value,
            Ax = Kx.value;
          if (0 === Ax) throw new Error("Cannot divide by zero");
          if (xx.isSmall) return Kx.isSmall ? [new Sx(Nx(ox / Ax)), new Sx(ox % Ax)] : [Jx[0], xx];
          if (Kx.isSmall) {
            if (1 === Ax) return [xx, Jx[0]];
            if (-1 == Ax) return [xx.wi(), Jx[0]];
            var fx = Math.abs(Ax);
            if (fx < Ox) {
              hx = Xx((rx = Gx(ox, fx))[0]);
              var Tx = rx[1];
              return xx.sign && (Tx = -Tx), "number" === typeof hx ? (xx.sign !== Kx.sign && (hx = -hx), [new Sx(hx), new Sx(Tx)]) : [new tx(hx, xx.sign !== Kx.sign), new Sx(Tx)]
            }
            Ax = ix(fx)
          }
          var Px = Mx(ox, Ax);
          if (-1 === Px) return [Jx[0], xx];
          if (0 === Px) return [Jx[xx.sign === Kx.sign ? 1 : -1], Jx[0]];
          rx = ox.length + Ax.length <= 200 ? function(xx, Hx) {
            var rx, Kx, hx, cx, Jx, tx, Sx, Dx = xx.length,
              ox = Hx.length,
              ix = Ox,
              Ix = jx(Hx.length),
              Nx = Hx[ox - 1],
              Ax = Math.ceil(ix / (2 * Nx)),
              fx = Wx(xx, Ax),
              Tx = Wx(Hx, Ax);
            for (fx.length <= Dx && fx.push(0), Tx.push(0), Nx = Tx[ox - 1], Kx = Dx - ox; Kx >= 0; Kx--) {
              for (rx = ix - 1, fx[Kx + ox] !== Nx && (rx = Math.floor((fx[Kx + ox] * ix + fx[Kx + ox - 1]) / Nx)), hx = 0, cx = 0, tx = Tx.length, Jx = 0; Jx < tx; Jx++) hx += rx * Tx[Jx], Sx = Math.floor(hx / ix), cx += fx[Kx + Jx] - (hx - Sx * ix), hx = Sx, cx < 0 ? (fx[Kx + Jx] = cx + ix, cx = -1) : (fx[Kx + Jx] = cx, cx = 0);
              for (; 0 !== cx;) {
                for (rx -= 1, hx = 0, Jx = 0; Jx < tx; Jx++)(hx += fx[Kx + Jx] - ix + Tx[Jx]) < 0 ? (fx[Kx + Jx] = hx + ix, hx = 0) : (fx[Kx + Jx] = hx, hx = 1);
                cx += hx
              }
              Ix[Kx] = rx
            }
            return fx = Gx(fx, Ax)[0], [Xx(Ix), Xx(fx)]
          }(ox, Ax) : function(xx, Hx) {
            for (var rx, Kx, hx, cx, Jx, tx = xx.length, Sx = Hx.length, Dx = [], ox = [], ix = Ox; tx;)
              if (ox.unshift(xx[--tx]), Ix(ox), Mx(ox, Hx) < 0) Dx.push(0);
              else {
                hx = ox[(Kx = ox.length) - 1] * ix + ox[Kx - 2], cx = Hx[Sx - 1] * ix + Hx[Sx - 2], Kx > Sx && (hx = (hx + 1) * ix), rx = Math.ceil(hx / cx);
                do {
                  if (Mx(Jx = Wx(Hx, rx), ox) <= 0) break;
                  rx--
                } while (rx);
                Dx.push(rx), ox = ax(ox, Jx)
              } return Dx.reverse(), [Xx(Dx), Xx(ox)]
          }(ox, Ax), hx = rx[0];
          var zx = xx.sign !== Kx.sign,
            Yx = rx[1],
            Fx = xx.sign;
          return "number" === typeof hx ? (zx && (hx = -hx), hx = new Sx(hx)) : hx = new tx(hx, zx), "number" === typeof Yx ? (Fx && (Yx = -Yx), Yx = new Sx(Yx)) : Yx = new tx(Yx, Fx), [hx, Yx]
        }

        function Mx(xx, Hx) {
          if (xx.length !== Hx.length) return xx.length > Hx.length ? 1 : -1;
          for (var Ox = xx.length - 1; Ox >= 0; Ox--)
            if (xx[Ox] !== Hx[Ox]) return xx[Ox] > Hx[Ox] ? 1 : -1;
          return 0
        }

        function Qx(xx) {
          var Hx = xx.abs();
          return !Hx.isUnit() && (!!(Hx.equals(2) || Hx.equals(3) || Hx.equals(5)) || !(Hx.isEven() || Hx.isDivisibleBy(3) || Hx.isDivisibleBy(5)) && (!!Hx.lesser(49) || void 0))
        }

        function mx(xx, Ox) {
          for (var rx, Kx, hx, cx = xx.prev(), Jx = cx, tx = 0; Jx.isEven();) Jx = Jx.divide(2), tx++;
          xx: for (Kx = 0; Kx < Ox.length; Kx++)
            if (!xx.lesser(Ox[Kx]) && !(hx = Hx(Ox[Kx]).modPow(Jx, xx)).isUnit() && !hx.equals(cx)) {
              for (rx = tx - 1; 0 != rx; rx--) {
                if ((hx = hx.square().mod(xx)).isUnit()) return !1;
                if (hx.equals(cx)) continue xx
              }
              return !1
            }
          return !0
        }
        tx.prototype = Object.create(Jx.prototype), Sx.prototype = Object.create(Jx.prototype), Dx.prototype = Object.create(Jx.prototype), tx.prototype.add = function(xx) {
          var Hx = kx(xx);
          if (this.sign !== Hx.sign) return this.subtract(Hx.wi());
          var Ox = this.value,
            rx = Hx.value;
          return Hx.isSmall ? new tx(Tx(Ox, Math.abs(rx)), this.sign) : new tx(fx(Ox, rx), this.sign)
        }, tx.prototype.plus = tx.prototype.add, Sx.prototype.add = function(xx) {
          var Hx = kx(xx),
            Ox = this.value;
          if (Ox < 0 !== Hx.sign) return this.subtract(Hx.wi());
          var rx = Hx.value;
          if (Hx.isSmall) {
            if (ox(Ox + rx)) return new Sx(Ox + rx);
            rx = ix(Math.abs(rx))
          }
          return new tx(Tx(rx, Math.abs(Ox)), Ox < 0)
        }, Sx.prototype.plus = Sx.prototype.add, Dx.prototype.add = function(xx) {
          return new Dx(this.value + kx(xx).value)
        }, Dx.prototype.plus = Dx.prototype.add, tx.prototype.subtract = function(xx) {
          var Hx = kx(xx);
          if (this.sign !== Hx.sign) return this.add(Hx.wi());
          var Ox = this.value,
            rx = Hx.value;
          return Hx.isSmall ? Px(Ox, Math.abs(rx), this.sign) : function(xx, Hx, Ox) {
            var rx;
            return Mx(xx, Hx) >= 0 ? rx = ax(xx, Hx) : (rx = ax(Hx, xx), Ox = !Ox), "number" === typeof(rx = Xx(rx)) ? (Ox && (rx = -rx), new Sx(rx)) : new tx(rx, Ox)
          }(Ox, rx, this.sign)
        }, tx.prototype.minus = tx.prototype.subtract, Sx.prototype.subtract = function(xx) {
          var Hx = kx(xx),
            Ox = this.value;
          if (Ox < 0 !== Hx.sign) return this.add(Hx.wi());
          var rx = Hx.value;
          return Hx.isSmall ? new Sx(Ox - rx) : Px(rx, Math.abs(Ox), Ox >= 0)
        }, Sx.prototype.minus = Sx.prototype.subtract, Dx.prototype.subtract = function(xx) {
          return new Dx(this.value - kx(xx).value)
        }, Dx.prototype.minus = Dx.prototype.subtract, tx.prototype.wi = function() {
          return new tx(this.value, !this.sign)
        }, Sx.prototype.wi = function() {
          var xx = this.sign,
            Hx = new Sx(-this.value);
          return Hx.sign = !xx, Hx
        }, Dx.prototype.wi = function() {
          return new Dx(-this.value)
        }, tx.prototype.abs = function() {
          return new tx(this.value, !1)
        }, Sx.prototype.abs = function() {
          return new Sx(Math.abs(this.value))
        }, Dx.prototype.abs = function() {
          return new Dx(this.value >= 0 ? this.value : -this.value)
        }, tx.prototype.multiply = function(xx) {
          var Hx, rx, Kx, hx = kx(xx),
            cx = this.value,
            Sx = hx.value,
            Dx = this.sign !== hx.sign;
          if (hx.isSmall) {
            if (0 === Sx) return Jx[0];
            if (1 === Sx) return this;
            if (-1 === Sx) return this.wi();
            if ((Hx = Math.abs(Sx)) < Ox) return new tx(Wx(cx, Hx), Dx);
            Sx = ix(Hx)
          }
          return rx = cx.length, Kx = Sx.length, new tx(-.012 * rx - .012 * Kx + 15e-6 * rx * Kx > 0 ? Fx(cx, Sx) : zx(cx, Sx), Dx)
        }, tx.prototype.times = tx.prototype.multiply, Sx.prototype._multiplyBySmall = function(xx) {
          return ox(xx.value * this.value) ? new Sx(xx.value * this.value) : ux(Math.abs(xx.value), ix(Math.abs(this.value)), this.sign !== xx.sign)
        }, tx.prototype._multiplyBySmall = function(xx) {
          return 0 === xx.value ? Jx[0] : 1 === xx.value ? this : -1 === xx.value ? this.wi() : ux(Math.abs(xx.value), this.value, this.sign !== xx.sign)
        }, Sx.prototype.multiply = function(xx) {
          return kx(xx)._multiplyBySmall(this)
        }, Sx.prototype.times = Sx.prototype.multiply, Dx.prototype.multiply = function(xx) {
          return new Dx(this.value * kx(xx).value)
        }, Dx.prototype.times = Dx.prototype.multiply, tx.prototype.square = function() {
          return new tx(dx(this.value), !1)
        }, Sx.prototype.square = function() {
          var xx = this.value * this.value;
          return ox(xx) ? new Sx(xx) : new tx(dx(ix(Math.abs(this.value))), !1)
        }, Dx.prototype.square = function(xx) {
          return new Dx(this.value * this.value)
        }, tx.prototype.divmod = function(xx) {
          var Hx = bx(this, xx);
          return {
            quotient: Hx[0],
            remainder: Hx[1]
          }
        }, Dx.prototype.divmod = Sx.prototype.divmod = tx.prototype.divmod, tx.prototype.divide = function(xx) {
          return bx(this, xx)[0]
        }, Dx.prototype.over = Dx.prototype.divide = function(xx) {
          return new Dx(this.value / kx(xx).value)
        }, Sx.prototype.over = Sx.prototype.divide = tx.prototype.over = tx.prototype.divide, tx.prototype.mod = function(xx) {
          return bx(this, xx)[1]
        }, Dx.prototype.mod = Dx.prototype.remainder = function(xx) {
          return new Dx(this.value % kx(xx).value)
        }, Sx.prototype.remainder = Sx.prototype.mod = tx.prototype.remainder = tx.prototype.mod, tx.prototype.pow = function(xx) {
          var Hx, Ox, rx, Kx = kx(xx),
            hx = this.value,
            cx = Kx.value;
          if (0 === cx) return Jx[1];
          if (0 === hx) return Jx[0];
          if (1 === hx) return Jx[1];
          if (-1 === hx) return Kx.isEven() ? Jx[1] : Jx[-1];
          if (Kx.sign) return Jx[0];
          if (!Kx.isSmall) throw new Error("The exponent " + Kx.toString() + " is too large.");
          if (this.isSmall && ox(Hx = Math.pow(hx, cx))) return new Sx(Nx(Hx));
          for (Ox = this, rx = Jx[1]; !0 & cx && (rx = rx.times(Ox), --cx), 0 !== cx;) cx /= 2, Ox = Ox.square();
          return rx
        }, Sx.prototype.pow = tx.prototype.pow, Dx.prototype.pow = function(xx) {
          var Hx = kx(xx),
            Ox = this.value,
            rx = Hx.value,
            Kx = BigInt(0),
            hx = BigInt(1),
            cx = BigInt(2);
          if (rx === Kx) return Jx[1];
          if (Ox === Kx) return Jx[0];
          if (Ox === hx) return Jx[1];
          if (Ox === BigInt(-1)) return Hx.isEven() ? Jx[1] : Jx[-1];
          if (Hx.isNegative()) return new Dx(Kx);
          for (var tx = this, Sx = Jx[1];
            (rx & hx) === hx && (Sx = Sx.times(tx), --rx), rx !== Kx;) rx /= cx, tx = tx.square();
          return Sx
        }, tx.prototype.modPow = function(xx, Hx) {
          if (xx = kx(xx), (Hx = kx(Hx)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var Ox = Jx[1],
            rx = this.mod(Hx);
          for (xx.isNegative() && (xx = xx.multiply(Jx[-1]), rx = rx.modInv(Hx)); xx.isPositive();) {
            if (rx.isZero()) return Jx[0];
            xx.isOdd() && (Ox = Ox.multiply(rx).mod(Hx)), xx = xx.divide(2), rx = rx.square().mod(Hx)
          }
          return Ox
        }, Dx.prototype.modPow = Sx.prototype.modPow = tx.prototype.modPow, tx.prototype.compareAbs = function(xx) {
          var Hx = kx(xx),
            Ox = this.value,
            rx = Hx.value;
          return Hx.isSmall ? 1 : Mx(Ox, rx)
        }, Sx.prototype.compareAbs = function(xx) {
          var Hx = kx(xx),
            Ox = Math.abs(this.value),
            rx = Hx.value;
          return Hx.isSmall ? Ox === (rx = Math.abs(rx)) ? 0 : Ox > rx ? 1 : -1 : -1
        }, Dx.prototype.compareAbs = function(xx) {
          var Hx = this.value,
            Ox = kx(xx).value;
          return (Hx = Hx >= 0 ? Hx : -Hx) === (Ox = Ox >= 0 ? Ox : -Ox) ? 0 : Hx > Ox ? 1 : -1
        }, tx.prototype.compare = function(xx) {
          if (xx === 1 / 0) return -1;
          if (xx === -1 / 0) return 1;
          var Hx = kx(xx),
            Ox = this.value,
            rx = Hx.value;
          return this.sign !== Hx.sign ? Hx.sign ? 1 : -1 : Hx.isSmall ? this.sign ? -1 : 1 : Mx(Ox, rx) * (this.sign ? -1 : 1)
        }, tx.prototype.compareTo = tx.prototype.compare, Sx.prototype.compare = function(xx) {
          if (xx === 1 / 0) return -1;
          if (xx === -1 / 0) return 1;
          var Hx = kx(xx),
            Ox = this.value,
            rx = Hx.value;
          return Hx.isSmall ? Ox == rx ? 0 : Ox > rx ? 1 : -1 : Ox < 0 !== Hx.sign ? Ox < 0 ? -1 : 1 : Ox < 0 ? 1 : -1
        }, Sx.prototype.compareTo = Sx.prototype.compare, Dx.prototype.compare = function(xx) {
          if (xx === 1 / 0) return -1;
          if (xx === -1 / 0) return 1;
          var Hx = this.value,
            Ox = kx(xx).value;
          return Hx === Ox ? 0 : Hx > Ox ? 1 : -1
        }, Dx.prototype.compareTo = Dx.prototype.compare, tx.prototype.equals = function(xx) {
          return 0 === this.compare(xx)
        }, Dx.prototype.eq = Dx.prototype.equals = Sx.prototype.eq = Sx.prototype.equals = tx.prototype.eq = tx.prototype.equals, tx.prototype.notEquals = function(xx) {
          return 0 !== this.compare(xx)
        }, Dx.prototype.neq = Dx.prototype.notEquals = Sx.prototype.neq = Sx.prototype.notEquals = tx.prototype.neq = tx.prototype.notEquals, tx.prototype.greater = function(xx) {
          return this.compare(xx) > 0
        }, Dx.prototype.gt = Dx.prototype.greater = Sx.prototype.gt = Sx.prototype.greater = tx.prototype.gt = tx.prototype.greater, tx.prototype.lesser = function(xx) {
          return this.compare(xx) < 0
        }, Dx.prototype.lt = Dx.prototype.lesser = Sx.prototype.lt = Sx.prototype.lesser = tx.prototype.lt = tx.prototype.lesser, tx.prototype.greaterOrEquals = function(xx) {
          return this.compare(xx) >= 0
        }, Dx.prototype.geq = Dx.prototype.greaterOrEquals = Sx.prototype.geq = Sx.prototype.greaterOrEquals = tx.prototype.geq = tx.prototype.greaterOrEquals, tx.prototype.lesserOrEquals = function(xx) {
          return this.compare(xx) <= 0
        }, Dx.prototype.leq = Dx.prototype.lesserOrEquals = Sx.prototype.leq = Sx.prototype.lesserOrEquals = tx.prototype.leq = tx.prototype.lesserOrEquals, tx.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, Sx.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, Dx.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, tx.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, Sx.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, Dx.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, tx.prototype.isPositive = function() {
          return !this.sign
        }, Sx.prototype.isPositive = function() {
          return this.value > 0
        }, Dx.prototype.isPositive = Sx.prototype.isPositive, tx.prototype.isNegative = function() {
          return this.sign
        }, Sx.prototype.isNegative = function() {
          return this.value < 0
        }, Dx.prototype.isNegative = Sx.prototype.isNegative, tx.prototype.isUnit = function() {
          return !1
        }, Sx.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, Dx.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, tx.prototype.isZero = function() {
          return !1
        }, Sx.prototype.isZero = function() {
          return 0 === this.value
        }, Dx.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, tx.prototype.isDivisibleBy = function(xx) {
          var Hx = kx(xx);
          return !Hx.isZero() && (!!Hx.isUnit() || (0 === Hx.compareAbs(2) ? this.isEven() : this.mod(Hx).isZero()))
        }, Dx.prototype.isDivisibleBy = Sx.prototype.isDivisibleBy = tx.prototype.isDivisibleBy, tx.prototype.isPrime = function(Ox) {
          var rx = Qx(this);
          if (rx !== xx) return rx;
          var Kx = this.abs(),
            hx = Kx.bitLength();
          if (hx <= 64) return mx(Kx, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var cx = Math.log(2) * hx.toJSNumber(), Jx = Math.ceil(!0 === Ox ? 2 * Math.pow(cx, 2) : cx), tx = [], Sx = 0; Sx < Jx; Sx++) tx.push(Hx(Sx + 2));
          return mx(Kx, tx)
        }, Dx.prototype.isPrime = Sx.prototype.isPrime = tx.prototype.isPrime, tx.prototype.isProbablePrime = function(Ox, rx) {
          var Kx = Qx(this);
          if (Kx !== xx) return Kx;
          for (var hx = this.abs(), cx = Ox === xx ? 5 : Ox, Jx = [], tx = 0; tx < cx; tx++) Jx.push(Hx.randBetween(2, hx.minus(2), rx));
          return mx(hx, Jx)
        }, Dx.prototype.isProbablePrime = Sx.prototype.isProbablePrime = tx.prototype.isProbablePrime, tx.prototype.modInv = function(xx) {
          for (var Ox, rx, Kx, hx = Hx.zero, cx = Hx.one, Jx = kx(xx), tx = this.abs(); !tx.isZero();) Ox = Jx.divide(tx), rx = hx, Kx = Jx, hx = cx, Jx = tx, cx = rx.subtract(Ox.multiply(cx)), tx = Kx.subtract(Ox.multiply(tx));
          if (!Jx.isUnit()) throw new Error(this.toString() + " and " + xx.toString() + " are not co-prime");
          return -1 === hx.compare(0) && (hx = hx.add(xx)), this.isNegative() ? hx.wi() : hx
        }, Dx.prototype.modInv = Sx.prototype.modInv = tx.prototype.modInv, tx.prototype.next = function() {
          var xx = this.value;
          return this.sign ? Px(xx, 1, this.sign) : new tx(Tx(xx, 1), this.sign)
        }, Sx.prototype.next = function() {
          var xx = this.value;
          return xx + 1 < rx ? new Sx(xx + 1) : new tx(Kx, !1)
        }, Dx.prototype.next = function() {
          return new Dx(this.value + BigInt(1))
        }, tx.prototype.prev = function() {
          var xx = this.value;
          return this.sign ? new tx(Tx(xx, 1), !0) : Px(xx, 1, this.sign)
        }, Sx.prototype.prev = function() {
          var xx = this.value;
          return xx - 1 > -rx ? new Sx(xx - 1) : new tx(Kx, !0)
        }, Dx.prototype.prev = function() {
          return new Dx(this.value - BigInt(1))
        };
        for (var sx = [1]; 2 * sx[sx.length - 1] <= Ox;) sx.push(2 * sx[sx.length - 1]);
        var nx = sx.length,
          lx = sx[nx - 1];

        function ex(xx) {
          return Math.abs(xx) <= Ox
        }

        function px(xx, Ox, rx) {
          Ox = kx(Ox);
          for (var Kx = xx.isNegative(), hx = Ox.isNegative(), cx = Kx ? xx.not() : xx, Jx = hx ? Ox.not() : Ox, tx = 0, Sx = 0, Dx = null, ox = null, ix = []; !cx.isZero() || !Jx.isZero();) tx = (Dx = bx(cx, lx))[1].toJSNumber(), Kx && (tx = lx - 1 - tx), Sx = (ox = bx(Jx, lx))[1].toJSNumber(), hx && (Sx = lx - 1 - Sx), cx = Dx[0], Jx = ox[0], ix.push(rx(tx, Sx));
          for (var Xx = 0 !== rx(Kx ? 1 : 0, hx ? 1 : 0) ? Hx(-1) : Hx(0), Ix = ix.length - 1; Ix >= 0; Ix -= 1) Xx = Xx.multiply(lx).add(Hx(ix[Ix]));
          return Xx
        }
        tx.prototype.shiftLeft = function(xx) {
          var Hx = kx(xx).toJSNumber();
          if (!ex(Hx)) throw new Error(String(Hx) + " is too large for shifting.");
          if (Hx < 0) return this.shiftRight(-Hx);
          var Ox = this;
          if (Ox.isZero()) return Ox;
          for (; Hx >= nx;) Ox = Ox.multiply(lx), Hx -= nx - 1;
          return Ox.multiply(sx[Hx])
        }, Dx.prototype.shiftLeft = Sx.prototype.shiftLeft = tx.prototype.shiftLeft, tx.prototype.shiftRight = function(xx) {
          var Hx, Ox = kx(xx).toJSNumber();
          if (!ex(Ox)) throw new Error(String(Ox) + " is too large for shifting.");
          if (Ox < 0) return this.shiftLeft(-Ox);
          for (var rx = this; Ox >= nx;) {
            if (rx.isZero() || rx.isNegative() && rx.isUnit()) return rx;
            rx = (Hx = bx(rx, lx))[1].isNegative() ? Hx[0].prev() : Hx[0], Ox -= nx - 1
          }
          return (Hx = bx(rx, sx[Ox]))[1].isNegative() ? Hx[0].prev() : Hx[0]
        }, Dx.prototype.shiftRight = Sx.prototype.shiftRight = tx.prototype.shiftRight, tx.prototype.not = function() {
          return this.wi().prev()
        }, Dx.prototype.not = Sx.prototype.not = tx.prototype.not, tx.prototype.and = function(xx) {
          return px(this, xx, (function(xx, Hx) {
            return xx & Hx
          }))
        }, Dx.prototype.and = Sx.prototype.and = tx.prototype.and, tx.prototype.or = function(xx) {
          return px(this, xx, (function(xx, Hx) {
            return xx | Hx
          }))
        }, Dx.prototype.or = Sx.prototype.or = tx.prototype.or, tx.prototype.xor = function(xx) {
          return px(this, xx, (function(xx, Hx) {
            return xx ^ Hx
          }))
        }, Dx.prototype.xor = Sx.prototype.xor = tx.prototype.xor;
        var Ex = 1 << 30;

        function Rx(xx) {
          var Hx = xx.value,
            rx = "number" === typeof Hx ? Hx | Ex : "bigint" === typeof Hx ? Hx | BigInt(Ex) : Hx[0] + Hx[1] * Ox | 1073758208;
          return rx & -rx
        }

        function Ux(xx, Ox) {
          if (Ox.compareTo(xx) <= 0) {
            var rx = Ux(xx, Ox.square(Ox)),
              Kx = rx.p,
              hx = rx.e,
              cx = Kx.multiply(Ox);
            return cx.compareTo(xx) <= 0 ? {
              p: cx,
              e: 2 * hx + 1
            } : {
              p: Kx,
              e: 2 * hx
            }
          }
          return {
            p: Hx(1),
            e: 0
          }
        }

        function qx(xx, Hx) {
          return xx = kx(xx), Hx = kx(Hx), xx.greater(Hx) ? xx : Hx
        }

        function Lx(xx, Hx) {
          return xx = kx(xx), Hx = kx(Hx), xx.lesser(Hx) ? xx : Hx
        }

        function Vx(xx, Hx) {
          if (xx = kx(xx).abs(), Hx = kx(Hx).abs(), xx.equals(Hx)) return xx;
          if (xx.isZero()) return Hx;
          if (Hx.isZero()) return xx;
          for (var Ox, rx, Kx = Jx[1]; xx.isEven() && Hx.isEven();) Ox = Lx(Rx(xx), Rx(Hx)), xx = xx.divide(Ox), Hx = Hx.divide(Ox), Kx = Kx.multiply(Ox);
          for (; xx.isEven();) xx = xx.divide(Rx(xx));
          do {
            for (; Hx.isEven();) Hx = Hx.divide(Rx(Hx));
            xx.greater(Hx) && (rx = Hx, Hx = xx, xx = rx), Hx = Hx.subtract(xx)
          } while (!Hx.isZero());
          return Kx.isUnit() ? xx : xx.multiply(Kx)
        }
        tx.prototype.bitLength = function() {
          var xx = this;
          return xx.compareTo(Hx(0)) < 0 && (xx = xx.wi().subtract(Hx(1))), 0 === xx.compareTo(Hx(0)) ? Hx(0) : Hx(Ux(xx, Hx(2)).e).add(Hx(1))
        }, Dx.prototype.bitLength = Sx.prototype.bitLength = tx.prototype.bitLength;
        var wx = function(xx, Hx, Ox, rx) {
          Ox = Ox || hx, xx = String(xx), rx || (xx = xx.toLowerCase(), Ox = Ox.toLowerCase());
          var Kx, cx = xx.length,
            Jx = Math.abs(Hx),
            tx = {};
          for (Kx = 0; Kx < Ox.length; Kx++) tx[Ox[Kx]] = Kx;
          for (Kx = 0; Kx < cx; Kx++) {
            if ("-" !== (ox = xx[Kx]) && (ox in tx && tx[ox] >= Jx)) {
              if ("1" === ox && 1 === Jx) continue;
              throw new Error(ox + " is not a valid digit in base " + Hx + ".")
            }
          }
          Hx = kx(Hx);
          var Sx = [],
            Dx = "-" === xx[0];
          for (Kx = Dx ? 1 : 0; Kx < xx.length; Kx++) {
            var ox;
            if ((ox = xx[Kx]) in tx) Sx.push(kx(tx[ox]));
            else {
              if ("<" !== ox) throw new Error(ox + " is not a valid character");
              var ix = Kx;
              do {
                Kx++
              } while (">" !== xx[Kx] && Kx < xx.length);
              Sx.push(kx(xx.slice(ix + 1, Kx)))
            }
          }
          return Bx(Sx, Hx, Dx)
        };

        function Bx(xx, Hx, Ox) {
          var rx, Kx = Jx[0],
            hx = Jx[1];
          for (rx = xx.length - 1; rx >= 0; rx--) Kx = Kx.add(xx[rx].times(hx)), hx = hx.times(Hx);
          return Ox ? Kx.wi() : Kx
        }

        function Zx(xx, Ox) {
          if ((Ox = Hx(Ox)).isZero()) {
            if (xx.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (Ox.equals(-1)) {
            if (xx.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (xx.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-xx.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var rx = Array.apply(null, Array(xx.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return rx.unshift([1]), {
              value: [].concat.apply([], rx),
              isNegative: !1
            }
          }
          var Kx = !1;
          if (xx.isNegative() && Ox.isPositive() && (Kx = !0, xx = xx.abs()), Ox.isUnit()) return xx.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(xx.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: Kx
          };
          for (var hx, cx = [], Jx = xx; Jx.isNegative() || Jx.compareAbs(Ox) >= 0;) {
            hx = Jx.divmod(Ox), Jx = hx.quotient;
            var tx = hx.remainder;
            tx.isNegative() && (tx = Ox.minus(tx).abs(), Jx = Jx.next()), cx.push(tx.toJSNumber())
          }
          return cx.push(Jx.toJSNumber()), {
            value: cx.reverse(),
            isNegative: Kx
          }
        }

        function gx(xx, Hx, Ox) {
          var rx = Zx(xx, Hx);
          return (rx.isNegative ? "-" : "") + rx.value.map((function(xx) {
            return function(xx, Hx) {
              return xx < (Hx = Hx || hx).length ? Hx[xx] : "<" + xx + ">"
            }(xx, Ox)
          })).join("")
        }

        function Cx(xx) {
          if (ox(+xx)) {
            var Hx = +xx;
            if (Hx === Nx(Hx)) return cx ? new Dx(BigInt(Hx)) : new Sx(Hx);
            throw new Error("Invalid integer: " + xx)
          }
          var Ox = "-" === xx[0];
          Ox && (xx = xx.slice(1));
          var rx = xx.split(/e/i);
          if (rx.length > 2) throw new Error("Invalid integer: " + rx.join("e"));
          if (2 === rx.length) {
            var Kx = rx[1];
            if ("+" === Kx[0] && (Kx = Kx.slice(1)), (Kx = +Kx) !== Nx(Kx) || !ox(Kx)) throw new Error("Invalid integer: " + Kx + " is not a valid exponent.");
            var hx = rx[0],
              Jx = hx.indexOf(".");
            if (Jx >= 0 && (Kx -= hx.length - Jx - 1, hx = hx.slice(0, Jx) + hx.slice(Jx + 1)), Kx < 0) throw new Error("Cannot include negative exponent part for integers");
            xx = hx += new Array(Kx + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(xx)) throw new Error("Invalid integer: " + xx);
          if (cx) return new Dx(BigInt(Ox ? "-" + xx : xx));
          for (var ix = [], Xx = xx.length, jx = Xx - 7; Xx > 0;) ix.push(+xx.slice(jx, Xx)), (jx -= 7) < 0 && (jx = 0), Xx -= 7;
          return Ix(ix), new tx(ix, Ox)
        }

        function kx(xx) {
          return "number" === typeof xx ? function(xx) {
            if (cx) return new Dx(BigInt(xx));
            if (ox(xx)) {
              if (xx !== Nx(xx)) throw new Error(xx + " is not an integer.");
              return new Sx(xx)
            }
            return Cx(xx.toString())
          }(xx) : "string" === typeof xx ? Cx(xx) : "bigint" === typeof xx ? new Dx(xx) : xx
        }
        tx.prototype.toArray = function(xx) {
          return Zx(this, xx)
        }, Sx.prototype.toArray = function(xx) {
          return Zx(this, xx)
        }, Dx.prototype.toArray = function(xx) {
          return Zx(this, xx)
        }, tx.prototype.toString = function(Hx, Ox) {
          if (Hx === xx && (Hx = 10), 10 !== Hx) return gx(this, Hx, Ox);
          for (var rx, Kx = this.value, hx = Kx.length, cx = String(Kx[--hx]); --hx >= 0;) rx = String(Kx[hx]), cx += "0000000".slice(rx.length) + rx;
          return (this.sign ? "-" : "") + cx
        }, Sx.prototype.toString = function(Hx, Ox) {
          return Hx === xx && (Hx = 10), 10 != Hx ? gx(this, Hx, Ox) : String(this.value)
        }, Dx.prototype.toString = Sx.prototype.toString, Dx.prototype.toJSON = tx.prototype.toJSON = Sx.prototype.toJSON = function() {
          return this.toString()
        }, tx.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, tx.prototype.toJSNumber = tx.prototype.valueOf, Sx.prototype.valueOf = function() {
          return this.value
        }, Sx.prototype.toJSNumber = Sx.prototype.valueOf, Dx.prototype.valueOf = Dx.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var yx = 0; yx < 1e3; yx++) Jx[yx] = kx(yx), yx > 0 && (Jx[-yx] = kx(-yx));
        return Jx.one = Jx[1], Jx.zero = Jx[0], Jx.minusOne = Jx[-1], Jx.max = qx, Jx.min = Lx, Jx.gcd = Vx, Jx.lcm = function(xx, Hx) {
          return xx = kx(xx).abs(), Hx = kx(Hx).abs(), xx.divide(Vx(xx, Hx)).multiply(Hx)
        }, Jx.isInstance = function(xx) {
          return xx instanceof tx || xx instanceof Sx || xx instanceof Dx
        }, Jx.randBetween = function(xx, Hx, rx) {
          xx = kx(xx), Hx = kx(Hx);
          var Kx = rx || Math.random,
            hx = Lx(xx, Hx),
            cx = qx(xx, Hx).subtract(hx).add(1);
          if (cx.isSmall) return hx.add(Math.floor(Kx() * cx));
          for (var tx = Zx(cx, Ox).value, Sx = [], Dx = !0, ox = 0; ox < tx.length; ox++) {
            var ix = Dx ? tx[ox] : Ox,
              Xx = Nx(Kx() * ix);
            Sx.push(Xx), Xx < ix && (Dx = !1)
          }
          return hx.add(Jx.zo(Sx, Ox, !1))
        }, Jx.zo = function(xx, Hx, Ox) {
          return Bx(xx.map(kx), kx(Hx || 10), Ox)
        }, Jx
      }();
      xx.hasOwnProperty("exports") && (xx.exports = Hx)
    }(fO);
    var TO = hx(fO.exports);

    function aO(xx, Hx, Ox) {
      let rx = 0;
      for (let Kx = 0; Kx < Ox; Kx++) {
        const Ox = xx[Hx + Kx];
        if (void 0 === Ox) break;
        rx += Ox * 16 ** Kx
      }
      return rx
    }

    function PO(xx) {
      const Hx = [];
      for (let Ox = 0; Ox < xx.length; Ox++) {
        let rx = Number(xx[Ox]);
        for (let xx = 0; rx || xx < Hx.length; xx++) rx += 10 * (Hx[xx] || 0), Hx[xx] = rx % 16, rx = (rx - Hx[xx]) / 16
      }
      return Hx
    }
    class zO {
      static fromString(xx) {
        return new zO(function(xx) {
          const Hx = PO(xx),
            Ox = Array(4);
          for (let rx = 0; rx < 4; rx++) Ox[3 - rx] = aO(Hx, 4 * rx, 4);
          return Ox
        }(xx), xx)
      }
      static fromBit(xx) {
        const Hx = Array(4),
          Ox = Math.floor(xx / 16);
        for (let rx = 0; rx < 4; rx++) Hx[3 - rx] = rx === Ox ? 1 << xx - 16 * Ox : 0;
        return new zO(Hx)
      }
      constructor(xx, Hx) {
        this.parts = xx, this.str = Hx
      }
      and(xx) {
        let {
          parts: Hx
        } = xx;
        return new zO(this.parts.map(((xx, Ox) => xx & Hx[Ox])))
      }
      or(xx) {
        let {
          parts: Hx
        } = xx;
        return new zO(this.parts.map(((xx, Ox) => xx | Hx[Ox])))
      }
      xor(xx) {
        let {
          parts: Hx
        } = xx;
        return new zO(this.parts.map(((xx, Ox) => xx ^ Hx[Ox])))
      }
      not() {
        return new zO(this.parts.map((xx => ~xx)))
      }
      equals(xx) {
        let {
          parts: Hx
        } = xx;
        return this.parts.every(((xx, Ox) => xx === Hx[Ox]))
      }
      toString() {
        if (null != this.str) return this.str;
        const xx = new Array(16);
        return this.parts.forEach(((Hx, Ox) => {
          const rx = PO(Hx.toString());
          for (let Kx = 0; Kx < 4; Kx++) xx[Kx + 4 * Ox] = rx[3 - Kx] || 0
        })), this.str = TO.zo(xx, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const WO = function() {
      try {
        return BigInt, !0
      } catch (xx) {
        return !1
      }
    }();
    WO && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const YO = {},
      FO = WO ? function(xx) {
        return BigInt(xx)
      } : function(xx) {
        return xx instanceof zO ? xx : ("number" === typeof xx && (xx = xx.toString()), null != YO[xx] || (YO[xx] = zO.fromString(xx)), YO[xx])
      },
      uO = FO(0),
      dO = WO ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO).and(xx)
      },
      GO = WO ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO).or(xx)
      },
      bO = WO ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO)
      } : function() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO).xor(xx)
      },
      MO = WO ? function(xx, Hx) {
        return xx === Hx
      } : function(xx, Hx) {
        return null == xx || null == Hx ? xx == Hx : xx.equals(Hx)
      };
    var QO, mO, sO, nO, lO = {
      combine: function() {
        let xx = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Hx = 1; Hx < arguments.length; Hx++) xx = GO(xx, Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx]);
        return xx
      },
      add: function(xx, Hx) {
        return Hx === uO ? xx : GO(xx, Hx)
      },
      remove: function(xx, Hx) {
        return Hx === uO ? xx : bO(xx, dO(xx, Hx))
      },
      filter: dO,
      invert: WO ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO).not()
      },
      has: function(xx, Hx) {
        return MO(dO(xx, Hx), Hx)
      },
      hasAny: function(xx, Hx) {
        return !MO(dO(xx, Hx), uO)
      },
      equals: MO,
      deserialize: FO,
      getFlag: WO ? function(xx) {
        return BigInt(1) << BigInt(xx)
      } : function(xx) {
        return zO.fromBit(xx)
      }
    };
    ! function(xx) {
      xx[xx.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", xx[xx.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", xx[xx.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", xx[xx.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", xx[xx.RATELIMITED = 4002] = "RATELIMITED", xx[xx.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", xx[xx.INVALID_VERSION = 4004] = "INVALID_VERSION", xx[xx.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(QO || (QO = {})),
    function(xx) {
      xx[xx.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", xx[xx.INVALID_COMMAND = 4002] = "INVALID_COMMAND", xx[xx.INVALID_EVENT = 4004] = "INVALID_EVENT", xx[xx.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(mO || (mO = {})),
    function(xx) {
      xx.LANDSCAPE = "landscape", xx.PORTRAIT = "portrait"
    }(sO || (sO = {})),
    function(xx) {
      xx.MOBILE = "mobile", xx.DESKTOP = "desktop"
    }(nO || (nO = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: lO.getFlag(0),
      ADMINISTRATOR: lO.getFlag(3)
    });

    function eO(xx) {
      return XO((Hx => {
        var Ox;
        const [rx] = null !== (Ox = Object.entries(xx).find((xx => {
          let [, Ox] = xx;
          return Ox === Hx
        }))) && void 0 !== Ox ? Ox : [];
        return null != Hx && void 0 === rx ? xx.UNHANDLED : Hx
      }), sH().or(nH()))
    }
    const pO = AO.object({
        image_url: AO.string()
      }),
      EO = AO.object({
        mediaUrl: AO.string().max(1024)
      }),
      RO = AO.object({
        access_token: AO.union([AO.string(), AO.null()]).optional()
      }),
      UO = AO.object({
        access_token: AO.string(),
        user: AO.object({
          username: AO.string(),
          discriminator: AO.string(),
          id: AO.string(),
          avatar: AO.union([AO.string(), AO.null()]).optional(),
          public_flags: AO.number(),
          global_name: AO.union([AO.string(), AO.null()]).optional()
        }),
        scopes: AO.array(function(xx) {
          const Hx = MH().transform((Hx => {
            const Ox = xx.safeParse(Hx);
            return Ox.success ? Ox.data : xx._def.defaultValue()
          }));
          return Hx.overlayType = xx, Hx
        }(AO.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(AO.literal(-1)).default(-1))),
        expires: AO.string(),
        application: AO.object({
          description: AO.string(),
          icon: AO.union([AO.string(), AO.null()]).optional(),
          id: AO.string(),
          rpc_origins: AO.array(AO.string()).optional(),
          name: AO.string()
        })
      }),
      qO = AO.object({
        participants: AO.array(AO.object({
          id: AO.string(),
          username: AO.string(),
          global_name: AO.union([AO.string(), AO.null()]).optional(),
          discriminator: AO.string(),
          avatar: AO.union([AO.string(), AO.null()]).optional(),
          flags: AO.number(),
          bot: AO.boolean(),
          avatar_decoration_data: AO.union([AO.object({
            asset: AO.string(),
            skuId: AO.string().optional()
          }), AO.null()]).optional(),
          premium_type: AO.union([AO.number(), AO.null()]).optional(),
          nickname: AO.string().optional()
        }))
      });
    var LO;
    ! function(xx) {
      xx.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", xx.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", xx.AUTHENTICATE = "AUTHENTICATE", xx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(LO || (LO = {}));
    const VO = AO.object({}).optional().nullable(),
      wO = AO.void(),
      BO = {
        [LO.INITIATE_IMAGE_UPLOAD]: {
          request: wO,
          response: pO
        },
        [LO.OPEN_SHARE_MOMENT_DIALOG]: {
          request: EO,
          response: VO
        },
        [LO.AUTHENTICATE]: {
          request: RO,
          response: UO
        },
        [LO.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: wO,
          response: qO
        }
      },
      ZO = "DISPATCH";
    var gO;
    ! function(xx) {
      xx.AUTHORIZE = "AUTHORIZE", xx.AUTHENTICATE = "AUTHENTICATE", xx.GET_GUILDS = "GET_GUILDS", xx.GET_GUILD = "GET_GUILD", xx.GET_CHANNEL = "GET_CHANNEL", xx.GET_CHANNELS = "GET_CHANNELS", xx.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", xx.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", xx.SUBSCRIBE = "SUBSCRIBE", xx.UNSUBSCRIBE = "UNSUBSCRIBE", xx.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", xx.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", xx.SET_ACTIVITY = "SET_ACTIVITY", xx.GET_SKUS = "GET_SKUS", xx.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", xx.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", xx.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", xx.START_PURCHASE = "START_PURCHASE", xx.SET_CONFIG = "SET_CONFIG", xx.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", xx.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", xx.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", xx.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", xx.CAPTURE_LOG = "CAPTURE_LOG", xx.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", xx.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", xx.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", xx.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", xx.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", xx.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", xx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(gO || (gO = {}));
    const CO = gH({
        cmd: sH(),
        data: VH(),
        evt: qH(),
        nonce: sH()
      }).passthrough(),
      kO = (eO(Object.assign(Object.assign({}, UO.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), gH({
        id: sH(),
        username: sH(),
        discriminator: sH(),
        global_name: sH().optional().nullable(),
        avatar: sH().optional().nullable(),
        avatar_decoration_data: gH({
          asset: sH(),
          sku_id: sH().optional()
        }).nullable(),
        bot: pH(),
        flags: nH().optional().nullable(),
        premium_type: nH().optional().nullable()
      })),
      yO = gH({
        user: kO,
        nick: sH().optional().nullable(),
        roles: ZH(sH()),
        joined_at: sH(),
        deaf: pH(),
        mute: pH()
      }),
      vO = gH({
        id: sH(),
        name: sH().optional().nullable(),
        roles: ZH(sH()).optional().nullable(),
        user: kO.optional().nullable(),
        require_colons: pH().optional().nullable(),
        managed: pH().optional().nullable(),
        animated: pH().optional().nullable(),
        available: pH().optional().nullable()
      }),
      xr = gH({
        mute: pH(),
        deaf: pH(),
        self_mute: pH(),
        self_deaf: pH(),
        suppress: pH()
      }),
      Hr = gH({
        mute: pH(),
        nick: sH(),
        user: kO,
        voice_state: xr,
        volume: nH()
      }),
      Or = eO({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      rr = gH({
        name: sH(),
        type: nH(),
        url: sH().optional().nullable(),
        created_at: nH().optional().nullable(),
        timestamps: gH({
          start: nH(),
          end: nH()
        }).partial().optional().nullable(),
        application_id: sH().optional().nullable(),
        details: sH().optional().nullable(),
        state: sH().optional().nullable(),
        emoji: vO.optional().nullable(),
        party: gH({
          id: sH().optional().nullable(),
          size: ZH(nH()).optional().nullable()
        }).optional().nullable(),
        assets: gH({
          large_image: sH().nullable(),
          large_text: sH().nullable(),
          small_image: sH().nullable(),
          small_text: sH().nullable()
        }).partial().optional().nullable(),
        secrets: gH({
          join: sH(),
          match: sH()
        }).partial().optional().nullable(),
        instance: pH().optional().nullable(),
        flags: nH().optional().nullable()
      }),
      Kr = gH({
        id: sH(),
        type: eO({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: sH(),
        deny: sH()
      }),
      hr = {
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
      cr = gH({
        id: sH(),
        type: eO(hr),
        guild_id: sH().optional().nullable(),
        position: nH().optional().nullable(),
        permission_overwrites: ZH(Kr).optional().nullable(),
        name: sH().optional().nullable(),
        topic: sH().optional().nullable(),
        nsfw: pH().optional().nullable(),
        last_message_id: sH().optional().nullable(),
        bitrate: nH().optional().nullable(),
        user_limit: nH().optional().nullable(),
        rate_limit_per_user: nH().optional().nullable(),
        recipients: ZH(kO).optional().nullable(),
        icon: sH().optional().nullable(),
        owner_id: sH().optional().nullable(),
        application_id: sH().optional().nullable(),
        parent_id: sH().optional().nullable(),
        last_pin_timestamp: sH().optional().nullable()
      }),
      Jr = gH({
        user: kO,
        guild_id: sH(),
        status: Or,
        activities: ZH(rr),
        client_status: gH({
          desktop: Or,
          mobile: Or,
          web: Or
        }).partial()
      }),
      tr = gH({
        id: sH(),
        name: sH(),
        color: nH(),
        hoist: pH(),
        position: nH(),
        permissions: sH(),
        managed: pH(),
        mentionable: pH()
      }),
      Sr = (gH({
        id: sH(),
        name: sH(),
        owner_id: sH(),
        icon: sH().nullable(),
        icon_hash: sH().optional().nullable(),
        splash: sH().nullable(),
        discovery_splash: sH().nullable(),
        owner: pH().optional().nullable(),
        permissions: sH().optional().nullable(),
        region: sH(),
        afk_channel_id: sH().nullable(),
        afk_timeout: nH(),
        widget_enabled: pH().optional().nullable(),
        widget_channel_id: sH().optional().nullable(),
        verification_level: nH(),
        default_message_notifications: nH(),
        explicit_content_filter: nH(),
        roles: ZH(tr),
        emojis: ZH(vO),
        features: ZH(sH()),
        mfa_level: nH(),
        application_id: sH().nullable(),
        system_channel_id: sH().nullable(),
        system_channel_flags: nH(),
        rules_channel_id: sH().nullable(),
        joined_at: sH().optional().nullable(),
        large: pH().optional().nullable(),
        unavailable: pH().optional().nullable(),
        member_count: nH().optional().nullable(),
        voice_states: ZH(xr).optional().nullable(),
        members: ZH(yO).optional().nullable(),
        channels: ZH(cr).optional().nullable(),
        presences: ZH(Jr).optional().nullable(),
        max_presences: nH().optional().nullable(),
        max_members: nH().optional().nullable(),
        vanity_url_code: sH().nullable(),
        description: sH().nullable(),
        banner: sH().nullable(),
        premium_tier: nH(),
        premium_subscription_count: nH().optional().nullable(),
        preferred_locale: sH(),
        public_updates_channel_id: sH().nullable(),
        max_video_channel_users: nH().optional().nullable(),
        approximate_member_count: nH().optional().nullable(),
        approximate_presence_count: nH().optional().nullable()
      }), gH({
        id: sH(),
        guild_id: sH(),
        type: nH(),
        name: sH()
      })),
      Dr = gH({
        id: sH(),
        filename: sH(),
        size: nH(),
        url: sH(),
        proxy_url: sH(),
        height: nH().optional().nullable(),
        width: nH().optional().nullable()
      }),
      or = gH({
        text: sH(),
        icon_url: sH().optional().nullable(),
        proxy_icon_url: sH().optional().nullable()
      }),
      ir = gH({
        url: sH().optional().nullable(),
        proxy_url: sH().optional().nullable(),
        height: nH().optional().nullable(),
        width: nH().optional().nullable()
      }),
      Xr = ir.omit({
        proxy_url: !0
      }),
      Ir = gH({
        name: sH().optional().nullable(),
        url: sH().optional().nullable()
      }),
      jr = gH({
        name: sH().optional().nullable(),
        url: sH().optional().nullable(),
        icon_url: sH().optional().nullable(),
        proxy_icon_url: sH().optional().nullable()
      }),
      Nr = gH({
        name: sH(),
        value: sH(),
        inline: pH()
      }),
      Ar = gH({
        title: sH().optional().nullable(),
        type: sH().optional().nullable(),
        description: sH().optional().nullable(),
        url: sH().optional().nullable(),
        timestamp: sH().optional().nullable(),
        color: nH().optional().nullable(),
        footer: or.optional().nullable(),
        image: ir.optional().nullable(),
        thumbnail: ir.optional().nullable(),
        video: Xr.optional().nullable(),
        provider: Ir.optional().nullable(),
        author: jr.optional().nullable(),
        fields: ZH(Nr).optional().nullable()
      }),
      fr = gH({
        count: nH(),
        me: pH(),
        emoji: vO
      }),
      Tr = gH({
        type: nH(),
        party_id: sH().optional().nullable()
      }),
      ar = gH({
        id: sH(),
        cover_image: sH().optional().nullable(),
        description: sH(),
        icon: sH().optional().nullable(),
        name: sH()
      }),
      Pr = gH({
        message_id: sH().optional().nullable(),
        channel_id: sH().optional().nullable(),
        guild_id: sH().optional().nullable()
      }),
      zr = gH({
        id: sH(),
        channel_id: sH(),
        guild_id: sH().optional().nullable(),
        author: kO.optional().nullable(),
        member: yO.optional().nullable(),
        content: sH(),
        timestamp: sH(),
        edited_timestamp: sH().optional().nullable(),
        tts: pH(),
        mention_everyone: pH(),
        mentions: ZH(kO),
        mention_roles: ZH(sH()),
        mention_channels: ZH(Sr),
        attachments: ZH(Dr),
        embeds: ZH(Ar),
        reactions: ZH(fr).optional().nullable(),
        nonce: kH([sH(), nH()]).optional().nullable(),
        pinned: pH(),
        webhook_id: sH().optional().nullable(),
        type: nH(),
        activity: Tr.optional().nullable(),
        application: ar.optional().nullable(),
        message_reference: Pr.optional().nullable(),
        flags: nH().optional().nullable(),
        stickers: ZH(VH()).optional().nullable(),
        referenced_message: VH().optional().nullable()
      }),
      Wr = gH({
        id: sH(),
        name: sH()
      }),
      Yr = gH({
        type: eO({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: nH(),
        name: sH()
      }),
      Fr = gH({
        type: eO({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: pH(),
        threshold: nH(),
        shortcut: ZH(Yr),
        delay: nH()
      }),
      ur = gH({
        device_id: sH(),
        volume: nH(),
        available_devices: ZH(Wr)
      }),
      dr = (gH({
        type: eO({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: sH(),
        vendor: gH({
          name: sH(),
          url: sH()
        }),
        model: gH({
          name: sH(),
          url: sH()
        }),
        related: ZH(sH()),
        echo_cancellation: pH().optional().nullable(),
        noise_suppression: pH().optional().nullable(),
        automatic_gain_control: pH().optional().nullable(),
        hardware_mute: pH().optional().nullable()
      }), gH({
        id: sH(),
        name: sH(),
        type: eO({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: gH({
          amount: nH(),
          currency: sH()
        }),
        application_id: sH(),
        flags: nH(),
        release_date: sH().nullable()
      })),
      Gr = gH({
        id: sH(),
        sku_id: sH(),
        application_id: sH(),
        user_id: sH(),
        gift_code_flags: nH(),
        type: eO({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: sH().optional().nullable(),
        branches: ZH(sH()).optional().nullable(),
        starts_at: sH().optional().nullable(),
        ends_at: sH().optional().nullable(),
        parent_id: sH().optional().nullable(),
        consumed: pH().optional().nullable(),
        deleted: pH().optional().nullable(),
        gift_code_batch_id: sH().optional().nullable()
      }),
      br = (eO({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), eO({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Mr = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Qr = (eO(Mr), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      mr = (eO(Qr), "ERROR");
    var sr;
    ! function(xx) {
      xx.READY = "READY", xx.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", xx.SPEAKING_START = "SPEAKING_START", xx.SPEAKING_STOP = "SPEAKING_STOP", xx.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", xx.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", xx.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", xx.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", xx.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", xx.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(sr || (sr = {}));
    const nr = CO.extend({
        evt: tO(sr),
        nonce: sH().nullable(),
        cmd: cO(ZO),
        data: gH({}).passthrough()
      }),
      lr = CO.extend({
        evt: cO(mr),
        data: gH({
          code: nH(),
          message: sH().optional()
        }).passthrough(),
        cmd: tO(gO),
        nonce: sH().nullable()
      }),
      er = nr.extend({
        evt: sH()
      }),
      pr = kH([nr, er, lr]);
    const Er = {
      [sr.READY]: {
        payload: nr.extend({
          evt: cO(sr.READY),
          data: gH({
            v: nH(),
            config: gH({
              cdn_host: sH().optional(),
              api_endpoint: sH(),
              environment: sH()
            }),
            user: gH({
              id: sH(),
              username: sH(),
              discriminator: sH(),
              avatar: sH().optional()
            }).optional()
          })
        })
      },
      [sr.VOICE_STATE_UPDATE]: {
        payload: nr.extend({
          evt: cO(sr.VOICE_STATE_UPDATE),
          data: Hr
        }),
        subscribeArgs: gH({
          channel_id: sH()
        })
      },
      [sr.SPEAKING_START]: {
        payload: nr.extend({
          evt: cO(sr.SPEAKING_START),
          data: gH({
            lobby_id: sH().optional(),
            channel_id: sH().optional(),
            user_id: sH()
          })
        }),
        subscribeArgs: gH({
          lobby_id: sH().nullable().optional(),
          channel_id: sH().nullable().optional()
        })
      },
      [sr.SPEAKING_STOP]: {
        payload: nr.extend({
          evt: cO(sr.SPEAKING_STOP),
          data: gH({
            lobby_id: sH().optional(),
            channel_id: sH().optional(),
            user_id: sH()
          })
        }),
        subscribeArgs: gH({
          lobby_id: sH().nullable().optional(),
          channel_id: sH().nullable().optional()
        })
      },
      [sr.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: nr.extend({
          evt: cO(sr.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: gH({
            layout_mode: eO(Qr)
          })
        })
      },
      [sr.ORIENTATION_UPDATE]: {
        payload: nr.extend({
          evt: cO(sr.ORIENTATION_UPDATE),
          data: gH({
            screen_orientation: eO(Mr),
            orientation: tO(sO)
          })
        })
      },
      [sr.CURRENT_USER_UPDATE]: {
        payload: nr.extend({
          evt: cO(sr.CURRENT_USER_UPDATE),
          data: kO
        })
      },
      [sr.ENTITLEMENT_CREATE]: {
        payload: nr.extend({
          evt: cO(sr.ENTITLEMENT_CREATE),
          data: gH({
            entitlement: Gr
          })
        })
      },
      [sr.THERMAL_STATE_UPDATE]: {
        payload: nr.extend({
          evt: cO(sr.THERMAL_STATE_UPDATE),
          data: gH({
            thermal_state: br
          })
        })
      },
      [sr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: nr.extend({
          evt: cO(sr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: gH({
            participants: qO.shape.participants
          })
        })
      }
    };
    const Rr = gH({}).nullable(),
      Ur = gH({
        code: sH()
      }),
      qr = gH({
        guilds: ZH(gH({
          id: sH(),
          name: sH()
        }))
      }),
      Lr = gH({
        id: sH(),
        name: sH(),
        icon_url: sH().optional(),
        members: ZH(yO)
      }),
      Vr = gH({
        id: sH(),
        type: eO(hr),
        guild_id: sH().optional().nullable(),
        name: sH().optional().nullable(),
        topic: sH().optional().nullable(),
        bitrate: nH().optional().nullable(),
        user_limit: nH().optional().nullable(),
        position: nH().optional().nullable(),
        voice_states: ZH(Hr),
        messages: ZH(zr)
      }),
      wr = gH({
        channels: ZH(cr)
      }),
      Br = (Vr.nullable(), Vr.nullable()),
      Zr = Vr.nullable(),
      gr = (gH({
        input: ur,
        output: ur,
        mode: Fr,
        automatic_gain_control: pH(),
        echo_cancellation: pH(),
        noise_suppression: pH(),
        qos: pH(),
        silence_warning: pH(),
        deaf: pH(),
        mute: pH()
      }), gH({
        evt: sH()
      })),
      Cr = gH({
        shortcut: Yr
      }),
      kr = rr,
      yr = gH({
        skus: ZH(dr)
      }),
      vr = gH({
        entitlements: ZH(Gr)
      }),
      xK = ZH(Gr).nullable(),
      HK = gH({
        use_interactive_pip: pH()
      }),
      OK = gH({
        locale: sH()
      }),
      rK = gH({
        enabled: pH()
      }),
      KK = gH({
        permissions: eH().or(sH())
      }),
      hK = gH({
        iosKeyboardResizesView: oO(pH())
      }),
      cK = CO.extend({
        cmd: tO(gO),
        evt: qH()
      });

    function JK(xx) {
      let {
        cmd: Hx,
        data: Ox
      } = xx;
      switch (Hx) {
        case gO.AUTHORIZE:
          return Ur.parse(Ox);
        case gO.CAPTURE_SHORTCUT:
          return Cr.parse(Ox);
        case gO.ENCOURAGE_HW_ACCELERATION:
          return rK.parse(Ox);
        case gO.GET_CHANNEL:
          return Vr.parse(Ox);
        case gO.GET_CHANNELS:
          return wr.parse(Ox);
        case gO.GET_CHANNEL_PERMISSIONS:
          return KK.parse(Ox);
        case gO.GET_GUILD:
          return Lr.parse(Ox);
        case gO.GET_GUILDS:
          return qr.parse(Ox);
        case gO.GET_PLATFORM_BEHAVIORS:
          return hK.parse(Ox);
        case gO.GET_CHANNEL:
          return Vr.parse(Ox);
        case gO.SELECT_TEXT_CHANNEL:
          return Zr.parse(Ox);
        case gO.SELECT_VOICE_CHANNEL:
          return Br.parse(Ox);
        case gO.SET_ACTIVITY:
          return kr.parse(Ox);
        case gO.GET_SKUS_EMBEDDED:
          return yr.parse(Ox);
        case gO.GET_ENTITLEMENTS_EMBEDDED:
          return vr.parse(Ox);
        case gO.SET_CONFIG:
          return HK.parse(Ox);
        case gO.START_PURCHASE:
          return xK.parse(Ox);
        case gO.SUBSCRIBE:
        case gO.UNSUBSCRIBE:
          return gr.parse(Ox);
        case gO.USER_SETTINGS_GET_LOCALE:
          return OK.parse(Ox);
        case gO.OPEN_EXTERNAL_LINK:
        case gO.SET_ORIENTATION_LOCK_STATE:
        case gO.SET_CERTIFIED_DEVICES:
        case gO.SEND_ANALYTICS_EVENT:
        case gO.OPEN_INVITE_DIALOG:
        case gO.CAPTURE_LOG:
        case gO.GET_SKUS:
        case gO.GET_ENTITLEMENTS:
          return Rr.parse(Ox);
        case gO.AUTHENTICATE:
        case gO.INITIATE_IMAGE_UPLOAD:
        case gO.OPEN_SHARE_MOMENT_DIALOG:
        case gO.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: xx
          } = BO[Hx];
          return xx.parse(Ox);
        default:
          ! function(xx, Hx) {
            throw Hx
          }(0, new Error(`Unrecognized command ${Hx}`))
      }
    }
    gH({
      frame_id: sH(),
      platform: tO(nO).optional().nullable()
    }), gH({
      v: cO(1),
      encoding: cO("json").optional(),
      client_id: sH(),
      frame_id: sH()
    });
    const tK = gH({
        code: nH(),
        message: sH().optional()
      }),
      SK = gH({
        evt: sH().nullable(),
        nonce: sH().nullable(),
        data: VH().nullable(),
        cmd: sH()
      }).passthrough();

    function DK(xx) {
      const Hx = SK.parse(xx);
      return null != Hx.evt ? Hx.evt === mr ? lr.parse(Hx) : function(xx) {
        const Hx = xx.evt;
        if (!(Hx in sr)) throw new Error(`Unrecognized event type ${xx.evt}`);
        return Er[Hx].payload.parse(xx)
      }(pr.parse(Hx)) : function(xx) {
        return Object.assign(Object.assign({}, xx), {
          data: JK(xx)
        })
      }(cK.passthrough().parse(Hx))
    }

    function oK(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Kx = CO.extend({
        cmd: cO(Hx),
        data: Ox
      });
      return async Ox => {
        const hx = await xx({
          cmd: Hx,
          args: Ox,
          transfer: rx(Ox)
        });
        return Kx.parse(hx).data
      }
    }

    function iK(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Ox = BO[xx].response,
        rx = CO.extend({
          cmd: cO(xx),
          data: Ox
        });
      return Ox => async Kx => {
        const hx = await Ox({
          cmd: xx,
          args: Kx,
          transfer: Hx(Kx)
        });
        return rx.parse(hx).data
      }
    }
    const XK = iK(LO.AUTHENTICATE),
      IK = xx => oK(xx, gO.AUTHORIZE, Ur),
      jK = xx => oK(xx, gO.CAPTURE_LOG, Rr),
      NK = xx => oK(xx, gO.ENCOURAGE_HW_ACCELERATION, rK),
      AK = xx => oK(xx, gO.GET_ENTITLEMENTS_EMBEDDED, vr),
      fK = xx => oK(xx, gO.GET_SKUS_EMBEDDED, yr),
      TK = xx => oK(xx, gO.GET_CHANNEL_PERMISSIONS, KK),
      aK = xx => oK(xx, gO.GET_PLATFORM_BEHAVIORS, hK),
      PK = xx => oK(xx, gO.OPEN_EXTERNAL_LINK, Rr),
      zK = xx => oK(xx, gO.OPEN_INVITE_DIALOG, Rr),
      WK = iK(LO.OPEN_SHARE_MOMENT_DIALOG);
    rr.EX({
      state: !0,
      details: !0,
      timestamps: !0,
      assets: !0,
      party: !0,
      secrets: !0,
      buttons: !0,
      instance: !0,
      supported_platforms: !0,
      type: !0
    }).extend({
      type: rr.shape.type.optional(),
      instance: rr.shape.instance.optional()
    }).nullable();
    const YK = xx => oK(xx, gO.SET_ACTIVITY, kr),
      FK = xx => oK(xx, gO.SET_CONFIG, HK);
    const uK = xx => ({
        lock_state: xx.lock_state,
        picture_in_picture_lock_state: xx.picture_in_picture_lock_state
      }),
      dK = xx => function(xx) {
        let {
          sendCommand: Hx,
          cmd: Ox,
          response: rx,
          fallbackTransform: Kx,
          transferTransform: hx = () => {}
        } = xx;
        const cx = CO.extend({
          cmd: cO(Ox),
          data: rx
        });
        return async xx => {
          try {
            const rx = await Hx({
              cmd: Ox,
              args: xx,
              transfer: hx(xx)
            });
            return cx.parse(rx).data
          } catch (rx) {
            if (rx.code === mO.INVALID_PAYLOAD) {
              const rx = Kx(xx),
                Jx = await Hx({
                  cmd: Ox,
                  args: rx,
                  transfer: hx(rx)
                });
              return cx.parse(Jx).data
            }
            throw rx
          }
        }
      }({
        sendCommand: xx,
        cmd: gO.SET_ORIENTATION_LOCK_STATE,
        response: Rr,
        fallbackTransform: uK
      }),
      GK = xx => oK(xx, gO.START_PURCHASE, xK),
      bK = xx => oK(xx, gO.USER_SETTINGS_GET_LOCALE, OK),
      MK = iK(LO.INITIATE_IMAGE_UPLOAD),
      QK = xx => oK(xx, gO.GET_CHANNEL, Vr),
      mK = iK(LO.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var sK = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function nK(xx) {
      return "string" === typeof xx && sK.test(xx)
    }
    for (var lK = [], eK = 0; eK < 256; ++eK) lK.push((eK + 256).toString(16).substr(1));

    function pK(xx) {
      var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ox = (lK[xx[Hx + 0]] + lK[xx[Hx + 1]] + lK[xx[Hx + 2]] + lK[xx[Hx + 3]] + "-" + lK[xx[Hx + 4]] + lK[xx[Hx + 5]] + "-" + lK[xx[Hx + 6]] + lK[xx[Hx + 7]] + "-" + lK[xx[Hx + 8]] + lK[xx[Hx + 9]] + "-" + lK[xx[Hx + 10]] + lK[xx[Hx + 11]] + lK[xx[Hx + 12]] + lK[xx[Hx + 13]] + lK[xx[Hx + 14]] + lK[xx[Hx + 15]]).toLowerCase();
      if (!nK(Ox)) throw TypeError("Stringified UUID is invalid");
      return Ox
    }
    var EK;

    function RK(xx, Hx, Ox) {
      function rx(xx, rx, Kx, hx) {
        if ("string" === typeof xx && (xx = function(xx) {
            xx = unescape(encodeURIComponent(xx));
            for (var Hx = [], Ox = 0; Ox < xx.length; ++Ox) Hx.push(xx.charCodeAt(Ox));
            return Hx
          }(xx)), "string" === typeof rx && (rx = function(xx) {
            if (!nK(xx)) throw TypeError("Invalid UUID");
            var Hx, Ox = new Uint8Array(16);
            return Ox[0] = (Hx = parseInt(xx.slice(0, 8), 16)) >>> 24, Ox[1] = Hx >>> 16 & 255, Ox[2] = Hx >>> 8 & 255, Ox[3] = 255 & Hx, Ox[4] = (Hx = parseInt(xx.slice(9, 13), 16)) >>> 8, Ox[5] = 255 & Hx, Ox[6] = (Hx = parseInt(xx.slice(14, 18), 16)) >>> 8, Ox[7] = 255 & Hx, Ox[8] = (Hx = parseInt(xx.slice(19, 23), 16)) >>> 8, Ox[9] = 255 & Hx, Ox[10] = (Hx = parseInt(xx.slice(24, 36), 16)) / 1099511627776 & 255, Ox[11] = Hx / 4294967296 & 255, Ox[12] = Hx >>> 24 & 255, Ox[13] = Hx >>> 16 & 255, Ox[14] = Hx >>> 8 & 255, Ox[15] = 255 & Hx, Ox
          }(rx)), 16 !== rx.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var cx = new Uint8Array(16 + xx.length);
        if (cx.set(rx), cx.set(xx, rx.length), (cx = Ox(cx))[6] = 15 & cx[6] | Hx, cx[8] = 63 & cx[8] | 128, Kx) {
          hx = hx || 0;
          for (var Jx = 0; Jx < 16; ++Jx) Kx[hx + Jx] = cx[Jx];
          return Kx
        }
        return pK(cx)
      }
      try {
        rx.name = xx
      } catch (Kx) {}
      return rx.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", rx.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", rx
    }

    function UK(xx) {
      return 14 + (xx + 64 >>> 9 << 4) + 1
    }

    function qK(xx, Hx) {
      var Ox = (65535 & xx) + (65535 & Hx);
      return (xx >> 16) + (Hx >> 16) + (Ox >> 16) << 16 | 65535 & Ox
    }

    function LK(xx, Hx, Ox, rx, Kx, hx) {
      return qK((cx = qK(qK(Hx, xx), qK(rx, hx))) << (Jx = Kx) | cx >>> 32 - Jx, Ox);
      var cx, Jx
    }

    function VK(xx, Hx, Ox, rx, Kx, hx, cx) {
      return LK(Hx & Ox | ~Hx & rx, xx, Hx, Kx, hx, cx)
    }

    function wK(xx, Hx, Ox, rx, Kx, hx, cx) {
      return LK(Hx & rx | Ox & ~rx, xx, Hx, Kx, hx, cx)
    }

    function BK(xx, Hx, Ox, rx, Kx, hx, cx) {
      return LK(Hx ^ Ox ^ rx, xx, Hx, Kx, hx, cx)
    }

    function ZK(xx, Hx, Ox, rx, Kx, hx, cx) {
      return LK(Ox ^ (Hx | ~rx), xx, Hx, Kx, hx, cx)
    }
    RK("v3", 48, (function(xx) {
      if ("string" === typeof xx) {
        var Hx = unescape(encodeURIComponent(xx));
        xx = new Uint8Array(Hx.length);
        for (var Ox = 0; Ox < Hx.length; ++Ox) xx[Ox] = Hx.charCodeAt(Ox)
      }
      return function(xx) {
        for (var Hx = [], Ox = 32 * xx.length, rx = "0123456789abcdef", Kx = 0; Kx < Ox; Kx += 8) {
          var hx = xx[Kx >> 5] >>> Kx % 32 & 255,
            cx = parseInt(rx.charAt(hx >>> 4 & 15) + rx.charAt(15 & hx), 16);
          Hx.push(cx)
        }
        return Hx
      }(function(xx, Hx) {
        xx[Hx >> 5] |= 128 << Hx % 32, xx[UK(Hx) - 1] = Hx;
        for (var Ox = 1732584193, rx = -271733879, Kx = -1732584194, hx = 271733878, cx = 0; cx < xx.length; cx += 16) {
          var Jx = Ox,
            tx = rx,
            Sx = Kx,
            Dx = hx;
          Ox = VK(Ox, rx, Kx, hx, xx[cx], 7, -680876936), hx = VK(hx, Ox, rx, Kx, xx[cx + 1], 12, -389564586), Kx = VK(Kx, hx, Ox, rx, xx[cx + 2], 17, 606105819), rx = VK(rx, Kx, hx, Ox, xx[cx + 3], 22, -1044525330), Ox = VK(Ox, rx, Kx, hx, xx[cx + 4], 7, -176418897), hx = VK(hx, Ox, rx, Kx, xx[cx + 5], 12, 1200080426), Kx = VK(Kx, hx, Ox, rx, xx[cx + 6], 17, -1473231341), rx = VK(rx, Kx, hx, Ox, xx[cx + 7], 22, -45705983), Ox = VK(Ox, rx, Kx, hx, xx[cx + 8], 7, 1770035416), hx = VK(hx, Ox, rx, Kx, xx[cx + 9], 12, -1958414417), Kx = VK(Kx, hx, Ox, rx, xx[cx + 10], 17, -42063), rx = VK(rx, Kx, hx, Ox, xx[cx + 11], 22, -1990404162), Ox = VK(Ox, rx, Kx, hx, xx[cx + 12], 7, 1804603682), hx = VK(hx, Ox, rx, Kx, xx[cx + 13], 12, -40341101), Kx = VK(Kx, hx, Ox, rx, xx[cx + 14], 17, -1502002290), Ox = wK(Ox, rx = VK(rx, Kx, hx, Ox, xx[cx + 15], 22, 1236535329), Kx, hx, xx[cx + 1], 5, -165796510), hx = wK(hx, Ox, rx, Kx, xx[cx + 6], 9, -1069501632), Kx = wK(Kx, hx, Ox, rx, xx[cx + 11], 14, 643717713), rx = wK(rx, Kx, hx, Ox, xx[cx], 20, -373897302), Ox = wK(Ox, rx, Kx, hx, xx[cx + 5], 5, -701558691), hx = wK(hx, Ox, rx, Kx, xx[cx + 10], 9, 38016083), Kx = wK(Kx, hx, Ox, rx, xx[cx + 15], 14, -660478335), rx = wK(rx, Kx, hx, Ox, xx[cx + 4], 20, -405537848), Ox = wK(Ox, rx, Kx, hx, xx[cx + 9], 5, 568446438), hx = wK(hx, Ox, rx, Kx, xx[cx + 14], 9, -1019803690), Kx = wK(Kx, hx, Ox, rx, xx[cx + 3], 14, -187363961), rx = wK(rx, Kx, hx, Ox, xx[cx + 8], 20, 1163531501), Ox = wK(Ox, rx, Kx, hx, xx[cx + 13], 5, -1444681467), hx = wK(hx, Ox, rx, Kx, xx[cx + 2], 9, -51403784), Kx = wK(Kx, hx, Ox, rx, xx[cx + 7], 14, 1735328473), Ox = BK(Ox, rx = wK(rx, Kx, hx, Ox, xx[cx + 12], 20, -1926607734), Kx, hx, xx[cx + 5], 4, -378558), hx = BK(hx, Ox, rx, Kx, xx[cx + 8], 11, -2022574463), Kx = BK(Kx, hx, Ox, rx, xx[cx + 11], 16, 1839030562), rx = BK(rx, Kx, hx, Ox, xx[cx + 14], 23, -35309556), Ox = BK(Ox, rx, Kx, hx, xx[cx + 1], 4, -1530992060), hx = BK(hx, Ox, rx, Kx, xx[cx + 4], 11, 1272893353), Kx = BK(Kx, hx, Ox, rx, xx[cx + 7], 16, -155497632), rx = BK(rx, Kx, hx, Ox, xx[cx + 10], 23, -1094730640), Ox = BK(Ox, rx, Kx, hx, xx[cx + 13], 4, 681279174), hx = BK(hx, Ox, rx, Kx, xx[cx], 11, -358537222), Kx = BK(Kx, hx, Ox, rx, xx[cx + 3], 16, -722521979), rx = BK(rx, Kx, hx, Ox, xx[cx + 6], 23, 76029189), Ox = BK(Ox, rx, Kx, hx, xx[cx + 9], 4, -640364487), hx = BK(hx, Ox, rx, Kx, xx[cx + 12], 11, -421815835), Kx = BK(Kx, hx, Ox, rx, xx[cx + 15], 16, 530742520), Ox = ZK(Ox, rx = BK(rx, Kx, hx, Ox, xx[cx + 2], 23, -995338651), Kx, hx, xx[cx], 6, -198630844), hx = ZK(hx, Ox, rx, Kx, xx[cx + 7], 10, 1126891415), Kx = ZK(Kx, hx, Ox, rx, xx[cx + 14], 15, -1416354905), rx = ZK(rx, Kx, hx, Ox, xx[cx + 5], 21, -57434055), Ox = ZK(Ox, rx, Kx, hx, xx[cx + 12], 6, 1700485571), hx = ZK(hx, Ox, rx, Kx, xx[cx + 3], 10, -1894986606), Kx = ZK(Kx, hx, Ox, rx, xx[cx + 10], 15, -1051523), rx = ZK(rx, Kx, hx, Ox, xx[cx + 1], 21, -2054922799), Ox = ZK(Ox, rx, Kx, hx, xx[cx + 8], 6, 1873313359), hx = ZK(hx, Ox, rx, Kx, xx[cx + 15], 10, -30611744), Kx = ZK(Kx, hx, Ox, rx, xx[cx + 6], 15, -1560198380), rx = ZK(rx, Kx, hx, Ox, xx[cx + 13], 21, 1309151649), Ox = ZK(Ox, rx, Kx, hx, xx[cx + 4], 6, -145523070), hx = ZK(hx, Ox, rx, Kx, xx[cx + 11], 10, -1120210379), Kx = ZK(Kx, hx, Ox, rx, xx[cx + 2], 15, 718787259), rx = ZK(rx, Kx, hx, Ox, xx[cx + 9], 21, -343485551), Ox = qK(Ox, Jx), rx = qK(rx, tx), Kx = qK(Kx, Sx), hx = qK(hx, Dx)
        }
        return [Ox, rx, Kx, hx]
      }(function(xx) {
        if (0 === xx.length) return [];
        for (var Hx = 8 * xx.length, Ox = new Uint32Array(UK(Hx)), rx = 0; rx < Hx; rx += 8) Ox[rx >> 5] |= (255 & xx[rx / 8]) << rx % 32;
        return Ox
      }(xx), 8 * xx.length))
    }));
    var gK = new Uint8Array(16);

    function CK() {
      if (!EK && !(EK = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return EK(gK)
    }

    function kK(xx, Hx, Ox) {
      var rx = (xx = xx || {}).random || (xx.rng || CK)();
      if (rx[6] = 15 & rx[6] | 64, rx[8] = 63 & rx[8] | 128, Hx) {
        Ox = Ox || 0;
        for (var Kx = 0; Kx < 16; ++Kx) Hx[Ox + Kx] = rx[Kx];
        return Hx
      }
      return pK(rx)
    }

    function yK(xx, Hx, Ox, rx) {
      switch (xx) {
        case 0:
          return Hx & Ox ^ ~Hx & rx;
        case 1:
        case 3:
          return Hx ^ Ox ^ rx;
        case 2:
          return Hx & Ox ^ Hx & rx ^ Ox & rx
      }
    }

    function vK(xx, Hx) {
      return xx << Hx | xx >>> 32 - Hx
    }
    RK("v5", 80, (function(xx) {
      var Hx = [1518500249, 1859775393, 2400959708, 3395469782],
        Ox = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof xx) {
        var rx = unescape(encodeURIComponent(xx));
        xx = [];
        for (var Kx = 0; Kx < rx.length; ++Kx) xx.push(rx.charCodeAt(Kx))
      } else Array.isArray(xx) || (xx = Array.prototype.slice.call(xx));
      xx.push(128);
      for (var hx = xx.length / 4 + 2, cx = Math.ceil(hx / 16), Jx = new Array(cx), tx = 0; tx < cx; ++tx) {
        for (var Sx = new Uint32Array(16), Dx = 0; Dx < 16; ++Dx) Sx[Dx] = xx[64 * tx + 4 * Dx] << 24 | xx[64 * tx + 4 * Dx + 1] << 16 | xx[64 * tx + 4 * Dx + 2] << 8 | xx[64 * tx + 4 * Dx + 3];
        Jx[tx] = Sx
      }
      Jx[cx - 1][14] = 8 * (xx.length - 1) / Math.pow(2, 32), Jx[cx - 1][14] = Math.floor(Jx[cx - 1][14]), Jx[cx - 1][15] = 8 * (xx.length - 1) & 4294967295;
      for (var ox = 0; ox < cx; ++ox) {
        for (var ix = new Uint32Array(80), Xx = 0; Xx < 16; ++Xx) ix[Xx] = Jx[ox][Xx];
        for (var Ix = 16; Ix < 80; ++Ix) ix[Ix] = vK(ix[Ix - 3] ^ ix[Ix - 8] ^ ix[Ix - 14] ^ ix[Ix - 16], 1);
        for (var jx = Ox[0], Nx = Ox[1], Ax = Ox[2], fx = Ox[3], Tx = Ox[4], ax = 0; ax < 80; ++ax) {
          var Px = Math.floor(ax / 20),
            zx = vK(jx, 5) + yK(Px, Nx, Ax, fx) + Tx + Hx[Px] + ix[ax] >>> 0;
          Tx = fx, fx = Ax, Ax = vK(Nx, 30) >>> 0, Nx = jx, jx = zx
        }
        Ox[0] = Ox[0] + jx >>> 0, Ox[1] = Ox[1] + Nx >>> 0, Ox[2] = Ox[2] + Ax >>> 0, Ox[3] = Ox[3] + fx >>> 0, Ox[4] = Ox[4] + Tx >>> 0
      }
      return [Ox[0] >> 24 & 255, Ox[0] >> 16 & 255, Ox[0] >> 8 & 255, 255 & Ox[0], Ox[1] >> 24 & 255, Ox[1] >> 16 & 255, Ox[1] >> 8 & 255, 255 & Ox[1], Ox[2] >> 24 & 255, Ox[2] >> 16 & 255, Ox[2] >> 8 & 255, 255 & Ox[2], Ox[3] >> 24 & 255, Ox[3] >> 16 & 255, Ox[3] >> 8 & 255, 255 & Ox[3], Ox[4] >> 24 & 255, Ox[4] >> 16 & 255, Ox[4] >> 8 & 255, 255 & Ox[4]]
    }));
    class xh extends Error {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Hx), this.code = xx, this.message = Hx, this.name = "Discord SDK Error"
      }
    }
    const Hh = ["log", "warn", "debug", "info", "error"];
    var Oh;
    ! function(xx) {
      xx[xx.HANDSHAKE = 0] = "HANDSHAKE", xx[xx.FRAME = 1] = "FRAME", xx[xx.CLOSE = 2] = "CLOSE", xx[xx.HELLO = 3] = "HELLO"
    }(Oh || (Oh = {}));
    const rh = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Kh {
      getTransfer(xx) {
        var Hx;
        switch (xx.cmd) {
          case gO.SUBSCRIBE:
          case gO.UNSUBSCRIBE:
            return;
          default:
            return null !== (Hx = xx.transfer) && void 0 !== Hx ? Hx : void 0
        }
      }
      constructor(xx, Hx) {
        var Ox;
        if (this.eventBus = new Sx, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = xx => {
            var Hx;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Ox = kK();
            null === (Hx = this.source) || void 0 === Hx || Hx.postMessage([Oh.FRAME, Object.assign(Object.assign({}, xx), {
              nonce: Ox
            })], this.sourceOrigin, this.getTransfer(xx));
            return new Promise(((xx, Hx) => {
              this.pendingCommands.set(Ox, {
                resolve: xx,
                reject: Hx
              })
            }))
          }, this.commands = (Ox = this.sendCommand, {
            authenticate: XK(Ox),
            authorize: IK(Ox),
            captureLog: jK(Ox),
            encourageHardwareAcceleration: NK(Ox),
            getChannel: QK(Ox),
            getChannelPermissions: TK(Ox),
            getEntitlements: AK(Ox),
            getPlatformBehaviors: aK(Ox),
            getSkus: fK(Ox),
            openExternalLink: PK(Ox),
            openInviteDialog: zK(Ox),
            openShareMomentDialog: WK(Ox),
            setActivity: YK(Ox),
            setConfig: FK(Ox),
            setOrientationLockState: dK(Ox),
            startPurchase: GK(Ox),
            userSettingsGetLocale: bK(Ox),
            initiateImageUpload: MK(Ox),
            getInstanceConnectedParticipants: mK(Ox)
          }), this.handleMessage = xx => {
            if (!rh.has(xx.origin)) return;
            const Hx = xx.data;
            if (!Array.isArray(Hx)) return;
            const [Ox, rx] = Hx;
            switch (Ox) {
              case Oh.HELLO:
                return;
              case Oh.CLOSE:
                return this.handleClose(rx);
              case Oh.HANDSHAKE:
                return this.handleHandshake();
              case Oh.FRAME:
                return this.handleFrame(rx);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = xx, this.configuration = null !== Hx && void 0 !== Hx ? Hx : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = nO.DESKTOP, this.guildId = null, void(this.channelId = null);
        const rx = new URLSearchParams(this._getSearch()),
          Kx = rx.get("frame_id");
        if (!Kx) throw new Error("frame_id query param is not defined");
        this.frameId = Kx;
        const hx = rx.get("instance_id");
        if (!hx) throw new Error("instance_id query param is not defined");
        this.instanceId = hx;
        const cx = rx.get("platform");
        if (!cx) throw new Error("platform query param is not defined");
        if (cx !== nO.DESKTOP && cx !== nO.MOBILE) throw new Error(`Invalid query param "platform" of "${cx}". Valid values are "${nO.DESKTOP}" or "${nO.MOBILE}"`);
        this.platform = cx, this.guildId = rx.get("guild_id"), this.channelId = rx.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var xx;
          return [null !== (xx = window.parent.opener) && void 0 !== xx ? xx : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(xx, Hx) {
        var Ox;
        window.removeEventListener("message", this.handleMessage);
        const rx = kK();
        null === (Ox = this.source) || void 0 === Ox || Ox.postMessage([Oh.CLOSE, {
          code: xx,
          message: Hx,
          nonce: rx
        }], this.sourceOrigin)
      }
      async subscribe(xx, Hx) {
        for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
        const [hx] = rx, cx = this.eventBus.listenerCount(xx), Jx = this.eventBus.on(xx, Hx);
        return Object.values(sr).includes(xx) && xx !== sr.READY && 0 === cx && await this.sendCommand({
          cmd: gO.SUBSCRIBE,
          args: hx,
          evt: xx
        }), Jx
      }
      async unsubscribe(xx, Hx) {
        for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
        const [hx] = rx;
        return xx !== sr.READY && 1 === this.eventBus.listenerCount(xx) && await this.sendCommand({
          cmd: gO.UNSUBSCRIBE,
          evt: xx,
          args: hx
        }), this.eventBus.off(xx, Hx)
      }
      async ready() {
        this.isReady || await new Promise((xx => {
          this.eventBus.once(sr.READY, xx)
        }))
      }
      handshake() {
        var xx;
        null === (xx = this.source) || void 0 === xx || xx.postMessage([Oh.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(sr.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const xx = (xx, Hx) => {
          this.commands.captureLog({
            level: xx,
            message: Hx
          })
        };
        Hh.forEach((Hx => {
          ! function(xx, Hx, Ox) {
            const rx = xx[Hx],
              Kx = xx;
            rx && (xx[Hx] = function() {
              const xx = [].slice.call(arguments),
                hx = "" + xx.join(" ");
              Ox(Hx, hx), rx.apply(Kx, xx)
            })
          }(console, Hx, xx)
        }))
      }
      handleClose(xx) {
        tK.parse(xx)
      }
      handleHandshake() {}
      handleFrame(xx) {
        var Hx, Ox;
        let rx;
        try {
          rx = DK(xx)
        } catch (Kx) {
          return console.error("Failed to parse", xx), void console.error(Kx)
        }
        if ("DISPATCH" === rx.cmd) this.eventBus.emit(rx.evt, rx.data);
        else {
          if (rx.evt === mr) {
            if (null != rx.nonce) return null === (Hx = this.pendingCommands.get(rx.nonce)) || void 0 === Hx || Hx.reject(rx.data), void this.pendingCommands.delete(rx.nonce);
            this.eventBus.emit("error", new xh(rx.data.code, rx.data.message))
          }
          if (null == rx.nonce) return void console.error("Missing nonce", xx);
          null === (Ox = this.pendingCommands.get(rx.nonce)) || void 0 === Ox || Ox.resolve(rx), this.pendingCommands.delete(rx.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var hh, ch = 1e9,
      Jh = !0,
      th = "[DecimalError] ",
      Sh = th + "Invalid argument: ",
      Dh = th + "Exponent out of range: ",
      oh = Math.floor,
      ih = Math.pow,
      Xh = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Ih = 1e7,
      jh = 9007199254740991,
      Nh = oh(1286742750677284.5),
      Ah = {};

    function fh(xx, Hx) {
      var Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx = xx.constructor,
        ox = Dx.precision;
      if (!xx.s || !Hx.s) return Hx.s || (Hx = new Dx(xx)), Jh ? Gh(Hx, ox) : Hx;
      if (tx = xx.d, Sx = Hx.d, cx = xx.e, Kx = Hx.e, tx = tx.slice(), hx = cx - Kx) {
        for (hx < 0 ? (rx = tx, hx = -hx, Jx = Sx.length) : (rx = Sx, Kx = cx, Jx = tx.length), hx > (Jx = (cx = Math.ceil(ox / 7)) > Jx ? cx + 1 : Jx + 1) && (hx = Jx, rx.length = 1), rx.reverse(); hx--;) rx.push(0);
        rx.reverse()
      }
      for ((Jx = tx.length) - (hx = Sx.length) < 0 && (hx = Jx, rx = Sx, Sx = tx, tx = rx), Ox = 0; hx;) Ox = (tx[--hx] = tx[hx] + Sx[hx] + Ox) / Ih | 0, tx[hx] %= Ih;
      for (Ox && (tx.unshift(Ox), ++Kx), Jx = tx.length; 0 == tx[--Jx];) tx.pop();
      return Hx.d = tx, Hx.e = Kx, Jh ? Gh(Hx, ox) : Hx
    }

    function Th(xx, Hx, Ox) {
      if (xx !== ~~xx || xx < Hx || xx > Ox) throw Error(Sh + xx)
    }

    function ah(xx) {
      var Hx, Ox, rx, Kx = xx.length - 1,
        hx = "",
        cx = xx[0];
      if (Kx > 0) {
        for (hx += cx, Hx = 1; Hx < Kx; Hx++)(Ox = 7 - (rx = xx[Hx] + "").length) && (hx += Fh(Ox)), hx += rx;
        (Ox = 7 - (rx = (cx = xx[Hx]) + "").length) && (hx += Fh(Ox))
      } else if (0 === cx) return "0";
      for (; cx % 10 === 0;) cx /= 10;
      return hx + cx
    }
    Ah.absoluteValue = Ah.abs = function() {
      var xx = new this.constructor(this);
      return xx.s && (xx.s = 1), xx
    }, Ah.comparedTo = Ah.cmp = function(xx) {
      var Hx, Ox, rx, Kx, hx = this;
      if (xx = new hx.constructor(xx), hx.s !== xx.s) return hx.s || -xx.s;
      if (hx.e !== xx.e) return hx.e > xx.e ^ hx.s < 0 ? 1 : -1;
      for (Hx = 0, Ox = (rx = hx.d.length) < (Kx = xx.d.length) ? rx : Kx; Hx < Ox; ++Hx)
        if (hx.d[Hx] !== xx.d[Hx]) return hx.d[Hx] > xx.d[Hx] ^ hx.s < 0 ? 1 : -1;
      return rx === Kx ? 0 : rx > Kx ^ hx.s < 0 ? 1 : -1
    }, Ah.decimalPlaces = Ah.dp = function() {
      var xx = this,
        Hx = xx.d.length - 1,
        Ox = 7 * (Hx - xx.e);
      if (Hx = xx.d[Hx])
        for (; Hx % 10 == 0; Hx /= 10) Ox--;
      return Ox < 0 ? 0 : Ox
    }, Ah.dividedBy = Ah.div = function(xx) {
      return Ph(this, new this.constructor(xx))
    }, Ah.dividedToIntegerBy = Ah.idiv = function(xx) {
      var Hx = this.constructor;
      return Gh(Ph(this, new Hx(xx), 0, 1), Hx.precision)
    }, Ah.equals = Ah.eq = function(xx) {
      return !this.cmp(xx)
    }, Ah.exponent = function() {
      return Wh(this)
    }, Ah.greaterThan = Ah.gt = function(xx) {
      return this.cmp(xx) > 0
    }, Ah.greaterThanOrEqualTo = Ah.gte = function(xx) {
      return this.cmp(xx) >= 0
    }, Ah.isInteger = Ah.isint = function() {
      return this.e > this.d.length - 2
    }, Ah.isNegative = Ah.isneg = function() {
      return this.s < 0
    }, Ah.isPositive = Ah.ispos = function() {
      return this.s > 0
    }, Ah.isZero = function() {
      return 0 === this.s
    }, Ah.lessThan = Ah.lt = function(xx) {
      return this.cmp(xx) < 0
    }, Ah.lessThanOrEqualTo = Ah.lte = function(xx) {
      return this.cmp(xx) < 1
    }, Ah.logarithm = Ah.log = function(xx) {
      var Hx, Ox = this,
        rx = Ox.constructor,
        Kx = rx.precision,
        hx = Kx + 5;
      if (void 0 === xx) xx = new rx(10);
      else if ((xx = new rx(xx)).s < 1 || xx.eq(hh)) throw Error(th + "NaN");
      if (Ox.s < 1) throw Error(th + (Ox.s ? "NaN" : "-Infinity"));
      return Ox.eq(hh) ? new rx(0) : (Jh = !1, Hx = Ph(uh(Ox, hx), uh(xx, hx), hx), Jh = !0, Gh(Hx, Kx))
    }, Ah.minus = Ah.sub = function(xx) {
      var Hx = this;
      return xx = new Hx.constructor(xx), Hx.s == xx.s ? bh(Hx, xx) : fh(Hx, (xx.s = -xx.s, xx))
    }, Ah.modulo = Ah.mod = function(xx) {
      var Hx, Ox = this,
        rx = Ox.constructor,
        Kx = rx.precision;
      if (!(xx = new rx(xx)).s) throw Error(th + "NaN");
      return Ox.s ? (Jh = !1, Hx = Ph(Ox, xx, 0, 1).times(xx), Jh = !0, Ox.minus(Hx)) : Gh(new rx(Ox), Kx)
    }, Ah.naturalExponential = Ah.exp = function() {
      return zh(this)
    }, Ah.naturalLogarithm = Ah.ln = function() {
      return uh(this)
    }, Ah.negated = Ah.neg = function() {
      var xx = new this.constructor(this);
      return xx.s = -xx.s || 0, xx
    }, Ah.plus = Ah.add = function(xx) {
      var Hx = this;
      return xx = new Hx.constructor(xx), Hx.s == xx.s ? fh(Hx, xx) : bh(Hx, (xx.s = -xx.s, xx))
    }, Ah.precision = Ah.sd = function(xx) {
      var Hx, Ox, rx, Kx = this;
      if (void 0 !== xx && xx !== !!xx && 1 !== xx && 0 !== xx) throw Error(Sh + xx);
      if (Hx = Wh(Kx) + 1, Ox = 7 * (rx = Kx.d.length - 1) + 1, rx = Kx.d[rx]) {
        for (; rx % 10 == 0; rx /= 10) Ox--;
        for (rx = Kx.d[0]; rx >= 10; rx /= 10) Ox++
      }
      return xx && Hx > Ox ? Hx : Ox
    }, Ah.squareRoot = Ah.sqrt = function() {
      var xx, Hx, Ox, rx, Kx, hx, cx, Jx = this,
        tx = Jx.constructor;
      if (Jx.s < 1) {
        if (!Jx.s) return new tx(0);
        throw Error(th + "NaN")
      }
      for (xx = Wh(Jx), Jh = !1, 0 == (Kx = Math.sqrt(+Jx)) || Kx == 1 / 0 ? (((Hx = ah(Jx.d)).length + xx) % 2 == 0 && (Hx += "0"), Kx = Math.sqrt(Hx), xx = oh((xx + 1) / 2) - (xx < 0 || xx % 2), rx = new tx(Hx = Kx == 1 / 0 ? "1e" + xx : (Hx = Kx.toExponential()).slice(0, Hx.indexOf("e") + 1) + xx)) : rx = new tx(Kx.toString()), Kx = cx = (Ox = tx.precision) + 3;;)
        if (rx = (hx = rx).plus(Ph(Jx, hx, cx + 2)).times(.5), ah(hx.d).slice(0, cx) === (Hx = ah(rx.d)).slice(0, cx)) {
          if (Hx = Hx.slice(cx - 3, cx + 1), Kx == cx && "4999" == Hx) {
            if (Gh(hx, Ox + 1, 0), hx.times(hx).eq(Jx)) {
              rx = hx;
              break
            }
          } else if ("9999" != Hx) break;
          cx += 4
        } return Jh = !0, Gh(rx, Ox)
    }, Ah.times = Ah.mul = function(xx) {
      var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx = this,
        ox = Dx.constructor,
        ix = Dx.d,
        Xx = (xx = new ox(xx)).d;
      if (!Dx.s || !xx.s) return new ox(0);
      for (xx.s *= Dx.s, Ox = Dx.e + xx.e, (tx = ix.length) < (Sx = Xx.length) && (hx = ix, ix = Xx, Xx = hx, cx = tx, tx = Sx, Sx = cx), hx = [], rx = cx = tx + Sx; rx--;) hx.push(0);
      for (rx = Sx; --rx >= 0;) {
        for (Hx = 0, Kx = tx + rx; Kx > rx;) Jx = hx[Kx] + Xx[rx] * ix[Kx - rx - 1] + Hx, hx[Kx--] = Jx % Ih | 0, Hx = Jx / Ih | 0;
        hx[Kx] = (hx[Kx] + Hx) % Ih | 0
      }
      for (; !hx[--cx];) hx.pop();
      return Hx ? ++Ox : hx.shift(), xx.d = hx, xx.e = Ox, Jh ? Gh(xx, ox.precision) : xx
    }, Ah.toDecimalPlaces = Ah.todp = function(xx, Hx) {
      var Ox = this,
        rx = Ox.constructor;
      return Ox = new rx(Ox), void 0 === xx ? Ox : (Th(xx, 0, ch), void 0 === Hx ? Hx = rx.rounding : Th(Hx, 0, 8), Gh(Ox, xx + Wh(Ox) + 1, Hx))
    }, Ah.toExponential = function(xx, Hx) {
      var Ox, rx = this,
        Kx = rx.constructor;
      return void 0 === xx ? Ox = Mh(rx, !0) : (Th(xx, 0, ch), void 0 === Hx ? Hx = Kx.rounding : Th(Hx, 0, 8), Ox = Mh(rx = Gh(new Kx(rx), xx + 1, Hx), !0, xx + 1)), Ox
    }, Ah.toFixed = function(xx, Hx) {
      var Ox, rx, Kx = this,
        hx = Kx.constructor;
      return void 0 === xx ? Mh(Kx) : (Th(xx, 0, ch), void 0 === Hx ? Hx = hx.rounding : Th(Hx, 0, 8), Ox = Mh((rx = Gh(new hx(Kx), xx + Wh(Kx) + 1, Hx)).abs(), !1, xx + Wh(rx) + 1), Kx.isneg() && !Kx.isZero() ? "-" + Ox : Ox)
    }, Ah.toInteger = Ah.toint = function() {
      var xx = this,
        Hx = xx.constructor;
      return Gh(new Hx(xx), Wh(xx) + 1, Hx.rounding)
    }, Ah.toNumber = function() {
      return +this
    }, Ah.toPower = Ah.pow = function(xx) {
      var Hx, Ox, rx, Kx, hx, cx, Jx = this,
        tx = Jx.constructor,
        Sx = +(xx = new tx(xx));
      if (!xx.s) return new tx(hh);
      if (!(Jx = new tx(Jx)).s) {
        if (xx.s < 1) throw Error(th + "Infinity");
        return Jx
      }
      if (Jx.eq(hh)) return Jx;
      if (rx = tx.precision, xx.eq(hh)) return Gh(Jx, rx);
      if (cx = (Hx = xx.e) >= (Ox = xx.d.length - 1), hx = Jx.s, cx) {
        if ((Ox = Sx < 0 ? -Sx : Sx) <= jh) {
          for (Kx = new tx(hh), Hx = Math.ceil(rx / 7 + 4), Jh = !1; Ox % 2 && Qh((Kx = Kx.times(Jx)).d, Hx), 0 !== (Ox = oh(Ox / 2));) Qh((Jx = Jx.times(Jx)).d, Hx);
          return Jh = !0, xx.s < 0 ? new tx(hh).div(Kx) : Gh(Kx, rx)
        }
      } else if (hx < 0) throw Error(th + "NaN");
      return hx = hx < 0 && 1 & xx.d[Math.max(Hx, Ox)] ? -1 : 1, Jx.s = 1, Jh = !1, Kx = xx.times(uh(Jx, rx + 12)), Jh = !0, (Kx = zh(Kx)).s = hx, Kx
    }, Ah.toPrecision = function(xx, Hx) {
      var Ox, rx, Kx = this,
        hx = Kx.constructor;
      return void 0 === xx ? rx = Mh(Kx, (Ox = Wh(Kx)) <= hx.toExpNeg || Ox >= hx.toExpPos) : (Th(xx, 1, ch), void 0 === Hx ? Hx = hx.rounding : Th(Hx, 0, 8), rx = Mh(Kx = Gh(new hx(Kx), xx, Hx), xx <= (Ox = Wh(Kx)) || Ox <= hx.toExpNeg, xx)), rx
    }, Ah.toSignificantDigits = Ah.tosd = function(xx, Hx) {
      var Ox = this.constructor;
      return void 0 === xx ? (xx = Ox.precision, Hx = Ox.rounding) : (Th(xx, 1, ch), void 0 === Hx ? Hx = Ox.rounding : Th(Hx, 0, 8)), Gh(new Ox(this), xx, Hx)
    }, Ah.toString = Ah.valueOf = Ah.val = Ah.toJSON = Ah[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var xx = this,
        Hx = Wh(xx),
        Ox = xx.constructor;
      return Mh(xx, Hx <= Ox.toExpNeg || Hx >= Ox.toExpPos)
    };
    var Ph = function() {
      function xx(xx, Hx) {
        var Ox, rx = 0,
          Kx = xx.length;
        for (xx = xx.slice(); Kx--;) Ox = xx[Kx] * Hx + rx, xx[Kx] = Ox % Ih | 0, rx = Ox / Ih | 0;
        return rx && xx.unshift(rx), xx
      }

      function Hx(xx, Hx, Ox, rx) {
        var Kx, hx;
        if (Ox != rx) hx = Ox > rx ? 1 : -1;
        else
          for (Kx = hx = 0; Kx < Ox; Kx++)
            if (xx[Kx] != Hx[Kx]) {
              hx = xx[Kx] > Hx[Kx] ? 1 : -1;
              break
            } return hx
      }

      function Ox(xx, Hx, Ox) {
        for (var rx = 0; Ox--;) xx[Ox] -= rx, rx = xx[Ox] < Hx[Ox] ? 1 : 0, xx[Ox] = rx * Ih + xx[Ox] - Hx[Ox];
        for (; !xx[0] && xx.length > 1;) xx.shift()
      }
      return function(rx, Kx, hx, cx) {
        var Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx = rx.constructor,
          ux = rx.s == Kx.s ? 1 : -1,
          dx = rx.d,
          Gx = Kx.d;
        if (!rx.s) return new Fx(rx);
        if (!Kx.s) throw Error(th + "Division by zero");
        for (tx = rx.e - Kx.e, Wx = Gx.length, Px = dx.length, Ix = (Xx = new Fx(ux)).d = [], Sx = 0; Gx[Sx] == (dx[Sx] || 0);) ++Sx;
        if (Gx[Sx] > (dx[Sx] || 0) && --tx, (fx = null == hx ? hx = Fx.precision : cx ? hx + (Wh(rx) - Wh(Kx)) + 1 : hx) < 0) return new Fx(0);
        if (fx = fx / 7 + 2 | 0, Sx = 0, 1 == Wx)
          for (Dx = 0, Gx = Gx[0], fx++;
            (Sx < Px || Dx) && fx--; Sx++) Tx = Dx * Ih + (dx[Sx] || 0), Ix[Sx] = Tx / Gx | 0, Dx = Tx % Gx | 0;
        else {
          for ((Dx = Ih / (Gx[0] + 1) | 0) > 1 && (Gx = xx(Gx, Dx), dx = xx(dx, Dx), Wx = Gx.length, Px = dx.length), ax = Wx, Nx = (jx = dx.slice(0, Wx)).length; Nx < Wx;) jx[Nx++] = 0;
          (Yx = Gx.slice()).unshift(0), zx = Gx[0], Gx[1] >= Ih / 2 && ++zx;
          do {
            Dx = 0, (Jx = Hx(Gx, jx, Wx, Nx)) < 0 ? (Ax = jx[0], Wx != Nx && (Ax = Ax * Ih + (jx[1] || 0)), (Dx = Ax / zx | 0) > 1 ? (Dx >= Ih && (Dx = Ih - 1), 1 == (Jx = Hx(ox = xx(Gx, Dx), jx, ix = ox.length, Nx = jx.length)) && (Dx--, Ox(ox, Wx < ix ? Yx : Gx, ix))) : (0 == Dx && (Jx = Dx = 1), ox = Gx.slice()), (ix = ox.length) < Nx && ox.unshift(0), Ox(jx, ox, Nx), -1 == Jx && (Jx = Hx(Gx, jx, Wx, Nx = jx.length)) < 1 && (Dx++, Ox(jx, Wx < Nx ? Yx : Gx, Nx)), Nx = jx.length) : 0 === Jx && (Dx++, jx = [0]), Ix[Sx++] = Dx, Jx && jx[0] ? jx[Nx++] = dx[ax] || 0 : (jx = [dx[ax]], Nx = 1)
          } while ((ax++ < Px || void 0 !== jx[0]) && fx--)
        }
        return Ix[0] || Ix.shift(), Xx.e = tx, Gh(Xx, cx ? hx + Wh(Xx) + 1 : hx)
      }
    }();

    function zh(xx, Hx) {
      var Ox, rx, Kx, hx, cx, Jx = 0,
        tx = 0,
        Sx = xx.constructor,
        Dx = Sx.precision;
      if (Wh(xx) > 16) throw Error(Dh + Wh(xx));
      if (!xx.s) return new Sx(hh);
      for (null == Hx ? (Jh = !1, cx = Dx) : cx = Hx, hx = new Sx(.03125); xx.abs().gte(.1);) xx = xx.times(hx), tx += 5;
      for (cx += Math.log(ih(2, tx)) / Math.LN10 * 2 + 5 | 0, Ox = rx = Kx = new Sx(hh), Sx.precision = cx;;) {
        if (rx = Gh(rx.times(xx), cx), Ox = Ox.times(++Jx), ah((hx = Kx.plus(Ph(rx, Ox, cx))).d).slice(0, cx) === ah(Kx.d).slice(0, cx)) {
          for (; tx--;) Kx = Gh(Kx.times(Kx), cx);
          return Sx.precision = Dx, null == Hx ? (Jh = !0, Gh(Kx, Dx)) : Kx
        }
        Kx = hx
      }
    }

    function Wh(xx) {
      for (var Hx = 7 * xx.e, Ox = xx.d[0]; Ox >= 10; Ox /= 10) Hx++;
      return Hx
    }

    function Yh(xx, Hx, Ox) {
      if (Hx > xx.LN10.sd()) throw Jh = !0, Ox && (xx.precision = Ox), Error(th + "LN10 precision limit exceeded");
      return Gh(new xx(xx.LN10), Hx)
    }

    function Fh(xx) {
      for (var Hx = ""; xx--;) Hx += "0";
      return Hx
    }

    function uh(xx, Hx) {
      var Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox = 1,
        ix = xx,
        Xx = ix.d,
        Ix = ix.constructor,
        jx = Ix.precision;
      if (ix.s < 1) throw Error(th + (ix.s ? "NaN" : "-Infinity"));
      if (ix.eq(hh)) return new Ix(0);
      if (null == Hx ? (Jh = !1, Sx = jx) : Sx = Hx, ix.eq(10)) return null == Hx && (Jh = !0), Yh(Ix, Sx);
      if (Sx += 10, Ix.precision = Sx, rx = (Ox = ah(Xx)).charAt(0), hx = Wh(ix), !(Math.abs(hx) < 15e14)) return tx = Yh(Ix, Sx + 2, jx).times(hx + ""), ix = uh(new Ix(rx + "." + Ox.slice(1)), Sx - 10).plus(tx), Ix.precision = jx, null == Hx ? (Jh = !0, Gh(ix, jx)) : ix;
      for (; rx < 7 && 1 != rx || 1 == rx && Ox.charAt(1) > 3;) rx = (Ox = ah((ix = ix.times(xx)).d)).charAt(0), ox++;
      for (hx = Wh(ix), rx > 1 ? (ix = new Ix("0." + Ox), hx++) : ix = new Ix(rx + "." + Ox.slice(1)), Jx = cx = ix = Ph(ix.minus(hh), ix.plus(hh), Sx), Dx = Gh(ix.times(ix), Sx), Kx = 3;;) {
        if (cx = Gh(cx.times(Dx), Sx), ah((tx = Jx.plus(Ph(cx, new Ix(Kx), Sx))).d).slice(0, Sx) === ah(Jx.d).slice(0, Sx)) return Jx = Jx.times(2), 0 !== hx && (Jx = Jx.plus(Yh(Ix, Sx + 2, jx).times(hx + ""))), Jx = Ph(Jx, new Ix(ox), Sx), Ix.precision = jx, null == Hx ? (Jh = !0, Gh(Jx, jx)) : Jx;
        Jx = tx, Kx += 2
      }
    }

    function dh(xx, Hx) {
      var Ox, rx, Kx;
      for ((Ox = Hx.indexOf(".")) > -1 && (Hx = Hx.replace(".", "")), (rx = Hx.search(/e/i)) > 0 ? (Ox < 0 && (Ox = rx), Ox += +Hx.slice(rx + 1), Hx = Hx.substring(0, rx)) : Ox < 0 && (Ox = Hx.length), rx = 0; 48 === Hx.charCodeAt(rx);) ++rx;
      for (Kx = Hx.length; 48 === Hx.charCodeAt(Kx - 1);) --Kx;
      if (Hx = Hx.slice(rx, Kx)) {
        if (Kx -= rx, Ox = Ox - rx - 1, xx.e = oh(Ox / 7), xx.d = [], rx = (Ox + 1) % 7, Ox < 0 && (rx += 7), rx < Kx) {
          for (rx && xx.d.push(+Hx.slice(0, rx)), Kx -= 7; rx < Kx;) xx.d.push(+Hx.slice(rx, rx += 7));
          rx = 7 - (Hx = Hx.slice(rx)).length
        } else rx -= Kx;
        for (; rx--;) Hx += "0";
        if (xx.d.push(+Hx), Jh && (xx.e > Nh || xx.e < -Nh)) throw Error(Dh + Ox)
      } else xx.s = 0, xx.e = 0, xx.d = [0];
      return xx
    }

    function Gh(xx, Hx, Ox) {
      var rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox = xx.d;
      for (cx = 1, hx = ox[0]; hx >= 10; hx /= 10) cx++;
      if ((rx = Hx - cx) < 0) rx += 7, Kx = Hx, Sx = ox[Dx = 0];
      else {
        if ((Dx = Math.ceil((rx + 1) / 7)) >= (hx = ox.length)) return xx;
        for (Sx = hx = ox[Dx], cx = 1; hx >= 10; hx /= 10) cx++;
        Kx = (rx %= 7) - 7 + cx
      }
      if (void 0 !== Ox && (Jx = Sx / (hx = ih(10, cx - Kx - 1)) % 10 | 0, tx = Hx < 0 || void 0 !== ox[Dx + 1] || Sx % hx, tx = Ox < 4 ? (Jx || tx) && (0 == Ox || Ox == (xx.s < 0 ? 3 : 2)) : Jx > 5 || 5 == Jx && (4 == Ox || tx || 6 == Ox && (rx > 0 ? Kx > 0 ? Sx / ih(10, cx - Kx) : 0 : ox[Dx - 1]) % 10 & 1 || Ox == (xx.s < 0 ? 8 : 7))), Hx < 1 || !ox[0]) return tx ? (hx = Wh(xx), ox.length = 1, Hx = Hx - hx - 1, ox[0] = ih(10, (7 - Hx % 7) % 7), xx.e = oh(-Hx / 7) || 0) : (ox.length = 1, ox[0] = xx.e = xx.s = 0), xx;
      if (0 == rx ? (ox.length = Dx, hx = 1, Dx--) : (ox.length = Dx + 1, hx = ih(10, 7 - rx), ox[Dx] = Kx > 0 ? (Sx / ih(10, cx - Kx) % ih(10, Kx) | 0) * hx : 0), tx)
        for (;;) {
          if (0 == Dx) {
            (ox[0] += hx) == Ih && (ox[0] = 1, ++xx.e);
            break
          }
          if (ox[Dx] += hx, ox[Dx] != Ih) break;
          ox[Dx--] = 0, hx = 1
        }
      for (rx = ox.length; 0 === ox[--rx];) ox.pop();
      if (Jh && (xx.e > Nh || xx.e < -Nh)) throw Error(Dh + Wh(xx));
      return xx
    }

    function bh(xx, Hx) {
      var Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix = xx.constructor,
        Xx = ix.precision;
      if (!xx.s || !Hx.s) return Hx.s ? Hx.s = -Hx.s : Hx = new ix(xx), Jh ? Gh(Hx, Xx) : Hx;
      if (tx = xx.d, ox = Hx.d, rx = Hx.e, Sx = xx.e, tx = tx.slice(), cx = Sx - rx) {
        for ((Dx = cx < 0) ? (Ox = tx, cx = -cx, Jx = ox.length) : (Ox = ox, rx = Sx, Jx = tx.length), cx > (Kx = Math.max(Math.ceil(Xx / 7), Jx) + 2) && (cx = Kx, Ox.length = 1), Ox.reverse(), Kx = cx; Kx--;) Ox.push(0);
        Ox.reverse()
      } else {
        for ((Dx = (Kx = tx.length) < (Jx = ox.length)) && (Jx = Kx), Kx = 0; Kx < Jx; Kx++)
          if (tx[Kx] != ox[Kx]) {
            Dx = tx[Kx] < ox[Kx];
            break
          } cx = 0
      }
      for (Dx && (Ox = tx, tx = ox, ox = Ox, Hx.s = -Hx.s), Jx = tx.length, Kx = ox.length - Jx; Kx > 0; --Kx) tx[Jx++] = 0;
      for (Kx = ox.length; Kx > cx;) {
        if (tx[--Kx] < ox[Kx]) {
          for (hx = Kx; hx && 0 === tx[--hx];) tx[hx] = Ih - 1;
          --tx[hx], tx[Kx] += Ih
        }
        tx[Kx] -= ox[Kx]
      }
      for (; 0 === tx[--Jx];) tx.pop();
      for (; 0 === tx[0]; tx.shift()) --rx;
      return tx[0] ? (Hx.d = tx, Hx.e = rx, Jh ? Gh(Hx, Xx) : Hx) : new ix(0)
    }

    function Mh(xx, Hx, Ox) {
      var rx, Kx = Wh(xx),
        hx = ah(xx.d),
        cx = hx.length;
      return Hx ? (Ox && (rx = Ox - cx) > 0 ? hx = hx.charAt(0) + "." + hx.slice(1) + Fh(rx) : cx > 1 && (hx = hx.charAt(0) + "." + hx.slice(1)), hx = hx + (Kx < 0 ? "e" : "e+") + Kx) : Kx < 0 ? (hx = "0." + Fh(-Kx - 1) + hx, Ox && (rx = Ox - cx) > 0 && (hx += Fh(rx))) : Kx >= cx ? (hx += Fh(Kx + 1 - cx), Ox && (rx = Ox - Kx - 1) > 0 && (hx = hx + "." + Fh(rx))) : ((rx = Kx + 1) < cx && (hx = hx.slice(0, rx) + "." + hx.slice(rx)), Ox && (rx = Ox - cx) > 0 && (Kx + 1 === cx && (hx += "."), hx += Fh(rx))), xx.s < 0 ? "-" + hx : hx
    }

    function Qh(xx, Hx) {
      if (xx.length > Hx) return xx.length = Hx, !0
    }

    function mh(xx) {
      if (!xx || "object" !== typeof xx) throw Error(th + "Object expected");
      var Hx, Ox, rx, Kx = ["precision", 1, ch, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Hx = 0; Hx < Kx.length; Hx += 3)
        if (void 0 !== (rx = xx[Ox = Kx[Hx]])) {
          if (!(oh(rx) === rx && rx >= Kx[Hx + 1] && rx <= Kx[Hx + 2])) throw Error(Sh + Ox + ": " + rx);
          this[Ox] = rx
        } if (void 0 !== (rx = xx[Ox = "LN10"])) {
        if (rx != Math.LN10) throw Error(Sh + Ox + ": " + rx);
        this[Ox] = new this(rx)
      }
      return this
    }
    var sh = function xx(Hx) {
      var Ox, rx, Kx;

      function hx(xx) {
        var Hx = this;
        if (!(Hx instanceof hx)) return new hx(xx);
        if (Hx.constructor = hx, xx instanceof hx) return Hx.s = xx.s, Hx.e = xx.e, void(Hx.d = (xx = xx.d) ? xx.slice() : xx);
        if ("number" === typeof xx) {
          if (0 * xx !== 0) throw Error(Sh + xx);
          if (xx > 0) Hx.s = 1;
          else {
            if (!(xx < 0)) return Hx.s = 0, Hx.e = 0, void(Hx.d = [0]);
            xx = -xx, Hx.s = -1
          }
          return xx === ~~xx && xx < 1e7 ? (Hx.e = 0, void(Hx.d = [xx])) : dh(Hx, xx.toString())
        }
        if ("string" !== typeof xx) throw Error(Sh + xx);
        if (45 === xx.charCodeAt(0) ? (xx = xx.slice(1), Hx.s = -1) : Hx.s = 1, !Xh.test(xx)) throw Error(Sh + xx);
        dh(Hx, xx)
      }
      if (hx.prototype = Ah, hx.ROUND_UP = 0, hx.ROUND_DOWN = 1, hx.ROUND_CEIL = 2, hx.ROUND_FLOOR = 3, hx.ROUND_HALF_UP = 4, hx.ROUND_HALF_DOWN = 5, hx.ROUND_HALF_EVEN = 6, hx.ROUND_HALF_CEIL = 7, hx.ROUND_HALF_FLOOR = 8, hx.clone = xx, hx.config = hx.set = mh, void 0 === Hx && (Hx = {}), Hx)
        for (Kx = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ox = 0; Ox < Kx.length;) Hx.hasOwnProperty(rx = Kx[Ox++]) || (Hx[rx] = this[rx]);
      return hx.config(Hx), hx
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    hh = new sh(1);
    var nh;
    ! function(xx) {
      xx.AED = "aed", xx.AFN = "afn", xx.ALL = "all", xx.AMD = "amd", xx.ANG = "ang", xx.AOA = "aoa", xx.ARS = "ars", xx.AUD = "aud", xx.AWG = "awg", xx.AZN = "azn", xx.BAM = "bam", xx.BBD = "bbd", xx.BDT = "bdt", xx.BGN = "bgn", xx.BHD = "bhd", xx.BIF = "bif", xx.BMD = "bmd", xx.BND = "bnd", xx.BOB = "bob", xx.BOV = "bov", xx.BRL = "brl", xx.BSD = "bsd", xx.BTN = "btn", xx.BWP = "bwp", xx.BYN = "byn", xx.BYR = "byr", xx.BZD = "bzd", xx.CAD = "cad", xx.CDF = "cdf", xx.CHE = "che", xx.CHF = "chf", xx.CHW = "chw", xx.CLF = "clf", xx.CLP = "clp", xx.CNY = "cny", xx.COP = "cop", xx.COU = "cou", xx.CRC = "crc", xx.CUC = "cuc", xx.CUP = "cup", xx.CVE = "cve", xx.CZK = "czk", xx.DJF = "djf", xx.DKK = "dkk", xx.DOP = "dop", xx.DZD = "dzd", xx.EGP = "egp", xx.ERN = "ern", xx.ETB = "etb", xx.EUR = "eur", xx.FJD = "fjd", xx.FKP = "fkp", xx.GBP = "gbp", xx.GEL = "gel", xx.GHS = "ghs", xx.GIP = "gip", xx.GMD = "gmd", xx.GNF = "gnf", xx.GTQ = "gtq", xx.GYD = "gyd", xx.HKD = "hkd", xx.HNL = "hnl", xx.HRK = "hrk", xx.HTG = "htg", xx.HUF = "huf", xx.IDR = "idr", xx.ILS = "ils", xx.INR = "inr", xx.IQD = "iqd", xx.IRR = "irr", xx.ISK = "isk", xx.JMD = "jmd", xx.JOD = "jod", xx.JPY = "jpy", xx.KES = "kes", xx.KGS = "kgs", xx.KHR = "khr", xx.KMF = "kmf", xx.KPW = "kpw", xx.KRW = "krw", xx.KWD = "kwd", xx.KYD = "kyd", xx.KZT = "kzt", xx.LAK = "lak", xx.LBP = "lbp", xx.LKR = "lkr", xx.LRD = "lrd", xx.LSL = "lsl", xx.LTL = "ltl", xx.LVL = "lvl", xx.LYD = "lyd", xx.MAD = "mad", xx.MDL = "mdl", xx.MGA = "mga", xx.MKD = "mkd", xx.MMK = "mmk", xx.MNT = "mnt", xx.MOP = "mop", xx.MRO = "mro", xx.MUR = "mur", xx.MVR = "mvr", xx.MWK = "mwk", xx.MXN = "mxn", xx.MXV = "mxv", xx.MYR = "myr", xx.MZN = "mzn", xx.NAD = "nad", xx.NGN = "ngn", xx.NIO = "nio", xx.NOK = "nok", xx.NPR = "npr", xx.NZD = "nzd", xx.OMR = "omr", xx.PAB = "pab", xx.PEN = "pen", xx.PGK = "pgk", xx.PHP = "php", xx.PKR = "pkr", xx.PLN = "pln", xx.PYG = "pyg", xx.QAR = "qar", xx.RON = "ron", xx.RSD = "rsd", xx.RUB = "rub", xx.RWF = "rwf", xx.SAR = "sar", xx.SBD = "sbd", xx.SCR = "scr", xx.SDG = "sdg", xx.SEK = "sek", xx.SGD = "sgd", xx.SHP = "shp", xx.SLL = "sll", xx.SOS = "sos", xx.SRD = "srd", xx.SSP = "ssp", xx.STD = "std", xx.SVC = "svc", xx.SYP = "syp", xx.SZL = "szl", xx.THB = "thb", xx.TJS = "tjs", xx.TMT = "tmt", xx.TND = "tnd", xx.TOP = "top", xx.TRY = "try", xx.TTD = "ttd", xx.TWD = "twd", xx.TZS = "tzs", xx.UAH = "uah", xx.UGX = "ugx", xx.USD = "usd", xx.USN = "usn", xx.USS = "uss", xx.UYI = "uyi", xx.UYU = "uyu", xx.UZS = "uzs", xx.VEF = "vef", xx.VND = "vnd", xx.VUV = "vuv", xx.WST = "wst", xx.XAF = "xaf", xx.XAG = "xag", xx.XAU = "xau", xx.XBA = "xba", xx.XBB = "xbb", xx.XBC = "xbc", xx.XBD = "xbd", xx.XCD = "xcd", xx.XDR = "xdr", xx.XFU = "xfu", xx.XOF = "xof", xx.XPD = "xpd", xx.XPF = "xpf", xx.XPT = "xpt", xx.XSU = "xsu", xx.XTS = "xts", xx.XUA = "xua", xx.YER = "yer", xx.ZAR = "zar", xx.ZMW = "zmw", xx.ZWL = "zwl"
    }(nh || (nh = {}));
    nh.AED, nh.AFN, nh.ALL, nh.AMD, nh.ANG, nh.AOA, nh.ARS, nh.AUD, nh.AWG, nh.AZN, nh.BAM, nh.BBD, nh.BDT, nh.BGN, nh.BHD, nh.BIF, nh.BMD, nh.BND, nh.BOB, nh.BOV, nh.BRL, nh.BSD, nh.BTN, nh.BWP, nh.BYR, nh.BYN, nh.BZD, nh.CAD, nh.CDF, nh.CHE, nh.CHF, nh.CHW, nh.CLF, nh.CLP, nh.CNY, nh.COP, nh.COU, nh.CRC, nh.CUC, nh.CUP, nh.CVE, nh.CZK, nh.DJF, nh.DKK, nh.DOP, nh.DZD, nh.EGP, nh.ERN, nh.ETB, nh.EUR, nh.FJD, nh.FKP, nh.GBP, nh.GEL, nh.GHS, nh.GIP, nh.GMD, nh.GNF, nh.GTQ, nh.GYD, nh.HKD, nh.HNL, nh.HRK, nh.HTG, nh.HUF, nh.IDR, nh.ILS, nh.INR, nh.IQD, nh.IRR, nh.ISK, nh.JMD, nh.JOD, nh.JPY, nh.KES, nh.KGS, nh.KHR, nh.KMF, nh.KPW, nh.KRW, nh.KWD, nh.KYD, nh.KZT, nh.LAK, nh.LBP, nh.LKR, nh.LRD, nh.LSL, nh.LTL, nh.LVL, nh.LYD, nh.MAD, nh.MDL, nh.MGA, nh.MKD, nh.MMK, nh.MNT, nh.MOP, nh.MRO, nh.MUR, nh.MVR, nh.MWK, nh.MXN, nh.MXV, nh.MYR, nh.MZN, nh.NAD, nh.NGN, nh.NIO, nh.NOK, nh.NPR, nh.NZD, nh.OMR, nh.PAB, nh.PEN, nh.PGK, nh.PHP, nh.PKR, nh.PLN, nh.PYG, nh.QAR, nh.RON, nh.RSD, nh.RUB, nh.RWF, nh.SAR, nh.SBD, nh.SCR, nh.SDG, nh.SEK, nh.SGD, nh.SHP, nh.SLL, nh.SOS, nh.SRD, nh.SSP, nh.STD, nh.SVC, nh.SYP, nh.SZL, nh.THB, nh.TJS, nh.TMT, nh.TND, nh.TOP, nh.TRY, nh.TTD, nh.TWD, nh.TZS, nh.UAH, nh.UGX, nh.USD, nh.USN, nh.USS, nh.UYI, nh.UYU, nh.UZS, nh.VEF, nh.VND, nh.VUV, nh.WST, nh.XAF, nh.XAG, nh.XAU, nh.XBA, nh.XBB, nh.XBC, nh.XBD, nh.XCD, nh.XDR, nh.XFU, nh.XOF, nh.XPD, nh.XPF, nh.XPT, nh.XSU, nh.XTS, nh.XUA, nh.YER, nh.ZAR, nh.ZMW, nh.ZWL;
    var lh = {
      exports: {}
    };
    ! function(xx, Hx) {
      var Ox = "__lodash_hash_undefined__",
        rx = 9007199254740991,
        hx = "[object Arguments]",
        cx = "[object Array]",
        Jx = "[object Boolean]",
        tx = "[object Date]",
        Sx = "[object Error]",
        Dx = "[object Function]",
        ox = "[object Map]",
        ix = "[object Number]",
        Xx = "[object Object]",
        Ix = "[object Promise]",
        jx = "[object RegExp]",
        Nx = "[object Set]",
        Ax = "[object String]",
        fx = "[object Symbol]",
        Tx = "[object WeakMap]",
        ax = "[object ArrayBuffer]",
        Px = "[object DataView]",
        zx = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Wx = /^\w*$/,
        Yx = /^\./,
        Fx = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ux = /\\(\\)?/g,
        dx = /^\[object .+?Constructor\]$/,
        Gx = /^(?:0|[1-9]\d*)$/,
        bx = {};
      bx["[object Float32Array]"] = bx["[object Float64Array]"] = bx["[object Int8Array]"] = bx["[object Int16Array]"] = bx["[object Int32Array]"] = bx["[object Uint8Array]"] = bx["[object Uint8ClampedArray]"] = bx["[object Uint16Array]"] = bx["[object Uint32Array]"] = !0, bx[hx] = bx[cx] = bx[ax] = bx[Jx] = bx[Px] = bx[tx] = bx[Sx] = bx[Dx] = bx[ox] = bx[ix] = bx[Xx] = bx[jx] = bx[Nx] = bx[Ax] = bx[Tx] = !1;
      var Mx = "object" == typeof Kx && Kx && Kx.Object === Object && Kx,
        Qx = "object" == typeof self && self && self.Object === Object && self,
        mx = Mx || Qx || Function("return this")(),
        sx = Hx && !Hx.nodeType && Hx,
        nx = sx && xx && !xx.nodeType && xx,
        lx = nx && nx.exports === sx && Mx.process,
        ex = function() {
          try {
            return lx && lx.binding("util")
          } catch (xx) {}
        }(),
        px = ex && ex.isTypedArray;

      function Ex(xx, Hx) {
        for (var Ox = -1, rx = xx ? xx.length : 0; ++Ox < rx && !1 !== Hx(xx[Ox], Ox, xx););
        return xx
      }

      function Rx(xx, Hx) {
        for (var Ox = -1, rx = xx ? xx.length : 0; ++Ox < rx;)
          if (Hx(xx[Ox], Ox, xx)) return !0;
        return !1
      }

      function Ux(xx) {
        var Hx = !1;
        if (null != xx && "function" != typeof xx.toString) try {
          Hx = !!(xx + "")
        } catch (Ox) {}
        return Hx
      }

      function qx(xx) {
        var Hx = -1,
          Ox = Array(xx.size);
        return xx.forEach((function(xx, rx) {
          Ox[++Hx] = [rx, xx]
        })), Ox
      }

      function Lx(xx, Hx) {
        return function(Ox) {
          return xx(Hx(Ox))
        }
      }

      function Vx(xx) {
        var Hx = -1,
          Ox = Array(xx.size);
        return xx.forEach((function(xx) {
          Ox[++Hx] = xx
        })), Ox
      }
      var wx = Array.prototype,
        Bx = Function.prototype,
        Zx = Object.prototype,
        gx = mx["__core-js_shared__"],
        Cx = function() {
          var xx = /[^.]+$/.exec(gx && gx.keys && gx.keys.IE_PROTO || "");
          return xx ? "Symbol(src)_1." + xx : ""
        }(),
        kx = Bx.toString,
        yx = Zx.hasOwnProperty,
        vx = Zx.toString,
        xH = RegExp("^" + kx.call(yx).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        HH = mx.Symbol,
        OH = mx.Uint8Array,
        rH = Lx(Object.getPrototypeOf, Object),
        KH = Object.create,
        hH = Zx.propertyIsEnumerable,
        cH = wx.splice,
        JH = Lx(Object.keys, Object),
        tH = qH(mx, "DataView"),
        SH = qH(mx, "Map"),
        DH = qH(mx, "Promise"),
        oH = qH(mx, "Set"),
        iH = qH(mx, "WeakMap"),
        XH = qH(Object, "create"),
        IH = kH(tH),
        jH = kH(SH),
        NH = kH(DH),
        AH = kH(oH),
        fH = kH(iH),
        TH = HH ? HH.prototype : void 0,
        aH = TH ? TH.valueOf : void 0,
        PH = TH ? TH.toString : void 0;

      function zH(xx) {
        var Hx = -1,
          Ox = xx ? xx.length : 0;
        for (this.clear(); ++Hx < Ox;) {
          var rx = xx[Hx];
          this.set(rx[0], rx[1])
        }
      }

      function WH(xx) {
        var Hx = -1,
          Ox = xx ? xx.length : 0;
        for (this.clear(); ++Hx < Ox;) {
          var rx = xx[Hx];
          this.set(rx[0], rx[1])
        }
      }

      function YH(xx) {
        var Hx = -1,
          Ox = xx ? xx.length : 0;
        for (this.clear(); ++Hx < Ox;) {
          var rx = xx[Hx];
          this.set(rx[0], rx[1])
        }
      }

      function FH(xx) {
        var Hx = -1,
          Ox = xx ? xx.length : 0;
        for (this.__data__ = new YH; ++Hx < Ox;) this.add(xx[Hx])
      }

      function uH(xx) {
        this.__data__ = new WH(xx)
      }

      function dH(xx, Hx) {
        var Ox = HO(xx) || xO(xx) ? function(xx, Hx) {
            for (var Ox = -1, rx = Array(xx); ++Ox < xx;) rx[Ox] = Hx(Ox);
            return rx
          }(xx.length, String) : [],
          rx = Ox.length,
          Kx = !!rx;
        for (var hx in xx) !Hx && !yx.call(xx, hx) || Kx && ("length" == hx || VH(hx, rx)) || Ox.push(hx);
        return Ox
      }

      function GH(xx, Hx) {
        for (var Ox = xx.length; Ox--;)
          if (vH(xx[Ox][0], Hx)) return Ox;
        return -1
      }
      zH.prototype.clear = function() {
        this.__data__ = XH ? XH(null) : {}
      }, zH.prototype.delete = function(xx) {
        return this.has(xx) && delete this.__data__[xx]
      }, zH.prototype.get = function(xx) {
        var Hx = this.__data__;
        if (XH) {
          var rx = Hx[xx];
          return rx === Ox ? void 0 : rx
        }
        return yx.call(Hx, xx) ? Hx[xx] : void 0
      }, zH.prototype.has = function(xx) {
        var Hx = this.__data__;
        return XH ? void 0 !== Hx[xx] : yx.call(Hx, xx)
      }, zH.prototype.set = function(xx, Hx) {
        return this.__data__[xx] = XH && void 0 === Hx ? Ox : Hx, this
      }, WH.prototype.clear = function() {
        this.__data__ = []
      }, WH.prototype.delete = function(xx) {
        var Hx = this.__data__,
          Ox = GH(Hx, xx);
        return !(Ox < 0) && (Ox == Hx.length - 1 ? Hx.pop() : cH.call(Hx, Ox, 1), !0)
      }, WH.prototype.get = function(xx) {
        var Hx = this.__data__,
          Ox = GH(Hx, xx);
        return Ox < 0 ? void 0 : Hx[Ox][1]
      }, WH.prototype.has = function(xx) {
        return GH(this.__data__, xx) > -1
      }, WH.prototype.set = function(xx, Hx) {
        var Ox = this.__data__,
          rx = GH(Ox, xx);
        return rx < 0 ? Ox.push([xx, Hx]) : Ox[rx][1] = Hx, this
      }, YH.prototype.clear = function() {
        this.__data__ = {
          hash: new zH,
          map: new(SH || WH),
          string: new zH
        }
      }, YH.prototype.delete = function(xx) {
        return UH(this, xx).delete(xx)
      }, YH.prototype.get = function(xx) {
        return UH(this, xx).get(xx)
      }, YH.prototype.has = function(xx) {
        return UH(this, xx).has(xx)
      }, YH.prototype.set = function(xx, Hx) {
        return UH(this, xx).set(xx, Hx), this
      }, FH.prototype.add = FH.prototype.push = function(xx) {
        return this.__data__.set(xx, Ox), this
      }, FH.prototype.has = function(xx) {
        return this.__data__.has(xx)
      }, uH.prototype.clear = function() {
        this.__data__ = new WH
      }, uH.prototype.delete = function(xx) {
        return this.__data__.delete(xx)
      }, uH.prototype.get = function(xx) {
        return this.__data__.get(xx)
      }, uH.prototype.has = function(xx) {
        return this.__data__.has(xx)
      }, uH.prototype.set = function(xx, Hx) {
        var Ox = this.__data__;
        if (Ox instanceof WH) {
          var rx = Ox.__data__;
          if (!SH || rx.length < 199) return rx.push([xx, Hx]), this;
          Ox = this.__data__ = new YH(rx)
        }
        return Ox.set(xx, Hx), this
      };
      var bH, MH = function(xx, Hx, Ox) {
        for (var rx = -1, Kx = Object(xx), hx = Ox(xx), cx = hx.length; cx--;) {
          var Jx = hx[bH ? cx : ++rx];
          if (!1 === Hx(Kx[Jx], Jx, Kx)) break
        }
        return xx
      };

      function QH(xx, Hx) {
        return xx && MH(xx, Hx, DO)
      }

      function mH(xx, Hx) {
        for (var Ox = 0, rx = (Hx = wH(Hx, xx) ? [Hx] : EH(Hx)).length; null != xx && Ox < rx;) xx = xx[CH(Hx[Ox++])];
        return Ox && Ox == rx ? xx : void 0
      }

      function sH(xx, Hx) {
        return null != xx && Hx in Object(xx)
      }

      function nH(xx, Hx, Ox, rx, Kx) {
        return xx === Hx || (null == xx || null == Hx || !hO(xx) && !cO(Hx) ? xx !== xx && Hx !== Hx : function(xx, Hx, Ox, rx, Kx, Dx) {
          var Ix = HO(xx),
            Tx = HO(Hx),
            zx = cx,
            Wx = cx;
          Ix || (zx = (zx = LH(xx)) == hx ? Xx : zx);
          Tx || (Wx = (Wx = LH(Hx)) == hx ? Xx : Wx);
          var Yx = zx == Xx && !Ux(xx),
            Fx = Wx == Xx && !Ux(Hx),
            ux = zx == Wx;
          if (ux && !Yx) return Dx || (Dx = new uH), Ix || SO(xx) ? RH(xx, Hx, Ox, rx, Kx, Dx) : function(xx, Hx, Ox, rx, Kx, hx, cx) {
            switch (Ox) {
              case Px:
                if (xx.byteLength != Hx.byteLength || xx.byteOffset != Hx.byteOffset) return !1;
                xx = xx.buffer, Hx = Hx.buffer;
              case ax:
                return !(xx.byteLength != Hx.byteLength || !rx(new OH(xx), new OH(Hx)));
              case Jx:
              case tx:
              case ix:
                return vH(+xx, +Hx);
              case Sx:
                return xx.name == Hx.name && xx.message == Hx.message;
              case jx:
              case Ax:
                return xx == Hx + "";
              case ox:
                var Dx = qx;
              case Nx:
                var Xx = 2 & hx;
                if (Dx || (Dx = Vx), xx.size != Hx.size && !Xx) return !1;
                var Ix = cx.get(xx);
                if (Ix) return Ix == Hx;
                hx |= 1, cx.set(xx, Hx);
                var Tx = RH(Dx(xx), Dx(Hx), rx, Kx, hx, cx);
                return cx.delete(xx), Tx;
              case fx:
                if (aH) return aH.call(xx) == aH.call(Hx)
            }
            return !1
          }(xx, Hx, zx, Ox, rx, Kx, Dx);
          if (!(2 & Kx)) {
            var dx = Yx && yx.call(xx, "__wrapped__"),
              Gx = Fx && yx.call(Hx, "__wrapped__");
            if (dx || Gx) {
              var bx = dx ? xx.value() : xx,
                Mx = Gx ? Hx.value() : Hx;
              return Dx || (Dx = new uH), Ox(bx, Mx, rx, Kx, Dx)
            }
          }
          if (!ux) return !1;
          return Dx || (Dx = new uH),
            function(xx, Hx, Ox, rx, Kx, hx) {
              var cx = 2 & Kx,
                Jx = DO(xx),
                tx = Jx.length,
                Sx = DO(Hx),
                Dx = Sx.length;
              if (tx != Dx && !cx) return !1;
              var ox = tx;
              for (; ox--;) {
                var ix = Jx[ox];
                if (!(cx ? ix in Hx : yx.call(Hx, ix))) return !1
              }
              var Xx = hx.get(xx);
              if (Xx && hx.get(Hx)) return Xx == Hx;
              var Ix = !0;
              hx.set(xx, Hx), hx.set(Hx, xx);
              var jx = cx;
              for (; ++ox < tx;) {
                var Nx = xx[ix = Jx[ox]],
                  Ax = Hx[ix];
                if (rx) var fx = cx ? rx(Ax, Nx, ix, Hx, xx, hx) : rx(Nx, Ax, ix, xx, Hx, hx);
                if (!(void 0 === fx ? Nx === Ax || Ox(Nx, Ax, rx, Kx, hx) : fx)) {
                  Ix = !1;
                  break
                }
                jx || (jx = "constructor" == ix)
              }
              if (Ix && !jx) {
                var Tx = xx.constructor,
                  ax = Hx.constructor;
                Tx == ax || !("constructor" in xx) || !("constructor" in Hx) || "function" == typeof Tx && Tx instanceof Tx && "function" == typeof ax && ax instanceof ax || (Ix = !1)
              }
              return hx.delete(xx), hx.delete(Hx), Ix
            }(xx, Hx, Ox, rx, Kx, Dx)
        }(xx, Hx, nH, Ox, rx, Kx))
      }

      function lH(xx) {
        return !(!hO(xx) || (Hx = xx, Cx && Cx in Hx)) && (rO(xx) || Ux(xx) ? xH : dx).test(kH(xx));
        var Hx
      }

      function eH(xx) {
        return "function" == typeof xx ? xx : null == xx ? oO : "object" == typeof xx ? HO(xx) ? function(xx, Hx) {
          if (wH(xx) && BH(Hx)) return ZH(CH(xx), Hx);
          return function(Ox) {
            var rx = function(xx, Hx, Ox) {
              var rx = null == xx ? void 0 : mH(xx, Hx);
              return void 0 === rx ? Ox : rx
            }(Ox, xx);
            return void 0 === rx && rx === Hx ? function(xx, Hx) {
              return null != xx && function(xx, Hx, Ox) {
                Hx = wH(Hx, xx) ? [Hx] : EH(Hx);
                var rx, Kx = -1,
                  hx = Hx.length;
                for (; ++Kx < hx;) {
                  var cx = CH(Hx[Kx]);
                  if (!(rx = null != xx && Ox(xx, cx))) break;
                  xx = xx[cx]
                }
                if (rx) return rx;
                hx = xx ? xx.length : 0;
                return !!hx && KO(hx) && VH(cx, hx) && (HO(xx) || xO(xx))
              }(xx, Hx, sH)
            }(Ox, xx) : nH(Hx, rx, void 0, 3)
          }
        }(xx[0], xx[1]) : function(xx) {
          var Hx = function(xx) {
            var Hx = DO(xx),
              Ox = Hx.length;
            for (; Ox--;) {
              var rx = Hx[Ox],
                Kx = xx[rx];
              Hx[Ox] = [rx, Kx, BH(Kx)]
            }
            return Hx
          }(xx);
          if (1 == Hx.length && Hx[0][2]) return ZH(Hx[0][0], Hx[0][1]);
          return function(Ox) {
            return Ox === xx || function(xx, Hx, Ox, rx) {
              var Kx = Ox.length,
                hx = Kx,
                cx = !rx;
              if (null == xx) return !hx;
              for (xx = Object(xx); Kx--;) {
                var Jx = Ox[Kx];
                if (cx && Jx[2] ? Jx[1] !== xx[Jx[0]] : !(Jx[0] in xx)) return !1
              }
              for (; ++Kx < hx;) {
                var tx = (Jx = Ox[Kx])[0],
                  Sx = xx[tx],
                  Dx = Jx[1];
                if (cx && Jx[2]) {
                  if (void 0 === Sx && !(tx in xx)) return !1
                } else {
                  var ox = new uH;
                  if (rx) var ix = rx(Sx, Dx, tx, xx, Hx, ox);
                  if (!(void 0 === ix ? nH(Dx, Sx, rx, 3, ox) : ix)) return !1
                }
              }
              return !0
            }(Ox, xx, Hx)
          }
        }(xx) : function(xx) {
          return wH(xx) ? (Hx = CH(xx), function(xx) {
            return null == xx ? void 0 : xx[Hx]
          }) : function(xx) {
            return function(Hx) {
              return mH(Hx, xx)
            }
          }(xx);
          var Hx
        }(xx)
      }

      function pH(xx) {
        if (! function(xx) {
            var Hx = xx && xx.constructor,
              Ox = "function" == typeof Hx && Hx.prototype || Zx;
            return xx === Ox
          }(xx)) return JH(xx);
        var Hx = [];
        for (var Ox in Object(xx)) yx.call(xx, Ox) && "constructor" != Ox && Hx.push(Ox);
        return Hx
      }

      function EH(xx) {
        return HO(xx) ? xx : gH(xx)
      }

      function RH(xx, Hx, Ox, rx, Kx, hx) {
        var cx = 2 & Kx,
          Jx = xx.length,
          tx = Hx.length;
        if (Jx != tx && !(cx && tx > Jx)) return !1;
        var Sx = hx.get(xx);
        if (Sx && hx.get(Hx)) return Sx == Hx;
        var Dx = -1,
          ox = !0,
          ix = 1 & Kx ? new FH : void 0;
        for (hx.set(xx, Hx), hx.set(Hx, xx); ++Dx < Jx;) {
          var Xx = xx[Dx],
            Ix = Hx[Dx];
          if (rx) var jx = cx ? rx(Ix, Xx, Dx, Hx, xx, hx) : rx(Xx, Ix, Dx, xx, Hx, hx);
          if (void 0 !== jx) {
            if (jx) continue;
            ox = !1;
            break
          }
          if (ix) {
            if (!Rx(Hx, (function(xx, Hx) {
                if (!ix.has(Hx) && (Xx === xx || Ox(Xx, xx, rx, Kx, hx))) return ix.add(Hx)
              }))) {
              ox = !1;
              break
            }
          } else if (Xx !== Ix && !Ox(Xx, Ix, rx, Kx, hx)) {
            ox = !1;
            break
          }
        }
        return hx.delete(xx), hx.delete(Hx), ox
      }

      function UH(xx, Hx) {
        var Ox = xx.__data__;
        return function(xx) {
          var Hx = typeof xx;
          return "string" == Hx || "number" == Hx || "symbol" == Hx || "boolean" == Hx ? "__proto__" !== xx : null === xx
        }(Hx) ? Ox["string" == typeof Hx ? "string" : "hash"] : Ox.map
      }

      function qH(xx, Hx) {
        var Ox = function(xx, Hx) {
          return null == xx ? void 0 : xx[Hx]
        }(xx, Hx);
        return lH(Ox) ? Ox : void 0
      }
      var LH = function(xx) {
        return vx.call(xx)
      };

      function VH(xx, Hx) {
        return !!(Hx = null == Hx ? rx : Hx) && ("number" == typeof xx || Gx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Hx
      }

      function wH(xx, Hx) {
        if (HO(xx)) return !1;
        var Ox = typeof xx;
        return !("number" != Ox && "symbol" != Ox && "boolean" != Ox && null != xx && !JO(xx)) || (Wx.test(xx) || !zx.test(xx) || null != Hx && xx in Object(Hx))
      }

      function BH(xx) {
        return xx === xx && !hO(xx)
      }

      function ZH(xx, Hx) {
        return function(Ox) {
          return null != Ox && (Ox[xx] === Hx && (void 0 !== Hx || xx in Object(Ox)))
        }
      }(tH && LH(new tH(new ArrayBuffer(1))) != Px || SH && LH(new SH) != ox || DH && LH(DH.resolve()) != Ix || oH && LH(new oH) != Nx || iH && LH(new iH) != Tx) && (LH = function(xx) {
        var Hx = vx.call(xx),
          Ox = Hx == Xx ? xx.constructor : void 0,
          rx = Ox ? kH(Ox) : void 0;
        if (rx) switch (rx) {
          case IH:
            return Px;
          case jH:
            return ox;
          case NH:
            return Ix;
          case AH:
            return Nx;
          case fH:
            return Tx
        }
        return Hx
      });
      var gH = yH((function(xx) {
        var Hx;
        xx = null == (Hx = xx) ? "" : function(xx) {
          if ("string" == typeof xx) return xx;
          if (JO(xx)) return PH ? PH.call(xx) : "";
          var Hx = xx + "";
          return "0" == Hx && 1 / xx == -1 / 0 ? "-0" : Hx
        }(Hx);
        var Ox = [];
        return Yx.test(xx) && Ox.push(""), xx.replace(Fx, (function(xx, Hx, rx, Kx) {
          Ox.push(rx ? Kx.replace(ux, "$1") : Hx || xx)
        })), Ox
      }));

      function CH(xx) {
        if ("string" == typeof xx || JO(xx)) return xx;
        var Hx = xx + "";
        return "0" == Hx && 1 / xx == -1 / 0 ? "-0" : Hx
      }

      function kH(xx) {
        if (null != xx) {
          try {
            return kx.call(xx)
          } catch (Hx) {}
          try {
            return xx + ""
          } catch (Hx) {}
        }
        return ""
      }

      function yH(xx, Hx) {
        if ("function" != typeof xx || Hx && "function" != typeof Hx) throw new TypeError("Expected a function");
        var Ox = function() {
          var rx = arguments,
            Kx = Hx ? Hx.apply(this, rx) : rx[0],
            hx = Ox.cache;
          if (hx.has(Kx)) return hx.get(Kx);
          var cx = xx.apply(this, rx);
          return Ox.cache = hx.set(Kx, cx), cx
        };
        return Ox.cache = new(yH.Cache || YH), Ox
      }

      function vH(xx, Hx) {
        return xx === Hx || xx !== xx && Hx !== Hx
      }

      function xO(xx) {
        return function(xx) {
          return cO(xx) && OO(xx)
        }(xx) && yx.call(xx, "callee") && (!hH.call(xx, "callee") || vx.call(xx) == hx)
      }
      yH.Cache = YH;
      var HO = Array.isArray;

      function OO(xx) {
        return null != xx && KO(xx.length) && !rO(xx)
      }

      function rO(xx) {
        var Hx = hO(xx) ? vx.call(xx) : "";
        return Hx == Dx || "[object GeneratorFunction]" == Hx
      }

      function KO(xx) {
        return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= rx
      }

      function hO(xx) {
        var Hx = typeof xx;
        return !!xx && ("object" == Hx || "function" == Hx)
      }

      function cO(xx) {
        return !!xx && "object" == typeof xx
      }

      function JO(xx) {
        return "symbol" == typeof xx || cO(xx) && vx.call(xx) == fx
      }
      var tO, SO = px ? (tO = px, function(xx) {
        return tO(xx)
      }) : function(xx) {
        return cO(xx) && KO(xx.length) && !!bx[vx.call(xx)]
      };

      function DO(xx) {
        return OO(xx) ? dH(xx) : pH(xx)
      }

      function oO(xx) {
        return xx
      }
      xx.exports = function(xx, Hx, Ox) {
        var rx, Kx = HO(xx) || SO(xx);
        if (Hx = eH(Hx), null == Ox)
          if (Kx || hO(xx)) {
            var hx = xx.constructor;
            Ox = Kx ? HO(xx) ? new hx : [] : rO(hx) ? hO(rx = rH(xx)) ? KH(rx) : {} : {}
          } else Ox = {};
        return (Kx ? Ex : QH)(xx, (function(xx, rx, Kx) {
          return Hx(Ox, xx, rx, Kx)
        })), Ox
      }
    }(lh, lh.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: eh
    } = rx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);