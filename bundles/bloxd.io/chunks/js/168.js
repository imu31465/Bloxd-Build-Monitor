export const id = 168;
export const ids = [168];
export const modules = {
  7991: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kK,
      f: () => Jt
    });
    var pr = {};
    tr.r(pr), tr.d(pr, {
      b: () => sp,
      h: () => bp,
      f: () => Cp,
      l: () => Qt,
      n: () => Gt,
      r: () => Fp,
      t: () => Ut,
      u: () => Dp,
      y: () => cp,
      A: () => np,
      C: () => Vt,
      F: () => fp,
      G: () => Yp,
      H: () => ip,
      K: () => zt,
      J: () => tp,
      M: () => Ep,
      Q: () => Hp
    });
    var sr = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Kr(rr) {
      return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
    }
    var Cr = {
      exports: {}
    };
    ! function(rr) {
      var Lr = Object.prototype.hasOwnProperty,
        tr = "~";

      function pr() {}

      function sr(rr, Lr, tr) {
        this.xN = rr, this.context = Lr, this.once = tr || !1
      }

      function Kr(rr, Lr, pr, Kr, Cr) {
        if ("function" !== typeof pr) throw new TypeError("The listener must be a function");
        var br = new sr(pr, Kr || rr, Cr),
          kr = tr ? tr + Lr : Lr;
        return rr._events[kr] ? rr._events[kr].xN ? rr._events[kr] = [rr._events[kr], br] : rr._events[kr].push(br) : (rr._events[kr] = br, rr._eventsCount++), rr
      }

      function Cr(rr, Lr) {
        0 === --rr._eventsCount ? rr._events = new pr : delete rr._events[Lr]
      }

      function br() {
        this._events = new pr, this._eventsCount = 0
      }
      Object.create && (pr.prototype = Object.create(null), (new pr).__proto__ || (tr = !1)), br.prototype.eventNames = function() {
        var rr, pr, sr = [];
        if (0 === this._eventsCount) return sr;
        for (pr in rr = this._events) Lr.call(rr, pr) && sr.push(tr ? pr.slice(1) : pr);
        return Object.getOwnPropertySymbols ? sr.concat(Object.getOwnPropertySymbols(rr)) : sr
      }, br.prototype.listeners = function(rr) {
        var Lr = tr ? tr + rr : rr,
          pr = this._events[Lr];
        if (!pr) return [];
        if (pr.xN) return [pr.xN];
        for (var sr = 0, Kr = pr.length, Cr = new Array(Kr); sr < Kr; sr++) Cr[sr] = pr[sr].xN;
        return Cr
      }, br.prototype.listenerCount = function(rr) {
        var Lr = tr ? tr + rr : rr,
          pr = this._events[Lr];
        return pr ? pr.xN ? 1 : pr.length : 0
      }, br.prototype.emit = function(rr, Lr, pr, sr, Kr, Cr) {
        var br = tr ? tr + rr : rr;
        if (!this._events[br]) return !1;
        var kr, Sr, Rr = this._events[br],
          Nr = arguments.length;
        if (Rr.xN) {
          switch (Rr.once && this.removeListener(rr, Rr.xN, void 0, !0), Nr) {
            case 1:
              return Rr.xN.call(Rr.context), !0;
            case 2:
              return Rr.xN.call(Rr.context, Lr), !0;
            case 3:
              return Rr.xN.call(Rr.context, Lr, pr), !0;
            case 4:
              return Rr.xN.call(Rr.context, Lr, pr, sr), !0;
            case 5:
              return Rr.xN.call(Rr.context, Lr, pr, sr, Kr), !0;
            case 6:
              return Rr.xN.call(Rr.context, Lr, pr, sr, Kr, Cr), !0
          }
          for (Sr = 1, kr = new Array(Nr - 1); Sr < Nr; Sr++) kr[Sr - 1] = arguments[Sr];
          Rr.xN.apply(Rr.context, kr)
        } else {
          var yr, qr = Rr.length;
          for (Sr = 0; Sr < qr; Sr++) switch (Rr[Sr].once && this.removeListener(rr, Rr[Sr].xN, void 0, !0), Nr) {
            case 1:
              Rr[Sr].xN.call(Rr[Sr].context);
              break;
            case 2:
              Rr[Sr].xN.call(Rr[Sr].context, Lr);
              break;
            case 3:
              Rr[Sr].xN.call(Rr[Sr].context, Lr, pr);
              break;
            case 4:
              Rr[Sr].xN.call(Rr[Sr].context, Lr, pr, sr);
              break;
            default:
              if (!kr)
                for (yr = 1, kr = new Array(Nr - 1); yr < Nr; yr++) kr[yr - 1] = arguments[yr];
              Rr[Sr].xN.apply(Rr[Sr].context, kr)
          }
        }
        return !0
      }, br.prototype.on = function(rr, Lr, tr) {
        return Kr(this, rr, Lr, tr, !1)
      }, br.prototype.once = function(rr, Lr, tr) {
        return Kr(this, rr, Lr, tr, !0)
      }, br.prototype.removeListener = function(rr, Lr, pr, sr) {
        var Kr = tr ? tr + rr : rr;
        if (!this._events[Kr]) return this;
        if (!Lr) return Cr(this, Kr), this;
        var br = this._events[Kr];
        if (br.xN) br.xN !== Lr || sr && !br.once || pr && br.context !== pr || Cr(this, Kr);
        else {
          for (var kr = 0, Sr = [], Rr = br.length; kr < Rr; kr++)(br[kr].xN !== Lr || sr && !br[kr].once || pr && br[kr].context !== pr) && Sr.push(br[kr]);
          Sr.length ? this._events[Kr] = 1 === Sr.length ? Sr[0] : Sr : Cr(this, Kr)
        }
        return this
      }, br.prototype.ze = function(rr) {
        var Lr;
        return rr ? (Lr = tr ? tr + rr : rr, this._events[Lr] && Cr(this, Lr)) : (this._events = new pr, this._eventsCount = 0), this
      }, br.prototype.off = br.prototype.removeListener, br.prototype.addListener = br.prototype.on, br.prefixed = tr, br.EventEmitter = br, rr.exports = br
    }(Cr);
    var br, kr, Sr = Kr(Cr.exports);
    ! function(rr) {
      rr.assertEqual = rr => rr, rr.assertIs = function(rr) {}, rr.assertNever = function(rr) {
        throw new Error
      }, rr.arrayToEnum = rr => {
        const Lr = {};
        for (const tr of rr) Lr[tr] = tr;
        return Lr
      }, rr.getValidEnumValues = Lr => {
        const tr = rr.objectKeys(Lr).filter((rr => "number" !== typeof Lr[Lr[rr]])),
          pr = {};
        for (const rr of tr) pr[rr] = Lr[rr];
        return rr.objectValues(pr)
      }, rr.objectValues = Lr => rr.objectKeys(Lr).map((function(rr) {
        return Lr[rr]
      })), rr.objectKeys = "function" === typeof Object.keys ? rr => Object.keys(rr) : rr => {
        const Lr = [];
        for (const tr in rr) Object.prototype.hasOwnProperty.call(rr, tr) && Lr.push(tr);
        return Lr
      }, rr.find = (rr, Lr) => {
        for (const tr of rr)
          if (Lr(tr)) return tr
      }, rr.isInteger = "function" === typeof Number.isInteger ? rr => Number.isInteger(rr) : rr => "number" === typeof rr && isFinite(rr) && Math.floor(rr) === rr, rr.joinValues = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return rr.map((rr => "string" === typeof rr ? `'${rr}'` : rr)).join(Lr)
      }, rr.jsonStringifyReplacer = (rr, Lr) => "bigint" === typeof Lr ? Lr.toString() : Lr
    }(br || (br = {})),
    function(rr) {
      rr.mergeShapes = (rr, Lr) => ({
        ...rr,
        ...Lr
      })
    }(kr || (kr = {}));
    const Rr = br.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Nr = rr => {
        switch (typeof rr) {
          case "undefined":
            return Rr.undefined;
          case "string":
            return Rr.string;
          case "number":
            return isNaN(rr) ? Rr.nan : Rr.number;
          case "boolean":
            return Rr.boolean;
          case "function":
            return Rr.function;
          case "bigint":
            return Rr.bigint;
          case "symbol":
            return Rr.symbol;
          case "object":
            return Array.isArray(rr) ? Rr.array : null === rr ? Rr.null : rr.then && "function" === typeof rr.then && rr.catch && "function" === typeof rr.catch ? Rr.promise : "undefined" !== typeof Map && rr instanceof Map ? Rr.map : "undefined" !== typeof Set && rr instanceof Set ? Rr.set : "undefined" !== typeof Date && rr instanceof Date ? Rr.date : Rr.object;
          default:
            return Rr.unknown
        }
      },
      yr = br.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class qr extends Error {
      constructor(rr) {
        var Lr;
        super(), Lr = this, this.issues = [], this.addIssue = rr => {
          this.issues = [...this.issues, rr]
        }, this.addIssues = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Lr.issues = [...Lr.issues, ...rr]
        };
        const tr = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, tr) : this.__proto__ = tr, this.name = "ZodError", this.issues = rr
      }
      get errors() {
        return this.issues
      }
      format(rr) {
        const Lr = rr || function(rr) {
            return rr.message
          },
          tr = {
            _errors: []
          },
          pr = rr => {
            for (const sr of rr.issues)
              if ("invalid_union" === sr.code) sr.unionErrors.map(pr);
              else if ("invalid_return_type" === sr.code) pr(sr.returnTypeError);
            else if ("invalid_arguments" === sr.code) pr(sr.argumentsError);
            else if (0 === sr.path.length) tr._errors.push(Lr(sr));
            else {
              let rr = tr,
                pr = 0;
              for (; pr < sr.path.length;) {
                const tr = sr.path[pr];
                pr === sr.path.length - 1 ? (rr[tr] = rr[tr] || {
                  _errors: []
                }, rr[tr]._errors.push(Lr(sr))) : rr[tr] = rr[tr] || {
                  _errors: []
                }, rr = rr[tr], pr++
              }
            }
          };
        return pr(this), tr
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, br.jsonStringifyReplacer, 2)
      }
      get iN() {
        return 0 === this.issues.length
      }
      flatten() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rr => rr.message;
        const Lr = {},
          tr = [];
        for (const pr of this.issues) pr.path.length > 0 ? (Lr[pr.path[0]] = Lr[pr.path[0]] || [], Lr[pr.path[0]].push(rr(pr))) : tr.push(rr(pr));
        return {
          formErrors: tr,
          fieldErrors: Lr
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    qr.create = rr => new qr(rr);
    const Br = (rr, Lr) => {
      let tr;
      switch (rr.code) {
        case yr.invalid_type:
          tr = rr.received === Rr.undefined ? "Required" : `Expected ${rr.expected}, received ${rr.received}`;
          break;
        case yr.invalid_literal:
          tr = `Invalid literal value, expected ${JSON.stringify(rr.expected,br.jsonStringifyReplacer)}`;
          break;
        case yr.unrecognized_keys:
          tr = `Unrecognized key(s) in object: ${br.joinValues(rr.keys,", ")}`;
          break;
        case yr.invalid_union:
          tr = "Invalid input";
          break;
        case yr.invalid_union_discriminator:
          tr = `Invalid discriminator value. Expected ${br.joinValues(rr.options)}`;
          break;
        case yr.invalid_enum_value:
          tr = `Invalid enum value. Expected ${br.joinValues(rr.options)}, received '${rr.received}'`;
          break;
        case yr.invalid_arguments:
          tr = "Invalid function arguments";
          break;
        case yr.invalid_return_type:
          tr = "Invalid function return type";
          break;
        case yr.invalid_date:
          tr = "Invalid date";
          break;
        case yr.invalid_string:
          "object" === typeof rr.validation ? "includes" in rr.validation ? (tr = `Invalid input: must include "${rr.validation.includes}"`, "number" === typeof rr.validation.position && (tr = `${tr} at one or more positions greater than or equal to ${rr.validation.position}`)) : "startsWith" in rr.validation ? tr = `Invalid input: must start with "${rr.validation.startsWith}"` : "endsWith" in rr.validation ? tr = `Invalid input: must end with "${rr.validation.endsWith}"` : br.assertNever(rr.validation) : tr = "regex" !== rr.validation ? `Invalid ${rr.validation}` : "Invalid";
          break;
        case yr.too_small:
          tr = "array" === rr.type ? `Array must contain ${rr.exact?"exactly":rr.inclusive?"at least":"more than"} ${rr.minimum} element(s)` : "string" === rr.type ? `String must contain ${rr.exact?"exactly":rr.inclusive?"at least":"over"} ${rr.minimum} character(s)` : "number" === rr.type ? `Number must be ${rr.exact?"exactly equal to ":rr.inclusive?"greater than or equal to ":"greater than "}${rr.minimum}` : "date" === rr.type ? `Date must be ${rr.exact?"exactly equal to ":rr.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(rr.minimum))}` : "Invalid input";
          break;
        case yr.too_big:
          tr = "array" === rr.type ? `Array must contain ${rr.exact?"exactly":rr.inclusive?"at most":"less than"} ${rr.maximum} element(s)` : "string" === rr.type ? `String must contain ${rr.exact?"exactly":rr.inclusive?"at most":"under"} ${rr.maximum} character(s)` : "number" === rr.type ? `Number must be ${rr.exact?"exactly":rr.inclusive?"less than or equal to":"less than"} ${rr.maximum}` : "bigint" === rr.type ? `BigInt must be ${rr.exact?"exactly":rr.inclusive?"less than or equal to":"less than"} ${rr.maximum}` : "date" === rr.type ? `Date must be ${rr.exact?"exactly":rr.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(rr.maximum))}` : "Invalid input";
          break;
        case yr.custom:
          tr = "Invalid input";
          break;
        case yr.invalid_intersection_types:
          tr = "Intersection results could not be merged";
          break;
        case yr.not_multiple_of:
          tr = `Number must be a multiple of ${rr.multipleOf}`;
          break;
        case yr.not_finite:
          tr = "Number must be finite";
          break;
        default:
          tr = Lr.defaultError, br.assertNever(rr)
      }
      return {
        message: tr
      }
    };
    let ar = Br;

    function er() {
      return ar
    }
    const Zr = rr => {
      const {
        data: Lr,
        path: tr,
        errorMaps: pr,
        issueData: sr
      } = rr, Kr = [...tr, ...sr.path || []], Cr = {
        ...sr,
        path: Kr
      };
      let br = "";
      const kr = pr.filter((rr => !!rr)).slice().reverse();
      for (const Sr of kr) br = Sr(Cr, {
        data: Lr,
        defaultError: br
      }).message;
      return {
        ...sr,
        path: Kr,
        message: sr.message || br
      }
    };

    function vr(rr, Lr) {
      const tr = Zr({
        issueData: Lr,
        data: rr.data,
        path: rr.path,
        errorMaps: [rr.common.contextualErrorMap, rr.schemaErrorMap, er(), Br].filter((rr => !!rr))
      });
      rr.common.issues.push(tr)
    }
    class wr {
      constructor() {
        this.value = "valid"
      }
      ba() {
        "valid" === this.value && (this.value = "ba")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(rr, Lr) {
        const tr = [];
        for (const pr of Lr) {
          if ("aborted" === pr.status) return xr;
          "ba" === pr.status && rr.ba(), tr.push(pr.value)
        }
        return {
          status: rr.value,
          value: tr
        }
      }
      static async mergeObjectAsync(rr, Lr) {
        const tr = [];
        for (const pr of Lr) tr.push({
          key: await pr.key,
          value: await pr.value
        });
        return wr.mergeObjectSync(rr, tr)
      }
      static mergeObjectSync(rr, Lr) {
        const tr = {};
        for (const pr of Lr) {
          const {
            key: Lr,
            value: sr
          } = pr;
          if ("aborted" === Lr.status) return xr;
          if ("aborted" === sr.status) return xr;
          "ba" === Lr.status && rr.ba(), "ba" === sr.status && rr.ba(), "__proto__" === Lr.value || "undefined" === typeof sr.value && !pr.alwaysSet || (tr[Lr.value] = sr.value)
        }
        return {
          status: rr.value,
          value: tr
        }
      }
    }
    const xr = Object.freeze({
        status: "aborted"
      }),
      jr = rr => ({
        status: "ba",
        value: rr
      }),
      gr = rr => ({
        status: "valid",
        value: rr
      }),
      cr = rr => "aborted" === rr.status,
      lr = rr => "ba" === rr.status,
      fr = rr => "valid" === rr.status,
      ur = rr => "undefined" !== typeof Promise && rr instanceof Promise;
    var Hr;
    ! function(rr) {
      rr.errToObj = rr => "string" === typeof rr ? {
        message: rr
      } : rr || {}, rr.toString = rr => "string" === typeof rr ? rr : null === rr || void 0 === rr ? void 0 : rr.message
    }(Hr || (Hr = {}));
    class Er {
      constructor(rr, Lr, tr, pr) {
        this._cachedPath = [], this.parent = rr, this.data = Lr, this._path = tr, this._key = pr
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Yr = (rr, Lr) => {
      if (fr(Lr)) return {
        success: !0,
        data: Lr.value
      };
      if (!rr.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Lr = new qr(rr.common.issues);
          return this._error = Lr, this._error
        }
      }
    };

    function Fr(rr) {
      if (!rr) return {};
      const {
        errorMap: Lr,
        invalid_type_error: tr,
        required_error: pr,
        description: sr
      } = rr;
      if (Lr && (tr || pr)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Lr) return {
        errorMap: Lr,
        description: sr
      };
      return {
        errorMap: (rr, Lr) => "invalid_type" !== rr.code ? {
          message: Lr.defaultError
        } : "undefined" === typeof Lr.data ? {
          message: null !== pr && void 0 !== pr ? pr : Lr.defaultError
        } : {
          message: null !== tr && void 0 !== tr ? tr : Lr.defaultError
        },
        description: sr
      }
    }
    class ir {
      constructor(rr) {
        this.spa = this.safeParseAsync, this._def = rr, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(rr) {
        return Nr(rr.data)
      }
      _getOrReturnCtx(rr, Lr) {
        return Lr || {
          common: rr.parent.common,
          data: rr.data,
          parsedType: Nr(rr.data),
          schemaErrorMap: this._def.errorMap,
          path: rr.path,
          parent: rr.parent
        }
      }
      _processInputParams(rr) {
        return {
          status: new wr,
          ctx: {
            common: rr.parent.common,
            data: rr.data,
            parsedType: Nr(rr.data),
            schemaErrorMap: this._def.errorMap,
            path: rr.path,
            parent: rr.parent
          }
        }
      }
      _parseSync(rr) {
        const Lr = this._parse(rr);
        if (ur(Lr)) throw new Error("Synchronous parse encountered promise.");
        return Lr
      }
      _parseAsync(rr) {
        const Lr = this._parse(rr);
        return Promise.resolve(Lr)
      }
      parse(rr, Lr) {
        const tr = this.safeParse(rr, Lr);
        if (tr.success) return tr.data;
        throw tr.error
      }
      safeParse(rr, Lr) {
        var tr;
        const pr = {
            common: {
              issues: [],
              async: null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.async) && void 0 !== tr && tr,
              contextualErrorMap: null === Lr || void 0 === Lr ? void 0 : Lr.errorMap
            },
            path: (null === Lr || void 0 === Lr ? void 0 : Lr.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: rr,
            parsedType: Nr(rr)
          },
          sr = this._parseSync({
            data: rr,
            path: pr.path,
            parent: pr
          });
        return Yr(pr, sr)
      }
      async parseAsync(rr, Lr) {
        const tr = await this.safeParseAsync(rr, Lr);
        if (tr.success) return tr.data;
        throw tr.error
      }
      async safeParseAsync(rr, Lr) {
        const tr = {
            common: {
              issues: [],
              contextualErrorMap: null === Lr || void 0 === Lr ? void 0 : Lr.errorMap,
              async: !0
            },
            path: (null === Lr || void 0 === Lr ? void 0 : Lr.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: rr,
            parsedType: Nr(rr)
          },
          pr = this._parse({
            data: rr,
            path: tr.path,
            parent: tr
          }),
          sr = await (ur(pr) ? pr : Promise.resolve(pr));
        return Yr(tr, sr)
      }
      refine(rr, Lr) {
        const tr = rr => "string" === typeof Lr || "undefined" === typeof Lr ? {
          message: Lr
        } : "function" === typeof Lr ? Lr(rr) : Lr;
        return this._refinement(((Lr, pr) => {
          const sr = rr(Lr),
            Kr = () => pr.addIssue({
              code: yr.custom,
              ...tr(Lr)
            });
          return "undefined" !== typeof Promise && sr instanceof Promise ? sr.then((rr => !!rr || (Kr(), !1))) : !!sr || (Kr(), !1)
        }))
      }
      refinement(rr, Lr) {
        return this._refinement(((tr, pr) => !!rr(tr) || (pr.addIssue("function" === typeof Lr ? Lr(tr, pr) : Lr), !1)))
      }
      _refinement(rr) {
        return new xL({
          schema: this,
          typeName: nL.ZodEffects,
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
        return jL.create(this, this._def)
      }
      nullable() {
        return gL.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return LL.create(this, this._def)
      }
      promise() {
        return wL.create(this, this._def)
      }
      or(rr) {
        return sL.create([this, rr], this._def)
      }
      and(rr) {
        return kL.create(this, rr, this._def)
      }
      transform(rr) {
        return new xL({
          ...Fr(this._def),
          schema: this,
          typeName: nL.ZodEffects,
          effect: {
            type: "transform",
            transform: rr
          }
        })
      }
      default (rr) {
        const Lr = "function" === typeof rr ? rr : () => rr;
        return new cL({
          ...Fr(this._def),
          innerType: this,
          defaultValue: Lr,
          typeName: nL.ZodDefault
        })
      }
      brand() {
        return new HL({
          typeName: nL.ZodBranded,
          type: this,
          ...Fr(this._def)
        })
      } catch (rr) {
        const Lr = "function" === typeof rr ? rr : () => rr;
        return new lL({
          ...Fr(this._def),
          innerType: this,
          catchValue: Lr,
          typeName: nL.ZodCatch
        })
      }
      describe(rr) {
        return new(0, this.constructor)({
          ...this._def,
          description: rr
        })
      }
      pipe(rr) {
        return EL.create(this, rr)
      }
      readonly() {
        return YL.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const nr = /^c[^\s-]{8,}$/i,
      Dr = /^[a-z][a-z0-9]*$/,
      Tr = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Jr = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Wr = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Pr;
    const or = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      Or = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class Ar extends ir {
      _parse(rr) {
        this._def.coerce && (rr.data = String(rr.data));
        if (this._getType(rr) !== Rr.string) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.string,
            received: Lr.parsedType
          }), xr
        }
        const Lr = new wr;
        let tr;
        for (const kr of this._def.checks)
          if ("min" === kr.kind) rr.data.length < kr.value && (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
            code: yr.too_small,
            minimum: kr.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: kr.message
          }), Lr.ba());
          else if ("max" === kr.kind) rr.data.length > kr.value && (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          code: yr.too_big,
          maximum: kr.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: kr.message
        }), Lr.ba());
        else if ("length" === kr.kind) {
          const pr = rr.data.length > kr.value,
            sr = rr.data.length < kr.value;
          (pr || sr) && (tr = this._getOrReturnCtx(rr, tr), pr ? vr(tr, {
            code: yr.too_big,
            maximum: kr.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: kr.message
          }) : sr && vr(tr, {
            code: yr.too_small,
            minimum: kr.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: kr.message
          }), Lr.ba())
        } else if ("email" === kr.kind) Wr.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "email",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba());
        else if ("emoji" === kr.kind) Pr || (Pr = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Pr.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "emoji",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba());
        else if ("uuid" === kr.kind) Jr.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "uuid",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba());
        else if ("cuid" === kr.kind) nr.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "cuid",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba());
        else if ("cuid2" === kr.kind) Dr.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "cuid2",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba());
        else if ("ulid" === kr.kind) Tr.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "ulid",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba());
        else if ("url" === kr.kind) try {
          new URL(rr.data)
        } catch (Cr) {
          tr = this._getOrReturnCtx(rr, tr), vr(tr, {
            validation: "url",
            code: yr.invalid_string,
            message: kr.message
          }), Lr.ba()
        } else if ("regex" === kr.kind) {
          kr.regex.lastIndex = 0;
          kr.regex.test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
            validation: "regex",
            code: yr.invalid_string,
            message: kr.message
          }), Lr.ba())
        } else if ("trim" === kr.kind) rr.data = rr.data.trim();
        else if ("includes" === kr.kind) rr.data.includes(kr.value, kr.position) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          code: yr.invalid_string,
          validation: {
            includes: kr.value,
            position: kr.position
          },
          message: kr.message
        }), Lr.ba());
        else if ("toLowerCase" === kr.kind) rr.data = rr.data.toLowerCase();
        else if ("toUpperCase" === kr.kind) rr.data = rr.data.toUpperCase();
        else if ("startsWith" === kr.kind) rr.data.startsWith(kr.value) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          code: yr.invalid_string,
          validation: {
            startsWith: kr.value
          },
          message: kr.message
        }), Lr.ba());
        else if ("endsWith" === kr.kind) rr.data.endsWith(kr.value) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          code: yr.invalid_string,
          validation: {
            endsWith: kr.value
          },
          message: kr.message
        }), Lr.ba());
        else if ("datetime" === kr.kind) {
          ((Kr = kr).precision ? Kr.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Kr.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Kr.precision}}Z$`) : 0 === Kr.precision ? Kr.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : Kr.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(rr.data) || (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
            code: yr.invalid_string,
            validation: "datetime",
            message: kr.message
          }), Lr.ba())
        } else "ip" === kr.kind ? (pr = rr.data, ("v4" !== (sr = kr.version) && sr || !or.test(pr)) && ("v6" !== sr && sr || !Or.test(pr)) && (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          validation: "ip",
          code: yr.invalid_string,
          message: kr.message
        }), Lr.ba())) : br.assertNever(kr);
        var pr, sr, Kr;
        return {
          status: Lr.value,
          value: rr.data
        }
      }
      _regex(rr, Lr, tr) {
        return this.refinement((Lr => rr.test(Lr)), {
          validation: Lr,
          code: yr.invalid_string,
          ...Hr.errToObj(tr)
        })
      }
      _addCheck(rr) {
        return new Ar({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      email(rr) {
        return this._addCheck({
          kind: "email",
          ...Hr.errToObj(rr)
        })
      }
      url(rr) {
        return this._addCheck({
          kind: "url",
          ...Hr.errToObj(rr)
        })
      }
      emoji(rr) {
        return this._addCheck({
          kind: "emoji",
          ...Hr.errToObj(rr)
        })
      }
      uuid(rr) {
        return this._addCheck({
          kind: "uuid",
          ...Hr.errToObj(rr)
        })
      }
      cuid(rr) {
        return this._addCheck({
          kind: "cuid",
          ...Hr.errToObj(rr)
        })
      }
      cuid2(rr) {
        return this._addCheck({
          kind: "cuid2",
          ...Hr.errToObj(rr)
        })
      }
      ulid(rr) {
        return this._addCheck({
          kind: "ulid",
          ...Hr.errToObj(rr)
        })
      }
      ip(rr) {
        return this._addCheck({
          kind: "ip",
          ...Hr.errToObj(rr)
        })
      }
      datetime(rr) {
        var Lr;
        return "string" === typeof rr ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: rr
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === rr || void 0 === rr ? void 0 : rr.precision) ? null : null === rr || void 0 === rr ? void 0 : rr.precision,
          offset: null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.offset) && void 0 !== Lr && Lr,
          ...Hr.errToObj(null === rr || void 0 === rr ? void 0 : rr.message)
        })
      }
      regex(rr, Lr) {
        return this._addCheck({
          kind: "regex",
          regex: rr,
          ...Hr.errToObj(Lr)
        })
      }
      includes(rr, Lr) {
        return this._addCheck({
          kind: "includes",
          value: rr,
          position: null === Lr || void 0 === Lr ? void 0 : Lr.position,
          ...Hr.errToObj(null === Lr || void 0 === Lr ? void 0 : Lr.message)
        })
      }
      startsWith(rr, Lr) {
        return this._addCheck({
          kind: "startsWith",
          value: rr,
          ...Hr.errToObj(Lr)
        })
      }
      endsWith(rr, Lr) {
        return this._addCheck({
          kind: "endsWith",
          value: rr,
          ...Hr.errToObj(Lr)
        })
      }
      min(rr, Lr) {
        return this._addCheck({
          kind: "min",
          value: rr,
          ...Hr.errToObj(Lr)
        })
      }
      max(rr, Lr) {
        return this._addCheck({
          kind: "max",
          value: rr,
          ...Hr.errToObj(Lr)
        })
      }
      length(rr, Lr) {
        return this._addCheck({
          kind: "length",
          value: rr,
          ...Hr.errToObj(Lr)
        })
      }
      nonempty(rr) {
        return this.min(1, Hr.errToObj(rr))
      }
      trim() {
        return new Ar({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Ar({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Ar({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((rr => "datetime" === rr.kind))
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
      get minLength() {
        let rr = null;
        for (const Lr of this._def.checks) "min" === Lr.kind && (null === rr || Lr.value > rr) && (rr = Lr.value);
        return rr
      }
      get maxLength() {
        let rr = null;
        for (const Lr of this._def.checks) "max" === Lr.kind && (null === rr || Lr.value < rr) && (rr = Lr.value);
        return rr
      }
    }

    function dr(rr, Lr) {
      const tr = (rr.toString().split(".")[1] || "").length,
        pr = (Lr.toString().split(".")[1] || "").length,
        sr = tr > pr ? tr : pr;
      return parseInt(rr.toFixed(sr).replace(".", "")) % parseInt(Lr.toFixed(sr).replace(".", "")) / Math.pow(10, sr)
    }
    Ar.create = rr => {
      var Lr;
      return new Ar({
        checks: [],
        typeName: nL.ZodString,
        coerce: null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.coerce) && void 0 !== Lr && Lr,
        ...Fr(rr)
      })
    };
    class Ir extends ir {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(rr) {
        this._def.coerce && (rr.data = Number(rr.data));
        if (this._getType(rr) !== Rr.number) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.number,
            received: Lr.parsedType
          }), xr
        }
        let Lr;
        const tr = new wr;
        for (const pr of this._def.checks)
          if ("int" === pr.kind) br.isInteger(rr.data) || (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
            code: yr.invalid_type,
            expected: "integer",
            received: "float",
            message: pr.message
          }), tr.ba());
          else if ("min" === pr.kind) {
          (pr.inclusive ? rr.data < pr.value : rr.data <= pr.value) && (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
            code: yr.too_small,
            minimum: pr.value,
            type: "number",
            inclusive: pr.inclusive,
            exact: !1,
            message: pr.message
          }), tr.ba())
        } else if ("max" === pr.kind) {
          (pr.inclusive ? rr.data > pr.value : rr.data >= pr.value) && (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
            code: yr.too_big,
            maximum: pr.value,
            type: "number",
            inclusive: pr.inclusive,
            exact: !1,
            message: pr.message
          }), tr.ba())
        } else "multipleOf" === pr.kind ? 0 !== dr(rr.data, pr.value) && (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
          code: yr.not_multiple_of,
          multipleOf: pr.value,
          message: pr.message
        }), tr.ba()) : "finite" === pr.kind ? Number.isFinite(rr.data) || (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
          code: yr.not_finite,
          message: pr.message
        }), tr.ba()) : br.assertNever(pr);
        return {
          status: tr.value,
          value: rr.data
        }
      }
      gte(rr, Lr) {
        return this.setLimit("min", rr, !0, Hr.toString(Lr))
      }
      gt(rr, Lr) {
        return this.setLimit("min", rr, !1, Hr.toString(Lr))
      }
      lte(rr, Lr) {
        return this.setLimit("max", rr, !0, Hr.toString(Lr))
      }
      lt(rr, Lr) {
        return this.setLimit("max", rr, !1, Hr.toString(Lr))
      }
      setLimit(rr, Lr, tr, pr) {
        return new Ir({
          ...this._def,
          checks: [...this._def.checks, {
            kind: rr,
            value: Lr,
            inclusive: tr,
            message: Hr.toString(pr)
          }]
        })
      }
      _addCheck(rr) {
        return new Ir({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      int(rr) {
        return this._addCheck({
          kind: "int",
          message: Hr.toString(rr)
        })
      }
      positive(rr) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Hr.toString(rr)
        })
      }
      negative(rr) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Hr.toString(rr)
        })
      }
      nonpositive(rr) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Hr.toString(rr)
        })
      }
      nonnegative(rr) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Hr.toString(rr)
        })
      }
      multipleOf(rr, Lr) {
        return this._addCheck({
          kind: "multipleOf",
          value: rr,
          message: Hr.toString(Lr)
        })
      }
      finite(rr) {
        return this._addCheck({
          kind: "finite",
          message: Hr.toString(rr)
        })
      }
      safe(rr) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Hr.toString(rr)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Hr.toString(rr)
        })
      }
      get minValue() {
        let rr = null;
        for (const Lr of this._def.checks) "min" === Lr.kind && (null === rr || Lr.value > rr) && (rr = Lr.value);
        return rr
      }
      get maxValue() {
        let rr = null;
        for (const Lr of this._def.checks) "max" === Lr.kind && (null === rr || Lr.value < rr) && (rr = Lr.value);
        return rr
      }
      get isInt() {
        return !!this._def.checks.find((rr => "int" === rr.kind || "multipleOf" === rr.kind && br.isInteger(rr.value)))
      }
      get isFinite() {
        let rr = null,
          Lr = null;
        for (const tr of this._def.checks) {
          if ("finite" === tr.kind || "int" === tr.kind || "multipleOf" === tr.kind) return !0;
          "min" === tr.kind ? (null === Lr || tr.value > Lr) && (Lr = tr.value) : "max" === tr.kind && (null === rr || tr.value < rr) && (rr = tr.value)
        }
        return Number.isFinite(Lr) && Number.isFinite(rr)
      }
    }
    Ir.create = rr => new Ir({
      checks: [],
      typeName: nL.ZodNumber,
      coerce: (null === rr || void 0 === rr ? void 0 : rr.coerce) || !1,
      ...Fr(rr)
    });
    class Xr extends ir {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(rr) {
        this._def.coerce && (rr.data = BigInt(rr.data));
        if (this._getType(rr) !== Rr.bigint) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.bigint,
            received: Lr.parsedType
          }), xr
        }
        let Lr;
        const tr = new wr;
        for (const pr of this._def.checks)
          if ("min" === pr.kind) {
            (pr.inclusive ? rr.data < pr.value : rr.data <= pr.value) && (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
              code: yr.too_small,
              type: "bigint",
              minimum: pr.value,
              inclusive: pr.inclusive,
              message: pr.message
            }), tr.ba())
          } else if ("max" === pr.kind) {
          (pr.inclusive ? rr.data > pr.value : rr.data >= pr.value) && (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
            code: yr.too_big,
            type: "bigint",
            maximum: pr.value,
            inclusive: pr.inclusive,
            message: pr.message
          }), tr.ba())
        } else "multipleOf" === pr.kind ? rr.data % pr.value !== BigInt(0) && (Lr = this._getOrReturnCtx(rr, Lr), vr(Lr, {
          code: yr.not_multiple_of,
          multipleOf: pr.value,
          message: pr.message
        }), tr.ba()) : br.assertNever(pr);
        return {
          status: tr.value,
          value: rr.data
        }
      }
      gte(rr, Lr) {
        return this.setLimit("min", rr, !0, Hr.toString(Lr))
      }
      gt(rr, Lr) {
        return this.setLimit("min", rr, !1, Hr.toString(Lr))
      }
      lte(rr, Lr) {
        return this.setLimit("max", rr, !0, Hr.toString(Lr))
      }
      lt(rr, Lr) {
        return this.setLimit("max", rr, !1, Hr.toString(Lr))
      }
      setLimit(rr, Lr, tr, pr) {
        return new Xr({
          ...this._def,
          checks: [...this._def.checks, {
            kind: rr,
            value: Lr,
            inclusive: tr,
            message: Hr.toString(pr)
          }]
        })
      }
      _addCheck(rr) {
        return new Xr({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      positive(rr) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Hr.toString(rr)
        })
      }
      negative(rr) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Hr.toString(rr)
        })
      }
      nonpositive(rr) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Hr.toString(rr)
        })
      }
      nonnegative(rr) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Hr.toString(rr)
        })
      }
      multipleOf(rr, Lr) {
        return this._addCheck({
          kind: "multipleOf",
          value: rr,
          message: Hr.toString(Lr)
        })
      }
      get minValue() {
        let rr = null;
        for (const Lr of this._def.checks) "min" === Lr.kind && (null === rr || Lr.value > rr) && (rr = Lr.value);
        return rr
      }
      get maxValue() {
        let rr = null;
        for (const Lr of this._def.checks) "max" === Lr.kind && (null === rr || Lr.value < rr) && (rr = Lr.value);
        return rr
      }
    }
    Xr.create = rr => {
      var Lr;
      return new Xr({
        checks: [],
        typeName: nL.ZodBigInt,
        coerce: null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.coerce) && void 0 !== Lr && Lr,
        ...Fr(rr)
      })
    };
    class Mr extends ir {
      _parse(rr) {
        this._def.coerce && (rr.data = Boolean(rr.data));
        if (this._getType(rr) !== Rr.boolean) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.boolean,
            received: Lr.parsedType
          }), xr
        }
        return gr(rr.data)
      }
    }
    Mr.create = rr => new Mr({
      typeName: nL.ZodBoolean,
      coerce: (null === rr || void 0 === rr ? void 0 : rr.coerce) || !1,
      ...Fr(rr)
    });
    class hr extends ir {
      _parse(rr) {
        this._def.coerce && (rr.data = new Date(rr.data));
        if (this._getType(rr) !== Rr.date) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.date,
            received: Lr.parsedType
          }), xr
        }
        if (isNaN(rr.data.getTime())) {
          return vr(this._getOrReturnCtx(rr), {
            code: yr.invalid_date
          }), xr
        }
        const Lr = new wr;
        let tr;
        for (const pr of this._def.checks) "min" === pr.kind ? rr.data.getTime() < pr.value && (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          code: yr.too_small,
          message: pr.message,
          inclusive: !0,
          exact: !1,
          minimum: pr.value,
          type: "date"
        }), Lr.ba()) : "max" === pr.kind ? rr.data.getTime() > pr.value && (tr = this._getOrReturnCtx(rr, tr), vr(tr, {
          code: yr.too_big,
          message: pr.message,
          inclusive: !0,
          exact: !1,
          maximum: pr.value,
          type: "date"
        }), Lr.ba()) : br.assertNever(pr);
        return {
          status: Lr.value,
          value: new Date(rr.data.getTime())
        }
      }
      _addCheck(rr) {
        return new hr({
          ...this._def,
          checks: [...this._def.checks, rr]
        })
      }
      min(rr, Lr) {
        return this._addCheck({
          kind: "min",
          value: rr.getTime(),
          message: Hr.toString(Lr)
        })
      }
      max(rr, Lr) {
        return this._addCheck({
          kind: "max",
          value: rr.getTime(),
          message: Hr.toString(Lr)
        })
      }
      get minDate() {
        let rr = null;
        for (const Lr of this._def.checks) "min" === Lr.kind && (null === rr || Lr.value > rr) && (rr = Lr.value);
        return null != rr ? new Date(rr) : null
      }
      get maxDate() {
        let rr = null;
        for (const Lr of this._def.checks) "max" === Lr.kind && (null === rr || Lr.value < rr) && (rr = Lr.value);
        return null != rr ? new Date(rr) : null
      }
    }
    hr.create = rr => new hr({
      checks: [],
      coerce: (null === rr || void 0 === rr ? void 0 : rr.coerce) || !1,
      typeName: nL.ZodDate,
      ...Fr(rr)
    });
    class mr extends ir {
      _parse(rr) {
        if (this._getType(rr) !== Rr.symbol) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.symbol,
            received: Lr.parsedType
          }), xr
        }
        return gr(rr.data)
      }
    }
    mr.create = rr => new mr({
      typeName: nL.ZodSymbol,
      ...Fr(rr)
    });
    class Gr extends ir {
      _parse(rr) {
        if (this._getType(rr) !== Rr.undefined) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.undefined,
            received: Lr.parsedType
          }), xr
        }
        return gr(rr.data)
      }
    }
    Gr.create = rr => new Gr({
      typeName: nL.ZodUndefined,
      ...Fr(rr)
    });
    class Qr extends ir {
      _parse(rr) {
        if (this._getType(rr) !== Rr.null) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.null,
            received: Lr.parsedType
          }), xr
        }
        return gr(rr.data)
      }
    }
    Qr.create = rr => new Qr({
      typeName: nL.ZodNull,
      ...Fr(rr)
    });
    class Vr extends ir {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(rr) {
        return gr(rr.data)
      }
    }
    Vr.create = rr => new Vr({
      typeName: nL.ZodAny,
      ...Fr(rr)
    });
    class zr extends ir {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(rr) {
        return gr(rr.data)
      }
    }
    zr.create = rr => new zr({
      typeName: nL.ZodUnknown,
      ...Fr(rr)
    });
    class Ur extends ir {
      _parse(rr) {
        const Lr = this._getOrReturnCtx(rr);
        return vr(Lr, {
          code: yr.invalid_type,
          expected: Rr.never,
          received: Lr.parsedType
        }), xr
      }
    }
    Ur.create = rr => new Ur({
      typeName: nL.ZodNever,
      ...Fr(rr)
    });
    class rL extends ir {
      _parse(rr) {
        if (this._getType(rr) !== Rr.undefined) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.void,
            received: Lr.parsedType
          }), xr
        }
        return gr(rr.data)
      }
    }
    rL.create = rr => new rL({
      typeName: nL.ZodVoid,
      ...Fr(rr)
    });
    class LL extends ir {
      _parse(rr) {
        const {
          ctx: Lr,
          status: tr
        } = this._processInputParams(rr), pr = this._def;
        if (Lr.parsedType !== Rr.array) return vr(Lr, {
          code: yr.invalid_type,
          expected: Rr.array,
          received: Lr.parsedType
        }), xr;
        if (null !== pr.exactLength) {
          const rr = Lr.data.length > pr.exactLength.value,
            sr = Lr.data.length < pr.exactLength.value;
          (rr || sr) && (vr(Lr, {
            code: rr ? yr.too_big : yr.too_small,
            minimum: sr ? pr.exactLength.value : void 0,
            maximum: rr ? pr.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: pr.exactLength.message
          }), tr.ba())
        }
        if (null !== pr.minLength && Lr.data.length < pr.minLength.value && (vr(Lr, {
            code: yr.too_small,
            minimum: pr.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: pr.minLength.message
          }), tr.ba()), null !== pr.maxLength && Lr.data.length > pr.maxLength.value && (vr(Lr, {
            code: yr.too_big,
            maximum: pr.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: pr.maxLength.message
          }), tr.ba()), Lr.common.async) return Promise.all([...Lr.data].map(((rr, tr) => pr.type._parseAsync(new Er(Lr, rr, Lr.path, tr))))).then((rr => wr.mergeArray(tr, rr)));
        const sr = [...Lr.data].map(((rr, tr) => pr.type._parseSync(new Er(Lr, rr, Lr.path, tr))));
        return wr.mergeArray(tr, sr)
      }
      get element() {
        return this._def.type
      }
      min(rr, Lr) {
        return new LL({
          ...this._def,
          minLength: {
            value: rr,
            message: Hr.toString(Lr)
          }
        })
      }
      max(rr, Lr) {
        return new LL({
          ...this._def,
          maxLength: {
            value: rr,
            message: Hr.toString(Lr)
          }
        })
      }
      length(rr, Lr) {
        return new LL({
          ...this._def,
          exactLength: {
            value: rr,
            message: Hr.toString(Lr)
          }
        })
      }
      nonempty(rr) {
        return this.min(1, rr)
      }
    }

    function tL(rr) {
      if (rr instanceof pL) {
        const Lr = {};
        for (const tr in rr.shape) {
          const pr = rr.shape[tr];
          Lr[tr] = jL.create(tL(pr))
        }
        return new pL({
          ...rr._def,
          shape: () => Lr
        })
      }
      return rr instanceof LL ? new LL({
        ...rr._def,
        type: tL(rr.element)
      }) : rr instanceof jL ? jL.create(tL(rr.unwrap())) : rr instanceof gL ? gL.create(tL(rr.unwrap())) : rr instanceof SL ? SL.create(rr.items.map((rr => tL(rr)))) : rr
    }
    LL.create = (rr, Lr) => new LL({
      type: rr,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: nL.ZodArray,
      ...Fr(Lr)
    });
    class pL extends ir {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const rr = this._def.shape(),
          Lr = br.objectKeys(rr);
        return this._cached = {
          shape: rr,
          keys: Lr
        }
      }
      _parse(rr) {
        if (this._getType(rr) !== Rr.object) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.object,
            received: Lr.parsedType
          }), xr
        }
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr), {
          shape: pr,
          keys: sr
        } = this._getCached(), Kr = [];
        if (!(this._def.catchall instanceof Ur && "strip" === this._def.unknownKeys))
          for (const br in tr.data) sr.includes(br) || Kr.push(br);
        const Cr = [];
        for (const br of sr) {
          const rr = pr[br],
            Lr = tr.data[br];
          Cr.push({
            key: {
              status: "valid",
              value: br
            },
            value: rr._parse(new Er(tr, Lr, tr.path, br)),
            alwaysSet: br in tr.data
          })
        }
        if (this._def.catchall instanceof Ur) {
          const rr = this._def.unknownKeys;
          if ("passthrough" === rr)
            for (const Lr of Kr) Cr.push({
              key: {
                status: "valid",
                value: Lr
              },
              value: {
                status: "valid",
                value: tr.data[Lr]
              }
            });
          else if ("strict" === rr) Kr.length > 0 && (vr(tr, {
            code: yr.unrecognized_keys,
            keys: Kr
          }), Lr.ba());
          else if ("strip" !== rr) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const rr = this._def.catchall;
          for (const Lr of Kr) {
            const pr = tr.data[Lr];
            Cr.push({
              key: {
                status: "valid",
                value: Lr
              },
              value: rr._parse(new Er(tr, pr, tr.path, Lr)),
              alwaysSet: Lr in tr.data
            })
          }
        }
        return tr.common.async ? Promise.resolve().then((async () => {
          const rr = [];
          for (const Lr of Cr) {
            const tr = await Lr.key;
            rr.push({
              key: tr,
              value: await Lr.value,
              alwaysSet: Lr.alwaysSet
            })
          }
          return rr
        })).then((rr => wr.mergeObjectSync(Lr, rr))) : wr.mergeObjectSync(Lr, Cr)
      }
      get shape() {
        return this._def.shape()
      }
      strict(rr) {
        return Hr.errToObj, new pL({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== rr ? {
            errorMap: (Lr, tr) => {
              var pr, sr, Kr, Cr;
              const br = null !== (Kr = null === (sr = (pr = this._def).errorMap) || void 0 === sr ? void 0 : sr.call(pr, Lr, tr).message) && void 0 !== Kr ? Kr : tr.defaultError;
              return "unrecognized_keys" === Lr.code ? {
                message: null !== (Cr = Hr.errToObj(rr).message) && void 0 !== Cr ? Cr : br
              } : {
                message: br
              }
            }
          } : {}
        })
      }
      strip() {
        return new pL({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new pL({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(rr) {
        return new pL({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...rr
          })
        })
      }
      merge(rr) {
        return new pL({
          unknownKeys: rr._def.unknownKeys,
          catchall: rr._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...rr._def.shape()
          }),
          typeName: nL.ZodObject
        })
      }
      setKey(rr, Lr) {
        return this.augment({
          [rr]: Lr
        })
      }
      catchall(rr) {
        return new pL({
          ...this._def,
          catchall: rr
        })
      }
      iq(rr) {
        const Lr = {};
        return br.objectKeys(rr).forEach((tr => {
          rr[tr] && this.shape[tr] && (Lr[tr] = this.shape[tr])
        })), new pL({
          ...this._def,
          shape: () => Lr
        })
      }
      omit(rr) {
        const Lr = {};
        return br.objectKeys(this.shape).forEach((tr => {
          rr[tr] || (Lr[tr] = this.shape[tr])
        })), new pL({
          ...this._def,
          shape: () => Lr
        })
      }
      deepPartial() {
        return tL(this)
      }
      partial(rr) {
        const Lr = {};
        return br.objectKeys(this.shape).forEach((tr => {
          const pr = this.shape[tr];
          rr && !rr[tr] ? Lr[tr] = pr : Lr[tr] = pr.optional()
        })), new pL({
          ...this._def,
          shape: () => Lr
        })
      }
      required(rr) {
        const Lr = {};
        return br.objectKeys(this.shape).forEach((tr => {
          if (rr && !rr[tr]) Lr[tr] = this.shape[tr];
          else {
            let rr = this.shape[tr];
            for (; rr instanceof jL;) rr = rr._def.innerType;
            Lr[tr] = rr
          }
        })), new pL({
          ...this._def,
          shape: () => Lr
        })
      }
      keyof() {
        return eL(br.objectKeys(this.shape))
      }
    }
    pL.create = (rr, Lr) => new pL({
      shape: () => rr,
      unknownKeys: "strip",
      catchall: Ur.create(),
      typeName: nL.ZodObject,
      ...Fr(Lr)
    }), pL.strictCreate = (rr, Lr) => new pL({
      shape: () => rr,
      unknownKeys: "strict",
      catchall: Ur.create(),
      typeName: nL.ZodObject,
      ...Fr(Lr)
    }), pL.lazycreate = (rr, Lr) => new pL({
      shape: rr,
      unknownKeys: "strip",
      catchall: Ur.create(),
      typeName: nL.ZodObject,
      ...Fr(Lr)
    });
    class sL extends ir {
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr), tr = this._def.options;
        if (Lr.common.async) return Promise.all(tr.map((async rr => {
          const tr = {
            ...Lr,
            common: {
              ...Lr.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await rr._parseAsync({
              data: Lr.data,
              path: Lr.path,
              parent: tr
            }),
            ctx: tr
          }
        }))).then((function(rr) {
          for (const Lr of rr)
            if ("valid" === Lr.result.status) return Lr.result;
          for (const pr of rr)
            if ("ba" === pr.result.status) return Lr.common.issues.push(...pr.ctx.common.issues), pr.result;
          const tr = rr.map((rr => new qr(rr.ctx.common.issues)));
          return vr(Lr, {
            code: yr.invalid_union,
            unionErrors: tr
          }), xr
        }));
        {
          let rr;
          const pr = [];
          for (const Kr of tr) {
            const tr = {
                ...Lr,
                common: {
                  ...Lr.common,
                  issues: []
                },
                parent: null
              },
              sr = Kr._parseSync({
                data: Lr.data,
                path: Lr.path,
                parent: tr
              });
            if ("valid" === sr.status) return sr;
            "ba" !== sr.status || rr || (rr = {
              result: sr,
              ctx: tr
            }), tr.common.issues.length && pr.push(tr.common.issues)
          }
          if (rr) return Lr.common.issues.push(...rr.ctx.common.issues), rr.result;
          const sr = pr.map((rr => new qr(rr)));
          return vr(Lr, {
            code: yr.invalid_union,
            unionErrors: sr
          }), xr
        }
      }
      get options() {
        return this._def.options
      }
    }
    sL.create = (rr, Lr) => new sL({
      options: rr,
      typeName: nL.ZodUnion,
      ...Fr(Lr)
    });
    const KL = rr => rr instanceof BL ? KL(rr.schema) : rr instanceof xL ? KL(rr.innerType()) : rr instanceof aL ? [rr.value] : rr instanceof ZL ? rr.options : rr instanceof vL ? Object.keys(rr.enum) : rr instanceof cL ? KL(rr._def.innerType) : rr instanceof Gr ? [void 0] : rr instanceof Qr ? [null] : null;
    class CL extends ir {
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr);
        if (Lr.parsedType !== Rr.object) return vr(Lr, {
          code: yr.invalid_type,
          expected: Rr.object,
          received: Lr.parsedType
        }), xr;
        const tr = this.discriminator,
          pr = Lr.data[tr],
          sr = this.optionsMap.get(pr);
        return sr ? Lr.common.async ? sr._parseAsync({
          data: Lr.data,
          path: Lr.path,
          parent: Lr
        }) : sr._parseSync({
          data: Lr.data,
          path: Lr.path,
          parent: Lr
        }) : (vr(Lr, {
          code: yr.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [tr]
        }), xr)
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
      static create(rr, Lr, tr) {
        const pr = new Map;
        for (const sr of Lr) {
          const Lr = KL(sr.shape[rr]);
          if (!Lr) throw new Error(`A discriminator value for key \`${rr}\` could not be extracted from all schema options`);
          for (const tr of Lr) {
            if (pr.has(tr)) throw new Error(`Discriminator property ${String(rr)} has duplicate value ${String(tr)}`);
            pr.set(tr, sr)
          }
        }
        return new CL({
          typeName: nL.ZodDiscriminatedUnion,
          discriminator: rr,
          options: Lr,
          optionsMap: pr,
          ...Fr(tr)
        })
      }
    }

    function bL(rr, Lr) {
      const tr = Nr(rr),
        pr = Nr(Lr);
      if (rr === Lr) return {
        valid: !0,
        data: rr
      };
      if (tr === Rr.object && pr === Rr.object) {
        const tr = br.objectKeys(Lr),
          pr = br.objectKeys(rr).filter((rr => -1 !== tr.indexOf(rr))),
          sr = {
            ...rr,
            ...Lr
          };
        for (const Kr of pr) {
          const tr = bL(rr[Kr], Lr[Kr]);
          if (!tr.valid) return {
            valid: !1
          };
          sr[Kr] = tr.data
        }
        return {
          valid: !0,
          data: sr
        }
      }
      if (tr === Rr.array && pr === Rr.array) {
        if (rr.length !== Lr.length) return {
          valid: !1
        };
        const tr = [];
        for (let pr = 0; pr < rr.length; pr++) {
          const sr = bL(rr[pr], Lr[pr]);
          if (!sr.valid) return {
            valid: !1
          };
          tr.push(sr.data)
        }
        return {
          valid: !0,
          data: tr
        }
      }
      return tr === Rr.date && pr === Rr.date && +rr === +Lr ? {
        valid: !0,
        data: rr
      } : {
        valid: !1
      }
    }
    class kL extends ir {
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr), pr = (rr, pr) => {
          if (cr(rr) || cr(pr)) return xr;
          const sr = bL(rr.value, pr.value);
          return sr.valid ? ((lr(rr) || lr(pr)) && Lr.ba(), {
            status: Lr.value,
            value: sr.data
          }) : (vr(tr, {
            code: yr.invalid_intersection_types
          }), xr)
        };
        return tr.common.async ? Promise.all([this._def.left._parseAsync({
          data: tr.data,
          path: tr.path,
          parent: tr
        }), this._def.right._parseAsync({
          data: tr.data,
          path: tr.path,
          parent: tr
        })]).then((rr => {
          let [Lr, tr] = rr;
          return pr(Lr, tr)
        })) : pr(this._def.left._parseSync({
          data: tr.data,
          path: tr.path,
          parent: tr
        }), this._def.right._parseSync({
          data: tr.data,
          path: tr.path,
          parent: tr
        }))
      }
    }
    kL.create = (rr, Lr, tr) => new kL({
      left: rr,
      right: Lr,
      typeName: nL.ZodIntersection,
      ...Fr(tr)
    });
    class SL extends ir {
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr);
        if (tr.parsedType !== Rr.array) return vr(tr, {
          code: yr.invalid_type,
          expected: Rr.array,
          received: tr.parsedType
        }), xr;
        if (tr.data.length < this._def.items.length) return vr(tr, {
          code: yr.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), xr;
        !this._def.rest && tr.data.length > this._def.items.length && (vr(tr, {
          code: yr.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Lr.ba());
        const pr = [...tr.data].map(((rr, Lr) => {
          const pr = this._def.items[Lr] || this._def.rest;
          return pr ? pr._parse(new Er(tr, rr, tr.path, Lr)) : null
        })).filter((rr => !!rr));
        return tr.common.async ? Promise.all(pr).then((rr => wr.mergeArray(Lr, rr))) : wr.mergeArray(Lr, pr)
      }
      get items() {
        return this._def.items
      }
      rest(rr) {
        return new SL({
          ...this._def,
          rest: rr
        })
      }
    }
    SL.create = (rr, Lr) => {
      if (!Array.isArray(rr)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new SL({
        items: rr,
        typeName: nL.ZodTuple,
        rest: null,
        ...Fr(Lr)
      })
    };
    class RL extends ir {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr);
        if (tr.parsedType !== Rr.object) return vr(tr, {
          code: yr.invalid_type,
          expected: Rr.object,
          received: tr.parsedType
        }), xr;
        const pr = [],
          sr = this._def.keyType,
          Kr = this._def.valueType;
        for (const Cr in tr.data) pr.push({
          key: sr._parse(new Er(tr, Cr, tr.path, Cr)),
          value: Kr._parse(new Er(tr, tr.data[Cr], tr.path, Cr))
        });
        return tr.common.async ? wr.mergeObjectAsync(Lr, pr) : wr.mergeObjectSync(Lr, pr)
      }
      get element() {
        return this._def.valueType
      }
      static create(rr, Lr, tr) {
        return new RL(Lr instanceof ir ? {
          keyType: rr,
          valueType: Lr,
          typeName: nL.ZodRecord,
          ...Fr(tr)
        } : {
          keyType: Ar.create(),
          valueType: rr,
          typeName: nL.ZodRecord,
          ...Fr(Lr)
        })
      }
    }
    class NL extends ir {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr);
        if (tr.parsedType !== Rr.map) return vr(tr, {
          code: yr.invalid_type,
          expected: Rr.map,
          received: tr.parsedType
        }), xr;
        const pr = this._def.keyType,
          sr = this._def.valueType,
          Kr = [...tr.data.entries()].map(((rr, Lr) => {
            let [Kr, Cr] = rr;
            return {
              key: pr._parse(new Er(tr, Kr, tr.path, [Lr, "key"])),
              value: sr._parse(new Er(tr, Cr, tr.path, [Lr, "value"]))
            }
          }));
        if (tr.common.async) {
          const rr = new Map;
          return Promise.resolve().then((async () => {
            for (const tr of Kr) {
              const pr = await tr.key,
                sr = await tr.value;
              if ("aborted" === pr.status || "aborted" === sr.status) return xr;
              "ba" !== pr.status && "ba" !== sr.status || Lr.ba(), rr.set(pr.value, sr.value)
            }
            return {
              status: Lr.value,
              value: rr
            }
          }))
        } {
          const rr = new Map;
          for (const tr of Kr) {
            const pr = tr.key,
              sr = tr.value;
            if ("aborted" === pr.status || "aborted" === sr.status) return xr;
            "ba" !== pr.status && "ba" !== sr.status || Lr.ba(), rr.set(pr.value, sr.value)
          }
          return {
            status: Lr.value,
            value: rr
          }
        }
      }
    }
    NL.create = (rr, Lr, tr) => new NL({
      valueType: Lr,
      keyType: rr,
      typeName: nL.ZodMap,
      ...Fr(tr)
    });
    class yL extends ir {
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr);
        if (tr.parsedType !== Rr.set) return vr(tr, {
          code: yr.invalid_type,
          expected: Rr.set,
          received: tr.parsedType
        }), xr;
        const pr = this._def;
        null !== pr.minSize && tr.data.size < pr.minSize.value && (vr(tr, {
          code: yr.too_small,
          minimum: pr.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: pr.minSize.message
        }), Lr.ba()), null !== pr.maxSize && tr.data.size > pr.maxSize.value && (vr(tr, {
          code: yr.too_big,
          maximum: pr.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: pr.maxSize.message
        }), Lr.ba());
        const sr = this._def.valueType;

        function Kr(rr) {
          const tr = new Set;
          for (const pr of rr) {
            if ("aborted" === pr.status) return xr;
            "ba" === pr.status && Lr.ba(), tr.add(pr.value)
          }
          return {
            status: Lr.value,
            value: tr
          }
        }
        const Cr = [...tr.data.values()].map(((rr, Lr) => sr._parse(new Er(tr, rr, tr.path, Lr))));
        return tr.common.async ? Promise.all(Cr).then((rr => Kr(rr))) : Kr(Cr)
      }
      min(rr, Lr) {
        return new yL({
          ...this._def,
          minSize: {
            value: rr,
            message: Hr.toString(Lr)
          }
        })
      }
      max(rr, Lr) {
        return new yL({
          ...this._def,
          maxSize: {
            value: rr,
            message: Hr.toString(Lr)
          }
        })
      }
      size(rr, Lr) {
        return this.min(rr, Lr).max(rr, Lr)
      }
      nonempty(rr) {
        return this.min(1, rr)
      }
    }
    yL.create = (rr, Lr) => new yL({
      valueType: rr,
      minSize: null,
      maxSize: null,
      typeName: nL.ZodSet,
      ...Fr(Lr)
    });
    class qL extends ir {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr);
        if (Lr.parsedType !== Rr.function) return vr(Lr, {
          code: yr.invalid_type,
          expected: Rr.function,
          received: Lr.parsedType
        }), xr;

        function tr(rr, tr) {
          return Zr({
            data: rr,
            path: Lr.path,
            errorMaps: [Lr.common.contextualErrorMap, Lr.schemaErrorMap, er(), Br].filter((rr => !!rr)),
            issueData: {
              code: yr.invalid_arguments,
              argumentsError: tr
            }
          })
        }

        function pr(rr, tr) {
          return Zr({
            data: rr,
            path: Lr.path,
            errorMaps: [Lr.common.contextualErrorMap, Lr.schemaErrorMap, er(), Br].filter((rr => !!rr)),
            issueData: {
              code: yr.invalid_return_type,
              returnTypeError: tr
            }
          })
        }
        const sr = {
            errorMap: Lr.common.contextualErrorMap
          },
          Kr = Lr.data;
        if (this._def.returns instanceof wL) {
          const rr = this;
          return gr((async function() {
            for (var Lr = arguments.length, Cr = new Array(Lr), br = 0; br < Lr; br++) Cr[br] = arguments[br];
            const kr = new qr([]),
              Sr = await rr._def.args.parseAsync(Cr, sr).catch((rr => {
                throw kr.addIssue(tr(Cr, rr)), kr
              })),
              Rr = await Reflect.apply(Kr, this, Sr);
            return await rr._def.returns._def.type.parseAsync(Rr, sr).catch((rr => {
              throw kr.addIssue(pr(Rr, rr)), kr
            }))
          }))
        } {
          const rr = this;
          return gr((function() {
            for (var Lr = arguments.length, Cr = new Array(Lr), br = 0; br < Lr; br++) Cr[br] = arguments[br];
            const kr = rr._def.args.safeParse(Cr, sr);
            if (!kr.success) throw new qr([tr(Cr, kr.error)]);
            const Sr = Reflect.apply(Kr, this, kr.data),
              Rr = rr._def.returns.safeParse(Sr, sr);
            if (!Rr.success) throw new qr([pr(Sr, Rr.error)]);
            return Rr.data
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
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return new qL({
          ...this._def,
          args: SL.create(Lr).rest(zr.create())
        })
      }
      returns(rr) {
        return new qL({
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
      static create(rr, Lr, tr) {
        return new qL({
          args: rr || SL.create([]).rest(zr.create()),
          returns: Lr || zr.create(),
          typeName: nL.ZodFunction,
          ...Fr(tr)
        })
      }
    }
    class BL extends ir {
      get schema() {
        return this._def.getter()
      }
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr);
        return this._def.getter()._parse({
          data: Lr.data,
          path: Lr.path,
          parent: Lr
        })
      }
    }
    BL.create = (rr, Lr) => new BL({
      getter: rr,
      typeName: nL.ZodLazy,
      ...Fr(Lr)
    });
    class aL extends ir {
      _parse(rr) {
        if (rr.data !== this._def.value) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            received: Lr.data,
            code: yr.invalid_literal,
            expected: this._def.value
          }), xr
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

    function eL(rr, Lr) {
      return new ZL({
        values: rr,
        typeName: nL.ZodEnum,
        ...Fr(Lr)
      })
    }
    aL.create = (rr, Lr) => new aL({
      value: rr,
      typeName: nL.ZodLiteral,
      ...Fr(Lr)
    });
    class ZL extends ir {
      _parse(rr) {
        if ("string" !== typeof rr.data) {
          const Lr = this._getOrReturnCtx(rr),
            tr = this._def.values;
          return vr(Lr, {
            expected: br.joinValues(tr),
            received: Lr.parsedType,
            code: yr.invalid_type
          }), xr
        }
        if (-1 === this._def.values.indexOf(rr.data)) {
          const Lr = this._getOrReturnCtx(rr),
            tr = this._def.values;
          return vr(Lr, {
            received: Lr.data,
            code: yr.invalid_enum_value,
            options: tr
          }), xr
        }
        return gr(rr.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const rr = {};
        for (const Lr of this._def.values) rr[Lr] = Lr;
        return rr
      }
      get Values() {
        const rr = {};
        for (const Lr of this._def.values) rr[Lr] = Lr;
        return rr
      }
      get Enum() {
        const rr = {};
        for (const Lr of this._def.values) rr[Lr] = Lr;
        return rr
      }
      extract(rr) {
        return ZL.create(rr)
      }
      exclude(rr) {
        return ZL.create(this.options.filter((Lr => !rr.includes(Lr))))
      }
    }
    ZL.create = eL;
    class vL extends ir {
      _parse(rr) {
        const Lr = br.getValidEnumValues(this._def.values),
          tr = this._getOrReturnCtx(rr);
        if (tr.parsedType !== Rr.string && tr.parsedType !== Rr.number) {
          const rr = br.objectValues(Lr);
          return vr(tr, {
            expected: br.joinValues(rr),
            received: tr.parsedType,
            code: yr.invalid_type
          }), xr
        }
        if (-1 === Lr.indexOf(rr.data)) {
          const rr = br.objectValues(Lr);
          return vr(tr, {
            received: tr.data,
            code: yr.invalid_enum_value,
            options: rr
          }), xr
        }
        return gr(rr.data)
      }
      get enum() {
        return this._def.values
      }
    }
    vL.create = (rr, Lr) => new vL({
      values: rr,
      typeName: nL.ZodNativeEnum,
      ...Fr(Lr)
    });
    class wL extends ir {
      unwrap() {
        return this._def.type
      }
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr);
        if (Lr.parsedType !== Rr.promise && !1 === Lr.common.async) return vr(Lr, {
          code: yr.invalid_type,
          expected: Rr.promise,
          received: Lr.parsedType
        }), xr;
        const tr = Lr.parsedType === Rr.promise ? Lr.data : Promise.resolve(Lr.data);
        return gr(tr.then((rr => this._def.type.parseAsync(rr, {
          path: Lr.path,
          errorMap: Lr.common.contextualErrorMap
        }))))
      }
    }
    wL.create = (rr, Lr) => new wL({
      type: rr,
      typeName: nL.ZodPromise,
      ...Fr(Lr)
    });
    class xL extends ir {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === nL.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr), pr = this._def.effect || null, sr = {
          addIssue: rr => {
            vr(tr, rr), rr.fatal ? Lr.abort() : Lr.ba()
          },
          get path() {
            return tr.path
          }
        };
        if (sr.addIssue = sr.addIssue.bind(sr), "preprocess" === pr.type) {
          const rr = pr.transform(tr.data, sr);
          return tr.common.issues.length ? {
            status: "ba",
            value: tr.data
          } : tr.common.async ? Promise.resolve(rr).then((rr => this._def.schema._parseAsync({
            data: rr,
            path: tr.path,
            parent: tr
          }))) : this._def.schema._parseSync({
            data: rr,
            path: tr.path,
            parent: tr
          })
        }
        if ("refinement" === pr.type) {
          const rr = rr => {
            const Lr = pr.refinement(rr, sr);
            if (tr.common.async) return Promise.resolve(Lr);
            if (Lr instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return rr
          };
          if (!1 === tr.common.async) {
            const pr = this._def.schema._parseSync({
              data: tr.data,
              path: tr.path,
              parent: tr
            });
            return "aborted" === pr.status ? xr : ("ba" === pr.status && Lr.ba(), rr(pr.value), {
              status: Lr.value,
              value: pr.value
            })
          }
          return this._def.schema._parseAsync({
            data: tr.data,
            path: tr.path,
            parent: tr
          }).then((tr => "aborted" === tr.status ? xr : ("ba" === tr.status && Lr.ba(), rr(tr.value).then((() => ({
            status: Lr.value,
            value: tr.value
          }))))))
        }
        if ("transform" === pr.type) {
          if (!1 === tr.common.async) {
            const rr = this._def.schema._parseSync({
              data: tr.data,
              path: tr.path,
              parent: tr
            });
            if (!fr(rr)) return rr;
            const Kr = pr.transform(rr.value, sr);
            if (Kr instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Lr.value,
              value: Kr
            }
          }
          return this._def.schema._parseAsync({
            data: tr.data,
            path: tr.path,
            parent: tr
          }).then((rr => fr(rr) ? Promise.resolve(pr.transform(rr.value, sr)).then((rr => ({
            status: Lr.value,
            value: rr
          }))) : rr))
        }
        br.assertNever(pr)
      }
    }
    xL.create = (rr, Lr, tr) => new xL({
      schema: rr,
      typeName: nL.ZodEffects,
      effect: Lr,
      ...Fr(tr)
    }), xL.createWithPreprocess = (rr, Lr, tr) => new xL({
      schema: Lr,
      effect: {
        type: "preprocess",
        transform: rr
      },
      typeName: nL.ZodEffects,
      ...Fr(tr)
    });
    class jL extends ir {
      _parse(rr) {
        return this._getType(rr) === Rr.undefined ? gr(void 0) : this._def.innerType._parse(rr)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    jL.create = (rr, Lr) => new jL({
      innerType: rr,
      typeName: nL.ZodOptional,
      ...Fr(Lr)
    });
    class gL extends ir {
      _parse(rr) {
        return this._getType(rr) === Rr.null ? gr(null) : this._def.innerType._parse(rr)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    gL.create = (rr, Lr) => new gL({
      innerType: rr,
      typeName: nL.ZodNullable,
      ...Fr(Lr)
    });
    class cL extends ir {
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr);
        let tr = Lr.data;
        return Lr.parsedType === Rr.undefined && (tr = this._def.defaultValue()), this._def.innerType._parse({
          data: tr,
          path: Lr.path,
          parent: Lr
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    cL.create = (rr, Lr) => new cL({
      innerType: rr,
      typeName: nL.ZodDefault,
      defaultValue: "function" === typeof Lr.default ? Lr.default : () => Lr.default,
      ...Fr(Lr)
    });
    class lL extends ir {
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr), tr = {
          ...Lr,
          common: {
            ...Lr.common,
            issues: []
          }
        }, pr = this._def.innerType._parse({
          data: tr.data,
          path: tr.path,
          parent: {
            ...tr
          }
        });
        return ur(pr) ? pr.then((rr => ({
          status: "valid",
          value: "valid" === rr.status ? rr.value : this._def.catchValue({
            get error() {
              return new qr(tr.common.issues)
            },
            input: tr.data
          })
        }))) : {
          status: "valid",
          value: "valid" === pr.status ? pr.value : this._def.catchValue({
            get error() {
              return new qr(tr.common.issues)
            },
            input: tr.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    lL.create = (rr, Lr) => new lL({
      innerType: rr,
      typeName: nL.ZodCatch,
      catchValue: "function" === typeof Lr.catch ? Lr.catch : () => Lr.catch,
      ...Fr(Lr)
    });
    class fL extends ir {
      _parse(rr) {
        if (this._getType(rr) !== Rr.nan) {
          const Lr = this._getOrReturnCtx(rr);
          return vr(Lr, {
            code: yr.invalid_type,
            expected: Rr.nan,
            received: Lr.parsedType
          }), xr
        }
        return {
          status: "valid",
          value: rr.data
        }
      }
    }
    fL.create = rr => new fL({
      typeName: nL.ZodNaN,
      ...Fr(rr)
    });
    const uL = Symbol("zod_brand");
    class HL extends ir {
      _parse(rr) {
        const {
          ctx: Lr
        } = this._processInputParams(rr), tr = Lr.data;
        return this._def.type._parse({
          data: tr,
          path: Lr.path,
          parent: Lr
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class EL extends ir {
      _parse(rr) {
        const {
          status: Lr,
          ctx: tr
        } = this._processInputParams(rr);
        if (tr.common.async) {
          return (async () => {
            const rr = await this._def.in._parseAsync({
              data: tr.data,
              path: tr.path,
              parent: tr
            });
            return "aborted" === rr.status ? xr : "ba" === rr.status ? (Lr.ba(), jr(rr.value)) : this._def.out._parseAsync({
              data: rr.value,
              path: tr.path,
              parent: tr
            })
          })()
        } {
          const rr = this._def.in._parseSync({
            data: tr.data,
            path: tr.path,
            parent: tr
          });
          return "aborted" === rr.status ? xr : "ba" === rr.status ? (Lr.ba(), {
            status: "ba",
            value: rr.value
          }) : this._def.out._parseSync({
            data: rr.value,
            path: tr.path,
            parent: tr
          })
        }
      }
      static create(rr, Lr) {
        return new EL({
          in: rr,
          out: Lr,
          typeName: nL.ZodPipeline
        })
      }
    }
    class YL extends ir {
      _parse(rr) {
        const Lr = this._def.innerType._parse(rr);
        return fr(Lr) && (Lr.value = Object.freeze(Lr.value)), Lr
      }
    }
    YL.create = (rr, Lr) => new YL({
      innerType: rr,
      typeName: nL.ZodReadonly,
      ...Fr(Lr)
    });
    const FL = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 ? arguments[2] : void 0;
        return rr ? Vr.create().superRefine(((pr, sr) => {
          var Kr, Cr;
          if (!rr(pr)) {
            const rr = "function" === typeof Lr ? Lr(pr) : "string" === typeof Lr ? {
                message: Lr
              } : Lr,
              br = null === (Cr = null !== (Kr = rr.fatal) && void 0 !== Kr ? Kr : tr) || void 0 === Cr || Cr,
              kr = "string" === typeof rr ? {
                message: rr
              } : rr;
            sr.addIssue({
              code: "custom",
              ...kr,
              fatal: br
            })
          }
        })) : Vr.create()
      },
      iL = {
        object: pL.lazycreate
      };
    var nL;
    ! function(rr) {
      rr.ZodString = "ZodString", rr.ZodNumber = "ZodNumber", rr.ZodNaN = "ZodNaN", rr.ZodBigInt = "ZodBigInt", rr.ZodBoolean = "ZodBoolean", rr.ZodDate = "ZodDate", rr.ZodSymbol = "ZodSymbol", rr.ZodUndefined = "ZodUndefined", rr.ZodNull = "ZodNull", rr.ZodAny = "ZodAny", rr.ZodUnknown = "ZodUnknown", rr.ZodNever = "ZodNever", rr.ZodVoid = "ZodVoid", rr.ZodArray = "ZodArray", rr.ZodObject = "ZodObject", rr.ZodUnion = "ZodUnion", rr.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", rr.ZodIntersection = "ZodIntersection", rr.ZodTuple = "ZodTuple", rr.ZodRecord = "ZodRecord", rr.ZodMap = "ZodMap", rr.ZodSet = "ZodSet", rr.ZodFunction = "ZodFunction", rr.ZodLazy = "ZodLazy", rr.ZodLiteral = "ZodLiteral", rr.ZodEnum = "ZodEnum", rr.ZodEffects = "ZodEffects", rr.ZodNativeEnum = "ZodNativeEnum", rr.ZodOptional = "ZodOptional", rr.ZodNullable = "ZodNullable", rr.ZodDefault = "ZodDefault", rr.ZodCatch = "ZodCatch", rr.ZodPromise = "ZodPromise", rr.ZodBranded = "ZodBranded", rr.ZodPipeline = "ZodPipeline", rr.ZodReadonly = "ZodReadonly"
    }(nL || (nL = {}));
    const DL = Ar.create,
      TL = Ir.create,
      JL = fL.create,
      WL = Xr.create,
      PL = Mr.create,
      oL = hr.create,
      OL = mr.create,
      AL = Gr.create,
      dL = Qr.create,
      IL = Vr.create,
      XL = zr.create,
      ML = Ur.create,
      hL = rL.create,
      mL = LL.create,
      GL = pL.create,
      QL = pL.strictCreate,
      VL = sL.create,
      zL = CL.create,
      UL = kL.create,
      rt = SL.create,
      Lt = RL.create,
      tt = NL.create,
      pt = yL.create,
      st = qL.create,
      Kt = BL.create,
      Ct = aL.create,
      bt = ZL.create,
      kt = vL.create,
      St = wL.create,
      Rt = xL.create,
      Nt = jL.create,
      yt = gL.create,
      qt = xL.createWithPreprocess,
      Bt = EL.create,
      et = {
        string: rr => Ar.create({
          ...rr,
          coerce: !0
        }),
        number: rr => Ir.create({
          ...rr,
          coerce: !0
        }),
        boolean: rr => Mr.create({
          ...rr,
          coerce: !0
        }),
        bigint: rr => Xr.create({
          ...rr,
          coerce: !0
        }),
        date: rr => hr.create({
          ...rr,
          coerce: !0
        })
      },
      Zt = xr;
    var vt = Object.freeze({
        __proto__: null,
        defaultErrorMap: Br,
        setErrorMap: function(rr) {
          ar = rr
        },
        getErrorMap: er,
        makeIssue: Zr,
        EMPTY_PATH: [],
        addIssueToContext: vr,
        ParseStatus: wr,
        INVALID: xr,
        DIRTY: jr,
        OK: gr,
        isAborted: cr,
        isDirty: lr,
        isValid: fr,
        isAsync: ur,
        get util() {
          return br
        },
        get objectUtil() {
          return kr
        },
        ZodParsedType: Rr,
        getParsedType: Nr,
        ZodType: ir,
        ZodString: Ar,
        ZodNumber: Ir,
        ZodBigInt: Xr,
        ZodBoolean: Mr,
        ZodDate: hr,
        ZodSymbol: mr,
        ZodUndefined: Gr,
        ZodNull: Qr,
        ZodAny: Vr,
        ZodUnknown: zr,
        ZodNever: Ur,
        ZodVoid: rL,
        ZodArray: LL,
        ZodObject: pL,
        ZodUnion: sL,
        ZodDiscriminatedUnion: CL,
        ZodIntersection: kL,
        ZodTuple: SL,
        ZodRecord: RL,
        ZodMap: NL,
        ZodSet: yL,
        ZodFunction: qL,
        ZodLazy: BL,
        ZodLiteral: aL,
        ZodEnum: ZL,
        ZodNativeEnum: vL,
        ZodPromise: wL,
        ZodEffects: xL,
        ZodTransformer: xL,
        ZodOptional: jL,
        ZodNullable: gL,
        ZodDefault: cL,
        ZodCatch: lL,
        ZodNaN: fL,
        BRAND: uL,
        ZodBranded: HL,
        ZodPipeline: EL,
        ZodReadonly: YL,
        custom: FL,
        Schema: ir,
        ZodSchema: ir,
        late: iL,
        get ZodFirstPartyTypeKind() {
          return nL
        },
        coerce: et,
        any: IL,
        array: mL,
        bigint: WL,
        boolean: PL,
        date: oL,
        discriminatedUnion: zL,
        effect: Rt,
        enum: bt,
        function: st,
        instanceof: function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${rr.name}`
          };
          return FL((Lr => Lr instanceof rr), Lr)
        },
        intersection: UL,
        lazy: Kt,
        literal: Ct,
        map: tt,
        nan: JL,
        nativeEnum: kt,
        never: ML,
        null: dL,
        nullable: yt,
        number: TL,
        object: GL,
        oboolean: () => PL().optional(),
        onumber: () => TL().optional(),
        optional: Nt,
        ostring: () => DL().optional(),
        pipeline: Bt,
        preprocess: qt,
        promise: St,
        record: Lt,
        set: pt,
        strictObject: QL,
        string: DL,
        symbol: OL,
        transformer: Rt,
        tuple: rt,
        undefined: AL,
        union: VL,
        unknown: XL,
        void: hL,
        NEVER: Zt,
        ZodIssueCode: yr,
        quotelessJson: rr => JSON.stringify(rr, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: qr
      }),
      wt = {
        exports: {}
      };
    ! function(rr) {
      var Lr = function(rr) {
        var tr = 1e7,
          pr = 9007199254740992,
          sr = yr(pr),
          Kr = "0123456789abcdefghijklmnopqrstuvwxyz",
          Cr = "function" === typeof BigInt;

        function br(rr, Lr, tr, pr) {
          return "undefined" === typeof rr ? br[0] : "undefined" !== typeof Lr && (10 !== +Lr || tr) ? Mr(rr, Lr, tr, pr) : Vr(rr)
        }

        function kr(rr, Lr) {
          this.value = rr, this.sign = Lr, this.isSmall = !1
        }

        function Sr(rr) {
          this.value = rr, this.sign = rr < 0, this.isSmall = !0
        }

        function Rr(rr) {
          this.value = rr
        }

        function Nr(rr) {
          return -pr < rr && rr < pr
        }

        function yr(rr) {
          return rr < 1e7 ? [rr] : rr < 1e14 ? [rr % 1e7, Math.floor(rr / 1e7)] : [rr % 1e7, Math.floor(rr / 1e7) % 1e7, Math.floor(rr / 1e14)]
        }

        function qr(rr) {
          Br(rr);
          var Lr = rr.length;
          if (Lr < 4 && Fr(rr, sr) < 0) switch (Lr) {
            case 0:
              return 0;
            case 1:
              return rr[0];
            case 2:
              return rr[0] + rr[1] * tr;
            default:
              return rr[0] + (rr[1] + rr[2] * tr) * tr
          }
          return rr
        }

        function Br(rr) {
          for (var Lr = rr.length; 0 === rr[--Lr];);
          rr.length = Lr + 1
        }

        function ar(rr) {
          for (var Lr = new Array(rr), tr = -1; ++tr < rr;) Lr[tr] = 0;
          return Lr
        }

        function er(rr) {
          return rr > 0 ? Math.floor(rr) : Math.ceil(rr)
        }

        function Zr(rr, Lr) {
          var pr, sr, Kr = rr.length,
            Cr = Lr.length,
            br = new Array(Kr),
            kr = 0,
            Sr = tr;
          for (sr = 0; sr < Cr; sr++) kr = (pr = rr[sr] + Lr[sr] + kr) >= Sr ? 1 : 0, br[sr] = pr - kr * Sr;
          for (; sr < Kr;) kr = (pr = rr[sr] + kr) === Sr ? 1 : 0, br[sr++] = pr - kr * Sr;
          return kr > 0 && br.push(kr), br
        }

        function vr(rr, Lr) {
          return rr.length >= Lr.length ? Zr(rr, Lr) : Zr(Lr, rr)
        }

        function wr(rr, Lr) {
          var pr, sr, Kr = rr.length,
            Cr = new Array(Kr),
            br = tr;
          for (sr = 0; sr < Kr; sr++) pr = rr[sr] - br + Lr, Lr = Math.floor(pr / br), Cr[sr] = pr - Lr * br, Lr += 1;
          for (; Lr > 0;) Cr[sr++] = Lr % br, Lr = Math.floor(Lr / br);
          return Cr
        }

        function xr(rr, Lr) {
          var pr, sr, Kr = rr.length,
            Cr = Lr.length,
            br = new Array(Kr),
            kr = 0,
            Sr = tr;
          for (pr = 0; pr < Cr; pr++)(sr = rr[pr] - kr - Lr[pr]) < 0 ? (sr += Sr, kr = 1) : kr = 0, br[pr] = sr;
          for (pr = Cr; pr < Kr; pr++) {
            if (!((sr = rr[pr] - kr) < 0)) {
              br[pr++] = sr;
              break
            }
            sr += Sr, br[pr] = sr
          }
          for (; pr < Kr; pr++) br[pr] = rr[pr];
          return Br(br), br
        }

        function jr(rr, Lr, pr) {
          var sr, Kr, Cr = rr.length,
            br = new Array(Cr),
            Rr = -Lr,
            Nr = tr;
          for (sr = 0; sr < Cr; sr++) Kr = rr[sr] + Rr, Rr = Math.floor(Kr / Nr), Kr %= Nr, br[sr] = Kr < 0 ? Kr + Nr : Kr;
          return "number" === typeof(br = qr(br)) ? (pr && (br = -br), new Sr(br)) : new kr(br, pr)
        }

        function gr(rr, Lr) {
          var pr, sr, Kr, Cr, br = rr.length,
            kr = Lr.length,
            Sr = ar(br + kr),
            Rr = tr;
          for (Kr = 0; Kr < br; ++Kr) {
            Cr = rr[Kr];
            for (var Nr = 0; Nr < kr; ++Nr) pr = Cr * Lr[Nr] + Sr[Kr + Nr], sr = Math.floor(pr / Rr), Sr[Kr + Nr] = pr - sr * Rr, Sr[Kr + Nr + 1] += sr
          }
          return Br(Sr), Sr
        }

        function cr(rr, Lr) {
          var pr, sr, Kr = rr.length,
            Cr = new Array(Kr),
            br = tr,
            kr = 0;
          for (sr = 0; sr < Kr; sr++) pr = rr[sr] * Lr + kr, kr = Math.floor(pr / br), Cr[sr] = pr - kr * br;
          for (; kr > 0;) Cr[sr++] = kr % br, kr = Math.floor(kr / br);
          return Cr
        }

        function lr(rr, Lr) {
          for (var tr = []; Lr-- > 0;) tr.push(0);
          return tr.concat(rr)
        }

        function fr(rr, Lr) {
          var tr = Math.max(rr.length, Lr.length);
          if (tr <= 30) return gr(rr, Lr);
          tr = Math.ceil(tr / 2);
          var pr = rr.slice(tr),
            sr = rr.slice(0, tr),
            Kr = Lr.slice(tr),
            Cr = Lr.slice(0, tr),
            br = fr(sr, Cr),
            kr = fr(pr, Kr),
            Sr = fr(vr(sr, pr), vr(Cr, Kr)),
            Rr = vr(vr(br, lr(xr(xr(Sr, br), kr), tr)), lr(kr, 2 * tr));
          return Br(Rr), Rr
        }

        function ur(rr, Lr, pr) {
          return new kr(rr < tr ? cr(Lr, rr) : gr(Lr, yr(rr)), pr)
        }

        function Hr(rr) {
          var Lr, pr, sr, Kr, Cr = rr.length,
            br = ar(Cr + Cr),
            kr = tr;
          for (sr = 0; sr < Cr; sr++) {
            pr = 0 - (Kr = rr[sr]) * Kr;
            for (var Sr = sr; Sr < Cr; Sr++) Lr = Kr * rr[Sr] * 2 + br[sr + Sr] + pr, pr = Math.floor(Lr / kr), br[sr + Sr] = Lr - pr * kr;
            br[sr + Cr] = pr
          }
          return Br(br), br
        }

        function Er(rr, Lr) {
          var pr, sr, Kr, Cr, br = rr.length,
            kr = ar(br),
            Sr = tr;
          for (Kr = 0, pr = br - 1; pr >= 0; --pr) Kr = (Cr = Kr * Sr + rr[pr]) - (sr = er(Cr / Lr)) * Lr, kr[pr] = 0 | sr;
          return [kr, 0 | Kr]
        }

        function Yr(rr, Lr) {
          var pr, sr = Vr(Lr);
          if (Cr) return [new Rr(rr.value / sr.value), new Rr(rr.value % sr.value)];
          var Kr, Nr = rr.value,
            Zr = sr.value;
          if (0 === Zr) throw new Error("Cannot divide by zero");
          if (rr.isSmall) return sr.isSmall ? [new Sr(er(Nr / Zr)), new Sr(Nr % Zr)] : [br[0], rr];
          if (sr.isSmall) {
            if (1 === Zr) return [rr, br[0]];
            if (-1 == Zr) return [rr.ta(), br[0]];
            var vr = Math.abs(Zr);
            if (vr < tr) {
              Kr = qr((pr = Er(Nr, vr))[0]);
              var wr = pr[1];
              return rr.sign && (wr = -wr), "number" === typeof Kr ? (rr.sign !== sr.sign && (Kr = -Kr), [new Sr(Kr), new Sr(wr)]) : [new kr(Kr, rr.sign !== sr.sign), new Sr(wr)]
            }
            Zr = yr(vr)
          }
          var jr = Fr(Nr, Zr);
          if (-1 === jr) return [br[0], rr];
          if (0 === jr) return [br[rr.sign === sr.sign ? 1 : -1], br[0]];
          pr = Nr.length + Zr.length <= 200 ? function(rr, Lr) {
            var pr, sr, Kr, Cr, br, kr, Sr, Rr = rr.length,
              Nr = Lr.length,
              yr = tr,
              Br = ar(Lr.length),
              er = Lr[Nr - 1],
              Zr = Math.ceil(yr / (2 * er)),
              vr = cr(rr, Zr),
              wr = cr(Lr, Zr);
            for (vr.length <= Rr && vr.push(0), wr.push(0), er = wr[Nr - 1], sr = Rr - Nr; sr >= 0; sr--) {
              for (pr = yr - 1, vr[sr + Nr] !== er && (pr = Math.floor((vr[sr + Nr] * yr + vr[sr + Nr - 1]) / er)), Kr = 0, Cr = 0, kr = wr.length, br = 0; br < kr; br++) Kr += pr * wr[br], Sr = Math.floor(Kr / yr), Cr += vr[sr + br] - (Kr - Sr * yr), Kr = Sr, Cr < 0 ? (vr[sr + br] = Cr + yr, Cr = -1) : (vr[sr + br] = Cr, Cr = 0);
              for (; 0 !== Cr;) {
                for (pr -= 1, Kr = 0, br = 0; br < kr; br++)(Kr += vr[sr + br] - yr + wr[br]) < 0 ? (vr[sr + br] = Kr + yr, Kr = 0) : (vr[sr + br] = Kr, Kr = 1);
                Cr += Kr
              }
              Br[sr] = pr
            }
            return vr = Er(vr, Zr)[0], [qr(Br), qr(vr)]
          }(Nr, Zr) : function(rr, Lr) {
            for (var pr, sr, Kr, Cr, br, kr = rr.length, Sr = Lr.length, Rr = [], Nr = [], yr = tr; kr;)
              if (Nr.unshift(rr[--kr]), Br(Nr), Fr(Nr, Lr) < 0) Rr.push(0);
              else {
                Kr = Nr[(sr = Nr.length) - 1] * yr + Nr[sr - 2], Cr = Lr[Sr - 1] * yr + Lr[Sr - 2], sr > Sr && (Kr = (Kr + 1) * yr), pr = Math.ceil(Kr / Cr);
                do {
                  if (Fr(br = cr(Lr, pr), Nr) <= 0) break;
                  pr--
                } while (pr);
                Rr.push(pr), Nr = xr(Nr, br)
              } return Rr.reverse(), [qr(Rr), qr(Nr)]
          }(Nr, Zr), Kr = pr[0];
          var gr = rr.sign !== sr.sign,
            lr = pr[1],
            fr = rr.sign;
          return "number" === typeof Kr ? (gr && (Kr = -Kr), Kr = new Sr(Kr)) : Kr = new kr(Kr, gr), "number" === typeof lr ? (fr && (lr = -lr), lr = new Sr(lr)) : lr = new kr(lr, fr), [Kr, lr]
        }

        function Fr(rr, Lr) {
          if (rr.length !== Lr.length) return rr.length > Lr.length ? 1 : -1;
          for (var tr = rr.length - 1; tr >= 0; tr--)
            if (rr[tr] !== Lr[tr]) return rr[tr] > Lr[tr] ? 1 : -1;
          return 0
        }

        function ir(rr) {
          var Lr = rr.abs();
          return !Lr.isUnit() && (!!(Lr.equals(2) || Lr.equals(3) || Lr.equals(5)) || !(Lr.isEven() || Lr.isDivisibleBy(3) || Lr.isDivisibleBy(5)) && (!!Lr.lesser(49) || void 0))
        }

        function nr(rr, tr) {
          for (var pr, sr, Kr, Cr = rr.prev(), br = Cr, kr = 0; br.isEven();) br = br.divide(2), kr++;
          rr: for (sr = 0; sr < tr.length; sr++)
            if (!rr.lesser(tr[sr]) && !(Kr = Lr(tr[sr]).modPow(br, rr)).isUnit() && !Kr.equals(Cr)) {
              for (pr = kr - 1; 0 != pr; pr--) {
                if ((Kr = Kr.square().mod(rr)).isUnit()) return !1;
                if (Kr.equals(Cr)) continue rr
              }
              return !1
            }
          return !0
        }
        kr.prototype = Object.create(br.prototype), Sr.prototype = Object.create(br.prototype), Rr.prototype = Object.create(br.prototype), kr.prototype.add = function(rr) {
          var Lr = Vr(rr);
          if (this.sign !== Lr.sign) return this.subtract(Lr.ta());
          var tr = this.value,
            pr = Lr.value;
          return Lr.isSmall ? new kr(wr(tr, Math.abs(pr)), this.sign) : new kr(vr(tr, pr), this.sign)
        }, kr.prototype.plus = kr.prototype.add, Sr.prototype.add = function(rr) {
          var Lr = Vr(rr),
            tr = this.value;
          if (tr < 0 !== Lr.sign) return this.subtract(Lr.ta());
          var pr = Lr.value;
          if (Lr.isSmall) {
            if (Nr(tr + pr)) return new Sr(tr + pr);
            pr = yr(Math.abs(pr))
          }
          return new kr(wr(pr, Math.abs(tr)), tr < 0)
        }, Sr.prototype.plus = Sr.prototype.add, Rr.prototype.add = function(rr) {
          return new Rr(this.value + Vr(rr).value)
        }, Rr.prototype.plus = Rr.prototype.add, kr.prototype.subtract = function(rr) {
          var Lr = Vr(rr);
          if (this.sign !== Lr.sign) return this.add(Lr.ta());
          var tr = this.value,
            pr = Lr.value;
          return Lr.isSmall ? jr(tr, Math.abs(pr), this.sign) : function(rr, Lr, tr) {
            var pr;
            return Fr(rr, Lr) >= 0 ? pr = xr(rr, Lr) : (pr = xr(Lr, rr), tr = !tr), "number" === typeof(pr = qr(pr)) ? (tr && (pr = -pr), new Sr(pr)) : new kr(pr, tr)
          }(tr, pr, this.sign)
        }, kr.prototype.minus = kr.prototype.subtract, Sr.prototype.subtract = function(rr) {
          var Lr = Vr(rr),
            tr = this.value;
          if (tr < 0 !== Lr.sign) return this.add(Lr.ta());
          var pr = Lr.value;
          return Lr.isSmall ? new Sr(tr - pr) : jr(pr, Math.abs(tr), tr >= 0)
        }, Sr.prototype.minus = Sr.prototype.subtract, Rr.prototype.subtract = function(rr) {
          return new Rr(this.value - Vr(rr).value)
        }, Rr.prototype.minus = Rr.prototype.subtract, kr.prototype.ta = function() {
          return new kr(this.value, !this.sign)
        }, Sr.prototype.ta = function() {
          var rr = this.sign,
            Lr = new Sr(-this.value);
          return Lr.sign = !rr, Lr
        }, Rr.prototype.ta = function() {
          return new Rr(-this.value)
        }, kr.prototype.abs = function() {
          return new kr(this.value, !1)
        }, Sr.prototype.abs = function() {
          return new Sr(Math.abs(this.value))
        }, Rr.prototype.abs = function() {
          return new Rr(this.value >= 0 ? this.value : -this.value)
        }, kr.prototype.multiply = function(rr) {
          var Lr, pr, sr, Kr = Vr(rr),
            Cr = this.value,
            Sr = Kr.value,
            Rr = this.sign !== Kr.sign;
          if (Kr.isSmall) {
            if (0 === Sr) return br[0];
            if (1 === Sr) return this;
            if (-1 === Sr) return this.ta();
            if ((Lr = Math.abs(Sr)) < tr) return new kr(cr(Cr, Lr), Rr);
            Sr = yr(Lr)
          }
          return pr = Cr.length, sr = Sr.length, new kr(-.012 * pr - .012 * sr + 15e-6 * pr * sr > 0 ? fr(Cr, Sr) : gr(Cr, Sr), Rr)
        }, kr.prototype.times = kr.prototype.multiply, Sr.prototype._multiplyBySmall = function(rr) {
          return Nr(rr.value * this.value) ? new Sr(rr.value * this.value) : ur(Math.abs(rr.value), yr(Math.abs(this.value)), this.sign !== rr.sign)
        }, kr.prototype._multiplyBySmall = function(rr) {
          return 0 === rr.value ? br[0] : 1 === rr.value ? this : -1 === rr.value ? this.ta() : ur(Math.abs(rr.value), this.value, this.sign !== rr.sign)
        }, Sr.prototype.multiply = function(rr) {
          return Vr(rr)._multiplyBySmall(this)
        }, Sr.prototype.times = Sr.prototype.multiply, Rr.prototype.multiply = function(rr) {
          return new Rr(this.value * Vr(rr).value)
        }, Rr.prototype.times = Rr.prototype.multiply, kr.prototype.square = function() {
          return new kr(Hr(this.value), !1)
        }, Sr.prototype.square = function() {
          var rr = this.value * this.value;
          return Nr(rr) ? new Sr(rr) : new kr(Hr(yr(Math.abs(this.value))), !1)
        }, Rr.prototype.square = function(rr) {
          return new Rr(this.value * this.value)
        }, kr.prototype.divmod = function(rr) {
          var Lr = Yr(this, rr);
          return {
            quotient: Lr[0],
            remainder: Lr[1]
          }
        }, Rr.prototype.divmod = Sr.prototype.divmod = kr.prototype.divmod, kr.prototype.divide = function(rr) {
          return Yr(this, rr)[0]
        }, Rr.prototype.over = Rr.prototype.divide = function(rr) {
          return new Rr(this.value / Vr(rr).value)
        }, Sr.prototype.over = Sr.prototype.divide = kr.prototype.over = kr.prototype.divide, kr.prototype.mod = function(rr) {
          return Yr(this, rr)[1]
        }, Rr.prototype.mod = Rr.prototype.remainder = function(rr) {
          return new Rr(this.value % Vr(rr).value)
        }, Sr.prototype.remainder = Sr.prototype.mod = kr.prototype.remainder = kr.prototype.mod, kr.prototype.pow = function(rr) {
          var Lr, tr, pr, sr = Vr(rr),
            Kr = this.value,
            Cr = sr.value;
          if (0 === Cr) return br[1];
          if (0 === Kr) return br[0];
          if (1 === Kr) return br[1];
          if (-1 === Kr) return sr.isEven() ? br[1] : br[-1];
          if (sr.sign) return br[0];
          if (!sr.isSmall) throw new Error("The exponent " + sr.toString() + " is too large.");
          if (this.isSmall && Nr(Lr = Math.pow(Kr, Cr))) return new Sr(er(Lr));
          for (tr = this, pr = br[1]; !0 & Cr && (pr = pr.times(tr), --Cr), 0 !== Cr;) Cr /= 2, tr = tr.square();
          return pr
        }, Sr.prototype.pow = kr.prototype.pow, Rr.prototype.pow = function(rr) {
          var Lr = Vr(rr),
            tr = this.value,
            pr = Lr.value,
            sr = BigInt(0),
            Kr = BigInt(1),
            Cr = BigInt(2);
          if (pr === sr) return br[1];
          if (tr === sr) return br[0];
          if (tr === Kr) return br[1];
          if (tr === BigInt(-1)) return Lr.isEven() ? br[1] : br[-1];
          if (Lr.isNegative()) return new Rr(sr);
          for (var kr = this, Sr = br[1];
            (pr & Kr) === Kr && (Sr = Sr.times(kr), --pr), pr !== sr;) pr /= Cr, kr = kr.square();
          return Sr
        }, kr.prototype.modPow = function(rr, Lr) {
          if (rr = Vr(rr), (Lr = Vr(Lr)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var tr = br[1],
            pr = this.mod(Lr);
          for (rr.isNegative() && (rr = rr.multiply(br[-1]), pr = pr.modInv(Lr)); rr.isPositive();) {
            if (pr.isZero()) return br[0];
            rr.isOdd() && (tr = tr.multiply(pr).mod(Lr)), rr = rr.divide(2), pr = pr.square().mod(Lr)
          }
          return tr
        }, Rr.prototype.modPow = Sr.prototype.modPow = kr.prototype.modPow, kr.prototype.compareAbs = function(rr) {
          var Lr = Vr(rr),
            tr = this.value,
            pr = Lr.value;
          return Lr.isSmall ? 1 : Fr(tr, pr)
        }, Sr.prototype.compareAbs = function(rr) {
          var Lr = Vr(rr),
            tr = Math.abs(this.value),
            pr = Lr.value;
          return Lr.isSmall ? tr === (pr = Math.abs(pr)) ? 0 : tr > pr ? 1 : -1 : -1
        }, Rr.prototype.compareAbs = function(rr) {
          var Lr = this.value,
            tr = Vr(rr).value;
          return (Lr = Lr >= 0 ? Lr : -Lr) === (tr = tr >= 0 ? tr : -tr) ? 0 : Lr > tr ? 1 : -1
        }, kr.prototype.compare = function(rr) {
          if (rr === 1 / 0) return -1;
          if (rr === -1 / 0) return 1;
          var Lr = Vr(rr),
            tr = this.value,
            pr = Lr.value;
          return this.sign !== Lr.sign ? Lr.sign ? 1 : -1 : Lr.isSmall ? this.sign ? -1 : 1 : Fr(tr, pr) * (this.sign ? -1 : 1)
        }, kr.prototype.compareTo = kr.prototype.compare, Sr.prototype.compare = function(rr) {
          if (rr === 1 / 0) return -1;
          if (rr === -1 / 0) return 1;
          var Lr = Vr(rr),
            tr = this.value,
            pr = Lr.value;
          return Lr.isSmall ? tr == pr ? 0 : tr > pr ? 1 : -1 : tr < 0 !== Lr.sign ? tr < 0 ? -1 : 1 : tr < 0 ? 1 : -1
        }, Sr.prototype.compareTo = Sr.prototype.compare, Rr.prototype.compare = function(rr) {
          if (rr === 1 / 0) return -1;
          if (rr === -1 / 0) return 1;
          var Lr = this.value,
            tr = Vr(rr).value;
          return Lr === tr ? 0 : Lr > tr ? 1 : -1
        }, Rr.prototype.compareTo = Rr.prototype.compare, kr.prototype.equals = function(rr) {
          return 0 === this.compare(rr)
        }, Rr.prototype.eq = Rr.prototype.equals = Sr.prototype.eq = Sr.prototype.equals = kr.prototype.eq = kr.prototype.equals, kr.prototype.notEquals = function(rr) {
          return 0 !== this.compare(rr)
        }, Rr.prototype.neq = Rr.prototype.notEquals = Sr.prototype.neq = Sr.prototype.notEquals = kr.prototype.neq = kr.prototype.notEquals, kr.prototype.greater = function(rr) {
          return this.compare(rr) > 0
        }, Rr.prototype.gt = Rr.prototype.greater = Sr.prototype.gt = Sr.prototype.greater = kr.prototype.gt = kr.prototype.greater, kr.prototype.lesser = function(rr) {
          return this.compare(rr) < 0
        }, Rr.prototype.lt = Rr.prototype.lesser = Sr.prototype.lt = Sr.prototype.lesser = kr.prototype.lt = kr.prototype.lesser, kr.prototype.greaterOrEquals = function(rr) {
          return this.compare(rr) >= 0
        }, Rr.prototype.geq = Rr.prototype.greaterOrEquals = Sr.prototype.geq = Sr.prototype.greaterOrEquals = kr.prototype.geq = kr.prototype.greaterOrEquals, kr.prototype.lesserOrEquals = function(rr) {
          return this.compare(rr) <= 0
        }, Rr.prototype.leq = Rr.prototype.lesserOrEquals = Sr.prototype.leq = Sr.prototype.lesserOrEquals = kr.prototype.leq = kr.prototype.lesserOrEquals, kr.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, Sr.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, Rr.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, kr.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, Sr.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, Rr.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, kr.prototype.isPositive = function() {
          return !this.sign
        }, Sr.prototype.isPositive = function() {
          return this.value > 0
        }, Rr.prototype.isPositive = Sr.prototype.isPositive, kr.prototype.isNegative = function() {
          return this.sign
        }, Sr.prototype.isNegative = function() {
          return this.value < 0
        }, Rr.prototype.isNegative = Sr.prototype.isNegative, kr.prototype.isUnit = function() {
          return !1
        }, Sr.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, Rr.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, kr.prototype.isZero = function() {
          return !1
        }, Sr.prototype.isZero = function() {
          return 0 === this.value
        }, Rr.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, kr.prototype.isDivisibleBy = function(rr) {
          var Lr = Vr(rr);
          return !Lr.isZero() && (!!Lr.isUnit() || (0 === Lr.compareAbs(2) ? this.isEven() : this.mod(Lr).isZero()))
        }, Rr.prototype.isDivisibleBy = Sr.prototype.isDivisibleBy = kr.prototype.isDivisibleBy, kr.prototype.isPrime = function(tr) {
          var pr = ir(this);
          if (pr !== rr) return pr;
          var sr = this.abs(),
            Kr = sr.bitLength();
          if (Kr <= 64) return nr(sr, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var Cr = Math.log(2) * Kr.toJSNumber(), br = Math.ceil(!0 === tr ? 2 * Math.pow(Cr, 2) : Cr), kr = [], Sr = 0; Sr < br; Sr++) kr.push(Lr(Sr + 2));
          return nr(sr, kr)
        }, Rr.prototype.isPrime = Sr.prototype.isPrime = kr.prototype.isPrime, kr.prototype.isProbablePrime = function(tr, pr) {
          var sr = ir(this);
          if (sr !== rr) return sr;
          for (var Kr = this.abs(), Cr = tr === rr ? 5 : tr, br = [], kr = 0; kr < Cr; kr++) br.push(Lr.randBetween(2, Kr.minus(2), pr));
          return nr(Kr, br)
        }, Rr.prototype.isProbablePrime = Sr.prototype.isProbablePrime = kr.prototype.isProbablePrime, kr.prototype.modInv = function(rr) {
          for (var tr, pr, sr, Kr = Lr.zero, Cr = Lr.one, br = Vr(rr), kr = this.abs(); !kr.isZero();) tr = br.divide(kr), pr = Kr, sr = br, Kr = Cr, br = kr, Cr = pr.subtract(tr.multiply(Cr)), kr = sr.subtract(tr.multiply(kr));
          if (!br.isUnit()) throw new Error(this.toString() + " and " + rr.toString() + " are not co-prime");
          return -1 === Kr.compare(0) && (Kr = Kr.add(rr)), this.isNegative() ? Kr.ta() : Kr
        }, Rr.prototype.modInv = Sr.prototype.modInv = kr.prototype.modInv, kr.prototype.next = function() {
          var rr = this.value;
          return this.sign ? jr(rr, 1, this.sign) : new kr(wr(rr, 1), this.sign)
        }, Sr.prototype.next = function() {
          var rr = this.value;
          return rr + 1 < pr ? new Sr(rr + 1) : new kr(sr, !1)
        }, Rr.prototype.next = function() {
          return new Rr(this.value + BigInt(1))
        }, kr.prototype.prev = function() {
          var rr = this.value;
          return this.sign ? new kr(wr(rr, 1), !0) : jr(rr, 1, this.sign)
        }, Sr.prototype.prev = function() {
          var rr = this.value;
          return rr - 1 > -pr ? new Sr(rr - 1) : new kr(sr, !0)
        }, Rr.prototype.prev = function() {
          return new Rr(this.value - BigInt(1))
        };
        for (var Dr = [1]; 2 * Dr[Dr.length - 1] <= tr;) Dr.push(2 * Dr[Dr.length - 1]);
        var Tr = Dr.length,
          Jr = Dr[Tr - 1];

        function Wr(rr) {
          return Math.abs(rr) <= tr
        }

        function Pr(rr, tr, pr) {
          tr = Vr(tr);
          for (var sr = rr.isNegative(), Kr = tr.isNegative(), Cr = sr ? rr.not() : rr, br = Kr ? tr.not() : tr, kr = 0, Sr = 0, Rr = null, Nr = null, yr = []; !Cr.isZero() || !br.isZero();) kr = (Rr = Yr(Cr, Jr))[1].toJSNumber(), sr && (kr = Jr - 1 - kr), Sr = (Nr = Yr(br, Jr))[1].toJSNumber(), Kr && (Sr = Jr - 1 - Sr), Cr = Rr[0], br = Nr[0], yr.push(pr(kr, Sr));
          for (var qr = 0 !== pr(sr ? 1 : 0, Kr ? 1 : 0) ? Lr(-1) : Lr(0), Br = yr.length - 1; Br >= 0; Br -= 1) qr = qr.multiply(Jr).add(Lr(yr[Br]));
          return qr
        }
        kr.prototype.shiftLeft = function(rr) {
          var Lr = Vr(rr).toJSNumber();
          if (!Wr(Lr)) throw new Error(String(Lr) + " is too large for shifting.");
          if (Lr < 0) return this.shiftRight(-Lr);
          var tr = this;
          if (tr.isZero()) return tr;
          for (; Lr >= Tr;) tr = tr.multiply(Jr), Lr -= Tr - 1;
          return tr.multiply(Dr[Lr])
        }, Rr.prototype.shiftLeft = Sr.prototype.shiftLeft = kr.prototype.shiftLeft, kr.prototype.shiftRight = function(rr) {
          var Lr, tr = Vr(rr).toJSNumber();
          if (!Wr(tr)) throw new Error(String(tr) + " is too large for shifting.");
          if (tr < 0) return this.shiftLeft(-tr);
          for (var pr = this; tr >= Tr;) {
            if (pr.isZero() || pr.isNegative() && pr.isUnit()) return pr;
            pr = (Lr = Yr(pr, Jr))[1].isNegative() ? Lr[0].prev() : Lr[0], tr -= Tr - 1
          }
          return (Lr = Yr(pr, Dr[tr]))[1].isNegative() ? Lr[0].prev() : Lr[0]
        }, Rr.prototype.shiftRight = Sr.prototype.shiftRight = kr.prototype.shiftRight, kr.prototype.not = function() {
          return this.ta().prev()
        }, Rr.prototype.not = Sr.prototype.not = kr.prototype.not, kr.prototype.and = function(rr) {
          return Pr(this, rr, (function(rr, Lr) {
            return rr & Lr
          }))
        }, Rr.prototype.and = Sr.prototype.and = kr.prototype.and, kr.prototype.or = function(rr) {
          return Pr(this, rr, (function(rr, Lr) {
            return rr | Lr
          }))
        }, Rr.prototype.or = Sr.prototype.or = kr.prototype.or, kr.prototype.xor = function(rr) {
          return Pr(this, rr, (function(rr, Lr) {
            return rr ^ Lr
          }))
        }, Rr.prototype.xor = Sr.prototype.xor = kr.prototype.xor;
        var or = 1 << 30;

        function Or(rr) {
          var Lr = rr.value,
            pr = "number" === typeof Lr ? Lr | or : "bigint" === typeof Lr ? Lr | BigInt(or) : Lr[0] + Lr[1] * tr | 1073758208;
          return pr & -pr
        }

        function Ar(rr, tr) {
          if (tr.compareTo(rr) <= 0) {
            var pr = Ar(rr, tr.square(tr)),
              sr = pr.p,
              Kr = pr.e,
              Cr = sr.multiply(tr);
            return Cr.compareTo(rr) <= 0 ? {
              p: Cr,
              e: 2 * Kr + 1
            } : {
              p: sr,
              e: 2 * Kr
            }
          }
          return {
            p: Lr(1),
            e: 0
          }
        }

        function dr(rr, Lr) {
          return rr = Vr(rr), Lr = Vr(Lr), rr.greater(Lr) ? rr : Lr
        }

        function Ir(rr, Lr) {
          return rr = Vr(rr), Lr = Vr(Lr), rr.lesser(Lr) ? rr : Lr
        }

        function Xr(rr, Lr) {
          if (rr = Vr(rr).abs(), Lr = Vr(Lr).abs(), rr.equals(Lr)) return rr;
          if (rr.isZero()) return Lr;
          if (Lr.isZero()) return rr;
          for (var tr, pr, sr = br[1]; rr.isEven() && Lr.isEven();) tr = Ir(Or(rr), Or(Lr)), rr = rr.divide(tr), Lr = Lr.divide(tr), sr = sr.multiply(tr);
          for (; rr.isEven();) rr = rr.divide(Or(rr));
          do {
            for (; Lr.isEven();) Lr = Lr.divide(Or(Lr));
            rr.greater(Lr) && (pr = Lr, Lr = rr, rr = pr), Lr = Lr.subtract(rr)
          } while (!Lr.isZero());
          return sr.isUnit() ? rr : rr.multiply(sr)
        }
        kr.prototype.bitLength = function() {
          var rr = this;
          return rr.compareTo(Lr(0)) < 0 && (rr = rr.ta().subtract(Lr(1))), 0 === rr.compareTo(Lr(0)) ? Lr(0) : Lr(Ar(rr, Lr(2)).e).add(Lr(1))
        }, Rr.prototype.bitLength = Sr.prototype.bitLength = kr.prototype.bitLength;
        var Mr = function(rr, Lr, tr, pr) {
          tr = tr || Kr, rr = String(rr), pr || (rr = rr.toLowerCase(), tr = tr.toLowerCase());
          var sr, Cr = rr.length,
            br = Math.abs(Lr),
            kr = {};
          for (sr = 0; sr < tr.length; sr++) kr[tr[sr]] = sr;
          for (sr = 0; sr < Cr; sr++) {
            if ("-" !== (Nr = rr[sr]) && (Nr in kr && kr[Nr] >= br)) {
              if ("1" === Nr && 1 === br) continue;
              throw new Error(Nr + " is not a valid digit in base " + Lr + ".")
            }
          }
          Lr = Vr(Lr);
          var Sr = [],
            Rr = "-" === rr[0];
          for (sr = Rr ? 1 : 0; sr < rr.length; sr++) {
            var Nr;
            if ((Nr = rr[sr]) in kr) Sr.push(Vr(kr[Nr]));
            else {
              if ("<" !== Nr) throw new Error(Nr + " is not a valid character");
              var yr = sr;
              do {
                sr++
              } while (">" !== rr[sr] && sr < rr.length);
              Sr.push(Vr(rr.slice(yr + 1, sr)))
            }
          }
          return hr(Sr, Lr, Rr)
        };

        function hr(rr, Lr, tr) {
          var pr, sr = br[0],
            Kr = br[1];
          for (pr = rr.length - 1; pr >= 0; pr--) sr = sr.add(rr[pr].times(Kr)), Kr = Kr.times(Lr);
          return tr ? sr.ta() : sr
        }

        function mr(rr, tr) {
          if ((tr = Lr(tr)).isZero()) {
            if (rr.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (tr.equals(-1)) {
            if (rr.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (rr.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-rr.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var pr = Array.apply(null, Array(rr.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return pr.unshift([1]), {
              value: [].concat.apply([], pr),
              isNegative: !1
            }
          }
          var sr = !1;
          if (rr.isNegative() && tr.isPositive() && (sr = !0, rr = rr.abs()), tr.isUnit()) return rr.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(rr.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: sr
          };
          for (var Kr, Cr = [], br = rr; br.isNegative() || br.compareAbs(tr) >= 0;) {
            Kr = br.divmod(tr), br = Kr.quotient;
            var kr = Kr.remainder;
            kr.isNegative() && (kr = tr.minus(kr).abs(), br = br.next()), Cr.push(kr.toJSNumber())
          }
          return Cr.push(br.toJSNumber()), {
            value: Cr.reverse(),
            isNegative: sr
          }
        }

        function Gr(rr, Lr, tr) {
          var pr = mr(rr, Lr);
          return (pr.isNegative ? "-" : "") + pr.value.map((function(rr) {
            return function(rr, Lr) {
              return rr < (Lr = Lr || Kr).length ? Lr[rr] : "<" + rr + ">"
            }(rr, tr)
          })).join("")
        }

        function Qr(rr) {
          if (Nr(+rr)) {
            var Lr = +rr;
            if (Lr === er(Lr)) return Cr ? new Rr(BigInt(Lr)) : new Sr(Lr);
            throw new Error("Invalid integer: " + rr)
          }
          var tr = "-" === rr[0];
          tr && (rr = rr.slice(1));
          var pr = rr.split(/e/i);
          if (pr.length > 2) throw new Error("Invalid integer: " + pr.join("e"));
          if (2 === pr.length) {
            var sr = pr[1];
            if ("+" === sr[0] && (sr = sr.slice(1)), (sr = +sr) !== er(sr) || !Nr(sr)) throw new Error("Invalid integer: " + sr + " is not a valid exponent.");
            var Kr = pr[0],
              br = Kr.indexOf(".");
            if (br >= 0 && (sr -= Kr.length - br - 1, Kr = Kr.slice(0, br) + Kr.slice(br + 1)), sr < 0) throw new Error("Cannot include negative exponent part for integers");
            rr = Kr += new Array(sr + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(rr)) throw new Error("Invalid integer: " + rr);
          if (Cr) return new Rr(BigInt(tr ? "-" + rr : rr));
          for (var yr = [], qr = rr.length, ar = qr - 7; qr > 0;) yr.push(+rr.slice(ar, qr)), (ar -= 7) < 0 && (ar = 0), qr -= 7;
          return Br(yr), new kr(yr, tr)
        }

        function Vr(rr) {
          return "number" === typeof rr ? function(rr) {
            if (Cr) return new Rr(BigInt(rr));
            if (Nr(rr)) {
              if (rr !== er(rr)) throw new Error(rr + " is not an integer.");
              return new Sr(rr)
            }
            return Qr(rr.toString())
          }(rr) : "string" === typeof rr ? Qr(rr) : "bigint" === typeof rr ? new Rr(rr) : rr
        }
        kr.prototype.toArray = function(rr) {
          return mr(this, rr)
        }, Sr.prototype.toArray = function(rr) {
          return mr(this, rr)
        }, Rr.prototype.toArray = function(rr) {
          return mr(this, rr)
        }, kr.prototype.toString = function(Lr, tr) {
          if (Lr === rr && (Lr = 10), 10 !== Lr) return Gr(this, Lr, tr);
          for (var pr, sr = this.value, Kr = sr.length, Cr = String(sr[--Kr]); --Kr >= 0;) pr = String(sr[Kr]), Cr += "0000000".slice(pr.length) + pr;
          return (this.sign ? "-" : "") + Cr
        }, Sr.prototype.toString = function(Lr, tr) {
          return Lr === rr && (Lr = 10), 10 != Lr ? Gr(this, Lr, tr) : String(this.value)
        }, Rr.prototype.toString = Sr.prototype.toString, Rr.prototype.toJSON = kr.prototype.toJSON = Sr.prototype.toJSON = function() {
          return this.toString()
        }, kr.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, kr.prototype.toJSNumber = kr.prototype.valueOf, Sr.prototype.valueOf = function() {
          return this.value
        }, Sr.prototype.toJSNumber = Sr.prototype.valueOf, Rr.prototype.valueOf = Rr.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var zr = 0; zr < 1e3; zr++) br[zr] = Vr(zr), zr > 0 && (br[-zr] = Vr(-zr));
        return br.one = br[1], br.zero = br[0], br.minusOne = br[-1], br.max = dr, br.min = Ir, br.gcd = Xr, br.lcm = function(rr, Lr) {
          return rr = Vr(rr).abs(), Lr = Vr(Lr).abs(), rr.divide(Xr(rr, Lr)).multiply(Lr)
        }, br.isInstance = function(rr) {
          return rr instanceof kr || rr instanceof Sr || rr instanceof Rr
        }, br.randBetween = function(rr, Lr, pr) {
          rr = Vr(rr), Lr = Vr(Lr);
          var sr = pr || Math.random,
            Kr = Ir(rr, Lr),
            Cr = dr(rr, Lr).subtract(Kr).add(1);
          if (Cr.isSmall) return Kr.add(Math.floor(sr() * Cr));
          for (var kr = mr(Cr, tr).value, Sr = [], Rr = !0, Nr = 0; Nr < kr.length; Nr++) {
            var yr = Rr ? kr[Nr] : tr,
              qr = er(sr() * yr);
            Sr.push(qr), qr < yr && (Rr = !1)
          }
          return Kr.add(br.aN(Sr, tr, !1))
        }, br.aN = function(rr, Lr, tr) {
          return hr(rr.map(Vr), Vr(Lr || 10), tr)
        }, br
      }();
      rr.hasOwnProperty("exports") && (rr.exports = Lr)
    }(wt);
    var xt = Kr(wt.exports);

    function jt(rr, Lr, tr) {
      let pr = 0;
      for (let sr = 0; sr < tr; sr++) {
        const tr = rr[Lr + sr];
        if (void 0 === tr) break;
        pr += tr * 16 ** sr
      }
      return pr
    }

    function gt(rr) {
      const Lr = [];
      for (let tr = 0; tr < rr.length; tr++) {
        let pr = Number(rr[tr]);
        for (let rr = 0; pr || rr < Lr.length; rr++) pr += 10 * (Lr[rr] || 0), Lr[rr] = pr % 16, pr = (pr - Lr[rr]) / 16
      }
      return Lr
    }
    class ct {
      static fromString(rr) {
        return new ct(function(rr) {
          const Lr = gt(rr),
            tr = Array(4);
          for (let pr = 0; pr < 4; pr++) tr[3 - pr] = jt(Lr, 4 * pr, 4);
          return tr
        }(rr), rr)
      }
      static fromBit(rr) {
        const Lr = Array(4),
          tr = Math.floor(rr / 16);
        for (let pr = 0; pr < 4; pr++) Lr[3 - pr] = pr === tr ? 1 << rr - 16 * tr : 0;
        return new ct(Lr)
      }
      constructor(rr, Lr) {
        this.parts = rr, this.str = Lr
      }
      and(rr) {
        let {
          parts: Lr
        } = rr;
        return new ct(this.parts.map(((rr, tr) => rr & Lr[tr])))
      }
      or(rr) {
        let {
          parts: Lr
        } = rr;
        return new ct(this.parts.map(((rr, tr) => rr | Lr[tr])))
      }
      xor(rr) {
        let {
          parts: Lr
        } = rr;
        return new ct(this.parts.map(((rr, tr) => rr ^ Lr[tr])))
      }
      not() {
        return new ct(this.parts.map((rr => ~rr)))
      }
      equals(rr) {
        let {
          parts: Lr
        } = rr;
        return this.parts.every(((rr, tr) => rr === Lr[tr]))
      }
      toString() {
        if (null != this.str) return this.str;
        const rr = new Array(16);
        return this.parts.forEach(((Lr, tr) => {
          const pr = gt(Lr.toString());
          for (let sr = 0; sr < 4; sr++) rr[sr + 4 * tr] = pr[3 - sr] || 0
        })), this.str = xt.aN(rr, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const lt = function() {
      try {
        return BigInt, !0
      } catch (rr) {
        return !1
      }
    }();
    lt && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const ft = {},
      ut = lt ? function(rr) {
        return BigInt(rr)
      } : function(rr) {
        return rr instanceof ct ? rr : ("number" === typeof rr && (rr = rr.toString()), null != ft[rr] || (ft[rr] = ct.fromString(rr)), ft[rr])
      },
      Ht = ut(0),
      Et = lt ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht)
      } : function() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht).and(rr)
      },
      Yt = lt ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht)
      } : function() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht).or(rr)
      },
      Ft = lt ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht)
      } : function() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht).xor(rr)
      },
      it = lt ? function(rr, Lr) {
        return rr === Lr
      } : function(rr, Lr) {
        return null == rr || null == Lr ? rr == Lr : rr.equals(Lr)
      };
    var nt, Dt, Tt, Jt, Wt = {
      combine: function() {
        let rr = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Lr = 1; Lr < arguments.length; Lr++) rr = Yt(rr, Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr]);
        return rr
      },
      add: function(rr, Lr) {
        return Lr === Ht ? rr : Yt(rr, Lr)
      },
      remove: function(rr, Lr) {
        return Lr === Ht ? rr : Ft(rr, Et(rr, Lr))
      },
      filter: Et,
      invert: lt ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht).not()
      },
      has: function(rr, Lr) {
        return it(Et(rr, Lr), Lr)
      },
      hasAny: function(rr, Lr) {
        return !it(Et(rr, Lr), Ht)
      },
      equals: it,
      deserialize: ut,
      getFlag: lt ? function(rr) {
        return BigInt(1) << BigInt(rr)
      } : function(rr) {
        return ct.fromBit(rr)
      }
    };
    ! function(rr) {
      rr[rr.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", rr[rr.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", rr[rr.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", rr[rr.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", rr[rr.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", rr[rr.RATELIMITED = 4002] = "RATELIMITED", rr[rr.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", rr[rr.INVALID_VERSION = 4004] = "INVALID_VERSION", rr[rr.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(nt || (nt = {})),
    function(rr) {
      rr[rr.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", rr[rr.INVALID_COMMAND = 4002] = "INVALID_COMMAND", rr[rr.INVALID_EVENT = 4004] = "INVALID_EVENT", rr[rr.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(Dt || (Dt = {})),
    function(rr) {
      rr.LANDSCAPE = "landscape", rr.PORTRAIT = "portrait"
    }(Tt || (Tt = {})),
    function(rr) {
      rr.MOBILE = "mobile", rr.DESKTOP = "desktop"
    }(Jt || (Jt = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Wt.getFlag(0),
      ADMINISTRATOR: Wt.getFlag(3)
    });

    function Pt(rr) {
      return qt((Lr => {
        var tr;
        const [pr] = null !== (tr = Object.entries(rr).find((rr => {
          let [, tr] = rr;
          return tr === Lr
        }))) && void 0 !== tr ? tr : [];
        return null != Lr && void 0 === pr ? rr.UNHANDLED : Lr
      }), DL().or(TL()))
    }
    const ot = vt.object({
        image_url: vt.string()
      }),
      Ot = vt.object({
        mediaUrl: vt.string().max(1024)
      }),
      At = vt.object({
        access_token: vt.union([vt.string(), vt.null()]).optional()
      }),
      dt = vt.object({
        access_token: vt.string(),
        user: vt.object({
          username: vt.string(),
          discriminator: vt.string(),
          id: vt.string(),
          avatar: vt.union([vt.string(), vt.null()]).optional(),
          public_flags: vt.number(),
          global_name: vt.union([vt.string(), vt.null()]).optional()
        }),
        scopes: vt.array(function(rr) {
          const Lr = FL().transform((Lr => {
            const tr = rr.safeParse(Lr);
            return tr.success ? tr.data : rr._def.defaultValue()
          }));
          return Lr.overlayType = rr, Lr
        }(vt.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(vt.literal(-1)).default(-1))),
        expires: vt.string(),
        application: vt.object({
          description: vt.string(),
          icon: vt.union([vt.string(), vt.null()]).optional(),
          id: vt.string(),
          rpc_origins: vt.array(vt.string()).optional(),
          name: vt.string()
        })
      }),
      It = vt.object({
        participants: vt.array(vt.object({
          id: vt.string(),
          username: vt.string(),
          global_name: vt.union([vt.string(), vt.null()]).optional(),
          discriminator: vt.string(),
          avatar: vt.union([vt.string(), vt.null()]).optional(),
          flags: vt.number(),
          bot: vt.boolean(),
          avatar_decoration_data: vt.union([vt.object({
            asset: vt.string(),
            skuId: vt.string().optional()
          }), vt.null()]).optional(),
          premium_type: vt.union([vt.number(), vt.null()]).optional(),
          nickname: vt.string().optional()
        }))
      });
    var Xt;
    ! function(rr) {
      rr.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", rr.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", rr.AUTHENTICATE = "AUTHENTICATE", rr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Xt || (Xt = {}));
    const Mt = vt.object({}).optional().nullable(),
      ht = vt.void(),
      mt = {
        [Xt.INITIATE_IMAGE_UPLOAD]: {
          request: ht,
          response: ot
        },
        [Xt.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Ot,
          response: Mt
        },
        [Xt.AUTHENTICATE]: {
          request: At,
          response: dt
        },
        [Xt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: ht,
          response: It
        }
      },
      Gt = "DISPATCH";
    var Qt;
    ! function(rr) {
      rr.AUTHORIZE = "AUTHORIZE", rr.AUTHENTICATE = "AUTHENTICATE", rr.GET_GUILDS = "GET_GUILDS", rr.GET_GUILD = "GET_GUILD", rr.GET_CHANNEL = "GET_CHANNEL", rr.GET_CHANNELS = "GET_CHANNELS", rr.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", rr.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", rr.SUBSCRIBE = "SUBSCRIBE", rr.UNSUBSCRIBE = "UNSUBSCRIBE", rr.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", rr.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", rr.SET_ACTIVITY = "SET_ACTIVITY", rr.GET_SKUS = "GET_SKUS", rr.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", rr.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", rr.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", rr.START_PURCHASE = "START_PURCHASE", rr.SET_CONFIG = "SET_CONFIG", rr.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", rr.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", rr.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", rr.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", rr.CAPTURE_LOG = "CAPTURE_LOG", rr.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", rr.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", rr.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", rr.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", rr.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", rr.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", rr.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Qt || (Qt = {}));
    const Vt = GL({
        cmd: DL(),
        data: XL(),
        evt: dL(),
        nonce: DL()
      }).passthrough(),
      zt = (Pt(Object.assign(Object.assign({}, dt.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), GL({
        id: DL(),
        username: DL(),
        discriminator: DL(),
        global_name: DL().optional().nullable(),
        avatar: DL().optional().nullable(),
        avatar_decoration_data: GL({
          asset: DL(),
          sku_id: DL().optional()
        }).nullable(),
        bot: PL(),
        flags: TL().optional().nullable(),
        premium_type: TL().optional().nullable()
      })),
      Ut = GL({
        user: zt,
        nick: DL().optional().nullable(),
        roles: mL(DL()),
        joined_at: DL(),
        deaf: PL(),
        mute: PL()
      }),
      rp = GL({
        id: DL(),
        name: DL().optional().nullable(),
        roles: mL(DL()).optional().nullable(),
        user: zt.optional().nullable(),
        require_colons: PL().optional().nullable(),
        managed: PL().optional().nullable(),
        animated: PL().optional().nullable(),
        available: PL().optional().nullable()
      }),
      Lp = GL({
        mute: PL(),
        deaf: PL(),
        self_mute: PL(),
        self_deaf: PL(),
        suppress: PL()
      }),
      tp = GL({
        mute: PL(),
        nick: DL(),
        user: zt,
        voice_state: Lp,
        volume: TL()
      }),
      pp = Pt({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      sp = GL({
        name: DL(),
        type: TL(),
        url: DL().optional().nullable(),
        created_at: TL().optional().nullable(),
        timestamps: GL({
          start: TL(),
          end: TL()
        }).partial().optional().nullable(),
        application_id: DL().optional().nullable(),
        details: DL().optional().nullable(),
        state: DL().optional().nullable(),
        emoji: rp.optional().nullable(),
        party: GL({
          id: DL().optional().nullable(),
          size: mL(TL()).optional().nullable()
        }).optional().nullable(),
        assets: GL({
          large_image: DL().nullable(),
          large_text: DL().nullable(),
          small_image: DL().nullable(),
          small_text: DL().nullable()
        }).partial().optional().nullable(),
        secrets: GL({
          join: DL(),
          match: DL()
        }).partial().optional().nullable(),
        instance: PL().optional().nullable(),
        flags: TL().optional().nullable()
      }),
      Kp = GL({
        id: DL(),
        type: Pt({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: DL(),
        deny: DL()
      }),
      Cp = {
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
      bp = GL({
        id: DL(),
        type: Pt(Cp),
        guild_id: DL().optional().nullable(),
        position: TL().optional().nullable(),
        permission_overwrites: mL(Kp).optional().nullable(),
        name: DL().optional().nullable(),
        topic: DL().optional().nullable(),
        nsfw: PL().optional().nullable(),
        last_message_id: DL().optional().nullable(),
        bitrate: TL().optional().nullable(),
        user_limit: TL().optional().nullable(),
        rate_limit_per_user: TL().optional().nullable(),
        recipients: mL(zt).optional().nullable(),
        icon: DL().optional().nullable(),
        owner_id: DL().optional().nullable(),
        application_id: DL().optional().nullable(),
        parent_id: DL().optional().nullable(),
        last_pin_timestamp: DL().optional().nullable()
      }),
      kp = GL({
        user: zt,
        guild_id: DL(),
        status: pp,
        activities: mL(sp),
        client_status: GL({
          desktop: pp,
          mobile: pp,
          web: pp
        }).partial()
      }),
      Sp = GL({
        id: DL(),
        name: DL(),
        color: TL(),
        hoist: PL(),
        position: TL(),
        permissions: DL(),
        managed: PL(),
        mentionable: PL()
      }),
      Rp = (GL({
        id: DL(),
        name: DL(),
        owner_id: DL(),
        icon: DL().nullable(),
        icon_hash: DL().optional().nullable(),
        splash: DL().nullable(),
        discovery_splash: DL().nullable(),
        owner: PL().optional().nullable(),
        permissions: DL().optional().nullable(),
        region: DL(),
        afk_channel_id: DL().nullable(),
        afk_timeout: TL(),
        widget_enabled: PL().optional().nullable(),
        widget_channel_id: DL().optional().nullable(),
        verification_level: TL(),
        default_message_notifications: TL(),
        explicit_content_filter: TL(),
        roles: mL(Sp),
        emojis: mL(rp),
        features: mL(DL()),
        mfa_level: TL(),
        application_id: DL().nullable(),
        system_channel_id: DL().nullable(),
        system_channel_flags: TL(),
        rules_channel_id: DL().nullable(),
        joined_at: DL().optional().nullable(),
        large: PL().optional().nullable(),
        unavailable: PL().optional().nullable(),
        member_count: TL().optional().nullable(),
        voice_states: mL(Lp).optional().nullable(),
        members: mL(Ut).optional().nullable(),
        channels: mL(bp).optional().nullable(),
        presences: mL(kp).optional().nullable(),
        max_presences: TL().optional().nullable(),
        max_members: TL().optional().nullable(),
        vanity_url_code: DL().nullable(),
        description: DL().nullable(),
        banner: DL().nullable(),
        premium_tier: TL(),
        premium_subscription_count: TL().optional().nullable(),
        preferred_locale: DL(),
        public_updates_channel_id: DL().nullable(),
        max_video_channel_users: TL().optional().nullable(),
        approximate_member_count: TL().optional().nullable(),
        approximate_presence_count: TL().optional().nullable()
      }), GL({
        id: DL(),
        guild_id: DL(),
        type: TL(),
        name: DL()
      })),
      Np = GL({
        id: DL(),
        filename: DL(),
        size: TL(),
        url: DL(),
        proxy_url: DL(),
        height: TL().optional().nullable(),
        width: TL().optional().nullable()
      }),
      yp = GL({
        text: DL(),
        icon_url: DL().optional().nullable(),
        proxy_icon_url: DL().optional().nullable()
      }),
      qp = GL({
        url: DL().optional().nullable(),
        proxy_url: DL().optional().nullable(),
        height: TL().optional().nullable(),
        width: TL().optional().nullable()
      }),
      Bp = qp.omit({
        proxy_url: !0
      }),
      ap = GL({
        name: DL().optional().nullable(),
        url: DL().optional().nullable()
      }),
      ep = GL({
        name: DL().optional().nullable(),
        url: DL().optional().nullable(),
        icon_url: DL().optional().nullable(),
        proxy_icon_url: DL().optional().nullable()
      }),
      Zp = GL({
        name: DL(),
        value: DL(),
        inline: PL()
      }),
      vp = GL({
        title: DL().optional().nullable(),
        type: DL().optional().nullable(),
        description: DL().optional().nullable(),
        url: DL().optional().nullable(),
        timestamp: DL().optional().nullable(),
        color: TL().optional().nullable(),
        footer: yp.optional().nullable(),
        image: qp.optional().nullable(),
        thumbnail: qp.optional().nullable(),
        video: Bp.optional().nullable(),
        provider: ap.optional().nullable(),
        author: ep.optional().nullable(),
        fields: mL(Zp).optional().nullable()
      }),
      wp = GL({
        count: TL(),
        me: PL(),
        emoji: rp
      }),
      xp = GL({
        type: TL(),
        party_id: DL().optional().nullable()
      }),
      jp = GL({
        id: DL(),
        cover_image: DL().optional().nullable(),
        description: DL(),
        icon: DL().optional().nullable(),
        name: DL()
      }),
      gp = GL({
        message_id: DL().optional().nullable(),
        channel_id: DL().optional().nullable(),
        guild_id: DL().optional().nullable()
      }),
      cp = GL({
        id: DL(),
        channel_id: DL(),
        guild_id: DL().optional().nullable(),
        author: zt.optional().nullable(),
        member: Ut.optional().nullable(),
        content: DL(),
        timestamp: DL(),
        edited_timestamp: DL().optional().nullable(),
        tts: PL(),
        mention_everyone: PL(),
        mentions: mL(zt),
        mention_roles: mL(DL()),
        mention_channels: mL(Rp),
        attachments: mL(Np),
        embeds: mL(vp),
        reactions: mL(wp).optional().nullable(),
        nonce: VL([DL(), TL()]).optional().nullable(),
        pinned: PL(),
        webhook_id: DL().optional().nullable(),
        type: TL(),
        activity: xp.optional().nullable(),
        application: jp.optional().nullable(),
        message_reference: gp.optional().nullable(),
        flags: TL().optional().nullable(),
        stickers: mL(XL()).optional().nullable(),
        referenced_message: XL().optional().nullable()
      }),
      lp = GL({
        id: DL(),
        name: DL()
      }),
      fp = GL({
        type: Pt({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: TL(),
        name: DL()
      }),
      Hp = GL({
        type: Pt({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: PL(),
        threshold: TL(),
        shortcut: mL(fp),
        delay: TL()
      }),
      Ep = GL({
        device_id: DL(),
        volume: TL(),
        available_devices: mL(lp)
      }),
      Yp = (GL({
        type: Pt({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: DL(),
        vendor: GL({
          name: DL(),
          url: DL()
        }),
        model: GL({
          name: DL(),
          url: DL()
        }),
        related: mL(DL()),
        echo_cancellation: PL().optional().nullable(),
        noise_suppression: PL().optional().nullable(),
        automatic_gain_control: PL().optional().nullable(),
        hardware_mute: PL().optional().nullable()
      }), GL({
        id: DL(),
        name: DL(),
        type: Pt({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: GL({
          amount: TL(),
          currency: DL()
        }),
        application_id: DL(),
        flags: TL(),
        release_date: DL().nullable()
      })),
      Fp = GL({
        id: DL(),
        sku_id: DL(),
        application_id: DL(),
        user_id: DL(),
        gift_code_flags: TL(),
        type: Pt({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: DL().optional().nullable(),
        branches: mL(DL()).optional().nullable(),
        starts_at: DL().optional().nullable(),
        ends_at: DL().optional().nullable(),
        parent_id: DL().optional().nullable(),
        consumed: PL().optional().nullable(),
        deleted: PL().optional().nullable(),
        gift_code_batch_id: DL().optional().nullable()
      }),
      ip = (Pt({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Pt({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      np = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Dp = (Pt(np), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Tp = (Pt(Dp), "ERROR");
    var Jp;
    ! function(rr) {
      rr.READY = "READY", rr.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", rr.SPEAKING_START = "SPEAKING_START", rr.SPEAKING_STOP = "SPEAKING_STOP", rr.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", rr.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", rr.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", rr.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", rr.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", rr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(Jp || (Jp = {}));
    const Wp = Vt.extend({
        evt: kt(Jp),
        nonce: DL().nullable(),
        cmd: Ct(Gt),
        data: GL({}).passthrough()
      }),
      Pp = Vt.extend({
        evt: Ct(Tp),
        data: GL({
          code: TL(),
          message: DL().optional()
        }).passthrough(),
        cmd: kt(Qt),
        nonce: DL().nullable()
      }),
      op = Wp.extend({
        evt: DL()
      }),
      Op = VL([Wp, op, Pp]);
    const Ap = {
      [Jp.READY]: {
        payload: Wp.extend({
          evt: Ct(Jp.READY),
          data: GL({
            v: TL(),
            config: GL({
              cdn_host: DL().optional(),
              api_endpoint: DL(),
              environment: DL()
            }),
            user: GL({
              id: DL(),
              username: DL(),
              discriminator: DL(),
              avatar: DL().optional()
            }).optional()
          })
        })
      },
      [Jp.VOICE_STATE_UPDATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.VOICE_STATE_UPDATE),
          data: tp
        }),
        subscribeArgs: GL({
          channel_id: DL()
        })
      },
      [Jp.SPEAKING_START]: {
        payload: Wp.extend({
          evt: Ct(Jp.SPEAKING_START),
          data: GL({
            lobby_id: DL().optional(),
            channel_id: DL().optional(),
            user_id: DL()
          })
        }),
        subscribeArgs: GL({
          lobby_id: DL().nullable().optional(),
          channel_id: DL().nullable().optional()
        })
      },
      [Jp.SPEAKING_STOP]: {
        payload: Wp.extend({
          evt: Ct(Jp.SPEAKING_STOP),
          data: GL({
            lobby_id: DL().optional(),
            channel_id: DL().optional(),
            user_id: DL()
          })
        }),
        subscribeArgs: GL({
          lobby_id: DL().nullable().optional(),
          channel_id: DL().nullable().optional()
        })
      },
      [Jp.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: GL({
            layout_mode: Pt(Dp)
          })
        })
      },
      [Jp.ORIENTATION_UPDATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.ORIENTATION_UPDATE),
          data: GL({
            screen_orientation: Pt(np),
            orientation: kt(Tt)
          })
        })
      },
      [Jp.CURRENT_USER_UPDATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.CURRENT_USER_UPDATE),
          data: zt
        })
      },
      [Jp.ENTITLEMENT_CREATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.ENTITLEMENT_CREATE),
          data: GL({
            entitlement: Fp
          })
        })
      },
      [Jp.THERMAL_STATE_UPDATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.THERMAL_STATE_UPDATE),
          data: GL({
            thermal_state: ip
          })
        })
      },
      [Jp.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Wp.extend({
          evt: Ct(Jp.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: GL({
            participants: It.shape.participants
          })
        })
      }
    };
    const dp = GL({}).nullable(),
      Ip = GL({
        code: DL()
      }),
      Xp = GL({
        guilds: mL(GL({
          id: DL(),
          name: DL()
        }))
      }),
      Mp = GL({
        id: DL(),
        name: DL(),
        icon_url: DL().optional(),
        members: mL(Ut)
      }),
      hp = GL({
        id: DL(),
        type: Pt(Cp),
        guild_id: DL().optional().nullable(),
        name: DL().optional().nullable(),
        topic: DL().optional().nullable(),
        bitrate: TL().optional().nullable(),
        user_limit: TL().optional().nullable(),
        position: TL().optional().nullable(),
        voice_states: mL(tp),
        messages: mL(cp)
      }),
      mp = GL({
        channels: mL(bp)
      }),
      Gp = (hp.nullable(), hp.nullable()),
      Qp = hp.nullable(),
      Vp = (GL({
        input: Ep,
        output: Ep,
        mode: Hp,
        automatic_gain_control: PL(),
        echo_cancellation: PL(),
        noise_suppression: PL(),
        qos: PL(),
        silence_warning: PL(),
        deaf: PL(),
        mute: PL()
      }), GL({
        evt: DL()
      })),
      zp = GL({
        shortcut: fp
      }),
      Up = sp,
      rs = GL({
        skus: mL(Yp)
      }),
      Ls = GL({
        entitlements: mL(Fp)
      }),
      ts = mL(Fp).nullable(),
      ps = GL({
        use_interactive_pip: PL()
      }),
      ss = GL({
        locale: DL()
      }),
      Ks = GL({
        enabled: PL()
      }),
      Cs = GL({
        permissions: WL().or(DL())
      }),
      bs = GL({
        iosKeyboardResizesView: Nt(PL())
      }),
      ks = Vt.extend({
        cmd: kt(Qt),
        evt: dL()
      });

    function Ss(rr) {
      let {
        cmd: Lr,
        data: tr
      } = rr;
      switch (Lr) {
        case Qt.AUTHORIZE:
          return Ip.parse(tr);
        case Qt.CAPTURE_SHORTCUT:
          return zp.parse(tr);
        case Qt.ENCOURAGE_HW_ACCELERATION:
          return Ks.parse(tr);
        case Qt.GET_CHANNEL:
          return hp.parse(tr);
        case Qt.GET_CHANNELS:
          return mp.parse(tr);
        case Qt.GET_CHANNEL_PERMISSIONS:
          return Cs.parse(tr);
        case Qt.GET_GUILD:
          return Mp.parse(tr);
        case Qt.GET_GUILDS:
          return Xp.parse(tr);
        case Qt.GET_PLATFORM_BEHAVIORS:
          return bs.parse(tr);
        case Qt.GET_CHANNEL:
          return hp.parse(tr);
        case Qt.SELECT_TEXT_CHANNEL:
          return Qp.parse(tr);
        case Qt.SELECT_VOICE_CHANNEL:
          return Gp.parse(tr);
        case Qt.SET_ACTIVITY:
          return Up.parse(tr);
        case Qt.GET_SKUS_EMBEDDED:
          return rs.parse(tr);
        case Qt.GET_ENTITLEMENTS_EMBEDDED:
          return Ls.parse(tr);
        case Qt.SET_CONFIG:
          return ps.parse(tr);
        case Qt.START_PURCHASE:
          return ts.parse(tr);
        case Qt.SUBSCRIBE:
        case Qt.UNSUBSCRIBE:
          return Vp.parse(tr);
        case Qt.USER_SETTINGS_GET_LOCALE:
          return ss.parse(tr);
        case Qt.OPEN_EXTERNAL_LINK:
        case Qt.SET_ORIENTATION_LOCK_STATE:
        case Qt.SET_CERTIFIED_DEVICES:
        case Qt.SEND_ANALYTICS_EVENT:
        case Qt.OPEN_INVITE_DIALOG:
        case Qt.CAPTURE_LOG:
        case Qt.GET_SKUS:
        case Qt.GET_ENTITLEMENTS:
          return dp.parse(tr);
        case Qt.AUTHENTICATE:
        case Qt.INITIATE_IMAGE_UPLOAD:
        case Qt.OPEN_SHARE_MOMENT_DIALOG:
        case Qt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: rr
          } = mt[Lr];
          return rr.parse(tr);
        default:
          ! function(rr, Lr) {
            throw Lr
          }(0, new Error(`Unrecognized command ${Lr}`))
      }
    }
    GL({
      frame_id: DL(),
      platform: kt(Jt).optional().nullable()
    }), GL({
      v: Ct(1),
      encoding: Ct("json").optional(),
      client_id: DL(),
      frame_id: DL()
    });
    const Rs = GL({
        code: TL(),
        message: DL().optional()
      }),
      Ns = GL({
        evt: DL().nullable(),
        nonce: DL().nullable(),
        data: XL().nullable(),
        cmd: DL()
      }).passthrough();

    function ys(rr) {
      const Lr = Ns.parse(rr);
      return null != Lr.evt ? Lr.evt === Tp ? Pp.parse(Lr) : function(rr) {
        const Lr = rr.evt;
        if (!(Lr in Jp)) throw new Error(`Unrecognized event type ${rr.evt}`);
        return Ap[Lr].payload.parse(rr)
      }(Op.parse(Lr)) : function(rr) {
        return Object.assign(Object.assign({}, rr), {
          data: Ss(rr)
        })
      }(ks.passthrough().parse(Lr))
    }

    function qs(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const sr = Vt.extend({
        cmd: Ct(Lr),
        data: tr
      });
      return async tr => {
        const Kr = await rr({
          cmd: Lr,
          args: tr,
          transfer: pr(tr)
        });
        return sr.parse(Kr).data
      }
    }

    function Bs(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const tr = mt[rr].response,
        pr = Vt.extend({
          cmd: Ct(rr),
          data: tr
        });
      return tr => async sr => {
        const Kr = await tr({
          cmd: rr,
          args: sr,
          transfer: Lr(sr)
        });
        return pr.parse(Kr).data
      }
    }
    const as = Bs(Xt.AUTHENTICATE),
      es = rr => qs(rr, Qt.AUTHORIZE, Ip),
      Zs = rr => qs(rr, Qt.CAPTURE_LOG, dp),
      vs = rr => qs(rr, Qt.ENCOURAGE_HW_ACCELERATION, Ks),
      ws = rr => qs(rr, Qt.GET_ENTITLEMENTS_EMBEDDED, Ls),
      xs = rr => qs(rr, Qt.GET_SKUS_EMBEDDED, rs),
      gs = rr => qs(rr, Qt.GET_CHANNEL_PERMISSIONS, Cs),
      cs = rr => qs(rr, Qt.GET_PLATFORM_BEHAVIORS, bs),
      ls = rr => qs(rr, Qt.OPEN_EXTERNAL_LINK, dp),
      fs = rr => qs(rr, Qt.OPEN_INVITE_DIALOG, dp),
      us = Bs(Xt.OPEN_SHARE_MOMENT_DIALOG);
    sp.iq({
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
      type: sp.shape.type.optional(),
      instance: sp.shape.instance.optional()
    }).nullable();
    const Hs = rr => qs(rr, Qt.SET_ACTIVITY, Up),
      Es = rr => qs(rr, Qt.SET_CONFIG, ps);
    const Ys = rr => ({
        lock_state: rr.lock_state,
        picture_in_picture_lock_state: rr.picture_in_picture_lock_state
      }),
      Fs = rr => function(rr) {
        let {
          sendCommand: Lr,
          cmd: tr,
          response: pr,
          fallbackTransform: sr,
          transferTransform: Kr = () => {}
        } = rr;
        const Cr = Vt.extend({
          cmd: Ct(tr),
          data: pr
        });
        return async rr => {
          try {
            const pr = await Lr({
              cmd: tr,
              args: rr,
              transfer: Kr(rr)
            });
            return Cr.parse(pr).data
          } catch (pr) {
            if (pr.code === Dt.INVALID_PAYLOAD) {
              const pr = sr(rr),
                br = await Lr({
                  cmd: tr,
                  args: pr,
                  transfer: Kr(pr)
                });
              return Cr.parse(br).data
            }
            throw pr
          }
        }
      }({
        sendCommand: rr,
        cmd: Qt.SET_ORIENTATION_LOCK_STATE,
        response: dp,
        fallbackTransform: Ys
      }),
      is = rr => qs(rr, Qt.START_PURCHASE, ts),
      ns = rr => qs(rr, Qt.USER_SETTINGS_GET_LOCALE, ss),
      Ds = Bs(Xt.INITIATE_IMAGE_UPLOAD),
      Ts = rr => qs(rr, Qt.GET_CHANNEL, hp),
      Ws = Bs(Xt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var Ps = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function os(rr) {
      return "string" === typeof rr && Ps.test(rr)
    }
    for (var Os = [], As = 0; As < 256; ++As) Os.push((As + 256).toString(16).substr(1));

    function ds(rr) {
      var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = (Os[rr[Lr + 0]] + Os[rr[Lr + 1]] + Os[rr[Lr + 2]] + Os[rr[Lr + 3]] + "-" + Os[rr[Lr + 4]] + Os[rr[Lr + 5]] + "-" + Os[rr[Lr + 6]] + Os[rr[Lr + 7]] + "-" + Os[rr[Lr + 8]] + Os[rr[Lr + 9]] + "-" + Os[rr[Lr + 10]] + Os[rr[Lr + 11]] + Os[rr[Lr + 12]] + Os[rr[Lr + 13]] + Os[rr[Lr + 14]] + Os[rr[Lr + 15]]).toLowerCase();
      if (!os(tr)) throw TypeError("Stringified UUID is invalid");
      return tr
    }
    var Is;

    function Xs(rr, Lr, tr) {
      function pr(rr, pr, sr, Kr) {
        if ("string" === typeof rr && (rr = function(rr) {
            rr = unescape(encodeURIComponent(rr));
            for (var Lr = [], tr = 0; tr < rr.length; ++tr) Lr.push(rr.charCodeAt(tr));
            return Lr
          }(rr)), "string" === typeof pr && (pr = function(rr) {
            if (!os(rr)) throw TypeError("Invalid UUID");
            var Lr, tr = new Uint8Array(16);
            return tr[0] = (Lr = parseInt(rr.slice(0, 8), 16)) >>> 24, tr[1] = Lr >>> 16 & 255, tr[2] = Lr >>> 8 & 255, tr[3] = 255 & Lr, tr[4] = (Lr = parseInt(rr.slice(9, 13), 16)) >>> 8, tr[5] = 255 & Lr, tr[6] = (Lr = parseInt(rr.slice(14, 18), 16)) >>> 8, tr[7] = 255 & Lr, tr[8] = (Lr = parseInt(rr.slice(19, 23), 16)) >>> 8, tr[9] = 255 & Lr, tr[10] = (Lr = parseInt(rr.slice(24, 36), 16)) / 1099511627776 & 255, tr[11] = Lr / 4294967296 & 255, tr[12] = Lr >>> 24 & 255, tr[13] = Lr >>> 16 & 255, tr[14] = Lr >>> 8 & 255, tr[15] = 255 & Lr, tr
          }(pr)), 16 !== pr.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var Cr = new Uint8Array(16 + rr.length);
        if (Cr.set(pr), Cr.set(rr, pr.length), (Cr = tr(Cr))[6] = 15 & Cr[6] | Lr, Cr[8] = 63 & Cr[8] | 128, sr) {
          Kr = Kr || 0;
          for (var br = 0; br < 16; ++br) sr[Kr + br] = Cr[br];
          return sr
        }
        return ds(Cr)
      }
      try {
        pr.name = rr
      } catch (sr) {}
      return pr.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", pr.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", pr
    }

    function Ms(rr) {
      return 14 + (rr + 64 >>> 9 << 4) + 1
    }

    function hs(rr, Lr) {
      var tr = (65535 & rr) + (65535 & Lr);
      return (rr >> 16) + (Lr >> 16) + (tr >> 16) << 16 | 65535 & tr
    }

    function ms(rr, Lr, tr, pr, sr, Kr) {
      return hs((Cr = hs(hs(Lr, rr), hs(pr, Kr))) << (br = sr) | Cr >>> 32 - br, tr);
      var Cr, br
    }

    function Gs(rr, Lr, tr, pr, sr, Kr, Cr) {
      return ms(Lr & tr | ~Lr & pr, rr, Lr, sr, Kr, Cr)
    }

    function Qs(rr, Lr, tr, pr, sr, Kr, Cr) {
      return ms(Lr & pr | tr & ~pr, rr, Lr, sr, Kr, Cr)
    }

    function Vs(rr, Lr, tr, pr, sr, Kr, Cr) {
      return ms(Lr ^ tr ^ pr, rr, Lr, sr, Kr, Cr)
    }

    function zs(rr, Lr, tr, pr, sr, Kr, Cr) {
      return ms(tr ^ (Lr | ~pr), rr, Lr, sr, Kr, Cr)
    }
    Xs("v3", 48, (function(rr) {
      if ("string" === typeof rr) {
        var Lr = unescape(encodeURIComponent(rr));
        rr = new Uint8Array(Lr.length);
        for (var tr = 0; tr < Lr.length; ++tr) rr[tr] = Lr.charCodeAt(tr)
      }
      return function(rr) {
        for (var Lr = [], tr = 32 * rr.length, pr = "0123456789abcdef", sr = 0; sr < tr; sr += 8) {
          var Kr = rr[sr >> 5] >>> sr % 32 & 255,
            Cr = parseInt(pr.charAt(Kr >>> 4 & 15) + pr.charAt(15 & Kr), 16);
          Lr.push(Cr)
        }
        return Lr
      }(function(rr, Lr) {
        rr[Lr >> 5] |= 128 << Lr % 32, rr[Ms(Lr) - 1] = Lr;
        for (var tr = 1732584193, pr = -271733879, sr = -1732584194, Kr = 271733878, Cr = 0; Cr < rr.length; Cr += 16) {
          var br = tr,
            kr = pr,
            Sr = sr,
            Rr = Kr;
          tr = Gs(tr, pr, sr, Kr, rr[Cr], 7, -680876936), Kr = Gs(Kr, tr, pr, sr, rr[Cr + 1], 12, -389564586), sr = Gs(sr, Kr, tr, pr, rr[Cr + 2], 17, 606105819), pr = Gs(pr, sr, Kr, tr, rr[Cr + 3], 22, -1044525330), tr = Gs(tr, pr, sr, Kr, rr[Cr + 4], 7, -176418897), Kr = Gs(Kr, tr, pr, sr, rr[Cr + 5], 12, 1200080426), sr = Gs(sr, Kr, tr, pr, rr[Cr + 6], 17, -1473231341), pr = Gs(pr, sr, Kr, tr, rr[Cr + 7], 22, -45705983), tr = Gs(tr, pr, sr, Kr, rr[Cr + 8], 7, 1770035416), Kr = Gs(Kr, tr, pr, sr, rr[Cr + 9], 12, -1958414417), sr = Gs(sr, Kr, tr, pr, rr[Cr + 10], 17, -42063), pr = Gs(pr, sr, Kr, tr, rr[Cr + 11], 22, -1990404162), tr = Gs(tr, pr, sr, Kr, rr[Cr + 12], 7, 1804603682), Kr = Gs(Kr, tr, pr, sr, rr[Cr + 13], 12, -40341101), sr = Gs(sr, Kr, tr, pr, rr[Cr + 14], 17, -1502002290), tr = Qs(tr, pr = Gs(pr, sr, Kr, tr, rr[Cr + 15], 22, 1236535329), sr, Kr, rr[Cr + 1], 5, -165796510), Kr = Qs(Kr, tr, pr, sr, rr[Cr + 6], 9, -1069501632), sr = Qs(sr, Kr, tr, pr, rr[Cr + 11], 14, 643717713), pr = Qs(pr, sr, Kr, tr, rr[Cr], 20, -373897302), tr = Qs(tr, pr, sr, Kr, rr[Cr + 5], 5, -701558691), Kr = Qs(Kr, tr, pr, sr, rr[Cr + 10], 9, 38016083), sr = Qs(sr, Kr, tr, pr, rr[Cr + 15], 14, -660478335), pr = Qs(pr, sr, Kr, tr, rr[Cr + 4], 20, -405537848), tr = Qs(tr, pr, sr, Kr, rr[Cr + 9], 5, 568446438), Kr = Qs(Kr, tr, pr, sr, rr[Cr + 14], 9, -1019803690), sr = Qs(sr, Kr, tr, pr, rr[Cr + 3], 14, -187363961), pr = Qs(pr, sr, Kr, tr, rr[Cr + 8], 20, 1163531501), tr = Qs(tr, pr, sr, Kr, rr[Cr + 13], 5, -1444681467), Kr = Qs(Kr, tr, pr, sr, rr[Cr + 2], 9, -51403784), sr = Qs(sr, Kr, tr, pr, rr[Cr + 7], 14, 1735328473), tr = Vs(tr, pr = Qs(pr, sr, Kr, tr, rr[Cr + 12], 20, -1926607734), sr, Kr, rr[Cr + 5], 4, -378558), Kr = Vs(Kr, tr, pr, sr, rr[Cr + 8], 11, -2022574463), sr = Vs(sr, Kr, tr, pr, rr[Cr + 11], 16, 1839030562), pr = Vs(pr, sr, Kr, tr, rr[Cr + 14], 23, -35309556), tr = Vs(tr, pr, sr, Kr, rr[Cr + 1], 4, -1530992060), Kr = Vs(Kr, tr, pr, sr, rr[Cr + 4], 11, 1272893353), sr = Vs(sr, Kr, tr, pr, rr[Cr + 7], 16, -155497632), pr = Vs(pr, sr, Kr, tr, rr[Cr + 10], 23, -1094730640), tr = Vs(tr, pr, sr, Kr, rr[Cr + 13], 4, 681279174), Kr = Vs(Kr, tr, pr, sr, rr[Cr], 11, -358537222), sr = Vs(sr, Kr, tr, pr, rr[Cr + 3], 16, -722521979), pr = Vs(pr, sr, Kr, tr, rr[Cr + 6], 23, 76029189), tr = Vs(tr, pr, sr, Kr, rr[Cr + 9], 4, -640364487), Kr = Vs(Kr, tr, pr, sr, rr[Cr + 12], 11, -421815835), sr = Vs(sr, Kr, tr, pr, rr[Cr + 15], 16, 530742520), tr = zs(tr, pr = Vs(pr, sr, Kr, tr, rr[Cr + 2], 23, -995338651), sr, Kr, rr[Cr], 6, -198630844), Kr = zs(Kr, tr, pr, sr, rr[Cr + 7], 10, 1126891415), sr = zs(sr, Kr, tr, pr, rr[Cr + 14], 15, -1416354905), pr = zs(pr, sr, Kr, tr, rr[Cr + 5], 21, -57434055), tr = zs(tr, pr, sr, Kr, rr[Cr + 12], 6, 1700485571), Kr = zs(Kr, tr, pr, sr, rr[Cr + 3], 10, -1894986606), sr = zs(sr, Kr, tr, pr, rr[Cr + 10], 15, -1051523), pr = zs(pr, sr, Kr, tr, rr[Cr + 1], 21, -2054922799), tr = zs(tr, pr, sr, Kr, rr[Cr + 8], 6, 1873313359), Kr = zs(Kr, tr, pr, sr, rr[Cr + 15], 10, -30611744), sr = zs(sr, Kr, tr, pr, rr[Cr + 6], 15, -1560198380), pr = zs(pr, sr, Kr, tr, rr[Cr + 13], 21, 1309151649), tr = zs(tr, pr, sr, Kr, rr[Cr + 4], 6, -145523070), Kr = zs(Kr, tr, pr, sr, rr[Cr + 11], 10, -1120210379), sr = zs(sr, Kr, tr, pr, rr[Cr + 2], 15, 718787259), pr = zs(pr, sr, Kr, tr, rr[Cr + 9], 21, -343485551), tr = hs(tr, br), pr = hs(pr, kr), sr = hs(sr, Sr), Kr = hs(Kr, Rr)
        }
        return [tr, pr, sr, Kr]
      }(function(rr) {
        if (0 === rr.length) return [];
        for (var Lr = 8 * rr.length, tr = new Uint32Array(Ms(Lr)), pr = 0; pr < Lr; pr += 8) tr[pr >> 5] |= (255 & rr[pr / 8]) << pr % 32;
        return tr
      }(rr), 8 * rr.length))
    }));
    var Us = new Uint8Array(16);

    function rK() {
      if (!Is && !(Is = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return Is(Us)
    }

    function LK(rr, Lr, tr) {
      var pr = (rr = rr || {}).random || (rr.rng || rK)();
      if (pr[6] = 15 & pr[6] | 64, pr[8] = 63 & pr[8] | 128, Lr) {
        tr = tr || 0;
        for (var sr = 0; sr < 16; ++sr) Lr[tr + sr] = pr[sr];
        return Lr
      }
      return ds(pr)
    }

    function tK(rr, Lr, tr, pr) {
      switch (rr) {
        case 0:
          return Lr & tr ^ ~Lr & pr;
        case 1:
        case 3:
          return Lr ^ tr ^ pr;
        case 2:
          return Lr & tr ^ Lr & pr ^ tr & pr
      }
    }

    function pK(rr, Lr) {
      return rr << Lr | rr >>> 32 - Lr
    }
    Xs("v5", 80, (function(rr) {
      var Lr = [1518500249, 1859775393, 2400959708, 3395469782],
        tr = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof rr) {
        var pr = unescape(encodeURIComponent(rr));
        rr = [];
        for (var sr = 0; sr < pr.length; ++sr) rr.push(pr.charCodeAt(sr))
      } else Array.isArray(rr) || (rr = Array.prototype.slice.call(rr));
      rr.push(128);
      for (var Kr = rr.length / 4 + 2, Cr = Math.ceil(Kr / 16), br = new Array(Cr), kr = 0; kr < Cr; ++kr) {
        for (var Sr = new Uint32Array(16), Rr = 0; Rr < 16; ++Rr) Sr[Rr] = rr[64 * kr + 4 * Rr] << 24 | rr[64 * kr + 4 * Rr + 1] << 16 | rr[64 * kr + 4 * Rr + 2] << 8 | rr[64 * kr + 4 * Rr + 3];
        br[kr] = Sr
      }
      br[Cr - 1][14] = 8 * (rr.length - 1) / Math.pow(2, 32), br[Cr - 1][14] = Math.floor(br[Cr - 1][14]), br[Cr - 1][15] = 8 * (rr.length - 1) & 4294967295;
      for (var Nr = 0; Nr < Cr; ++Nr) {
        for (var yr = new Uint32Array(80), qr = 0; qr < 16; ++qr) yr[qr] = br[Nr][qr];
        for (var Br = 16; Br < 80; ++Br) yr[Br] = pK(yr[Br - 3] ^ yr[Br - 8] ^ yr[Br - 14] ^ yr[Br - 16], 1);
        for (var ar = tr[0], er = tr[1], Zr = tr[2], vr = tr[3], wr = tr[4], xr = 0; xr < 80; ++xr) {
          var jr = Math.floor(xr / 20),
            gr = pK(ar, 5) + tK(jr, er, Zr, vr) + wr + Lr[jr] + yr[xr] >>> 0;
          wr = vr, vr = Zr, Zr = pK(er, 30) >>> 0, er = ar, ar = gr
        }
        tr[0] = tr[0] + ar >>> 0, tr[1] = tr[1] + er >>> 0, tr[2] = tr[2] + Zr >>> 0, tr[3] = tr[3] + vr >>> 0, tr[4] = tr[4] + wr >>> 0
      }
      return [tr[0] >> 24 & 255, tr[0] >> 16 & 255, tr[0] >> 8 & 255, 255 & tr[0], tr[1] >> 24 & 255, tr[1] >> 16 & 255, tr[1] >> 8 & 255, 255 & tr[1], tr[2] >> 24 & 255, tr[2] >> 16 & 255, tr[2] >> 8 & 255, 255 & tr[2], tr[3] >> 24 & 255, tr[3] >> 16 & 255, tr[3] >> 8 & 255, 255 & tr[3], tr[4] >> 24 & 255, tr[4] >> 16 & 255, tr[4] >> 8 & 255, 255 & tr[4]]
    }));
    class sK extends Error {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Lr), this.code = rr, this.message = Lr, this.name = "Discord SDK Error"
      }
    }
    const KK = ["log", "warn", "debug", "info", "error"];
    var CK;
    ! function(rr) {
      rr[rr.HANDSHAKE = 0] = "HANDSHAKE", rr[rr.FRAME = 1] = "FRAME", rr[rr.CLOSE = 2] = "CLOSE", rr[rr.HELLO = 3] = "HELLO"
    }(CK || (CK = {}));
    const bK = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class kK {
      getTransfer(rr) {
        var Lr;
        switch (rr.cmd) {
          case Qt.SUBSCRIBE:
          case Qt.UNSUBSCRIBE:
            return;
          default:
            return null !== (Lr = rr.transfer) && void 0 !== Lr ? Lr : void 0
        }
      }
      constructor(rr, Lr) {
        var tr;
        if (this.eventBus = new Sr, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = rr => {
            var Lr;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const tr = LK();
            null === (Lr = this.source) || void 0 === Lr || Lr.postMessage([CK.FRAME, Object.assign(Object.assign({}, rr), {
              nonce: tr
            })], this.sourceOrigin, this.getTransfer(rr));
            return new Promise(((rr, Lr) => {
              this.pendingCommands.set(tr, {
                resolve: rr,
                reject: Lr
              })
            }))
          }, this.commands = (tr = this.sendCommand, {
            authenticate: as(tr),
            authorize: es(tr),
            captureLog: Zs(tr),
            encourageHardwareAcceleration: vs(tr),
            getChannel: Ts(tr),
            getChannelPermissions: gs(tr),
            getEntitlements: ws(tr),
            getPlatformBehaviors: cs(tr),
            getSkus: xs(tr),
            openExternalLink: ls(tr),
            openInviteDialog: fs(tr),
            openShareMomentDialog: us(tr),
            setActivity: Hs(tr),
            setConfig: Es(tr),
            setOrientationLockState: Fs(tr),
            startPurchase: is(tr),
            userSettingsGetLocale: ns(tr),
            initiateImageUpload: Ds(tr),
            getInstanceConnectedParticipants: Ws(tr)
          }), this.handleMessage = rr => {
            if (!bK.has(rr.origin)) return;
            const Lr = rr.data;
            if (!Array.isArray(Lr)) return;
            const [tr, pr] = Lr;
            switch (tr) {
              case CK.HELLO:
                return;
              case CK.CLOSE:
                return this.handleClose(pr);
              case CK.HANDSHAKE:
                return this.handleHandshake();
              case CK.FRAME:
                return this.handleFrame(pr);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = rr, this.configuration = null !== Lr && void 0 !== Lr ? Lr : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = Jt.DESKTOP, this.guildId = null, void(this.channelId = null);
        const pr = new URLSearchParams(this._getSearch()),
          sr = pr.get("frame_id");
        if (!sr) throw new Error("frame_id query param is not defined");
        this.frameId = sr;
        const Kr = pr.get("instance_id");
        if (!Kr) throw new Error("instance_id query param is not defined");
        this.instanceId = Kr;
        const Cr = pr.get("platform");
        if (!Cr) throw new Error("platform query param is not defined");
        if (Cr !== Jt.DESKTOP && Cr !== Jt.MOBILE) throw new Error(`Invalid query param "platform" of "${Cr}". Valid values are "${Jt.DESKTOP}" or "${Jt.MOBILE}"`);
        this.platform = Cr, this.guildId = pr.get("guild_id"), this.channelId = pr.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var rr;
          return [null !== (rr = window.parent.opener) && void 0 !== rr ? rr : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(rr, Lr) {
        var tr;
        window.removeEventListener("message", this.handleMessage);
        const pr = LK();
        null === (tr = this.source) || void 0 === tr || tr.postMessage([CK.CLOSE, {
          code: rr,
          message: Lr,
          nonce: pr
        }], this.sourceOrigin)
      }
      async subscribe(rr, Lr) {
        for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
        const [Kr] = pr, Cr = this.eventBus.listenerCount(rr), br = this.eventBus.on(rr, Lr);
        return Object.values(Jp).includes(rr) && rr !== Jp.READY && 0 === Cr && await this.sendCommand({
          cmd: Qt.SUBSCRIBE,
          args: Kr,
          evt: rr
        }), br
      }
      async unsubscribe(rr, Lr) {
        for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
        const [Kr] = pr;
        return rr !== Jp.READY && 1 === this.eventBus.listenerCount(rr) && await this.sendCommand({
          cmd: Qt.UNSUBSCRIBE,
          evt: rr,
          args: Kr
        }), this.eventBus.off(rr, Lr)
      }
      async ready() {
        this.isReady || await new Promise((rr => {
          this.eventBus.once(Jp.READY, rr)
        }))
      }
      handshake() {
        var rr;
        null === (rr = this.source) || void 0 === rr || rr.postMessage([CK.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Jp.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const rr = (rr, Lr) => {
          this.commands.captureLog({
            level: rr,
            message: Lr
          })
        };
        KK.forEach((Lr => {
          ! function(rr, Lr, tr) {
            const pr = rr[Lr],
              sr = rr;
            pr && (rr[Lr] = function() {
              const rr = [].slice.call(arguments),
                Kr = "" + rr.join(" ");
              tr(Lr, Kr), pr.apply(sr, rr)
            })
          }(console, Lr, rr)
        }))
      }
      handleClose(rr) {
        Rs.parse(rr)
      }
      handleHandshake() {}
      handleFrame(rr) {
        var Lr, tr;
        let pr;
        try {
          pr = ys(rr)
        } catch (sr) {
          return console.error("Failed to parse", rr), void console.error(sr)
        }
        if ("DISPATCH" === pr.cmd) this.eventBus.emit(pr.evt, pr.data);
        else {
          if (pr.evt === Tp) {
            if (null != pr.nonce) return null === (Lr = this.pendingCommands.get(pr.nonce)) || void 0 === Lr || Lr.reject(pr.data), void this.pendingCommands.delete(pr.nonce);
            this.eventBus.emit("error", new sK(pr.data.code, pr.data.message))
          }
          if (null == pr.nonce) return void console.error("Missing nonce", rr);
          null === (tr = this.pendingCommands.get(pr.nonce)) || void 0 === tr || tr.resolve(pr), this.pendingCommands.delete(pr.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var SK, RK = 1e9,
      NK = !0,
      yK = "[DecimalError] ",
      qK = yK + "Invalid argument: ",
      BK = yK + "Exponent out of range: ",
      aK = Math.floor,
      eK = Math.pow,
      ZK = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      vK = 1e7,
      wK = 9007199254740991,
      xK = aK(1286742750677284.5),
      jK = {};

    function gK(rr, Lr) {
      var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr = rr.constructor,
        Nr = Rr.precision;
      if (!rr.s || !Lr.s) return Lr.s || (Lr = new Rr(rr)), NK ? nK(Lr, Nr) : Lr;
      if (kr = rr.d, Sr = Lr.d, Cr = rr.e, sr = Lr.e, kr = kr.slice(), Kr = Cr - sr) {
        for (Kr < 0 ? (pr = kr, Kr = -Kr, br = Sr.length) : (pr = Sr, sr = Cr, br = kr.length), Kr > (br = (Cr = Math.ceil(Nr / 7)) > br ? Cr + 1 : br + 1) && (Kr = br, pr.length = 1), pr.reverse(); Kr--;) pr.push(0);
        pr.reverse()
      }
      for ((br = kr.length) - (Kr = Sr.length) < 0 && (Kr = br, pr = Sr, Sr = kr, kr = pr), tr = 0; Kr;) tr = (kr[--Kr] = kr[Kr] + Sr[Kr] + tr) / vK | 0, kr[Kr] %= vK;
      for (tr && (kr.unshift(tr), ++sr), br = kr.length; 0 == kr[--br];) kr.pop();
      return Lr.d = kr, Lr.e = sr, NK ? nK(Lr, Nr) : Lr
    }

    function cK(rr, Lr, tr) {
      if (rr !== ~~rr || rr < Lr || rr > tr) throw Error(qK + rr)
    }

    function lK(rr) {
      var Lr, tr, pr, sr = rr.length - 1,
        Kr = "",
        Cr = rr[0];
      if (sr > 0) {
        for (Kr += Cr, Lr = 1; Lr < sr; Lr++)(tr = 7 - (pr = rr[Lr] + "").length) && (Kr += YK(tr)), Kr += pr;
        (tr = 7 - (pr = (Cr = rr[Lr]) + "").length) && (Kr += YK(tr))
      } else if (0 === Cr) return "0";
      for (; Cr % 10 === 0;) Cr /= 10;
      return Kr + Cr
    }
    jK.absoluteValue = jK.abs = function() {
      var rr = new this.constructor(this);
      return rr.s && (rr.s = 1), rr
    }, jK.comparedTo = jK.cmp = function(rr) {
      var Lr, tr, pr, sr, Kr = this;
      if (rr = new Kr.constructor(rr), Kr.s !== rr.s) return Kr.s || -rr.s;
      if (Kr.e !== rr.e) return Kr.e > rr.e ^ Kr.s < 0 ? 1 : -1;
      for (Lr = 0, tr = (pr = Kr.d.length) < (sr = rr.d.length) ? pr : sr; Lr < tr; ++Lr)
        if (Kr.d[Lr] !== rr.d[Lr]) return Kr.d[Lr] > rr.d[Lr] ^ Kr.s < 0 ? 1 : -1;
      return pr === sr ? 0 : pr > sr ^ Kr.s < 0 ? 1 : -1
    }, jK.decimalPlaces = jK.dp = function() {
      var rr = this,
        Lr = rr.d.length - 1,
        tr = 7 * (Lr - rr.e);
      if (Lr = rr.d[Lr])
        for (; Lr % 10 == 0; Lr /= 10) tr--;
      return tr < 0 ? 0 : tr
    }, jK.dividedBy = jK.div = function(rr) {
      return fK(this, new this.constructor(rr))
    }, jK.dividedToIntegerBy = jK.idiv = function(rr) {
      var Lr = this.constructor;
      return nK(fK(this, new Lr(rr), 0, 1), Lr.precision)
    }, jK.equals = jK.eq = function(rr) {
      return !this.cmp(rr)
    }, jK.exponent = function() {
      return HK(this)
    }, jK.greaterThan = jK.gt = function(rr) {
      return this.cmp(rr) > 0
    }, jK.greaterThanOrEqualTo = jK.gte = function(rr) {
      return this.cmp(rr) >= 0
    }, jK.isInteger = jK.isint = function() {
      return this.e > this.d.length - 2
    }, jK.isNegative = jK.isneg = function() {
      return this.s < 0
    }, jK.isPositive = jK.ispos = function() {
      return this.s > 0
    }, jK.isZero = function() {
      return 0 === this.s
    }, jK.lessThan = jK.lt = function(rr) {
      return this.cmp(rr) < 0
    }, jK.lessThanOrEqualTo = jK.lte = function(rr) {
      return this.cmp(rr) < 1
    }, jK.logarithm = jK.log = function(rr) {
      var Lr, tr = this,
        pr = tr.constructor,
        sr = pr.precision,
        Kr = sr + 5;
      if (void 0 === rr) rr = new pr(10);
      else if ((rr = new pr(rr)).s < 1 || rr.eq(SK)) throw Error(yK + "NaN");
      if (tr.s < 1) throw Error(yK + (tr.s ? "NaN" : "-Infinity"));
      return tr.eq(SK) ? new pr(0) : (NK = !1, Lr = fK(FK(tr, Kr), FK(rr, Kr), Kr), NK = !0, nK(Lr, sr))
    }, jK.minus = jK.sub = function(rr) {
      var Lr = this;
      return rr = new Lr.constructor(rr), Lr.s == rr.s ? DK(Lr, rr) : gK(Lr, (rr.s = -rr.s, rr))
    }, jK.modulo = jK.mod = function(rr) {
      var Lr, tr = this,
        pr = tr.constructor,
        sr = pr.precision;
      if (!(rr = new pr(rr)).s) throw Error(yK + "NaN");
      return tr.s ? (NK = !1, Lr = fK(tr, rr, 0, 1).times(rr), NK = !0, tr.minus(Lr)) : nK(new pr(tr), sr)
    }, jK.naturalExponential = jK.exp = function() {
      return uK(this)
    }, jK.naturalLogarithm = jK.ln = function() {
      return FK(this)
    }, jK.negated = jK.neg = function() {
      var rr = new this.constructor(this);
      return rr.s = -rr.s || 0, rr
    }, jK.plus = jK.add = function(rr) {
      var Lr = this;
      return rr = new Lr.constructor(rr), Lr.s == rr.s ? gK(Lr, rr) : DK(Lr, (rr.s = -rr.s, rr))
    }, jK.precision = jK.sd = function(rr) {
      var Lr, tr, pr, sr = this;
      if (void 0 !== rr && rr !== !!rr && 1 !== rr && 0 !== rr) throw Error(qK + rr);
      if (Lr = HK(sr) + 1, tr = 7 * (pr = sr.d.length - 1) + 1, pr = sr.d[pr]) {
        for (; pr % 10 == 0; pr /= 10) tr--;
        for (pr = sr.d[0]; pr >= 10; pr /= 10) tr++
      }
      return rr && Lr > tr ? Lr : tr
    }, jK.squareRoot = jK.sqrt = function() {
      var rr, Lr, tr, pr, sr, Kr, Cr, br = this,
        kr = br.constructor;
      if (br.s < 1) {
        if (!br.s) return new kr(0);
        throw Error(yK + "NaN")
      }
      for (rr = HK(br), NK = !1, 0 == (sr = Math.sqrt(+br)) || sr == 1 / 0 ? (((Lr = lK(br.d)).length + rr) % 2 == 0 && (Lr += "0"), sr = Math.sqrt(Lr), rr = aK((rr + 1) / 2) - (rr < 0 || rr % 2), pr = new kr(Lr = sr == 1 / 0 ? "1e" + rr : (Lr = sr.toExponential()).slice(0, Lr.indexOf("e") + 1) + rr)) : pr = new kr(sr.toString()), sr = Cr = (tr = kr.precision) + 3;;)
        if (pr = (Kr = pr).plus(fK(br, Kr, Cr + 2)).times(.5), lK(Kr.d).slice(0, Cr) === (Lr = lK(pr.d)).slice(0, Cr)) {
          if (Lr = Lr.slice(Cr - 3, Cr + 1), sr == Cr && "4999" == Lr) {
            if (nK(Kr, tr + 1, 0), Kr.times(Kr).eq(br)) {
              pr = Kr;
              break
            }
          } else if ("9999" != Lr) break;
          Cr += 4
        } return NK = !0, nK(pr, tr)
    }, jK.times = jK.mul = function(rr) {
      var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr = this,
        Nr = Rr.constructor,
        yr = Rr.d,
        qr = (rr = new Nr(rr)).d;
      if (!Rr.s || !rr.s) return new Nr(0);
      for (rr.s *= Rr.s, tr = Rr.e + rr.e, (kr = yr.length) < (Sr = qr.length) && (Kr = yr, yr = qr, qr = Kr, Cr = kr, kr = Sr, Sr = Cr), Kr = [], pr = Cr = kr + Sr; pr--;) Kr.push(0);
      for (pr = Sr; --pr >= 0;) {
        for (Lr = 0, sr = kr + pr; sr > pr;) br = Kr[sr] + qr[pr] * yr[sr - pr - 1] + Lr, Kr[sr--] = br % vK | 0, Lr = br / vK | 0;
        Kr[sr] = (Kr[sr] + Lr) % vK | 0
      }
      for (; !Kr[--Cr];) Kr.pop();
      return Lr ? ++tr : Kr.shift(), rr.d = Kr, rr.e = tr, NK ? nK(rr, Nr.precision) : rr
    }, jK.toDecimalPlaces = jK.todp = function(rr, Lr) {
      var tr = this,
        pr = tr.constructor;
      return tr = new pr(tr), void 0 === rr ? tr : (cK(rr, 0, RK), void 0 === Lr ? Lr = pr.rounding : cK(Lr, 0, 8), nK(tr, rr + HK(tr) + 1, Lr))
    }, jK.toExponential = function(rr, Lr) {
      var tr, pr = this,
        sr = pr.constructor;
      return void 0 === rr ? tr = TK(pr, !0) : (cK(rr, 0, RK), void 0 === Lr ? Lr = sr.rounding : cK(Lr, 0, 8), tr = TK(pr = nK(new sr(pr), rr + 1, Lr), !0, rr + 1)), tr
    }, jK.toFixed = function(rr, Lr) {
      var tr, pr, sr = this,
        Kr = sr.constructor;
      return void 0 === rr ? TK(sr) : (cK(rr, 0, RK), void 0 === Lr ? Lr = Kr.rounding : cK(Lr, 0, 8), tr = TK((pr = nK(new Kr(sr), rr + HK(sr) + 1, Lr)).abs(), !1, rr + HK(pr) + 1), sr.isneg() && !sr.isZero() ? "-" + tr : tr)
    }, jK.toInteger = jK.toint = function() {
      var rr = this,
        Lr = rr.constructor;
      return nK(new Lr(rr), HK(rr) + 1, Lr.rounding)
    }, jK.toNumber = function() {
      return +this
    }, jK.toPower = jK.pow = function(rr) {
      var Lr, tr, pr, sr, Kr, Cr, br = this,
        kr = br.constructor,
        Sr = +(rr = new kr(rr));
      if (!rr.s) return new kr(SK);
      if (!(br = new kr(br)).s) {
        if (rr.s < 1) throw Error(yK + "Infinity");
        return br
      }
      if (br.eq(SK)) return br;
      if (pr = kr.precision, rr.eq(SK)) return nK(br, pr);
      if (Cr = (Lr = rr.e) >= (tr = rr.d.length - 1), Kr = br.s, Cr) {
        if ((tr = Sr < 0 ? -Sr : Sr) <= wK) {
          for (sr = new kr(SK), Lr = Math.ceil(pr / 7 + 4), NK = !1; tr % 2 && JK((sr = sr.times(br)).d, Lr), 0 !== (tr = aK(tr / 2));) JK((br = br.times(br)).d, Lr);
          return NK = !0, rr.s < 0 ? new kr(SK).div(sr) : nK(sr, pr)
        }
      } else if (Kr < 0) throw Error(yK + "NaN");
      return Kr = Kr < 0 && 1 & rr.d[Math.max(Lr, tr)] ? -1 : 1, br.s = 1, NK = !1, sr = rr.times(FK(br, pr + 12)), NK = !0, (sr = uK(sr)).s = Kr, sr
    }, jK.toPrecision = function(rr, Lr) {
      var tr, pr, sr = this,
        Kr = sr.constructor;
      return void 0 === rr ? pr = TK(sr, (tr = HK(sr)) <= Kr.toExpNeg || tr >= Kr.toExpPos) : (cK(rr, 1, RK), void 0 === Lr ? Lr = Kr.rounding : cK(Lr, 0, 8), pr = TK(sr = nK(new Kr(sr), rr, Lr), rr <= (tr = HK(sr)) || tr <= Kr.toExpNeg, rr)), pr
    }, jK.toSignificantDigits = jK.tosd = function(rr, Lr) {
      var tr = this.constructor;
      return void 0 === rr ? (rr = tr.precision, Lr = tr.rounding) : (cK(rr, 1, RK), void 0 === Lr ? Lr = tr.rounding : cK(Lr, 0, 8)), nK(new tr(this), rr, Lr)
    }, jK.toString = jK.valueOf = jK.val = jK.toJSON = jK[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var rr = this,
        Lr = HK(rr),
        tr = rr.constructor;
      return TK(rr, Lr <= tr.toExpNeg || Lr >= tr.toExpPos)
    };
    var fK = function() {
      function rr(rr, Lr) {
        var tr, pr = 0,
          sr = rr.length;
        for (rr = rr.slice(); sr--;) tr = rr[sr] * Lr + pr, rr[sr] = tr % vK | 0, pr = tr / vK | 0;
        return pr && rr.unshift(pr), rr
      }

      function Lr(rr, Lr, tr, pr) {
        var sr, Kr;
        if (tr != pr) Kr = tr > pr ? 1 : -1;
        else
          for (sr = Kr = 0; sr < tr; sr++)
            if (rr[sr] != Lr[sr]) {
              Kr = rr[sr] > Lr[sr] ? 1 : -1;
              break
            } return Kr
      }

      function tr(rr, Lr, tr) {
        for (var pr = 0; tr--;) rr[tr] -= pr, pr = rr[tr] < Lr[tr] ? 1 : 0, rr[tr] = pr * vK + rr[tr] - Lr[tr];
        for (; !rr[0] && rr.length > 1;) rr.shift()
      }
      return function(pr, sr, Kr, Cr) {
        var br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr = pr.constructor,
          ur = pr.s == sr.s ? 1 : -1,
          Hr = pr.d,
          Er = sr.d;
        if (!pr.s) return new fr(pr);
        if (!sr.s) throw Error(yK + "Division by zero");
        for (kr = pr.e - sr.e, cr = Er.length, jr = Hr.length, Br = (qr = new fr(ur)).d = [], Sr = 0; Er[Sr] == (Hr[Sr] || 0);) ++Sr;
        if (Er[Sr] > (Hr[Sr] || 0) && --kr, (vr = null == Kr ? Kr = fr.precision : Cr ? Kr + (HK(pr) - HK(sr)) + 1 : Kr) < 0) return new fr(0);
        if (vr = vr / 7 + 2 | 0, Sr = 0, 1 == cr)
          for (Rr = 0, Er = Er[0], vr++;
            (Sr < jr || Rr) && vr--; Sr++) wr = Rr * vK + (Hr[Sr] || 0), Br[Sr] = wr / Er | 0, Rr = wr % Er | 0;
        else {
          for ((Rr = vK / (Er[0] + 1) | 0) > 1 && (Er = rr(Er, Rr), Hr = rr(Hr, Rr), cr = Er.length, jr = Hr.length), xr = cr, er = (ar = Hr.slice(0, cr)).length; er < cr;) ar[er++] = 0;
          (lr = Er.slice()).unshift(0), gr = Er[0], Er[1] >= vK / 2 && ++gr;
          do {
            Rr = 0, (br = Lr(Er, ar, cr, er)) < 0 ? (Zr = ar[0], cr != er && (Zr = Zr * vK + (ar[1] || 0)), (Rr = Zr / gr | 0) > 1 ? (Rr >= vK && (Rr = vK - 1), 1 == (br = Lr(Nr = rr(Er, Rr), ar, yr = Nr.length, er = ar.length)) && (Rr--, tr(Nr, cr < yr ? lr : Er, yr))) : (0 == Rr && (br = Rr = 1), Nr = Er.slice()), (yr = Nr.length) < er && Nr.unshift(0), tr(ar, Nr, er), -1 == br && (br = Lr(Er, ar, cr, er = ar.length)) < 1 && (Rr++, tr(ar, cr < er ? lr : Er, er)), er = ar.length) : 0 === br && (Rr++, ar = [0]), Br[Sr++] = Rr, br && ar[0] ? ar[er++] = Hr[xr] || 0 : (ar = [Hr[xr]], er = 1)
          } while ((xr++ < jr || void 0 !== ar[0]) && vr--)
        }
        return Br[0] || Br.shift(), qr.e = kr, nK(qr, Cr ? Kr + HK(qr) + 1 : Kr)
      }
    }();

    function uK(rr, Lr) {
      var tr, pr, sr, Kr, Cr, br = 0,
        kr = 0,
        Sr = rr.constructor,
        Rr = Sr.precision;
      if (HK(rr) > 16) throw Error(BK + HK(rr));
      if (!rr.s) return new Sr(SK);
      for (null == Lr ? (NK = !1, Cr = Rr) : Cr = Lr, Kr = new Sr(.03125); rr.abs().gte(.1);) rr = rr.times(Kr), kr += 5;
      for (Cr += Math.log(eK(2, kr)) / Math.LN10 * 2 + 5 | 0, tr = pr = sr = new Sr(SK), Sr.precision = Cr;;) {
        if (pr = nK(pr.times(rr), Cr), tr = tr.times(++br), lK((Kr = sr.plus(fK(pr, tr, Cr))).d).slice(0, Cr) === lK(sr.d).slice(0, Cr)) {
          for (; kr--;) sr = nK(sr.times(sr), Cr);
          return Sr.precision = Rr, null == Lr ? (NK = !0, nK(sr, Rr)) : sr
        }
        sr = Kr
      }
    }

    function HK(rr) {
      for (var Lr = 7 * rr.e, tr = rr.d[0]; tr >= 10; tr /= 10) Lr++;
      return Lr
    }

    function EK(rr, Lr, tr) {
      if (Lr > rr.LN10.sd()) throw NK = !0, tr && (rr.precision = tr), Error(yK + "LN10 precision limit exceeded");
      return nK(new rr(rr.LN10), Lr)
    }

    function YK(rr) {
      for (var Lr = ""; rr--;) Lr += "0";
      return Lr
    }

    function FK(rr, Lr) {
      var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr = 1,
        yr = rr,
        qr = yr.d,
        Br = yr.constructor,
        ar = Br.precision;
      if (yr.s < 1) throw Error(yK + (yr.s ? "NaN" : "-Infinity"));
      if (yr.eq(SK)) return new Br(0);
      if (null == Lr ? (NK = !1, Sr = ar) : Sr = Lr, yr.eq(10)) return null == Lr && (NK = !0), EK(Br, Sr);
      if (Sr += 10, Br.precision = Sr, pr = (tr = lK(qr)).charAt(0), Kr = HK(yr), !(Math.abs(Kr) < 15e14)) return kr = EK(Br, Sr + 2, ar).times(Kr + ""), yr = FK(new Br(pr + "." + tr.slice(1)), Sr - 10).plus(kr), Br.precision = ar, null == Lr ? (NK = !0, nK(yr, ar)) : yr;
      for (; pr < 7 && 1 != pr || 1 == pr && tr.charAt(1) > 3;) pr = (tr = lK((yr = yr.times(rr)).d)).charAt(0), Nr++;
      for (Kr = HK(yr), pr > 1 ? (yr = new Br("0." + tr), Kr++) : yr = new Br(pr + "." + tr.slice(1)), br = Cr = yr = fK(yr.minus(SK), yr.plus(SK), Sr), Rr = nK(yr.times(yr), Sr), sr = 3;;) {
        if (Cr = nK(Cr.times(Rr), Sr), lK((kr = br.plus(fK(Cr, new Br(sr), Sr))).d).slice(0, Sr) === lK(br.d).slice(0, Sr)) return br = br.times(2), 0 !== Kr && (br = br.plus(EK(Br, Sr + 2, ar).times(Kr + ""))), br = fK(br, new Br(Nr), Sr), Br.precision = ar, null == Lr ? (NK = !0, nK(br, ar)) : br;
        br = kr, sr += 2
      }
    }

    function iK(rr, Lr) {
      var tr, pr, sr;
      for ((tr = Lr.indexOf(".")) > -1 && (Lr = Lr.replace(".", "")), (pr = Lr.search(/e/i)) > 0 ? (tr < 0 && (tr = pr), tr += +Lr.slice(pr + 1), Lr = Lr.substring(0, pr)) : tr < 0 && (tr = Lr.length), pr = 0; 48 === Lr.charCodeAt(pr);) ++pr;
      for (sr = Lr.length; 48 === Lr.charCodeAt(sr - 1);) --sr;
      if (Lr = Lr.slice(pr, sr)) {
        if (sr -= pr, tr = tr - pr - 1, rr.e = aK(tr / 7), rr.d = [], pr = (tr + 1) % 7, tr < 0 && (pr += 7), pr < sr) {
          for (pr && rr.d.push(+Lr.slice(0, pr)), sr -= 7; pr < sr;) rr.d.push(+Lr.slice(pr, pr += 7));
          pr = 7 - (Lr = Lr.slice(pr)).length
        } else pr -= sr;
        for (; pr--;) Lr += "0";
        if (rr.d.push(+Lr), NK && (rr.e > xK || rr.e < -xK)) throw Error(BK + tr)
      } else rr.s = 0, rr.e = 0, rr.d = [0];
      return rr
    }

    function nK(rr, Lr, tr) {
      var pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr = rr.d;
      for (Cr = 1, Kr = Nr[0]; Kr >= 10; Kr /= 10) Cr++;
      if ((pr = Lr - Cr) < 0) pr += 7, sr = Lr, Sr = Nr[Rr = 0];
      else {
        if ((Rr = Math.ceil((pr + 1) / 7)) >= (Kr = Nr.length)) return rr;
        for (Sr = Kr = Nr[Rr], Cr = 1; Kr >= 10; Kr /= 10) Cr++;
        sr = (pr %= 7) - 7 + Cr
      }
      if (void 0 !== tr && (br = Sr / (Kr = eK(10, Cr - sr - 1)) % 10 | 0, kr = Lr < 0 || void 0 !== Nr[Rr + 1] || Sr % Kr, kr = tr < 4 ? (br || kr) && (0 == tr || tr == (rr.s < 0 ? 3 : 2)) : br > 5 || 5 == br && (4 == tr || kr || 6 == tr && (pr > 0 ? sr > 0 ? Sr / eK(10, Cr - sr) : 0 : Nr[Rr - 1]) % 10 & 1 || tr == (rr.s < 0 ? 8 : 7))), Lr < 1 || !Nr[0]) return kr ? (Kr = HK(rr), Nr.length = 1, Lr = Lr - Kr - 1, Nr[0] = eK(10, (7 - Lr % 7) % 7), rr.e = aK(-Lr / 7) || 0) : (Nr.length = 1, Nr[0] = rr.e = rr.s = 0), rr;
      if (0 == pr ? (Nr.length = Rr, Kr = 1, Rr--) : (Nr.length = Rr + 1, Kr = eK(10, 7 - pr), Nr[Rr] = sr > 0 ? (Sr / eK(10, Cr - sr) % eK(10, sr) | 0) * Kr : 0), kr)
        for (;;) {
          if (0 == Rr) {
            (Nr[0] += Kr) == vK && (Nr[0] = 1, ++rr.e);
            break
          }
          if (Nr[Rr] += Kr, Nr[Rr] != vK) break;
          Nr[Rr--] = 0, Kr = 1
        }
      for (pr = Nr.length; 0 === Nr[--pr];) Nr.pop();
      if (NK && (rr.e > xK || rr.e < -xK)) throw Error(BK + HK(rr));
      return rr
    }

    function DK(rr, Lr) {
      var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr = rr.constructor,
        qr = yr.precision;
      if (!rr.s || !Lr.s) return Lr.s ? Lr.s = -Lr.s : Lr = new yr(rr), NK ? nK(Lr, qr) : Lr;
      if (kr = rr.d, Nr = Lr.d, pr = Lr.e, Sr = rr.e, kr = kr.slice(), Cr = Sr - pr) {
        for ((Rr = Cr < 0) ? (tr = kr, Cr = -Cr, br = Nr.length) : (tr = Nr, pr = Sr, br = kr.length), Cr > (sr = Math.max(Math.ceil(qr / 7), br) + 2) && (Cr = sr, tr.length = 1), tr.reverse(), sr = Cr; sr--;) tr.push(0);
        tr.reverse()
      } else {
        for ((Rr = (sr = kr.length) < (br = Nr.length)) && (br = sr), sr = 0; sr < br; sr++)
          if (kr[sr] != Nr[sr]) {
            Rr = kr[sr] < Nr[sr];
            break
          } Cr = 0
      }
      for (Rr && (tr = kr, kr = Nr, Nr = tr, Lr.s = -Lr.s), br = kr.length, sr = Nr.length - br; sr > 0; --sr) kr[br++] = 0;
      for (sr = Nr.length; sr > Cr;) {
        if (kr[--sr] < Nr[sr]) {
          for (Kr = sr; Kr && 0 === kr[--Kr];) kr[Kr] = vK - 1;
          --kr[Kr], kr[sr] += vK
        }
        kr[sr] -= Nr[sr]
      }
      for (; 0 === kr[--br];) kr.pop();
      for (; 0 === kr[0]; kr.shift()) --pr;
      return kr[0] ? (Lr.d = kr, Lr.e = pr, NK ? nK(Lr, qr) : Lr) : new yr(0)
    }

    function TK(rr, Lr, tr) {
      var pr, sr = HK(rr),
        Kr = lK(rr.d),
        Cr = Kr.length;
      return Lr ? (tr && (pr = tr - Cr) > 0 ? Kr = Kr.charAt(0) + "." + Kr.slice(1) + YK(pr) : Cr > 1 && (Kr = Kr.charAt(0) + "." + Kr.slice(1)), Kr = Kr + (sr < 0 ? "e" : "e+") + sr) : sr < 0 ? (Kr = "0." + YK(-sr - 1) + Kr, tr && (pr = tr - Cr) > 0 && (Kr += YK(pr))) : sr >= Cr ? (Kr += YK(sr + 1 - Cr), tr && (pr = tr - sr - 1) > 0 && (Kr = Kr + "." + YK(pr))) : ((pr = sr + 1) < Cr && (Kr = Kr.slice(0, pr) + "." + Kr.slice(pr)), tr && (pr = tr - Cr) > 0 && (sr + 1 === Cr && (Kr += "."), Kr += YK(pr))), rr.s < 0 ? "-" + Kr : Kr
    }

    function JK(rr, Lr) {
      if (rr.length > Lr) return rr.length = Lr, !0
    }

    function WK(rr) {
      if (!rr || "object" !== typeof rr) throw Error(yK + "Object expected");
      var Lr, tr, pr, sr = ["precision", 1, RK, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Lr = 0; Lr < sr.length; Lr += 3)
        if (void 0 !== (pr = rr[tr = sr[Lr]])) {
          if (!(aK(pr) === pr && pr >= sr[Lr + 1] && pr <= sr[Lr + 2])) throw Error(qK + tr + ": " + pr);
          this[tr] = pr
        } if (void 0 !== (pr = rr[tr = "LN10"])) {
        if (pr != Math.LN10) throw Error(qK + tr + ": " + pr);
        this[tr] = new this(pr)
      }
      return this
    }
    var PK = function rr(Lr) {
      var tr, pr, sr;

      function Kr(rr) {
        var Lr = this;
        if (!(Lr instanceof Kr)) return new Kr(rr);
        if (Lr.constructor = Kr, rr instanceof Kr) return Lr.s = rr.s, Lr.e = rr.e, void(Lr.d = (rr = rr.d) ? rr.slice() : rr);
        if ("number" === typeof rr) {
          if (0 * rr !== 0) throw Error(qK + rr);
          if (rr > 0) Lr.s = 1;
          else {
            if (!(rr < 0)) return Lr.s = 0, Lr.e = 0, void(Lr.d = [0]);
            rr = -rr, Lr.s = -1
          }
          return rr === ~~rr && rr < 1e7 ? (Lr.e = 0, void(Lr.d = [rr])) : iK(Lr, rr.toString())
        }
        if ("string" !== typeof rr) throw Error(qK + rr);
        if (45 === rr.charCodeAt(0) ? (rr = rr.slice(1), Lr.s = -1) : Lr.s = 1, !ZK.test(rr)) throw Error(qK + rr);
        iK(Lr, rr)
      }
      if (Kr.prototype = jK, Kr.ROUND_UP = 0, Kr.ROUND_DOWN = 1, Kr.ROUND_CEIL = 2, Kr.ROUND_FLOOR = 3, Kr.ROUND_HALF_UP = 4, Kr.ROUND_HALF_DOWN = 5, Kr.ROUND_HALF_EVEN = 6, Kr.ROUND_HALF_CEIL = 7, Kr.ROUND_HALF_FLOOR = 8, Kr.clone = rr, Kr.config = Kr.set = WK, void 0 === Lr && (Lr = {}), Lr)
        for (sr = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], tr = 0; tr < sr.length;) Lr.hasOwnProperty(pr = sr[tr++]) || (Lr[pr] = this[pr]);
      return Kr.config(Lr), Kr
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    SK = new PK(1);
    var oK;
    ! function(rr) {
      rr.AED = "aed", rr.AFN = "afn", rr.ALL = "all", rr.AMD = "amd", rr.ANG = "ang", rr.AOA = "aoa", rr.ARS = "ars", rr.AUD = "aud", rr.AWG = "awg", rr.AZN = "azn", rr.BAM = "bam", rr.BBD = "bbd", rr.BDT = "bdt", rr.BGN = "bgn", rr.BHD = "bhd", rr.BIF = "bif", rr.BMD = "bmd", rr.BND = "bnd", rr.BOB = "bob", rr.BOV = "bov", rr.BRL = "brl", rr.BSD = "bsd", rr.BTN = "btn", rr.BWP = "bwp", rr.BYN = "byn", rr.BYR = "byr", rr.BZD = "bzd", rr.CAD = "cad", rr.CDF = "cdf", rr.CHE = "che", rr.CHF = "chf", rr.CHW = "chw", rr.CLF = "clf", rr.CLP = "clp", rr.CNY = "cny", rr.COP = "cop", rr.COU = "cou", rr.CRC = "crc", rr.CUC = "cuc", rr.CUP = "cup", rr.CVE = "cve", rr.CZK = "czk", rr.DJF = "djf", rr.DKK = "dkk", rr.DOP = "dop", rr.DZD = "dzd", rr.EGP = "egp", rr.ERN = "ern", rr.ETB = "etb", rr.EUR = "eur", rr.FJD = "fjd", rr.FKP = "fkp", rr.GBP = "gbp", rr.GEL = "gel", rr.GHS = "ghs", rr.GIP = "gip", rr.GMD = "gmd", rr.GNF = "gnf", rr.GTQ = "gtq", rr.GYD = "gyd", rr.HKD = "hkd", rr.HNL = "hnl", rr.HRK = "hrk", rr.HTG = "htg", rr.HUF = "huf", rr.IDR = "idr", rr.ILS = "ils", rr.INR = "inr", rr.IQD = "iqd", rr.IRR = "irr", rr.ISK = "isk", rr.JMD = "jmd", rr.JOD = "jod", rr.JPY = "jpy", rr.KES = "kes", rr.KGS = "kgs", rr.KHR = "khr", rr.KMF = "kmf", rr.KPW = "kpw", rr.KRW = "krw", rr.KWD = "kwd", rr.KYD = "kyd", rr.KZT = "kzt", rr.LAK = "lak", rr.LBP = "lbp", rr.LKR = "lkr", rr.LRD = "lrd", rr.LSL = "lsl", rr.LTL = "ltl", rr.LVL = "lvl", rr.LYD = "lyd", rr.MAD = "mad", rr.MDL = "mdl", rr.MGA = "mga", rr.MKD = "mkd", rr.MMK = "mmk", rr.MNT = "mnt", rr.MOP = "mop", rr.MRO = "mro", rr.MUR = "mur", rr.MVR = "mvr", rr.MWK = "mwk", rr.MXN = "mxn", rr.MXV = "mxv", rr.MYR = "myr", rr.MZN = "mzn", rr.NAD = "nad", rr.NGN = "ngn", rr.NIO = "nio", rr.NOK = "nok", rr.NPR = "npr", rr.NZD = "nzd", rr.OMR = "omr", rr.PAB = "pab", rr.PEN = "pen", rr.PGK = "pgk", rr.PHP = "php", rr.PKR = "pkr", rr.PLN = "pln", rr.PYG = "pyg", rr.QAR = "qar", rr.RON = "ron", rr.RSD = "rsd", rr.RUB = "rub", rr.RWF = "rwf", rr.SAR = "sar", rr.SBD = "sbd", rr.SCR = "scr", rr.SDG = "sdg", rr.SEK = "sek", rr.SGD = "sgd", rr.SHP = "shp", rr.SLL = "sll", rr.SOS = "sos", rr.SRD = "srd", rr.SSP = "ssp", rr.STD = "std", rr.SVC = "svc", rr.SYP = "syp", rr.SZL = "szl", rr.THB = "thb", rr.TJS = "tjs", rr.TMT = "tmt", rr.TND = "tnd", rr.TOP = "top", rr.TRY = "try", rr.TTD = "ttd", rr.TWD = "twd", rr.TZS = "tzs", rr.UAH = "uah", rr.UGX = "ugx", rr.USD = "usd", rr.USN = "usn", rr.USS = "uss", rr.UYI = "uyi", rr.UYU = "uyu", rr.UZS = "uzs", rr.VEF = "vef", rr.VND = "vnd", rr.VUV = "vuv", rr.WST = "wst", rr.XAF = "xaf", rr.XAG = "xag", rr.XAU = "xau", rr.XBA = "xba", rr.XBB = "xbb", rr.XBC = "xbc", rr.XBD = "xbd", rr.XCD = "xcd", rr.XDR = "xdr", rr.XFU = "xfu", rr.XOF = "xof", rr.XPD = "xpd", rr.XPF = "xpf", rr.XPT = "xpt", rr.XSU = "xsu", rr.XTS = "xts", rr.XUA = "xua", rr.YER = "yer", rr.ZAR = "zar", rr.ZMW = "zmw", rr.ZWL = "zwl"
    }(oK || (oK = {}));
    oK.AED, oK.AFN, oK.ALL, oK.AMD, oK.ANG, oK.AOA, oK.ARS, oK.AUD, oK.AWG, oK.AZN, oK.BAM, oK.BBD, oK.BDT, oK.BGN, oK.BHD, oK.BIF, oK.BMD, oK.BND, oK.BOB, oK.BOV, oK.BRL, oK.BSD, oK.BTN, oK.BWP, oK.BYR, oK.BYN, oK.BZD, oK.CAD, oK.CDF, oK.CHE, oK.CHF, oK.CHW, oK.CLF, oK.CLP, oK.CNY, oK.COP, oK.COU, oK.CRC, oK.CUC, oK.CUP, oK.CVE, oK.CZK, oK.DJF, oK.DKK, oK.DOP, oK.DZD, oK.EGP, oK.ERN, oK.ETB, oK.EUR, oK.FJD, oK.FKP, oK.GBP, oK.GEL, oK.GHS, oK.GIP, oK.GMD, oK.GNF, oK.GTQ, oK.GYD, oK.HKD, oK.HNL, oK.HRK, oK.HTG, oK.HUF, oK.IDR, oK.ILS, oK.INR, oK.IQD, oK.IRR, oK.ISK, oK.JMD, oK.JOD, oK.JPY, oK.KES, oK.KGS, oK.KHR, oK.KMF, oK.KPW, oK.KRW, oK.KWD, oK.KYD, oK.KZT, oK.LAK, oK.LBP, oK.LKR, oK.LRD, oK.LSL, oK.LTL, oK.LVL, oK.LYD, oK.MAD, oK.MDL, oK.MGA, oK.MKD, oK.MMK, oK.MNT, oK.MOP, oK.MRO, oK.MUR, oK.MVR, oK.MWK, oK.MXN, oK.MXV, oK.MYR, oK.MZN, oK.NAD, oK.NGN, oK.NIO, oK.NOK, oK.NPR, oK.NZD, oK.OMR, oK.PAB, oK.PEN, oK.PGK, oK.PHP, oK.PKR, oK.PLN, oK.PYG, oK.QAR, oK.RON, oK.RSD, oK.RUB, oK.RWF, oK.SAR, oK.SBD, oK.SCR, oK.SDG, oK.SEK, oK.SGD, oK.SHP, oK.SLL, oK.SOS, oK.SRD, oK.SSP, oK.STD, oK.SVC, oK.SYP, oK.SZL, oK.THB, oK.TJS, oK.TMT, oK.TND, oK.TOP, oK.TRY, oK.TTD, oK.TWD, oK.TZS, oK.UAH, oK.UGX, oK.USD, oK.USN, oK.USS, oK.UYI, oK.UYU, oK.UZS, oK.VEF, oK.VND, oK.VUV, oK.WST, oK.XAF, oK.XAG, oK.XAU, oK.XBA, oK.XBB, oK.XBC, oK.XBD, oK.XCD, oK.XDR, oK.XFU, oK.XOF, oK.XPD, oK.XPF, oK.XPT, oK.XSU, oK.XTS, oK.XUA, oK.YER, oK.ZAR, oK.ZMW, oK.ZWL;
    var OK = {
      exports: {}
    };
    ! function(rr, Lr) {
      var tr = "__lodash_hash_undefined__",
        pr = 9007199254740991,
        Kr = "[object Arguments]",
        Cr = "[object Array]",
        br = "[object Boolean]",
        kr = "[object Date]",
        Sr = "[object Error]",
        Rr = "[object Function]",
        Nr = "[object Map]",
        yr = "[object Number]",
        qr = "[object Object]",
        Br = "[object Promise]",
        ar = "[object RegExp]",
        er = "[object Set]",
        Zr = "[object String]",
        vr = "[object Symbol]",
        wr = "[object WeakMap]",
        xr = "[object ArrayBuffer]",
        jr = "[object DataView]",
        gr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        cr = /^\w*$/,
        lr = /^\./,
        fr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ur = /\\(\\)?/g,
        Hr = /^\[object .+?Constructor\]$/,
        Er = /^(?:0|[1-9]\d*)$/,
        Yr = {};
      Yr["[object Float32Array]"] = Yr["[object Float64Array]"] = Yr["[object Int8Array]"] = Yr["[object Int16Array]"] = Yr["[object Int32Array]"] = Yr["[object Uint8Array]"] = Yr["[object Uint8ClampedArray]"] = Yr["[object Uint16Array]"] = Yr["[object Uint32Array]"] = !0, Yr[Kr] = Yr[Cr] = Yr[xr] = Yr[br] = Yr[jr] = Yr[kr] = Yr[Sr] = Yr[Rr] = Yr[Nr] = Yr[yr] = Yr[qr] = Yr[ar] = Yr[er] = Yr[Zr] = Yr[wr] = !1;
      var Fr = "object" == typeof sr && sr && sr.Object === Object && sr,
        ir = "object" == typeof self && self && self.Object === Object && self,
        nr = Fr || ir || Function("return this")(),
        Dr = Lr && !Lr.nodeType && Lr,
        Tr = Dr && rr && !rr.nodeType && rr,
        Jr = Tr && Tr.exports === Dr && Fr.process,
        Wr = function() {
          try {
            return Jr && Jr.binding("util")
          } catch (rr) {}
        }(),
        Pr = Wr && Wr.isTypedArray;

      function or(rr, Lr) {
        for (var tr = -1, pr = rr ? rr.length : 0; ++tr < pr && !1 !== Lr(rr[tr], tr, rr););
        return rr
      }

      function Or(rr, Lr) {
        for (var tr = -1, pr = rr ? rr.length : 0; ++tr < pr;)
          if (Lr(rr[tr], tr, rr)) return !0;
        return !1
      }

      function Ar(rr) {
        var Lr = !1;
        if (null != rr && "function" != typeof rr.toString) try {
          Lr = !!(rr + "")
        } catch (tr) {}
        return Lr
      }

      function dr(rr) {
        var Lr = -1,
          tr = Array(rr.size);
        return rr.forEach((function(rr, pr) {
          tr[++Lr] = [pr, rr]
        })), tr
      }

      function Ir(rr, Lr) {
        return function(tr) {
          return rr(Lr(tr))
        }
      }

      function Xr(rr) {
        var Lr = -1,
          tr = Array(rr.size);
        return rr.forEach((function(rr) {
          tr[++Lr] = rr
        })), tr
      }
      var Mr = Array.prototype,
        hr = Function.prototype,
        mr = Object.prototype,
        Gr = nr["__core-js_shared__"],
        Qr = function() {
          var rr = /[^.]+$/.exec(Gr && Gr.keys && Gr.keys.IE_PROTO || "");
          return rr ? "Symbol(src)_1." + rr : ""
        }(),
        Vr = hr.toString,
        zr = mr.hasOwnProperty,
        Ur = mr.toString,
        rL = RegExp("^" + Vr.call(zr).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        LL = nr.Symbol,
        tL = nr.Uint8Array,
        pL = Ir(Object.getPrototypeOf, Object),
        sL = Object.create,
        KL = mr.propertyIsEnumerable,
        CL = Mr.splice,
        bL = Ir(Object.keys, Object),
        kL = dL(nr, "DataView"),
        SL = dL(nr, "Map"),
        RL = dL(nr, "Promise"),
        NL = dL(nr, "Set"),
        yL = dL(nr, "WeakMap"),
        qL = dL(Object, "create"),
        BL = VL(kL),
        aL = VL(SL),
        eL = VL(RL),
        ZL = VL(NL),
        vL = VL(yL),
        wL = LL ? LL.prototype : void 0,
        xL = wL ? wL.valueOf : void 0,
        jL = wL ? wL.toString : void 0;

      function gL(rr) {
        var Lr = -1,
          tr = rr ? rr.length : 0;
        for (this.clear(); ++Lr < tr;) {
          var pr = rr[Lr];
          this.set(pr[0], pr[1])
        }
      }

      function cL(rr) {
        var Lr = -1,
          tr = rr ? rr.length : 0;
        for (this.clear(); ++Lr < tr;) {
          var pr = rr[Lr];
          this.set(pr[0], pr[1])
        }
      }

      function lL(rr) {
        var Lr = -1,
          tr = rr ? rr.length : 0;
        for (this.clear(); ++Lr < tr;) {
          var pr = rr[Lr];
          this.set(pr[0], pr[1])
        }
      }

      function fL(rr) {
        var Lr = -1,
          tr = rr ? rr.length : 0;
        for (this.__data__ = new lL; ++Lr < tr;) this.add(rr[Lr])
      }

      function uL(rr) {
        this.__data__ = new cL(rr)
      }

      function HL(rr, Lr) {
        var tr = Lt(rr) || rt(rr) ? function(rr, Lr) {
            for (var tr = -1, pr = Array(rr); ++tr < rr;) pr[tr] = Lr(tr);
            return pr
          }(rr.length, String) : [],
          pr = tr.length,
          sr = !!pr;
        for (var Kr in rr) !Lr && !zr.call(rr, Kr) || sr && ("length" == Kr || XL(Kr, pr)) || tr.push(Kr);
        return tr
      }

      function EL(rr, Lr) {
        for (var tr = rr.length; tr--;)
          if (UL(rr[tr][0], Lr)) return tr;
        return -1
      }
      gL.prototype.clear = function() {
        this.__data__ = qL ? qL(null) : {}
      }, gL.prototype.delete = function(rr) {
        return this.has(rr) && delete this.__data__[rr]
      }, gL.prototype.get = function(rr) {
        var Lr = this.__data__;
        if (qL) {
          var pr = Lr[rr];
          return pr === tr ? void 0 : pr
        }
        return zr.call(Lr, rr) ? Lr[rr] : void 0
      }, gL.prototype.has = function(rr) {
        var Lr = this.__data__;
        return qL ? void 0 !== Lr[rr] : zr.call(Lr, rr)
      }, gL.prototype.set = function(rr, Lr) {
        return this.__data__[rr] = qL && void 0 === Lr ? tr : Lr, this
      }, cL.prototype.clear = function() {
        this.__data__ = []
      }, cL.prototype.delete = function(rr) {
        var Lr = this.__data__,
          tr = EL(Lr, rr);
        return !(tr < 0) && (tr == Lr.length - 1 ? Lr.pop() : CL.call(Lr, tr, 1), !0)
      }, cL.prototype.get = function(rr) {
        var Lr = this.__data__,
          tr = EL(Lr, rr);
        return tr < 0 ? void 0 : Lr[tr][1]
      }, cL.prototype.has = function(rr) {
        return EL(this.__data__, rr) > -1
      }, cL.prototype.set = function(rr, Lr) {
        var tr = this.__data__,
          pr = EL(tr, rr);
        return pr < 0 ? tr.push([rr, Lr]) : tr[pr][1] = Lr, this
      }, lL.prototype.clear = function() {
        this.__data__ = {
          hash: new gL,
          map: new(SL || cL),
          string: new gL
        }
      }, lL.prototype.delete = function(rr) {
        return AL(this, rr).delete(rr)
      }, lL.prototype.get = function(rr) {
        return AL(this, rr).get(rr)
      }, lL.prototype.has = function(rr) {
        return AL(this, rr).has(rr)
      }, lL.prototype.set = function(rr, Lr) {
        return AL(this, rr).set(rr, Lr), this
      }, fL.prototype.add = fL.prototype.push = function(rr) {
        return this.__data__.set(rr, tr), this
      }, fL.prototype.has = function(rr) {
        return this.__data__.has(rr)
      }, uL.prototype.clear = function() {
        this.__data__ = new cL
      }, uL.prototype.delete = function(rr) {
        return this.__data__.delete(rr)
      }, uL.prototype.get = function(rr) {
        return this.__data__.get(rr)
      }, uL.prototype.has = function(rr) {
        return this.__data__.has(rr)
      }, uL.prototype.set = function(rr, Lr) {
        var tr = this.__data__;
        if (tr instanceof cL) {
          var pr = tr.__data__;
          if (!SL || pr.length < 199) return pr.push([rr, Lr]), this;
          tr = this.__data__ = new lL(pr)
        }
        return tr.set(rr, Lr), this
      };
      var YL, FL = function(rr, Lr, tr) {
        for (var pr = -1, sr = Object(rr), Kr = tr(rr), Cr = Kr.length; Cr--;) {
          var br = Kr[YL ? Cr : ++pr];
          if (!1 === Lr(sr[br], br, sr)) break
        }
        return rr
      };

      function iL(rr, Lr) {
        return rr && FL(rr, Lr, Rt)
      }

      function nL(rr, Lr) {
        for (var tr = 0, pr = (Lr = ML(Lr, rr) ? [Lr] : oL(Lr)).length; null != rr && tr < pr;) rr = rr[QL(Lr[tr++])];
        return tr && tr == pr ? rr : void 0
      }

      function DL(rr, Lr) {
        return null != rr && Lr in Object(rr)
      }

      function TL(rr, Lr, tr, pr, sr) {
        return rr === Lr || (null == rr || null == Lr || !Kt(rr) && !Ct(Lr) ? rr !== rr && Lr !== Lr : function(rr, Lr, tr, pr, sr, Rr) {
          var Br = Lt(rr),
            wr = Lt(Lr),
            gr = Cr,
            cr = Cr;
          Br || (gr = (gr = IL(rr)) == Kr ? qr : gr);
          wr || (cr = (cr = IL(Lr)) == Kr ? qr : cr);
          var lr = gr == qr && !Ar(rr),
            fr = cr == qr && !Ar(Lr),
            ur = gr == cr;
          if (ur && !lr) return Rr || (Rr = new uL), Br || St(rr) ? OL(rr, Lr, tr, pr, sr, Rr) : function(rr, Lr, tr, pr, sr, Kr, Cr) {
            switch (tr) {
              case jr:
                if (rr.byteLength != Lr.byteLength || rr.byteOffset != Lr.byteOffset) return !1;
                rr = rr.buffer, Lr = Lr.buffer;
              case xr:
                return !(rr.byteLength != Lr.byteLength || !pr(new tL(rr), new tL(Lr)));
              case br:
              case kr:
              case yr:
                return UL(+rr, +Lr);
              case Sr:
                return rr.name == Lr.name && rr.message == Lr.message;
              case ar:
              case Zr:
                return rr == Lr + "";
              case Nr:
                var Rr = dr;
              case er:
                var qr = 2 & Kr;
                if (Rr || (Rr = Xr), rr.size != Lr.size && !qr) return !1;
                var Br = Cr.get(rr);
                if (Br) return Br == Lr;
                Kr |= 1, Cr.set(rr, Lr);
                var wr = OL(Rr(rr), Rr(Lr), pr, sr, Kr, Cr);
                return Cr.delete(rr), wr;
              case vr:
                if (xL) return xL.call(rr) == xL.call(Lr)
            }
            return !1
          }(rr, Lr, gr, tr, pr, sr, Rr);
          if (!(2 & sr)) {
            var Hr = lr && zr.call(rr, "__wrapped__"),
              Er = fr && zr.call(Lr, "__wrapped__");
            if (Hr || Er) {
              var Yr = Hr ? rr.value() : rr,
                Fr = Er ? Lr.value() : Lr;
              return Rr || (Rr = new uL), tr(Yr, Fr, pr, sr, Rr)
            }
          }
          if (!ur) return !1;
          return Rr || (Rr = new uL),
            function(rr, Lr, tr, pr, sr, Kr) {
              var Cr = 2 & sr,
                br = Rt(rr),
                kr = br.length,
                Sr = Rt(Lr),
                Rr = Sr.length;
              if (kr != Rr && !Cr) return !1;
              var Nr = kr;
              for (; Nr--;) {
                var yr = br[Nr];
                if (!(Cr ? yr in Lr : zr.call(Lr, yr))) return !1
              }
              var qr = Kr.get(rr);
              if (qr && Kr.get(Lr)) return qr == Lr;
              var Br = !0;
              Kr.set(rr, Lr), Kr.set(Lr, rr);
              var ar = Cr;
              for (; ++Nr < kr;) {
                var er = rr[yr = br[Nr]],
                  Zr = Lr[yr];
                if (pr) var vr = Cr ? pr(Zr, er, yr, Lr, rr, Kr) : pr(er, Zr, yr, rr, Lr, Kr);
                if (!(void 0 === vr ? er === Zr || tr(er, Zr, pr, sr, Kr) : vr)) {
                  Br = !1;
                  break
                }
                ar || (ar = "constructor" == yr)
              }
              if (Br && !ar) {
                var wr = rr.constructor,
                  xr = Lr.constructor;
                wr == xr || !("constructor" in rr) || !("constructor" in Lr) || "function" == typeof wr && wr instanceof wr && "function" == typeof xr && xr instanceof xr || (Br = !1)
              }
              return Kr.delete(rr), Kr.delete(Lr), Br
            }(rr, Lr, tr, pr, sr, Rr)
        }(rr, Lr, TL, tr, pr, sr))
      }

      function JL(rr) {
        return !(!Kt(rr) || (Lr = rr, Qr && Qr in Lr)) && (pt(rr) || Ar(rr) ? rL : Hr).test(VL(rr));
        var Lr
      }

      function WL(rr) {
        return "function" == typeof rr ? rr : null == rr ? Nt : "object" == typeof rr ? Lt(rr) ? function(rr, Lr) {
          if (ML(rr) && hL(Lr)) return mL(QL(rr), Lr);
          return function(tr) {
            var pr = function(rr, Lr, tr) {
              var pr = null == rr ? void 0 : nL(rr, Lr);
              return void 0 === pr ? tr : pr
            }(tr, rr);
            return void 0 === pr && pr === Lr ? function(rr, Lr) {
              return null != rr && function(rr, Lr, tr) {
                Lr = ML(Lr, rr) ? [Lr] : oL(Lr);
                var pr, sr = -1,
                  Kr = Lr.length;
                for (; ++sr < Kr;) {
                  var Cr = QL(Lr[sr]);
                  if (!(pr = null != rr && tr(rr, Cr))) break;
                  rr = rr[Cr]
                }
                if (pr) return pr;
                Kr = rr ? rr.length : 0;
                return !!Kr && st(Kr) && XL(Cr, Kr) && (Lt(rr) || rt(rr))
              }(rr, Lr, DL)
            }(tr, rr) : TL(Lr, pr, void 0, 3)
          }
        }(rr[0], rr[1]) : function(rr) {
          var Lr = function(rr) {
            var Lr = Rt(rr),
              tr = Lr.length;
            for (; tr--;) {
              var pr = Lr[tr],
                sr = rr[pr];
              Lr[tr] = [pr, sr, hL(sr)]
            }
            return Lr
          }(rr);
          if (1 == Lr.length && Lr[0][2]) return mL(Lr[0][0], Lr[0][1]);
          return function(tr) {
            return tr === rr || function(rr, Lr, tr, pr) {
              var sr = tr.length,
                Kr = sr,
                Cr = !pr;
              if (null == rr) return !Kr;
              for (rr = Object(rr); sr--;) {
                var br = tr[sr];
                if (Cr && br[2] ? br[1] !== rr[br[0]] : !(br[0] in rr)) return !1
              }
              for (; ++sr < Kr;) {
                var kr = (br = tr[sr])[0],
                  Sr = rr[kr],
                  Rr = br[1];
                if (Cr && br[2]) {
                  if (void 0 === Sr && !(kr in rr)) return !1
                } else {
                  var Nr = new uL;
                  if (pr) var yr = pr(Sr, Rr, kr, rr, Lr, Nr);
                  if (!(void 0 === yr ? TL(Rr, Sr, pr, 3, Nr) : yr)) return !1
                }
              }
              return !0
            }(tr, rr, Lr)
          }
        }(rr) : function(rr) {
          return ML(rr) ? (Lr = QL(rr), function(rr) {
            return null == rr ? void 0 : rr[Lr]
          }) : function(rr) {
            return function(Lr) {
              return nL(Lr, rr)
            }
          }(rr);
          var Lr
        }(rr)
      }

      function PL(rr) {
        if (! function(rr) {
            var Lr = rr && rr.constructor,
              tr = "function" == typeof Lr && Lr.prototype || mr;
            return rr === tr
          }(rr)) return bL(rr);
        var Lr = [];
        for (var tr in Object(rr)) zr.call(rr, tr) && "constructor" != tr && Lr.push(tr);
        return Lr
      }

      function oL(rr) {
        return Lt(rr) ? rr : GL(rr)
      }

      function OL(rr, Lr, tr, pr, sr, Kr) {
        var Cr = 2 & sr,
          br = rr.length,
          kr = Lr.length;
        if (br != kr && !(Cr && kr > br)) return !1;
        var Sr = Kr.get(rr);
        if (Sr && Kr.get(Lr)) return Sr == Lr;
        var Rr = -1,
          Nr = !0,
          yr = 1 & sr ? new fL : void 0;
        for (Kr.set(rr, Lr), Kr.set(Lr, rr); ++Rr < br;) {
          var qr = rr[Rr],
            Br = Lr[Rr];
          if (pr) var ar = Cr ? pr(Br, qr, Rr, Lr, rr, Kr) : pr(qr, Br, Rr, rr, Lr, Kr);
          if (void 0 !== ar) {
            if (ar) continue;
            Nr = !1;
            break
          }
          if (yr) {
            if (!Or(Lr, (function(rr, Lr) {
                if (!yr.has(Lr) && (qr === rr || tr(qr, rr, pr, sr, Kr))) return yr.add(Lr)
              }))) {
              Nr = !1;
              break
            }
          } else if (qr !== Br && !tr(qr, Br, pr, sr, Kr)) {
            Nr = !1;
            break
          }
        }
        return Kr.delete(rr), Kr.delete(Lr), Nr
      }

      function AL(rr, Lr) {
        var tr = rr.__data__;
        return function(rr) {
          var Lr = typeof rr;
          return "string" == Lr || "number" == Lr || "symbol" == Lr || "boolean" == Lr ? "__proto__" !== rr : null === rr
        }(Lr) ? tr["string" == typeof Lr ? "string" : "hash"] : tr.map
      }

      function dL(rr, Lr) {
        var tr = function(rr, Lr) {
          return null == rr ? void 0 : rr[Lr]
        }(rr, Lr);
        return JL(tr) ? tr : void 0
      }
      var IL = function(rr) {
        return Ur.call(rr)
      };

      function XL(rr, Lr) {
        return !!(Lr = null == Lr ? pr : Lr) && ("number" == typeof rr || Er.test(rr)) && rr > -1 && rr % 1 == 0 && rr < Lr
      }

      function ML(rr, Lr) {
        if (Lt(rr)) return !1;
        var tr = typeof rr;
        return !("number" != tr && "symbol" != tr && "boolean" != tr && null != rr && !bt(rr)) || (cr.test(rr) || !gr.test(rr) || null != Lr && rr in Object(Lr))
      }

      function hL(rr) {
        return rr === rr && !Kt(rr)
      }

      function mL(rr, Lr) {
        return function(tr) {
          return null != tr && (tr[rr] === Lr && (void 0 !== Lr || rr in Object(tr)))
        }
      }(kL && IL(new kL(new ArrayBuffer(1))) != jr || SL && IL(new SL) != Nr || RL && IL(RL.resolve()) != Br || NL && IL(new NL) != er || yL && IL(new yL) != wr) && (IL = function(rr) {
        var Lr = Ur.call(rr),
          tr = Lr == qr ? rr.constructor : void 0,
          pr = tr ? VL(tr) : void 0;
        if (pr) switch (pr) {
          case BL:
            return jr;
          case aL:
            return Nr;
          case eL:
            return Br;
          case ZL:
            return er;
          case vL:
            return wr
        }
        return Lr
      });
      var GL = zL((function(rr) {
        var Lr;
        rr = null == (Lr = rr) ? "" : function(rr) {
          if ("string" == typeof rr) return rr;
          if (bt(rr)) return jL ? jL.call(rr) : "";
          var Lr = rr + "";
          return "0" == Lr && 1 / rr == -1 / 0 ? "-0" : Lr
        }(Lr);
        var tr = [];
        return lr.test(rr) && tr.push(""), rr.replace(fr, (function(rr, Lr, pr, sr) {
          tr.push(pr ? sr.replace(ur, "$1") : Lr || rr)
        })), tr
      }));

      function QL(rr) {
        if ("string" == typeof rr || bt(rr)) return rr;
        var Lr = rr + "";
        return "0" == Lr && 1 / rr == -1 / 0 ? "-0" : Lr
      }

      function VL(rr) {
        if (null != rr) {
          try {
            return Vr.call(rr)
          } catch (Lr) {}
          try {
            return rr + ""
          } catch (Lr) {}
        }
        return ""
      }

      function zL(rr, Lr) {
        if ("function" != typeof rr || Lr && "function" != typeof Lr) throw new TypeError("Expected a function");
        var tr = function() {
          var pr = arguments,
            sr = Lr ? Lr.apply(this, pr) : pr[0],
            Kr = tr.cache;
          if (Kr.has(sr)) return Kr.get(sr);
          var Cr = rr.apply(this, pr);
          return tr.cache = Kr.set(sr, Cr), Cr
        };
        return tr.cache = new(zL.Cache || lL), tr
      }

      function UL(rr, Lr) {
        return rr === Lr || rr !== rr && Lr !== Lr
      }

      function rt(rr) {
        return function(rr) {
          return Ct(rr) && tt(rr)
        }(rr) && zr.call(rr, "callee") && (!KL.call(rr, "callee") || Ur.call(rr) == Kr)
      }
      zL.Cache = lL;
      var Lt = Array.isArray;

      function tt(rr) {
        return null != rr && st(rr.length) && !pt(rr)
      }

      function pt(rr) {
        var Lr = Kt(rr) ? Ur.call(rr) : "";
        return Lr == Rr || "[object GeneratorFunction]" == Lr
      }

      function st(rr) {
        return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= pr
      }

      function Kt(rr) {
        var Lr = typeof rr;
        return !!rr && ("object" == Lr || "function" == Lr)
      }

      function Ct(rr) {
        return !!rr && "object" == typeof rr
      }

      function bt(rr) {
        return "symbol" == typeof rr || Ct(rr) && Ur.call(rr) == vr
      }
      var kt, St = Pr ? (kt = Pr, function(rr) {
        return kt(rr)
      }) : function(rr) {
        return Ct(rr) && st(rr.length) && !!Yr[Ur.call(rr)]
      };

      function Rt(rr) {
        return tt(rr) ? HL(rr) : PL(rr)
      }

      function Nt(rr) {
        return rr
      }
      rr.exports = function(rr, Lr, tr) {
        var pr, sr = Lt(rr) || St(rr);
        if (Lr = WL(Lr), null == tr)
          if (sr || Kt(rr)) {
            var Kr = rr.constructor;
            tr = sr ? Lt(rr) ? new Kr : [] : pt(Kr) ? Kt(pr = pL(rr)) ? sL(pr) : {} : {}
          } else tr = {};
        return (sr ? or : iL)(rr, (function(rr, pr, sr) {
          return Lr(tr, rr, pr, sr)
        })), tr
      }
    }(OK, OK.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      l: AK
    } = pr
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);