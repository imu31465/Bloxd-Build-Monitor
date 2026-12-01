export const id = 168;
export const ids = [168];
export const modules = {
  7910: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => NE,
      f: () => GP
    });
    var Be = {};
    Pe.r(Be), Pe.d(Be, {
      b: () => BB,
      h: () => NB,
      f: () => EB,
      i: () => cP,
      j: () => pP,
      n: () => aB,
      p: () => hP,
      q: () => JB,
      s: () => IB,
      t: () => wB,
      w: () => jP,
      x: () => bB,
      y: () => AB,
      C: () => oB,
      E: () => sP,
      D: () => MB,
      H: () => nB,
      J: () => vB
    });
    var fe = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Ee(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }
    var Ne = {
      exports: {}
    };
    ! function(ee) {
      var Me = Object.prototype.hasOwnProperty,
        Pe = "~";

      function Be() {}

      function fe(ee, Me, Pe) {
        this.PK = ee, this.context = Me, this.once = Pe || !1
      }

      function Ee(ee, Me, Be, Ee, Ne) {
        if ("function" !== typeof Be) throw new TypeError("The listener must be a function");
        var Qe = new fe(Be, Ee || ee, Ne),
          Fe = Pe ? Pe + Me : Me;
        return ee._events[Fe] ? ee._events[Fe].PK ? ee._events[Fe] = [ee._events[Fe], Qe] : ee._events[Fe].push(Qe) : (ee._events[Fe] = Qe, ee._eventsCount++), ee
      }

      function Ne(ee, Me) {
        0 === --ee._eventsCount ? ee._events = new Be : delete ee._events[Me]
      }

      function Qe() {
        this._events = new Be, this._eventsCount = 0
      }
      Object.create && (Be.prototype = Object.create(null), (new Be).__proto__ || (Pe = !1)), Qe.prototype.eventNames = function() {
        var ee, Be, fe = [];
        if (0 === this._eventsCount) return fe;
        for (Be in ee = this._events) Me.call(ee, Be) && fe.push(Pe ? Be.slice(1) : Be);
        return Object.getOwnPropertySymbols ? fe.concat(Object.getOwnPropertySymbols(ee)) : fe
      }, Qe.prototype.listeners = function(ee) {
        var Me = Pe ? Pe + ee : ee,
          Be = this._events[Me];
        if (!Be) return [];
        if (Be.PK) return [Be.PK];
        for (var fe = 0, Ee = Be.length, Ne = new Array(Ee); fe < Ee; fe++) Ne[fe] = Be[fe].PK;
        return Ne
      }, Qe.prototype.listenerCount = function(ee) {
        var Me = Pe ? Pe + ee : ee,
          Be = this._events[Me];
        return Be ? Be.PK ? 1 : Be.length : 0
      }, Qe.prototype.emit = function(ee, Me, Be, fe, Ee, Ne) {
        var Qe = Pe ? Pe + ee : ee;
        if (!this._events[Qe]) return !1;
        var Fe, ge, Ue = this._events[Qe],
          Ke = arguments.length;
        if (Ue.PK) {
          switch (Ue.once && this.removeListener(ee, Ue.PK, void 0, !0), Ke) {
            case 1:
              return Ue.PK.call(Ue.context), !0;
            case 2:
              return Ue.PK.call(Ue.context, Me), !0;
            case 3:
              return Ue.PK.call(Ue.context, Me, Be), !0;
            case 4:
              return Ue.PK.call(Ue.context, Me, Be, fe), !0;
            case 5:
              return Ue.PK.call(Ue.context, Me, Be, fe, Ee), !0;
            case 6:
              return Ue.PK.call(Ue.context, Me, Be, fe, Ee, Ne), !0
          }
          for (ge = 1, Fe = new Array(Ke - 1); ge < Ke; ge++) Fe[ge - 1] = arguments[ge];
          Ue.PK.apply(Ue.context, Fe)
        } else {
          var ke, ie = Ue.length;
          for (ge = 0; ge < ie; ge++) switch (Ue[ge].once && this.removeListener(ee, Ue[ge].PK, void 0, !0), Ke) {
            case 1:
              Ue[ge].PK.call(Ue[ge].context);
              break;
            case 2:
              Ue[ge].PK.call(Ue[ge].context, Me);
              break;
            case 3:
              Ue[ge].PK.call(Ue[ge].context, Me, Be);
              break;
            case 4:
              Ue[ge].PK.call(Ue[ge].context, Me, Be, fe);
              break;
            default:
              if (!Fe)
                for (ke = 1, Fe = new Array(Ke - 1); ke < Ke; ke++) Fe[ke - 1] = arguments[ke];
              Ue[ge].PK.apply(Ue[ge].context, Fe)
          }
        }
        return !0
      }, Qe.prototype.on = function(ee, Me, Pe) {
        return Ee(this, ee, Me, Pe, !1)
      }, Qe.prototype.once = function(ee, Me, Pe) {
        return Ee(this, ee, Me, Pe, !0)
      }, Qe.prototype.removeListener = function(ee, Me, Be, fe) {
        var Ee = Pe ? Pe + ee : ee;
        if (!this._events[Ee]) return this;
        if (!Me) return Ne(this, Ee), this;
        var Qe = this._events[Ee];
        if (Qe.PK) Qe.PK !== Me || fe && !Qe.once || Be && Qe.context !== Be || Ne(this, Ee);
        else {
          for (var Fe = 0, ge = [], Ue = Qe.length; Fe < Ue; Fe++)(Qe[Fe].PK !== Me || fe && !Qe[Fe].once || Be && Qe[Fe].context !== Be) && ge.push(Qe[Fe]);
          ge.length ? this._events[Ee] = 1 === ge.length ? ge[0] : ge : Ne(this, Ee)
        }
        return this
      }, Qe.prototype.YO = function(ee) {
        var Me;
        return ee ? (Me = Pe ? Pe + ee : ee, this._events[Me] && Ne(this, Me)) : (this._events = new Be, this._eventsCount = 0), this
      }, Qe.prototype.off = Qe.prototype.removeListener, Qe.prototype.addListener = Qe.prototype.on, Qe.prefixed = Pe, Qe.EventEmitter = Qe, ee.exports = Qe
    }(Ne);
    var Qe, Fe, ge = Ee(Ne.exports);
    ! function(ee) {
      ee.assertEqual = ee => ee, ee.assertIs = function(ee) {}, ee.assertNever = function(ee) {
        throw new Error
      }, ee.arrayToEnum = ee => {
        const Me = {};
        for (const Pe of ee) Me[Pe] = Pe;
        return Me
      }, ee.getValidEnumValues = Me => {
        const Pe = ee.objectKeys(Me).filter((ee => "number" !== typeof Me[Me[ee]])),
          Be = {};
        for (const ee of Pe) Be[ee] = Me[ee];
        return ee.objectValues(Be)
      }, ee.objectValues = Me => ee.objectKeys(Me).map((function(ee) {
        return Me[ee]
      })), ee.objectKeys = "function" === typeof Object.keys ? ee => Object.keys(ee) : ee => {
        const Me = [];
        for (const Pe in ee) Object.prototype.hasOwnProperty.call(ee, Pe) && Me.push(Pe);
        return Me
      }, ee.find = (ee, Me) => {
        for (const Pe of ee)
          if (Me(Pe)) return Pe
      }, ee.isInteger = "function" === typeof Number.isInteger ? ee => Number.isInteger(ee) : ee => "number" === typeof ee && isFinite(ee) && Math.floor(ee) === ee, ee.joinValues = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ee.map((ee => "string" === typeof ee ? `'${ee}'` : ee)).join(Me)
      }, ee.jsonStringifyReplacer = (ee, Me) => "bigint" === typeof Me ? Me.toString() : Me
    }(Qe || (Qe = {})),
    function(ee) {
      ee.mergeShapes = (ee, Me) => ({
        ...ee,
        ...Me
      })
    }(Fe || (Fe = {}));
    const Ue = Qe.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Ke = ee => {
        switch (typeof ee) {
          case "undefined":
            return Ue.undefined;
          case "string":
            return Ue.string;
          case "number":
            return isNaN(ee) ? Ue.nan : Ue.number;
          case "boolean":
            return Ue.boolean;
          case "function":
            return Ue.function;
          case "bigint":
            return Ue.bigint;
          case "symbol":
            return Ue.symbol;
          case "object":
            return Array.isArray(ee) ? Ue.array : null === ee ? Ue.null : ee.then && "function" === typeof ee.then && ee.catch && "function" === typeof ee.catch ? Ue.promise : "undefined" !== typeof Map && ee instanceof Map ? Ue.map : "undefined" !== typeof Set && ee instanceof Set ? Ue.set : "undefined" !== typeof Date && ee instanceof Date ? Ue.date : Ue.object;
          default:
            return Ue.unknown
        }
      },
      ke = Qe.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class ie extends Error {
      constructor(ee) {
        var Me;
        super(), Me = this, this.issues = [], this.addIssue = ee => {
          this.issues = [...this.issues, ee]
        }, this.addIssues = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Me.issues = [...Me.issues, ...ee]
        };
        const Pe = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Pe) : this.__proto__ = Pe, this.name = "ZodError", this.issues = ee
      }
      get errors() {
        return this.issues
      }
      format(ee) {
        const Me = ee || function(ee) {
            return ee.message
          },
          Pe = {
            _errors: []
          },
          Be = ee => {
            for (const fe of ee.issues)
              if ("invalid_union" === fe.code) fe.unionErrors.map(Be);
              else if ("invalid_return_type" === fe.code) Be(fe.returnTypeError);
            else if ("invalid_arguments" === fe.code) Be(fe.argumentsError);
            else if (0 === fe.path.length) Pe._errors.push(Me(fe));
            else {
              let ee = Pe,
                Be = 0;
              for (; Be < fe.path.length;) {
                const Pe = fe.path[Be];
                Be === fe.path.length - 1 ? (ee[Pe] = ee[Pe] || {
                  _errors: []
                }, ee[Pe]._errors.push(Me(fe))) : ee[Pe] = ee[Pe] || {
                  _errors: []
                }, ee = ee[Pe], Be++
              }
            }
          };
        return Be(this), Pe
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Qe.jsonStringifyReplacer, 2)
      }
      get iK() {
        return 0 === this.issues.length
      }
      flatten() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ee => ee.message;
        const Me = {},
          Pe = [];
        for (const Be of this.issues) Be.path.length > 0 ? (Me[Be.path[0]] = Me[Be.path[0]] || [], Me[Be.path[0]].push(ee(Be))) : Pe.push(ee(Be));
        return {
          formErrors: Pe,
          fieldErrors: Me
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    ie.create = ee => new ie(ee);
    const de = (ee, Me) => {
      let Pe;
      switch (ee.code) {
        case ke.invalid_type:
          Pe = ee.received === Ue.undefined ? "Required" : `Expected ${ee.expected}, received ${ee.received}`;
          break;
        case ke.invalid_literal:
          Pe = `Invalid literal value, expected ${JSON.stringify(ee.expected,Qe.jsonStringifyReplacer)}`;
          break;
        case ke.unrecognized_keys:
          Pe = `Unrecognized key(s) in object: ${Qe.joinValues(ee.keys,", ")}`;
          break;
        case ke.invalid_union:
          Pe = "Invalid input";
          break;
        case ke.invalid_union_discriminator:
          Pe = `Invalid discriminator value. Expected ${Qe.joinValues(ee.options)}`;
          break;
        case ke.invalid_enum_value:
          Pe = `Invalid enum value. Expected ${Qe.joinValues(ee.options)}, received '${ee.received}'`;
          break;
        case ke.invalid_arguments:
          Pe = "Invalid function arguments";
          break;
        case ke.invalid_return_type:
          Pe = "Invalid function return type";
          break;
        case ke.invalid_date:
          Pe = "Invalid date";
          break;
        case ke.invalid_string:
          "object" === typeof ee.validation ? "includes" in ee.validation ? (Pe = `Invalid input: must include "${ee.validation.includes}"`, "number" === typeof ee.validation.position && (Pe = `${Pe} at one or more positions greater than or equal to ${ee.validation.position}`)) : "startsWith" in ee.validation ? Pe = `Invalid input: must start with "${ee.validation.startsWith}"` : "endsWith" in ee.validation ? Pe = `Invalid input: must end with "${ee.validation.endsWith}"` : Qe.assertNever(ee.validation) : Pe = "regex" !== ee.validation ? `Invalid ${ee.validation}` : "Invalid";
          break;
        case ke.too_small:
          Pe = "array" === ee.type ? `Array must contain ${ee.exact?"exactly":ee.inclusive?"at least":"more than"} ${ee.minimum} element(s)` : "string" === ee.type ? `String must contain ${ee.exact?"exactly":ee.inclusive?"at least":"over"} ${ee.minimum} character(s)` : "number" === ee.type ? `Number must be ${ee.exact?"exactly equal to ":ee.inclusive?"greater than or equal to ":"greater than "}${ee.minimum}` : "date" === ee.type ? `Date must be ${ee.exact?"exactly equal to ":ee.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ee.minimum))}` : "Invalid input";
          break;
        case ke.too_big:
          Pe = "array" === ee.type ? `Array must contain ${ee.exact?"exactly":ee.inclusive?"at most":"less than"} ${ee.maximum} element(s)` : "string" === ee.type ? `String must contain ${ee.exact?"exactly":ee.inclusive?"at most":"under"} ${ee.maximum} character(s)` : "number" === ee.type ? `Number must be ${ee.exact?"exactly":ee.inclusive?"less than or equal to":"less than"} ${ee.maximum}` : "bigint" === ee.type ? `BigInt must be ${ee.exact?"exactly":ee.inclusive?"less than or equal to":"less than"} ${ee.maximum}` : "date" === ee.type ? `Date must be ${ee.exact?"exactly":ee.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ee.maximum))}` : "Invalid input";
          break;
        case ke.custom:
          Pe = "Invalid input";
          break;
        case ke.invalid_intersection_types:
          Pe = "Intersection results could not be merged";
          break;
        case ke.not_multiple_of:
          Pe = `Number must be a multiple of ${ee.multipleOf}`;
          break;
        case ke.not_finite:
          Pe = "Number must be finite";
          break;
        default:
          Pe = Me.defaultError, Qe.assertNever(ee)
      }
      return {
        message: Pe
      }
    };
    let me = de;

    function Oe() {
      return me
    }
    const Re = ee => {
      const {
        data: Me,
        path: Pe,
        errorMaps: Be,
        issueData: fe
      } = ee, Ee = [...Pe, ...fe.path || []], Ne = {
        ...fe,
        path: Ee
      };
      let Qe = "";
      const Fe = Be.filter((ee => !!ee)).slice().reverse();
      for (const ge of Fe) Qe = ge(Ne, {
        data: Me,
        defaultError: Qe
      }).message;
      return {
        ...fe,
        path: Ee,
        message: fe.message || Qe
      }
    };

    function ue(ee, Me) {
      const Pe = Re({
        issueData: Me,
        data: ee.data,
        path: ee.path,
        errorMaps: [ee.common.contextualErrorMap, ee.schemaErrorMap, Oe(), de].filter((ee => !!ee))
      });
      ee.common.issues.push(Pe)
    }
    class Ze {
      constructor() {
        this.value = "valid"
      }
      hd() {
        "valid" === this.value && (this.value = "hd")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ee, Me) {
        const Pe = [];
        for (const Be of Me) {
          if ("aborted" === Be.status) return Se;
          "hd" === Be.status && ee.hd(), Pe.push(Be.value)
        }
        return {
          status: ee.value,
          value: Pe
        }
      }
      static async mergeObjectAsync(ee, Me) {
        const Pe = [];
        for (const Be of Me) Pe.push({
          key: await Be.key,
          value: await Be.value
        });
        return Ze.mergeObjectSync(ee, Pe)
      }
      static mergeObjectSync(ee, Me) {
        const Pe = {};
        for (const Be of Me) {
          const {
            key: Me,
            value: fe
          } = Be;
          if ("aborted" === Me.status) return Se;
          if ("aborted" === fe.status) return Se;
          "hd" === Me.status && ee.hd(), "hd" === fe.status && ee.hd(), "__proto__" === Me.value || "undefined" === typeof fe.value && !Be.alwaysSet || (Pe[Me.value] = fe.value)
        }
        return {
          status: ee.value,
          value: Pe
        }
      }
    }
    const Se = Object.freeze({
        status: "aborted"
      }),
      re = ee => ({
        status: "hd",
        value: ee
      }),
      Ie = ee => ({
        status: "valid",
        value: ee
      }),
      De = ee => "aborted" === ee.status,
      be = ee => "hd" === ee.status,
      ve = ee => "valid" === ee.status,
      ne = ee => "undefined" !== typeof Promise && ee instanceof Promise;
    var Ae;
    ! function(ee) {
      ee.errToObj = ee => "string" === typeof ee ? {
        message: ee
      } : ee || {}, ee.toString = ee => "string" === typeof ee ? ee : null === ee || void 0 === ee ? void 0 : ee.message
    }(Ae || (Ae = {}));
    class ae {
      constructor(ee, Me, Pe, Be) {
        this._cachedPath = [], this.parent = ee, this.data = Me, this._path = Pe, this._key = Be
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const oe = (ee, Me) => {
      if (ve(Me)) return {
        success: !0,
        data: Me.value
      };
      if (!ee.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Me = new ie(ee.common.issues);
          return this._error = Me, this._error
        }
      }
    };

    function we(ee) {
      if (!ee) return {};
      const {
        errorMap: Me,
        invalid_type_error: Pe,
        required_error: Be,
        description: fe
      } = ee;
      if (Me && (Pe || Be)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Me) return {
        errorMap: Me,
        description: fe
      };
      return {
        errorMap: (ee, Me) => "invalid_type" !== ee.code ? {
          message: Me.defaultError
        } : "undefined" === typeof Me.data ? {
          message: null !== Be && void 0 !== Be ? Be : Me.defaultError
        } : {
          message: null !== Pe && void 0 !== Pe ? Pe : Me.defaultError
        },
        description: fe
      }
    }
    class Je {
      constructor(ee) {
        this.spa = this.safeParseAsync, this._def = ee, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ee) {
        return Ke(ee.data)
      }
      _getOrReturnCtx(ee, Me) {
        return Me || {
          common: ee.parent.common,
          data: ee.data,
          parsedType: Ke(ee.data),
          schemaErrorMap: this._def.errorMap,
          path: ee.path,
          parent: ee.parent
        }
      }
      _processInputParams(ee) {
        return {
          status: new Ze,
          ctx: {
            common: ee.parent.common,
            data: ee.data,
            parsedType: Ke(ee.data),
            schemaErrorMap: this._def.errorMap,
            path: ee.path,
            parent: ee.parent
          }
        }
      }
      _parseSync(ee) {
        const Me = this._parse(ee);
        if (ne(Me)) throw new Error("Synchronous parse encountered promise.");
        return Me
      }
      _parseAsync(ee) {
        const Me = this._parse(ee);
        return Promise.resolve(Me)
      }
      parse(ee, Me) {
        const Pe = this.safeParse(ee, Me);
        if (Pe.success) return Pe.data;
        throw Pe.error
      }
      safeParse(ee, Me) {
        var Pe;
        const Be = {
            common: {
              issues: [],
              async: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.async) && void 0 !== Pe && Pe,
              contextualErrorMap: null === Me || void 0 === Me ? void 0 : Me.errorMap
            },
            path: (null === Me || void 0 === Me ? void 0 : Me.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ee,
            parsedType: Ke(ee)
          },
          fe = this._parseSync({
            data: ee,
            path: Be.path,
            parent: Be
          });
        return oe(Be, fe)
      }
      async parseAsync(ee, Me) {
        const Pe = await this.safeParseAsync(ee, Me);
        if (Pe.success) return Pe.data;
        throw Pe.error
      }
      async safeParseAsync(ee, Me) {
        const Pe = {
            common: {
              issues: [],
              contextualErrorMap: null === Me || void 0 === Me ? void 0 : Me.errorMap,
              async: !0
            },
            path: (null === Me || void 0 === Me ? void 0 : Me.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ee,
            parsedType: Ke(ee)
          },
          Be = this._parse({
            data: ee,
            path: Pe.path,
            parent: Pe
          }),
          fe = await (ne(Be) ? Be : Promise.resolve(Be));
        return oe(Pe, fe)
      }
      refine(ee, Me) {
        const Pe = ee => "string" === typeof Me || "undefined" === typeof Me ? {
          message: Me
        } : "function" === typeof Me ? Me(ee) : Me;
        return this._refinement(((Me, Be) => {
          const fe = ee(Me),
            Ee = () => Be.addIssue({
              code: ke.custom,
              ...Pe(Me)
            });
          return "undefined" !== typeof Promise && fe instanceof Promise ? fe.then((ee => !!ee || (Ee(), !1))) : !!fe || (Ee(), !1)
        }))
      }
      refinement(ee, Me) {
        return this._refinement(((Pe, Be) => !!ee(Pe) || (Be.addIssue("function" === typeof Me ? Me(Pe, Be) : Me), !1)))
      }
      _refinement(ee) {
        return new SM({
          schema: this,
          typeName: XM.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ee
          }
        })
      }
      superRefine(ee) {
        return this._refinement(ee)
      }
      optional() {
        return rM.create(this, this._def)
      }
      nullable() {
        return IM.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return MM.create(this, this._def)
      }
      promise() {
        return ZM.create(this, this._def)
      }
      or(ee) {
        return fM.create([this, ee], this._def)
      }
      and(ee) {
        return FM.create(this, ee, this._def)
      }
      transform(ee) {
        return new SM({
          ...we(this._def),
          schema: this,
          typeName: XM.ZodEffects,
          effect: {
            type: "transform",
            transform: ee
          }
        })
      }
      default (ee) {
        const Me = "function" === typeof ee ? ee : () => ee;
        return new DM({
          ...we(this._def),
          innerType: this,
          defaultValue: Me,
          typeName: XM.ZodDefault
        })
      }
      brand() {
        return new AM({
          typeName: XM.ZodBranded,
          type: this,
          ...we(this._def)
        })
      } catch (ee) {
        const Me = "function" === typeof ee ? ee : () => ee;
        return new bM({
          ...we(this._def),
          innerType: this,
          catchValue: Me,
          typeName: XM.ZodCatch
        })
      }
      describe(ee) {
        return new(0, this.constructor)({
          ...this._def,
          description: ee
        })
      }
      pipe(ee) {
        return aM.create(this, ee)
      }
      readonly() {
        return oM.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Xe = /^c[^\s-]{8,}$/i,
      le = /^[a-z][a-z0-9]*$/,
      Ge = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Ve = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      ye = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Le;
    const Ce = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      We = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class Ye extends Je {
      _parse(ee) {
        this._def.coerce && (ee.data = String(ee.data));
        if (this._getType(ee) !== Ue.string) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.string,
            received: Me.parsedType
          }), Se
        }
        const Me = new Ze;
        let Pe;
        for (const Fe of this._def.checks)
          if ("min" === Fe.kind) ee.data.length < Fe.value && (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
            code: ke.too_small,
            minimum: Fe.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Fe.message
          }), Me.hd());
          else if ("max" === Fe.kind) ee.data.length > Fe.value && (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          code: ke.too_big,
          maximum: Fe.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Fe.message
        }), Me.hd());
        else if ("length" === Fe.kind) {
          const Be = ee.data.length > Fe.value,
            fe = ee.data.length < Fe.value;
          (Be || fe) && (Pe = this._getOrReturnCtx(ee, Pe), Be ? ue(Pe, {
            code: ke.too_big,
            maximum: Fe.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Fe.message
          }) : fe && ue(Pe, {
            code: ke.too_small,
            minimum: Fe.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Fe.message
          }), Me.hd())
        } else if ("email" === Fe.kind) ye.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "email",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd());
        else if ("emoji" === Fe.kind) Le || (Le = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Le.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "emoji",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd());
        else if ("uuid" === Fe.kind) Ve.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "uuid",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd());
        else if ("cuid" === Fe.kind) Xe.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "cuid",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd());
        else if ("cuid2" === Fe.kind) le.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "cuid2",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd());
        else if ("ulid" === Fe.kind) Ge.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "ulid",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd());
        else if ("url" === Fe.kind) try {
          new URL(ee.data)
        } catch (Ne) {
          Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
            validation: "url",
            code: ke.invalid_string,
            message: Fe.message
          }), Me.hd()
        } else if ("regex" === Fe.kind) {
          Fe.regex.lastIndex = 0;
          Fe.regex.test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
            validation: "regex",
            code: ke.invalid_string,
            message: Fe.message
          }), Me.hd())
        } else if ("trim" === Fe.kind) ee.data = ee.data.trim();
        else if ("includes" === Fe.kind) ee.data.includes(Fe.value, Fe.position) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          code: ke.invalid_string,
          validation: {
            includes: Fe.value,
            position: Fe.position
          },
          message: Fe.message
        }), Me.hd());
        else if ("toLowerCase" === Fe.kind) ee.data = ee.data.toLowerCase();
        else if ("toUpperCase" === Fe.kind) ee.data = ee.data.toUpperCase();
        else if ("startsWith" === Fe.kind) ee.data.startsWith(Fe.value) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          code: ke.invalid_string,
          validation: {
            startsWith: Fe.value
          },
          message: Fe.message
        }), Me.hd());
        else if ("endsWith" === Fe.kind) ee.data.endsWith(Fe.value) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          code: ke.invalid_string,
          validation: {
            endsWith: Fe.value
          },
          message: Fe.message
        }), Me.hd());
        else if ("datetime" === Fe.kind) {
          ((Ee = Fe).precision ? Ee.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Ee.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Ee.precision}}Z$`) : 0 === Ee.precision ? Ee.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : Ee.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
            code: ke.invalid_string,
            validation: "datetime",
            message: Fe.message
          }), Me.hd())
        } else "ip" === Fe.kind ? (Be = ee.data, ("v4" !== (fe = Fe.version) && fe || !Ce.test(Be)) && ("v6" !== fe && fe || !We.test(Be)) && (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          validation: "ip",
          code: ke.invalid_string,
          message: Fe.message
        }), Me.hd())) : Qe.assertNever(Fe);
        var Be, fe, Ee;
        return {
          status: Me.value,
          value: ee.data
        }
      }
      _regex(ee, Me, Pe) {
        return this.refinement((Me => ee.test(Me)), {
          validation: Me,
          code: ke.invalid_string,
          ...Ae.errToObj(Pe)
        })
      }
      _addCheck(ee) {
        return new Ye({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      email(ee) {
        return this._addCheck({
          kind: "email",
          ...Ae.errToObj(ee)
        })
      }
      url(ee) {
        return this._addCheck({
          kind: "url",
          ...Ae.errToObj(ee)
        })
      }
      emoji(ee) {
        return this._addCheck({
          kind: "emoji",
          ...Ae.errToObj(ee)
        })
      }
      uuid(ee) {
        return this._addCheck({
          kind: "uuid",
          ...Ae.errToObj(ee)
        })
      }
      cuid(ee) {
        return this._addCheck({
          kind: "cuid",
          ...Ae.errToObj(ee)
        })
      }
      cuid2(ee) {
        return this._addCheck({
          kind: "cuid2",
          ...Ae.errToObj(ee)
        })
      }
      ulid(ee) {
        return this._addCheck({
          kind: "ulid",
          ...Ae.errToObj(ee)
        })
      }
      ip(ee) {
        return this._addCheck({
          kind: "ip",
          ...Ae.errToObj(ee)
        })
      }
      datetime(ee) {
        var Me;
        return "string" === typeof ee ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: ee
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ee || void 0 === ee ? void 0 : ee.precision) ? null : null === ee || void 0 === ee ? void 0 : ee.precision,
          offset: null !== (Me = null === ee || void 0 === ee ? void 0 : ee.offset) && void 0 !== Me && Me,
          ...Ae.errToObj(null === ee || void 0 === ee ? void 0 : ee.message)
        })
      }
      regex(ee, Me) {
        return this._addCheck({
          kind: "regex",
          regex: ee,
          ...Ae.errToObj(Me)
        })
      }
      includes(ee, Me) {
        return this._addCheck({
          kind: "includes",
          value: ee,
          position: null === Me || void 0 === Me ? void 0 : Me.position,
          ...Ae.errToObj(null === Me || void 0 === Me ? void 0 : Me.message)
        })
      }
      startsWith(ee, Me) {
        return this._addCheck({
          kind: "startsWith",
          value: ee,
          ...Ae.errToObj(Me)
        })
      }
      endsWith(ee, Me) {
        return this._addCheck({
          kind: "endsWith",
          value: ee,
          ...Ae.errToObj(Me)
        })
      }
      min(ee, Me) {
        return this._addCheck({
          kind: "min",
          value: ee,
          ...Ae.errToObj(Me)
        })
      }
      max(ee, Me) {
        return this._addCheck({
          kind: "max",
          value: ee,
          ...Ae.errToObj(Me)
        })
      }
      length(ee, Me) {
        return this._addCheck({
          kind: "length",
          value: ee,
          ...Ae.errToObj(Me)
        })
      }
      nonempty(ee) {
        return this.min(1, Ae.errToObj(ee))
      }
      trim() {
        return new Ye({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Ye({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Ye({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ee => "datetime" === ee.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ee => "email" === ee.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ee => "url" === ee.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ee => "emoji" === ee.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ee => "uuid" === ee.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ee => "cuid" === ee.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ee => "cuid2" === ee.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ee => "ulid" === ee.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ee => "ip" === ee.kind))
      }
      get minLength() {
        let ee = null;
        for (const Me of this._def.checks) "min" === Me.kind && (null === ee || Me.value > ee) && (ee = Me.value);
        return ee
      }
      get maxLength() {
        let ee = null;
        for (const Me of this._def.checks) "max" === Me.kind && (null === ee || Me.value < ee) && (ee = Me.value);
        return ee
      }
    }

    function Te(ee, Me) {
      const Pe = (ee.toString().split(".")[1] || "").length,
        Be = (Me.toString().split(".")[1] || "").length,
        fe = Pe > Be ? Pe : Be;
      return parseInt(ee.toFixed(fe).replace(".", "")) % parseInt(Me.toFixed(fe).replace(".", "")) / Math.pow(10, fe)
    }
    Ye.create = ee => {
      var Me;
      return new Ye({
        checks: [],
        typeName: XM.ZodString,
        coerce: null !== (Me = null === ee || void 0 === ee ? void 0 : ee.coerce) && void 0 !== Me && Me,
        ...we(ee)
      })
    };
    class xe extends Je {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ee) {
        this._def.coerce && (ee.data = Number(ee.data));
        if (this._getType(ee) !== Ue.number) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.number,
            received: Me.parsedType
          }), Se
        }
        let Me;
        const Pe = new Ze;
        for (const Be of this._def.checks)
          if ("int" === Be.kind) Qe.isInteger(ee.data) || (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
            code: ke.invalid_type,
            expected: "integer",
            received: "float",
            message: Be.message
          }), Pe.hd());
          else if ("min" === Be.kind) {
          (Be.inclusive ? ee.data < Be.value : ee.data <= Be.value) && (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
            code: ke.too_small,
            minimum: Be.value,
            type: "number",
            inclusive: Be.inclusive,
            exact: !1,
            message: Be.message
          }), Pe.hd())
        } else if ("max" === Be.kind) {
          (Be.inclusive ? ee.data > Be.value : ee.data >= Be.value) && (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
            code: ke.too_big,
            maximum: Be.value,
            type: "number",
            inclusive: Be.inclusive,
            exact: !1,
            message: Be.message
          }), Pe.hd())
        } else "multipleOf" === Be.kind ? 0 !== Te(ee.data, Be.value) && (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
          code: ke.not_multiple_of,
          multipleOf: Be.value,
          message: Be.message
        }), Pe.hd()) : "finite" === Be.kind ? Number.isFinite(ee.data) || (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
          code: ke.not_finite,
          message: Be.message
        }), Pe.hd()) : Qe.assertNever(Be);
        return {
          status: Pe.value,
          value: ee.data
        }
      }
      gte(ee, Me) {
        return this.setLimit("min", ee, !0, Ae.toString(Me))
      }
      gt(ee, Me) {
        return this.setLimit("min", ee, !1, Ae.toString(Me))
      }
      lte(ee, Me) {
        return this.setLimit("max", ee, !0, Ae.toString(Me))
      }
      lt(ee, Me) {
        return this.setLimit("max", ee, !1, Ae.toString(Me))
      }
      setLimit(ee, Me, Pe, Be) {
        return new xe({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ee,
            value: Me,
            inclusive: Pe,
            message: Ae.toString(Be)
          }]
        })
      }
      _addCheck(ee) {
        return new xe({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      int(ee) {
        return this._addCheck({
          kind: "int",
          message: Ae.toString(ee)
        })
      }
      positive(ee) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Ae.toString(ee)
        })
      }
      negative(ee) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Ae.toString(ee)
        })
      }
      nonpositive(ee) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Ae.toString(ee)
        })
      }
      nonnegative(ee) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Ae.toString(ee)
        })
      }
      multipleOf(ee, Me) {
        return this._addCheck({
          kind: "multipleOf",
          value: ee,
          message: Ae.toString(Me)
        })
      }
      finite(ee) {
        return this._addCheck({
          kind: "finite",
          message: Ae.toString(ee)
        })
      }
      safe(ee) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Ae.toString(ee)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Ae.toString(ee)
        })
      }
      get minValue() {
        let ee = null;
        for (const Me of this._def.checks) "min" === Me.kind && (null === ee || Me.value > ee) && (ee = Me.value);
        return ee
      }
      get maxValue() {
        let ee = null;
        for (const Me of this._def.checks) "max" === Me.kind && (null === ee || Me.value < ee) && (ee = Me.value);
        return ee
      }
      get isInt() {
        return !!this._def.checks.find((ee => "int" === ee.kind || "multipleOf" === ee.kind && Qe.isInteger(ee.value)))
      }
      get isFinite() {
        let ee = null,
          Me = null;
        for (const Pe of this._def.checks) {
          if ("finite" === Pe.kind || "int" === Pe.kind || "multipleOf" === Pe.kind) return !0;
          "min" === Pe.kind ? (null === Me || Pe.value > Me) && (Me = Pe.value) : "max" === Pe.kind && (null === ee || Pe.value < ee) && (ee = Pe.value)
        }
        return Number.isFinite(Me) && Number.isFinite(ee)
      }
    }
    xe.create = ee => new xe({
      checks: [],
      typeName: XM.ZodNumber,
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      ...we(ee)
    });
    class He extends Je {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ee) {
        this._def.coerce && (ee.data = BigInt(ee.data));
        if (this._getType(ee) !== Ue.bigint) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.bigint,
            received: Me.parsedType
          }), Se
        }
        let Me;
        const Pe = new Ze;
        for (const Be of this._def.checks)
          if ("min" === Be.kind) {
            (Be.inclusive ? ee.data < Be.value : ee.data <= Be.value) && (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
              code: ke.too_small,
              type: "bigint",
              minimum: Be.value,
              inclusive: Be.inclusive,
              message: Be.message
            }), Pe.hd())
          } else if ("max" === Be.kind) {
          (Be.inclusive ? ee.data > Be.value : ee.data >= Be.value) && (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
            code: ke.too_big,
            type: "bigint",
            maximum: Be.value,
            inclusive: Be.inclusive,
            message: Be.message
          }), Pe.hd())
        } else "multipleOf" === Be.kind ? ee.data % Be.value !== BigInt(0) && (Me = this._getOrReturnCtx(ee, Me), ue(Me, {
          code: ke.not_multiple_of,
          multipleOf: Be.value,
          message: Be.message
        }), Pe.hd()) : Qe.assertNever(Be);
        return {
          status: Pe.value,
          value: ee.data
        }
      }
      gte(ee, Me) {
        return this.setLimit("min", ee, !0, Ae.toString(Me))
      }
      gt(ee, Me) {
        return this.setLimit("min", ee, !1, Ae.toString(Me))
      }
      lte(ee, Me) {
        return this.setLimit("max", ee, !0, Ae.toString(Me))
      }
      lt(ee, Me) {
        return this.setLimit("max", ee, !1, Ae.toString(Me))
      }
      setLimit(ee, Me, Pe, Be) {
        return new He({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ee,
            value: Me,
            inclusive: Pe,
            message: Ae.toString(Be)
          }]
        })
      }
      _addCheck(ee) {
        return new He({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      positive(ee) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Ae.toString(ee)
        })
      }
      negative(ee) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Ae.toString(ee)
        })
      }
      nonpositive(ee) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Ae.toString(ee)
        })
      }
      nonnegative(ee) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Ae.toString(ee)
        })
      }
      multipleOf(ee, Me) {
        return this._addCheck({
          kind: "multipleOf",
          value: ee,
          message: Ae.toString(Me)
        })
      }
      get minValue() {
        let ee = null;
        for (const Me of this._def.checks) "min" === Me.kind && (null === ee || Me.value > ee) && (ee = Me.value);
        return ee
      }
      get maxValue() {
        let ee = null;
        for (const Me of this._def.checks) "max" === Me.kind && (null === ee || Me.value < ee) && (ee = Me.value);
        return ee
      }
    }
    He.create = ee => {
      var Me;
      return new He({
        checks: [],
        typeName: XM.ZodBigInt,
        coerce: null !== (Me = null === ee || void 0 === ee ? void 0 : ee.coerce) && void 0 !== Me && Me,
        ...we(ee)
      })
    };
    class qe extends Je {
      _parse(ee) {
        this._def.coerce && (ee.data = Boolean(ee.data));
        if (this._getType(ee) !== Ue.boolean) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.boolean,
            received: Me.parsedType
          }), Se
        }
        return Ie(ee.data)
      }
    }
    qe.create = ee => new qe({
      typeName: XM.ZodBoolean,
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      ...we(ee)
    });
    class ze extends Je {
      _parse(ee) {
        this._def.coerce && (ee.data = new Date(ee.data));
        if (this._getType(ee) !== Ue.date) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.date,
            received: Me.parsedType
          }), Se
        }
        if (isNaN(ee.data.getTime())) {
          return ue(this._getOrReturnCtx(ee), {
            code: ke.invalid_date
          }), Se
        }
        const Me = new Ze;
        let Pe;
        for (const Be of this._def.checks) "min" === Be.kind ? ee.data.getTime() < Be.value && (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          code: ke.too_small,
          message: Be.message,
          inclusive: !0,
          exact: !1,
          minimum: Be.value,
          type: "date"
        }), Me.hd()) : "max" === Be.kind ? ee.data.getTime() > Be.value && (Pe = this._getOrReturnCtx(ee, Pe), ue(Pe, {
          code: ke.too_big,
          message: Be.message,
          inclusive: !0,
          exact: !1,
          maximum: Be.value,
          type: "date"
        }), Me.hd()) : Qe.assertNever(Be);
        return {
          status: Me.value,
          value: new Date(ee.data.getTime())
        }
      }
      _addCheck(ee) {
        return new ze({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      min(ee, Me) {
        return this._addCheck({
          kind: "min",
          value: ee.getTime(),
          message: Ae.toString(Me)
        })
      }
      max(ee, Me) {
        return this._addCheck({
          kind: "max",
          value: ee.getTime(),
          message: Ae.toString(Me)
        })
      }
      get minDate() {
        let ee = null;
        for (const Me of this._def.checks) "min" === Me.kind && (null === ee || Me.value > ee) && (ee = Me.value);
        return null != ee ? new Date(ee) : null
      }
      get maxDate() {
        let ee = null;
        for (const Me of this._def.checks) "max" === Me.kind && (null === ee || Me.value < ee) && (ee = Me.value);
        return null != ee ? new Date(ee) : null
      }
    }
    ze.create = ee => new ze({
      checks: [],
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      typeName: XM.ZodDate,
      ...we(ee)
    });
    class pe extends Je {
      _parse(ee) {
        if (this._getType(ee) !== Ue.symbol) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.symbol,
            received: Me.parsedType
          }), Se
        }
        return Ie(ee.data)
      }
    }
    pe.create = ee => new pe({
      typeName: XM.ZodSymbol,
      ...we(ee)
    });
    class ce extends Je {
      _parse(ee) {
        if (this._getType(ee) !== Ue.undefined) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.undefined,
            received: Me.parsedType
          }), Se
        }
        return Ie(ee.data)
      }
    }
    ce.create = ee => new ce({
      typeName: XM.ZodUndefined,
      ...we(ee)
    });
    class je extends Je {
      _parse(ee) {
        if (this._getType(ee) !== Ue.null) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.null,
            received: Me.parsedType
          }), Se
        }
        return Ie(ee.data)
      }
    }
    je.create = ee => new je({
      typeName: XM.ZodNull,
      ...we(ee)
    });
    class se extends Je {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ee) {
        return Ie(ee.data)
      }
    }
    se.create = ee => new se({
      typeName: XM.ZodAny,
      ...we(ee)
    });
    class he extends Je {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ee) {
        return Ie(ee.data)
      }
    }
    he.create = ee => new he({
      typeName: XM.ZodUnknown,
      ...we(ee)
    });
    class te extends Je {
      _parse(ee) {
        const Me = this._getOrReturnCtx(ee);
        return ue(Me, {
          code: ke.invalid_type,
          expected: Ue.never,
          received: Me.parsedType
        }), Se
      }
    }
    te.create = ee => new te({
      typeName: XM.ZodNever,
      ...we(ee)
    });
    class eM extends Je {
      _parse(ee) {
        if (this._getType(ee) !== Ue.undefined) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.void,
            received: Me.parsedType
          }), Se
        }
        return Ie(ee.data)
      }
    }
    eM.create = ee => new eM({
      typeName: XM.ZodVoid,
      ...we(ee)
    });
    class MM extends Je {
      _parse(ee) {
        const {
          ctx: Me,
          status: Pe
        } = this._processInputParams(ee), Be = this._def;
        if (Me.parsedType !== Ue.array) return ue(Me, {
          code: ke.invalid_type,
          expected: Ue.array,
          received: Me.parsedType
        }), Se;
        if (null !== Be.exactLength) {
          const ee = Me.data.length > Be.exactLength.value,
            fe = Me.data.length < Be.exactLength.value;
          (ee || fe) && (ue(Me, {
            code: ee ? ke.too_big : ke.too_small,
            minimum: fe ? Be.exactLength.value : void 0,
            maximum: ee ? Be.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Be.exactLength.message
          }), Pe.hd())
        }
        if (null !== Be.minLength && Me.data.length < Be.minLength.value && (ue(Me, {
            code: ke.too_small,
            minimum: Be.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Be.minLength.message
          }), Pe.hd()), null !== Be.maxLength && Me.data.length > Be.maxLength.value && (ue(Me, {
            code: ke.too_big,
            maximum: Be.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Be.maxLength.message
          }), Pe.hd()), Me.common.async) return Promise.all([...Me.data].map(((ee, Pe) => Be.type._parseAsync(new ae(Me, ee, Me.path, Pe))))).then((ee => Ze.mergeArray(Pe, ee)));
        const fe = [...Me.data].map(((ee, Pe) => Be.type._parseSync(new ae(Me, ee, Me.path, Pe))));
        return Ze.mergeArray(Pe, fe)
      }
      get element() {
        return this._def.type
      }
      min(ee, Me) {
        return new MM({
          ...this._def,
          minLength: {
            value: ee,
            message: Ae.toString(Me)
          }
        })
      }
      max(ee, Me) {
        return new MM({
          ...this._def,
          maxLength: {
            value: ee,
            message: Ae.toString(Me)
          }
        })
      }
      length(ee, Me) {
        return new MM({
          ...this._def,
          exactLength: {
            value: ee,
            message: Ae.toString(Me)
          }
        })
      }
      nonempty(ee) {
        return this.min(1, ee)
      }
    }

    function PM(ee) {
      if (ee instanceof BM) {
        const Me = {};
        for (const Pe in ee.shape) {
          const Be = ee.shape[Pe];
          Me[Pe] = rM.create(PM(Be))
        }
        return new BM({
          ...ee._def,
          shape: () => Me
        })
      }
      return ee instanceof MM ? new MM({
        ...ee._def,
        type: PM(ee.element)
      }) : ee instanceof rM ? rM.create(PM(ee.unwrap())) : ee instanceof IM ? IM.create(PM(ee.unwrap())) : ee instanceof gM ? gM.create(ee.items.map((ee => PM(ee)))) : ee
    }
    MM.create = (ee, Me) => new MM({
      type: ee,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: XM.ZodArray,
      ...we(Me)
    });
    class BM extends Je {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ee = this._def.shape(),
          Me = Qe.objectKeys(ee);
        return this._cached = {
          shape: ee,
          keys: Me
        }
      }
      _parse(ee) {
        if (this._getType(ee) !== Ue.object) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.object,
            received: Me.parsedType
          }), Se
        }
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee), {
          shape: Be,
          keys: fe
        } = this._getCached(), Ee = [];
        if (!(this._def.catchall instanceof te && "strip" === this._def.unknownKeys))
          for (const Qe in Pe.data) fe.includes(Qe) || Ee.push(Qe);
        const Ne = [];
        for (const Qe of fe) {
          const ee = Be[Qe],
            Me = Pe.data[Qe];
          Ne.push({
            key: {
              status: "valid",
              value: Qe
            },
            value: ee._parse(new ae(Pe, Me, Pe.path, Qe)),
            alwaysSet: Qe in Pe.data
          })
        }
        if (this._def.catchall instanceof te) {
          const ee = this._def.unknownKeys;
          if ("passthrough" === ee)
            for (const Me of Ee) Ne.push({
              key: {
                status: "valid",
                value: Me
              },
              value: {
                status: "valid",
                value: Pe.data[Me]
              }
            });
          else if ("strict" === ee) Ee.length > 0 && (ue(Pe, {
            code: ke.unrecognized_keys,
            keys: Ee
          }), Me.hd());
          else if ("strip" !== ee) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ee = this._def.catchall;
          for (const Me of Ee) {
            const Be = Pe.data[Me];
            Ne.push({
              key: {
                status: "valid",
                value: Me
              },
              value: ee._parse(new ae(Pe, Be, Pe.path, Me)),
              alwaysSet: Me in Pe.data
            })
          }
        }
        return Pe.common.async ? Promise.resolve().then((async () => {
          const ee = [];
          for (const Me of Ne) {
            const Pe = await Me.key;
            ee.push({
              key: Pe,
              value: await Me.value,
              alwaysSet: Me.alwaysSet
            })
          }
          return ee
        })).then((ee => Ze.mergeObjectSync(Me, ee))) : Ze.mergeObjectSync(Me, Ne)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ee) {
        return Ae.errToObj, new BM({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ee ? {
            errorMap: (Me, Pe) => {
              var Be, fe, Ee, Ne;
              const Qe = null !== (Ee = null === (fe = (Be = this._def).errorMap) || void 0 === fe ? void 0 : fe.call(Be, Me, Pe).message) && void 0 !== Ee ? Ee : Pe.defaultError;
              return "unrecognized_keys" === Me.code ? {
                message: null !== (Ne = Ae.errToObj(ee).message) && void 0 !== Ne ? Ne : Qe
              } : {
                message: Qe
              }
            }
          } : {}
        })
      }
      strip() {
        return new BM({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new BM({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ee) {
        return new BM({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ee
          })
        })
      }
      merge(ee) {
        return new BM({
          unknownKeys: ee._def.unknownKeys,
          catchall: ee._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ee._def.shape()
          }),
          typeName: XM.ZodObject
        })
      }
      setKey(ee, Me) {
        return this.augment({
          [ee]: Me
        })
      }
      catchall(ee) {
        return new BM({
          ...this._def,
          catchall: ee
        })
      }
      ki(ee) {
        const Me = {};
        return Qe.objectKeys(ee).forEach((Pe => {
          ee[Pe] && this.shape[Pe] && (Me[Pe] = this.shape[Pe])
        })), new BM({
          ...this._def,
          shape: () => Me
        })
      }
      omit(ee) {
        const Me = {};
        return Qe.objectKeys(this.shape).forEach((Pe => {
          ee[Pe] || (Me[Pe] = this.shape[Pe])
        })), new BM({
          ...this._def,
          shape: () => Me
        })
      }
      deepPartial() {
        return PM(this)
      }
      partial(ee) {
        const Me = {};
        return Qe.objectKeys(this.shape).forEach((Pe => {
          const Be = this.shape[Pe];
          ee && !ee[Pe] ? Me[Pe] = Be : Me[Pe] = Be.optional()
        })), new BM({
          ...this._def,
          shape: () => Me
        })
      }
      required(ee) {
        const Me = {};
        return Qe.objectKeys(this.shape).forEach((Pe => {
          if (ee && !ee[Pe]) Me[Pe] = this.shape[Pe];
          else {
            let ee = this.shape[Pe];
            for (; ee instanceof rM;) ee = ee._def.innerType;
            Me[Pe] = ee
          }
        })), new BM({
          ...this._def,
          shape: () => Me
        })
      }
      keyof() {
        return OM(Qe.objectKeys(this.shape))
      }
    }
    BM.create = (ee, Me) => new BM({
      shape: () => ee,
      unknownKeys: "strip",
      catchall: te.create(),
      typeName: XM.ZodObject,
      ...we(Me)
    }), BM.strictCreate = (ee, Me) => new BM({
      shape: () => ee,
      unknownKeys: "strict",
      catchall: te.create(),
      typeName: XM.ZodObject,
      ...we(Me)
    }), BM.lazycreate = (ee, Me) => new BM({
      shape: ee,
      unknownKeys: "strip",
      catchall: te.create(),
      typeName: XM.ZodObject,
      ...we(Me)
    });
    class fM extends Je {
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee), Pe = this._def.options;
        if (Me.common.async) return Promise.all(Pe.map((async ee => {
          const Pe = {
            ...Me,
            common: {
              ...Me.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ee._parseAsync({
              data: Me.data,
              path: Me.path,
              parent: Pe
            }),
            ctx: Pe
          }
        }))).then((function(ee) {
          for (const Me of ee)
            if ("valid" === Me.result.status) return Me.result;
          for (const Be of ee)
            if ("hd" === Be.result.status) return Me.common.issues.push(...Be.ctx.common.issues), Be.result;
          const Pe = ee.map((ee => new ie(ee.ctx.common.issues)));
          return ue(Me, {
            code: ke.invalid_union,
            unionErrors: Pe
          }), Se
        }));
        {
          let ee;
          const Be = [];
          for (const Ee of Pe) {
            const Pe = {
                ...Me,
                common: {
                  ...Me.common,
                  issues: []
                },
                parent: null
              },
              fe = Ee._parseSync({
                data: Me.data,
                path: Me.path,
                parent: Pe
              });
            if ("valid" === fe.status) return fe;
            "hd" !== fe.status || ee || (ee = {
              result: fe,
              ctx: Pe
            }), Pe.common.issues.length && Be.push(Pe.common.issues)
          }
          if (ee) return Me.common.issues.push(...ee.ctx.common.issues), ee.result;
          const fe = Be.map((ee => new ie(ee)));
          return ue(Me, {
            code: ke.invalid_union,
            unionErrors: fe
          }), Se
        }
      }
      get options() {
        return this._def.options
      }
    }
    fM.create = (ee, Me) => new fM({
      options: ee,
      typeName: XM.ZodUnion,
      ...we(Me)
    });
    const EM = ee => ee instanceof dM ? EM(ee.schema) : ee instanceof SM ? EM(ee.innerType()) : ee instanceof mM ? [ee.value] : ee instanceof RM ? ee.options : ee instanceof uM ? Object.keys(ee.enum) : ee instanceof DM ? EM(ee._def.innerType) : ee instanceof ce ? [void 0] : ee instanceof je ? [null] : null;
    class NM extends Je {
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee);
        if (Me.parsedType !== Ue.object) return ue(Me, {
          code: ke.invalid_type,
          expected: Ue.object,
          received: Me.parsedType
        }), Se;
        const Pe = this.discriminator,
          Be = Me.data[Pe],
          fe = this.optionsMap.get(Be);
        return fe ? Me.common.async ? fe._parseAsync({
          data: Me.data,
          path: Me.path,
          parent: Me
        }) : fe._parseSync({
          data: Me.data,
          path: Me.path,
          parent: Me
        }) : (ue(Me, {
          code: ke.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Pe]
        }), Se)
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
      static create(ee, Me, Pe) {
        const Be = new Map;
        for (const fe of Me) {
          const Me = EM(fe.shape[ee]);
          if (!Me) throw new Error(`A discriminator value for key \`${ee}\` could not be extracted from all schema options`);
          for (const Pe of Me) {
            if (Be.has(Pe)) throw new Error(`Discriminator property ${String(ee)} has duplicate value ${String(Pe)}`);
            Be.set(Pe, fe)
          }
        }
        return new NM({
          typeName: XM.ZodDiscriminatedUnion,
          discriminator: ee,
          options: Me,
          optionsMap: Be,
          ...we(Pe)
        })
      }
    }

    function QM(ee, Me) {
      const Pe = Ke(ee),
        Be = Ke(Me);
      if (ee === Me) return {
        valid: !0,
        data: ee
      };
      if (Pe === Ue.object && Be === Ue.object) {
        const Pe = Qe.objectKeys(Me),
          Be = Qe.objectKeys(ee).filter((ee => -1 !== Pe.indexOf(ee))),
          fe = {
            ...ee,
            ...Me
          };
        for (const Ee of Be) {
          const Pe = QM(ee[Ee], Me[Ee]);
          if (!Pe.valid) return {
            valid: !1
          };
          fe[Ee] = Pe.data
        }
        return {
          valid: !0,
          data: fe
        }
      }
      if (Pe === Ue.array && Be === Ue.array) {
        if (ee.length !== Me.length) return {
          valid: !1
        };
        const Pe = [];
        for (let Be = 0; Be < ee.length; Be++) {
          const fe = QM(ee[Be], Me[Be]);
          if (!fe.valid) return {
            valid: !1
          };
          Pe.push(fe.data)
        }
        return {
          valid: !0,
          data: Pe
        }
      }
      return Pe === Ue.date && Be === Ue.date && +ee === +Me ? {
        valid: !0,
        data: ee
      } : {
        valid: !1
      }
    }
    class FM extends Je {
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee), Be = (ee, Be) => {
          if (De(ee) || De(Be)) return Se;
          const fe = QM(ee.value, Be.value);
          return fe.valid ? ((be(ee) || be(Be)) && Me.hd(), {
            status: Me.value,
            value: fe.data
          }) : (ue(Pe, {
            code: ke.invalid_intersection_types
          }), Se)
        };
        return Pe.common.async ? Promise.all([this._def.left._parseAsync({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        }), this._def.right._parseAsync({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        })]).then((ee => {
          let [Me, Pe] = ee;
          return Be(Me, Pe)
        })) : Be(this._def.left._parseSync({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        }), this._def.right._parseSync({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        }))
      }
    }
    FM.create = (ee, Me, Pe) => new FM({
      left: ee,
      right: Me,
      typeName: XM.ZodIntersection,
      ...we(Pe)
    });
    class gM extends Je {
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Ue.array) return ue(Pe, {
          code: ke.invalid_type,
          expected: Ue.array,
          received: Pe.parsedType
        }), Se;
        if (Pe.data.length < this._def.items.length) return ue(Pe, {
          code: ke.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Se;
        !this._def.rest && Pe.data.length > this._def.items.length && (ue(Pe, {
          code: ke.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Me.hd());
        const Be = [...Pe.data].map(((ee, Me) => {
          const Be = this._def.items[Me] || this._def.rest;
          return Be ? Be._parse(new ae(Pe, ee, Pe.path, Me)) : null
        })).filter((ee => !!ee));
        return Pe.common.async ? Promise.all(Be).then((ee => Ze.mergeArray(Me, ee))) : Ze.mergeArray(Me, Be)
      }
      get items() {
        return this._def.items
      }
      rest(ee) {
        return new gM({
          ...this._def,
          rest: ee
        })
      }
    }
    gM.create = (ee, Me) => {
      if (!Array.isArray(ee)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new gM({
        items: ee,
        typeName: XM.ZodTuple,
        rest: null,
        ...we(Me)
      })
    };
    class UM extends Je {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Ue.object) return ue(Pe, {
          code: ke.invalid_type,
          expected: Ue.object,
          received: Pe.parsedType
        }), Se;
        const Be = [],
          fe = this._def.keyType,
          Ee = this._def.valueType;
        for (const Ne in Pe.data) Be.push({
          key: fe._parse(new ae(Pe, Ne, Pe.path, Ne)),
          value: Ee._parse(new ae(Pe, Pe.data[Ne], Pe.path, Ne))
        });
        return Pe.common.async ? Ze.mergeObjectAsync(Me, Be) : Ze.mergeObjectSync(Me, Be)
      }
      get element() {
        return this._def.valueType
      }
      static create(ee, Me, Pe) {
        return new UM(Me instanceof Je ? {
          keyType: ee,
          valueType: Me,
          typeName: XM.ZodRecord,
          ...we(Pe)
        } : {
          keyType: Ye.create(),
          valueType: ee,
          typeName: XM.ZodRecord,
          ...we(Me)
        })
      }
    }
    class KM extends Je {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Ue.map) return ue(Pe, {
          code: ke.invalid_type,
          expected: Ue.map,
          received: Pe.parsedType
        }), Se;
        const Be = this._def.keyType,
          fe = this._def.valueType,
          Ee = [...Pe.data.entries()].map(((ee, Me) => {
            let [Ee, Ne] = ee;
            return {
              key: Be._parse(new ae(Pe, Ee, Pe.path, [Me, "key"])),
              value: fe._parse(new ae(Pe, Ne, Pe.path, [Me, "value"]))
            }
          }));
        if (Pe.common.async) {
          const ee = new Map;
          return Promise.resolve().then((async () => {
            for (const Pe of Ee) {
              const Be = await Pe.key,
                fe = await Pe.value;
              if ("aborted" === Be.status || "aborted" === fe.status) return Se;
              "hd" !== Be.status && "hd" !== fe.status || Me.hd(), ee.set(Be.value, fe.value)
            }
            return {
              status: Me.value,
              value: ee
            }
          }))
        } {
          const ee = new Map;
          for (const Pe of Ee) {
            const Be = Pe.key,
              fe = Pe.value;
            if ("aborted" === Be.status || "aborted" === fe.status) return Se;
            "hd" !== Be.status && "hd" !== fe.status || Me.hd(), ee.set(Be.value, fe.value)
          }
          return {
            status: Me.value,
            value: ee
          }
        }
      }
    }
    KM.create = (ee, Me, Pe) => new KM({
      valueType: Me,
      keyType: ee,
      typeName: XM.ZodMap,
      ...we(Pe)
    });
    class kM extends Je {
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Ue.set) return ue(Pe, {
          code: ke.invalid_type,
          expected: Ue.set,
          received: Pe.parsedType
        }), Se;
        const Be = this._def;
        null !== Be.minSize && Pe.data.size < Be.minSize.value && (ue(Pe, {
          code: ke.too_small,
          minimum: Be.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Be.minSize.message
        }), Me.hd()), null !== Be.maxSize && Pe.data.size > Be.maxSize.value && (ue(Pe, {
          code: ke.too_big,
          maximum: Be.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Be.maxSize.message
        }), Me.hd());
        const fe = this._def.valueType;

        function Ee(ee) {
          const Pe = new Set;
          for (const Be of ee) {
            if ("aborted" === Be.status) return Se;
            "hd" === Be.status && Me.hd(), Pe.add(Be.value)
          }
          return {
            status: Me.value,
            value: Pe
          }
        }
        const Ne = [...Pe.data.values()].map(((ee, Me) => fe._parse(new ae(Pe, ee, Pe.path, Me))));
        return Pe.common.async ? Promise.all(Ne).then((ee => Ee(ee))) : Ee(Ne)
      }
      min(ee, Me) {
        return new kM({
          ...this._def,
          minSize: {
            value: ee,
            message: Ae.toString(Me)
          }
        })
      }
      max(ee, Me) {
        return new kM({
          ...this._def,
          maxSize: {
            value: ee,
            message: Ae.toString(Me)
          }
        })
      }
      size(ee, Me) {
        return this.min(ee, Me).max(ee, Me)
      }
      nonempty(ee) {
        return this.min(1, ee)
      }
    }
    kM.create = (ee, Me) => new kM({
      valueType: ee,
      minSize: null,
      maxSize: null,
      typeName: XM.ZodSet,
      ...we(Me)
    });
    class iM extends Je {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee);
        if (Me.parsedType !== Ue.function) return ue(Me, {
          code: ke.invalid_type,
          expected: Ue.function,
          received: Me.parsedType
        }), Se;

        function Pe(ee, Pe) {
          return Re({
            data: ee,
            path: Me.path,
            errorMaps: [Me.common.contextualErrorMap, Me.schemaErrorMap, Oe(), de].filter((ee => !!ee)),
            issueData: {
              code: ke.invalid_arguments,
              argumentsError: Pe
            }
          })
        }

        function Be(ee, Pe) {
          return Re({
            data: ee,
            path: Me.path,
            errorMaps: [Me.common.contextualErrorMap, Me.schemaErrorMap, Oe(), de].filter((ee => !!ee)),
            issueData: {
              code: ke.invalid_return_type,
              returnTypeError: Pe
            }
          })
        }
        const fe = {
            errorMap: Me.common.contextualErrorMap
          },
          Ee = Me.data;
        if (this._def.returns instanceof ZM) {
          const ee = this;
          return Ie((async function() {
            for (var Me = arguments.length, Ne = new Array(Me), Qe = 0; Qe < Me; Qe++) Ne[Qe] = arguments[Qe];
            const Fe = new ie([]),
              ge = await ee._def.args.parseAsync(Ne, fe).catch((ee => {
                throw Fe.addIssue(Pe(Ne, ee)), Fe
              })),
              Ue = await Reflect.apply(Ee, this, ge);
            return await ee._def.returns._def.type.parseAsync(Ue, fe).catch((ee => {
              throw Fe.addIssue(Be(Ue, ee)), Fe
            }))
          }))
        } {
          const ee = this;
          return Ie((function() {
            for (var Me = arguments.length, Ne = new Array(Me), Qe = 0; Qe < Me; Qe++) Ne[Qe] = arguments[Qe];
            const Fe = ee._def.args.safeParse(Ne, fe);
            if (!Fe.success) throw new ie([Pe(Ne, Fe.error)]);
            const ge = Reflect.apply(Ee, this, Fe.data),
              Ue = ee._def.returns.safeParse(ge, fe);
            if (!Ue.success) throw new ie([Be(ge, Ue.error)]);
            return Ue.data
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
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return new iM({
          ...this._def,
          args: gM.create(Me).rest(he.create())
        })
      }
      returns(ee) {
        return new iM({
          ...this._def,
          returns: ee
        })
      }
      implement(ee) {
        return this.parse(ee)
      }
      strictImplement(ee) {
        return this.parse(ee)
      }
      static create(ee, Me, Pe) {
        return new iM({
          args: ee || gM.create([]).rest(he.create()),
          returns: Me || he.create(),
          typeName: XM.ZodFunction,
          ...we(Pe)
        })
      }
    }
    class dM extends Je {
      get schema() {
        return this._def.getter()
      }
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee);
        return this._def.getter()._parse({
          data: Me.data,
          path: Me.path,
          parent: Me
        })
      }
    }
    dM.create = (ee, Me) => new dM({
      getter: ee,
      typeName: XM.ZodLazy,
      ...we(Me)
    });
    class mM extends Je {
      _parse(ee) {
        if (ee.data !== this._def.value) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            received: Me.data,
            code: ke.invalid_literal,
            expected: this._def.value
          }), Se
        }
        return {
          status: "valid",
          value: ee.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function OM(ee, Me) {
      return new RM({
        values: ee,
        typeName: XM.ZodEnum,
        ...we(Me)
      })
    }
    mM.create = (ee, Me) => new mM({
      value: ee,
      typeName: XM.ZodLiteral,
      ...we(Me)
    });
    class RM extends Je {
      _parse(ee) {
        if ("string" !== typeof ee.data) {
          const Me = this._getOrReturnCtx(ee),
            Pe = this._def.values;
          return ue(Me, {
            expected: Qe.joinValues(Pe),
            received: Me.parsedType,
            code: ke.invalid_type
          }), Se
        }
        if (-1 === this._def.values.indexOf(ee.data)) {
          const Me = this._getOrReturnCtx(ee),
            Pe = this._def.values;
          return ue(Me, {
            received: Me.data,
            code: ke.invalid_enum_value,
            options: Pe
          }), Se
        }
        return Ie(ee.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ee = {};
        for (const Me of this._def.values) ee[Me] = Me;
        return ee
      }
      get Values() {
        const ee = {};
        for (const Me of this._def.values) ee[Me] = Me;
        return ee
      }
      get Enum() {
        const ee = {};
        for (const Me of this._def.values) ee[Me] = Me;
        return ee
      }
      extract(ee) {
        return RM.create(ee)
      }
      exclude(ee) {
        return RM.create(this.options.filter((Me => !ee.includes(Me))))
      }
    }
    RM.create = OM;
    class uM extends Je {
      _parse(ee) {
        const Me = Qe.getValidEnumValues(this._def.values),
          Pe = this._getOrReturnCtx(ee);
        if (Pe.parsedType !== Ue.string && Pe.parsedType !== Ue.number) {
          const ee = Qe.objectValues(Me);
          return ue(Pe, {
            expected: Qe.joinValues(ee),
            received: Pe.parsedType,
            code: ke.invalid_type
          }), Se
        }
        if (-1 === Me.indexOf(ee.data)) {
          const ee = Qe.objectValues(Me);
          return ue(Pe, {
            received: Pe.data,
            code: ke.invalid_enum_value,
            options: ee
          }), Se
        }
        return Ie(ee.data)
      }
      get enum() {
        return this._def.values
      }
    }
    uM.create = (ee, Me) => new uM({
      values: ee,
      typeName: XM.ZodNativeEnum,
      ...we(Me)
    });
    class ZM extends Je {
      unwrap() {
        return this._def.type
      }
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee);
        if (Me.parsedType !== Ue.promise && !1 === Me.common.async) return ue(Me, {
          code: ke.invalid_type,
          expected: Ue.promise,
          received: Me.parsedType
        }), Se;
        const Pe = Me.parsedType === Ue.promise ? Me.data : Promise.resolve(Me.data);
        return Ie(Pe.then((ee => this._def.type.parseAsync(ee, {
          path: Me.path,
          errorMap: Me.common.contextualErrorMap
        }))))
      }
    }
    ZM.create = (ee, Me) => new ZM({
      type: ee,
      typeName: XM.ZodPromise,
      ...we(Me)
    });
    class SM extends Je {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === XM.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee), Be = this._def.effect || null, fe = {
          addIssue: ee => {
            ue(Pe, ee), ee.fatal ? Me.abort() : Me.hd()
          },
          get path() {
            return Pe.path
          }
        };
        if (fe.addIssue = fe.addIssue.bind(fe), "preprocess" === Be.type) {
          const ee = Be.transform(Pe.data, fe);
          return Pe.common.issues.length ? {
            status: "hd",
            value: Pe.data
          } : Pe.common.async ? Promise.resolve(ee).then((ee => this._def.schema._parseAsync({
            data: ee,
            path: Pe.path,
            parent: Pe
          }))) : this._def.schema._parseSync({
            data: ee,
            path: Pe.path,
            parent: Pe
          })
        }
        if ("refinement" === Be.type) {
          const ee = ee => {
            const Me = Be.refinement(ee, fe);
            if (Pe.common.async) return Promise.resolve(Me);
            if (Me instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ee
          };
          if (!1 === Pe.common.async) {
            const Be = this._def.schema._parseSync({
              data: Pe.data,
              path: Pe.path,
              parent: Pe
            });
            return "aborted" === Be.status ? Se : ("hd" === Be.status && Me.hd(), ee(Be.value), {
              status: Me.value,
              value: Be.value
            })
          }
          return this._def.schema._parseAsync({
            data: Pe.data,
            path: Pe.path,
            parent: Pe
          }).then((Pe => "aborted" === Pe.status ? Se : ("hd" === Pe.status && Me.hd(), ee(Pe.value).then((() => ({
            status: Me.value,
            value: Pe.value
          }))))))
        }
        if ("transform" === Be.type) {
          if (!1 === Pe.common.async) {
            const ee = this._def.schema._parseSync({
              data: Pe.data,
              path: Pe.path,
              parent: Pe
            });
            if (!ve(ee)) return ee;
            const Ee = Be.transform(ee.value, fe);
            if (Ee instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Me.value,
              value: Ee
            }
          }
          return this._def.schema._parseAsync({
            data: Pe.data,
            path: Pe.path,
            parent: Pe
          }).then((ee => ve(ee) ? Promise.resolve(Be.transform(ee.value, fe)).then((ee => ({
            status: Me.value,
            value: ee
          }))) : ee))
        }
        Qe.assertNever(Be)
      }
    }
    SM.create = (ee, Me, Pe) => new SM({
      schema: ee,
      typeName: XM.ZodEffects,
      effect: Me,
      ...we(Pe)
    }), SM.createWithPreprocess = (ee, Me, Pe) => new SM({
      schema: Me,
      effect: {
        type: "preprocess",
        transform: ee
      },
      typeName: XM.ZodEffects,
      ...we(Pe)
    });
    class rM extends Je {
      _parse(ee) {
        return this._getType(ee) === Ue.undefined ? Ie(void 0) : this._def.innerType._parse(ee)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    rM.create = (ee, Me) => new rM({
      innerType: ee,
      typeName: XM.ZodOptional,
      ...we(Me)
    });
    class IM extends Je {
      _parse(ee) {
        return this._getType(ee) === Ue.null ? Ie(null) : this._def.innerType._parse(ee)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    IM.create = (ee, Me) => new IM({
      innerType: ee,
      typeName: XM.ZodNullable,
      ...we(Me)
    });
    class DM extends Je {
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee);
        let Pe = Me.data;
        return Me.parsedType === Ue.undefined && (Pe = this._def.defaultValue()), this._def.innerType._parse({
          data: Pe,
          path: Me.path,
          parent: Me
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    DM.create = (ee, Me) => new DM({
      innerType: ee,
      typeName: XM.ZodDefault,
      defaultValue: "function" === typeof Me.default ? Me.default : () => Me.default,
      ...we(Me)
    });
    class bM extends Je {
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee), Pe = {
          ...Me,
          common: {
            ...Me.common,
            issues: []
          }
        }, Be = this._def.innerType._parse({
          data: Pe.data,
          path: Pe.path,
          parent: {
            ...Pe
          }
        });
        return ne(Be) ? Be.then((ee => ({
          status: "valid",
          value: "valid" === ee.status ? ee.value : this._def.catchValue({
            get error() {
              return new ie(Pe.common.issues)
            },
            input: Pe.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Be.status ? Be.value : this._def.catchValue({
            get error() {
              return new ie(Pe.common.issues)
            },
            input: Pe.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    bM.create = (ee, Me) => new bM({
      innerType: ee,
      typeName: XM.ZodCatch,
      catchValue: "function" === typeof Me.catch ? Me.catch : () => Me.catch,
      ...we(Me)
    });
    class vM extends Je {
      _parse(ee) {
        if (this._getType(ee) !== Ue.nan) {
          const Me = this._getOrReturnCtx(ee);
          return ue(Me, {
            code: ke.invalid_type,
            expected: Ue.nan,
            received: Me.parsedType
          }), Se
        }
        return {
          status: "valid",
          value: ee.data
        }
      }
    }
    vM.create = ee => new vM({
      typeName: XM.ZodNaN,
      ...we(ee)
    });
    const nM = Symbol("zod_brand");
    class AM extends Je {
      _parse(ee) {
        const {
          ctx: Me
        } = this._processInputParams(ee), Pe = Me.data;
        return this._def.type._parse({
          data: Pe,
          path: Me.path,
          parent: Me
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class aM extends Je {
      _parse(ee) {
        const {
          status: Me,
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.common.async) {
          return (async () => {
            const ee = await this._def.in._parseAsync({
              data: Pe.data,
              path: Pe.path,
              parent: Pe
            });
            return "aborted" === ee.status ? Se : "hd" === ee.status ? (Me.hd(), re(ee.value)) : this._def.out._parseAsync({
              data: ee.value,
              path: Pe.path,
              parent: Pe
            })
          })()
        } {
          const ee = this._def.in._parseSync({
            data: Pe.data,
            path: Pe.path,
            parent: Pe
          });
          return "aborted" === ee.status ? Se : "hd" === ee.status ? (Me.hd(), {
            status: "hd",
            value: ee.value
          }) : this._def.out._parseSync({
            data: ee.value,
            path: Pe.path,
            parent: Pe
          })
        }
      }
      static create(ee, Me) {
        return new aM({
          in: ee,
          out: Me,
          typeName: XM.ZodPipeline
        })
      }
    }
    class oM extends Je {
      _parse(ee) {
        const Me = this._def.innerType._parse(ee);
        return ve(Me) && (Me.value = Object.freeze(Me.value)), Me
      }
    }
    oM.create = (ee, Me) => new oM({
      innerType: ee,
      typeName: XM.ZodReadonly,
      ...we(Me)
    });
    const wM = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        return ee ? se.create().superRefine(((Be, fe) => {
          var Ee, Ne;
          if (!ee(Be)) {
            const ee = "function" === typeof Me ? Me(Be) : "string" === typeof Me ? {
                message: Me
              } : Me,
              Qe = null === (Ne = null !== (Ee = ee.fatal) && void 0 !== Ee ? Ee : Pe) || void 0 === Ne || Ne,
              Fe = "string" === typeof ee ? {
                message: ee
              } : ee;
            fe.addIssue({
              code: "custom",
              ...Fe,
              fatal: Qe
            })
          }
        })) : se.create()
      },
      JM = {
        object: BM.lazycreate
      };
    var XM;
    ! function(ee) {
      ee.ZodString = "ZodString", ee.ZodNumber = "ZodNumber", ee.ZodNaN = "ZodNaN", ee.ZodBigInt = "ZodBigInt", ee.ZodBoolean = "ZodBoolean", ee.ZodDate = "ZodDate", ee.ZodSymbol = "ZodSymbol", ee.ZodUndefined = "ZodUndefined", ee.ZodNull = "ZodNull", ee.ZodAny = "ZodAny", ee.ZodUnknown = "ZodUnknown", ee.ZodNever = "ZodNever", ee.ZodVoid = "ZodVoid", ee.ZodArray = "ZodArray", ee.ZodObject = "ZodObject", ee.ZodUnion = "ZodUnion", ee.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ee.ZodIntersection = "ZodIntersection", ee.ZodTuple = "ZodTuple", ee.ZodRecord = "ZodRecord", ee.ZodMap = "ZodMap", ee.ZodSet = "ZodSet", ee.ZodFunction = "ZodFunction", ee.ZodLazy = "ZodLazy", ee.ZodLiteral = "ZodLiteral", ee.ZodEnum = "ZodEnum", ee.ZodEffects = "ZodEffects", ee.ZodNativeEnum = "ZodNativeEnum", ee.ZodOptional = "ZodOptional", ee.ZodNullable = "ZodNullable", ee.ZodDefault = "ZodDefault", ee.ZodCatch = "ZodCatch", ee.ZodPromise = "ZodPromise", ee.ZodBranded = "ZodBranded", ee.ZodPipeline = "ZodPipeline", ee.ZodReadonly = "ZodReadonly"
    }(XM || (XM = {}));
    const lM = Ye.create,
      GM = xe.create,
      VM = vM.create,
      yM = He.create,
      LM = qe.create,
      CM = ze.create,
      WM = pe.create,
      YM = ce.create,
      TM = je.create,
      xM = se.create,
      HM = he.create,
      qM = te.create,
      zM = eM.create,
      pM = MM.create,
      cM = BM.create,
      jM = BM.strictCreate,
      sM = fM.create,
      hM = NM.create,
      tM = FM.create,
      eP = gM.create,
      MP = UM.create,
      PP = KM.create,
      BP = kM.create,
      fP = iM.create,
      EP = dM.create,
      NP = mM.create,
      QP = RM.create,
      FP = uM.create,
      gP = ZM.create,
      UP = SM.create,
      KP = rM.create,
      kP = IM.create,
      iP = SM.createWithPreprocess,
      dP = aM.create,
      mP = {
        string: ee => Ye.create({
          ...ee,
          coerce: !0
        }),
        number: ee => xe.create({
          ...ee,
          coerce: !0
        }),
        boolean: ee => qe.create({
          ...ee,
          coerce: !0
        }),
        bigint: ee => He.create({
          ...ee,
          coerce: !0
        }),
        date: ee => ze.create({
          ...ee,
          coerce: !0
        })
      },
      OP = Se;
    var RP = Object.freeze({
        __proto__: null,
        defaultErrorMap: de,
        setErrorMap: function(ee) {
          me = ee
        },
        getErrorMap: Oe,
        makeIssue: Re,
        EMPTY_PATH: [],
        addIssueToContext: ue,
        ParseStatus: Ze,
        INVALID: Se,
        DIRTY: re,
        OK: Ie,
        isAborted: De,
        isDirty: be,
        isValid: ve,
        isAsync: ne,
        get util() {
          return Qe
        },
        get objectUtil() {
          return Fe
        },
        ZodParsedType: Ue,
        getParsedType: Ke,
        ZodType: Je,
        ZodString: Ye,
        ZodNumber: xe,
        ZodBigInt: He,
        ZodBoolean: qe,
        ZodDate: ze,
        ZodSymbol: pe,
        ZodUndefined: ce,
        ZodNull: je,
        ZodAny: se,
        ZodUnknown: he,
        ZodNever: te,
        ZodVoid: eM,
        ZodArray: MM,
        ZodObject: BM,
        ZodUnion: fM,
        ZodDiscriminatedUnion: NM,
        ZodIntersection: FM,
        ZodTuple: gM,
        ZodRecord: UM,
        ZodMap: KM,
        ZodSet: kM,
        ZodFunction: iM,
        ZodLazy: dM,
        ZodLiteral: mM,
        ZodEnum: RM,
        ZodNativeEnum: uM,
        ZodPromise: ZM,
        ZodEffects: SM,
        ZodTransformer: SM,
        ZodOptional: rM,
        ZodNullable: IM,
        ZodDefault: DM,
        ZodCatch: bM,
        ZodNaN: vM,
        BRAND: nM,
        ZodBranded: AM,
        ZodPipeline: aM,
        ZodReadonly: oM,
        custom: wM,
        Schema: Je,
        ZodSchema: Je,
        late: JM,
        get ZodFirstPartyTypeKind() {
          return XM
        },
        coerce: mP,
        any: xM,
        array: pM,
        bigint: yM,
        boolean: LM,
        date: CM,
        discriminatedUnion: hM,
        effect: UP,
        enum: QP,
        function: fP,
        instanceof: function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ee.name}`
          };
          return wM((Me => Me instanceof ee), Me)
        },
        intersection: tM,
        lazy: EP,
        literal: NP,
        map: PP,
        nan: VM,
        nativeEnum: FP,
        never: qM,
        null: TM,
        nullable: kP,
        number: GM,
        object: cM,
        oboolean: () => LM().optional(),
        onumber: () => GM().optional(),
        optional: KP,
        ostring: () => lM().optional(),
        pipeline: dP,
        preprocess: iP,
        promise: gP,
        record: MP,
        set: BP,
        strictObject: jM,
        string: lM,
        symbol: WM,
        transformer: UP,
        tuple: eP,
        undefined: YM,
        union: sM,
        unknown: HM,
        void: zM,
        NEVER: OP,
        ZodIssueCode: ke,
        quotelessJson: ee => JSON.stringify(ee, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: ie
      }),
      uP = {
        exports: {}
      };
    ! function(ee) {
      var Me = function(ee) {
        var Pe = 1e7,
          Be = 9007199254740992,
          fe = ke(Be),
          Ee = "0123456789abcdefghijklmnopqrstuvwxyz",
          Ne = "function" === typeof BigInt;

        function Qe(ee, Me, Pe, Be) {
          return "undefined" === typeof ee ? Qe[0] : "undefined" !== typeof Me && (10 !== +Me || Pe) ? qe(ee, Me, Pe, Be) : se(ee)
        }

        function Fe(ee, Me) {
          this.value = ee, this.sign = Me, this.isSmall = !1
        }

        function ge(ee) {
          this.value = ee, this.sign = ee < 0, this.isSmall = !0
        }

        function Ue(ee) {
          this.value = ee
        }

        function Ke(ee) {
          return -Be < ee && ee < Be
        }

        function ke(ee) {
          return ee < 1e7 ? [ee] : ee < 1e14 ? [ee % 1e7, Math.floor(ee / 1e7)] : [ee % 1e7, Math.floor(ee / 1e7) % 1e7, Math.floor(ee / 1e14)]
        }

        function ie(ee) {
          de(ee);
          var Me = ee.length;
          if (Me < 4 && we(ee, fe) < 0) switch (Me) {
            case 0:
              return 0;
            case 1:
              return ee[0];
            case 2:
              return ee[0] + ee[1] * Pe;
            default:
              return ee[0] + (ee[1] + ee[2] * Pe) * Pe
          }
          return ee
        }

        function de(ee) {
          for (var Me = ee.length; 0 === ee[--Me];);
          ee.length = Me + 1
        }

        function me(ee) {
          for (var Me = new Array(ee), Pe = -1; ++Pe < ee;) Me[Pe] = 0;
          return Me
        }

        function Oe(ee) {
          return ee > 0 ? Math.floor(ee) : Math.ceil(ee)
        }

        function Re(ee, Me) {
          var Be, fe, Ee = ee.length,
            Ne = Me.length,
            Qe = new Array(Ee),
            Fe = 0,
            ge = Pe;
          for (fe = 0; fe < Ne; fe++) Fe = (Be = ee[fe] + Me[fe] + Fe) >= ge ? 1 : 0, Qe[fe] = Be - Fe * ge;
          for (; fe < Ee;) Fe = (Be = ee[fe] + Fe) === ge ? 1 : 0, Qe[fe++] = Be - Fe * ge;
          return Fe > 0 && Qe.push(Fe), Qe
        }

        function ue(ee, Me) {
          return ee.length >= Me.length ? Re(ee, Me) : Re(Me, ee)
        }

        function Ze(ee, Me) {
          var Be, fe, Ee = ee.length,
            Ne = new Array(Ee),
            Qe = Pe;
          for (fe = 0; fe < Ee; fe++) Be = ee[fe] - Qe + Me, Me = Math.floor(Be / Qe), Ne[fe] = Be - Me * Qe, Me += 1;
          for (; Me > 0;) Ne[fe++] = Me % Qe, Me = Math.floor(Me / Qe);
          return Ne
        }

        function Se(ee, Me) {
          var Be, fe, Ee = ee.length,
            Ne = Me.length,
            Qe = new Array(Ee),
            Fe = 0,
            ge = Pe;
          for (Be = 0; Be < Ne; Be++)(fe = ee[Be] - Fe - Me[Be]) < 0 ? (fe += ge, Fe = 1) : Fe = 0, Qe[Be] = fe;
          for (Be = Ne; Be < Ee; Be++) {
            if (!((fe = ee[Be] - Fe) < 0)) {
              Qe[Be++] = fe;
              break
            }
            fe += ge, Qe[Be] = fe
          }
          for (; Be < Ee; Be++) Qe[Be] = ee[Be];
          return de(Qe), Qe
        }

        function re(ee, Me, Be) {
          var fe, Ee, Ne = ee.length,
            Qe = new Array(Ne),
            Ue = -Me,
            Ke = Pe;
          for (fe = 0; fe < Ne; fe++) Ee = ee[fe] + Ue, Ue = Math.floor(Ee / Ke), Ee %= Ke, Qe[fe] = Ee < 0 ? Ee + Ke : Ee;
          return "number" === typeof(Qe = ie(Qe)) ? (Be && (Qe = -Qe), new ge(Qe)) : new Fe(Qe, Be)
        }

        function Ie(ee, Me) {
          var Be, fe, Ee, Ne, Qe = ee.length,
            Fe = Me.length,
            ge = me(Qe + Fe),
            Ue = Pe;
          for (Ee = 0; Ee < Qe; ++Ee) {
            Ne = ee[Ee];
            for (var Ke = 0; Ke < Fe; ++Ke) Be = Ne * Me[Ke] + ge[Ee + Ke], fe = Math.floor(Be / Ue), ge[Ee + Ke] = Be - fe * Ue, ge[Ee + Ke + 1] += fe
          }
          return de(ge), ge
        }

        function De(ee, Me) {
          var Be, fe, Ee = ee.length,
            Ne = new Array(Ee),
            Qe = Pe,
            Fe = 0;
          for (fe = 0; fe < Ee; fe++) Be = ee[fe] * Me + Fe, Fe = Math.floor(Be / Qe), Ne[fe] = Be - Fe * Qe;
          for (; Fe > 0;) Ne[fe++] = Fe % Qe, Fe = Math.floor(Fe / Qe);
          return Ne
        }

        function be(ee, Me) {
          for (var Pe = []; Me-- > 0;) Pe.push(0);
          return Pe.concat(ee)
        }

        function ve(ee, Me) {
          var Pe = Math.max(ee.length, Me.length);
          if (Pe <= 30) return Ie(ee, Me);
          Pe = Math.ceil(Pe / 2);
          var Be = ee.slice(Pe),
            fe = ee.slice(0, Pe),
            Ee = Me.slice(Pe),
            Ne = Me.slice(0, Pe),
            Qe = ve(fe, Ne),
            Fe = ve(Be, Ee),
            ge = ve(ue(fe, Be), ue(Ne, Ee)),
            Ue = ue(ue(Qe, be(Se(Se(ge, Qe), Fe), Pe)), be(Fe, 2 * Pe));
          return de(Ue), Ue
        }

        function ne(ee, Me, Be) {
          return new Fe(ee < Pe ? De(Me, ee) : Ie(Me, ke(ee)), Be)
        }

        function Ae(ee) {
          var Me, Be, fe, Ee, Ne = ee.length,
            Qe = me(Ne + Ne),
            Fe = Pe;
          for (fe = 0; fe < Ne; fe++) {
            Be = 0 - (Ee = ee[fe]) * Ee;
            for (var ge = fe; ge < Ne; ge++) Me = Ee * ee[ge] * 2 + Qe[fe + ge] + Be, Be = Math.floor(Me / Fe), Qe[fe + ge] = Me - Be * Fe;
            Qe[fe + Ne] = Be
          }
          return de(Qe), Qe
        }

        function ae(ee, Me) {
          var Be, fe, Ee, Ne, Qe = ee.length,
            Fe = me(Qe),
            ge = Pe;
          for (Ee = 0, Be = Qe - 1; Be >= 0; --Be) Ee = (Ne = Ee * ge + ee[Be]) - (fe = Oe(Ne / Me)) * Me, Fe[Be] = 0 | fe;
          return [Fe, 0 | Ee]
        }

        function oe(ee, Me) {
          var Be, fe = se(Me);
          if (Ne) return [new Ue(ee.value / fe.value), new Ue(ee.value % fe.value)];
          var Ee, Ke = ee.value,
            Re = fe.value;
          if (0 === Re) throw new Error("Cannot divide by zero");
          if (ee.isSmall) return fe.isSmall ? [new ge(Oe(Ke / Re)), new ge(Ke % Re)] : [Qe[0], ee];
          if (fe.isSmall) {
            if (1 === Re) return [ee, Qe[0]];
            if (-1 == Re) return [ee.ei(), Qe[0]];
            var ue = Math.abs(Re);
            if (ue < Pe) {
              Ee = ie((Be = ae(Ke, ue))[0]);
              var Ze = Be[1];
              return ee.sign && (Ze = -Ze), "number" === typeof Ee ? (ee.sign !== fe.sign && (Ee = -Ee), [new ge(Ee), new ge(Ze)]) : [new Fe(Ee, ee.sign !== fe.sign), new ge(Ze)]
            }
            Re = ke(ue)
          }
          var re = we(Ke, Re);
          if (-1 === re) return [Qe[0], ee];
          if (0 === re) return [Qe[ee.sign === fe.sign ? 1 : -1], Qe[0]];
          Be = Ke.length + Re.length <= 200 ? function(ee, Me) {
            var Be, fe, Ee, Ne, Qe, Fe, ge, Ue = ee.length,
              Ke = Me.length,
              ke = Pe,
              de = me(Me.length),
              Oe = Me[Ke - 1],
              Re = Math.ceil(ke / (2 * Oe)),
              ue = De(ee, Re),
              Ze = De(Me, Re);
            for (ue.length <= Ue && ue.push(0), Ze.push(0), Oe = Ze[Ke - 1], fe = Ue - Ke; fe >= 0; fe--) {
              for (Be = ke - 1, ue[fe + Ke] !== Oe && (Be = Math.floor((ue[fe + Ke] * ke + ue[fe + Ke - 1]) / Oe)), Ee = 0, Ne = 0, Fe = Ze.length, Qe = 0; Qe < Fe; Qe++) Ee += Be * Ze[Qe], ge = Math.floor(Ee / ke), Ne += ue[fe + Qe] - (Ee - ge * ke), Ee = ge, Ne < 0 ? (ue[fe + Qe] = Ne + ke, Ne = -1) : (ue[fe + Qe] = Ne, Ne = 0);
              for (; 0 !== Ne;) {
                for (Be -= 1, Ee = 0, Qe = 0; Qe < Fe; Qe++)(Ee += ue[fe + Qe] - ke + Ze[Qe]) < 0 ? (ue[fe + Qe] = Ee + ke, Ee = 0) : (ue[fe + Qe] = Ee, Ee = 1);
                Ne += Ee
              }
              de[fe] = Be
            }
            return ue = ae(ue, Re)[0], [ie(de), ie(ue)]
          }(Ke, Re) : function(ee, Me) {
            for (var Be, fe, Ee, Ne, Qe, Fe = ee.length, ge = Me.length, Ue = [], Ke = [], ke = Pe; Fe;)
              if (Ke.unshift(ee[--Fe]), de(Ke), we(Ke, Me) < 0) Ue.push(0);
              else {
                Ee = Ke[(fe = Ke.length) - 1] * ke + Ke[fe - 2], Ne = Me[ge - 1] * ke + Me[ge - 2], fe > ge && (Ee = (Ee + 1) * ke), Be = Math.ceil(Ee / Ne);
                do {
                  if (we(Qe = De(Me, Be), Ke) <= 0) break;
                  Be--
                } while (Be);
                Ue.push(Be), Ke = Se(Ke, Qe)
              } return Ue.reverse(), [ie(Ue), ie(Ke)]
          }(Ke, Re), Ee = Be[0];
          var Ie = ee.sign !== fe.sign,
            be = Be[1],
            ve = ee.sign;
          return "number" === typeof Ee ? (Ie && (Ee = -Ee), Ee = new ge(Ee)) : Ee = new Fe(Ee, Ie), "number" === typeof be ? (ve && (be = -be), be = new ge(be)) : be = new Fe(be, ve), [Ee, be]
        }

        function we(ee, Me) {
          if (ee.length !== Me.length) return ee.length > Me.length ? 1 : -1;
          for (var Pe = ee.length - 1; Pe >= 0; Pe--)
            if (ee[Pe] !== Me[Pe]) return ee[Pe] > Me[Pe] ? 1 : -1;
          return 0
        }

        function Je(ee) {
          var Me = ee.abs();
          return !Me.isUnit() && (!!(Me.equals(2) || Me.equals(3) || Me.equals(5)) || !(Me.isEven() || Me.isDivisibleBy(3) || Me.isDivisibleBy(5)) && (!!Me.lesser(49) || void 0))
        }

        function Xe(ee, Pe) {
          for (var Be, fe, Ee, Ne = ee.prev(), Qe = Ne, Fe = 0; Qe.isEven();) Qe = Qe.divide(2), Fe++;
          ee: for (fe = 0; fe < Pe.length; fe++)
            if (!ee.lesser(Pe[fe]) && !(Ee = Me(Pe[fe]).modPow(Qe, ee)).isUnit() && !Ee.equals(Ne)) {
              for (Be = Fe - 1; 0 != Be; Be--) {
                if ((Ee = Ee.square().mod(ee)).isUnit()) return !1;
                if (Ee.equals(Ne)) continue ee
              }
              return !1
            }
          return !0
        }
        Fe.prototype = Object.create(Qe.prototype), ge.prototype = Object.create(Qe.prototype), Ue.prototype = Object.create(Qe.prototype), Fe.prototype.add = function(ee) {
          var Me = se(ee);
          if (this.sign !== Me.sign) return this.subtract(Me.ei());
          var Pe = this.value,
            Be = Me.value;
          return Me.isSmall ? new Fe(Ze(Pe, Math.abs(Be)), this.sign) : new Fe(ue(Pe, Be), this.sign)
        }, Fe.prototype.plus = Fe.prototype.add, ge.prototype.add = function(ee) {
          var Me = se(ee),
            Pe = this.value;
          if (Pe < 0 !== Me.sign) return this.subtract(Me.ei());
          var Be = Me.value;
          if (Me.isSmall) {
            if (Ke(Pe + Be)) return new ge(Pe + Be);
            Be = ke(Math.abs(Be))
          }
          return new Fe(Ze(Be, Math.abs(Pe)), Pe < 0)
        }, ge.prototype.plus = ge.prototype.add, Ue.prototype.add = function(ee) {
          return new Ue(this.value + se(ee).value)
        }, Ue.prototype.plus = Ue.prototype.add, Fe.prototype.subtract = function(ee) {
          var Me = se(ee);
          if (this.sign !== Me.sign) return this.add(Me.ei());
          var Pe = this.value,
            Be = Me.value;
          return Me.isSmall ? re(Pe, Math.abs(Be), this.sign) : function(ee, Me, Pe) {
            var Be;
            return we(ee, Me) >= 0 ? Be = Se(ee, Me) : (Be = Se(Me, ee), Pe = !Pe), "number" === typeof(Be = ie(Be)) ? (Pe && (Be = -Be), new ge(Be)) : new Fe(Be, Pe)
          }(Pe, Be, this.sign)
        }, Fe.prototype.minus = Fe.prototype.subtract, ge.prototype.subtract = function(ee) {
          var Me = se(ee),
            Pe = this.value;
          if (Pe < 0 !== Me.sign) return this.add(Me.ei());
          var Be = Me.value;
          return Me.isSmall ? new ge(Pe - Be) : re(Be, Math.abs(Pe), Pe >= 0)
        }, ge.prototype.minus = ge.prototype.subtract, Ue.prototype.subtract = function(ee) {
          return new Ue(this.value - se(ee).value)
        }, Ue.prototype.minus = Ue.prototype.subtract, Fe.prototype.ei = function() {
          return new Fe(this.value, !this.sign)
        }, ge.prototype.ei = function() {
          var ee = this.sign,
            Me = new ge(-this.value);
          return Me.sign = !ee, Me
        }, Ue.prototype.ei = function() {
          return new Ue(-this.value)
        }, Fe.prototype.abs = function() {
          return new Fe(this.value, !1)
        }, ge.prototype.abs = function() {
          return new ge(Math.abs(this.value))
        }, Ue.prototype.abs = function() {
          return new Ue(this.value >= 0 ? this.value : -this.value)
        }, Fe.prototype.multiply = function(ee) {
          var Me, Be, fe, Ee = se(ee),
            Ne = this.value,
            ge = Ee.value,
            Ue = this.sign !== Ee.sign;
          if (Ee.isSmall) {
            if (0 === ge) return Qe[0];
            if (1 === ge) return this;
            if (-1 === ge) return this.ei();
            if ((Me = Math.abs(ge)) < Pe) return new Fe(De(Ne, Me), Ue);
            ge = ke(Me)
          }
          return Be = Ne.length, fe = ge.length, new Fe(-.012 * Be - .012 * fe + 15e-6 * Be * fe > 0 ? ve(Ne, ge) : Ie(Ne, ge), Ue)
        }, Fe.prototype.times = Fe.prototype.multiply, ge.prototype._multiplyBySmall = function(ee) {
          return Ke(ee.value * this.value) ? new ge(ee.value * this.value) : ne(Math.abs(ee.value), ke(Math.abs(this.value)), this.sign !== ee.sign)
        }, Fe.prototype._multiplyBySmall = function(ee) {
          return 0 === ee.value ? Qe[0] : 1 === ee.value ? this : -1 === ee.value ? this.ei() : ne(Math.abs(ee.value), this.value, this.sign !== ee.sign)
        }, ge.prototype.multiply = function(ee) {
          return se(ee)._multiplyBySmall(this)
        }, ge.prototype.times = ge.prototype.multiply, Ue.prototype.multiply = function(ee) {
          return new Ue(this.value * se(ee).value)
        }, Ue.prototype.times = Ue.prototype.multiply, Fe.prototype.square = function() {
          return new Fe(Ae(this.value), !1)
        }, ge.prototype.square = function() {
          var ee = this.value * this.value;
          return Ke(ee) ? new ge(ee) : new Fe(Ae(ke(Math.abs(this.value))), !1)
        }, Ue.prototype.square = function(ee) {
          return new Ue(this.value * this.value)
        }, Fe.prototype.divmod = function(ee) {
          var Me = oe(this, ee);
          return {
            quotient: Me[0],
            remainder: Me[1]
          }
        }, Ue.prototype.divmod = ge.prototype.divmod = Fe.prototype.divmod, Fe.prototype.divide = function(ee) {
          return oe(this, ee)[0]
        }, Ue.prototype.over = Ue.prototype.divide = function(ee) {
          return new Ue(this.value / se(ee).value)
        }, ge.prototype.over = ge.prototype.divide = Fe.prototype.over = Fe.prototype.divide, Fe.prototype.mod = function(ee) {
          return oe(this, ee)[1]
        }, Ue.prototype.mod = Ue.prototype.remainder = function(ee) {
          return new Ue(this.value % se(ee).value)
        }, ge.prototype.remainder = ge.prototype.mod = Fe.prototype.remainder = Fe.prototype.mod, Fe.prototype.pow = function(ee) {
          var Me, Pe, Be, fe = se(ee),
            Ee = this.value,
            Ne = fe.value;
          if (0 === Ne) return Qe[1];
          if (0 === Ee) return Qe[0];
          if (1 === Ee) return Qe[1];
          if (-1 === Ee) return fe.isEven() ? Qe[1] : Qe[-1];
          if (fe.sign) return Qe[0];
          if (!fe.isSmall) throw new Error("The exponent " + fe.toString() + " is too large.");
          if (this.isSmall && Ke(Me = Math.pow(Ee, Ne))) return new ge(Oe(Me));
          for (Pe = this, Be = Qe[1]; !0 & Ne && (Be = Be.times(Pe), --Ne), 0 !== Ne;) Ne /= 2, Pe = Pe.square();
          return Be
        }, ge.prototype.pow = Fe.prototype.pow, Ue.prototype.pow = function(ee) {
          var Me = se(ee),
            Pe = this.value,
            Be = Me.value,
            fe = BigInt(0),
            Ee = BigInt(1),
            Ne = BigInt(2);
          if (Be === fe) return Qe[1];
          if (Pe === fe) return Qe[0];
          if (Pe === Ee) return Qe[1];
          if (Pe === BigInt(-1)) return Me.isEven() ? Qe[1] : Qe[-1];
          if (Me.isNegative()) return new Ue(fe);
          for (var Fe = this, ge = Qe[1];
            (Be & Ee) === Ee && (ge = ge.times(Fe), --Be), Be !== fe;) Be /= Ne, Fe = Fe.square();
          return ge
        }, Fe.prototype.modPow = function(ee, Me) {
          if (ee = se(ee), (Me = se(Me)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var Pe = Qe[1],
            Be = this.mod(Me);
          for (ee.isNegative() && (ee = ee.multiply(Qe[-1]), Be = Be.modInv(Me)); ee.isPositive();) {
            if (Be.isZero()) return Qe[0];
            ee.isOdd() && (Pe = Pe.multiply(Be).mod(Me)), ee = ee.divide(2), Be = Be.square().mod(Me)
          }
          return Pe
        }, Ue.prototype.modPow = ge.prototype.modPow = Fe.prototype.modPow, Fe.prototype.compareAbs = function(ee) {
          var Me = se(ee),
            Pe = this.value,
            Be = Me.value;
          return Me.isSmall ? 1 : we(Pe, Be)
        }, ge.prototype.compareAbs = function(ee) {
          var Me = se(ee),
            Pe = Math.abs(this.value),
            Be = Me.value;
          return Me.isSmall ? Pe === (Be = Math.abs(Be)) ? 0 : Pe > Be ? 1 : -1 : -1
        }, Ue.prototype.compareAbs = function(ee) {
          var Me = this.value,
            Pe = se(ee).value;
          return (Me = Me >= 0 ? Me : -Me) === (Pe = Pe >= 0 ? Pe : -Pe) ? 0 : Me > Pe ? 1 : -1
        }, Fe.prototype.compare = function(ee) {
          if (ee === 1 / 0) return -1;
          if (ee === -1 / 0) return 1;
          var Me = se(ee),
            Pe = this.value,
            Be = Me.value;
          return this.sign !== Me.sign ? Me.sign ? 1 : -1 : Me.isSmall ? this.sign ? -1 : 1 : we(Pe, Be) * (this.sign ? -1 : 1)
        }, Fe.prototype.compareTo = Fe.prototype.compare, ge.prototype.compare = function(ee) {
          if (ee === 1 / 0) return -1;
          if (ee === -1 / 0) return 1;
          var Me = se(ee),
            Pe = this.value,
            Be = Me.value;
          return Me.isSmall ? Pe == Be ? 0 : Pe > Be ? 1 : -1 : Pe < 0 !== Me.sign ? Pe < 0 ? -1 : 1 : Pe < 0 ? 1 : -1
        }, ge.prototype.compareTo = ge.prototype.compare, Ue.prototype.compare = function(ee) {
          if (ee === 1 / 0) return -1;
          if (ee === -1 / 0) return 1;
          var Me = this.value,
            Pe = se(ee).value;
          return Me === Pe ? 0 : Me > Pe ? 1 : -1
        }, Ue.prototype.compareTo = Ue.prototype.compare, Fe.prototype.equals = function(ee) {
          return 0 === this.compare(ee)
        }, Ue.prototype.eq = Ue.prototype.equals = ge.prototype.eq = ge.prototype.equals = Fe.prototype.eq = Fe.prototype.equals, Fe.prototype.notEquals = function(ee) {
          return 0 !== this.compare(ee)
        }, Ue.prototype.neq = Ue.prototype.notEquals = ge.prototype.neq = ge.prototype.notEquals = Fe.prototype.neq = Fe.prototype.notEquals, Fe.prototype.greater = function(ee) {
          return this.compare(ee) > 0
        }, Ue.prototype.gt = Ue.prototype.greater = ge.prototype.gt = ge.prototype.greater = Fe.prototype.gt = Fe.prototype.greater, Fe.prototype.lesser = function(ee) {
          return this.compare(ee) < 0
        }, Ue.prototype.lt = Ue.prototype.lesser = ge.prototype.lt = ge.prototype.lesser = Fe.prototype.lt = Fe.prototype.lesser, Fe.prototype.greaterOrEquals = function(ee) {
          return this.compare(ee) >= 0
        }, Ue.prototype.geq = Ue.prototype.greaterOrEquals = ge.prototype.geq = ge.prototype.greaterOrEquals = Fe.prototype.geq = Fe.prototype.greaterOrEquals, Fe.prototype.lesserOrEquals = function(ee) {
          return this.compare(ee) <= 0
        }, Ue.prototype.leq = Ue.prototype.lesserOrEquals = ge.prototype.leq = ge.prototype.lesserOrEquals = Fe.prototype.leq = Fe.prototype.lesserOrEquals, Fe.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, ge.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, Ue.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, Fe.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, ge.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, Ue.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, Fe.prototype.isPositive = function() {
          return !this.sign
        }, ge.prototype.isPositive = function() {
          return this.value > 0
        }, Ue.prototype.isPositive = ge.prototype.isPositive, Fe.prototype.isNegative = function() {
          return this.sign
        }, ge.prototype.isNegative = function() {
          return this.value < 0
        }, Ue.prototype.isNegative = ge.prototype.isNegative, Fe.prototype.isUnit = function() {
          return !1
        }, ge.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, Ue.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, Fe.prototype.isZero = function() {
          return !1
        }, ge.prototype.isZero = function() {
          return 0 === this.value
        }, Ue.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, Fe.prototype.isDivisibleBy = function(ee) {
          var Me = se(ee);
          return !Me.isZero() && (!!Me.isUnit() || (0 === Me.compareAbs(2) ? this.isEven() : this.mod(Me).isZero()))
        }, Ue.prototype.isDivisibleBy = ge.prototype.isDivisibleBy = Fe.prototype.isDivisibleBy, Fe.prototype.isPrime = function(Pe) {
          var Be = Je(this);
          if (Be !== ee) return Be;
          var fe = this.abs(),
            Ee = fe.bitLength();
          if (Ee <= 64) return Xe(fe, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var Ne = Math.log(2) * Ee.toJSNumber(), Qe = Math.ceil(!0 === Pe ? 2 * Math.pow(Ne, 2) : Ne), Fe = [], ge = 0; ge < Qe; ge++) Fe.push(Me(ge + 2));
          return Xe(fe, Fe)
        }, Ue.prototype.isPrime = ge.prototype.isPrime = Fe.prototype.isPrime, Fe.prototype.isProbablePrime = function(Pe, Be) {
          var fe = Je(this);
          if (fe !== ee) return fe;
          for (var Ee = this.abs(), Ne = Pe === ee ? 5 : Pe, Qe = [], Fe = 0; Fe < Ne; Fe++) Qe.push(Me.randBetween(2, Ee.minus(2), Be));
          return Xe(Ee, Qe)
        }, Ue.prototype.isProbablePrime = ge.prototype.isProbablePrime = Fe.prototype.isProbablePrime, Fe.prototype.modInv = function(ee) {
          for (var Pe, Be, fe, Ee = Me.zero, Ne = Me.one, Qe = se(ee), Fe = this.abs(); !Fe.isZero();) Pe = Qe.divide(Fe), Be = Ee, fe = Qe, Ee = Ne, Qe = Fe, Ne = Be.subtract(Pe.multiply(Ne)), Fe = fe.subtract(Pe.multiply(Fe));
          if (!Qe.isUnit()) throw new Error(this.toString() + " and " + ee.toString() + " are not co-prime");
          return -1 === Ee.compare(0) && (Ee = Ee.add(ee)), this.isNegative() ? Ee.ei() : Ee
        }, Ue.prototype.modInv = ge.prototype.modInv = Fe.prototype.modInv, Fe.prototype.next = function() {
          var ee = this.value;
          return this.sign ? re(ee, 1, this.sign) : new Fe(Ze(ee, 1), this.sign)
        }, ge.prototype.next = function() {
          var ee = this.value;
          return ee + 1 < Be ? new ge(ee + 1) : new Fe(fe, !1)
        }, Ue.prototype.next = function() {
          return new Ue(this.value + BigInt(1))
        }, Fe.prototype.prev = function() {
          var ee = this.value;
          return this.sign ? new Fe(Ze(ee, 1), !0) : re(ee, 1, this.sign)
        }, ge.prototype.prev = function() {
          var ee = this.value;
          return ee - 1 > -Be ? new ge(ee - 1) : new Fe(fe, !0)
        }, Ue.prototype.prev = function() {
          return new Ue(this.value - BigInt(1))
        };
        for (var le = [1]; 2 * le[le.length - 1] <= Pe;) le.push(2 * le[le.length - 1]);
        var Ge = le.length,
          Ve = le[Ge - 1];

        function ye(ee) {
          return Math.abs(ee) <= Pe
        }

        function Le(ee, Pe, Be) {
          Pe = se(Pe);
          for (var fe = ee.isNegative(), Ee = Pe.isNegative(), Ne = fe ? ee.not() : ee, Qe = Ee ? Pe.not() : Pe, Fe = 0, ge = 0, Ue = null, Ke = null, ke = []; !Ne.isZero() || !Qe.isZero();) Fe = (Ue = oe(Ne, Ve))[1].toJSNumber(), fe && (Fe = Ve - 1 - Fe), ge = (Ke = oe(Qe, Ve))[1].toJSNumber(), Ee && (ge = Ve - 1 - ge), Ne = Ue[0], Qe = Ke[0], ke.push(Be(Fe, ge));
          for (var ie = 0 !== Be(fe ? 1 : 0, Ee ? 1 : 0) ? Me(-1) : Me(0), de = ke.length - 1; de >= 0; de -= 1) ie = ie.multiply(Ve).add(Me(ke[de]));
          return ie
        }
        Fe.prototype.shiftLeft = function(ee) {
          var Me = se(ee).toJSNumber();
          if (!ye(Me)) throw new Error(String(Me) + " is too large for shifting.");
          if (Me < 0) return this.shiftRight(-Me);
          var Pe = this;
          if (Pe.isZero()) return Pe;
          for (; Me >= Ge;) Pe = Pe.multiply(Ve), Me -= Ge - 1;
          return Pe.multiply(le[Me])
        }, Ue.prototype.shiftLeft = ge.prototype.shiftLeft = Fe.prototype.shiftLeft, Fe.prototype.shiftRight = function(ee) {
          var Me, Pe = se(ee).toJSNumber();
          if (!ye(Pe)) throw new Error(String(Pe) + " is too large for shifting.");
          if (Pe < 0) return this.shiftLeft(-Pe);
          for (var Be = this; Pe >= Ge;) {
            if (Be.isZero() || Be.isNegative() && Be.isUnit()) return Be;
            Be = (Me = oe(Be, Ve))[1].isNegative() ? Me[0].prev() : Me[0], Pe -= Ge - 1
          }
          return (Me = oe(Be, le[Pe]))[1].isNegative() ? Me[0].prev() : Me[0]
        }, Ue.prototype.shiftRight = ge.prototype.shiftRight = Fe.prototype.shiftRight, Fe.prototype.not = function() {
          return this.ei().prev()
        }, Ue.prototype.not = ge.prototype.not = Fe.prototype.not, Fe.prototype.and = function(ee) {
          return Le(this, ee, (function(ee, Me) {
            return ee & Me
          }))
        }, Ue.prototype.and = ge.prototype.and = Fe.prototype.and, Fe.prototype.or = function(ee) {
          return Le(this, ee, (function(ee, Me) {
            return ee | Me
          }))
        }, Ue.prototype.or = ge.prototype.or = Fe.prototype.or, Fe.prototype.xor = function(ee) {
          return Le(this, ee, (function(ee, Me) {
            return ee ^ Me
          }))
        }, Ue.prototype.xor = ge.prototype.xor = Fe.prototype.xor;
        var Ce = 1 << 30;

        function We(ee) {
          var Me = ee.value,
            Be = "number" === typeof Me ? Me | Ce : "bigint" === typeof Me ? Me | BigInt(Ce) : Me[0] + Me[1] * Pe | 1073758208;
          return Be & -Be
        }

        function Ye(ee, Pe) {
          if (Pe.compareTo(ee) <= 0) {
            var Be = Ye(ee, Pe.square(Pe)),
              fe = Be.p,
              Ee = Be.e,
              Ne = fe.multiply(Pe);
            return Ne.compareTo(ee) <= 0 ? {
              p: Ne,
              e: 2 * Ee + 1
            } : {
              p: fe,
              e: 2 * Ee
            }
          }
          return {
            p: Me(1),
            e: 0
          }
        }

        function Te(ee, Me) {
          return ee = se(ee), Me = se(Me), ee.greater(Me) ? ee : Me
        }

        function xe(ee, Me) {
          return ee = se(ee), Me = se(Me), ee.lesser(Me) ? ee : Me
        }

        function He(ee, Me) {
          if (ee = se(ee).abs(), Me = se(Me).abs(), ee.equals(Me)) return ee;
          if (ee.isZero()) return Me;
          if (Me.isZero()) return ee;
          for (var Pe, Be, fe = Qe[1]; ee.isEven() && Me.isEven();) Pe = xe(We(ee), We(Me)), ee = ee.divide(Pe), Me = Me.divide(Pe), fe = fe.multiply(Pe);
          for (; ee.isEven();) ee = ee.divide(We(ee));
          do {
            for (; Me.isEven();) Me = Me.divide(We(Me));
            ee.greater(Me) && (Be = Me, Me = ee, ee = Be), Me = Me.subtract(ee)
          } while (!Me.isZero());
          return fe.isUnit() ? ee : ee.multiply(fe)
        }
        Fe.prototype.bitLength = function() {
          var ee = this;
          return ee.compareTo(Me(0)) < 0 && (ee = ee.ei().subtract(Me(1))), 0 === ee.compareTo(Me(0)) ? Me(0) : Me(Ye(ee, Me(2)).e).add(Me(1))
        }, Ue.prototype.bitLength = ge.prototype.bitLength = Fe.prototype.bitLength;
        var qe = function(ee, Me, Pe, Be) {
          Pe = Pe || Ee, ee = String(ee), Be || (ee = ee.toLowerCase(), Pe = Pe.toLowerCase());
          var fe, Ne = ee.length,
            Qe = Math.abs(Me),
            Fe = {};
          for (fe = 0; fe < Pe.length; fe++) Fe[Pe[fe]] = fe;
          for (fe = 0; fe < Ne; fe++) {
            if ("-" !== (Ke = ee[fe]) && (Ke in Fe && Fe[Ke] >= Qe)) {
              if ("1" === Ke && 1 === Qe) continue;
              throw new Error(Ke + " is not a valid digit in base " + Me + ".")
            }
          }
          Me = se(Me);
          var ge = [],
            Ue = "-" === ee[0];
          for (fe = Ue ? 1 : 0; fe < ee.length; fe++) {
            var Ke;
            if ((Ke = ee[fe]) in Fe) ge.push(se(Fe[Ke]));
            else {
              if ("<" !== Ke) throw new Error(Ke + " is not a valid character");
              var ke = fe;
              do {
                fe++
              } while (">" !== ee[fe] && fe < ee.length);
              ge.push(se(ee.slice(ke + 1, fe)))
            }
          }
          return ze(ge, Me, Ue)
        };

        function ze(ee, Me, Pe) {
          var Be, fe = Qe[0],
            Ee = Qe[1];
          for (Be = ee.length - 1; Be >= 0; Be--) fe = fe.add(ee[Be].times(Ee)), Ee = Ee.times(Me);
          return Pe ? fe.ei() : fe
        }

        function pe(ee, Pe) {
          if ((Pe = Me(Pe)).isZero()) {
            if (ee.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (Pe.equals(-1)) {
            if (ee.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (ee.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-ee.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var Be = Array.apply(null, Array(ee.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return Be.unshift([1]), {
              value: [].concat.apply([], Be),
              isNegative: !1
            }
          }
          var fe = !1;
          if (ee.isNegative() && Pe.isPositive() && (fe = !0, ee = ee.abs()), Pe.isUnit()) return ee.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(ee.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: fe
          };
          for (var Ee, Ne = [], Qe = ee; Qe.isNegative() || Qe.compareAbs(Pe) >= 0;) {
            Ee = Qe.divmod(Pe), Qe = Ee.quotient;
            var Fe = Ee.remainder;
            Fe.isNegative() && (Fe = Pe.minus(Fe).abs(), Qe = Qe.next()), Ne.push(Fe.toJSNumber())
          }
          return Ne.push(Qe.toJSNumber()), {
            value: Ne.reverse(),
            isNegative: fe
          }
        }

        function ce(ee, Me, Pe) {
          var Be = pe(ee, Me);
          return (Be.isNegative ? "-" : "") + Be.value.map((function(ee) {
            return function(ee, Me) {
              return ee < (Me = Me || Ee).length ? Me[ee] : "<" + ee + ">"
            }(ee, Pe)
          })).join("")
        }

        function je(ee) {
          if (Ke(+ee)) {
            var Me = +ee;
            if (Me === Oe(Me)) return Ne ? new Ue(BigInt(Me)) : new ge(Me);
            throw new Error("Invalid integer: " + ee)
          }
          var Pe = "-" === ee[0];
          Pe && (ee = ee.slice(1));
          var Be = ee.split(/e/i);
          if (Be.length > 2) throw new Error("Invalid integer: " + Be.join("e"));
          if (2 === Be.length) {
            var fe = Be[1];
            if ("+" === fe[0] && (fe = fe.slice(1)), (fe = +fe) !== Oe(fe) || !Ke(fe)) throw new Error("Invalid integer: " + fe + " is not a valid exponent.");
            var Ee = Be[0],
              Qe = Ee.indexOf(".");
            if (Qe >= 0 && (fe -= Ee.length - Qe - 1, Ee = Ee.slice(0, Qe) + Ee.slice(Qe + 1)), fe < 0) throw new Error("Cannot include negative exponent part for integers");
            ee = Ee += new Array(fe + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(ee)) throw new Error("Invalid integer: " + ee);
          if (Ne) return new Ue(BigInt(Pe ? "-" + ee : ee));
          for (var ke = [], ie = ee.length, me = ie - 7; ie > 0;) ke.push(+ee.slice(me, ie)), (me -= 7) < 0 && (me = 0), ie -= 7;
          return de(ke), new Fe(ke, Pe)
        }

        function se(ee) {
          return "number" === typeof ee ? function(ee) {
            if (Ne) return new Ue(BigInt(ee));
            if (Ke(ee)) {
              if (ee !== Oe(ee)) throw new Error(ee + " is not an integer.");
              return new ge(ee)
            }
            return je(ee.toString())
          }(ee) : "string" === typeof ee ? je(ee) : "bigint" === typeof ee ? new Ue(ee) : ee
        }
        Fe.prototype.toArray = function(ee) {
          return pe(this, ee)
        }, ge.prototype.toArray = function(ee) {
          return pe(this, ee)
        }, Ue.prototype.toArray = function(ee) {
          return pe(this, ee)
        }, Fe.prototype.toString = function(Me, Pe) {
          if (Me === ee && (Me = 10), 10 !== Me) return ce(this, Me, Pe);
          for (var Be, fe = this.value, Ee = fe.length, Ne = String(fe[--Ee]); --Ee >= 0;) Be = String(fe[Ee]), Ne += "0000000".slice(Be.length) + Be;
          return (this.sign ? "-" : "") + Ne
        }, ge.prototype.toString = function(Me, Pe) {
          return Me === ee && (Me = 10), 10 != Me ? ce(this, Me, Pe) : String(this.value)
        }, Ue.prototype.toString = ge.prototype.toString, Ue.prototype.toJSON = Fe.prototype.toJSON = ge.prototype.toJSON = function() {
          return this.toString()
        }, Fe.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, Fe.prototype.toJSNumber = Fe.prototype.valueOf, ge.prototype.valueOf = function() {
          return this.value
        }, ge.prototype.toJSNumber = ge.prototype.valueOf, Ue.prototype.valueOf = Ue.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var he = 0; he < 1e3; he++) Qe[he] = se(he), he > 0 && (Qe[-he] = se(-he));
        return Qe.one = Qe[1], Qe.zero = Qe[0], Qe.minusOne = Qe[-1], Qe.max = Te, Qe.min = xe, Qe.gcd = He, Qe.lcm = function(ee, Me) {
          return ee = se(ee).abs(), Me = se(Me).abs(), ee.divide(He(ee, Me)).multiply(Me)
        }, Qe.isInstance = function(ee) {
          return ee instanceof Fe || ee instanceof ge || ee instanceof Ue
        }, Qe.randBetween = function(ee, Me, Be) {
          ee = se(ee), Me = se(Me);
          var fe = Be || Math.random,
            Ee = xe(ee, Me),
            Ne = Te(ee, Me).subtract(Ee).add(1);
          if (Ne.isSmall) return Ee.add(Math.floor(fe() * Ne));
          for (var Fe = pe(Ne, Pe).value, ge = [], Ue = !0, Ke = 0; Ke < Fe.length; Ke++) {
            var ke = Ue ? Fe[Ke] : Pe,
              ie = Oe(fe() * ke);
            ge.push(ie), ie < ke && (Ue = !1)
          }
          return Ee.add(Qe.sU(ge, Pe, !1))
        }, Qe.sU = function(ee, Me, Pe) {
          return ze(ee.map(se), se(Me || 10), Pe)
        }, Qe
      }();
      ee.hasOwnProperty("exports") && (ee.exports = Me)
    }(uP);
    var ZP = Ee(uP.exports);

    function SP(ee, Me, Pe) {
      let Be = 0;
      for (let fe = 0; fe < Pe; fe++) {
        const Pe = ee[Me + fe];
        if (void 0 === Pe) break;
        Be += Pe * 16 ** fe
      }
      return Be
    }

    function rP(ee) {
      const Me = [];
      for (let Pe = 0; Pe < ee.length; Pe++) {
        let Be = Number(ee[Pe]);
        for (let ee = 0; Be || ee < Me.length; ee++) Be += 10 * (Me[ee] || 0), Me[ee] = Be % 16, Be = (Be - Me[ee]) / 16
      }
      return Me
    }
    class IP {
      static fromString(ee) {
        return new IP(function(ee) {
          const Me = rP(ee),
            Pe = Array(4);
          for (let Be = 0; Be < 4; Be++) Pe[3 - Be] = SP(Me, 4 * Be, 4);
          return Pe
        }(ee), ee)
      }
      static fromBit(ee) {
        const Me = Array(4),
          Pe = Math.floor(ee / 16);
        for (let Be = 0; Be < 4; Be++) Me[3 - Be] = Be === Pe ? 1 << ee - 16 * Pe : 0;
        return new IP(Me)
      }
      constructor(ee, Me) {
        this.parts = ee, this.str = Me
      }
      and(ee) {
        let {
          parts: Me
        } = ee;
        return new IP(this.parts.map(((ee, Pe) => ee & Me[Pe])))
      }
      or(ee) {
        let {
          parts: Me
        } = ee;
        return new IP(this.parts.map(((ee, Pe) => ee | Me[Pe])))
      }
      xor(ee) {
        let {
          parts: Me
        } = ee;
        return new IP(this.parts.map(((ee, Pe) => ee ^ Me[Pe])))
      }
      not() {
        return new IP(this.parts.map((ee => ~ee)))
      }
      equals(ee) {
        let {
          parts: Me
        } = ee;
        return this.parts.every(((ee, Pe) => ee === Me[Pe]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ee = new Array(16);
        return this.parts.forEach(((Me, Pe) => {
          const Be = rP(Me.toString());
          for (let fe = 0; fe < 4; fe++) ee[fe + 4 * Pe] = Be[3 - fe] || 0
        })), this.str = ZP.sU(ee, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const DP = function() {
      try {
        return BigInt, !0
      } catch (ee) {
        return !1
      }
    }();
    DP && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const bP = {},
      vP = DP ? function(ee) {
        return BigInt(ee)
      } : function(ee) {
        return ee instanceof IP ? ee : ("number" === typeof ee && (ee = ee.toString()), null != bP[ee] || (bP[ee] = IP.fromString(ee)), bP[ee])
      },
      nP = vP(0),
      AP = DP ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP).and(ee)
      },
      aP = DP ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP).or(ee)
      },
      oP = DP ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nP;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP).xor(ee)
      },
      wP = DP ? function(ee, Me) {
        return ee === Me
      } : function(ee, Me) {
        return null == ee || null == Me ? ee == Me : ee.equals(Me)
      };
    var JP, XP, lP, GP, VP = {
      combine: function() {
        let ee = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Me = 1; Me < arguments.length; Me++) ee = aP(ee, Me < 0 || arguments.length <= Me ? void 0 : arguments[Me]);
        return ee
      },
      add: function(ee, Me) {
        return Me === nP ? ee : aP(ee, Me)
      },
      remove: function(ee, Me) {
        return Me === nP ? ee : oP(ee, AP(ee, Me))
      },
      filter: AP,
      invert: DP ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP).not()
      },
      has: function(ee, Me) {
        return wP(AP(ee, Me), Me)
      },
      hasAny: function(ee, Me) {
        return !wP(AP(ee, Me), nP)
      },
      equals: wP,
      deserialize: vP,
      getFlag: DP ? function(ee) {
        return BigInt(1) << BigInt(ee)
      } : function(ee) {
        return IP.fromBit(ee)
      }
    };
    ! function(ee) {
      ee[ee.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ee[ee.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ee[ee.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ee[ee.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ee[ee.RATELIMITED = 4002] = "RATELIMITED", ee[ee.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ee[ee.INVALID_VERSION = 4004] = "INVALID_VERSION", ee[ee.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(JP || (JP = {})),
    function(ee) {
      ee[ee.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ee[ee.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ee[ee.INVALID_EVENT = 4004] = "INVALID_EVENT", ee[ee.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(XP || (XP = {})),
    function(ee) {
      ee.LANDSCAPE = "landscape", ee.PORTRAIT = "portrait"
    }(lP || (lP = {})),
    function(ee) {
      ee.MOBILE = "mobile", ee.DESKTOP = "desktop"
    }(GP || (GP = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: VP.getFlag(0),
      ADMINISTRATOR: VP.getFlag(3)
    });

    function yP(ee) {
      return iP((Me => {
        var Pe;
        const [Be] = null !== (Pe = Object.entries(ee).find((ee => {
          let [, Pe] = ee;
          return Pe === Me
        }))) && void 0 !== Pe ? Pe : [];
        return null != Me && void 0 === Be ? ee.UNHANDLED : Me
      }), lM().or(GM()))
    }
    const LP = RP.object({
        image_url: RP.string()
      }),
      CP = RP.object({
        mediaUrl: RP.string().max(1024)
      }),
      WP = RP.object({
        access_token: RP.union([RP.string(), RP.null()]).optional()
      }),
      YP = RP.object({
        access_token: RP.string(),
        user: RP.object({
          username: RP.string(),
          discriminator: RP.string(),
          id: RP.string(),
          avatar: RP.union([RP.string(), RP.null()]).optional(),
          public_flags: RP.number(),
          global_name: RP.union([RP.string(), RP.null()]).optional()
        }),
        scopes: RP.array(function(ee) {
          const Me = wM().transform((Me => {
            const Pe = ee.safeParse(Me);
            return Pe.success ? Pe.data : ee._def.defaultValue()
          }));
          return Me.overlayType = ee, Me
        }(RP.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(RP.literal(-1)).default(-1))),
        expires: RP.string(),
        application: RP.object({
          description: RP.string(),
          icon: RP.union([RP.string(), RP.null()]).optional(),
          id: RP.string(),
          rpc_origins: RP.array(RP.string()).optional(),
          name: RP.string()
        })
      }),
      TP = RP.object({
        participants: RP.array(RP.object({
          id: RP.string(),
          username: RP.string(),
          global_name: RP.union([RP.string(), RP.null()]).optional(),
          discriminator: RP.string(),
          avatar: RP.union([RP.string(), RP.null()]).optional(),
          flags: RP.number(),
          bot: RP.boolean(),
          avatar_decoration_data: RP.union([RP.object({
            asset: RP.string(),
            skuId: RP.string().optional()
          }), RP.null()]).optional(),
          premium_type: RP.union([RP.number(), RP.null()]).optional(),
          nickname: RP.string().optional()
        }))
      });
    var xP;
    ! function(ee) {
      ee.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ee.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ee.AUTHENTICATE = "AUTHENTICATE", ee.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(xP || (xP = {}));
    const HP = RP.object({}).optional().nullable(),
      qP = RP.void(),
      zP = {
        [xP.INITIATE_IMAGE_UPLOAD]: {
          request: qP,
          response: LP
        },
        [xP.OPEN_SHARE_MOMENT_DIALOG]: {
          request: CP,
          response: HP
        },
        [xP.AUTHENTICATE]: {
          request: WP,
          response: YP
        },
        [xP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: qP,
          response: TP
        }
      },
      pP = "DISPATCH";
    var cP;
    ! function(ee) {
      ee.AUTHORIZE = "AUTHORIZE", ee.AUTHENTICATE = "AUTHENTICATE", ee.GET_GUILDS = "GET_GUILDS", ee.GET_GUILD = "GET_GUILD", ee.GET_CHANNEL = "GET_CHANNEL", ee.GET_CHANNELS = "GET_CHANNELS", ee.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ee.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ee.SUBSCRIBE = "SUBSCRIBE", ee.UNSUBSCRIBE = "UNSUBSCRIBE", ee.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ee.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ee.SET_ACTIVITY = "SET_ACTIVITY", ee.GET_SKUS = "GET_SKUS", ee.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ee.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ee.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ee.START_PURCHASE = "START_PURCHASE", ee.SET_CONFIG = "SET_CONFIG", ee.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ee.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ee.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ee.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ee.CAPTURE_LOG = "CAPTURE_LOG", ee.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ee.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ee.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ee.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ee.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ee.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ee.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(cP || (cP = {}));
    const jP = cM({
        cmd: lM(),
        data: HM(),
        evt: TM(),
        nonce: lM()
      }).passthrough(),
      sP = (yP(Object.assign(Object.assign({}, YP.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), cM({
        id: lM(),
        username: lM(),
        discriminator: lM(),
        global_name: lM().optional().nullable(),
        avatar: lM().optional().nullable(),
        avatar_decoration_data: cM({
          asset: lM(),
          sku_id: lM().optional()
        }).nullable(),
        bot: LM(),
        flags: GM().optional().nullable(),
        premium_type: GM().optional().nullable()
      })),
      hP = cM({
        user: sP,
        nick: lM().optional().nullable(),
        roles: pM(lM()),
        joined_at: lM(),
        deaf: LM(),
        mute: LM()
      }),
      tP = cM({
        id: lM(),
        name: lM().optional().nullable(),
        roles: pM(lM()).optional().nullable(),
        user: sP.optional().nullable(),
        require_colons: LM().optional().nullable(),
        managed: LM().optional().nullable(),
        animated: LM().optional().nullable(),
        available: LM().optional().nullable()
      }),
      eB = cM({
        mute: LM(),
        deaf: LM(),
        self_mute: LM(),
        self_deaf: LM(),
        suppress: LM()
      }),
      MB = cM({
        mute: LM(),
        nick: lM(),
        user: sP,
        voice_state: eB,
        volume: GM()
      }),
      PB = yP({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      BB = cM({
        name: lM(),
        type: GM(),
        url: lM().optional().nullable(),
        created_at: GM().optional().nullable(),
        timestamps: cM({
          start: GM(),
          end: GM()
        }).partial().optional().nullable(),
        application_id: lM().optional().nullable(),
        details: lM().optional().nullable(),
        state: lM().optional().nullable(),
        emoji: tP.optional().nullable(),
        party: cM({
          id: lM().optional().nullable(),
          size: pM(GM()).optional().nullable()
        }).optional().nullable(),
        assets: cM({
          large_image: lM().nullable(),
          large_text: lM().nullable(),
          small_image: lM().nullable(),
          small_text: lM().nullable()
        }).partial().optional().nullable(),
        secrets: cM({
          join: lM(),
          match: lM()
        }).partial().optional().nullable(),
        instance: LM().optional().nullable(),
        flags: GM().optional().nullable()
      }),
      fB = cM({
        id: lM(),
        type: yP({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: lM(),
        deny: lM()
      }),
      EB = {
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
      NB = cM({
        id: lM(),
        type: yP(EB),
        guild_id: lM().optional().nullable(),
        position: GM().optional().nullable(),
        permission_overwrites: pM(fB).optional().nullable(),
        name: lM().optional().nullable(),
        topic: lM().optional().nullable(),
        nsfw: LM().optional().nullable(),
        last_message_id: lM().optional().nullable(),
        bitrate: GM().optional().nullable(),
        user_limit: GM().optional().nullable(),
        rate_limit_per_user: GM().optional().nullable(),
        recipients: pM(sP).optional().nullable(),
        icon: lM().optional().nullable(),
        owner_id: lM().optional().nullable(),
        application_id: lM().optional().nullable(),
        parent_id: lM().optional().nullable(),
        last_pin_timestamp: lM().optional().nullable()
      }),
      QB = cM({
        user: sP,
        guild_id: lM(),
        status: PB,
        activities: pM(BB),
        client_status: cM({
          desktop: PB,
          mobile: PB,
          web: PB
        }).partial()
      }),
      FB = cM({
        id: lM(),
        name: lM(),
        color: GM(),
        hoist: LM(),
        position: GM(),
        permissions: lM(),
        managed: LM(),
        mentionable: LM()
      }),
      gB = (cM({
        id: lM(),
        name: lM(),
        owner_id: lM(),
        icon: lM().nullable(),
        icon_hash: lM().optional().nullable(),
        splash: lM().nullable(),
        discovery_splash: lM().nullable(),
        owner: LM().optional().nullable(),
        permissions: lM().optional().nullable(),
        region: lM(),
        afk_channel_id: lM().nullable(),
        afk_timeout: GM(),
        widget_enabled: LM().optional().nullable(),
        widget_channel_id: lM().optional().nullable(),
        verification_level: GM(),
        default_message_notifications: GM(),
        explicit_content_filter: GM(),
        roles: pM(FB),
        emojis: pM(tP),
        features: pM(lM()),
        mfa_level: GM(),
        application_id: lM().nullable(),
        system_channel_id: lM().nullable(),
        system_channel_flags: GM(),
        rules_channel_id: lM().nullable(),
        joined_at: lM().optional().nullable(),
        large: LM().optional().nullable(),
        unavailable: LM().optional().nullable(),
        member_count: GM().optional().nullable(),
        voice_states: pM(eB).optional().nullable(),
        members: pM(hP).optional().nullable(),
        channels: pM(NB).optional().nullable(),
        presences: pM(QB).optional().nullable(),
        max_presences: GM().optional().nullable(),
        max_members: GM().optional().nullable(),
        vanity_url_code: lM().nullable(),
        description: lM().nullable(),
        banner: lM().nullable(),
        premium_tier: GM(),
        premium_subscription_count: GM().optional().nullable(),
        preferred_locale: lM(),
        public_updates_channel_id: lM().nullable(),
        max_video_channel_users: GM().optional().nullable(),
        approximate_member_count: GM().optional().nullable(),
        approximate_presence_count: GM().optional().nullable()
      }), cM({
        id: lM(),
        guild_id: lM(),
        type: GM(),
        name: lM()
      })),
      UB = cM({
        id: lM(),
        filename: lM(),
        size: GM(),
        url: lM(),
        proxy_url: lM(),
        height: GM().optional().nullable(),
        width: GM().optional().nullable()
      }),
      KB = cM({
        text: lM(),
        icon_url: lM().optional().nullable(),
        proxy_icon_url: lM().optional().nullable()
      }),
      kB = cM({
        url: lM().optional().nullable(),
        proxy_url: lM().optional().nullable(),
        height: GM().optional().nullable(),
        width: GM().optional().nullable()
      }),
      iB = kB.omit({
        proxy_url: !0
      }),
      dB = cM({
        name: lM().optional().nullable(),
        url: lM().optional().nullable()
      }),
      mB = cM({
        name: lM().optional().nullable(),
        url: lM().optional().nullable(),
        icon_url: lM().optional().nullable(),
        proxy_icon_url: lM().optional().nullable()
      }),
      OB = cM({
        name: lM(),
        value: lM(),
        inline: LM()
      }),
      RB = cM({
        title: lM().optional().nullable(),
        type: lM().optional().nullable(),
        description: lM().optional().nullable(),
        url: lM().optional().nullable(),
        timestamp: lM().optional().nullable(),
        color: GM().optional().nullable(),
        footer: KB.optional().nullable(),
        image: kB.optional().nullable(),
        thumbnail: kB.optional().nullable(),
        video: iB.optional().nullable(),
        provider: dB.optional().nullable(),
        author: mB.optional().nullable(),
        fields: pM(OB).optional().nullable()
      }),
      uB = cM({
        count: GM(),
        me: LM(),
        emoji: tP
      }),
      ZB = cM({
        type: GM(),
        party_id: lM().optional().nullable()
      }),
      SB = cM({
        id: lM(),
        cover_image: lM().optional().nullable(),
        description: lM(),
        icon: lM().optional().nullable(),
        name: lM()
      }),
      rB = cM({
        message_id: lM().optional().nullable(),
        channel_id: lM().optional().nullable(),
        guild_id: lM().optional().nullable()
      }),
      IB = cM({
        id: lM(),
        channel_id: lM(),
        guild_id: lM().optional().nullable(),
        author: sP.optional().nullable(),
        member: hP.optional().nullable(),
        content: lM(),
        timestamp: lM(),
        edited_timestamp: lM().optional().nullable(),
        tts: LM(),
        mention_everyone: LM(),
        mentions: pM(sP),
        mention_roles: pM(lM()),
        mention_channels: pM(gB),
        attachments: pM(UB),
        embeds: pM(RB),
        reactions: pM(uB).optional().nullable(),
        nonce: sM([lM(), GM()]).optional().nullable(),
        pinned: LM(),
        webhook_id: lM().optional().nullable(),
        type: GM(),
        activity: ZB.optional().nullable(),
        application: SB.optional().nullable(),
        message_reference: rB.optional().nullable(),
        flags: GM().optional().nullable(),
        stickers: pM(HM()).optional().nullable(),
        referenced_message: HM().optional().nullable()
      }),
      DB = cM({
        id: lM(),
        name: lM()
      }),
      bB = cM({
        type: yP({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: GM(),
        name: lM()
      }),
      vB = cM({
        type: yP({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: LM(),
        threshold: GM(),
        shortcut: pM(bB),
        delay: GM()
      }),
      nB = cM({
        device_id: lM(),
        volume: GM(),
        available_devices: pM(DB)
      }),
      AB = (cM({
        type: yP({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: lM(),
        vendor: cM({
          name: lM(),
          url: lM()
        }),
        model: cM({
          name: lM(),
          url: lM()
        }),
        related: pM(lM()),
        echo_cancellation: LM().optional().nullable(),
        noise_suppression: LM().optional().nullable(),
        automatic_gain_control: LM().optional().nullable(),
        hardware_mute: LM().optional().nullable()
      }), cM({
        id: lM(),
        name: lM(),
        type: yP({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: cM({
          amount: GM(),
          currency: lM()
        }),
        application_id: lM(),
        flags: GM(),
        release_date: lM().nullable()
      })),
      aB = cM({
        id: lM(),
        sku_id: lM(),
        application_id: lM(),
        user_id: lM(),
        gift_code_flags: GM(),
        type: yP({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: lM().optional().nullable(),
        branches: pM(lM()).optional().nullable(),
        starts_at: lM().optional().nullable(),
        ends_at: lM().optional().nullable(),
        parent_id: lM().optional().nullable(),
        consumed: LM().optional().nullable(),
        deleted: LM().optional().nullable(),
        gift_code_batch_id: lM().optional().nullable()
      }),
      oB = (yP({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), yP({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      wB = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      JB = (yP(wB), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      XB = (yP(JB), "ERROR");
    var lB;
    ! function(ee) {
      ee.READY = "READY", ee.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ee.SPEAKING_START = "SPEAKING_START", ee.SPEAKING_STOP = "SPEAKING_STOP", ee.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ee.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ee.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ee.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ee.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ee.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(lB || (lB = {}));
    const GB = jP.extend({
        evt: FP(lB),
        nonce: lM().nullable(),
        cmd: NP(pP),
        data: cM({}).passthrough()
      }),
      VB = jP.extend({
        evt: NP(XB),
        data: cM({
          code: GM(),
          message: lM().optional()
        }).passthrough(),
        cmd: FP(cP),
        nonce: lM().nullable()
      }),
      yB = GB.extend({
        evt: lM()
      }),
      LB = sM([GB, yB, VB]);
    const CB = {
      [lB.READY]: {
        payload: GB.extend({
          evt: NP(lB.READY),
          data: cM({
            v: GM(),
            config: cM({
              cdn_host: lM().optional(),
              api_endpoint: lM(),
              environment: lM()
            }),
            user: cM({
              id: lM(),
              username: lM(),
              discriminator: lM(),
              avatar: lM().optional()
            }).optional()
          })
        })
      },
      [lB.VOICE_STATE_UPDATE]: {
        payload: GB.extend({
          evt: NP(lB.VOICE_STATE_UPDATE),
          data: MB
        }),
        subscribeArgs: cM({
          channel_id: lM()
        })
      },
      [lB.SPEAKING_START]: {
        payload: GB.extend({
          evt: NP(lB.SPEAKING_START),
          data: cM({
            lobby_id: lM().optional(),
            channel_id: lM().optional(),
            user_id: lM()
          })
        }),
        subscribeArgs: cM({
          lobby_id: lM().nullable().optional(),
          channel_id: lM().nullable().optional()
        })
      },
      [lB.SPEAKING_STOP]: {
        payload: GB.extend({
          evt: NP(lB.SPEAKING_STOP),
          data: cM({
            lobby_id: lM().optional(),
            channel_id: lM().optional(),
            user_id: lM()
          })
        }),
        subscribeArgs: cM({
          lobby_id: lM().nullable().optional(),
          channel_id: lM().nullable().optional()
        })
      },
      [lB.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: GB.extend({
          evt: NP(lB.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: cM({
            layout_mode: yP(JB)
          })
        })
      },
      [lB.ORIENTATION_UPDATE]: {
        payload: GB.extend({
          evt: NP(lB.ORIENTATION_UPDATE),
          data: cM({
            screen_orientation: yP(wB),
            orientation: FP(lP)
          })
        })
      },
      [lB.CURRENT_USER_UPDATE]: {
        payload: GB.extend({
          evt: NP(lB.CURRENT_USER_UPDATE),
          data: sP
        })
      },
      [lB.ENTITLEMENT_CREATE]: {
        payload: GB.extend({
          evt: NP(lB.ENTITLEMENT_CREATE),
          data: cM({
            entitlement: aB
          })
        })
      },
      [lB.THERMAL_STATE_UPDATE]: {
        payload: GB.extend({
          evt: NP(lB.THERMAL_STATE_UPDATE),
          data: cM({
            thermal_state: oB
          })
        })
      },
      [lB.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: GB.extend({
          evt: NP(lB.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: cM({
            participants: TP.shape.participants
          })
        })
      }
    };
    const WB = cM({}).nullable(),
      YB = cM({
        code: lM()
      }),
      TB = cM({
        guilds: pM(cM({
          id: lM(),
          name: lM()
        }))
      }),
      xB = cM({
        id: lM(),
        name: lM(),
        icon_url: lM().optional(),
        members: pM(hP)
      }),
      HB = cM({
        id: lM(),
        type: yP(EB),
        guild_id: lM().optional().nullable(),
        name: lM().optional().nullable(),
        topic: lM().optional().nullable(),
        bitrate: GM().optional().nullable(),
        user_limit: GM().optional().nullable(),
        position: GM().optional().nullable(),
        voice_states: pM(MB),
        messages: pM(IB)
      }),
      qB = cM({
        channels: pM(NB)
      }),
      zB = (HB.nullable(), HB.nullable()),
      pB = HB.nullable(),
      cB = (cM({
        input: nB,
        output: nB,
        mode: vB,
        automatic_gain_control: LM(),
        echo_cancellation: LM(),
        noise_suppression: LM(),
        qos: LM(),
        silence_warning: LM(),
        deaf: LM(),
        mute: LM()
      }), cM({
        evt: lM()
      })),
      jB = cM({
        shortcut: bB
      }),
      sB = BB,
      hB = cM({
        skus: pM(AB)
      }),
      tB = cM({
        entitlements: pM(aB)
      }),
      ef = pM(aB).nullable(),
      Mf = cM({
        use_interactive_pip: LM()
      }),
      Pf = cM({
        locale: lM()
      }),
      Bf = cM({
        enabled: LM()
      }),
      ff = cM({
        permissions: yM().or(lM())
      }),
      Ef = cM({
        iosKeyboardResizesView: KP(LM())
      }),
      Nf = jP.extend({
        cmd: FP(cP),
        evt: TM()
      });

    function Qf(ee) {
      let {
        cmd: Me,
        data: Pe
      } = ee;
      switch (Me) {
        case cP.AUTHORIZE:
          return YB.parse(Pe);
        case cP.CAPTURE_SHORTCUT:
          return jB.parse(Pe);
        case cP.ENCOURAGE_HW_ACCELERATION:
          return Bf.parse(Pe);
        case cP.GET_CHANNEL:
          return HB.parse(Pe);
        case cP.GET_CHANNELS:
          return qB.parse(Pe);
        case cP.GET_CHANNEL_PERMISSIONS:
          return ff.parse(Pe);
        case cP.GET_GUILD:
          return xB.parse(Pe);
        case cP.GET_GUILDS:
          return TB.parse(Pe);
        case cP.GET_PLATFORM_BEHAVIORS:
          return Ef.parse(Pe);
        case cP.GET_CHANNEL:
          return HB.parse(Pe);
        case cP.SELECT_TEXT_CHANNEL:
          return pB.parse(Pe);
        case cP.SELECT_VOICE_CHANNEL:
          return zB.parse(Pe);
        case cP.SET_ACTIVITY:
          return sB.parse(Pe);
        case cP.GET_SKUS_EMBEDDED:
          return hB.parse(Pe);
        case cP.GET_ENTITLEMENTS_EMBEDDED:
          return tB.parse(Pe);
        case cP.SET_CONFIG:
          return Mf.parse(Pe);
        case cP.START_PURCHASE:
          return ef.parse(Pe);
        case cP.SUBSCRIBE:
        case cP.UNSUBSCRIBE:
          return cB.parse(Pe);
        case cP.USER_SETTINGS_GET_LOCALE:
          return Pf.parse(Pe);
        case cP.OPEN_EXTERNAL_LINK:
        case cP.SET_ORIENTATION_LOCK_STATE:
        case cP.SET_CERTIFIED_DEVICES:
        case cP.SEND_ANALYTICS_EVENT:
        case cP.OPEN_INVITE_DIALOG:
        case cP.CAPTURE_LOG:
        case cP.GET_SKUS:
        case cP.GET_ENTITLEMENTS:
          return WB.parse(Pe);
        case cP.AUTHENTICATE:
        case cP.INITIATE_IMAGE_UPLOAD:
        case cP.OPEN_SHARE_MOMENT_DIALOG:
        case cP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: ee
          } = zP[Me];
          return ee.parse(Pe);
        default:
          ! function(ee, Me) {
            throw Me
          }(0, new Error(`Unrecognized command ${Me}`))
      }
    }
    cM({
      frame_id: lM(),
      platform: FP(GP).optional().nullable()
    }), cM({
      v: NP(1),
      encoding: NP("json").optional(),
      client_id: lM(),
      frame_id: lM()
    });
    const Ff = cM({
        code: GM(),
        message: lM().optional()
      }),
      gf = cM({
        evt: lM().nullable(),
        nonce: lM().nullable(),
        data: HM().nullable(),
        cmd: lM()
      }).passthrough();

    function Uf(ee) {
      const Me = gf.parse(ee);
      return null != Me.evt ? Me.evt === XB ? VB.parse(Me) : function(ee) {
        const Me = ee.evt;
        if (!(Me in lB)) throw new Error(`Unrecognized event type ${ee.evt}`);
        return CB[Me].payload.parse(ee)
      }(LB.parse(Me)) : function(ee) {
        return Object.assign(Object.assign({}, ee), {
          data: Qf(ee)
        })
      }(Nf.passthrough().parse(Me))
    }

    function Kf(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const fe = jP.extend({
        cmd: NP(Me),
        data: Pe
      });
      return async Pe => {
        const Ee = await ee({
          cmd: Me,
          args: Pe,
          transfer: Be(Pe)
        });
        return fe.parse(Ee).data
      }
    }

    function kf(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Pe = zP[ee].response,
        Be = jP.extend({
          cmd: NP(ee),
          data: Pe
        });
      return Pe => async fe => {
        const Ee = await Pe({
          cmd: ee,
          args: fe,
          transfer: Me(fe)
        });
        return Be.parse(Ee).data
      }
    }
    const df = kf(xP.AUTHENTICATE),
      mf = ee => Kf(ee, cP.AUTHORIZE, YB),
      Of = ee => Kf(ee, cP.CAPTURE_LOG, WB),
      Rf = ee => Kf(ee, cP.ENCOURAGE_HW_ACCELERATION, Bf),
      uf = ee => Kf(ee, cP.GET_ENTITLEMENTS_EMBEDDED, tB),
      Zf = ee => Kf(ee, cP.GET_SKUS_EMBEDDED, hB),
      Sf = ee => Kf(ee, cP.GET_CHANNEL_PERMISSIONS, ff),
      rf = ee => Kf(ee, cP.GET_PLATFORM_BEHAVIORS, Ef),
      If = ee => Kf(ee, cP.OPEN_EXTERNAL_LINK, WB),
      Df = ee => Kf(ee, cP.OPEN_INVITE_DIALOG, WB),
      bf = kf(xP.OPEN_SHARE_MOMENT_DIALOG);
    BB.ki({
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
      type: BB.shape.type.optional(),
      instance: BB.shape.instance.optional()
    }).nullable();
    const vf = ee => Kf(ee, cP.SET_ACTIVITY, sB),
      nf = ee => Kf(ee, cP.SET_CONFIG, Mf);
    const Af = ee => ({
        lock_state: ee.lock_state,
        picture_in_picture_lock_state: ee.picture_in_picture_lock_state
      }),
      af = ee => function(ee) {
        let {
          sendCommand: Me,
          cmd: Pe,
          response: Be,
          fallbackTransform: fe,
          transferTransform: Ee = () => {}
        } = ee;
        const Ne = jP.extend({
          cmd: NP(Pe),
          data: Be
        });
        return async ee => {
          try {
            const Be = await Me({
              cmd: Pe,
              args: ee,
              transfer: Ee(ee)
            });
            return Ne.parse(Be).data
          } catch (Be) {
            if (Be.code === XP.INVALID_PAYLOAD) {
              const Be = fe(ee),
                Qe = await Me({
                  cmd: Pe,
                  args: Be,
                  transfer: Ee(Be)
                });
              return Ne.parse(Qe).data
            }
            throw Be
          }
        }
      }({
        sendCommand: ee,
        cmd: cP.SET_ORIENTATION_LOCK_STATE,
        response: WB,
        fallbackTransform: Af
      }),
      of = ee => Kf(ee, cP.START_PURCHASE, ef),
      wf = ee => Kf(ee, cP.USER_SETTINGS_GET_LOCALE, Pf),
      Jf = kf(xP.INITIATE_IMAGE_UPLOAD),
      Xf = ee => Kf(ee, cP.GET_CHANNEL, HB),
      lf = kf(xP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var Gf = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function Vf(ee) {
      return "string" === typeof ee && Gf.test(ee)
    }
    for (var yf = [], Lf = 0; Lf < 256; ++Lf) yf.push((Lf + 256).toString(16).substr(1));

    function Cf(ee) {
      var Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = (yf[ee[Me + 0]] + yf[ee[Me + 1]] + yf[ee[Me + 2]] + yf[ee[Me + 3]] + "-" + yf[ee[Me + 4]] + yf[ee[Me + 5]] + "-" + yf[ee[Me + 6]] + yf[ee[Me + 7]] + "-" + yf[ee[Me + 8]] + yf[ee[Me + 9]] + "-" + yf[ee[Me + 10]] + yf[ee[Me + 11]] + yf[ee[Me + 12]] + yf[ee[Me + 13]] + yf[ee[Me + 14]] + yf[ee[Me + 15]]).toLowerCase();
      if (!Vf(Pe)) throw TypeError("Stringified UUID is invalid");
      return Pe
    }
    var Wf;

    function Yf(ee, Me, Pe) {
      function Be(ee, Be, fe, Ee) {
        if ("string" === typeof ee && (ee = function(ee) {
            ee = unescape(encodeURIComponent(ee));
            for (var Me = [], Pe = 0; Pe < ee.length; ++Pe) Me.push(ee.charCodeAt(Pe));
            return Me
          }(ee)), "string" === typeof Be && (Be = function(ee) {
            if (!Vf(ee)) throw TypeError("Invalid UUID");
            var Me, Pe = new Uint8Array(16);
            return Pe[0] = (Me = parseInt(ee.slice(0, 8), 16)) >>> 24, Pe[1] = Me >>> 16 & 255, Pe[2] = Me >>> 8 & 255, Pe[3] = 255 & Me, Pe[4] = (Me = parseInt(ee.slice(9, 13), 16)) >>> 8, Pe[5] = 255 & Me, Pe[6] = (Me = parseInt(ee.slice(14, 18), 16)) >>> 8, Pe[7] = 255 & Me, Pe[8] = (Me = parseInt(ee.slice(19, 23), 16)) >>> 8, Pe[9] = 255 & Me, Pe[10] = (Me = parseInt(ee.slice(24, 36), 16)) / 1099511627776 & 255, Pe[11] = Me / 4294967296 & 255, Pe[12] = Me >>> 24 & 255, Pe[13] = Me >>> 16 & 255, Pe[14] = Me >>> 8 & 255, Pe[15] = 255 & Me, Pe
          }(Be)), 16 !== Be.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var Ne = new Uint8Array(16 + ee.length);
        if (Ne.set(Be), Ne.set(ee, Be.length), (Ne = Pe(Ne))[6] = 15 & Ne[6] | Me, Ne[8] = 63 & Ne[8] | 128, fe) {
          Ee = Ee || 0;
          for (var Qe = 0; Qe < 16; ++Qe) fe[Ee + Qe] = Ne[Qe];
          return fe
        }
        return Cf(Ne)
      }
      try {
        Be.name = ee
      } catch (fe) {}
      return Be.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", Be.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", Be
    }

    function Tf(ee) {
      return 14 + (ee + 64 >>> 9 << 4) + 1
    }

    function xf(ee, Me) {
      var Pe = (65535 & ee) + (65535 & Me);
      return (ee >> 16) + (Me >> 16) + (Pe >> 16) << 16 | 65535 & Pe
    }

    function Hf(ee, Me, Pe, Be, fe, Ee) {
      return xf((Ne = xf(xf(Me, ee), xf(Be, Ee))) << (Qe = fe) | Ne >>> 32 - Qe, Pe);
      var Ne, Qe
    }

    function qf(ee, Me, Pe, Be, fe, Ee, Ne) {
      return Hf(Me & Pe | ~Me & Be, ee, Me, fe, Ee, Ne)
    }

    function zf(ee, Me, Pe, Be, fe, Ee, Ne) {
      return Hf(Me & Be | Pe & ~Be, ee, Me, fe, Ee, Ne)
    }

    function pf(ee, Me, Pe, Be, fe, Ee, Ne) {
      return Hf(Me ^ Pe ^ Be, ee, Me, fe, Ee, Ne)
    }

    function jf(ee, Me, Pe, Be, fe, Ee, Ne) {
      return Hf(Pe ^ (Me | ~Be), ee, Me, fe, Ee, Ne)
    }
    Yf("v3", 48, (function(ee) {
      if ("string" === typeof ee) {
        var Me = unescape(encodeURIComponent(ee));
        ee = new Uint8Array(Me.length);
        for (var Pe = 0; Pe < Me.length; ++Pe) ee[Pe] = Me.charCodeAt(Pe)
      }
      return function(ee) {
        for (var Me = [], Pe = 32 * ee.length, Be = "0123456789abcdef", fe = 0; fe < Pe; fe += 8) {
          var Ee = ee[fe >> 5] >>> fe % 32 & 255,
            Ne = parseInt(Be.charAt(Ee >>> 4 & 15) + Be.charAt(15 & Ee), 16);
          Me.push(Ne)
        }
        return Me
      }(function(ee, Me) {
        ee[Me >> 5] |= 128 << Me % 32, ee[Tf(Me) - 1] = Me;
        for (var Pe = 1732584193, Be = -271733879, fe = -1732584194, Ee = 271733878, Ne = 0; Ne < ee.length; Ne += 16) {
          var Qe = Pe,
            Fe = Be,
            ge = fe,
            Ue = Ee;
          Pe = qf(Pe, Be, fe, Ee, ee[Ne], 7, -680876936), Ee = qf(Ee, Pe, Be, fe, ee[Ne + 1], 12, -389564586), fe = qf(fe, Ee, Pe, Be, ee[Ne + 2], 17, 606105819), Be = qf(Be, fe, Ee, Pe, ee[Ne + 3], 22, -1044525330), Pe = qf(Pe, Be, fe, Ee, ee[Ne + 4], 7, -176418897), Ee = qf(Ee, Pe, Be, fe, ee[Ne + 5], 12, 1200080426), fe = qf(fe, Ee, Pe, Be, ee[Ne + 6], 17, -1473231341), Be = qf(Be, fe, Ee, Pe, ee[Ne + 7], 22, -45705983), Pe = qf(Pe, Be, fe, Ee, ee[Ne + 8], 7, 1770035416), Ee = qf(Ee, Pe, Be, fe, ee[Ne + 9], 12, -1958414417), fe = qf(fe, Ee, Pe, Be, ee[Ne + 10], 17, -42063), Be = qf(Be, fe, Ee, Pe, ee[Ne + 11], 22, -1990404162), Pe = qf(Pe, Be, fe, Ee, ee[Ne + 12], 7, 1804603682), Ee = qf(Ee, Pe, Be, fe, ee[Ne + 13], 12, -40341101), fe = qf(fe, Ee, Pe, Be, ee[Ne + 14], 17, -1502002290), Pe = zf(Pe, Be = qf(Be, fe, Ee, Pe, ee[Ne + 15], 22, 1236535329), fe, Ee, ee[Ne + 1], 5, -165796510), Ee = zf(Ee, Pe, Be, fe, ee[Ne + 6], 9, -1069501632), fe = zf(fe, Ee, Pe, Be, ee[Ne + 11], 14, 643717713), Be = zf(Be, fe, Ee, Pe, ee[Ne], 20, -373897302), Pe = zf(Pe, Be, fe, Ee, ee[Ne + 5], 5, -701558691), Ee = zf(Ee, Pe, Be, fe, ee[Ne + 10], 9, 38016083), fe = zf(fe, Ee, Pe, Be, ee[Ne + 15], 14, -660478335), Be = zf(Be, fe, Ee, Pe, ee[Ne + 4], 20, -405537848), Pe = zf(Pe, Be, fe, Ee, ee[Ne + 9], 5, 568446438), Ee = zf(Ee, Pe, Be, fe, ee[Ne + 14], 9, -1019803690), fe = zf(fe, Ee, Pe, Be, ee[Ne + 3], 14, -187363961), Be = zf(Be, fe, Ee, Pe, ee[Ne + 8], 20, 1163531501), Pe = zf(Pe, Be, fe, Ee, ee[Ne + 13], 5, -1444681467), Ee = zf(Ee, Pe, Be, fe, ee[Ne + 2], 9, -51403784), fe = zf(fe, Ee, Pe, Be, ee[Ne + 7], 14, 1735328473), Pe = pf(Pe, Be = zf(Be, fe, Ee, Pe, ee[Ne + 12], 20, -1926607734), fe, Ee, ee[Ne + 5], 4, -378558), Ee = pf(Ee, Pe, Be, fe, ee[Ne + 8], 11, -2022574463), fe = pf(fe, Ee, Pe, Be, ee[Ne + 11], 16, 1839030562), Be = pf(Be, fe, Ee, Pe, ee[Ne + 14], 23, -35309556), Pe = pf(Pe, Be, fe, Ee, ee[Ne + 1], 4, -1530992060), Ee = pf(Ee, Pe, Be, fe, ee[Ne + 4], 11, 1272893353), fe = pf(fe, Ee, Pe, Be, ee[Ne + 7], 16, -155497632), Be = pf(Be, fe, Ee, Pe, ee[Ne + 10], 23, -1094730640), Pe = pf(Pe, Be, fe, Ee, ee[Ne + 13], 4, 681279174), Ee = pf(Ee, Pe, Be, fe, ee[Ne], 11, -358537222), fe = pf(fe, Ee, Pe, Be, ee[Ne + 3], 16, -722521979), Be = pf(Be, fe, Ee, Pe, ee[Ne + 6], 23, 76029189), Pe = pf(Pe, Be, fe, Ee, ee[Ne + 9], 4, -640364487), Ee = pf(Ee, Pe, Be, fe, ee[Ne + 12], 11, -421815835), fe = pf(fe, Ee, Pe, Be, ee[Ne + 15], 16, 530742520), Pe = jf(Pe, Be = pf(Be, fe, Ee, Pe, ee[Ne + 2], 23, -995338651), fe, Ee, ee[Ne], 6, -198630844), Ee = jf(Ee, Pe, Be, fe, ee[Ne + 7], 10, 1126891415), fe = jf(fe, Ee, Pe, Be, ee[Ne + 14], 15, -1416354905), Be = jf(Be, fe, Ee, Pe, ee[Ne + 5], 21, -57434055), Pe = jf(Pe, Be, fe, Ee, ee[Ne + 12], 6, 1700485571), Ee = jf(Ee, Pe, Be, fe, ee[Ne + 3], 10, -1894986606), fe = jf(fe, Ee, Pe, Be, ee[Ne + 10], 15, -1051523), Be = jf(Be, fe, Ee, Pe, ee[Ne + 1], 21, -2054922799), Pe = jf(Pe, Be, fe, Ee, ee[Ne + 8], 6, 1873313359), Ee = jf(Ee, Pe, Be, fe, ee[Ne + 15], 10, -30611744), fe = jf(fe, Ee, Pe, Be, ee[Ne + 6], 15, -1560198380), Be = jf(Be, fe, Ee, Pe, ee[Ne + 13], 21, 1309151649), Pe = jf(Pe, Be, fe, Ee, ee[Ne + 4], 6, -145523070), Ee = jf(Ee, Pe, Be, fe, ee[Ne + 11], 10, -1120210379), fe = jf(fe, Ee, Pe, Be, ee[Ne + 2], 15, 718787259), Be = jf(Be, fe, Ee, Pe, ee[Ne + 9], 21, -343485551), Pe = xf(Pe, Qe), Be = xf(Be, Fe), fe = xf(fe, ge), Ee = xf(Ee, Ue)
        }
        return [Pe, Be, fe, Ee]
      }(function(ee) {
        if (0 === ee.length) return [];
        for (var Me = 8 * ee.length, Pe = new Uint32Array(Tf(Me)), Be = 0; Be < Me; Be += 8) Pe[Be >> 5] |= (255 & ee[Be / 8]) << Be % 32;
        return Pe
      }(ee), 8 * ee.length))
    }));
    var sf = new Uint8Array(16);

    function hf() {
      if (!Wf && !(Wf = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return Wf(sf)
    }

    function tf(ee, Me, Pe) {
      var Be = (ee = ee || {}).random || (ee.rng || hf)();
      if (Be[6] = 15 & Be[6] | 64, Be[8] = 63 & Be[8] | 128, Me) {
        Pe = Pe || 0;
        for (var fe = 0; fe < 16; ++fe) Me[Pe + fe] = Be[fe];
        return Me
      }
      return Cf(Be)
    }

    function eE(ee, Me, Pe, Be) {
      switch (ee) {
        case 0:
          return Me & Pe ^ ~Me & Be;
        case 1:
        case 3:
          return Me ^ Pe ^ Be;
        case 2:
          return Me & Pe ^ Me & Be ^ Pe & Be
      }
    }

    function ME(ee, Me) {
      return ee << Me | ee >>> 32 - Me
    }
    Yf("v5", 80, (function(ee) {
      var Me = [1518500249, 1859775393, 2400959708, 3395469782],
        Pe = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof ee) {
        var Be = unescape(encodeURIComponent(ee));
        ee = [];
        for (var fe = 0; fe < Be.length; ++fe) ee.push(Be.charCodeAt(fe))
      } else Array.isArray(ee) || (ee = Array.prototype.slice.call(ee));
      ee.push(128);
      for (var Ee = ee.length / 4 + 2, Ne = Math.ceil(Ee / 16), Qe = new Array(Ne), Fe = 0; Fe < Ne; ++Fe) {
        for (var ge = new Uint32Array(16), Ue = 0; Ue < 16; ++Ue) ge[Ue] = ee[64 * Fe + 4 * Ue] << 24 | ee[64 * Fe + 4 * Ue + 1] << 16 | ee[64 * Fe + 4 * Ue + 2] << 8 | ee[64 * Fe + 4 * Ue + 3];
        Qe[Fe] = ge
      }
      Qe[Ne - 1][14] = 8 * (ee.length - 1) / Math.pow(2, 32), Qe[Ne - 1][14] = Math.floor(Qe[Ne - 1][14]), Qe[Ne - 1][15] = 8 * (ee.length - 1) & 4294967295;
      for (var Ke = 0; Ke < Ne; ++Ke) {
        for (var ke = new Uint32Array(80), ie = 0; ie < 16; ++ie) ke[ie] = Qe[Ke][ie];
        for (var de = 16; de < 80; ++de) ke[de] = ME(ke[de - 3] ^ ke[de - 8] ^ ke[de - 14] ^ ke[de - 16], 1);
        for (var me = Pe[0], Oe = Pe[1], Re = Pe[2], ue = Pe[3], Ze = Pe[4], Se = 0; Se < 80; ++Se) {
          var re = Math.floor(Se / 20),
            Ie = ME(me, 5) + eE(re, Oe, Re, ue) + Ze + Me[re] + ke[Se] >>> 0;
          Ze = ue, ue = Re, Re = ME(Oe, 30) >>> 0, Oe = me, me = Ie
        }
        Pe[0] = Pe[0] + me >>> 0, Pe[1] = Pe[1] + Oe >>> 0, Pe[2] = Pe[2] + Re >>> 0, Pe[3] = Pe[3] + ue >>> 0, Pe[4] = Pe[4] + Ze >>> 0
      }
      return [Pe[0] >> 24 & 255, Pe[0] >> 16 & 255, Pe[0] >> 8 & 255, 255 & Pe[0], Pe[1] >> 24 & 255, Pe[1] >> 16 & 255, Pe[1] >> 8 & 255, 255 & Pe[1], Pe[2] >> 24 & 255, Pe[2] >> 16 & 255, Pe[2] >> 8 & 255, 255 & Pe[2], Pe[3] >> 24 & 255, Pe[3] >> 16 & 255, Pe[3] >> 8 & 255, 255 & Pe[3], Pe[4] >> 24 & 255, Pe[4] >> 16 & 255, Pe[4] >> 8 & 255, 255 & Pe[4]]
    }));
    class PE extends Error {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Me), this.code = ee, this.message = Me, this.name = "Discord SDK Error"
      }
    }
    const BE = ["log", "warn", "debug", "info", "error"];
    var fE;
    ! function(ee) {
      ee[ee.HANDSHAKE = 0] = "HANDSHAKE", ee[ee.FRAME = 1] = "FRAME", ee[ee.CLOSE = 2] = "CLOSE", ee[ee.HELLO = 3] = "HELLO"
    }(fE || (fE = {}));
    const EE = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class NE {
      getTransfer(ee) {
        var Me;
        switch (ee.cmd) {
          case cP.SUBSCRIBE:
          case cP.UNSUBSCRIBE:
            return;
          default:
            return null !== (Me = ee.transfer) && void 0 !== Me ? Me : void 0
        }
      }
      constructor(ee, Me) {
        var Pe;
        if (this.eventBus = new ge, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = ee => {
            var Me;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Pe = tf();
            null === (Me = this.source) || void 0 === Me || Me.postMessage([fE.FRAME, Object.assign(Object.assign({}, ee), {
              nonce: Pe
            })], this.sourceOrigin, this.getTransfer(ee));
            return new Promise(((ee, Me) => {
              this.pendingCommands.set(Pe, {
                resolve: ee,
                reject: Me
              })
            }))
          }, this.commands = (Pe = this.sendCommand, {
            authenticate: df(Pe),
            authorize: mf(Pe),
            captureLog: Of(Pe),
            encourageHardwareAcceleration: Rf(Pe),
            getChannel: Xf(Pe),
            getChannelPermissions: Sf(Pe),
            getEntitlements: uf(Pe),
            getPlatformBehaviors: rf(Pe),
            getSkus: Zf(Pe),
            openExternalLink: If(Pe),
            openInviteDialog: Df(Pe),
            openShareMomentDialog: bf(Pe),
            setActivity: vf(Pe),
            setConfig: nf(Pe),
            setOrientationLockState: af(Pe),
            startPurchase: of(Pe),
            userSettingsGetLocale: wf(Pe),
            initiateImageUpload: Jf(Pe),
            getInstanceConnectedParticipants: lf(Pe)
          }), this.handleMessage = ee => {
            if (!EE.has(ee.origin)) return;
            const Me = ee.data;
            if (!Array.isArray(Me)) return;
            const [Pe, Be] = Me;
            switch (Pe) {
              case fE.HELLO:
                return;
              case fE.CLOSE:
                return this.handleClose(Be);
              case fE.HANDSHAKE:
                return this.handleHandshake();
              case fE.FRAME:
                return this.handleFrame(Be);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ee, this.configuration = null !== Me && void 0 !== Me ? Me : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = GP.DESKTOP, this.guildId = null, void(this.channelId = null);
        const Be = new URLSearchParams(this._getSearch()),
          fe = Be.get("frame_id");
        if (!fe) throw new Error("frame_id query param is not defined");
        this.frameId = fe;
        const Ee = Be.get("instance_id");
        if (!Ee) throw new Error("instance_id query param is not defined");
        this.instanceId = Ee;
        const Ne = Be.get("platform");
        if (!Ne) throw new Error("platform query param is not defined");
        if (Ne !== GP.DESKTOP && Ne !== GP.MOBILE) throw new Error(`Invalid query param "platform" of "${Ne}". Valid values are "${GP.DESKTOP}" or "${GP.MOBILE}"`);
        this.platform = Ne, this.guildId = Be.get("guild_id"), this.channelId = Be.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var ee;
          return [null !== (ee = window.parent.opener) && void 0 !== ee ? ee : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ee, Me) {
        var Pe;
        window.removeEventListener("message", this.handleMessage);
        const Be = tf();
        null === (Pe = this.source) || void 0 === Pe || Pe.postMessage([fE.CLOSE, {
          code: ee,
          message: Me,
          nonce: Be
        }], this.sourceOrigin)
      }
      async subscribe(ee, Me) {
        for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
        const [Ee] = Be, Ne = this.eventBus.listenerCount(ee), Qe = this.eventBus.on(ee, Me);
        return Object.values(lB).includes(ee) && ee !== lB.READY && 0 === Ne && await this.sendCommand({
          cmd: cP.SUBSCRIBE,
          args: Ee,
          evt: ee
        }), Qe
      }
      async unsubscribe(ee, Me) {
        for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
        const [Ee] = Be;
        return ee !== lB.READY && 1 === this.eventBus.listenerCount(ee) && await this.sendCommand({
          cmd: cP.UNSUBSCRIBE,
          evt: ee,
          args: Ee
        }), this.eventBus.off(ee, Me)
      }
      async ready() {
        this.isReady || await new Promise((ee => {
          this.eventBus.once(lB.READY, ee)
        }))
      }
      handshake() {
        var ee;
        null === (ee = this.source) || void 0 === ee || ee.postMessage([fE.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(lB.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ee = (ee, Me) => {
          this.commands.captureLog({
            level: ee,
            message: Me
          })
        };
        BE.forEach((Me => {
          ! function(ee, Me, Pe) {
            const Be = ee[Me],
              fe = ee;
            Be && (ee[Me] = function() {
              const ee = [].slice.call(arguments),
                Ee = "" + ee.join(" ");
              Pe(Me, Ee), Be.apply(fe, ee)
            })
          }(console, Me, ee)
        }))
      }
      handleClose(ee) {
        Ff.parse(ee)
      }
      handleHandshake() {}
      handleFrame(ee) {
        var Me, Pe;
        let Be;
        try {
          Be = Uf(ee)
        } catch (fe) {
          return console.error("Failed to parse", ee), void console.error(fe)
        }
        if ("DISPATCH" === Be.cmd) this.eventBus.emit(Be.evt, Be.data);
        else {
          if (Be.evt === XB) {
            if (null != Be.nonce) return null === (Me = this.pendingCommands.get(Be.nonce)) || void 0 === Me || Me.reject(Be.data), void this.pendingCommands.delete(Be.nonce);
            this.eventBus.emit("error", new PE(Be.data.code, Be.data.message))
          }
          if (null == Be.nonce) return void console.error("Missing nonce", ee);
          null === (Pe = this.pendingCommands.get(Be.nonce)) || void 0 === Pe || Pe.resolve(Be), this.pendingCommands.delete(Be.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var QE, FE = 1e9,
      gE = !0,
      UE = "[DecimalError] ",
      KE = UE + "Invalid argument: ",
      kE = UE + "Exponent out of range: ",
      iE = Math.floor,
      dE = Math.pow,
      mE = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      OE = 1e7,
      RE = 9007199254740991,
      uE = iE(1286742750677284.5),
      ZE = {};

    function SE(ee, Me) {
      var Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue = ee.constructor,
        Ke = Ue.precision;
      if (!ee.s || !Me.s) return Me.s || (Me = new Ue(ee)), gE ? wE(Me, Ke) : Me;
      if (Fe = ee.d, ge = Me.d, Ne = ee.e, fe = Me.e, Fe = Fe.slice(), Ee = Ne - fe) {
        for (Ee < 0 ? (Be = Fe, Ee = -Ee, Qe = ge.length) : (Be = ge, fe = Ne, Qe = Fe.length), Ee > (Qe = (Ne = Math.ceil(Ke / 7)) > Qe ? Ne + 1 : Qe + 1) && (Ee = Qe, Be.length = 1), Be.reverse(); Ee--;) Be.push(0);
        Be.reverse()
      }
      for ((Qe = Fe.length) - (Ee = ge.length) < 0 && (Ee = Qe, Be = ge, ge = Fe, Fe = Be), Pe = 0; Ee;) Pe = (Fe[--Ee] = Fe[Ee] + ge[Ee] + Pe) / OE | 0, Fe[Ee] %= OE;
      for (Pe && (Fe.unshift(Pe), ++fe), Qe = Fe.length; 0 == Fe[--Qe];) Fe.pop();
      return Me.d = Fe, Me.e = fe, gE ? wE(Me, Ke) : Me
    }

    function rE(ee, Me, Pe) {
      if (ee !== ~~ee || ee < Me || ee > Pe) throw Error(KE + ee)
    }

    function IE(ee) {
      var Me, Pe, Be, fe = ee.length - 1,
        Ee = "",
        Ne = ee[0];
      if (fe > 0) {
        for (Ee += Ne, Me = 1; Me < fe; Me++)(Pe = 7 - (Be = ee[Me] + "").length) && (Ee += AE(Pe)), Ee += Be;
        (Pe = 7 - (Be = (Ne = ee[Me]) + "").length) && (Ee += AE(Pe))
      } else if (0 === Ne) return "0";
      for (; Ne % 10 === 0;) Ne /= 10;
      return Ee + Ne
    }
    ZE.absoluteValue = ZE.abs = function() {
      var ee = new this.constructor(this);
      return ee.s && (ee.s = 1), ee
    }, ZE.comparedTo = ZE.cmp = function(ee) {
      var Me, Pe, Be, fe, Ee = this;
      if (ee = new Ee.constructor(ee), Ee.s !== ee.s) return Ee.s || -ee.s;
      if (Ee.e !== ee.e) return Ee.e > ee.e ^ Ee.s < 0 ? 1 : -1;
      for (Me = 0, Pe = (Be = Ee.d.length) < (fe = ee.d.length) ? Be : fe; Me < Pe; ++Me)
        if (Ee.d[Me] !== ee.d[Me]) return Ee.d[Me] > ee.d[Me] ^ Ee.s < 0 ? 1 : -1;
      return Be === fe ? 0 : Be > fe ^ Ee.s < 0 ? 1 : -1
    }, ZE.decimalPlaces = ZE.dp = function() {
      var ee = this,
        Me = ee.d.length - 1,
        Pe = 7 * (Me - ee.e);
      if (Me = ee.d[Me])
        for (; Me % 10 == 0; Me /= 10) Pe--;
      return Pe < 0 ? 0 : Pe
    }, ZE.dividedBy = ZE.div = function(ee) {
      return DE(this, new this.constructor(ee))
    }, ZE.dividedToIntegerBy = ZE.idiv = function(ee) {
      var Me = this.constructor;
      return wE(DE(this, new Me(ee), 0, 1), Me.precision)
    }, ZE.equals = ZE.eq = function(ee) {
      return !this.cmp(ee)
    }, ZE.exponent = function() {
      return vE(this)
    }, ZE.greaterThan = ZE.gt = function(ee) {
      return this.cmp(ee) > 0
    }, ZE.greaterThanOrEqualTo = ZE.gte = function(ee) {
      return this.cmp(ee) >= 0
    }, ZE.isInteger = ZE.isint = function() {
      return this.e > this.d.length - 2
    }, ZE.isNegative = ZE.isneg = function() {
      return this.s < 0
    }, ZE.isPositive = ZE.ispos = function() {
      return this.s > 0
    }, ZE.isZero = function() {
      return 0 === this.s
    }, ZE.lessThan = ZE.lt = function(ee) {
      return this.cmp(ee) < 0
    }, ZE.lessThanOrEqualTo = ZE.lte = function(ee) {
      return this.cmp(ee) < 1
    }, ZE.logarithm = ZE.log = function(ee) {
      var Me, Pe = this,
        Be = Pe.constructor,
        fe = Be.precision,
        Ee = fe + 5;
      if (void 0 === ee) ee = new Be(10);
      else if ((ee = new Be(ee)).s < 1 || ee.eq(QE)) throw Error(UE + "NaN");
      if (Pe.s < 1) throw Error(UE + (Pe.s ? "NaN" : "-Infinity"));
      return Pe.eq(QE) ? new Be(0) : (gE = !1, Me = DE(aE(Pe, Ee), aE(ee, Ee), Ee), gE = !0, wE(Me, fe))
    }, ZE.minus = ZE.sub = function(ee) {
      var Me = this;
      return ee = new Me.constructor(ee), Me.s == ee.s ? JE(Me, ee) : SE(Me, (ee.s = -ee.s, ee))
    }, ZE.modulo = ZE.mod = function(ee) {
      var Me, Pe = this,
        Be = Pe.constructor,
        fe = Be.precision;
      if (!(ee = new Be(ee)).s) throw Error(UE + "NaN");
      return Pe.s ? (gE = !1, Me = DE(Pe, ee, 0, 1).times(ee), gE = !0, Pe.minus(Me)) : wE(new Be(Pe), fe)
    }, ZE.naturalExponential = ZE.exp = function() {
      return bE(this)
    }, ZE.naturalLogarithm = ZE.ln = function() {
      return aE(this)
    }, ZE.negated = ZE.neg = function() {
      var ee = new this.constructor(this);
      return ee.s = -ee.s || 0, ee
    }, ZE.plus = ZE.add = function(ee) {
      var Me = this;
      return ee = new Me.constructor(ee), Me.s == ee.s ? SE(Me, ee) : JE(Me, (ee.s = -ee.s, ee))
    }, ZE.precision = ZE.sd = function(ee) {
      var Me, Pe, Be, fe = this;
      if (void 0 !== ee && ee !== !!ee && 1 !== ee && 0 !== ee) throw Error(KE + ee);
      if (Me = vE(fe) + 1, Pe = 7 * (Be = fe.d.length - 1) + 1, Be = fe.d[Be]) {
        for (; Be % 10 == 0; Be /= 10) Pe--;
        for (Be = fe.d[0]; Be >= 10; Be /= 10) Pe++
      }
      return ee && Me > Pe ? Me : Pe
    }, ZE.squareRoot = ZE.sqrt = function() {
      var ee, Me, Pe, Be, fe, Ee, Ne, Qe = this,
        Fe = Qe.constructor;
      if (Qe.s < 1) {
        if (!Qe.s) return new Fe(0);
        throw Error(UE + "NaN")
      }
      for (ee = vE(Qe), gE = !1, 0 == (fe = Math.sqrt(+Qe)) || fe == 1 / 0 ? (((Me = IE(Qe.d)).length + ee) % 2 == 0 && (Me += "0"), fe = Math.sqrt(Me), ee = iE((ee + 1) / 2) - (ee < 0 || ee % 2), Be = new Fe(Me = fe == 1 / 0 ? "1e" + ee : (Me = fe.toExponential()).slice(0, Me.indexOf("e") + 1) + ee)) : Be = new Fe(fe.toString()), fe = Ne = (Pe = Fe.precision) + 3;;)
        if (Be = (Ee = Be).plus(DE(Qe, Ee, Ne + 2)).times(.5), IE(Ee.d).slice(0, Ne) === (Me = IE(Be.d)).slice(0, Ne)) {
          if (Me = Me.slice(Ne - 3, Ne + 1), fe == Ne && "4999" == Me) {
            if (wE(Ee, Pe + 1, 0), Ee.times(Ee).eq(Qe)) {
              Be = Ee;
              break
            }
          } else if ("9999" != Me) break;
          Ne += 4
        } return gE = !0, wE(Be, Pe)
    }, ZE.times = ZE.mul = function(ee) {
      var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue = this,
        Ke = Ue.constructor,
        ke = Ue.d,
        ie = (ee = new Ke(ee)).d;
      if (!Ue.s || !ee.s) return new Ke(0);
      for (ee.s *= Ue.s, Pe = Ue.e + ee.e, (Fe = ke.length) < (ge = ie.length) && (Ee = ke, ke = ie, ie = Ee, Ne = Fe, Fe = ge, ge = Ne), Ee = [], Be = Ne = Fe + ge; Be--;) Ee.push(0);
      for (Be = ge; --Be >= 0;) {
        for (Me = 0, fe = Fe + Be; fe > Be;) Qe = Ee[fe] + ie[Be] * ke[fe - Be - 1] + Me, Ee[fe--] = Qe % OE | 0, Me = Qe / OE | 0;
        Ee[fe] = (Ee[fe] + Me) % OE | 0
      }
      for (; !Ee[--Ne];) Ee.pop();
      return Me ? ++Pe : Ee.shift(), ee.d = Ee, ee.e = Pe, gE ? wE(ee, Ke.precision) : ee
    }, ZE.toDecimalPlaces = ZE.todp = function(ee, Me) {
      var Pe = this,
        Be = Pe.constructor;
      return Pe = new Be(Pe), void 0 === ee ? Pe : (rE(ee, 0, FE), void 0 === Me ? Me = Be.rounding : rE(Me, 0, 8), wE(Pe, ee + vE(Pe) + 1, Me))
    }, ZE.toExponential = function(ee, Me) {
      var Pe, Be = this,
        fe = Be.constructor;
      return void 0 === ee ? Pe = XE(Be, !0) : (rE(ee, 0, FE), void 0 === Me ? Me = fe.rounding : rE(Me, 0, 8), Pe = XE(Be = wE(new fe(Be), ee + 1, Me), !0, ee + 1)), Pe
    }, ZE.toFixed = function(ee, Me) {
      var Pe, Be, fe = this,
        Ee = fe.constructor;
      return void 0 === ee ? XE(fe) : (rE(ee, 0, FE), void 0 === Me ? Me = Ee.rounding : rE(Me, 0, 8), Pe = XE((Be = wE(new Ee(fe), ee + vE(fe) + 1, Me)).abs(), !1, ee + vE(Be) + 1), fe.isneg() && !fe.isZero() ? "-" + Pe : Pe)
    }, ZE.toInteger = ZE.toint = function() {
      var ee = this,
        Me = ee.constructor;
      return wE(new Me(ee), vE(ee) + 1, Me.rounding)
    }, ZE.toNumber = function() {
      return +this
    }, ZE.toPower = ZE.pow = function(ee) {
      var Me, Pe, Be, fe, Ee, Ne, Qe = this,
        Fe = Qe.constructor,
        ge = +(ee = new Fe(ee));
      if (!ee.s) return new Fe(QE);
      if (!(Qe = new Fe(Qe)).s) {
        if (ee.s < 1) throw Error(UE + "Infinity");
        return Qe
      }
      if (Qe.eq(QE)) return Qe;
      if (Be = Fe.precision, ee.eq(QE)) return wE(Qe, Be);
      if (Ne = (Me = ee.e) >= (Pe = ee.d.length - 1), Ee = Qe.s, Ne) {
        if ((Pe = ge < 0 ? -ge : ge) <= RE) {
          for (fe = new Fe(QE), Me = Math.ceil(Be / 7 + 4), gE = !1; Pe % 2 && lE((fe = fe.times(Qe)).d, Me), 0 !== (Pe = iE(Pe / 2));) lE((Qe = Qe.times(Qe)).d, Me);
          return gE = !0, ee.s < 0 ? new Fe(QE).div(fe) : wE(fe, Be)
        }
      } else if (Ee < 0) throw Error(UE + "NaN");
      return Ee = Ee < 0 && 1 & ee.d[Math.max(Me, Pe)] ? -1 : 1, Qe.s = 1, gE = !1, fe = ee.times(aE(Qe, Be + 12)), gE = !0, (fe = bE(fe)).s = Ee, fe
    }, ZE.toPrecision = function(ee, Me) {
      var Pe, Be, fe = this,
        Ee = fe.constructor;
      return void 0 === ee ? Be = XE(fe, (Pe = vE(fe)) <= Ee.toExpNeg || Pe >= Ee.toExpPos) : (rE(ee, 1, FE), void 0 === Me ? Me = Ee.rounding : rE(Me, 0, 8), Be = XE(fe = wE(new Ee(fe), ee, Me), ee <= (Pe = vE(fe)) || Pe <= Ee.toExpNeg, ee)), Be
    }, ZE.toSignificantDigits = ZE.tosd = function(ee, Me) {
      var Pe = this.constructor;
      return void 0 === ee ? (ee = Pe.precision, Me = Pe.rounding) : (rE(ee, 1, FE), void 0 === Me ? Me = Pe.rounding : rE(Me, 0, 8)), wE(new Pe(this), ee, Me)
    }, ZE.toString = ZE.valueOf = ZE.val = ZE.toJSON = ZE[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ee = this,
        Me = vE(ee),
        Pe = ee.constructor;
      return XE(ee, Me <= Pe.toExpNeg || Me >= Pe.toExpPos)
    };
    var DE = function() {
      function ee(ee, Me) {
        var Pe, Be = 0,
          fe = ee.length;
        for (ee = ee.slice(); fe--;) Pe = ee[fe] * Me + Be, ee[fe] = Pe % OE | 0, Be = Pe / OE | 0;
        return Be && ee.unshift(Be), ee
      }

      function Me(ee, Me, Pe, Be) {
        var fe, Ee;
        if (Pe != Be) Ee = Pe > Be ? 1 : -1;
        else
          for (fe = Ee = 0; fe < Pe; fe++)
            if (ee[fe] != Me[fe]) {
              Ee = ee[fe] > Me[fe] ? 1 : -1;
              break
            } return Ee
      }

      function Pe(ee, Me, Pe) {
        for (var Be = 0; Pe--;) ee[Pe] -= Be, Be = ee[Pe] < Me[Pe] ? 1 : 0, ee[Pe] = Be * OE + ee[Pe] - Me[Pe];
        for (; !ee[0] && ee.length > 1;) ee.shift()
      }
      return function(Be, fe, Ee, Ne) {
        var Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve = Be.constructor,
          ne = Be.s == fe.s ? 1 : -1,
          Ae = Be.d,
          ae = fe.d;
        if (!Be.s) return new ve(Be);
        if (!fe.s) throw Error(UE + "Division by zero");
        for (Fe = Be.e - fe.e, De = ae.length, re = Ae.length, de = (ie = new ve(ne)).d = [], ge = 0; ae[ge] == (Ae[ge] || 0);) ++ge;
        if (ae[ge] > (Ae[ge] || 0) && --Fe, (ue = null == Ee ? Ee = ve.precision : Ne ? Ee + (vE(Be) - vE(fe)) + 1 : Ee) < 0) return new ve(0);
        if (ue = ue / 7 + 2 | 0, ge = 0, 1 == De)
          for (Ue = 0, ae = ae[0], ue++;
            (ge < re || Ue) && ue--; ge++) Ze = Ue * OE + (Ae[ge] || 0), de[ge] = Ze / ae | 0, Ue = Ze % ae | 0;
        else {
          for ((Ue = OE / (ae[0] + 1) | 0) > 1 && (ae = ee(ae, Ue), Ae = ee(Ae, Ue), De = ae.length, re = Ae.length), Se = De, Oe = (me = Ae.slice(0, De)).length; Oe < De;) me[Oe++] = 0;
          (be = ae.slice()).unshift(0), Ie = ae[0], ae[1] >= OE / 2 && ++Ie;
          do {
            Ue = 0, (Qe = Me(ae, me, De, Oe)) < 0 ? (Re = me[0], De != Oe && (Re = Re * OE + (me[1] || 0)), (Ue = Re / Ie | 0) > 1 ? (Ue >= OE && (Ue = OE - 1), 1 == (Qe = Me(Ke = ee(ae, Ue), me, ke = Ke.length, Oe = me.length)) && (Ue--, Pe(Ke, De < ke ? be : ae, ke))) : (0 == Ue && (Qe = Ue = 1), Ke = ae.slice()), (ke = Ke.length) < Oe && Ke.unshift(0), Pe(me, Ke, Oe), -1 == Qe && (Qe = Me(ae, me, De, Oe = me.length)) < 1 && (Ue++, Pe(me, De < Oe ? be : ae, Oe)), Oe = me.length) : 0 === Qe && (Ue++, me = [0]), de[ge++] = Ue, Qe && me[0] ? me[Oe++] = Ae[Se] || 0 : (me = [Ae[Se]], Oe = 1)
          } while ((Se++ < re || void 0 !== me[0]) && ue--)
        }
        return de[0] || de.shift(), ie.e = Fe, wE(ie, Ne ? Ee + vE(ie) + 1 : Ee)
      }
    }();

    function bE(ee, Me) {
      var Pe, Be, fe, Ee, Ne, Qe = 0,
        Fe = 0,
        ge = ee.constructor,
        Ue = ge.precision;
      if (vE(ee) > 16) throw Error(kE + vE(ee));
      if (!ee.s) return new ge(QE);
      for (null == Me ? (gE = !1, Ne = Ue) : Ne = Me, Ee = new ge(.03125); ee.abs().gte(.1);) ee = ee.times(Ee), Fe += 5;
      for (Ne += Math.log(dE(2, Fe)) / Math.LN10 * 2 + 5 | 0, Pe = Be = fe = new ge(QE), ge.precision = Ne;;) {
        if (Be = wE(Be.times(ee), Ne), Pe = Pe.times(++Qe), IE((Ee = fe.plus(DE(Be, Pe, Ne))).d).slice(0, Ne) === IE(fe.d).slice(0, Ne)) {
          for (; Fe--;) fe = wE(fe.times(fe), Ne);
          return ge.precision = Ue, null == Me ? (gE = !0, wE(fe, Ue)) : fe
        }
        fe = Ee
      }
    }

    function vE(ee) {
      for (var Me = 7 * ee.e, Pe = ee.d[0]; Pe >= 10; Pe /= 10) Me++;
      return Me
    }

    function nE(ee, Me, Pe) {
      if (Me > ee.LN10.sd()) throw gE = !0, Pe && (ee.precision = Pe), Error(UE + "LN10 precision limit exceeded");
      return wE(new ee(ee.LN10), Me)
    }

    function AE(ee) {
      for (var Me = ""; ee--;) Me += "0";
      return Me
    }

    function aE(ee, Me) {
      var Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke = 1,
        ke = ee,
        ie = ke.d,
        de = ke.constructor,
        me = de.precision;
      if (ke.s < 1) throw Error(UE + (ke.s ? "NaN" : "-Infinity"));
      if (ke.eq(QE)) return new de(0);
      if (null == Me ? (gE = !1, ge = me) : ge = Me, ke.eq(10)) return null == Me && (gE = !0), nE(de, ge);
      if (ge += 10, de.precision = ge, Be = (Pe = IE(ie)).charAt(0), Ee = vE(ke), !(Math.abs(Ee) < 15e14)) return Fe = nE(de, ge + 2, me).times(Ee + ""), ke = aE(new de(Be + "." + Pe.slice(1)), ge - 10).plus(Fe), de.precision = me, null == Me ? (gE = !0, wE(ke, me)) : ke;
      for (; Be < 7 && 1 != Be || 1 == Be && Pe.charAt(1) > 3;) Be = (Pe = IE((ke = ke.times(ee)).d)).charAt(0), Ke++;
      for (Ee = vE(ke), Be > 1 ? (ke = new de("0." + Pe), Ee++) : ke = new de(Be + "." + Pe.slice(1)), Qe = Ne = ke = DE(ke.minus(QE), ke.plus(QE), ge), Ue = wE(ke.times(ke), ge), fe = 3;;) {
        if (Ne = wE(Ne.times(Ue), ge), IE((Fe = Qe.plus(DE(Ne, new de(fe), ge))).d).slice(0, ge) === IE(Qe.d).slice(0, ge)) return Qe = Qe.times(2), 0 !== Ee && (Qe = Qe.plus(nE(de, ge + 2, me).times(Ee + ""))), Qe = DE(Qe, new de(Ke), ge), de.precision = me, null == Me ? (gE = !0, wE(Qe, me)) : Qe;
        Qe = Fe, fe += 2
      }
    }

    function oE(ee, Me) {
      var Pe, Be, fe;
      for ((Pe = Me.indexOf(".")) > -1 && (Me = Me.replace(".", "")), (Be = Me.search(/e/i)) > 0 ? (Pe < 0 && (Pe = Be), Pe += +Me.slice(Be + 1), Me = Me.substring(0, Be)) : Pe < 0 && (Pe = Me.length), Be = 0; 48 === Me.charCodeAt(Be);) ++Be;
      for (fe = Me.length; 48 === Me.charCodeAt(fe - 1);) --fe;
      if (Me = Me.slice(Be, fe)) {
        if (fe -= Be, Pe = Pe - Be - 1, ee.e = iE(Pe / 7), ee.d = [], Be = (Pe + 1) % 7, Pe < 0 && (Be += 7), Be < fe) {
          for (Be && ee.d.push(+Me.slice(0, Be)), fe -= 7; Be < fe;) ee.d.push(+Me.slice(Be, Be += 7));
          Be = 7 - (Me = Me.slice(Be)).length
        } else Be -= fe;
        for (; Be--;) Me += "0";
        if (ee.d.push(+Me), gE && (ee.e > uE || ee.e < -uE)) throw Error(kE + Pe)
      } else ee.s = 0, ee.e = 0, ee.d = [0];
      return ee
    }

    function wE(ee, Me, Pe) {
      var Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke = ee.d;
      for (Ne = 1, Ee = Ke[0]; Ee >= 10; Ee /= 10) Ne++;
      if ((Be = Me - Ne) < 0) Be += 7, fe = Me, ge = Ke[Ue = 0];
      else {
        if ((Ue = Math.ceil((Be + 1) / 7)) >= (Ee = Ke.length)) return ee;
        for (ge = Ee = Ke[Ue], Ne = 1; Ee >= 10; Ee /= 10) Ne++;
        fe = (Be %= 7) - 7 + Ne
      }
      if (void 0 !== Pe && (Qe = ge / (Ee = dE(10, Ne - fe - 1)) % 10 | 0, Fe = Me < 0 || void 0 !== Ke[Ue + 1] || ge % Ee, Fe = Pe < 4 ? (Qe || Fe) && (0 == Pe || Pe == (ee.s < 0 ? 3 : 2)) : Qe > 5 || 5 == Qe && (4 == Pe || Fe || 6 == Pe && (Be > 0 ? fe > 0 ? ge / dE(10, Ne - fe) : 0 : Ke[Ue - 1]) % 10 & 1 || Pe == (ee.s < 0 ? 8 : 7))), Me < 1 || !Ke[0]) return Fe ? (Ee = vE(ee), Ke.length = 1, Me = Me - Ee - 1, Ke[0] = dE(10, (7 - Me % 7) % 7), ee.e = iE(-Me / 7) || 0) : (Ke.length = 1, Ke[0] = ee.e = ee.s = 0), ee;
      if (0 == Be ? (Ke.length = Ue, Ee = 1, Ue--) : (Ke.length = Ue + 1, Ee = dE(10, 7 - Be), Ke[Ue] = fe > 0 ? (ge / dE(10, Ne - fe) % dE(10, fe) | 0) * Ee : 0), Fe)
        for (;;) {
          if (0 == Ue) {
            (Ke[0] += Ee) == OE && (Ke[0] = 1, ++ee.e);
            break
          }
          if (Ke[Ue] += Ee, Ke[Ue] != OE) break;
          Ke[Ue--] = 0, Ee = 1
        }
      for (Be = Ke.length; 0 === Ke[--Be];) Ke.pop();
      if (gE && (ee.e > uE || ee.e < -uE)) throw Error(kE + vE(ee));
      return ee
    }

    function JE(ee, Me) {
      var Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke = ee.constructor,
        ie = ke.precision;
      if (!ee.s || !Me.s) return Me.s ? Me.s = -Me.s : Me = new ke(ee), gE ? wE(Me, ie) : Me;
      if (Fe = ee.d, Ke = Me.d, Be = Me.e, ge = ee.e, Fe = Fe.slice(), Ne = ge - Be) {
        for ((Ue = Ne < 0) ? (Pe = Fe, Ne = -Ne, Qe = Ke.length) : (Pe = Ke, Be = ge, Qe = Fe.length), Ne > (fe = Math.max(Math.ceil(ie / 7), Qe) + 2) && (Ne = fe, Pe.length = 1), Pe.reverse(), fe = Ne; fe--;) Pe.push(0);
        Pe.reverse()
      } else {
        for ((Ue = (fe = Fe.length) < (Qe = Ke.length)) && (Qe = fe), fe = 0; fe < Qe; fe++)
          if (Fe[fe] != Ke[fe]) {
            Ue = Fe[fe] < Ke[fe];
            break
          } Ne = 0
      }
      for (Ue && (Pe = Fe, Fe = Ke, Ke = Pe, Me.s = -Me.s), Qe = Fe.length, fe = Ke.length - Qe; fe > 0; --fe) Fe[Qe++] = 0;
      for (fe = Ke.length; fe > Ne;) {
        if (Fe[--fe] < Ke[fe]) {
          for (Ee = fe; Ee && 0 === Fe[--Ee];) Fe[Ee] = OE - 1;
          --Fe[Ee], Fe[fe] += OE
        }
        Fe[fe] -= Ke[fe]
      }
      for (; 0 === Fe[--Qe];) Fe.pop();
      for (; 0 === Fe[0]; Fe.shift()) --Be;
      return Fe[0] ? (Me.d = Fe, Me.e = Be, gE ? wE(Me, ie) : Me) : new ke(0)
    }

    function XE(ee, Me, Pe) {
      var Be, fe = vE(ee),
        Ee = IE(ee.d),
        Ne = Ee.length;
      return Me ? (Pe && (Be = Pe - Ne) > 0 ? Ee = Ee.charAt(0) + "." + Ee.slice(1) + AE(Be) : Ne > 1 && (Ee = Ee.charAt(0) + "." + Ee.slice(1)), Ee = Ee + (fe < 0 ? "e" : "e+") + fe) : fe < 0 ? (Ee = "0." + AE(-fe - 1) + Ee, Pe && (Be = Pe - Ne) > 0 && (Ee += AE(Be))) : fe >= Ne ? (Ee += AE(fe + 1 - Ne), Pe && (Be = Pe - fe - 1) > 0 && (Ee = Ee + "." + AE(Be))) : ((Be = fe + 1) < Ne && (Ee = Ee.slice(0, Be) + "." + Ee.slice(Be)), Pe && (Be = Pe - Ne) > 0 && (fe + 1 === Ne && (Ee += "."), Ee += AE(Be))), ee.s < 0 ? "-" + Ee : Ee
    }

    function lE(ee, Me) {
      if (ee.length > Me) return ee.length = Me, !0
    }

    function GE(ee) {
      if (!ee || "object" !== typeof ee) throw Error(UE + "Object expected");
      var Me, Pe, Be, fe = ["precision", 1, FE, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Me = 0; Me < fe.length; Me += 3)
        if (void 0 !== (Be = ee[Pe = fe[Me]])) {
          if (!(iE(Be) === Be && Be >= fe[Me + 1] && Be <= fe[Me + 2])) throw Error(KE + Pe + ": " + Be);
          this[Pe] = Be
        } if (void 0 !== (Be = ee[Pe = "LN10"])) {
        if (Be != Math.LN10) throw Error(KE + Pe + ": " + Be);
        this[Pe] = new this(Be)
      }
      return this
    }
    var VE = function ee(Me) {
      var Pe, Be, fe;

      function Ee(ee) {
        var Me = this;
        if (!(Me instanceof Ee)) return new Ee(ee);
        if (Me.constructor = Ee, ee instanceof Ee) return Me.s = ee.s, Me.e = ee.e, void(Me.d = (ee = ee.d) ? ee.slice() : ee);
        if ("number" === typeof ee) {
          if (0 * ee !== 0) throw Error(KE + ee);
          if (ee > 0) Me.s = 1;
          else {
            if (!(ee < 0)) return Me.s = 0, Me.e = 0, void(Me.d = [0]);
            ee = -ee, Me.s = -1
          }
          return ee === ~~ee && ee < 1e7 ? (Me.e = 0, void(Me.d = [ee])) : oE(Me, ee.toString())
        }
        if ("string" !== typeof ee) throw Error(KE + ee);
        if (45 === ee.charCodeAt(0) ? (ee = ee.slice(1), Me.s = -1) : Me.s = 1, !mE.test(ee)) throw Error(KE + ee);
        oE(Me, ee)
      }
      if (Ee.prototype = ZE, Ee.ROUND_UP = 0, Ee.ROUND_DOWN = 1, Ee.ROUND_CEIL = 2, Ee.ROUND_FLOOR = 3, Ee.ROUND_HALF_UP = 4, Ee.ROUND_HALF_DOWN = 5, Ee.ROUND_HALF_EVEN = 6, Ee.ROUND_HALF_CEIL = 7, Ee.ROUND_HALF_FLOOR = 8, Ee.clone = ee, Ee.config = Ee.set = GE, void 0 === Me && (Me = {}), Me)
        for (fe = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Pe = 0; Pe < fe.length;) Me.hasOwnProperty(Be = fe[Pe++]) || (Me[Be] = this[Be]);
      return Ee.config(Me), Ee
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    QE = new VE(1);
    var yE;
    ! function(ee) {
      ee.AED = "aed", ee.AFN = "afn", ee.ALL = "all", ee.AMD = "amd", ee.ANG = "ang", ee.AOA = "aoa", ee.ARS = "ars", ee.AUD = "aud", ee.AWG = "awg", ee.AZN = "azn", ee.BAM = "bam", ee.BBD = "bbd", ee.BDT = "bdt", ee.BGN = "bgn", ee.BHD = "bhd", ee.BIF = "bif", ee.BMD = "bmd", ee.BND = "bnd", ee.BOB = "bob", ee.BOV = "bov", ee.BRL = "brl", ee.BSD = "bsd", ee.BTN = "btn", ee.BWP = "bwp", ee.BYN = "byn", ee.BYR = "byr", ee.BZD = "bzd", ee.CAD = "cad", ee.CDF = "cdf", ee.CHE = "che", ee.CHF = "chf", ee.CHW = "chw", ee.CLF = "clf", ee.CLP = "clp", ee.CNY = "cny", ee.COP = "cop", ee.COU = "cou", ee.CRC = "crc", ee.CUC = "cuc", ee.CUP = "cup", ee.CVE = "cve", ee.CZK = "czk", ee.DJF = "djf", ee.DKK = "dkk", ee.DOP = "dop", ee.DZD = "dzd", ee.EGP = "egp", ee.ERN = "ern", ee.ETB = "etb", ee.EUR = "eur", ee.FJD = "fjd", ee.FKP = "fkp", ee.GBP = "gbp", ee.GEL = "gel", ee.GHS = "ghs", ee.GIP = "gip", ee.GMD = "gmd", ee.GNF = "gnf", ee.GTQ = "gtq", ee.GYD = "gyd", ee.HKD = "hkd", ee.HNL = "hnl", ee.HRK = "hrk", ee.HTG = "htg", ee.HUF = "huf", ee.IDR = "idr", ee.ILS = "ils", ee.INR = "inr", ee.IQD = "iqd", ee.IRR = "irr", ee.ISK = "isk", ee.JMD = "jmd", ee.JOD = "jod", ee.JPY = "jpy", ee.KES = "kes", ee.KGS = "kgs", ee.KHR = "khr", ee.KMF = "kmf", ee.KPW = "kpw", ee.KRW = "krw", ee.KWD = "kwd", ee.KYD = "kyd", ee.KZT = "kzt", ee.LAK = "lak", ee.LBP = "lbp", ee.LKR = "lkr", ee.LRD = "lrd", ee.LSL = "lsl", ee.LTL = "ltl", ee.LVL = "lvl", ee.LYD = "lyd", ee.MAD = "mad", ee.MDL = "mdl", ee.MGA = "mga", ee.MKD = "mkd", ee.MMK = "mmk", ee.MNT = "mnt", ee.MOP = "mop", ee.MRO = "mro", ee.MUR = "mur", ee.MVR = "mvr", ee.MWK = "mwk", ee.MXN = "mxn", ee.MXV = "mxv", ee.MYR = "myr", ee.MZN = "mzn", ee.NAD = "nad", ee.NGN = "ngn", ee.NIO = "nio", ee.NOK = "nok", ee.NPR = "npr", ee.NZD = "nzd", ee.OMR = "omr", ee.PAB = "pab", ee.PEN = "pen", ee.PGK = "pgk", ee.PHP = "php", ee.PKR = "pkr", ee.PLN = "pln", ee.PYG = "pyg", ee.QAR = "qar", ee.RON = "ron", ee.RSD = "rsd", ee.RUB = "rub", ee.RWF = "rwf", ee.SAR = "sar", ee.SBD = "sbd", ee.SCR = "scr", ee.SDG = "sdg", ee.SEK = "sek", ee.SGD = "sgd", ee.SHP = "shp", ee.SLL = "sll", ee.SOS = "sos", ee.SRD = "srd", ee.SSP = "ssp", ee.STD = "std", ee.SVC = "svc", ee.SYP = "syp", ee.SZL = "szl", ee.THB = "thb", ee.TJS = "tjs", ee.TMT = "tmt", ee.TND = "tnd", ee.TOP = "top", ee.TRY = "try", ee.TTD = "ttd", ee.TWD = "twd", ee.TZS = "tzs", ee.UAH = "uah", ee.UGX = "ugx", ee.USD = "usd", ee.USN = "usn", ee.USS = "uss", ee.UYI = "uyi", ee.UYU = "uyu", ee.UZS = "uzs", ee.VEF = "vef", ee.VND = "vnd", ee.VUV = "vuv", ee.WST = "wst", ee.XAF = "xaf", ee.XAG = "xag", ee.XAU = "xau", ee.XBA = "xba", ee.XBB = "xbb", ee.XBC = "xbc", ee.XBD = "xbd", ee.XCD = "xcd", ee.XDR = "xdr", ee.XFU = "xfu", ee.XOF = "xof", ee.XPD = "xpd", ee.XPF = "xpf", ee.XPT = "xpt", ee.XSU = "xsu", ee.XTS = "xts", ee.XUA = "xua", ee.YER = "yer", ee.ZAR = "zar", ee.ZMW = "zmw", ee.ZWL = "zwl"
    }(yE || (yE = {}));
    yE.AED, yE.AFN, yE.ALL, yE.AMD, yE.ANG, yE.AOA, yE.ARS, yE.AUD, yE.AWG, yE.AZN, yE.BAM, yE.BBD, yE.BDT, yE.BGN, yE.BHD, yE.BIF, yE.BMD, yE.BND, yE.BOB, yE.BOV, yE.BRL, yE.BSD, yE.BTN, yE.BWP, yE.BYR, yE.BYN, yE.BZD, yE.CAD, yE.CDF, yE.CHE, yE.CHF, yE.CHW, yE.CLF, yE.CLP, yE.CNY, yE.COP, yE.COU, yE.CRC, yE.CUC, yE.CUP, yE.CVE, yE.CZK, yE.DJF, yE.DKK, yE.DOP, yE.DZD, yE.EGP, yE.ERN, yE.ETB, yE.EUR, yE.FJD, yE.FKP, yE.GBP, yE.GEL, yE.GHS, yE.GIP, yE.GMD, yE.GNF, yE.GTQ, yE.GYD, yE.HKD, yE.HNL, yE.HRK, yE.HTG, yE.HUF, yE.IDR, yE.ILS, yE.INR, yE.IQD, yE.IRR, yE.ISK, yE.JMD, yE.JOD, yE.JPY, yE.KES, yE.KGS, yE.KHR, yE.KMF, yE.KPW, yE.KRW, yE.KWD, yE.KYD, yE.KZT, yE.LAK, yE.LBP, yE.LKR, yE.LRD, yE.LSL, yE.LTL, yE.LVL, yE.LYD, yE.MAD, yE.MDL, yE.MGA, yE.MKD, yE.MMK, yE.MNT, yE.MOP, yE.MRO, yE.MUR, yE.MVR, yE.MWK, yE.MXN, yE.MXV, yE.MYR, yE.MZN, yE.NAD, yE.NGN, yE.NIO, yE.NOK, yE.NPR, yE.NZD, yE.OMR, yE.PAB, yE.PEN, yE.PGK, yE.PHP, yE.PKR, yE.PLN, yE.PYG, yE.QAR, yE.RON, yE.RSD, yE.RUB, yE.RWF, yE.SAR, yE.SBD, yE.SCR, yE.SDG, yE.SEK, yE.SGD, yE.SHP, yE.SLL, yE.SOS, yE.SRD, yE.SSP, yE.STD, yE.SVC, yE.SYP, yE.SZL, yE.THB, yE.TJS, yE.TMT, yE.TND, yE.TOP, yE.TRY, yE.TTD, yE.TWD, yE.TZS, yE.UAH, yE.UGX, yE.USD, yE.USN, yE.USS, yE.UYI, yE.UYU, yE.UZS, yE.VEF, yE.VND, yE.VUV, yE.WST, yE.XAF, yE.XAG, yE.XAU, yE.XBA, yE.XBB, yE.XBC, yE.XBD, yE.XCD, yE.XDR, yE.XFU, yE.XOF, yE.XPD, yE.XPF, yE.XPT, yE.XSU, yE.XTS, yE.XUA, yE.YER, yE.ZAR, yE.ZMW, yE.ZWL;
    var LE = {
      exports: {}
    };
    ! function(ee, Me) {
      var Pe = "__lodash_hash_undefined__",
        Be = 9007199254740991,
        Ee = "[object Arguments]",
        Ne = "[object Array]",
        Qe = "[object Boolean]",
        Fe = "[object Date]",
        ge = "[object Error]",
        Ue = "[object Function]",
        Ke = "[object Map]",
        ke = "[object Number]",
        ie = "[object Object]",
        de = "[object Promise]",
        me = "[object RegExp]",
        Oe = "[object Set]",
        Re = "[object String]",
        ue = "[object Symbol]",
        Ze = "[object WeakMap]",
        Se = "[object ArrayBuffer]",
        re = "[object DataView]",
        Ie = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        De = /^\w*$/,
        be = /^\./,
        ve = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ne = /\\(\\)?/g,
        Ae = /^\[object .+?Constructor\]$/,
        ae = /^(?:0|[1-9]\d*)$/,
        oe = {};
      oe["[object Float32Array]"] = oe["[object Float64Array]"] = oe["[object Int8Array]"] = oe["[object Int16Array]"] = oe["[object Int32Array]"] = oe["[object Uint8Array]"] = oe["[object Uint8ClampedArray]"] = oe["[object Uint16Array]"] = oe["[object Uint32Array]"] = !0, oe[Ee] = oe[Ne] = oe[Se] = oe[Qe] = oe[re] = oe[Fe] = oe[ge] = oe[Ue] = oe[Ke] = oe[ke] = oe[ie] = oe[me] = oe[Oe] = oe[Re] = oe[Ze] = !1;
      var we = "object" == typeof fe && fe && fe.Object === Object && fe,
        Je = "object" == typeof self && self && self.Object === Object && self,
        Xe = we || Je || Function("return this")(),
        le = Me && !Me.nodeType && Me,
        Ge = le && ee && !ee.nodeType && ee,
        Ve = Ge && Ge.exports === le && we.process,
        ye = function() {
          try {
            return Ve && Ve.binding("util")
          } catch (ee) {}
        }(),
        Le = ye && ye.isTypedArray;

      function Ce(ee, Me) {
        for (var Pe = -1, Be = ee ? ee.length : 0; ++Pe < Be && !1 !== Me(ee[Pe], Pe, ee););
        return ee
      }

      function We(ee, Me) {
        for (var Pe = -1, Be = ee ? ee.length : 0; ++Pe < Be;)
          if (Me(ee[Pe], Pe, ee)) return !0;
        return !1
      }

      function Ye(ee) {
        var Me = !1;
        if (null != ee && "function" != typeof ee.toString) try {
          Me = !!(ee + "")
        } catch (Pe) {}
        return Me
      }

      function Te(ee) {
        var Me = -1,
          Pe = Array(ee.size);
        return ee.forEach((function(ee, Be) {
          Pe[++Me] = [Be, ee]
        })), Pe
      }

      function xe(ee, Me) {
        return function(Pe) {
          return ee(Me(Pe))
        }
      }

      function He(ee) {
        var Me = -1,
          Pe = Array(ee.size);
        return ee.forEach((function(ee) {
          Pe[++Me] = ee
        })), Pe
      }
      var qe = Array.prototype,
        ze = Function.prototype,
        pe = Object.prototype,
        ce = Xe["__core-js_shared__"],
        je = function() {
          var ee = /[^.]+$/.exec(ce && ce.keys && ce.keys.IE_PROTO || "");
          return ee ? "Symbol(src)_1." + ee : ""
        }(),
        se = ze.toString,
        he = pe.hasOwnProperty,
        te = pe.toString,
        eM = RegExp("^" + se.call(he).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        MM = Xe.Symbol,
        PM = Xe.Uint8Array,
        BM = xe(Object.getPrototypeOf, Object),
        fM = Object.create,
        EM = pe.propertyIsEnumerable,
        NM = qe.splice,
        QM = xe(Object.keys, Object),
        FM = TM(Xe, "DataView"),
        gM = TM(Xe, "Map"),
        UM = TM(Xe, "Promise"),
        KM = TM(Xe, "Set"),
        kM = TM(Xe, "WeakMap"),
        iM = TM(Object, "create"),
        dM = sM(FM),
        mM = sM(gM),
        OM = sM(UM),
        RM = sM(KM),
        uM = sM(kM),
        ZM = MM ? MM.prototype : void 0,
        SM = ZM ? ZM.valueOf : void 0,
        rM = ZM ? ZM.toString : void 0;

      function IM(ee) {
        var Me = -1,
          Pe = ee ? ee.length : 0;
        for (this.clear(); ++Me < Pe;) {
          var Be = ee[Me];
          this.set(Be[0], Be[1])
        }
      }

      function DM(ee) {
        var Me = -1,
          Pe = ee ? ee.length : 0;
        for (this.clear(); ++Me < Pe;) {
          var Be = ee[Me];
          this.set(Be[0], Be[1])
        }
      }

      function bM(ee) {
        var Me = -1,
          Pe = ee ? ee.length : 0;
        for (this.clear(); ++Me < Pe;) {
          var Be = ee[Me];
          this.set(Be[0], Be[1])
        }
      }

      function vM(ee) {
        var Me = -1,
          Pe = ee ? ee.length : 0;
        for (this.__data__ = new bM; ++Me < Pe;) this.add(ee[Me])
      }

      function nM(ee) {
        this.__data__ = new DM(ee)
      }

      function AM(ee, Me) {
        var Pe = MP(ee) || eP(ee) ? function(ee, Me) {
            for (var Pe = -1, Be = Array(ee); ++Pe < ee;) Be[Pe] = Me(Pe);
            return Be
          }(ee.length, String) : [],
          Be = Pe.length,
          fe = !!Be;
        for (var Ee in ee) !Me && !he.call(ee, Ee) || fe && ("length" == Ee || HM(Ee, Be)) || Pe.push(Ee);
        return Pe
      }

      function aM(ee, Me) {
        for (var Pe = ee.length; Pe--;)
          if (tM(ee[Pe][0], Me)) return Pe;
        return -1
      }
      IM.prototype.clear = function() {
        this.__data__ = iM ? iM(null) : {}
      }, IM.prototype.delete = function(ee) {
        return this.has(ee) && delete this.__data__[ee]
      }, IM.prototype.get = function(ee) {
        var Me = this.__data__;
        if (iM) {
          var Be = Me[ee];
          return Be === Pe ? void 0 : Be
        }
        return he.call(Me, ee) ? Me[ee] : void 0
      }, IM.prototype.has = function(ee) {
        var Me = this.__data__;
        return iM ? void 0 !== Me[ee] : he.call(Me, ee)
      }, IM.prototype.set = function(ee, Me) {
        return this.__data__[ee] = iM && void 0 === Me ? Pe : Me, this
      }, DM.prototype.clear = function() {
        this.__data__ = []
      }, DM.prototype.delete = function(ee) {
        var Me = this.__data__,
          Pe = aM(Me, ee);
        return !(Pe < 0) && (Pe == Me.length - 1 ? Me.pop() : NM.call(Me, Pe, 1), !0)
      }, DM.prototype.get = function(ee) {
        var Me = this.__data__,
          Pe = aM(Me, ee);
        return Pe < 0 ? void 0 : Me[Pe][1]
      }, DM.prototype.has = function(ee) {
        return aM(this.__data__, ee) > -1
      }, DM.prototype.set = function(ee, Me) {
        var Pe = this.__data__,
          Be = aM(Pe, ee);
        return Be < 0 ? Pe.push([ee, Me]) : Pe[Be][1] = Me, this
      }, bM.prototype.clear = function() {
        this.__data__ = {
          hash: new IM,
          map: new(gM || DM),
          string: new IM
        }
      }, bM.prototype.delete = function(ee) {
        return YM(this, ee).delete(ee)
      }, bM.prototype.get = function(ee) {
        return YM(this, ee).get(ee)
      }, bM.prototype.has = function(ee) {
        return YM(this, ee).has(ee)
      }, bM.prototype.set = function(ee, Me) {
        return YM(this, ee).set(ee, Me), this
      }, vM.prototype.add = vM.prototype.push = function(ee) {
        return this.__data__.set(ee, Pe), this
      }, vM.prototype.has = function(ee) {
        return this.__data__.has(ee)
      }, nM.prototype.clear = function() {
        this.__data__ = new DM
      }, nM.prototype.delete = function(ee) {
        return this.__data__.delete(ee)
      }, nM.prototype.get = function(ee) {
        return this.__data__.get(ee)
      }, nM.prototype.has = function(ee) {
        return this.__data__.has(ee)
      }, nM.prototype.set = function(ee, Me) {
        var Pe = this.__data__;
        if (Pe instanceof DM) {
          var Be = Pe.__data__;
          if (!gM || Be.length < 199) return Be.push([ee, Me]), this;
          Pe = this.__data__ = new bM(Be)
        }
        return Pe.set(ee, Me), this
      };
      var oM, wM = function(ee, Me, Pe) {
        for (var Be = -1, fe = Object(ee), Ee = Pe(ee), Ne = Ee.length; Ne--;) {
          var Qe = Ee[oM ? Ne : ++Be];
          if (!1 === Me(fe[Qe], Qe, fe)) break
        }
        return ee
      };

      function JM(ee, Me) {
        return ee && wM(ee, Me, UP)
      }

      function XM(ee, Me) {
        for (var Pe = 0, Be = (Me = qM(Me, ee) ? [Me] : CM(Me)).length; null != ee && Pe < Be;) ee = ee[jM(Me[Pe++])];
        return Pe && Pe == Be ? ee : void 0
      }

      function lM(ee, Me) {
        return null != ee && Me in Object(ee)
      }

      function GM(ee, Me, Pe, Be, fe) {
        return ee === Me || (null == ee || null == Me || !EP(ee) && !NP(Me) ? ee !== ee && Me !== Me : function(ee, Me, Pe, Be, fe, Ue) {
          var de = MP(ee),
            Ze = MP(Me),
            Ie = Ne,
            De = Ne;
          de || (Ie = (Ie = xM(ee)) == Ee ? ie : Ie);
          Ze || (De = (De = xM(Me)) == Ee ? ie : De);
          var be = Ie == ie && !Ye(ee),
            ve = De == ie && !Ye(Me),
            ne = Ie == De;
          if (ne && !be) return Ue || (Ue = new nM), de || gP(ee) ? WM(ee, Me, Pe, Be, fe, Ue) : function(ee, Me, Pe, Be, fe, Ee, Ne) {
            switch (Pe) {
              case re:
                if (ee.byteLength != Me.byteLength || ee.byteOffset != Me.byteOffset) return !1;
                ee = ee.buffer, Me = Me.buffer;
              case Se:
                return !(ee.byteLength != Me.byteLength || !Be(new PM(ee), new PM(Me)));
              case Qe:
              case Fe:
              case ke:
                return tM(+ee, +Me);
              case ge:
                return ee.name == Me.name && ee.message == Me.message;
              case me:
              case Re:
                return ee == Me + "";
              case Ke:
                var Ue = Te;
              case Oe:
                var ie = 2 & Ee;
                if (Ue || (Ue = He), ee.size != Me.size && !ie) return !1;
                var de = Ne.get(ee);
                if (de) return de == Me;
                Ee |= 1, Ne.set(ee, Me);
                var Ze = WM(Ue(ee), Ue(Me), Be, fe, Ee, Ne);
                return Ne.delete(ee), Ze;
              case ue:
                if (SM) return SM.call(ee) == SM.call(Me)
            }
            return !1
          }(ee, Me, Ie, Pe, Be, fe, Ue);
          if (!(2 & fe)) {
            var Ae = be && he.call(ee, "__wrapped__"),
              ae = ve && he.call(Me, "__wrapped__");
            if (Ae || ae) {
              var oe = Ae ? ee.value() : ee,
                we = ae ? Me.value() : Me;
              return Ue || (Ue = new nM), Pe(oe, we, Be, fe, Ue)
            }
          }
          if (!ne) return !1;
          return Ue || (Ue = new nM),
            function(ee, Me, Pe, Be, fe, Ee) {
              var Ne = 2 & fe,
                Qe = UP(ee),
                Fe = Qe.length,
                ge = UP(Me),
                Ue = ge.length;
              if (Fe != Ue && !Ne) return !1;
              var Ke = Fe;
              for (; Ke--;) {
                var ke = Qe[Ke];
                if (!(Ne ? ke in Me : he.call(Me, ke))) return !1
              }
              var ie = Ee.get(ee);
              if (ie && Ee.get(Me)) return ie == Me;
              var de = !0;
              Ee.set(ee, Me), Ee.set(Me, ee);
              var me = Ne;
              for (; ++Ke < Fe;) {
                var Oe = ee[ke = Qe[Ke]],
                  Re = Me[ke];
                if (Be) var ue = Ne ? Be(Re, Oe, ke, Me, ee, Ee) : Be(Oe, Re, ke, ee, Me, Ee);
                if (!(void 0 === ue ? Oe === Re || Pe(Oe, Re, Be, fe, Ee) : ue)) {
                  de = !1;
                  break
                }
                me || (me = "constructor" == ke)
              }
              if (de && !me) {
                var Ze = ee.constructor,
                  Se = Me.constructor;
                Ze == Se || !("constructor" in ee) || !("constructor" in Me) || "function" == typeof Ze && Ze instanceof Ze && "function" == typeof Se && Se instanceof Se || (de = !1)
              }
              return Ee.delete(ee), Ee.delete(Me), de
            }(ee, Me, Pe, Be, fe, Ue)
        }(ee, Me, GM, Pe, Be, fe))
      }

      function VM(ee) {
        return !(!EP(ee) || (Me = ee, je && je in Me)) && (BP(ee) || Ye(ee) ? eM : Ae).test(sM(ee));
        var Me
      }

      function yM(ee) {
        return "function" == typeof ee ? ee : null == ee ? KP : "object" == typeof ee ? MP(ee) ? function(ee, Me) {
          if (qM(ee) && zM(Me)) return pM(jM(ee), Me);
          return function(Pe) {
            var Be = function(ee, Me, Pe) {
              var Be = null == ee ? void 0 : XM(ee, Me);
              return void 0 === Be ? Pe : Be
            }(Pe, ee);
            return void 0 === Be && Be === Me ? function(ee, Me) {
              return null != ee && function(ee, Me, Pe) {
                Me = qM(Me, ee) ? [Me] : CM(Me);
                var Be, fe = -1,
                  Ee = Me.length;
                for (; ++fe < Ee;) {
                  var Ne = jM(Me[fe]);
                  if (!(Be = null != ee && Pe(ee, Ne))) break;
                  ee = ee[Ne]
                }
                if (Be) return Be;
                Ee = ee ? ee.length : 0;
                return !!Ee && fP(Ee) && HM(Ne, Ee) && (MP(ee) || eP(ee))
              }(ee, Me, lM)
            }(Pe, ee) : GM(Me, Be, void 0, 3)
          }
        }(ee[0], ee[1]) : function(ee) {
          var Me = function(ee) {
            var Me = UP(ee),
              Pe = Me.length;
            for (; Pe--;) {
              var Be = Me[Pe],
                fe = ee[Be];
              Me[Pe] = [Be, fe, zM(fe)]
            }
            return Me
          }(ee);
          if (1 == Me.length && Me[0][2]) return pM(Me[0][0], Me[0][1]);
          return function(Pe) {
            return Pe === ee || function(ee, Me, Pe, Be) {
              var fe = Pe.length,
                Ee = fe,
                Ne = !Be;
              if (null == ee) return !Ee;
              for (ee = Object(ee); fe--;) {
                var Qe = Pe[fe];
                if (Ne && Qe[2] ? Qe[1] !== ee[Qe[0]] : !(Qe[0] in ee)) return !1
              }
              for (; ++fe < Ee;) {
                var Fe = (Qe = Pe[fe])[0],
                  ge = ee[Fe],
                  Ue = Qe[1];
                if (Ne && Qe[2]) {
                  if (void 0 === ge && !(Fe in ee)) return !1
                } else {
                  var Ke = new nM;
                  if (Be) var ke = Be(ge, Ue, Fe, ee, Me, Ke);
                  if (!(void 0 === ke ? GM(Ue, ge, Be, 3, Ke) : ke)) return !1
                }
              }
              return !0
            }(Pe, ee, Me)
          }
        }(ee) : function(ee) {
          return qM(ee) ? (Me = jM(ee), function(ee) {
            return null == ee ? void 0 : ee[Me]
          }) : function(ee) {
            return function(Me) {
              return XM(Me, ee)
            }
          }(ee);
          var Me
        }(ee)
      }

      function LM(ee) {
        if (! function(ee) {
            var Me = ee && ee.constructor,
              Pe = "function" == typeof Me && Me.prototype || pe;
            return ee === Pe
          }(ee)) return QM(ee);
        var Me = [];
        for (var Pe in Object(ee)) he.call(ee, Pe) && "constructor" != Pe && Me.push(Pe);
        return Me
      }

      function CM(ee) {
        return MP(ee) ? ee : cM(ee)
      }

      function WM(ee, Me, Pe, Be, fe, Ee) {
        var Ne = 2 & fe,
          Qe = ee.length,
          Fe = Me.length;
        if (Qe != Fe && !(Ne && Fe > Qe)) return !1;
        var ge = Ee.get(ee);
        if (ge && Ee.get(Me)) return ge == Me;
        var Ue = -1,
          Ke = !0,
          ke = 1 & fe ? new vM : void 0;
        for (Ee.set(ee, Me), Ee.set(Me, ee); ++Ue < Qe;) {
          var ie = ee[Ue],
            de = Me[Ue];
          if (Be) var me = Ne ? Be(de, ie, Ue, Me, ee, Ee) : Be(ie, de, Ue, ee, Me, Ee);
          if (void 0 !== me) {
            if (me) continue;
            Ke = !1;
            break
          }
          if (ke) {
            if (!We(Me, (function(ee, Me) {
                if (!ke.has(Me) && (ie === ee || Pe(ie, ee, Be, fe, Ee))) return ke.add(Me)
              }))) {
              Ke = !1;
              break
            }
          } else if (ie !== de && !Pe(ie, de, Be, fe, Ee)) {
            Ke = !1;
            break
          }
        }
        return Ee.delete(ee), Ee.delete(Me), Ke
      }

      function YM(ee, Me) {
        var Pe = ee.__data__;
        return function(ee) {
          var Me = typeof ee;
          return "string" == Me || "number" == Me || "symbol" == Me || "boolean" == Me ? "__proto__" !== ee : null === ee
        }(Me) ? Pe["string" == typeof Me ? "string" : "hash"] : Pe.map
      }

      function TM(ee, Me) {
        var Pe = function(ee, Me) {
          return null == ee ? void 0 : ee[Me]
        }(ee, Me);
        return VM(Pe) ? Pe : void 0
      }
      var xM = function(ee) {
        return te.call(ee)
      };

      function HM(ee, Me) {
        return !!(Me = null == Me ? Be : Me) && ("number" == typeof ee || ae.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Me
      }

      function qM(ee, Me) {
        if (MP(ee)) return !1;
        var Pe = typeof ee;
        return !("number" != Pe && "symbol" != Pe && "boolean" != Pe && null != ee && !QP(ee)) || (De.test(ee) || !Ie.test(ee) || null != Me && ee in Object(Me))
      }

      function zM(ee) {
        return ee === ee && !EP(ee)
      }

      function pM(ee, Me) {
        return function(Pe) {
          return null != Pe && (Pe[ee] === Me && (void 0 !== Me || ee in Object(Pe)))
        }
      }(FM && xM(new FM(new ArrayBuffer(1))) != re || gM && xM(new gM) != Ke || UM && xM(UM.resolve()) != de || KM && xM(new KM) != Oe || kM && xM(new kM) != Ze) && (xM = function(ee) {
        var Me = te.call(ee),
          Pe = Me == ie ? ee.constructor : void 0,
          Be = Pe ? sM(Pe) : void 0;
        if (Be) switch (Be) {
          case dM:
            return re;
          case mM:
            return Ke;
          case OM:
            return de;
          case RM:
            return Oe;
          case uM:
            return Ze
        }
        return Me
      });
      var cM = hM((function(ee) {
        var Me;
        ee = null == (Me = ee) ? "" : function(ee) {
          if ("string" == typeof ee) return ee;
          if (QP(ee)) return rM ? rM.call(ee) : "";
          var Me = ee + "";
          return "0" == Me && 1 / ee == -1 / 0 ? "-0" : Me
        }(Me);
        var Pe = [];
        return be.test(ee) && Pe.push(""), ee.replace(ve, (function(ee, Me, Be, fe) {
          Pe.push(Be ? fe.replace(ne, "$1") : Me || ee)
        })), Pe
      }));

      function jM(ee) {
        if ("string" == typeof ee || QP(ee)) return ee;
        var Me = ee + "";
        return "0" == Me && 1 / ee == -1 / 0 ? "-0" : Me
      }

      function sM(ee) {
        if (null != ee) {
          try {
            return se.call(ee)
          } catch (Me) {}
          try {
            return ee + ""
          } catch (Me) {}
        }
        return ""
      }

      function hM(ee, Me) {
        if ("function" != typeof ee || Me && "function" != typeof Me) throw new TypeError("Expected a function");
        var Pe = function() {
          var Be = arguments,
            fe = Me ? Me.apply(this, Be) : Be[0],
            Ee = Pe.cache;
          if (Ee.has(fe)) return Ee.get(fe);
          var Ne = ee.apply(this, Be);
          return Pe.cache = Ee.set(fe, Ne), Ne
        };
        return Pe.cache = new(hM.Cache || bM), Pe
      }

      function tM(ee, Me) {
        return ee === Me || ee !== ee && Me !== Me
      }

      function eP(ee) {
        return function(ee) {
          return NP(ee) && PP(ee)
        }(ee) && he.call(ee, "callee") && (!EM.call(ee, "callee") || te.call(ee) == Ee)
      }
      hM.Cache = bM;
      var MP = Array.isArray;

      function PP(ee) {
        return null != ee && fP(ee.length) && !BP(ee)
      }

      function BP(ee) {
        var Me = EP(ee) ? te.call(ee) : "";
        return Me == Ue || "[object GeneratorFunction]" == Me
      }

      function fP(ee) {
        return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= Be
      }

      function EP(ee) {
        var Me = typeof ee;
        return !!ee && ("object" == Me || "function" == Me)
      }

      function NP(ee) {
        return !!ee && "object" == typeof ee
      }

      function QP(ee) {
        return "symbol" == typeof ee || NP(ee) && te.call(ee) == ue
      }
      var FP, gP = Le ? (FP = Le, function(ee) {
        return FP(ee)
      }) : function(ee) {
        return NP(ee) && fP(ee.length) && !!oe[te.call(ee)]
      };

      function UP(ee) {
        return PP(ee) ? AM(ee) : LM(ee)
      }

      function KP(ee) {
        return ee
      }
      ee.exports = function(ee, Me, Pe) {
        var Be, fe = MP(ee) || gP(ee);
        if (Me = yM(Me), null == Pe)
          if (fe || EP(ee)) {
            var Ee = ee.constructor;
            Pe = fe ? MP(ee) ? new Ee : [] : BP(Ee) ? EP(Be = BM(ee)) ? fM(Be) : {} : {}
          } else Pe = {};
        return (fe ? Ce : JM)(ee, (function(ee, Be, fe) {
          return Me(Pe, ee, Be, fe)
        })), Pe
      }
    }(LE, LE.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      i: CE
    } = Be
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);