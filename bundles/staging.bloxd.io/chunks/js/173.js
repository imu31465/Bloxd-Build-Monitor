export const id = 173;
export const ids = [173];
export const modules = {
  8746: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => qa,
      g: () => Zj,
      h: () => fR,
      i: () => Ej
    });
    var le = {};
    je.r(le), je.d(le, {
      d: () => Cl,
      j: () => Hl,
      g: () => Il,
      m: () => gl,
      q: () => Fl,
      t: () => rM,
      z: () => Ll,
      x: () => Tl,
      A: () => iM,
      B: () => lM,
      E: () => KM,
      G: () => tl,
      H: () => Bl,
      L: () => aM,
      N: () => YM,
      P: () => oM,
      V: () => zl,
      S: () => Jl,
      Y: () => nM,
      _: () => RM
    });
    var Me = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function ae(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }
    var Re, ne = {
      exports: {}
    };
    var Ye, re, oe = (Re || (Re = 1, function(ee) {
        var Qe = Object.prototype.hasOwnProperty,
          je = "~";

        function le() {}

        function Me(ee, Qe, je) {
          this.pK = ee, this.context = Qe, this.once = je || !1
        }

        function ae(ee, Qe, le, ae, Re) {
          if ("function" !== typeof le) throw new TypeError("The listener must be a function");
          var ne = new Me(le, ae || ee, Re),
            Ye = je ? je + Qe : Qe;
          return ee._events[Ye] ? ee._events[Ye].pK ? ee._events[Ye] = [ee._events[Ye], ne] : ee._events[Ye].push(ne) : (ee._events[Ye] = ne, ee._eventsCount++), ee
        }

        function Re(ee, Qe) {
          0 === --ee._eventsCount ? ee._events = new le : delete ee._events[Qe]
        }

        function ne() {
          this._events = new le, this._eventsCount = 0
        }
        Object.create && (le.prototype = Object.create(null), (new le).__proto__ || (je = !1)), ne.prototype.eventNames = function() {
          var ee, le, Me = [];
          if (0 === this._eventsCount) return Me;
          for (le in ee = this._events) Qe.call(ee, le) && Me.push(je ? le.slice(1) : le);
          return Object.getOwnPropertySymbols ? Me.concat(Object.getOwnPropertySymbols(ee)) : Me
        }, ne.prototype.listeners = function(ee) {
          var Qe = je ? je + ee : ee,
            le = this._events[Qe];
          if (!le) return [];
          if (le.pK) return [le.pK];
          for (var Me = 0, ae = le.length, Re = new Array(ae); Me < ae; Me++) Re[Me] = le[Me].pK;
          return Re
        }, ne.prototype.listenerCount = function(ee) {
          var Qe = je ? je + ee : ee,
            le = this._events[Qe];
          return le ? le.pK ? 1 : le.length : 0
        }, ne.prototype.emit = function(ee, Qe, le, Me, ae, Re) {
          var ne = je ? je + ee : ee;
          if (!this._events[ne]) return !1;
          var Ye, re, oe = this._events[ne],
            Ke = arguments.length;
          if (oe.pK) {
            switch (oe.once && this.removeListener(ee, oe.pK, void 0, !0), Ke) {
              case 1:
                return oe.pK.call(oe.context), !0;
              case 2:
                return oe.pK.call(oe.context, Qe), !0;
              case 3:
                return oe.pK.call(oe.context, Qe, le), !0;
              case 4:
                return oe.pK.call(oe.context, Qe, le, Me), !0;
              case 5:
                return oe.pK.call(oe.context, Qe, le, Me, ae), !0;
              case 6:
                return oe.pK.call(oe.context, Qe, le, Me, ae, Re), !0
            }
            for (re = 1, Ye = new Array(Ke - 1); re < Ke; re++) Ye[re - 1] = arguments[re];
            oe.pK.apply(oe.context, Ye)
          } else {
            var ie, Ae = oe.length;
            for (re = 0; re < Ae; re++) switch (oe[re].once && this.removeListener(ee, oe[re].pK, void 0, !0), Ke) {
              case 1:
                oe[re].pK.call(oe[re].context);
                break;
              case 2:
                oe[re].pK.call(oe[re].context, Qe);
                break;
              case 3:
                oe[re].pK.call(oe[re].context, Qe, le);
                break;
              case 4:
                oe[re].pK.call(oe[re].context, Qe, le, Me);
                break;
              default:
                if (!Ye)
                  for (ie = 1, Ye = new Array(Ke - 1); ie < Ke; ie++) Ye[ie - 1] = arguments[ie];
                oe[re].pK.apply(oe[re].context, Ye)
            }
          }
          return !0
        }, ne.prototype.on = function(ee, Qe, je) {
          return ae(this, ee, Qe, je, !1)
        }, ne.prototype.once = function(ee, Qe, je) {
          return ae(this, ee, Qe, je, !0)
        }, ne.prototype.removeListener = function(ee, Qe, le, Me) {
          var ae = je ? je + ee : ee;
          if (!this._events[ae]) return this;
          if (!Qe) return Re(this, ae), this;
          var ne = this._events[ae];
          if (ne.pK) ne.pK !== Qe || Me && !ne.once || le && ne.context !== le || Re(this, ae);
          else {
            for (var Ye = 0, re = [], oe = ne.length; Ye < oe; Ye++)(ne[Ye].pK !== Qe || Me && !ne[Ye].once || le && ne[Ye].context !== le) && re.push(ne[Ye]);
            re.length ? this._events[ae] = 1 === re.length ? re[0] : re : Re(this, ae)
          }
          return this
        }, ne.prototype.ZN = function(ee) {
          var Qe;
          return ee ? (Qe = je ? je + ee : ee, this._events[Qe] && Re(this, Qe)) : (this._events = new le, this._eventsCount = 0), this
        }, ne.prototype.off = ne.prototype.removeListener, ne.prototype.addListener = ne.prototype.on, ne.prefixed = je, ne.EventEmitter = ne, ee.exports = ne
      }(ne)), ne.exports),
      Ke = ae(oe);
    ! function(ee) {
      ee.assertEqual = ee => ee, ee.assertIs = function(ee) {}, ee.assertNever = function(ee) {
        throw new Error
      }, ee.arrayToEnum = ee => {
        const Qe = {};
        for (const je of ee) Qe[je] = je;
        return Qe
      }, ee.getValidEnumValues = Qe => {
        const je = ee.objectKeys(Qe).filter((ee => "number" !== typeof Qe[Qe[ee]])),
          le = {};
        for (const ee of je) le[ee] = Qe[ee];
        return ee.objectValues(le)
      }, ee.objectValues = Qe => ee.objectKeys(Qe).map((function(ee) {
        return Qe[ee]
      })), ee.objectKeys = "function" === typeof Object.keys ? ee => Object.keys(ee) : ee => {
        const Qe = [];
        for (const je in ee) Object.prototype.hasOwnProperty.call(ee, je) && Qe.push(je);
        return Qe
      }, ee.find = (ee, Qe) => {
        for (const je of ee)
          if (Qe(je)) return je
      }, ee.isInteger = "function" === typeof Number.isInteger ? ee => Number.isInteger(ee) : ee => "number" === typeof ee && isFinite(ee) && Math.floor(ee) === ee, ee.joinValues = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ee.map((ee => "string" === typeof ee ? `'${ee}'` : ee)).join(Qe)
      }, ee.jsonStringifyReplacer = (ee, Qe) => "bigint" === typeof Qe ? Qe.toString() : Qe
    }(Ye || (Ye = {})),
    function(ee) {
      ee.mergeShapes = (ee, Qe) => ({
        ...ee,
        ...Qe
      })
    }(re || (re = {}));
    const ie = Ye.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Ae = ee => {
        switch (typeof ee) {
          case "undefined":
            return ie.undefined;
          case "string":
            return ie.string;
          case "number":
            return isNaN(ee) ? ie.nan : ie.number;
          case "boolean":
            return ie.boolean;
          case "function":
            return ie.function;
          case "bigint":
            return ie.bigint;
          case "symbol":
            return ie.symbol;
          case "object":
            return Array.isArray(ee) ? ie.array : null === ee ? ie.null : ee.then && "function" === typeof ee.then && ee.catch && "function" === typeof ee.catch ? ie.promise : "undefined" !== typeof Map && ee instanceof Map ? ie.map : "undefined" !== typeof Set && ee instanceof Set ? ie.set : "undefined" !== typeof Date && ee instanceof Date ? ie.date : ie.object;
          default:
            return ie.unknown
        }
      },
      we = Ye.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class fe extends Error {
      constructor(ee) {
        var Qe;
        super(), Qe = this, this.issues = [], this.addIssue = ee => {
          this.issues = [...this.issues, ee]
        }, this.addIssues = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Qe.issues = [...Qe.issues, ...ee]
        };
        const je = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, je) : this.__proto__ = je, this.name = "ZodError", this.issues = ee
      }
      get errors() {
        return this.issues
      }
      format(ee) {
        const Qe = ee || function(ee) {
            return ee.message
          },
          je = {
            _errors: []
          },
          le = ee => {
            for (const Me of ee.issues)
              if ("invalid_union" === Me.code) Me.unionErrors.map(le);
              else if ("invalid_return_type" === Me.code) le(Me.returnTypeError);
            else if ("invalid_arguments" === Me.code) le(Me.argumentsError);
            else if (0 === Me.path.length) je._errors.push(Qe(Me));
            else {
              let ee = je,
                le = 0;
              for (; le < Me.path.length;) {
                const je = Me.path[le];
                le === Me.path.length - 1 ? (ee[je] = ee[je] || {
                  _errors: []
                }, ee[je]._errors.push(Qe(Me))) : ee[je] = ee[je] || {
                  _errors: []
                }, ee = ee[je], le++
              }
            }
          };
        return le(this), je
      }
      static assert(ee) {
        if (!(ee instanceof fe)) throw new Error(`Not a ZodError: ${ee}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Ye.jsonStringifyReplacer, 2)
      }
      get LK() {
        return 0 === this.issues.length
      }
      flatten() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ee => ee.message;
        const Qe = {},
          je = [];
        for (const le of this.issues) le.path.length > 0 ? (Qe[le.path[0]] = Qe[le.path[0]] || [], Qe[le.path[0]].push(ee(le))) : je.push(ee(le));
        return {
          formErrors: je,
          fieldErrors: Qe
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    fe.create = ee => new fe(ee);
    const Ne = (ee, Qe) => {
      let je;
      switch (ee.code) {
        case we.invalid_type:
          je = ee.received === ie.undefined ? "Required" : `Expected ${ee.expected}, received ${ee.received}`;
          break;
        case we.invalid_literal:
          je = `Invalid literal value, expected ${JSON.stringify(ee.expected,Ye.jsonStringifyReplacer)}`;
          break;
        case we.unrecognized_keys:
          je = `Unrecognized key(s) in object: ${Ye.joinValues(ee.keys,", ")}`;
          break;
        case we.invalid_union:
          je = "Invalid input";
          break;
        case we.invalid_union_discriminator:
          je = `Invalid discriminator value. Expected ${Ye.joinValues(ee.options)}`;
          break;
        case we.invalid_enum_value:
          je = `Invalid enum value. Expected ${Ye.joinValues(ee.options)}, received '${ee.received}'`;
          break;
        case we.invalid_arguments:
          je = "Invalid function arguments";
          break;
        case we.invalid_return_type:
          je = "Invalid function return type";
          break;
        case we.invalid_date:
          je = "Invalid date";
          break;
        case we.invalid_string:
          "object" === typeof ee.validation ? "includes" in ee.validation ? (je = `Invalid input: must include "${ee.validation.includes}"`, "number" === typeof ee.validation.position && (je = `${je} at one or more positions greater than or equal to ${ee.validation.position}`)) : "startsWith" in ee.validation ? je = `Invalid input: must start with "${ee.validation.startsWith}"` : "endsWith" in ee.validation ? je = `Invalid input: must end with "${ee.validation.endsWith}"` : Ye.assertNever(ee.validation) : je = "regex" !== ee.validation ? `Invalid ${ee.validation}` : "Invalid";
          break;
        case we.too_small:
          je = "array" === ee.type ? `Array must contain ${ee.exact?"exactly":ee.inclusive?"at least":"more than"} ${ee.minimum} element(s)` : "string" === ee.type ? `String must contain ${ee.exact?"exactly":ee.inclusive?"at least":"over"} ${ee.minimum} character(s)` : "number" === ee.type ? `Number must be ${ee.exact?"exactly equal to ":ee.inclusive?"greater than or equal to ":"greater than "}${ee.minimum}` : "date" === ee.type ? `Date must be ${ee.exact?"exactly equal to ":ee.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ee.minimum))}` : "Invalid input";
          break;
        case we.too_big:
          je = "array" === ee.type ? `Array must contain ${ee.exact?"exactly":ee.inclusive?"at most":"less than"} ${ee.maximum} element(s)` : "string" === ee.type ? `String must contain ${ee.exact?"exactly":ee.inclusive?"at most":"under"} ${ee.maximum} character(s)` : "number" === ee.type ? `Number must be ${ee.exact?"exactly":ee.inclusive?"less than or equal to":"less than"} ${ee.maximum}` : "bigint" === ee.type ? `BigInt must be ${ee.exact?"exactly":ee.inclusive?"less than or equal to":"less than"} ${ee.maximum}` : "date" === ee.type ? `Date must be ${ee.exact?"exactly":ee.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ee.maximum))}` : "Invalid input";
          break;
        case we.custom:
          je = "Invalid input";
          break;
        case we.invalid_intersection_types:
          je = "Intersection results could not be merged";
          break;
        case we.not_multiple_of:
          je = `Number must be a multiple of ${ee.multipleOf}`;
          break;
        case we.not_finite:
          je = "Number must be finite";
          break;
        default:
          je = Qe.defaultError, Ye.assertNever(ee)
      }
      return {
        message: je
      }
    };
    let Pe = Ne;

    function me() {
      return Pe
    }
    const pe = ee => {
      const {
        data: Qe,
        path: je,
        errorMaps: le,
        issueData: Me
      } = ee, ae = [...je, ...Me.path || []], Re = {
        ...Me,
        path: ae
      };
      if (void 0 !== Me.message) return {
        ...Me,
        path: ae,
        message: Me.message
      };
      let ne = "";
      const Ye = le.filter((ee => !!ee)).slice().reverse();
      for (const re of Ye) ne = re(Re, {
        data: Qe,
        defaultError: ne
      }).message;
      return {
        ...Me,
        path: ae,
        message: ne
      }
    };

    function ce(ee, Qe) {
      const je = me(),
        le = pe({
          issueData: Qe,
          data: ee.data,
          path: ee.path,
          errorMaps: [ee.common.contextualErrorMap, ee.schemaErrorMap, je, je === Ne ? void 0 : Ne].filter((ee => !!ee))
        });
      ee.common.issues.push(le)
    }
    class ve {
      constructor() {
        this.value = "valid"
      }
      Rf() {
        "valid" === this.value && (this.value = "Rf")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ee, Qe) {
        const je = [];
        for (const le of Qe) {
          if ("aborted" === le.status) return Se;
          "Rf" === le.status && ee.Rf(), je.push(le.value)
        }
        return {
          status: ee.value,
          value: je
        }
      }
      static async mergeObjectAsync(ee, Qe) {
        const je = [];
        for (const le of Qe) {
          const ee = await le.key,
            Qe = await le.value;
          je.push({
            key: ee,
            value: Qe
          })
        }
        return ve.mergeObjectSync(ee, je)
      }
      static mergeObjectSync(ee, Qe) {
        const je = {};
        for (const le of Qe) {
          const {
            key: Qe,
            value: Me
          } = le;
          if ("aborted" === Qe.status) return Se;
          if ("aborted" === Me.status) return Se;
          "Rf" === Qe.status && ee.Rf(), "Rf" === Me.status && ee.Rf(), "__proto__" === Qe.value || "undefined" === typeof Me.value && !le.alwaysSet || (je[Qe.value] = Me.value)
        }
        return {
          status: ee.value,
          value: je
        }
      }
    }
    const Se = Object.freeze({
        status: "aborted"
      }),
      he = ee => ({
        status: "Rf",
        value: ee
      }),
      Ge = ee => ({
        status: "valid",
        value: ee
      }),
      Fe = ee => "aborted" === ee.status,
      ge = ee => "Rf" === ee.status,
      te = ee => "valid" === ee.status,
      Be = ee => "undefined" !== typeof Promise && ee instanceof Promise;

    function ze(ee, Qe, je, le) {
      if ("function" === typeof Qe ? ee !== Qe || !le : !Qe.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Qe.get(ee)
    }

    function Le(ee, Qe, je, le, Me) {
      if ("function" === typeof Qe ? ee !== Qe || !Me : !Qe.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Qe.set(ee, je), je
    }
    var Te, Ue, qe;
    "function" === typeof SuppressedError && SuppressedError,
      function(ee) {
        ee.errToObj = ee => "string" === typeof ee ? {
          message: ee
        } : ee || {}, ee.toString = ee => "string" === typeof ee ? ee : null === ee || void 0 === ee ? void 0 : ee.message
      }(Te || (Te = {}));
    class Je {
      constructor(ee, Qe, je, le) {
        this._cachedPath = [], this.parent = ee, this.data = Qe, this._path = je, this._key = le
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const We = (ee, Qe) => {
      if (te(Qe)) return {
        success: !0,
        data: Qe.value
      };
      if (!ee.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Qe = new fe(ee.common.issues);
          return this._error = Qe, this._error
        }
      }
    };

    function Ce(ee) {
      if (!ee) return {};
      const {
        errorMap: Qe,
        invalid_type_error: je,
        required_error: le,
        description: Me
      } = ee;
      if (Qe && (je || le)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Qe) return {
        errorMap: Qe,
        description: Me
      };
      return {
        errorMap: (Qe, Me) => {
          var ae, Re;
          const {
            message: ne
          } = ee;
          return "invalid_enum_value" === Qe.code ? {
            message: null !== ne && void 0 !== ne ? ne : Me.defaultError
          } : "undefined" === typeof Me.data ? {
            message: null !== (ae = null !== ne && void 0 !== ne ? ne : le) && void 0 !== ae ? ae : Me.defaultError
          } : "invalid_type" !== Qe.code ? {
            message: Me.defaultError
          } : {
            message: null !== (Re = null !== ne && void 0 !== ne ? ne : je) && void 0 !== Re ? Re : Me.defaultError
          }
        },
        description: Me
      }
    }
    class ye {
      constructor(ee) {
        this.spa = this.safeParseAsync, this._def = ee, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ee) {
        return Ae(ee.data)
      }
      _getOrReturnCtx(ee, Qe) {
        return Qe || {
          common: ee.parent.common,
          data: ee.data,
          parsedType: Ae(ee.data),
          schemaErrorMap: this._def.errorMap,
          path: ee.path,
          parent: ee.parent
        }
      }
      _processInputParams(ee) {
        return {
          status: new ve,
          ctx: {
            common: ee.parent.common,
            data: ee.data,
            parsedType: Ae(ee.data),
            schemaErrorMap: this._def.errorMap,
            path: ee.path,
            parent: ee.parent
          }
        }
      }
      _parseSync(ee) {
        const Qe = this._parse(ee);
        if (Be(Qe)) throw new Error("Synchronous parse encountered promise.");
        return Qe
      }
      _parseAsync(ee) {
        const Qe = this._parse(ee);
        return Promise.resolve(Qe)
      }
      parse(ee, Qe) {
        const je = this.safeParse(ee, Qe);
        if (je.success) return je.data;
        throw je.error
      }
      safeParse(ee, Qe) {
        var je;
        const le = {
            common: {
              issues: [],
              async: null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.async) && void 0 !== je && je,
              contextualErrorMap: null === Qe || void 0 === Qe ? void 0 : Qe.errorMap
            },
            path: (null === Qe || void 0 === Qe ? void 0 : Qe.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ee,
            parsedType: Ae(ee)
          },
          Me = this._parseSync({
            data: ee,
            path: le.path,
            parent: le
          });
        return We(le, Me)
      }
      async parseAsync(ee, Qe) {
        const je = await this.safeParseAsync(ee, Qe);
        if (je.success) return je.data;
        throw je.error
      }
      async safeParseAsync(ee, Qe) {
        const je = {
            common: {
              issues: [],
              contextualErrorMap: null === Qe || void 0 === Qe ? void 0 : Qe.errorMap,
              async: !0
            },
            path: (null === Qe || void 0 === Qe ? void 0 : Qe.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ee,
            parsedType: Ae(ee)
          },
          le = this._parse({
            data: ee,
            path: je.path,
            parent: je
          }),
          Me = await (Be(le) ? le : Promise.resolve(le));
        return We(je, Me)
      }
      refine(ee, Qe) {
        const je = ee => "string" === typeof Qe || "undefined" === typeof Qe ? {
          message: Qe
        } : "function" === typeof Qe ? Qe(ee) : Qe;
        return this._refinement(((Qe, le) => {
          const Me = ee(Qe),
            ae = () => le.addIssue({
              code: we.custom,
              ...je(Qe)
            });
          return "undefined" !== typeof Promise && Me instanceof Promise ? Me.then((ee => !!ee || (ae(), !1))) : !!Me || (ae(), !1)
        }))
      }
      refinement(ee, Qe) {
        return this._refinement(((je, le) => !!ee(je) || (le.addIssue("function" === typeof Qe ? Qe(je, le) : Qe), !1)))
      }
      _refinement(ee) {
        return new JQ({
          schema: this,
          typeName: xQ.ZodEffects,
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
        return WQ.create(this, this._def)
      }
      nullable() {
        return CQ.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return fQ.create(this, this._def)
      }
      promise() {
        return qQ.create(this, this._def)
      }
      or(ee) {
        return mQ.create([this, ee], this._def)
      }
      and(ee) {
        return SQ.create(this, ee, this._def)
      }
      transform(ee) {
        return new JQ({
          ...Ce(this._def),
          schema: this,
          typeName: xQ.ZodEffects,
          effect: {
            type: "transform",
            transform: ee
          }
        })
      }
      default (ee) {
        const Qe = "function" === typeof ee ? ee : () => ee;
        return new yQ({
          ...Ce(this._def),
          innerType: this,
          defaultValue: Qe,
          typeName: xQ.ZodDefault
        })
      }
      brand() {
        return new bQ({
          typeName: xQ.ZodBranded,
          type: this,
          ...Ce(this._def)
        })
      } catch (ee) {
        const Qe = "function" === typeof ee ? ee : () => ee;
        return new IQ({
          ...Ce(this._def),
          innerType: this,
          catchValue: Qe,
          typeName: xQ.ZodCatch
        })
      }
      describe(ee) {
        return new(0, this.constructor)({
          ...this._def,
          description: ee
        })
      }
      pipe(ee) {
        return dQ.create(this, ee)
      }
      readonly() {
        return kQ.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Ie = /^c[^\s-]{8,}$/i,
      He = /^[0-9a-z]+$/,
      se = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      be = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      de = /^[a-z0-9_-]{21}$/i,
      ke = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Oe = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Xe;
    const xe = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Ee = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Ve = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      ue = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Ze = new RegExp(`^${ue}$`);

    function De(ee) {
      let Qe = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ee.precision ? Qe = `${Qe}\\.\\d{${ee.precision}}` : null == ee.precision && (Qe = `${Qe}(\\.\\d+)?`), Qe
    }

    function eQ(ee) {
      let Qe = `${ue}T${De(ee)}`;
      const je = [];
      return je.push(ee.local ? "Z?" : "Z"), ee.offset && je.push("([+-]\\d{2}:?\\d{2})"), Qe = `${Qe}(${je.join("|")})`, new RegExp(`^${Qe}$`)
    }

    function QQ(ee, Qe) {
      return !("v4" !== Qe && Qe || !xe.test(ee)) || !("v6" !== Qe && Qe || !Ee.test(ee))
    }
    class jQ extends ye {
      _parse(ee) {
        this._def.coerce && (ee.data = String(ee.data));
        if (this._getType(ee) !== ie.string) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.string,
            received: Qe.parsedType
          }), Se
        }
        const Qe = new ve;
        let je;
        for (const Me of this._def.checks)
          if ("min" === Me.kind) ee.data.length < Me.value && (je = this._getOrReturnCtx(ee, je), ce(je, {
            code: we.too_small,
            minimum: Me.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Me.message
          }), Qe.Rf());
          else if ("max" === Me.kind) ee.data.length > Me.value && (je = this._getOrReturnCtx(ee, je), ce(je, {
          code: we.too_big,
          maximum: Me.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Me.message
        }), Qe.Rf());
        else if ("length" === Me.kind) {
          const le = ee.data.length > Me.value,
            ae = ee.data.length < Me.value;
          (le || ae) && (je = this._getOrReturnCtx(ee, je), le ? ce(je, {
            code: we.too_big,
            maximum: Me.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Me.message
          }) : ae && ce(je, {
            code: we.too_small,
            minimum: Me.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Me.message
          }), Qe.Rf())
        } else if ("email" === Me.kind) Oe.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "email",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("emoji" === Me.kind) Xe || (Xe = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Xe.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "emoji",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("uuid" === Me.kind) be.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "uuid",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("nanoid" === Me.kind) de.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "nanoid",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("cuid" === Me.kind) Ie.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "cuid",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("cuid2" === Me.kind) He.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "cuid2",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("ulid" === Me.kind) se.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "ulid",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf());
        else if ("url" === Me.kind) try {
          new URL(ee.data)
        } catch (le) {
          je = this._getOrReturnCtx(ee, je), ce(je, {
            validation: "url",
            code: we.invalid_string,
            message: Me.message
          }), Qe.Rf()
        } else if ("regex" === Me.kind) {
          Me.regex.lastIndex = 0;
          Me.regex.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
            validation: "regex",
            code: we.invalid_string,
            message: Me.message
          }), Qe.Rf())
        } else if ("trim" === Me.kind) ee.data = ee.data.trim();
        else if ("includes" === Me.kind) ee.data.includes(Me.value, Me.position) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          code: we.invalid_string,
          validation: {
            includes: Me.value,
            position: Me.position
          },
          message: Me.message
        }), Qe.Rf());
        else if ("toLowerCase" === Me.kind) ee.data = ee.data.toLowerCase();
        else if ("toUpperCase" === Me.kind) ee.data = ee.data.toUpperCase();
        else if ("startsWith" === Me.kind) ee.data.startsWith(Me.value) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          code: we.invalid_string,
          validation: {
            startsWith: Me.value
          },
          message: Me.message
        }), Qe.Rf());
        else if ("endsWith" === Me.kind) ee.data.endsWith(Me.value) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          code: we.invalid_string,
          validation: {
            endsWith: Me.value
          },
          message: Me.message
        }), Qe.Rf());
        else if ("datetime" === Me.kind) {
          eQ(Me).test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
            code: we.invalid_string,
            validation: "datetime",
            message: Me.message
          }), Qe.Rf())
        } else if ("date" === Me.kind) {
          Ze.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
            code: we.invalid_string,
            validation: "date",
            message: Me.message
          }), Qe.Rf())
        } else if ("time" === Me.kind) {
          new RegExp(`^${De(Me)}$`).test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
            code: we.invalid_string,
            validation: "time",
            message: Me.message
          }), Qe.Rf())
        } else "duration" === Me.kind ? ke.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "duration",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf()) : "ip" === Me.kind ? QQ(ee.data, Me.version) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "ip",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf()) : "base64" === Me.kind ? Ve.test(ee.data) || (je = this._getOrReturnCtx(ee, je), ce(je, {
          validation: "base64",
          code: we.invalid_string,
          message: Me.message
        }), Qe.Rf()) : Ye.assertNever(Me);
        return {
          status: Qe.value,
          value: ee.data
        }
      }
      _regex(ee, Qe, je) {
        return this.refinement((Qe => ee.test(Qe)), {
          validation: Qe,
          code: we.invalid_string,
          ...Te.errToObj(je)
        })
      }
      _addCheck(ee) {
        return new jQ({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      email(ee) {
        return this._addCheck({
          kind: "email",
          ...Te.errToObj(ee)
        })
      }
      url(ee) {
        return this._addCheck({
          kind: "url",
          ...Te.errToObj(ee)
        })
      }
      emoji(ee) {
        return this._addCheck({
          kind: "emoji",
          ...Te.errToObj(ee)
        })
      }
      uuid(ee) {
        return this._addCheck({
          kind: "uuid",
          ...Te.errToObj(ee)
        })
      }
      nanoid(ee) {
        return this._addCheck({
          kind: "nanoid",
          ...Te.errToObj(ee)
        })
      }
      cuid(ee) {
        return this._addCheck({
          kind: "cuid",
          ...Te.errToObj(ee)
        })
      }
      cuid2(ee) {
        return this._addCheck({
          kind: "cuid2",
          ...Te.errToObj(ee)
        })
      }
      ulid(ee) {
        return this._addCheck({
          kind: "ulid",
          ...Te.errToObj(ee)
        })
      }
      base64(ee) {
        return this._addCheck({
          kind: "base64",
          ...Te.errToObj(ee)
        })
      }
      ip(ee) {
        return this._addCheck({
          kind: "ip",
          ...Te.errToObj(ee)
        })
      }
      datetime(ee) {
        var Qe, je;
        return "string" === typeof ee ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ee
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ee || void 0 === ee ? void 0 : ee.precision) ? null : null === ee || void 0 === ee ? void 0 : ee.precision,
          offset: null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.offset) && void 0 !== Qe && Qe,
          local: null !== (je = null === ee || void 0 === ee ? void 0 : ee.local) && void 0 !== je && je,
          ...Te.errToObj(null === ee || void 0 === ee ? void 0 : ee.message)
        })
      }
      date(ee) {
        return this._addCheck({
          kind: "date",
          message: ee
        })
      }
      time(ee) {
        return "string" === typeof ee ? this._addCheck({
          kind: "time",
          precision: null,
          message: ee
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ee || void 0 === ee ? void 0 : ee.precision) ? null : null === ee || void 0 === ee ? void 0 : ee.precision,
          ...Te.errToObj(null === ee || void 0 === ee ? void 0 : ee.message)
        })
      }
      duration(ee) {
        return this._addCheck({
          kind: "duration",
          ...Te.errToObj(ee)
        })
      }
      regex(ee, Qe) {
        return this._addCheck({
          kind: "regex",
          regex: ee,
          ...Te.errToObj(Qe)
        })
      }
      includes(ee, Qe) {
        return this._addCheck({
          kind: "includes",
          value: ee,
          position: null === Qe || void 0 === Qe ? void 0 : Qe.position,
          ...Te.errToObj(null === Qe || void 0 === Qe ? void 0 : Qe.message)
        })
      }
      startsWith(ee, Qe) {
        return this._addCheck({
          kind: "startsWith",
          value: ee,
          ...Te.errToObj(Qe)
        })
      }
      endsWith(ee, Qe) {
        return this._addCheck({
          kind: "endsWith",
          value: ee,
          ...Te.errToObj(Qe)
        })
      }
      min(ee, Qe) {
        return this._addCheck({
          kind: "min",
          value: ee,
          ...Te.errToObj(Qe)
        })
      }
      max(ee, Qe) {
        return this._addCheck({
          kind: "max",
          value: ee,
          ...Te.errToObj(Qe)
        })
      }
      length(ee, Qe) {
        return this._addCheck({
          kind: "length",
          value: ee,
          ...Te.errToObj(Qe)
        })
      }
      nonempty(ee) {
        return this.min(1, Te.errToObj(ee))
      }
      trim() {
        return new jQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new jQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new jQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ee => "datetime" === ee.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ee => "date" === ee.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ee => "time" === ee.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ee => "duration" === ee.kind))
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
      get isNANOID() {
        return !!this._def.checks.find((ee => "nanoid" === ee.kind))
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
      get isBase64() {
        return !!this._def.checks.find((ee => "base64" === ee.kind))
      }
      get minLength() {
        let ee = null;
        for (const Qe of this._def.checks) "min" === Qe.kind && (null === ee || Qe.value > ee) && (ee = Qe.value);
        return ee
      }
      get maxLength() {
        let ee = null;
        for (const Qe of this._def.checks) "max" === Qe.kind && (null === ee || Qe.value < ee) && (ee = Qe.value);
        return ee
      }
    }

    function lQ(ee, Qe) {
      const je = (ee.toString().split(".")[1] || "").length,
        le = (Qe.toString().split(".")[1] || "").length,
        Me = je > le ? je : le;
      return parseInt(ee.toFixed(Me).replace(".", "")) % parseInt(Qe.toFixed(Me).replace(".", "")) / Math.pow(10, Me)
    }
    jQ.create = ee => {
      var Qe;
      return new jQ({
        checks: [],
        typeName: xQ.ZodString,
        coerce: null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.coerce) && void 0 !== Qe && Qe,
        ...Ce(ee)
      })
    };
    class MQ extends ye {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ee) {
        this._def.coerce && (ee.data = Number(ee.data));
        if (this._getType(ee) !== ie.number) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.number,
            received: Qe.parsedType
          }), Se
        }
        let Qe;
        const je = new ve;
        for (const le of this._def.checks)
          if ("int" === le.kind) Ye.isInteger(ee.data) || (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
            code: we.invalid_type,
            expected: "integer",
            received: "float",
            message: le.message
          }), je.Rf());
          else if ("min" === le.kind) {
          (le.inclusive ? ee.data < le.value : ee.data <= le.value) && (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
            code: we.too_small,
            minimum: le.value,
            type: "number",
            inclusive: le.inclusive,
            exact: !1,
            message: le.message
          }), je.Rf())
        } else if ("max" === le.kind) {
          (le.inclusive ? ee.data > le.value : ee.data >= le.value) && (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
            code: we.too_big,
            maximum: le.value,
            type: "number",
            inclusive: le.inclusive,
            exact: !1,
            message: le.message
          }), je.Rf())
        } else "multipleOf" === le.kind ? 0 !== lQ(ee.data, le.value) && (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
          code: we.not_multiple_of,
          multipleOf: le.value,
          message: le.message
        }), je.Rf()) : "finite" === le.kind ? Number.isFinite(ee.data) || (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
          code: we.not_finite,
          message: le.message
        }), je.Rf()) : Ye.assertNever(le);
        return {
          status: je.value,
          value: ee.data
        }
      }
      gte(ee, Qe) {
        return this.setLimit("min", ee, !0, Te.toString(Qe))
      }
      gt(ee, Qe) {
        return this.setLimit("min", ee, !1, Te.toString(Qe))
      }
      lte(ee, Qe) {
        return this.setLimit("max", ee, !0, Te.toString(Qe))
      }
      lt(ee, Qe) {
        return this.setLimit("max", ee, !1, Te.toString(Qe))
      }
      setLimit(ee, Qe, je, le) {
        return new MQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ee,
            value: Qe,
            inclusive: je,
            message: Te.toString(le)
          }]
        })
      }
      _addCheck(ee) {
        return new MQ({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      int(ee) {
        return this._addCheck({
          kind: "int",
          message: Te.toString(ee)
        })
      }
      positive(ee) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Te.toString(ee)
        })
      }
      negative(ee) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Te.toString(ee)
        })
      }
      nonpositive(ee) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Te.toString(ee)
        })
      }
      nonnegative(ee) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Te.toString(ee)
        })
      }
      multipleOf(ee, Qe) {
        return this._addCheck({
          kind: "multipleOf",
          value: ee,
          message: Te.toString(Qe)
        })
      }
      finite(ee) {
        return this._addCheck({
          kind: "finite",
          message: Te.toString(ee)
        })
      }
      safe(ee) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Te.toString(ee)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Te.toString(ee)
        })
      }
      get minValue() {
        let ee = null;
        for (const Qe of this._def.checks) "min" === Qe.kind && (null === ee || Qe.value > ee) && (ee = Qe.value);
        return ee
      }
      get maxValue() {
        let ee = null;
        for (const Qe of this._def.checks) "max" === Qe.kind && (null === ee || Qe.value < ee) && (ee = Qe.value);
        return ee
      }
      get isInt() {
        return !!this._def.checks.find((ee => "int" === ee.kind || "multipleOf" === ee.kind && Ye.isInteger(ee.value)))
      }
      get isFinite() {
        let ee = null,
          Qe = null;
        for (const je of this._def.checks) {
          if ("finite" === je.kind || "int" === je.kind || "multipleOf" === je.kind) return !0;
          "min" === je.kind ? (null === Qe || je.value > Qe) && (Qe = je.value) : "max" === je.kind && (null === ee || je.value < ee) && (ee = je.value)
        }
        return Number.isFinite(Qe) && Number.isFinite(ee)
      }
    }
    MQ.create = ee => new MQ({
      checks: [],
      typeName: xQ.ZodNumber,
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      ...Ce(ee)
    });
    class aQ extends ye {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ee) {
        this._def.coerce && (ee.data = BigInt(ee.data));
        if (this._getType(ee) !== ie.bigint) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.bigint,
            received: Qe.parsedType
          }), Se
        }
        let Qe;
        const je = new ve;
        for (const le of this._def.checks)
          if ("min" === le.kind) {
            (le.inclusive ? ee.data < le.value : ee.data <= le.value) && (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
              code: we.too_small,
              type: "bigint",
              minimum: le.value,
              inclusive: le.inclusive,
              message: le.message
            }), je.Rf())
          } else if ("max" === le.kind) {
          (le.inclusive ? ee.data > le.value : ee.data >= le.value) && (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
            code: we.too_big,
            type: "bigint",
            maximum: le.value,
            inclusive: le.inclusive,
            message: le.message
          }), je.Rf())
        } else "multipleOf" === le.kind ? ee.data % le.value !== BigInt(0) && (Qe = this._getOrReturnCtx(ee, Qe), ce(Qe, {
          code: we.not_multiple_of,
          multipleOf: le.value,
          message: le.message
        }), je.Rf()) : Ye.assertNever(le);
        return {
          status: je.value,
          value: ee.data
        }
      }
      gte(ee, Qe) {
        return this.setLimit("min", ee, !0, Te.toString(Qe))
      }
      gt(ee, Qe) {
        return this.setLimit("min", ee, !1, Te.toString(Qe))
      }
      lte(ee, Qe) {
        return this.setLimit("max", ee, !0, Te.toString(Qe))
      }
      lt(ee, Qe) {
        return this.setLimit("max", ee, !1, Te.toString(Qe))
      }
      setLimit(ee, Qe, je, le) {
        return new aQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ee,
            value: Qe,
            inclusive: je,
            message: Te.toString(le)
          }]
        })
      }
      _addCheck(ee) {
        return new aQ({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      positive(ee) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Te.toString(ee)
        })
      }
      negative(ee) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Te.toString(ee)
        })
      }
      nonpositive(ee) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Te.toString(ee)
        })
      }
      nonnegative(ee) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Te.toString(ee)
        })
      }
      multipleOf(ee, Qe) {
        return this._addCheck({
          kind: "multipleOf",
          value: ee,
          message: Te.toString(Qe)
        })
      }
      get minValue() {
        let ee = null;
        for (const Qe of this._def.checks) "min" === Qe.kind && (null === ee || Qe.value > ee) && (ee = Qe.value);
        return ee
      }
      get maxValue() {
        let ee = null;
        for (const Qe of this._def.checks) "max" === Qe.kind && (null === ee || Qe.value < ee) && (ee = Qe.value);
        return ee
      }
    }
    aQ.create = ee => {
      var Qe;
      return new aQ({
        checks: [],
        typeName: xQ.ZodBigInt,
        coerce: null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.coerce) && void 0 !== Qe && Qe,
        ...Ce(ee)
      })
    };
    class RQ extends ye {
      _parse(ee) {
        this._def.coerce && (ee.data = Boolean(ee.data));
        if (this._getType(ee) !== ie.boolean) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.boolean,
            received: Qe.parsedType
          }), Se
        }
        return Ge(ee.data)
      }
    }
    RQ.create = ee => new RQ({
      typeName: xQ.ZodBoolean,
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      ...Ce(ee)
    });
    class nQ extends ye {
      _parse(ee) {
        this._def.coerce && (ee.data = new Date(ee.data));
        if (this._getType(ee) !== ie.date) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.date,
            received: Qe.parsedType
          }), Se
        }
        if (isNaN(ee.data.getTime())) {
          return ce(this._getOrReturnCtx(ee), {
            code: we.invalid_date
          }), Se
        }
        const Qe = new ve;
        let je;
        for (const le of this._def.checks) "min" === le.kind ? ee.data.getTime() < le.value && (je = this._getOrReturnCtx(ee, je), ce(je, {
          code: we.too_small,
          message: le.message,
          inclusive: !0,
          exact: !1,
          minimum: le.value,
          type: "date"
        }), Qe.Rf()) : "max" === le.kind ? ee.data.getTime() > le.value && (je = this._getOrReturnCtx(ee, je), ce(je, {
          code: we.too_big,
          message: le.message,
          inclusive: !0,
          exact: !1,
          maximum: le.value,
          type: "date"
        }), Qe.Rf()) : Ye.assertNever(le);
        return {
          status: Qe.value,
          value: new Date(ee.data.getTime())
        }
      }
      _addCheck(ee) {
        return new nQ({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      min(ee, Qe) {
        return this._addCheck({
          kind: "min",
          value: ee.getTime(),
          message: Te.toString(Qe)
        })
      }
      max(ee, Qe) {
        return this._addCheck({
          kind: "max",
          value: ee.getTime(),
          message: Te.toString(Qe)
        })
      }
      get minDate() {
        let ee = null;
        for (const Qe of this._def.checks) "min" === Qe.kind && (null === ee || Qe.value > ee) && (ee = Qe.value);
        return null != ee ? new Date(ee) : null
      }
      get maxDate() {
        let ee = null;
        for (const Qe of this._def.checks) "max" === Qe.kind && (null === ee || Qe.value < ee) && (ee = Qe.value);
        return null != ee ? new Date(ee) : null
      }
    }
    nQ.create = ee => new nQ({
      checks: [],
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      typeName: xQ.ZodDate,
      ...Ce(ee)
    });
    class YQ extends ye {
      _parse(ee) {
        if (this._getType(ee) !== ie.symbol) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.symbol,
            received: Qe.parsedType
          }), Se
        }
        return Ge(ee.data)
      }
    }
    YQ.create = ee => new YQ({
      typeName: xQ.ZodSymbol,
      ...Ce(ee)
    });
    class rQ extends ye {
      _parse(ee) {
        if (this._getType(ee) !== ie.undefined) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.undefined,
            received: Qe.parsedType
          }), Se
        }
        return Ge(ee.data)
      }
    }
    rQ.create = ee => new rQ({
      typeName: xQ.ZodUndefined,
      ...Ce(ee)
    });
    class oQ extends ye {
      _parse(ee) {
        if (this._getType(ee) !== ie.null) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.null,
            received: Qe.parsedType
          }), Se
        }
        return Ge(ee.data)
      }
    }
    oQ.create = ee => new oQ({
      typeName: xQ.ZodNull,
      ...Ce(ee)
    });
    class KQ extends ye {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ee) {
        return Ge(ee.data)
      }
    }
    KQ.create = ee => new KQ({
      typeName: xQ.ZodAny,
      ...Ce(ee)
    });
    class iQ extends ye {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ee) {
        return Ge(ee.data)
      }
    }
    iQ.create = ee => new iQ({
      typeName: xQ.ZodUnknown,
      ...Ce(ee)
    });
    class AQ extends ye {
      _parse(ee) {
        const Qe = this._getOrReturnCtx(ee);
        return ce(Qe, {
          code: we.invalid_type,
          expected: ie.never,
          received: Qe.parsedType
        }), Se
      }
    }
    AQ.create = ee => new AQ({
      typeName: xQ.ZodNever,
      ...Ce(ee)
    });
    class wQ extends ye {
      _parse(ee) {
        if (this._getType(ee) !== ie.undefined) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.void,
            received: Qe.parsedType
          }), Se
        }
        return Ge(ee.data)
      }
    }
    wQ.create = ee => new wQ({
      typeName: xQ.ZodVoid,
      ...Ce(ee)
    });
    class fQ extends ye {
      _parse(ee) {
        const {
          ctx: Qe,
          status: je
        } = this._processInputParams(ee), le = this._def;
        if (Qe.parsedType !== ie.array) return ce(Qe, {
          code: we.invalid_type,
          expected: ie.array,
          received: Qe.parsedType
        }), Se;
        if (null !== le.exactLength) {
          const ee = Qe.data.length > le.exactLength.value,
            Me = Qe.data.length < le.exactLength.value;
          (ee || Me) && (ce(Qe, {
            code: ee ? we.too_big : we.too_small,
            minimum: Me ? le.exactLength.value : void 0,
            maximum: ee ? le.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: le.exactLength.message
          }), je.Rf())
        }
        if (null !== le.minLength && Qe.data.length < le.minLength.value && (ce(Qe, {
            code: we.too_small,
            minimum: le.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: le.minLength.message
          }), je.Rf()), null !== le.maxLength && Qe.data.length > le.maxLength.value && (ce(Qe, {
            code: we.too_big,
            maximum: le.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: le.maxLength.message
          }), je.Rf()), Qe.common.async) return Promise.all([...Qe.data].map(((ee, je) => le.type._parseAsync(new Je(Qe, ee, Qe.path, je))))).then((ee => ve.mergeArray(je, ee)));
        const Me = [...Qe.data].map(((ee, je) => le.type._parseSync(new Je(Qe, ee, Qe.path, je))));
        return ve.mergeArray(je, Me)
      }
      get element() {
        return this._def.type
      }
      min(ee, Qe) {
        return new fQ({
          ...this._def,
          minLength: {
            value: ee,
            message: Te.toString(Qe)
          }
        })
      }
      max(ee, Qe) {
        return new fQ({
          ...this._def,
          maxLength: {
            value: ee,
            message: Te.toString(Qe)
          }
        })
      }
      length(ee, Qe) {
        return new fQ({
          ...this._def,
          exactLength: {
            value: ee,
            message: Te.toString(Qe)
          }
        })
      }
      nonempty(ee) {
        return this.min(1, ee)
      }
    }

    function NQ(ee) {
      if (ee instanceof PQ) {
        const Qe = {};
        for (const je in ee.shape) {
          const le = ee.shape[je];
          Qe[je] = WQ.create(NQ(le))
        }
        return new PQ({
          ...ee._def,
          shape: () => Qe
        })
      }
      return ee instanceof fQ ? new fQ({
        ...ee._def,
        type: NQ(ee.element)
      }) : ee instanceof WQ ? WQ.create(NQ(ee.unwrap())) : ee instanceof CQ ? CQ.create(NQ(ee.unwrap())) : ee instanceof hQ ? hQ.create(ee.items.map((ee => NQ(ee)))) : ee
    }
    fQ.create = (ee, Qe) => new fQ({
      type: ee,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: xQ.ZodArray,
      ...Ce(Qe)
    });
    class PQ extends ye {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ee = this._def.shape(),
          Qe = Ye.objectKeys(ee);
        return this._cached = {
          shape: ee,
          keys: Qe
        }
      }
      _parse(ee) {
        if (this._getType(ee) !== ie.object) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.object,
            received: Qe.parsedType
          }), Se
        }
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee), {
          shape: le,
          keys: Me
        } = this._getCached(), ae = [];
        if (!(this._def.catchall instanceof AQ && "strip" === this._def.unknownKeys))
          for (const ne in je.data) Me.includes(ne) || ae.push(ne);
        const Re = [];
        for (const ne of Me) {
          const ee = le[ne],
            Qe = je.data[ne];
          Re.push({
            key: {
              status: "valid",
              value: ne
            },
            value: ee._parse(new Je(je, Qe, je.path, ne)),
            alwaysSet: ne in je.data
          })
        }
        if (this._def.catchall instanceof AQ) {
          const ee = this._def.unknownKeys;
          if ("passthrough" === ee)
            for (const Qe of ae) Re.push({
              key: {
                status: "valid",
                value: Qe
              },
              value: {
                status: "valid",
                value: je.data[Qe]
              }
            });
          else if ("strict" === ee) ae.length > 0 && (ce(je, {
            code: we.unrecognized_keys,
            keys: ae
          }), Qe.Rf());
          else if ("strip" !== ee) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ee = this._def.catchall;
          for (const Qe of ae) {
            const le = je.data[Qe];
            Re.push({
              key: {
                status: "valid",
                value: Qe
              },
              value: ee._parse(new Je(je, le, je.path, Qe)),
              alwaysSet: Qe in je.data
            })
          }
        }
        return je.common.async ? Promise.resolve().then((async () => {
          const ee = [];
          for (const Qe of Re) {
            const je = await Qe.key,
              le = await Qe.value;
            ee.push({
              key: je,
              value: le,
              alwaysSet: Qe.alwaysSet
            })
          }
          return ee
        })).then((ee => ve.mergeObjectSync(Qe, ee))) : ve.mergeObjectSync(Qe, Re)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ee) {
        return Te.errToObj, new PQ({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ee ? {
            errorMap: (Qe, je) => {
              var le, Me, ae, Re;
              const ne = null !== (ae = null === (Me = (le = this._def).errorMap) || void 0 === Me ? void 0 : Me.call(le, Qe, je).message) && void 0 !== ae ? ae : je.defaultError;
              return "unrecognized_keys" === Qe.code ? {
                message: null !== (Re = Te.errToObj(ee).message) && void 0 !== Re ? Re : ne
              } : {
                message: ne
              }
            }
          } : {}
        })
      }
      strip() {
        return new PQ({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new PQ({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ee) {
        return new PQ({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ee
          })
        })
      }
      merge(ee) {
        return new PQ({
          unknownKeys: ee._def.unknownKeys,
          catchall: ee._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ee._def.shape()
          }),
          typeName: xQ.ZodObject
        })
      }
      setKey(ee, Qe) {
        return this.augment({
          [ee]: Qe
        })
      }
      catchall(ee) {
        return new PQ({
          ...this._def,
          catchall: ee
        })
      }
      UA(ee) {
        const Qe = {};
        return Ye.objectKeys(ee).forEach((je => {
          ee[je] && this.shape[je] && (Qe[je] = this.shape[je])
        })), new PQ({
          ...this._def,
          shape: () => Qe
        })
      }
      omit(ee) {
        const Qe = {};
        return Ye.objectKeys(this.shape).forEach((je => {
          ee[je] || (Qe[je] = this.shape[je])
        })), new PQ({
          ...this._def,
          shape: () => Qe
        })
      }
      deepPartial() {
        return NQ(this)
      }
      partial(ee) {
        const Qe = {};
        return Ye.objectKeys(this.shape).forEach((je => {
          const le = this.shape[je];
          ee && !ee[je] ? Qe[je] = le : Qe[je] = le.optional()
        })), new PQ({
          ...this._def,
          shape: () => Qe
        })
      }
      required(ee) {
        const Qe = {};
        return Ye.objectKeys(this.shape).forEach((je => {
          if (ee && !ee[je]) Qe[je] = this.shape[je];
          else {
            let ee = this.shape[je];
            for (; ee instanceof WQ;) ee = ee._def.innerType;
            Qe[je] = ee
          }
        })), new PQ({
          ...this._def,
          shape: () => Qe
        })
      }
      keyof() {
        return LQ(Ye.objectKeys(this.shape))
      }
    }
    PQ.create = (ee, Qe) => new PQ({
      shape: () => ee,
      unknownKeys: "strip",
      catchall: AQ.create(),
      typeName: xQ.ZodObject,
      ...Ce(Qe)
    }), PQ.strictCreate = (ee, Qe) => new PQ({
      shape: () => ee,
      unknownKeys: "strict",
      catchall: AQ.create(),
      typeName: xQ.ZodObject,
      ...Ce(Qe)
    }), PQ.lazycreate = (ee, Qe) => new PQ({
      shape: ee,
      unknownKeys: "strip",
      catchall: AQ.create(),
      typeName: xQ.ZodObject,
      ...Ce(Qe)
    });
    class mQ extends ye {
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee), je = this._def.options;
        if (Qe.common.async) return Promise.all(je.map((async ee => {
          const je = {
            ...Qe,
            common: {
              ...Qe.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ee._parseAsync({
              data: Qe.data,
              path: Qe.path,
              parent: je
            }),
            ctx: je
          }
        }))).then((function(ee) {
          for (const Qe of ee)
            if ("valid" === Qe.result.status) return Qe.result;
          for (const le of ee)
            if ("Rf" === le.result.status) return Qe.common.issues.push(...le.ctx.common.issues), le.result;
          const je = ee.map((ee => new fe(ee.ctx.common.issues)));
          return ce(Qe, {
            code: we.invalid_union,
            unionErrors: je
          }), Se
        }));
        {
          let ee;
          const le = [];
          for (const ae of je) {
            const je = {
                ...Qe,
                common: {
                  ...Qe.common,
                  issues: []
                },
                parent: null
              },
              Me = ae._parseSync({
                data: Qe.data,
                path: Qe.path,
                parent: je
              });
            if ("valid" === Me.status) return Me;
            "Rf" !== Me.status || ee || (ee = {
              result: Me,
              ctx: je
            }), je.common.issues.length && le.push(je.common.issues)
          }
          if (ee) return Qe.common.issues.push(...ee.ctx.common.issues), ee.result;
          const Me = le.map((ee => new fe(ee)));
          return ce(Qe, {
            code: we.invalid_union,
            unionErrors: Me
          }), Se
        }
      }
      get options() {
        return this._def.options
      }
    }
    mQ.create = (ee, Qe) => new mQ({
      options: ee,
      typeName: xQ.ZodUnion,
      ...Ce(Qe)
    });
    const pQ = ee => ee instanceof BQ ? pQ(ee.schema) : ee instanceof JQ ? pQ(ee.innerType()) : ee instanceof zQ ? [ee.value] : ee instanceof TQ ? ee.options : ee instanceof UQ ? Ye.objectValues(ee.enum) : ee instanceof yQ ? pQ(ee._def.innerType) : ee instanceof rQ ? [void 0] : ee instanceof oQ ? [null] : ee instanceof WQ ? [void 0, ...pQ(ee.unwrap())] : ee instanceof CQ ? [null, ...pQ(ee.unwrap())] : ee instanceof bQ || ee instanceof kQ ? pQ(ee.unwrap()) : ee instanceof IQ ? pQ(ee._def.innerType) : [];
    class cQ extends ye {
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee);
        if (Qe.parsedType !== ie.object) return ce(Qe, {
          code: we.invalid_type,
          expected: ie.object,
          received: Qe.parsedType
        }), Se;
        const je = this.discriminator,
          le = Qe.data[je],
          Me = this.optionsMap.get(le);
        return Me ? Qe.common.async ? Me._parseAsync({
          data: Qe.data,
          path: Qe.path,
          parent: Qe
        }) : Me._parseSync({
          data: Qe.data,
          path: Qe.path,
          parent: Qe
        }) : (ce(Qe, {
          code: we.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [je]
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
      static create(ee, Qe, je) {
        const le = new Map;
        for (const Me of Qe) {
          const Qe = pQ(Me.shape[ee]);
          if (!Qe.length) throw new Error(`A discriminator value for key \`${ee}\` could not be extracted from all schema options`);
          for (const je of Qe) {
            if (le.has(je)) throw new Error(`Discriminator property ${String(ee)} has duplicate value ${String(je)}`);
            le.set(je, Me)
          }
        }
        return new cQ({
          typeName: xQ.ZodDiscriminatedUnion,
          discriminator: ee,
          options: Qe,
          optionsMap: le,
          ...Ce(je)
        })
      }
    }

    function vQ(ee, Qe) {
      const je = Ae(ee),
        le = Ae(Qe);
      if (ee === Qe) return {
        valid: !0,
        data: ee
      };
      if (je === ie.object && le === ie.object) {
        const je = Ye.objectKeys(Qe),
          le = Ye.objectKeys(ee).filter((ee => -1 !== je.indexOf(ee))),
          Me = {
            ...ee,
            ...Qe
          };
        for (const ae of le) {
          const je = vQ(ee[ae], Qe[ae]);
          if (!je.valid) return {
            valid: !1
          };
          Me[ae] = je.data
        }
        return {
          valid: !0,
          data: Me
        }
      }
      if (je === ie.array && le === ie.array) {
        if (ee.length !== Qe.length) return {
          valid: !1
        };
        const je = [];
        for (let le = 0; le < ee.length; le++) {
          const Me = vQ(ee[le], Qe[le]);
          if (!Me.valid) return {
            valid: !1
          };
          je.push(Me.data)
        }
        return {
          valid: !0,
          data: je
        }
      }
      return je === ie.date && le === ie.date && +ee === +Qe ? {
        valid: !0,
        data: ee
      } : {
        valid: !1
      }
    }
    class SQ extends ye {
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee), le = (ee, le) => {
          if (Fe(ee) || Fe(le)) return Se;
          const Me = vQ(ee.value, le.value);
          return Me.valid ? ((ge(ee) || ge(le)) && Qe.Rf(), {
            status: Qe.value,
            value: Me.data
          }) : (ce(je, {
            code: we.invalid_intersection_types
          }), Se)
        };
        return je.common.async ? Promise.all([this._def.left._parseAsync({
          data: je.data,
          path: je.path,
          parent: je
        }), this._def.right._parseAsync({
          data: je.data,
          path: je.path,
          parent: je
        })]).then((ee => {
          let [Qe, je] = ee;
          return le(Qe, je)
        })) : le(this._def.left._parseSync({
          data: je.data,
          path: je.path,
          parent: je
        }), this._def.right._parseSync({
          data: je.data,
          path: je.path,
          parent: je
        }))
      }
    }
    SQ.create = (ee, Qe, je) => new SQ({
      left: ee,
      right: Qe,
      typeName: xQ.ZodIntersection,
      ...Ce(je)
    });
    class hQ extends ye {
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee);
        if (je.parsedType !== ie.array) return ce(je, {
          code: we.invalid_type,
          expected: ie.array,
          received: je.parsedType
        }), Se;
        if (je.data.length < this._def.items.length) return ce(je, {
          code: we.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Se;
        !this._def.rest && je.data.length > this._def.items.length && (ce(je, {
          code: we.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Qe.Rf());
        const le = [...je.data].map(((ee, Qe) => {
          const le = this._def.items[Qe] || this._def.rest;
          return le ? le._parse(new Je(je, ee, je.path, Qe)) : null
        })).filter((ee => !!ee));
        return je.common.async ? Promise.all(le).then((ee => ve.mergeArray(Qe, ee))) : ve.mergeArray(Qe, le)
      }
      get items() {
        return this._def.items
      }
      rest(ee) {
        return new hQ({
          ...this._def,
          rest: ee
        })
      }
    }
    hQ.create = (ee, Qe) => {
      if (!Array.isArray(ee)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new hQ({
        items: ee,
        typeName: xQ.ZodTuple,
        rest: null,
        ...Ce(Qe)
      })
    };
    class GQ extends ye {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee);
        if (je.parsedType !== ie.object) return ce(je, {
          code: we.invalid_type,
          expected: ie.object,
          received: je.parsedType
        }), Se;
        const le = [],
          Me = this._def.keyType,
          ae = this._def.valueType;
        for (const Re in je.data) le.push({
          key: Me._parse(new Je(je, Re, je.path, Re)),
          value: ae._parse(new Je(je, je.data[Re], je.path, Re)),
          alwaysSet: Re in je.data
        });
        return je.common.async ? ve.mergeObjectAsync(Qe, le) : ve.mergeObjectSync(Qe, le)
      }
      get element() {
        return this._def.valueType
      }
      static create(ee, Qe, je) {
        return new GQ(Qe instanceof ye ? {
          keyType: ee,
          valueType: Qe,
          typeName: xQ.ZodRecord,
          ...Ce(je)
        } : {
          keyType: jQ.create(),
          valueType: ee,
          typeName: xQ.ZodRecord,
          ...Ce(Qe)
        })
      }
    }
    class FQ extends ye {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee);
        if (je.parsedType !== ie.map) return ce(je, {
          code: we.invalid_type,
          expected: ie.map,
          received: je.parsedType
        }), Se;
        const le = this._def.keyType,
          Me = this._def.valueType,
          ae = [...je.data.entries()].map(((ee, Qe) => {
            let [ae, Re] = ee;
            return {
              key: le._parse(new Je(je, ae, je.path, [Qe, "key"])),
              value: Me._parse(new Je(je, Re, je.path, [Qe, "value"]))
            }
          }));
        if (je.common.async) {
          const ee = new Map;
          return Promise.resolve().then((async () => {
            for (const je of ae) {
              const le = await je.key,
                Me = await je.value;
              if ("aborted" === le.status || "aborted" === Me.status) return Se;
              "Rf" !== le.status && "Rf" !== Me.status || Qe.Rf(), ee.set(le.value, Me.value)
            }
            return {
              status: Qe.value,
              value: ee
            }
          }))
        } {
          const ee = new Map;
          for (const je of ae) {
            const le = je.key,
              Me = je.value;
            if ("aborted" === le.status || "aborted" === Me.status) return Se;
            "Rf" !== le.status && "Rf" !== Me.status || Qe.Rf(), ee.set(le.value, Me.value)
          }
          return {
            status: Qe.value,
            value: ee
          }
        }
      }
    }
    FQ.create = (ee, Qe, je) => new FQ({
      valueType: Qe,
      keyType: ee,
      typeName: xQ.ZodMap,
      ...Ce(je)
    });
    class gQ extends ye {
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee);
        if (je.parsedType !== ie.set) return ce(je, {
          code: we.invalid_type,
          expected: ie.set,
          received: je.parsedType
        }), Se;
        const le = this._def;
        null !== le.minSize && je.data.size < le.minSize.value && (ce(je, {
          code: we.too_small,
          minimum: le.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: le.minSize.message
        }), Qe.Rf()), null !== le.maxSize && je.data.size > le.maxSize.value && (ce(je, {
          code: we.too_big,
          maximum: le.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: le.maxSize.message
        }), Qe.Rf());
        const Me = this._def.valueType;

        function ae(ee) {
          const je = new Set;
          for (const le of ee) {
            if ("aborted" === le.status) return Se;
            "Rf" === le.status && Qe.Rf(), je.add(le.value)
          }
          return {
            status: Qe.value,
            value: je
          }
        }
        const Re = [...je.data.values()].map(((ee, Qe) => Me._parse(new Je(je, ee, je.path, Qe))));
        return je.common.async ? Promise.all(Re).then((ee => ae(ee))) : ae(Re)
      }
      min(ee, Qe) {
        return new gQ({
          ...this._def,
          minSize: {
            value: ee,
            message: Te.toString(Qe)
          }
        })
      }
      max(ee, Qe) {
        return new gQ({
          ...this._def,
          maxSize: {
            value: ee,
            message: Te.toString(Qe)
          }
        })
      }
      size(ee, Qe) {
        return this.min(ee, Qe).max(ee, Qe)
      }
      nonempty(ee) {
        return this.min(1, ee)
      }
    }
    gQ.create = (ee, Qe) => new gQ({
      valueType: ee,
      minSize: null,
      maxSize: null,
      typeName: xQ.ZodSet,
      ...Ce(Qe)
    });
    class tQ extends ye {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee);
        if (Qe.parsedType !== ie.function) return ce(Qe, {
          code: we.invalid_type,
          expected: ie.function,
          received: Qe.parsedType
        }), Se;

        function je(ee, je) {
          return pe({
            data: ee,
            path: Qe.path,
            errorMaps: [Qe.common.contextualErrorMap, Qe.schemaErrorMap, me(), Ne].filter((ee => !!ee)),
            issueData: {
              code: we.invalid_arguments,
              argumentsError: je
            }
          })
        }

        function le(ee, je) {
          return pe({
            data: ee,
            path: Qe.path,
            errorMaps: [Qe.common.contextualErrorMap, Qe.schemaErrorMap, me(), Ne].filter((ee => !!ee)),
            issueData: {
              code: we.invalid_return_type,
              returnTypeError: je
            }
          })
        }
        const Me = {
            errorMap: Qe.common.contextualErrorMap
          },
          ae = Qe.data;
        if (this._def.returns instanceof qQ) {
          const ee = this;
          return Ge((async function() {
            for (var Qe = arguments.length, Re = new Array(Qe), ne = 0; ne < Qe; ne++) Re[ne] = arguments[ne];
            const Ye = new fe([]),
              re = await ee._def.args.parseAsync(Re, Me).catch((ee => {
                throw Ye.addIssue(je(Re, ee)), Ye
              })),
              oe = await Reflect.apply(ae, this, re);
            return await ee._def.returns._def.type.parseAsync(oe, Me).catch((ee => {
              throw Ye.addIssue(le(oe, ee)), Ye
            }))
          }))
        } {
          const ee = this;
          return Ge((function() {
            for (var Qe = arguments.length, Re = new Array(Qe), ne = 0; ne < Qe; ne++) Re[ne] = arguments[ne];
            const Ye = ee._def.args.safeParse(Re, Me);
            if (!Ye.success) throw new fe([je(Re, Ye.error)]);
            const re = Reflect.apply(ae, this, Ye.data),
              oe = ee._def.returns.safeParse(re, Me);
            if (!oe.success) throw new fe([le(re, oe.error)]);
            return oe.data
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
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return new tQ({
          ...this._def,
          args: hQ.create(Qe).rest(iQ.create())
        })
      }
      returns(ee) {
        return new tQ({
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
      static create(ee, Qe, je) {
        return new tQ({
          args: ee || hQ.create([]).rest(iQ.create()),
          returns: Qe || iQ.create(),
          typeName: xQ.ZodFunction,
          ...Ce(je)
        })
      }
    }
    class BQ extends ye {
      get schema() {
        return this._def.getter()
      }
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee);
        return this._def.getter()._parse({
          data: Qe.data,
          path: Qe.path,
          parent: Qe
        })
      }
    }
    BQ.create = (ee, Qe) => new BQ({
      getter: ee,
      typeName: xQ.ZodLazy,
      ...Ce(Qe)
    });
    class zQ extends ye {
      _parse(ee) {
        if (ee.data !== this._def.value) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            received: Qe.data,
            code: we.invalid_literal,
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

    function LQ(ee, Qe) {
      return new TQ({
        values: ee,
        typeName: xQ.ZodEnum,
        ...Ce(Qe)
      })
    }
    zQ.create = (ee, Qe) => new zQ({
      value: ee,
      typeName: xQ.ZodLiteral,
      ...Ce(Qe)
    });
    class TQ extends ye {
      constructor() {
        super(...arguments), Ue.set(this, void 0)
      }
      _parse(ee) {
        if ("string" !== typeof ee.data) {
          const Qe = this._getOrReturnCtx(ee),
            je = this._def.values;
          return ce(Qe, {
            expected: Ye.joinValues(je),
            received: Qe.parsedType,
            code: we.invalid_type
          }), Se
        }
        if (ze(this, Ue) || Le(this, Ue, new Set(this._def.values)), !ze(this, Ue).has(ee.data)) {
          const Qe = this._getOrReturnCtx(ee),
            je = this._def.values;
          return ce(Qe, {
            received: Qe.data,
            code: we.invalid_enum_value,
            options: je
          }), Se
        }
        return Ge(ee.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ee = {};
        for (const Qe of this._def.values) ee[Qe] = Qe;
        return ee
      }
      get Values() {
        const ee = {};
        for (const Qe of this._def.values) ee[Qe] = Qe;
        return ee
      }
      get Enum() {
        const ee = {};
        for (const Qe of this._def.values) ee[Qe] = Qe;
        return ee
      }
      extract(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return TQ.create(ee, {
          ...this._def,
          ...Qe
        })
      }
      exclude(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return TQ.create(this.options.filter((Qe => !ee.includes(Qe))), {
          ...this._def,
          ...Qe
        })
      }
    }
    Ue = new WeakMap, TQ.create = LQ;
    class UQ extends ye {
      constructor() {
        super(...arguments), qe.set(this, void 0)
      }
      _parse(ee) {
        const Qe = Ye.getValidEnumValues(this._def.values),
          je = this._getOrReturnCtx(ee);
        if (je.parsedType !== ie.string && je.parsedType !== ie.number) {
          const ee = Ye.objectValues(Qe);
          return ce(je, {
            expected: Ye.joinValues(ee),
            received: je.parsedType,
            code: we.invalid_type
          }), Se
        }
        if (ze(this, qe) || Le(this, qe, new Set(Ye.getValidEnumValues(this._def.values))), !ze(this, qe).has(ee.data)) {
          const ee = Ye.objectValues(Qe);
          return ce(je, {
            received: je.data,
            code: we.invalid_enum_value,
            options: ee
          }), Se
        }
        return Ge(ee.data)
      }
      get enum() {
        return this._def.values
      }
    }
    qe = new WeakMap, UQ.create = (ee, Qe) => new UQ({
      values: ee,
      typeName: xQ.ZodNativeEnum,
      ...Ce(Qe)
    });
    class qQ extends ye {
      unwrap() {
        return this._def.type
      }
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee);
        if (Qe.parsedType !== ie.promise && !1 === Qe.common.async) return ce(Qe, {
          code: we.invalid_type,
          expected: ie.promise,
          received: Qe.parsedType
        }), Se;
        const je = Qe.parsedType === ie.promise ? Qe.data : Promise.resolve(Qe.data);
        return Ge(je.then((ee => this._def.type.parseAsync(ee, {
          path: Qe.path,
          errorMap: Qe.common.contextualErrorMap
        }))))
      }
    }
    qQ.create = (ee, Qe) => new qQ({
      type: ee,
      typeName: xQ.ZodPromise,
      ...Ce(Qe)
    });
    class JQ extends ye {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === xQ.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee), le = this._def.effect || null, Me = {
          addIssue: ee => {
            ce(je, ee), ee.fatal ? Qe.abort() : Qe.Rf()
          },
          get path() {
            return je.path
          }
        };
        if (Me.addIssue = Me.addIssue.bind(Me), "preprocess" === le.type) {
          const ee = le.transform(je.data, Me);
          if (je.common.async) return Promise.resolve(ee).then((async ee => {
            if ("aborted" === Qe.value) return Se;
            const le = await this._def.schema._parseAsync({
              data: ee,
              path: je.path,
              parent: je
            });
            return "aborted" === le.status ? Se : "Rf" === le.status || "Rf" === Qe.value ? he(le.value) : le
          }));
          {
            if ("aborted" === Qe.value) return Se;
            const le = this._def.schema._parseSync({
              data: ee,
              path: je.path,
              parent: je
            });
            return "aborted" === le.status ? Se : "Rf" === le.status || "Rf" === Qe.value ? he(le.value) : le
          }
        }
        if ("refinement" === le.type) {
          const ee = ee => {
            const Qe = le.refinement(ee, Me);
            if (je.common.async) return Promise.resolve(Qe);
            if (Qe instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ee
          };
          if (!1 === je.common.async) {
            const le = this._def.schema._parseSync({
              data: je.data,
              path: je.path,
              parent: je
            });
            return "aborted" === le.status ? Se : ("Rf" === le.status && Qe.Rf(), ee(le.value), {
              status: Qe.value,
              value: le.value
            })
          }
          return this._def.schema._parseAsync({
            data: je.data,
            path: je.path,
            parent: je
          }).then((je => "aborted" === je.status ? Se : ("Rf" === je.status && Qe.Rf(), ee(je.value).then((() => ({
            status: Qe.value,
            value: je.value
          }))))))
        }
        if ("transform" === le.type) {
          if (!1 === je.common.async) {
            const ee = this._def.schema._parseSync({
              data: je.data,
              path: je.path,
              parent: je
            });
            if (!te(ee)) return ee;
            const ae = le.transform(ee.value, Me);
            if (ae instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Qe.value,
              value: ae
            }
          }
          return this._def.schema._parseAsync({
            data: je.data,
            path: je.path,
            parent: je
          }).then((ee => te(ee) ? Promise.resolve(le.transform(ee.value, Me)).then((ee => ({
            status: Qe.value,
            value: ee
          }))) : ee))
        }
        Ye.assertNever(le)
      }
    }
    JQ.create = (ee, Qe, je) => new JQ({
      schema: ee,
      typeName: xQ.ZodEffects,
      effect: Qe,
      ...Ce(je)
    }), JQ.createWithPreprocess = (ee, Qe, je) => new JQ({
      schema: Qe,
      effect: {
        type: "preprocess",
        transform: ee
      },
      typeName: xQ.ZodEffects,
      ...Ce(je)
    });
    class WQ extends ye {
      _parse(ee) {
        return this._getType(ee) === ie.undefined ? Ge(void 0) : this._def.innerType._parse(ee)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    WQ.create = (ee, Qe) => new WQ({
      innerType: ee,
      typeName: xQ.ZodOptional,
      ...Ce(Qe)
    });
    class CQ extends ye {
      _parse(ee) {
        return this._getType(ee) === ie.null ? Ge(null) : this._def.innerType._parse(ee)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    CQ.create = (ee, Qe) => new CQ({
      innerType: ee,
      typeName: xQ.ZodNullable,
      ...Ce(Qe)
    });
    class yQ extends ye {
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee);
        let je = Qe.data;
        return Qe.parsedType === ie.undefined && (je = this._def.defaultValue()), this._def.innerType._parse({
          data: je,
          path: Qe.path,
          parent: Qe
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    yQ.create = (ee, Qe) => new yQ({
      innerType: ee,
      typeName: xQ.ZodDefault,
      defaultValue: "function" === typeof Qe.default ? Qe.default : () => Qe.default,
      ...Ce(Qe)
    });
    class IQ extends ye {
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee), je = {
          ...Qe,
          common: {
            ...Qe.common,
            issues: []
          }
        }, le = this._def.innerType._parse({
          data: je.data,
          path: je.path,
          parent: {
            ...je
          }
        });
        return Be(le) ? le.then((ee => ({
          status: "valid",
          value: "valid" === ee.status ? ee.value : this._def.catchValue({
            get error() {
              return new fe(je.common.issues)
            },
            input: je.data
          })
        }))) : {
          status: "valid",
          value: "valid" === le.status ? le.value : this._def.catchValue({
            get error() {
              return new fe(je.common.issues)
            },
            input: je.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    IQ.create = (ee, Qe) => new IQ({
      innerType: ee,
      typeName: xQ.ZodCatch,
      catchValue: "function" === typeof Qe.catch ? Qe.catch : () => Qe.catch,
      ...Ce(Qe)
    });
    class HQ extends ye {
      _parse(ee) {
        if (this._getType(ee) !== ie.nan) {
          const Qe = this._getOrReturnCtx(ee);
          return ce(Qe, {
            code: we.invalid_type,
            expected: ie.nan,
            received: Qe.parsedType
          }), Se
        }
        return {
          status: "valid",
          value: ee.data
        }
      }
    }
    HQ.create = ee => new HQ({
      typeName: xQ.ZodNaN,
      ...Ce(ee)
    });
    const sQ = Symbol("zod_brand");
    class bQ extends ye {
      _parse(ee) {
        const {
          ctx: Qe
        } = this._processInputParams(ee), je = Qe.data;
        return this._def.type._parse({
          data: je,
          path: Qe.path,
          parent: Qe
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class dQ extends ye {
      _parse(ee) {
        const {
          status: Qe,
          ctx: je
        } = this._processInputParams(ee);
        if (je.common.async) {
          return (async () => {
            const ee = await this._def.in._parseAsync({
              data: je.data,
              path: je.path,
              parent: je
            });
            return "aborted" === ee.status ? Se : "Rf" === ee.status ? (Qe.Rf(), he(ee.value)) : this._def.out._parseAsync({
              data: ee.value,
              path: je.path,
              parent: je
            })
          })()
        } {
          const ee = this._def.in._parseSync({
            data: je.data,
            path: je.path,
            parent: je
          });
          return "aborted" === ee.status ? Se : "Rf" === ee.status ? (Qe.Rf(), {
            status: "Rf",
            value: ee.value
          }) : this._def.out._parseSync({
            data: ee.value,
            path: je.path,
            parent: je
          })
        }
      }
      static create(ee, Qe) {
        return new dQ({
          in: ee,
          out: Qe,
          typeName: xQ.ZodPipeline
        })
      }
    }
    class kQ extends ye {
      _parse(ee) {
        const Qe = this._def.innerType._parse(ee),
          je = ee => (te(ee) && (ee.value = Object.freeze(ee.value)), ee);
        return Be(Qe) ? Qe.then((ee => je(ee))) : je(Qe)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function OQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        je = arguments.length > 2 ? arguments[2] : void 0;
      return ee ? KQ.create().superRefine(((le, Me) => {
        var ae, Re;
        if (!ee(le)) {
          const ee = "function" === typeof Qe ? Qe(le) : "string" === typeof Qe ? {
              message: Qe
            } : Qe,
            ne = null === (Re = null !== (ae = ee.fatal) && void 0 !== ae ? ae : je) || void 0 === Re || Re,
            Ye = "string" === typeof ee ? {
              message: ee
            } : ee;
          Me.addIssue({
            code: "custom",
            ...Ye,
            fatal: ne
          })
        }
      })) : KQ.create()
    }
    kQ.create = (ee, Qe) => new kQ({
      innerType: ee,
      typeName: xQ.ZodReadonly,
      ...Ce(Qe)
    });
    const XQ = {
      object: PQ.lazycreate
    };
    var xQ;
    ! function(ee) {
      ee.ZodString = "ZodString", ee.ZodNumber = "ZodNumber", ee.ZodNaN = "ZodNaN", ee.ZodBigInt = "ZodBigInt", ee.ZodBoolean = "ZodBoolean", ee.ZodDate = "ZodDate", ee.ZodSymbol = "ZodSymbol", ee.ZodUndefined = "ZodUndefined", ee.ZodNull = "ZodNull", ee.ZodAny = "ZodAny", ee.ZodUnknown = "ZodUnknown", ee.ZodNever = "ZodNever", ee.ZodVoid = "ZodVoid", ee.ZodArray = "ZodArray", ee.ZodObject = "ZodObject", ee.ZodUnion = "ZodUnion", ee.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ee.ZodIntersection = "ZodIntersection", ee.ZodTuple = "ZodTuple", ee.ZodRecord = "ZodRecord", ee.ZodMap = "ZodMap", ee.ZodSet = "ZodSet", ee.ZodFunction = "ZodFunction", ee.ZodLazy = "ZodLazy", ee.ZodLiteral = "ZodLiteral", ee.ZodEnum = "ZodEnum", ee.ZodEffects = "ZodEffects", ee.ZodNativeEnum = "ZodNativeEnum", ee.ZodOptional = "ZodOptional", ee.ZodNullable = "ZodNullable", ee.ZodDefault = "ZodDefault", ee.ZodCatch = "ZodCatch", ee.ZodPromise = "ZodPromise", ee.ZodBranded = "ZodBranded", ee.ZodPipeline = "ZodPipeline", ee.ZodReadonly = "ZodReadonly"
    }(xQ || (xQ = {}));
    const EQ = jQ.create,
      VQ = MQ.create,
      uQ = HQ.create,
      ZQ = aQ.create,
      DQ = RQ.create,
      ej = nQ.create,
      Qj = YQ.create,
      jj = rQ.create,
      lj = oQ.create,
      Mj = KQ.create,
      aj = iQ.create,
      Rj = AQ.create,
      nj = wQ.create,
      Yj = fQ.create,
      rj = PQ.create,
      oj = PQ.strictCreate,
      Kj = mQ.create,
      ij = cQ.create,
      Aj = SQ.create,
      wj = hQ.create,
      fj = GQ.create,
      Nj = FQ.create,
      Pj = gQ.create,
      mj = tQ.create,
      pj = BQ.create,
      cj = zQ.create,
      vj = TQ.create,
      Sj = UQ.create,
      hj = qQ.create,
      Gj = JQ.create,
      Fj = WQ.create,
      gj = CQ.create,
      tj = JQ.createWithPreprocess,
      Bj = dQ.create,
      zj = {
        string: ee => jQ.create({
          ...ee,
          coerce: !0
        }),
        number: ee => MQ.create({
          ...ee,
          coerce: !0
        }),
        boolean: ee => RQ.create({
          ...ee,
          coerce: !0
        }),
        bigint: ee => aQ.create({
          ...ee,
          coerce: !0
        }),
        date: ee => nQ.create({
          ...ee,
          coerce: !0
        })
      },
      Lj = Se;
    var Tj, Uj = Object.freeze({
        __proto__: null,
        defaultErrorMap: Ne,
        setErrorMap: function(ee) {
          Pe = ee
        },
        getErrorMap: me,
        makeIssue: pe,
        EMPTY_PATH: [],
        addIssueToContext: ce,
        ParseStatus: ve,
        INVALID: Se,
        DIRTY: he,
        OK: Ge,
        isAborted: Fe,
        isDirty: ge,
        isValid: te,
        isAsync: Be,
        get util() {
          return Ye
        },
        get objectUtil() {
          return re
        },
        ZodParsedType: ie,
        getParsedType: Ae,
        ZodType: ye,
        datetimeRegex: eQ,
        ZodString: jQ,
        ZodNumber: MQ,
        ZodBigInt: aQ,
        ZodBoolean: RQ,
        ZodDate: nQ,
        ZodSymbol: YQ,
        ZodUndefined: rQ,
        ZodNull: oQ,
        ZodAny: KQ,
        ZodUnknown: iQ,
        ZodNever: AQ,
        ZodVoid: wQ,
        ZodArray: fQ,
        ZodObject: PQ,
        ZodUnion: mQ,
        ZodDiscriminatedUnion: cQ,
        ZodIntersection: SQ,
        ZodTuple: hQ,
        ZodRecord: GQ,
        ZodMap: FQ,
        ZodSet: gQ,
        ZodFunction: tQ,
        ZodLazy: BQ,
        ZodLiteral: zQ,
        ZodEnum: TQ,
        ZodNativeEnum: UQ,
        ZodPromise: qQ,
        ZodEffects: JQ,
        ZodTransformer: JQ,
        ZodOptional: WQ,
        ZodNullable: CQ,
        ZodDefault: yQ,
        ZodCatch: IQ,
        ZodNaN: HQ,
        BRAND: sQ,
        ZodBranded: bQ,
        ZodPipeline: dQ,
        ZodReadonly: kQ,
        custom: OQ,
        Schema: ye,
        ZodSchema: ye,
        late: XQ,
        get ZodFirstPartyTypeKind() {
          return xQ
        },
        coerce: zj,
        any: Mj,
        array: Yj,
        bigint: ZQ,
        boolean: DQ,
        date: ej,
        discriminatedUnion: ij,
        effect: Gj,
        enum: vj,
        function: mj,
        instanceof: function(ee) {
          return OQ((Qe => Qe instanceof ee), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ee.name}`
          })
        },
        intersection: Aj,
        lazy: pj,
        literal: cj,
        map: Nj,
        nan: uQ,
        nativeEnum: Sj,
        never: Rj,
        null: lj,
        nullable: gj,
        number: VQ,
        object: rj,
        oboolean: () => DQ().optional(),
        onumber: () => VQ().optional(),
        optional: Fj,
        ostring: () => EQ().optional(),
        pipeline: Bj,
        preprocess: tj,
        promise: hj,
        record: fj,
        set: Pj,
        strictObject: oj,
        string: EQ,
        symbol: Qj,
        transformer: Gj,
        tuple: wj,
        undefined: jj,
        union: Kj,
        unknown: aj,
        void: nj,
        NEVER: Lj,
        ZodIssueCode: we,
        quotelessJson: ee => JSON.stringify(ee, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: fe
      }),
      qj = {
        exports: {}
      };
    var Jj = (Tj || (Tj = 1, function(ee) {
        var Qe = function(ee) {
          var je = 1e7,
            le = 9007199254740992,
            Me = ie(le),
            ae = "0123456789abcdefghijklmnopqrstuvwxyz",
            Re = "function" === typeof BigInt;

          function ne(ee, Qe, je, le) {
            return "undefined" === typeof ee ? ne[0] : "undefined" === typeof Qe || 10 === +Qe && !je ? ue(ee) : Oe(ee, Qe, je, le)
          }

          function Ye(ee, Qe) {
            this.value = ee, this.sign = Qe, this.isSmall = !1
          }

          function re(ee) {
            this.value = ee, this.sign = ee < 0, this.isSmall = !0
          }

          function oe(ee) {
            this.value = ee
          }

          function Ke(ee) {
            return -le < ee && ee < le
          }

          function ie(ee) {
            return ee < 1e7 ? [ee] : ee < 1e14 ? [ee % 1e7, Math.floor(ee / 1e7)] : [ee % 1e7, Math.floor(ee / 1e7) % 1e7, Math.floor(ee / 1e14)]
          }

          function Ae(ee) {
            we(ee);
            var Qe = ee.length;
            if (Qe < 4 && Le(ee, Me) < 0) switch (Qe) {
              case 0:
                return 0;
              case 1:
                return ee[0];
              case 2:
                return ee[0] + ee[1] * je;
              default:
                return ee[0] + (ee[1] + ee[2] * je) * je
            }
            return ee
          }

          function we(ee) {
            for (var Qe = ee.length; 0 === ee[--Qe];);
            ee.length = Qe + 1
          }

          function fe(ee) {
            for (var Qe = new Array(ee), je = -1; ++je < ee;) Qe[je] = 0;
            return Qe
          }

          function Ne(ee) {
            return ee > 0 ? Math.floor(ee) : Math.ceil(ee)
          }

          function Pe(ee, Qe) {
            var le, Me, ae = ee.length,
              Re = Qe.length,
              ne = new Array(ae),
              Ye = 0,
              re = je;
            for (Me = 0; Me < Re; Me++) Ye = (le = ee[Me] + Qe[Me] + Ye) >= re ? 1 : 0, ne[Me] = le - Ye * re;
            for (; Me < ae;) Ye = (le = ee[Me] + Ye) === re ? 1 : 0, ne[Me++] = le - Ye * re;
            return Ye > 0 && ne.push(Ye), ne
          }

          function me(ee, Qe) {
            return ee.length >= Qe.length ? Pe(ee, Qe) : Pe(Qe, ee)
          }

          function pe(ee, Qe) {
            var le, Me, ae = ee.length,
              Re = new Array(ae),
              ne = je;
            for (Me = 0; Me < ae; Me++) le = ee[Me] - ne + Qe, Qe = Math.floor(le / ne), Re[Me] = le - Qe * ne, Qe += 1;
            for (; Qe > 0;) Re[Me++] = Qe % ne, Qe = Math.floor(Qe / ne);
            return Re
          }

          function ce(ee, Qe) {
            var le, Me, ae = ee.length,
              Re = Qe.length,
              ne = new Array(ae),
              Ye = 0,
              re = je;
            for (le = 0; le < Re; le++)(Me = ee[le] - Ye - Qe[le]) < 0 ? (Me += re, Ye = 1) : Ye = 0, ne[le] = Me;
            for (le = Re; le < ae; le++) {
              if (!((Me = ee[le] - Ye) < 0)) {
                ne[le++] = Me;
                break
              }
              Me += re, ne[le] = Me
            }
            for (; le < ae; le++) ne[le] = ee[le];
            return we(ne), ne
          }

          function ve(ee, Qe, le) {
            var Me, ae, Re = ee.length,
              ne = new Array(Re),
              oe = -Qe,
              Ke = je;
            for (Me = 0; Me < Re; Me++) ae = ee[Me] + oe, oe = Math.floor(ae / Ke), ae %= Ke, ne[Me] = ae < 0 ? ae + Ke : ae;
            return "number" === typeof(ne = Ae(ne)) ? (le && (ne = -ne), new re(ne)) : new Ye(ne, le)
          }

          function Se(ee, Qe) {
            var le, Me, ae, Re, ne = ee.length,
              Ye = Qe.length,
              re = fe(ne + Ye),
              oe = je;
            for (ae = 0; ae < ne; ++ae) {
              Re = ee[ae];
              for (var Ke = 0; Ke < Ye; ++Ke) le = Re * Qe[Ke] + re[ae + Ke], Me = Math.floor(le / oe), re[ae + Ke] = le - Me * oe, re[ae + Ke + 1] += Me
            }
            return we(re), re
          }

          function he(ee, Qe) {
            var le, Me, ae = ee.length,
              Re = new Array(ae),
              ne = je,
              Ye = 0;
            for (Me = 0; Me < ae; Me++) le = ee[Me] * Qe + Ye, Ye = Math.floor(le / ne), Re[Me] = le - Ye * ne;
            for (; Ye > 0;) Re[Me++] = Ye % ne, Ye = Math.floor(Ye / ne);
            return Re
          }

          function Ge(ee, Qe) {
            for (var je = []; Qe-- > 0;) je.push(0);
            return je.concat(ee)
          }

          function Fe(ee, Qe) {
            var je = Math.max(ee.length, Qe.length);
            if (je <= 30) return Se(ee, Qe);
            je = Math.ceil(je / 2);
            var le = ee.slice(je),
              Me = ee.slice(0, je),
              ae = Qe.slice(je),
              Re = Qe.slice(0, je),
              ne = Fe(Me, Re),
              Ye = Fe(le, ae),
              re = Fe(me(Me, le), me(Re, ae)),
              oe = me(me(ne, Ge(ce(ce(re, ne), Ye), je)), Ge(Ye, 2 * je));
            return we(oe), oe
          }

          function ge(ee, Qe, le) {
            return new Ye(ee < je ? he(Qe, ee) : Se(Qe, ie(ee)), le)
          }

          function te(ee) {
            var Qe, le, Me, ae, Re = ee.length,
              ne = fe(Re + Re),
              Ye = je;
            for (Me = 0; Me < Re; Me++) {
              le = 0 - (ae = ee[Me]) * ae;
              for (var re = Me; re < Re; re++) Qe = ae * ee[re] * 2 + ne[Me + re] + le, le = Math.floor(Qe / Ye), ne[Me + re] = Qe - le * Ye;
              ne[Me + Re] = le
            }
            return we(ne), ne
          }

          function Be(ee, Qe) {
            var le, Me, ae, Re, ne = ee.length,
              Ye = fe(ne),
              re = je;
            for (ae = 0, le = ne - 1; le >= 0; --le) ae = (Re = ae * re + ee[le]) - (Me = Ne(Re / Qe)) * Qe, Ye[le] = 0 | Me;
            return [Ye, 0 | ae]
          }

          function ze(ee, Qe) {
            var le, Me = ue(Qe);
            if (Re) return [new oe(ee.value / Me.value), new oe(ee.value % Me.value)];
            var ae, Ke = ee.value,
              Pe = Me.value;
            if (0 === Pe) throw new Error("Cannot divide by zero");
            if (ee.isSmall) return Me.isSmall ? [new re(Ne(Ke / Pe)), new re(Ke % Pe)] : [ne[0], ee];
            if (Me.isSmall) {
              if (1 === Pe) return [ee, ne[0]];
              if (-1 == Pe) return [ee.ci(), ne[0]];
              var me = Math.abs(Pe);
              if (me < je) {
                ae = Ae((le = Be(Ke, me))[0]);
                var pe = le[1];
                return ee.sign && (pe = -pe), "number" === typeof ae ? (ee.sign !== Me.sign && (ae = -ae), [new re(ae), new re(pe)]) : [new Ye(ae, ee.sign !== Me.sign), new re(pe)]
              }
              Pe = ie(me)
            }
            var ve = Le(Ke, Pe);
            if (-1 === ve) return [ne[0], ee];
            if (0 === ve) return [ne[ee.sign === Me.sign ? 1 : -1], ne[0]];
            le = Ke.length + Pe.length <= 200 ? function(ee, Qe) {
              var le, Me, ae, Re, ne, Ye, re, oe = ee.length,
                Ke = Qe.length,
                ie = je,
                we = fe(Qe.length),
                Ne = Qe[Ke - 1],
                Pe = Math.ceil(ie / (2 * Ne)),
                me = he(ee, Pe),
                pe = he(Qe, Pe);
              for (me.length <= oe && me.push(0), pe.push(0), Ne = pe[Ke - 1], Me = oe - Ke; Me >= 0; Me--) {
                for (le = ie - 1, me[Me + Ke] !== Ne && (le = Math.floor((me[Me + Ke] * ie + me[Me + Ke - 1]) / Ne)), ae = 0, Re = 0, Ye = pe.length, ne = 0; ne < Ye; ne++) ae += le * pe[ne], re = Math.floor(ae / ie), Re += me[Me + ne] - (ae - re * ie), ae = re, Re < 0 ? (me[Me + ne] = Re + ie, Re = -1) : (me[Me + ne] = Re, Re = 0);
                for (; 0 !== Re;) {
                  for (le -= 1, ae = 0, ne = 0; ne < Ye; ne++)(ae += me[Me + ne] - ie + pe[ne]) < 0 ? (me[Me + ne] = ae + ie, ae = 0) : (me[Me + ne] = ae, ae = 1);
                  Re += ae
                }
                we[Me] = le
              }
              return me = Be(me, Pe)[0], [Ae(we), Ae(me)]
            }(Ke, Pe) : function(ee, Qe) {
              for (var le, Me, ae, Re, ne, Ye = ee.length, re = Qe.length, oe = [], Ke = [], ie = je; Ye;)
                if (Ke.unshift(ee[--Ye]), we(Ke), Le(Ke, Qe) < 0) oe.push(0);
                else {
                  ae = Ke[(Me = Ke.length) - 1] * ie + Ke[Me - 2], Re = Qe[re - 1] * ie + Qe[re - 2], Me > re && (ae = (ae + 1) * ie), le = Math.ceil(ae / Re);
                  do {
                    if (Le(ne = he(Qe, le), Ke) <= 0) break;
                    le--
                  } while (le);
                  oe.push(le), Ke = ce(Ke, ne)
                } return oe.reverse(), [Ae(oe), Ae(Ke)]
            }(Ke, Pe), ae = le[0];
            var Se = ee.sign !== Me.sign,
              Ge = le[1],
              Fe = ee.sign;
            return "number" === typeof ae ? (Se && (ae = -ae), ae = new re(ae)) : ae = new Ye(ae, Se), "number" === typeof Ge ? (Fe && (Ge = -Ge), Ge = new re(Ge)) : Ge = new Ye(Ge, Fe), [ae, Ge]
          }

          function Le(ee, Qe) {
            if (ee.length !== Qe.length) return ee.length > Qe.length ? 1 : -1;
            for (var je = ee.length - 1; je >= 0; je--)
              if (ee[je] !== Qe[je]) return ee[je] > Qe[je] ? 1 : -1;
            return 0
          }

          function Te(ee) {
            var Qe = ee.abs();
            return !Qe.isUnit() && (!!(Qe.equals(2) || Qe.equals(3) || Qe.equals(5)) || !(Qe.isEven() || Qe.isDivisibleBy(3) || Qe.isDivisibleBy(5)) && (!!Qe.lesser(49) || void 0))
          }

          function Ue(ee, je) {
            for (var le, Me, ae, Re = ee.prev(), ne = Re, Ye = 0; ne.isEven();) ne = ne.divide(2), Ye++;
            ee: for (Me = 0; Me < je.length; Me++)
              if (!ee.lesser(je[Me]) && !(ae = Qe(je[Me]).modPow(ne, ee)).isUnit() && !ae.equals(Re)) {
                for (le = Ye - 1; 0 != le; le--) {
                  if ((ae = ae.square().mod(ee)).isUnit()) return !1;
                  if (ae.equals(Re)) continue ee
                }
                return !1
              }
            return !0
          }
          Ye.prototype = Object.create(ne.prototype), re.prototype = Object.create(ne.prototype), oe.prototype = Object.create(ne.prototype), Ye.prototype.add = function(ee) {
            var Qe = ue(ee);
            if (this.sign !== Qe.sign) return this.subtract(Qe.ci());
            var je = this.value,
              le = Qe.value;
            return Qe.isSmall ? new Ye(pe(je, Math.abs(le)), this.sign) : new Ye(me(je, le), this.sign)
          }, Ye.prototype.plus = Ye.prototype.add, re.prototype.add = function(ee) {
            var Qe = ue(ee),
              je = this.value;
            if (je < 0 !== Qe.sign) return this.subtract(Qe.ci());
            var le = Qe.value;
            if (Qe.isSmall) {
              if (Ke(je + le)) return new re(je + le);
              le = ie(Math.abs(le))
            }
            return new Ye(pe(le, Math.abs(je)), je < 0)
          }, re.prototype.plus = re.prototype.add, oe.prototype.add = function(ee) {
            return new oe(this.value + ue(ee).value)
          }, oe.prototype.plus = oe.prototype.add, Ye.prototype.subtract = function(ee) {
            var Qe = ue(ee);
            if (this.sign !== Qe.sign) return this.add(Qe.ci());
            var je = this.value,
              le = Qe.value;
            return Qe.isSmall ? ve(je, Math.abs(le), this.sign) : function(ee, Qe, je) {
              var le;
              return Le(ee, Qe) >= 0 ? le = ce(ee, Qe) : (le = ce(Qe, ee), je = !je), "number" === typeof(le = Ae(le)) ? (je && (le = -le), new re(le)) : new Ye(le, je)
            }(je, le, this.sign)
          }, Ye.prototype.minus = Ye.prototype.subtract, re.prototype.subtract = function(ee) {
            var Qe = ue(ee),
              je = this.value;
            if (je < 0 !== Qe.sign) return this.add(Qe.ci());
            var le = Qe.value;
            return Qe.isSmall ? new re(je - le) : ve(le, Math.abs(je), je >= 0)
          }, re.prototype.minus = re.prototype.subtract, oe.prototype.subtract = function(ee) {
            return new oe(this.value - ue(ee).value)
          }, oe.prototype.minus = oe.prototype.subtract, Ye.prototype.ci = function() {
            return new Ye(this.value, !this.sign)
          }, re.prototype.ci = function() {
            var ee = this.sign,
              Qe = new re(-this.value);
            return Qe.sign = !ee, Qe
          }, oe.prototype.ci = function() {
            return new oe(-this.value)
          }, Ye.prototype.abs = function() {
            return new Ye(this.value, !1)
          }, re.prototype.abs = function() {
            return new re(Math.abs(this.value))
          }, oe.prototype.abs = function() {
            return new oe(this.value >= 0 ? this.value : -this.value)
          }, Ye.prototype.multiply = function(ee) {
            var Qe, le, Me, ae = ue(ee),
              Re = this.value,
              re = ae.value,
              oe = this.sign !== ae.sign;
            if (ae.isSmall) {
              if (0 === re) return ne[0];
              if (1 === re) return this;
              if (-1 === re) return this.ci();
              if ((Qe = Math.abs(re)) < je) return new Ye(he(Re, Qe), oe);
              re = ie(Qe)
            }
            return le = Re.length, Me = re.length, new Ye(-.012 * le - .012 * Me + 15e-6 * le * Me > 0 ? Fe(Re, re) : Se(Re, re), oe)
          }, Ye.prototype.times = Ye.prototype.multiply, re.prototype._multiplyBySmall = function(ee) {
            return Ke(ee.value * this.value) ? new re(ee.value * this.value) : ge(Math.abs(ee.value), ie(Math.abs(this.value)), this.sign !== ee.sign)
          }, Ye.prototype._multiplyBySmall = function(ee) {
            return 0 === ee.value ? ne[0] : 1 === ee.value ? this : -1 === ee.value ? this.ci() : ge(Math.abs(ee.value), this.value, this.sign !== ee.sign)
          }, re.prototype.multiply = function(ee) {
            return ue(ee)._multiplyBySmall(this)
          }, re.prototype.times = re.prototype.multiply, oe.prototype.multiply = function(ee) {
            return new oe(this.value * ue(ee).value)
          }, oe.prototype.times = oe.prototype.multiply, Ye.prototype.square = function() {
            return new Ye(te(this.value), !1)
          }, re.prototype.square = function() {
            var ee = this.value * this.value;
            return Ke(ee) ? new re(ee) : new Ye(te(ie(Math.abs(this.value))), !1)
          }, oe.prototype.square = function(ee) {
            return new oe(this.value * this.value)
          }, Ye.prototype.divmod = function(ee) {
            var Qe = ze(this, ee);
            return {
              quotient: Qe[0],
              remainder: Qe[1]
            }
          }, oe.prototype.divmod = re.prototype.divmod = Ye.prototype.divmod, Ye.prototype.divide = function(ee) {
            return ze(this, ee)[0]
          }, oe.prototype.over = oe.prototype.divide = function(ee) {
            return new oe(this.value / ue(ee).value)
          }, re.prototype.over = re.prototype.divide = Ye.prototype.over = Ye.prototype.divide, Ye.prototype.mod = function(ee) {
            return ze(this, ee)[1]
          }, oe.prototype.mod = oe.prototype.remainder = function(ee) {
            return new oe(this.value % ue(ee).value)
          }, re.prototype.remainder = re.prototype.mod = Ye.prototype.remainder = Ye.prototype.mod, Ye.prototype.pow = function(ee) {
            var Qe, je, le, Me = ue(ee),
              ae = this.value,
              Re = Me.value;
            if (0 === Re) return ne[1];
            if (0 === ae) return ne[0];
            if (1 === ae) return ne[1];
            if (-1 === ae) return Me.isEven() ? ne[1] : ne[-1];
            if (Me.sign) return ne[0];
            if (!Me.isSmall) throw new Error("The exponent " + Me.toString() + " is too large.");
            if (this.isSmall && Ke(Qe = Math.pow(ae, Re))) return new re(Ne(Qe));
            for (je = this, le = ne[1]; !0 & Re && (le = le.times(je), --Re), 0 !== Re;) Re /= 2, je = je.square();
            return le
          }, re.prototype.pow = Ye.prototype.pow, oe.prototype.pow = function(ee) {
            var Qe = ue(ee),
              je = this.value,
              le = Qe.value,
              Me = BigInt(0),
              ae = BigInt(1),
              Re = BigInt(2);
            if (le === Me) return ne[1];
            if (je === Me) return ne[0];
            if (je === ae) return ne[1];
            if (je === BigInt(-1)) return Qe.isEven() ? ne[1] : ne[-1];
            if (Qe.isNegative()) return new oe(Me);
            for (var Ye = this, re = ne[1];
              (le & ae) === ae && (re = re.times(Ye), --le), le !== Me;) le /= Re, Ye = Ye.square();
            return re
          }, Ye.prototype.modPow = function(ee, Qe) {
            if (ee = ue(ee), (Qe = ue(Qe)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var je = ne[1],
              le = this.mod(Qe);
            for (ee.isNegative() && (ee = ee.multiply(ne[-1]), le = le.modInv(Qe)); ee.isPositive();) {
              if (le.isZero()) return ne[0];
              ee.isOdd() && (je = je.multiply(le).mod(Qe)), ee = ee.divide(2), le = le.square().mod(Qe)
            }
            return je
          }, oe.prototype.modPow = re.prototype.modPow = Ye.prototype.modPow, Ye.prototype.compareAbs = function(ee) {
            var Qe = ue(ee),
              je = this.value,
              le = Qe.value;
            return Qe.isSmall ? 1 : Le(je, le)
          }, re.prototype.compareAbs = function(ee) {
            var Qe = ue(ee),
              je = Math.abs(this.value),
              le = Qe.value;
            return Qe.isSmall ? je === (le = Math.abs(le)) ? 0 : je > le ? 1 : -1 : -1
          }, oe.prototype.compareAbs = function(ee) {
            var Qe = this.value,
              je = ue(ee).value;
            return (Qe = Qe >= 0 ? Qe : -Qe) === (je = je >= 0 ? je : -je) ? 0 : Qe > je ? 1 : -1
          }, Ye.prototype.compare = function(ee) {
            if (ee === 1 / 0) return -1;
            if (ee === -1 / 0) return 1;
            var Qe = ue(ee),
              je = this.value,
              le = Qe.value;
            return this.sign !== Qe.sign ? Qe.sign ? 1 : -1 : Qe.isSmall ? this.sign ? -1 : 1 : Le(je, le) * (this.sign ? -1 : 1)
          }, Ye.prototype.compareTo = Ye.prototype.compare, re.prototype.compare = function(ee) {
            if (ee === 1 / 0) return -1;
            if (ee === -1 / 0) return 1;
            var Qe = ue(ee),
              je = this.value,
              le = Qe.value;
            return Qe.isSmall ? je == le ? 0 : je > le ? 1 : -1 : je < 0 !== Qe.sign ? je < 0 ? -1 : 1 : je < 0 ? 1 : -1
          }, re.prototype.compareTo = re.prototype.compare, oe.prototype.compare = function(ee) {
            if (ee === 1 / 0) return -1;
            if (ee === -1 / 0) return 1;
            var Qe = this.value,
              je = ue(ee).value;
            return Qe === je ? 0 : Qe > je ? 1 : -1
          }, oe.prototype.compareTo = oe.prototype.compare, Ye.prototype.equals = function(ee) {
            return 0 === this.compare(ee)
          }, oe.prototype.eq = oe.prototype.equals = re.prototype.eq = re.prototype.equals = Ye.prototype.eq = Ye.prototype.equals, Ye.prototype.notEquals = function(ee) {
            return 0 !== this.compare(ee)
          }, oe.prototype.neq = oe.prototype.notEquals = re.prototype.neq = re.prototype.notEquals = Ye.prototype.neq = Ye.prototype.notEquals, Ye.prototype.greater = function(ee) {
            return this.compare(ee) > 0
          }, oe.prototype.gt = oe.prototype.greater = re.prototype.gt = re.prototype.greater = Ye.prototype.gt = Ye.prototype.greater, Ye.prototype.lesser = function(ee) {
            return this.compare(ee) < 0
          }, oe.prototype.lt = oe.prototype.lesser = re.prototype.lt = re.prototype.lesser = Ye.prototype.lt = Ye.prototype.lesser, Ye.prototype.greaterOrEquals = function(ee) {
            return this.compare(ee) >= 0
          }, oe.prototype.geq = oe.prototype.greaterOrEquals = re.prototype.geq = re.prototype.greaterOrEquals = Ye.prototype.geq = Ye.prototype.greaterOrEquals, Ye.prototype.lesserOrEquals = function(ee) {
            return this.compare(ee) <= 0
          }, oe.prototype.leq = oe.prototype.lesserOrEquals = re.prototype.leq = re.prototype.lesserOrEquals = Ye.prototype.leq = Ye.prototype.lesserOrEquals, Ye.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, re.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, oe.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Ye.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, re.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, oe.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Ye.prototype.isPositive = function() {
            return !this.sign
          }, re.prototype.isPositive = function() {
            return this.value > 0
          }, oe.prototype.isPositive = re.prototype.isPositive, Ye.prototype.isNegative = function() {
            return this.sign
          }, re.prototype.isNegative = function() {
            return this.value < 0
          }, oe.prototype.isNegative = re.prototype.isNegative, Ye.prototype.isUnit = function() {
            return !1
          }, re.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, oe.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Ye.prototype.isZero = function() {
            return !1
          }, re.prototype.isZero = function() {
            return 0 === this.value
          }, oe.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Ye.prototype.isDivisibleBy = function(ee) {
            var Qe = ue(ee);
            return !Qe.isZero() && (!!Qe.isUnit() || (0 === Qe.compareAbs(2) ? this.isEven() : this.mod(Qe).isZero()))
          }, oe.prototype.isDivisibleBy = re.prototype.isDivisibleBy = Ye.prototype.isDivisibleBy, Ye.prototype.isPrime = function(je) {
            var le = Te(this);
            if (le !== ee) return le;
            var Me = this.abs(),
              ae = Me.bitLength();
            if (ae <= 64) return Ue(Me, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Re = Math.log(2) * ae.toJSNumber(), ne = Math.ceil(!0 === je ? 2 * Math.pow(Re, 2) : Re), Ye = [], re = 0; re < ne; re++) Ye.push(Qe(re + 2));
            return Ue(Me, Ye)
          }, oe.prototype.isPrime = re.prototype.isPrime = Ye.prototype.isPrime, Ye.prototype.isProbablePrime = function(je, le) {
            var Me = Te(this);
            if (Me !== ee) return Me;
            for (var ae = this.abs(), Re = je === ee ? 5 : je, ne = [], Ye = 0; Ye < Re; Ye++) ne.push(Qe.randBetween(2, ae.minus(2), le));
            return Ue(ae, ne)
          }, oe.prototype.isProbablePrime = re.prototype.isProbablePrime = Ye.prototype.isProbablePrime, Ye.prototype.modInv = function(ee) {
            for (var je, le, Me, ae = Qe.zero, Re = Qe.one, ne = ue(ee), Ye = this.abs(); !Ye.isZero();) je = ne.divide(Ye), le = ae, Me = ne, ae = Re, ne = Ye, Re = le.subtract(je.multiply(Re)), Ye = Me.subtract(je.multiply(Ye));
            if (!ne.isUnit()) throw new Error(this.toString() + " and " + ee.toString() + " are not co-prime");
            return -1 === ae.compare(0) && (ae = ae.add(ee)), this.isNegative() ? ae.ci() : ae
          }, oe.prototype.modInv = re.prototype.modInv = Ye.prototype.modInv, Ye.prototype.next = function() {
            var ee = this.value;
            return this.sign ? ve(ee, 1, this.sign) : new Ye(pe(ee, 1), this.sign)
          }, re.prototype.next = function() {
            var ee = this.value;
            return ee + 1 < le ? new re(ee + 1) : new Ye(Me, !1)
          }, oe.prototype.next = function() {
            return new oe(this.value + BigInt(1))
          }, Ye.prototype.prev = function() {
            var ee = this.value;
            return this.sign ? new Ye(pe(ee, 1), !0) : ve(ee, 1, this.sign)
          }, re.prototype.prev = function() {
            var ee = this.value;
            return ee - 1 > -le ? new re(ee - 1) : new Ye(Me, !0)
          }, oe.prototype.prev = function() {
            return new oe(this.value - BigInt(1))
          };
          for (var qe = [1]; 2 * qe[qe.length - 1] <= je;) qe.push(2 * qe[qe.length - 1]);
          var Je = qe.length,
            We = qe[Je - 1];

          function Ce(ee) {
            return Math.abs(ee) <= je
          }

          function ye(ee, je, le) {
            je = ue(je);
            for (var Me = ee.isNegative(), ae = je.isNegative(), Re = Me ? ee.not() : ee, ne = ae ? je.not() : je, Ye = 0, re = 0, oe = null, Ke = null, ie = []; !Re.isZero() || !ne.isZero();) Ye = (oe = ze(Re, We))[1].toJSNumber(), Me && (Ye = We - 1 - Ye), re = (Ke = ze(ne, We))[1].toJSNumber(), ae && (re = We - 1 - re), Re = oe[0], ne = Ke[0], ie.push(le(Ye, re));
            for (var Ae = 0 !== le(Me ? 1 : 0, ae ? 1 : 0) ? Qe(-1) : Qe(0), we = ie.length - 1; we >= 0; we -= 1) Ae = Ae.multiply(We).add(Qe(ie[we]));
            return Ae
          }
          Ye.prototype.shiftLeft = function(ee) {
            var Qe = ue(ee).toJSNumber();
            if (!Ce(Qe)) throw new Error(String(Qe) + " is too large for shifting.");
            if (Qe < 0) return this.shiftRight(-Qe);
            var je = this;
            if (je.isZero()) return je;
            for (; Qe >= Je;) je = je.multiply(We), Qe -= Je - 1;
            return je.multiply(qe[Qe])
          }, oe.prototype.shiftLeft = re.prototype.shiftLeft = Ye.prototype.shiftLeft, Ye.prototype.shiftRight = function(ee) {
            var Qe, je = ue(ee).toJSNumber();
            if (!Ce(je)) throw new Error(String(je) + " is too large for shifting.");
            if (je < 0) return this.shiftLeft(-je);
            for (var le = this; je >= Je;) {
              if (le.isZero() || le.isNegative() && le.isUnit()) return le;
              le = (Qe = ze(le, We))[1].isNegative() ? Qe[0].prev() : Qe[0], je -= Je - 1
            }
            return (Qe = ze(le, qe[je]))[1].isNegative() ? Qe[0].prev() : Qe[0]
          }, oe.prototype.shiftRight = re.prototype.shiftRight = Ye.prototype.shiftRight, Ye.prototype.not = function() {
            return this.ci().prev()
          }, oe.prototype.not = re.prototype.not = Ye.prototype.not, Ye.prototype.and = function(ee) {
            return ye(this, ee, (function(ee, Qe) {
              return ee & Qe
            }))
          }, oe.prototype.and = re.prototype.and = Ye.prototype.and, Ye.prototype.or = function(ee) {
            return ye(this, ee, (function(ee, Qe) {
              return ee | Qe
            }))
          }, oe.prototype.or = re.prototype.or = Ye.prototype.or, Ye.prototype.xor = function(ee) {
            return ye(this, ee, (function(ee, Qe) {
              return ee ^ Qe
            }))
          }, oe.prototype.xor = re.prototype.xor = Ye.prototype.xor;
          var Ie = 1 << 30;

          function He(ee) {
            var Qe = ee.value,
              le = "number" === typeof Qe ? Qe | Ie : "bigint" === typeof Qe ? Qe | BigInt(Ie) : Qe[0] + Qe[1] * je | 1073758208;
            return le & -le
          }

          function se(ee, je) {
            if (je.compareTo(ee) <= 0) {
              var le = se(ee, je.square(je)),
                Me = le.p,
                ae = le.e,
                Re = Me.multiply(je);
              return Re.compareTo(ee) <= 0 ? {
                p: Re,
                e: 2 * ae + 1
              } : {
                p: Me,
                e: 2 * ae
              }
            }
            return {
              p: Qe(1),
              e: 0
            }
          }

          function be(ee, Qe) {
            return ee = ue(ee), Qe = ue(Qe), ee.greater(Qe) ? ee : Qe
          }

          function de(ee, Qe) {
            return ee = ue(ee), Qe = ue(Qe), ee.lesser(Qe) ? ee : Qe
          }

          function ke(ee, Qe) {
            if (ee = ue(ee).abs(), Qe = ue(Qe).abs(), ee.equals(Qe)) return ee;
            if (ee.isZero()) return Qe;
            if (Qe.isZero()) return ee;
            for (var je, le, Me = ne[1]; ee.isEven() && Qe.isEven();) je = de(He(ee), He(Qe)), ee = ee.divide(je), Qe = Qe.divide(je), Me = Me.multiply(je);
            for (; ee.isEven();) ee = ee.divide(He(ee));
            do {
              for (; Qe.isEven();) Qe = Qe.divide(He(Qe));
              ee.greater(Qe) && (le = Qe, Qe = ee, ee = le), Qe = Qe.subtract(ee)
            } while (!Qe.isZero());
            return Me.isUnit() ? ee : ee.multiply(Me)
          }
          Ye.prototype.bitLength = function() {
            var ee = this;
            return ee.compareTo(Qe(0)) < 0 && (ee = ee.ci().subtract(Qe(1))), 0 === ee.compareTo(Qe(0)) ? Qe(0) : Qe(se(ee, Qe(2)).e).add(Qe(1))
          }, oe.prototype.bitLength = re.prototype.bitLength = Ye.prototype.bitLength;
          var Oe = function(ee, Qe, je, le) {
            je = je || ae, ee = String(ee), le || (ee = ee.toLowerCase(), je = je.toLowerCase());
            var Me, Re = ee.length,
              ne = Math.abs(Qe),
              Ye = {};
            for (Me = 0; Me < je.length; Me++) Ye[je[Me]] = Me;
            for (Me = 0; Me < Re; Me++)
              if ("-" !== (Ke = ee[Me]) && Ke in Ye && Ye[Ke] >= ne) {
                if ("1" === Ke && 1 === ne) continue;
                throw new Error(Ke + " is not a valid digit in base " + Qe + ".")
              } Qe = ue(Qe);
            var re = [],
              oe = "-" === ee[0];
            for (Me = oe ? 1 : 0; Me < ee.length; Me++) {
              var Ke;
              if ((Ke = ee[Me]) in Ye) re.push(ue(Ye[Ke]));
              else {
                if ("<" !== Ke) throw new Error(Ke + " is not a valid character");
                var ie = Me;
                do {
                  Me++
                } while (">" !== ee[Me] && Me < ee.length);
                re.push(ue(ee.slice(ie + 1, Me)))
              }
            }
            return Xe(re, Qe, oe)
          };

          function Xe(ee, Qe, je) {
            var le, Me = ne[0],
              ae = ne[1];
            for (le = ee.length - 1; le >= 0; le--) Me = Me.add(ee[le].times(ae)), ae = ae.times(Qe);
            return je ? Me.ci() : Me
          }

          function xe(ee, je) {
            if ((je = Qe(je)).isZero()) {
              if (ee.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (je.equals(-1)) {
              if (ee.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ee.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ee.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var le = Array.apply(null, Array(ee.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return le.unshift([1]), {
                value: [].concat.apply([], le),
                isNegative: !1
              }
            }
            var Me = !1;
            if (ee.isNegative() && je.isPositive() && (Me = !0, ee = ee.abs()), je.isUnit()) return ee.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ee.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Me
            };
            for (var ae, Re = [], ne = ee; ne.isNegative() || ne.compareAbs(je) >= 0;) {
              ae = ne.divmod(je), ne = ae.quotient;
              var Ye = ae.remainder;
              Ye.isNegative() && (Ye = je.minus(Ye).abs(), ne = ne.next()), Re.push(Ye.toJSNumber())
            }
            return Re.push(ne.toJSNumber()), {
              value: Re.reverse(),
              isNegative: Me
            }
          }

          function Ee(ee, Qe, je) {
            var le = xe(ee, Qe);
            return (le.isNegative ? "-" : "") + le.value.map((function(ee) {
              return function(ee, Qe) {
                return ee < (Qe = Qe || ae).length ? Qe[ee] : "<" + ee + ">"
              }(ee, je)
            })).join("")
          }

          function Ve(ee) {
            if (Ke(+ee)) {
              var Qe = +ee;
              if (Qe === Ne(Qe)) return Re ? new oe(BigInt(Qe)) : new re(Qe);
              throw new Error("Invalid integer: " + ee)
            }
            var je = "-" === ee[0];
            je && (ee = ee.slice(1));
            var le = ee.split(/e/i);
            if (le.length > 2) throw new Error("Invalid integer: " + le.join("e"));
            if (2 === le.length) {
              var Me = le[1];
              if ("+" === Me[0] && (Me = Me.slice(1)), (Me = +Me) !== Ne(Me) || !Ke(Me)) throw new Error("Invalid integer: " + Me + " is not a valid exponent.");
              var ae = le[0],
                ne = ae.indexOf(".");
              if (ne >= 0 && (Me -= ae.length - ne - 1, ae = ae.slice(0, ne) + ae.slice(ne + 1)), Me < 0) throw new Error("Cannot include negative exponent part for integers");
              ee = ae += new Array(Me + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ee)) throw new Error("Invalid integer: " + ee);
            if (Re) return new oe(BigInt(je ? "-" + ee : ee));
            for (var ie = [], Ae = ee.length, fe = Ae - 7; Ae > 0;) ie.push(+ee.slice(fe, Ae)), (fe -= 7) < 0 && (fe = 0), Ae -= 7;
            return we(ie), new Ye(ie, je)
          }

          function ue(ee) {
            return "number" === typeof ee ? function(ee) {
              if (Re) return new oe(BigInt(ee));
              if (Ke(ee)) {
                if (ee !== Ne(ee)) throw new Error(ee + " is not an integer.");
                return new re(ee)
              }
              return Ve(ee.toString())
            }(ee) : "string" === typeof ee ? Ve(ee) : "bigint" === typeof ee ? new oe(ee) : ee
          }
          Ye.prototype.toArray = function(ee) {
            return xe(this, ee)
          }, re.prototype.toArray = function(ee) {
            return xe(this, ee)
          }, oe.prototype.toArray = function(ee) {
            return xe(this, ee)
          }, Ye.prototype.toString = function(Qe, je) {
            if (Qe === ee && (Qe = 10), 10 !== Qe || je) return Ee(this, Qe, je);
            for (var le, Me = this.value, ae = Me.length, Re = String(Me[--ae]); --ae >= 0;) le = String(Me[ae]), Re += "0000000".slice(le.length) + le;
            return (this.sign ? "-" : "") + Re
          }, re.prototype.toString = function(Qe, je) {
            return Qe === ee && (Qe = 10), 10 != Qe || je ? Ee(this, Qe, je) : String(this.value)
          }, oe.prototype.toString = re.prototype.toString, oe.prototype.toJSON = Ye.prototype.toJSON = re.prototype.toJSON = function() {
            return this.toString()
          }, Ye.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Ye.prototype.toJSNumber = Ye.prototype.valueOf, re.prototype.valueOf = function() {
            return this.value
          }, re.prototype.toJSNumber = re.prototype.valueOf, oe.prototype.valueOf = oe.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Ze = 0; Ze < 1e3; Ze++) ne[Ze] = ue(Ze), Ze > 0 && (ne[-Ze] = ue(-Ze));
          return ne.one = ne[1], ne.zero = ne[0], ne.minusOne = ne[-1], ne.max = be, ne.min = de, ne.gcd = ke, ne.lcm = function(ee, Qe) {
            return ee = ue(ee).abs(), Qe = ue(Qe).abs(), ee.divide(ke(ee, Qe)).multiply(Qe)
          }, ne.isInstance = function(ee) {
            return ee instanceof Ye || ee instanceof re || ee instanceof oe
          }, ne.randBetween = function(ee, Qe, le) {
            ee = ue(ee), Qe = ue(Qe);
            var Me = le || Math.random,
              ae = de(ee, Qe),
              Re = be(ee, Qe).subtract(ae).add(1);
            if (Re.isSmall) return ae.add(Math.floor(Me() * Re));
            for (var Ye = xe(Re, je).value, re = [], oe = !0, Ke = 0; Ke < Ye.length; Ke++) {
              var ie = oe ? Ye[Ke] + (Ke + 1 < Ye.length ? Ye[Ke + 1] / je : 0) : je,
                Ae = Ne(Me() * ie);
              re.push(Ae), Ae < Ye[Ke] && (oe = !1)
            }
            return ae.add(ne.wK(re, je, !1))
          }, ne.wK = function(ee, Qe, je) {
            return Xe(ee.map(ue), ue(Qe || 10), je)
          }, ne
        }();
        ee.hasOwnProperty("exports") && (ee.exports = Qe)
      }(qj)), qj.exports),
      Wj = ae(Jj);

    function Cj(ee, Qe, je) {
      let le = 0;
      for (let Me = 0; Me < je; Me++) {
        const je = ee[Qe + Me];
        if (void 0 === je) break;
        le += je * 16 ** Me
      }
      return le
    }

    function yj(ee) {
      const Qe = [];
      for (let je = 0; je < ee.length; je++) {
        let le = Number(ee[je]);
        for (let ee = 0; le || ee < Qe.length; ee++) le += 10 * (Qe[ee] || 0), Qe[ee] = le % 16, le = (le - Qe[ee]) / 16
      }
      return Qe
    }
    class Ij {
      static fromString(ee) {
        return new Ij(function(ee) {
          const Qe = yj(ee),
            je = Array(4);
          for (let le = 0; le < 4; le++) je[3 - le] = Cj(Qe, 4 * le, 4);
          return je
        }(ee), ee)
      }
      static fromBit(ee) {
        const Qe = Array(4),
          je = Math.floor(ee / 16);
        for (let le = 0; le < 4; le++) Qe[3 - le] = le === je ? 1 << ee - 16 * je : 0;
        return new Ij(Qe)
      }
      constructor(ee, Qe) {
        this.parts = ee, this.str = Qe
      }
      and(ee) {
        let {
          parts: Qe
        } = ee;
        return new Ij(this.parts.map(((ee, je) => ee & Qe[je])))
      }
      or(ee) {
        let {
          parts: Qe
        } = ee;
        return new Ij(this.parts.map(((ee, je) => ee | Qe[je])))
      }
      xor(ee) {
        let {
          parts: Qe
        } = ee;
        return new Ij(this.parts.map(((ee, je) => ee ^ Qe[je])))
      }
      not() {
        return new Ij(this.parts.map((ee => ~ee)))
      }
      equals(ee) {
        let {
          parts: Qe
        } = ee;
        return this.parts.every(((ee, je) => ee === Qe[je]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ee = new Array(16);
        return this.parts.forEach(((Qe, je) => {
          const le = yj(Qe.toString());
          for (let Me = 0; Me < 4; Me++) ee[Me + 4 * je] = le[3 - Me] || 0
        })), this.str = Wj.wK(ee, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Hj = function() {
      try {
        return BigInt, !0
      } catch (ee) {
        return !1
      }
    }();
    Hj && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const sj = {},
      bj = Hj ? function(ee) {
        return BigInt(ee)
      } : function(ee) {
        return ee instanceof Ij ? ee : ("number" === typeof ee && (ee = ee.toString()), null != sj[ee] || (sj[ee] = Ij.fromString(ee)), sj[ee])
      },
      dj = bj(0),
      kj = Hj ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj).and(ee)
      },
      Oj = Hj ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj).or(ee)
      },
      Xj = Hj ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj).xor(ee)
      },
      xj = Hj ? function(ee, Qe) {
        return ee === Qe
      } : function(ee, Qe) {
        return null == ee || null == Qe ? ee == Qe : ee.equals(Qe)
      };
    var Ej, Vj, uj, Zj, Dj = {
      combine: function() {
        let ee = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Qe = 1; Qe < arguments.length; Qe++) ee = Oj(ee, Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe]);
        return ee
      },
      add: function(ee, Qe) {
        return Qe === dj ? ee : Oj(ee, Qe)
      },
      remove: function(ee, Qe) {
        return Qe === dj ? ee : Xj(ee, kj(ee, Qe))
      },
      filter: kj,
      invert: Hj ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj).not()
      },
      has: function(ee, Qe) {
        return xj(kj(ee, Qe), Qe)
      },
      hasAny: function(ee, Qe) {
        return !xj(kj(ee, Qe), dj)
      },
      equals: xj,
      deserialize: bj,
      getFlag: Hj ? function(ee) {
        return BigInt(1) << BigInt(ee)
      } : function(ee) {
        return Ij.fromBit(ee)
      }
    };
    ! function(ee) {
      ee[ee.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ee[ee.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ee[ee.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ee[ee.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ee[ee.RATELIMITED = 4002] = "RATELIMITED", ee[ee.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ee[ee.INVALID_VERSION = 4004] = "INVALID_VERSION", ee[ee.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Ej || (Ej = {})),
    function(ee) {
      ee[ee.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ee[ee.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ee[ee.INVALID_GUILD = 4003] = "INVALID_GUILD", ee[ee.INVALID_EVENT = 4004] = "INVALID_EVENT", ee[ee.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ee[ee.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ee[ee.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ee[ee.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ee[ee.INVALID_USER = 4010] = "INVALID_USER"
    }(Vj || (Vj = {})),
    function(ee) {
      ee.LANDSCAPE = "landscape", ee.PORTRAIT = "portrait"
    }(uj || (uj = {})),
    function(ee) {
      ee.MOBILE = "mobile", ee.DESKTOP = "desktop"
    }(Zj || (Zj = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Dj.getFlag(0),
      KICK_MEMBERS: Dj.getFlag(1),
      BAN_MEMBERS: Dj.getFlag(2),
      ADMINISTRATOR: Dj.getFlag(3),
      MANAGE_CHANNELS: Dj.getFlag(4),
      MANAGE_GUILD: Dj.getFlag(5),
      ADD_REACTIONS: Dj.getFlag(6),
      VIEW_AUDIT_LOG: Dj.getFlag(7),
      PRIORITY_SPEAKER: Dj.getFlag(8),
      STREAM: Dj.getFlag(9),
      VIEW_CHANNEL: Dj.getFlag(10),
      SEND_MESSAGES: Dj.getFlag(11),
      SEND_TTS_MESSAGES: Dj.getFlag(12),
      MANAGE_MESSAGES: Dj.getFlag(13),
      EMBED_LINKS: Dj.getFlag(14),
      ATTACH_FILES: Dj.getFlag(15),
      READ_MESSAGE_HISTORY: Dj.getFlag(16),
      MENTION_EVERYONE: Dj.getFlag(17),
      USE_EXTERNAL_EMOJIS: Dj.getFlag(18),
      VIEW_GUILD_INSIGHTS: Dj.getFlag(19),
      CONNECT: Dj.getFlag(20),
      SPEAK: Dj.getFlag(21),
      MUTE_MEMBERS: Dj.getFlag(22),
      DEAFEN_MEMBERS: Dj.getFlag(23),
      MOVE_MEMBERS: Dj.getFlag(24),
      USE_VAD: Dj.getFlag(25),
      CHANGE_NICKNAME: Dj.getFlag(26),
      MANAGE_NICKNAMES: Dj.getFlag(27),
      MANAGE_ROLES: Dj.getFlag(28),
      MANAGE_WEBHOOKS: Dj.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: Dj.getFlag(30),
      USE_APPLICATION_COMMANDS: Dj.getFlag(31),
      REQUEST_TO_SPEAK: Dj.getFlag(32),
      MANAGE_EVENTS: Dj.getFlag(33),
      MANAGE_THREADS: Dj.getFlag(34),
      CREATE_PUBLIC_THREADS: Dj.getFlag(35),
      CREATE_PRIVATE_THREADS: Dj.getFlag(36),
      USE_EXTERNAL_STICKERS: Dj.getFlag(37),
      SEND_MESSAGES_IN_THREADS: Dj.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: Dj.getFlag(39),
      MODERATE_MEMBERS: Dj.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: Dj.getFlag(41),
      USE_SOUNDBOARD: Dj.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: Dj.getFlag(43),
      CREATE_EVENTS: Dj.getFlag(44),
      USE_EXTERNAL_SOUNDS: Dj.getFlag(45),
      SEND_VOICE_MESSAGES: Dj.getFlag(46),
      SEND_POLLS: Dj.getFlag(49),
      USE_EXTERNAL_APPS: Dj.getFlag(50)
    });

    function el(ee) {
      return tj((Qe => {
        var je;
        const [le] = null !== (je = Object.entries(ee).find((ee => {
          let [, je] = ee;
          return je === Qe
        }))) && void 0 !== je ? je : [];
        return null != Qe && void 0 === le ? ee.UNHANDLED : Qe
      }), EQ().or(VQ()))
    }

    function Ql(ee) {
      const Qe = OQ().transform((Qe => {
        const je = ee.safeParse(Qe);
        return je.success ? je.data : ee._def.defaultValue()
      }));
      return Qe.overlayType = ee, Qe
    }
    const jl = Uj.object({
        image_url: Uj.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      ll = Uj.object({
        mediaUrl: Uj.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Ml = Uj.object({
        access_token: Uj.union([Uj.string(), Uj.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      al = Uj.object({
        access_token: Uj.string(),
        user: Uj.object({
          username: Uj.string(),
          discriminator: Uj.string(),
          id: Uj.string(),
          avatar: Uj.union([Uj.string(), Uj.null()]).optional(),
          public_flags: Uj.number(),
          global_name: Uj.union([Uj.string(), Uj.null()]).optional()
        }),
        scopes: Uj.array(Ql(Uj.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Uj.literal(-1)).default(-1))),
        expires: Uj.string(),
        application: Uj.object({
          description: Uj.string(),
          icon: Uj.union([Uj.string(), Uj.null()]).optional(),
          id: Uj.string(),
          rpc_origins: Uj.array(Uj.string()).optional(),
          name: Uj.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Rl = Uj.object({
        participants: Uj.array(Uj.object({
          id: Uj.string(),
          username: Uj.string(),
          global_name: Uj.union([Uj.string(), Uj.null()]).optional(),
          discriminator: Uj.string(),
          avatar: Uj.union([Uj.string(), Uj.null()]).optional(),
          flags: Uj.number(),
          bot: Uj.boolean(),
          avatar_decoration_data: Uj.union([Uj.object({
            asset: Uj.union([Uj.string(), Uj.null()]).optional(),
            skuId: Uj.string().optional(),
            expiresAt: Uj.number().optional()
          }), Uj.null()]).optional(),
          premium_type: Uj.union([Uj.number(), Uj.null()]).optional(),
          nickname: Uj.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      nl = Uj.object({
        command: Uj.string(),
        options: Uj.array(Uj.object({
          name: Uj.string(),
          value: Uj.string()
        })).optional(),
        content: Uj.string().max(2e3).optional(),
        require_launch_channel: Uj.boolean().optional(),
        preview_image: Uj.object({
          height: Uj.number(),
          url: Uj.string(),
          width: Uj.number()
        }).optional(),
        components: Uj.array(Uj.object({
          type: Uj.literal(1),
          components: Uj.array(Uj.object({
            type: Uj.literal(2),
            style: Uj.number().gte(1).lte(5),
            label: Uj.string().max(80).optional(),
            custom_id: Uj.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Uj.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Yl = Uj.object({
        success: Uj.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      rl = Uj.object({
        custom_id: Uj.string().max(64).optional(),
        message: Uj.string().max(1e3),
        link_id: Uj.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      ol = Uj.object({
        success: Uj.boolean(),
        didCopyLink: Uj.boolean(),
        didSendMessage: Uj.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Kl = Uj.object({
        relationships: Uj.array(Uj.object({
          type: Uj.number(),
          user: Uj.object({
            id: Uj.string(),
            username: Uj.string(),
            global_name: Uj.union([Uj.string(), Uj.null()]).optional(),
            discriminator: Uj.string(),
            avatar: Uj.union([Uj.string(), Uj.null()]).optional(),
            flags: Uj.number(),
            bot: Uj.boolean(),
            avatar_decoration_data: Uj.union([Uj.object({
              asset: Uj.union([Uj.string(), Uj.null()]).optional(),
              skuId: Uj.string().optional(),
              expiresAt: Uj.number().optional()
            }), Uj.null()]).optional(),
            premium_type: Uj.union([Uj.number(), Uj.null()]).optional()
          }),
          presence: Uj.object({
            status: Uj.string(),
            activity: Uj.union([Uj.object({
              session_id: Uj.string().optional(),
              type: Uj.number().optional(),
              name: Uj.string(),
              url: Uj.union([Uj.string(), Uj.null()]).optional(),
              application_id: Uj.string().optional(),
              status_display_type: Uj.number().optional(),
              state: Uj.string().optional(),
              state_url: Uj.string().optional(),
              details: Uj.string().optional(),
              details_url: Uj.string().optional(),
              emoji: Uj.union([Uj.object({
                name: Uj.string(),
                id: Uj.union([Uj.string(), Uj.null()]).optional(),
                animated: Uj.union([Uj.boolean(), Uj.null()]).optional()
              }), Uj.null()]).optional(),
              assets: Uj.object({
                large_image: Uj.string().optional(),
                large_text: Uj.string().optional(),
                large_url: Uj.string().optional(),
                small_image: Uj.string().optional(),
                small_text: Uj.string().optional(),
                small_url: Uj.string().optional()
              }).optional(),
              timestamps: Uj.object({
                start: Uj.number().optional(),
                end: Uj.number().optional()
              }).optional(),
              party: Uj.object({
                id: Uj.string().optional(),
                size: Uj.array(Uj.number()).min(2).max(2).optional(),
                privacy: Uj.number().optional()
              }).optional(),
              secrets: Uj.object({
                match: Uj.string().optional(),
                join: Uj.string().optional()
              }).optional(),
              sync_id: Uj.string().optional(),
              created_at: Uj.number().optional(),
              instance: Uj.boolean().optional(),
              flags: Uj.number().optional(),
              metadata: Uj.object({}).optional(),
              platform: Uj.string().optional(),
              supported_platforms: Uj.array(Uj.string()).optional(),
              buttons: Uj.array(Uj.string()).optional(),
              hangStatus: Uj.string().optional()
            }), Uj.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      il = Uj.object({
        user_id: Uj.string(),
        content: Uj.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Al = Uj.object({
        id: Uj.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      wl = Uj.union([Uj.object({
        id: Uj.string(),
        username: Uj.string(),
        global_name: Uj.union([Uj.string(), Uj.null()]).optional(),
        discriminator: Uj.string(),
        avatar: Uj.union([Uj.string(), Uj.null()]).optional(),
        flags: Uj.number(),
        bot: Uj.boolean(),
        avatar_decoration_data: Uj.union([Uj.object({
          asset: Uj.union([Uj.string(), Uj.null()]).optional(),
          skuId: Uj.string().optional(),
          expiresAt: Uj.number().optional()
        }), Uj.null()]).optional(),
        premium_type: Uj.union([Uj.number(), Uj.null()]).optional()
      }), Uj.null()]),
      fl = Uj.object({
        quest_id: Uj.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Nl = Uj.object({
        quest_id: Uj.string(),
        is_enrolled: Uj.boolean(),
        enrolled_at: Uj.union([Uj.string(), Uj.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Pl = Uj.object({
        quest_id: Uj.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      ml = Uj.object({
        success: Uj.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      pl = Uj.object({
        quest_id: Uj.string(),
        enrolled_at: Uj.union([Uj.string(), Uj.null()]).optional(),
        completed_at: Uj.union([Uj.string(), Uj.null()]).optional(),
        external_cta_url: Uj.string()
      }).describe('Response for "GET_QUEST" Command'),
      cl = Uj.object({
        ticket: Uj.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var vl;
    ! function(ee) {
      ee.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ee.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ee.AUTHENTICATE = "AUTHENTICATE", ee.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ee.SHARE_INTERACTION = "SHARE_INTERACTION", ee.SHARE_LINK = "SHARE_LINK", ee.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ee.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ee.GET_USER = "GET_USER", ee.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ee.QUEST_START_TIMER = "QUEST_START_TIMER", ee.GET_QUEST = "GET_QUEST", ee.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(vl || (vl = {}));
    const Sl = Uj.object({}).optional().nullable(),
      hl = Uj.void(),
      Gl = {
        [vl.INITIATE_IMAGE_UPLOAD]: {
          request: hl,
          response: jl
        },
        [vl.OPEN_SHARE_MOMENT_DIALOG]: {
          request: ll,
          response: Sl
        },
        [vl.AUTHENTICATE]: {
          request: Ml,
          response: al
        },
        [vl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: hl,
          response: Rl
        },
        [vl.SHARE_INTERACTION]: {
          request: nl,
          response: Yl
        },
        [vl.SHARE_LINK]: {
          request: rl,
          response: ol
        },
        [vl.GET_RELATIONSHIPS]: {
          request: hl,
          response: Kl
        },
        [vl.INVITE_USER_EMBEDDED]: {
          request: il,
          response: Sl
        },
        [vl.GET_USER]: {
          request: Al,
          response: wl
        },
        [vl.GET_QUEST_ENROLLMENT_STATUS]: {
          request: fl,
          response: Nl
        },
        [vl.QUEST_START_TIMER]: {
          request: Pl,
          response: ml
        },
        [vl.GET_QUEST]: {
          request: hl,
          response: pl
        },
        [vl.REQUEST_PROXY_TICKET_REFRESH]: {
          request: hl,
          response: cl
        }
      },
      Fl = "DISPATCH";
    var gl;
    ! function(ee) {
      ee.AUTHORIZE = "AUTHORIZE", ee.GET_GUILDS = "GET_GUILDS", ee.GET_GUILD = "GET_GUILD", ee.GET_CHANNEL = "GET_CHANNEL", ee.GET_CHANNELS = "GET_CHANNELS", ee.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ee.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ee.SUBSCRIBE = "SUBSCRIBE", ee.UNSUBSCRIBE = "UNSUBSCRIBE", ee.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ee.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ee.SET_ACTIVITY = "SET_ACTIVITY", ee.GET_SKUS = "GET_SKUS", ee.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ee.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ee.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ee.START_PURCHASE = "START_PURCHASE", ee.SET_CONFIG = "SET_CONFIG", ee.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ee.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ee.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ee.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ee.CAPTURE_LOG = "CAPTURE_LOG", ee.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ee.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ee.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ee.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ee.AUTHENTICATE = "AUTHENTICATE", ee.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ee.GET_QUEST = "GET_QUEST", ee.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ee.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ee.GET_USER = "GET_USER", ee.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ee.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ee.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ee.QUEST_START_TIMER = "QUEST_START_TIMER", ee.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ee.SHARE_INTERACTION = "SHARE_INTERACTION", ee.SHARE_LINK = "SHARE_LINK"
    }(gl || (gl = {}));
    const tl = rj({
        cmd: EQ(),
        data: aj(),
        evt: lj(),
        nonce: EQ()
      }).passthrough(),
      Bl = (el(Object.assign(Object.assign({}, al.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Kl.shape.relationships.element),
      zl = rj({
        id: EQ(),
        username: EQ(),
        discriminator: EQ(),
        global_name: EQ().optional().nullable(),
        avatar: EQ().optional().nullable(),
        avatar_decoration_data: rj({
          asset: EQ(),
          sku_id: EQ().optional()
        }).nullable(),
        bot: DQ(),
        flags: VQ().optional().nullable(),
        premium_type: VQ().optional().nullable()
      }),
      Ll = rj({
        user: zl,
        nick: EQ().optional().nullable(),
        roles: Yj(EQ()),
        joined_at: EQ(),
        deaf: DQ(),
        mute: DQ()
      }),
      Tl = rj({
        user_id: EQ(),
        nick: EQ().optional().nullable(),
        guild_id: EQ(),
        avatar: EQ().optional().nullable(),
        avatar_decoration_data: rj({
          asset: EQ(),
          sku_id: EQ().optional().nullable()
        }).optional().nullable(),
        color_string: EQ().optional().nullable()
      }),
      Ul = rj({
        id: EQ(),
        name: EQ().optional().nullable(),
        roles: Yj(EQ()).optional().nullable(),
        user: zl.optional().nullable(),
        require_colons: DQ().optional().nullable(),
        managed: DQ().optional().nullable(),
        animated: DQ().optional().nullable(),
        available: DQ().optional().nullable()
      }),
      ql = rj({
        mute: DQ(),
        deaf: DQ(),
        self_mute: DQ(),
        self_deaf: DQ(),
        suppress: DQ()
      }),
      Jl = rj({
        mute: DQ(),
        nick: EQ(),
        user: zl,
        voice_state: ql,
        volume: VQ()
      }),
      Wl = el({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Cl = rj({
        name: EQ(),
        type: VQ(),
        url: EQ().optional().nullable(),
        created_at: VQ().optional().nullable(),
        timestamps: rj({
          start: VQ(),
          end: VQ()
        }).partial().optional().nullable(),
        application_id: EQ().optional().nullable(),
        details: EQ().optional().nullable(),
        details_url: EQ().url().optional().nullable(),
        state: EQ().optional().nullable(),
        state_url: EQ().url().optional().nullable(),
        emoji: Ul.optional().nullable(),
        party: rj({
          id: EQ().optional().nullable(),
          size: Yj(VQ()).optional().nullable()
        }).optional().nullable(),
        assets: rj({
          large_image: EQ().nullable(),
          large_text: EQ().nullable(),
          large_url: EQ().url().optional().nullable(),
          small_image: EQ().nullable(),
          small_text: EQ().nullable(),
          small_url: EQ().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: rj({
          join: EQ(),
          match: EQ()
        }).partial().optional().nullable(),
        instance: DQ().optional().nullable(),
        flags: VQ().optional().nullable()
      }),
      yl = rj({
        id: EQ(),
        type: el({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: EQ(),
        deny: EQ()
      }),
      Il = {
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
      Hl = rj({
        id: EQ(),
        type: el(Il),
        guild_id: EQ().optional().nullable(),
        position: VQ().optional().nullable(),
        permission_overwrites: Yj(yl).optional().nullable(),
        name: EQ().optional().nullable(),
        topic: EQ().optional().nullable(),
        nsfw: DQ().optional().nullable(),
        last_message_id: EQ().optional().nullable(),
        bitrate: VQ().optional().nullable(),
        user_limit: VQ().optional().nullable(),
        rate_limit_per_user: VQ().optional().nullable(),
        recipients: Yj(zl).optional().nullable(),
        icon: EQ().optional().nullable(),
        owner_id: EQ().optional().nullable(),
        application_id: EQ().optional().nullable(),
        parent_id: EQ().optional().nullable(),
        last_pin_timestamp: EQ().optional().nullable()
      }),
      sl = rj({
        user: zl,
        guild_id: EQ(),
        status: Wl,
        activities: Yj(Cl),
        client_status: rj({
          desktop: Wl,
          mobile: Wl,
          web: Wl
        }).partial()
      }),
      bl = rj({
        id: EQ(),
        name: EQ(),
        color: VQ(),
        hoist: DQ(),
        position: VQ(),
        permissions: EQ(),
        managed: DQ(),
        mentionable: DQ()
      }),
      dl = (rj({
        id: EQ(),
        name: EQ(),
        owner_id: EQ(),
        icon: EQ().nullable(),
        icon_hash: EQ().optional().nullable(),
        splash: EQ().nullable(),
        discovery_splash: EQ().nullable(),
        owner: DQ().optional().nullable(),
        permissions: EQ().optional().nullable(),
        region: EQ(),
        afk_channel_id: EQ().nullable(),
        afk_timeout: VQ(),
        widget_enabled: DQ().optional().nullable(),
        widget_channel_id: EQ().optional().nullable(),
        verification_level: VQ(),
        default_message_notifications: VQ(),
        explicit_content_filter: VQ(),
        roles: Yj(bl),
        emojis: Yj(Ul),
        features: Yj(EQ()),
        mfa_level: VQ(),
        application_id: EQ().nullable(),
        system_channel_id: EQ().nullable(),
        system_channel_flags: VQ(),
        rules_channel_id: EQ().nullable(),
        joined_at: EQ().optional().nullable(),
        large: DQ().optional().nullable(),
        unavailable: DQ().optional().nullable(),
        member_count: VQ().optional().nullable(),
        voice_states: Yj(ql).optional().nullable(),
        members: Yj(Ll).optional().nullable(),
        channels: Yj(Hl).optional().nullable(),
        presences: Yj(sl).optional().nullable(),
        max_presences: VQ().optional().nullable(),
        max_members: VQ().optional().nullable(),
        vanity_url_code: EQ().nullable(),
        description: EQ().nullable(),
        banner: EQ().nullable(),
        premium_tier: VQ(),
        premium_subscription_count: VQ().optional().nullable(),
        preferred_locale: EQ(),
        public_updates_channel_id: EQ().nullable(),
        max_video_channel_users: VQ().optional().nullable(),
        approximate_member_count: VQ().optional().nullable(),
        approximate_presence_count: VQ().optional().nullable()
      }), rj({
        id: EQ(),
        guild_id: EQ(),
        type: VQ(),
        name: EQ()
      })),
      kl = rj({
        id: EQ(),
        filename: EQ(),
        size: VQ(),
        url: EQ(),
        proxy_url: EQ(),
        height: VQ().optional().nullable(),
        width: VQ().optional().nullable()
      }),
      Ol = rj({
        text: EQ(),
        icon_url: EQ().optional().nullable(),
        proxy_icon_url: EQ().optional().nullable()
      }),
      Xl = rj({
        url: EQ().optional().nullable(),
        proxy_url: EQ().optional().nullable(),
        height: VQ().optional().nullable(),
        width: VQ().optional().nullable()
      }),
      xl = Xl.omit({
        proxy_url: !0
      }),
      El = rj({
        name: EQ().optional().nullable(),
        url: EQ().optional().nullable()
      }),
      Vl = rj({
        name: EQ().optional().nullable(),
        url: EQ().optional().nullable(),
        icon_url: EQ().optional().nullable(),
        proxy_icon_url: EQ().optional().nullable()
      }),
      ul = rj({
        name: EQ(),
        value: EQ(),
        inline: DQ()
      }),
      Zl = rj({
        title: EQ().optional().nullable(),
        type: EQ().optional().nullable(),
        description: EQ().optional().nullable(),
        url: EQ().optional().nullable(),
        timestamp: EQ().optional().nullable(),
        color: VQ().optional().nullable(),
        footer: Ol.optional().nullable(),
        image: Xl.optional().nullable(),
        thumbnail: Xl.optional().nullable(),
        video: xl.optional().nullable(),
        provider: El.optional().nullable(),
        author: Vl.optional().nullable(),
        fields: Yj(ul).optional().nullable()
      }),
      Dl = rj({
        count: VQ(),
        me: DQ(),
        emoji: Ul
      }),
      eM = rj({
        type: VQ(),
        party_id: EQ().optional().nullable()
      }),
      QM = rj({
        id: EQ(),
        cover_image: EQ().optional().nullable(),
        description: EQ(),
        icon: EQ().optional().nullable(),
        name: EQ()
      }),
      jM = rj({
        message_id: EQ().optional().nullable(),
        channel_id: EQ().optional().nullable(),
        guild_id: EQ().optional().nullable()
      }),
      lM = rj({
        id: EQ(),
        channel_id: EQ(),
        guild_id: EQ().optional().nullable(),
        author: zl.optional().nullable(),
        member: Ll.optional().nullable(),
        content: EQ(),
        timestamp: EQ(),
        edited_timestamp: EQ().optional().nullable(),
        tts: DQ(),
        mention_everyone: DQ(),
        mentions: Yj(zl),
        mention_roles: Yj(EQ()),
        mention_channels: Yj(dl),
        attachments: Yj(kl),
        embeds: Yj(Zl),
        reactions: Yj(Dl).optional().nullable(),
        nonce: Kj([EQ(), VQ()]).optional().nullable(),
        pinned: DQ(),
        webhook_id: EQ().optional().nullable(),
        type: VQ(),
        activity: eM.optional().nullable(),
        application: QM.optional().nullable(),
        message_reference: jM.optional().nullable(),
        flags: VQ().optional().nullable(),
        stickers: Yj(aj()).optional().nullable(),
        referenced_message: aj().optional().nullable()
      }),
      MM = rj({
        id: EQ(),
        name: EQ()
      }),
      aM = rj({
        type: el({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: VQ(),
        name: EQ()
      }),
      RM = rj({
        type: el({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: DQ(),
        threshold: VQ(),
        shortcut: Yj(aM),
        delay: VQ()
      }),
      nM = rj({
        device_id: EQ(),
        volume: VQ(),
        available_devices: Yj(MM)
      }),
      YM = (rj({
        type: el({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: EQ(),
        vendor: rj({
          name: EQ(),
          url: EQ()
        }),
        model: rj({
          name: EQ(),
          url: EQ()
        }),
        related: Yj(EQ()),
        echo_cancellation: DQ().optional().nullable(),
        noise_suppression: DQ().optional().nullable(),
        automatic_gain_control: DQ().optional().nullable(),
        hardware_mute: DQ().optional().nullable()
      }), rj({
        id: EQ(),
        name: EQ(),
        type: el({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: rj({
          amount: VQ(),
          currency: EQ()
        }),
        application_id: EQ(),
        flags: VQ(),
        release_date: EQ().nullable()
      })),
      rM = rj({
        id: EQ(),
        sku_id: EQ(),
        application_id: EQ(),
        user_id: EQ(),
        gift_code_flags: VQ(),
        type: el({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: EQ().optional().nullable(),
        branches: Yj(EQ()).optional().nullable(),
        starts_at: EQ().optional().nullable(),
        ends_at: EQ().optional().nullable(),
        parent_id: EQ().optional().nullable(),
        consumed: DQ().optional().nullable(),
        deleted: DQ().optional().nullable(),
        gift_code_batch_id: EQ().optional().nullable()
      }),
      oM = (el({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), el({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      KM = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      iM = (el(KM), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      AM = (el(iM), "ERROR");
    var wM;
    ! function(ee) {
      ee.READY = "READY", ee.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ee.SPEAKING_START = "SPEAKING_START", ee.SPEAKING_STOP = "SPEAKING_STOP", ee.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ee.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ee.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ee.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ee.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ee.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ee.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ee.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ee.ACTIVITY_JOIN = "ACTIVITY_JOIN", ee.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(wM || (wM = {}));
    const fM = tl.extend({
        evt: Sj(wM),
        nonce: EQ().nullable(),
        cmd: cj(Fl),
        data: rj({}).passthrough()
      }),
      NM = tl.extend({
        evt: cj(AM),
        data: rj({
          code: VQ(),
          message: EQ().optional()
        }).passthrough(),
        cmd: Sj(gl),
        nonce: EQ().nullable()
      }),
      PM = fM.extend({
        evt: EQ()
      }),
      mM = Kj([fM, PM, NM]);
    const pM = {
      [wM.READY]: {
        payload: fM.extend({
          evt: cj(wM.READY),
          data: rj({
            v: VQ(),
            config: rj({
              cdn_host: EQ().optional(),
              api_endpoint: EQ(),
              environment: EQ()
            }),
            user: rj({
              id: EQ(),
              username: EQ(),
              discriminator: EQ(),
              avatar: EQ().optional()
            }).optional()
          })
        })
      },
      [wM.VOICE_STATE_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.VOICE_STATE_UPDATE),
          data: Jl
        }),
        subscribeArgs: rj({
          channel_id: EQ()
        })
      },
      [wM.SPEAKING_START]: {
        payload: fM.extend({
          evt: cj(wM.SPEAKING_START),
          data: rj({
            lobby_id: EQ().optional(),
            channel_id: EQ().optional(),
            user_id: EQ()
          })
        }),
        subscribeArgs: rj({
          lobby_id: EQ().nullable().optional(),
          channel_id: EQ().nullable().optional()
        })
      },
      [wM.SPEAKING_STOP]: {
        payload: fM.extend({
          evt: cj(wM.SPEAKING_STOP),
          data: rj({
            lobby_id: EQ().optional(),
            channel_id: EQ().optional(),
            user_id: EQ()
          })
        }),
        subscribeArgs: rj({
          lobby_id: EQ().nullable().optional(),
          channel_id: EQ().nullable().optional()
        })
      },
      [wM.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: rj({
            layout_mode: el(iM)
          })
        })
      },
      [wM.ORIENTATION_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.ORIENTATION_UPDATE),
          data: rj({
            screen_orientation: el(KM),
            orientation: Sj(uj)
          })
        })
      },
      [wM.CURRENT_USER_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.CURRENT_USER_UPDATE),
          data: zl
        })
      },
      [wM.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.CURRENT_GUILD_MEMBER_UPDATE),
          data: Tl
        }),
        subscribeArgs: rj({
          guild_id: EQ()
        })
      },
      [wM.ENTITLEMENT_CREATE]: {
        payload: fM.extend({
          evt: cj(wM.ENTITLEMENT_CREATE),
          data: rj({
            entitlement: rM
          })
        })
      },
      [wM.THERMAL_STATE_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.THERMAL_STATE_UPDATE),
          data: rj({
            thermal_state: oM
          })
        })
      },
      [wM.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: rj({
            participants: Rl.shape.participants
          })
        })
      },
      [wM.RELATIONSHIP_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.RELATIONSHIP_UPDATE),
          data: Bl
        })
      },
      [wM.ACTIVITY_JOIN]: {
        payload: fM.extend({
          evt: cj(wM.ACTIVITY_JOIN),
          data: rj({
            applicationId: EQ(),
            secret: EQ()
          })
        })
      },
      [wM.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: fM.extend({
          evt: cj(wM.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: rj({
            quest_id: EQ(),
            is_enrolled: DQ(),
            enrolled_at: EQ().date()
          })
        })
      }
    };
    const cM = rj({}).nullable(),
      vM = rj({
        code: EQ()
      }),
      SM = rj({
        guilds: Yj(rj({
          id: EQ(),
          name: EQ()
        }))
      }),
      hM = rj({
        id: EQ(),
        name: EQ(),
        icon_url: EQ().optional(),
        members: Yj(Ll)
      }),
      GM = rj({
        id: EQ(),
        type: el(Il),
        guild_id: EQ().optional().nullable(),
        name: EQ().optional().nullable(),
        topic: EQ().optional().nullable(),
        bitrate: VQ().optional().nullable(),
        user_limit: VQ().optional().nullable(),
        position: VQ().optional().nullable(),
        voice_states: Yj(Jl),
        messages: Yj(lM)
      }),
      FM = rj({
        channels: Yj(Hl)
      }),
      gM = (GM.nullable(), GM.nullable()),
      tM = GM.nullable(),
      BM = (rj({
        input: nM,
        output: nM,
        mode: RM,
        automatic_gain_control: DQ(),
        echo_cancellation: DQ(),
        noise_suppression: DQ(),
        qos: DQ(),
        silence_warning: DQ(),
        deaf: DQ(),
        mute: DQ()
      }), rj({
        evt: EQ()
      })),
      zM = rj({
        shortcut: aM
      }),
      LM = Cl,
      TM = rj({
        skus: Yj(YM)
      }),
      UM = rj({
        entitlements: Yj(rM)
      }),
      qM = Yj(rM).nullable(),
      JM = rj({
        use_interactive_pip: DQ()
      }),
      WM = rj({
        locale: EQ()
      }),
      CM = rj({
        enabled: DQ()
      }),
      yM = rj({
        permissions: ZQ().or(EQ())
      }),
      IM = Ql(rj({
        opened: DQ().or(lj())
      }).default({
        opened: null
      })),
      HM = rj({
        iosKeyboardResizesView: Fj(DQ())
      }),
      sM = tl.extend({
        cmd: Sj(gl),
        evt: lj()
      });

    function bM(ee) {
      let {
        cmd: Qe,
        data: je
      } = ee;
      switch (Qe) {
        case gl.AUTHORIZE:
          return vM.parse(je);
        case gl.CAPTURE_SHORTCUT:
          return zM.parse(je);
        case gl.ENCOURAGE_HW_ACCELERATION:
          return CM.parse(je);
        case gl.GET_CHANNEL:
          return GM.parse(je);
        case gl.GET_CHANNELS:
          return FM.parse(je);
        case gl.GET_CHANNEL_PERMISSIONS:
          return yM.parse(je);
        case gl.GET_GUILD:
          return hM.parse(je);
        case gl.GET_GUILDS:
          return SM.parse(je);
        case gl.GET_PLATFORM_BEHAVIORS:
          return HM.parse(je);
        case gl.GET_CHANNEL:
          return GM.parse(je);
        case gl.SELECT_TEXT_CHANNEL:
          return tM.parse(je);
        case gl.SELECT_VOICE_CHANNEL:
          return gM.parse(je);
        case gl.SET_ACTIVITY:
          return LM.parse(je);
        case gl.GET_SKUS_EMBEDDED:
          return TM.parse(je);
        case gl.GET_ENTITLEMENTS_EMBEDDED:
          return UM.parse(je);
        case gl.SET_CONFIG:
          return JM.parse(je);
        case gl.START_PURCHASE:
          return qM.parse(je);
        case gl.SUBSCRIBE:
        case gl.UNSUBSCRIBE:
          return BM.parse(je);
        case gl.USER_SETTINGS_GET_LOCALE:
          return WM.parse(je);
        case gl.OPEN_EXTERNAL_LINK:
          return IM.parse(je);
        case gl.SET_ORIENTATION_LOCK_STATE:
        case gl.SET_CERTIFIED_DEVICES:
        case gl.SEND_ANALYTICS_EVENT:
        case gl.OPEN_INVITE_DIALOG:
        case gl.CAPTURE_LOG:
        case gl.GET_SKUS:
        case gl.GET_ENTITLEMENTS:
          return cM.parse(je);
        case gl.AUTHENTICATE:
        case gl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case gl.GET_QUEST:
        case gl.GET_QUEST_ENROLLMENT_STATUS:
        case gl.GET_RELATIONSHIPS:
        case gl.GET_USER:
        case gl.INITIATE_IMAGE_UPLOAD:
        case gl.INVITE_USER_EMBEDDED:
        case gl.OPEN_SHARE_MOMENT_DIALOG:
        case gl.QUEST_START_TIMER:
        case gl.REQUEST_PROXY_TICKET_REFRESH:
        case gl.SHARE_INTERACTION:
        case gl.SHARE_LINK:
          const {
            response: ee
          } = Gl[Qe];
          return ee.parse(je);
        default:
          ! function(ee, Qe) {
            throw Qe
          }(0, new Error(`Unrecognized command ${Qe}`))
      }
    }
    rj({
      frame_id: EQ(),
      platform: Sj(Zj).optional().nullable()
    }), rj({
      v: cj(1),
      encoding: cj("json").optional(),
      client_id: EQ(),
      frame_id: EQ()
    });
    const dM = rj({
        code: VQ(),
        message: EQ().optional()
      }),
      kM = rj({
        evt: EQ().nullable(),
        nonce: EQ().nullable(),
        data: aj().nullable(),
        cmd: EQ()
      }).passthrough();

    function OM(ee) {
      const Qe = kM.parse(ee);
      return null != Qe.evt ? Qe.evt === AM ? NM.parse(Qe) : function(ee) {
        const Qe = ee.evt;
        if (!(Qe in wM)) throw new Error(`Unrecognized event type ${ee.evt}`);
        return pM[Qe].payload.parse(ee)
      }(mM.parse(Qe)) : function(ee) {
        return Object.assign(Object.assign({}, ee), {
          data: bM(ee)
        })
      }(sM.passthrough().parse(Qe))
    }

    function XM(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Me = tl.extend({
        cmd: cj(Qe),
        data: je
      });
      return async je => {
        const ae = await ee({
          cmd: Qe,
          args: je,
          transfer: le(je)
        });
        return Me.parse(ae).data
      }
    }

    function xM(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const je = Gl[ee].response,
        le = tl.extend({
          cmd: cj(ee),
          data: je
        });
      return je => async Me => {
        const ae = await je({
          cmd: ee,
          args: Me,
          transfer: Qe(Me)
        });
        return le.parse(ae).data
      }
    }
    const EM = ee => XM(ee, gl.AUTHORIZE, vM),
      VM = ee => XM(ee, gl.CAPTURE_LOG, cM),
      uM = ee => XM(ee, gl.ENCOURAGE_HW_ACCELERATION, CM),
      ZM = ee => XM(ee, gl.GET_CHANNEL, GM),
      DM = ee => XM(ee, gl.GET_ENTITLEMENTS_EMBEDDED, UM),
      ea = ee => XM(ee, gl.GET_SKUS_EMBEDDED, TM),
      Qa = ee => XM(ee, gl.GET_CHANNEL_PERMISSIONS, yM),
      ja = ee => XM(ee, gl.GET_PLATFORM_BEHAVIORS, HM),
      la = ee => XM(ee, gl.OPEN_EXTERNAL_LINK, IM),
      Ma = ee => XM(ee, gl.OPEN_INVITE_DIALOG, cM);
    Cl.UA({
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
      type: Cl.shape.type.optional(),
      instance: Cl.shape.instance.optional()
    }).nullable();
    const aa = ee => XM(ee, gl.SET_ACTIVITY, LM),
      Ra = ee => XM(ee, gl.SET_CONFIG, JM);
    const na = ee => ({
        lock_state: ee.lock_state,
        picture_in_picture_lock_state: ee.picture_in_picture_lock_state
      }),
      Ya = ee => function(ee) {
        let {
          sendCommand: Qe,
          cmd: je,
          response: le,
          fallbackTransform: Me,
          transferTransform: ae = () => {}
        } = ee;
        const Re = tl.extend({
          cmd: cj(je),
          data: le
        });
        return async ee => {
          try {
            const le = await Qe({
              cmd: je,
              args: ee,
              transfer: ae(ee)
            });
            return Re.parse(le).data
          } catch (le) {
            if (le.code === Vj.INVALID_PAYLOAD) {
              const le = Me(ee),
                ne = await Qe({
                  cmd: je,
                  args: le,
                  transfer: ae(le)
                });
              return Re.parse(ne).data
            }
            throw le
          }
        }
      }({
        sendCommand: ee,
        cmd: gl.SET_ORIENTATION_LOCK_STATE,
        response: cM,
        fallbackTransform: na
      }),
      ra = ee => XM(ee, gl.START_PURCHASE, qM),
      oa = ee => XM(ee, gl.USER_SETTINGS_GET_LOCALE, WM),
      Ka = xM(vl.AUTHENTICATE),
      ia = xM(vl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Aa = xM(vl.GET_QUEST),
      wa = xM(vl.GET_QUEST_ENROLLMENT_STATUS),
      fa = xM(vl.GET_RELATIONSHIPS),
      Na = xM(vl.GET_USER),
      Pa = xM(vl.INITIATE_IMAGE_UPLOAD),
      ma = xM(vl.INVITE_USER_EMBEDDED),
      pa = xM(vl.OPEN_SHARE_MOMENT_DIALOG),
      ca = xM(vl.QUEST_START_TIMER),
      va = xM(vl.REQUEST_PROXY_TICKET_REFRESH),
      Sa = xM(vl.SHARE_INTERACTION),
      ha = xM(vl.SHARE_LINK);
    class Ga extends Error {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Qe), this.code = ee, this.message = Qe, this.name = "Discord SDK Error"
      }
    }
    const Fa = ["log", "warn", "debug", "info", "error"];
    var ga = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let ta;
    const Ba = new Uint8Array(16);
    const za = [];
    for (let mR = 0; mR < 256; ++mR) za.push((mR + 256).toString(16).slice(1));

    function La(ee, Qe, je) {
      if (ga.randomUUID && !Qe && !ee) return ga.randomUUID();
      const le = (ee = ee || {}).random ?? ee.rng?.() ?? function() {
        if (!ta) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          ta = crypto.getRandomValues.bind(crypto)
        }
        return ta(Ba)
      }();
      if (le.length < 16) throw new Error("Random bytes length must be >= 16");
      return le[6] = 15 & le[6] | 64, le[8] = 63 & le[8] | 128,
        function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (za[ee[Qe + 0]] + za[ee[Qe + 1]] + za[ee[Qe + 2]] + za[ee[Qe + 3]] + "-" + za[ee[Qe + 4]] + za[ee[Qe + 5]] + "-" + za[ee[Qe + 6]] + za[ee[Qe + 7]] + "-" + za[ee[Qe + 8]] + za[ee[Qe + 9]] + "-" + za[ee[Qe + 10]] + za[ee[Qe + 11]] + za[ee[Qe + 12]] + za[ee[Qe + 13]] + za[ee[Qe + 14]] + za[ee[Qe + 15]]).toLowerCase()
        }(le)
    }
    var Ta;
    ! function(ee) {
      ee[ee.HANDSHAKE = 0] = "HANDSHAKE", ee[ee.FRAME = 1] = "FRAME", ee[ee.CLOSE = 2] = "CLOSE", ee[ee.HELLO = 3] = "HELLO"
    }(Ta || (Ta = {}));
    const Ua = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class qa {
      getTransfer(ee) {
        var Qe;
        switch (ee.cmd) {
          case gl.SUBSCRIBE:
          case gl.UNSUBSCRIBE:
            return;
          default:
            return null !== (Qe = ee.transfer) && void 0 !== Qe ? Qe : void 0
        }
      }
      constructor(ee, Qe) {
        var je;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Ke, this.pendingCommands = new Map, this.sendCommand = ee => {
            var Qe;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const je = La();
            null === (Qe = this.source) || void 0 === Qe || Qe.postMessage([Ta.FRAME, Object.assign(Object.assign({}, ee), {
              nonce: je
            })], this.sourceOrigin, this.getTransfer(ee));
            return new Promise(((ee, Qe) => {
              this.pendingCommands.set(je, {
                resolve: ee,
                reject: Qe
              })
            }))
          }, this.commands = (je = this.sendCommand, {
            authorize: EM(je),
            captureLog: VM(je),
            encourageHardwareAcceleration: uM(je),
            getChannel: ZM(je),
            getChannelPermissions: Qa(je),
            getEntitlements: DM(je),
            getPlatformBehaviors: ja(je),
            getSkus: ea(je),
            openExternalLink: la(je),
            openInviteDialog: Ma(je),
            setActivity: aa(je),
            setConfig: Ra(je),
            setOrientationLockState: Ya(je),
            startPurchase: ra(je),
            userSettingsGetLocale: oa(je),
            getInstanceConnectedParticipants: ia(je),
            authenticate: Ka(je),
            getActivityInstanceConnectedParticipants: ia(je),
            getQuest: Aa(je),
            getQuestEnrollmentStatus: wa(je),
            getRelationships: fa(je),
            getUser: Na(je),
            initiateImageUpload: Pa(je),
            inviteUserEmbedded: ma(je),
            openShareMomentDialog: pa(je),
            questStartTimer: ca(je),
            requestProxyTicketRefresh: va(je),
            shareInteraction: Sa(je),
            shareLink: ha(je)
          }), this.handleMessage = ee => {
            if (!Ua.has(ee.origin)) return;
            const Qe = ee.data;
            if (!Array.isArray(Qe)) return;
            const [je, le] = Qe;
            switch (je) {
              case Ta.HELLO:
                return;
              case Ta.CLOSE:
                return this.handleClose(le);
              case Ta.HANDSHAKE:
                return this.handleHandshake();
              case Ta.FRAME:
                return this.handleFrame(le);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ee, this.configuration = null !== Qe && void 0 !== Qe ? Qe : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Zj.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const le = new URLSearchParams(this._getSearch()),
          Me = le.get("frame_id");
        if (!Me) throw new Error("frame_id query param is not defined");
        this.frameId = Me;
        const ae = le.get("instance_id");
        if (!ae) throw new Error("instance_id query param is not defined");
        this.instanceId = ae;
        const Re = le.get("platform");
        if (!Re) throw new Error("platform query param is not defined");
        if (Re !== Zj.DESKTOP && Re !== Zj.MOBILE) throw new Error(`Invalid query param "platform" of "${Re}". Valid values are "${Zj.DESKTOP}" or "${Zj.MOBILE}"`);
        this.platform = Re, this.customId = le.get("custom_id"), this.referrerId = le.get("referrer_id"), this.guildId = le.get("guild_id"), this.channelId = le.get("channel_id"), this.locationId = le.get("location_id"), this.mobileAppVersion = le.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ee;
          return [null !== (ee = window.parent.opener) && void 0 !== ee ? ee : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ee, Qe) {
        var je;
        window.removeEventListener("message", this.handleMessage);
        const le = La();
        null === (je = this.source) || void 0 === je || je.postMessage([Ta.CLOSE, {
          code: ee,
          message: Qe,
          nonce: le
        }], this.sourceOrigin)
      }
      async subscribe(ee, Qe) {
        for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
        const [ae] = le, Re = this.eventBus.listenerCount(ee), ne = this.eventBus.on(ee, Qe);
        return Object.values(wM).includes(ee) && ee !== wM.READY && 0 === Re && await this.sendCommand({
          cmd: gl.SUBSCRIBE,
          args: ae,
          evt: ee
        }), ne
      }
      async unsubscribe(ee, Qe) {
        for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
        const [ae] = le;
        return ee !== wM.READY && 1 === this.eventBus.listenerCount(ee) && await this.sendCommand({
          cmd: gl.UNSUBSCRIBE,
          evt: ee,
          args: ae
        }), this.eventBus.off(ee, Qe)
      }
      async ready() {
        this.isReady || await new Promise((ee => {
          this.eventBus.once(wM.READY, ee)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ee) {
          return -1
        }
        return -1
      }
      handshake() {
        var ee;
        const Qe = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          je = this.parseMajorMobileVersion();
        (this.platform === Zj.DESKTOP || je >= 250) && (Qe.sdk_version = this.sdkVersion), null === (ee = this.source) || void 0 === ee || ee.postMessage([Ta.HANDSHAKE, Qe], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(wM.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ee = (ee, Qe) => {
          this.commands.captureLog({
            level: ee,
            message: Qe
          })
        };
        Fa.forEach((Qe => {
          ! function(ee, Qe, je) {
            const le = ee[Qe],
              Me = ee;
            le && (ee[Qe] = function() {
              const ee = [].slice.call(arguments),
                ae = "" + ee.join(" ");
              je(Qe, ae), le.apply(Me, ee)
            })
          }(console, Qe, ee)
        }))
      }
      handleClose(ee) {
        dM.parse(ee)
      }
      handleHandshake() {}
      handleFrame(ee) {
        var Qe, je;
        let le;
        try {
          le = OM(ee)
        } catch (Me) {
          return console.error("Failed to parse", ee), void console.error(Me)
        }
        if ("DISPATCH" === le.cmd) this.eventBus.emit(le.evt, le.data);
        else {
          if (le.evt === AM) {
            if (null != le.nonce) return null === (Qe = this.pendingCommands.get(le.nonce)) || void 0 === Qe || Qe.reject(le.data), void this.pendingCommands.delete(le.nonce);
            this.eventBus.emit("error", new Ga(le.data.code, le.data.message))
          }
          if (null == le.nonce) return void console.error("Missing nonce", ee);
          null === (je = this.pendingCommands.get(le.nonce)) || void 0 === je || je.resolve(le), this.pendingCommands.delete(le.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Ja, Wa = 1e9,
      Ca = !0,
      ya = "[DecimalError] ",
      Ia = ya + "Invalid argument: ",
      Ha = ya + "Exponent out of range: ",
      sa = Math.floor,
      ba = Math.pow,
      da = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      ka = 1e7,
      Oa = 9007199254740991,
      Xa = sa(1286742750677284.5),
      xa = {};

    function Ea(ee, Qe) {
      var je, le, Me, ae, Re, ne, Ye, re, oe = ee.constructor,
        Ke = oe.precision;
      if (!ee.s || !Qe.s) return Qe.s || (Qe = new oe(ee)), Ca ? aR(Qe, Ke) : Qe;
      if (Ye = ee.d, re = Qe.d, Re = ee.e, Me = Qe.e, Ye = Ye.slice(), ae = Re - Me) {
        for (ae < 0 ? (le = Ye, ae = -ae, ne = re.length) : (le = re, Me = Re, ne = Ye.length), ae > (ne = (Re = Math.ceil(Ke / 7)) > ne ? Re + 1 : ne + 1) && (ae = ne, le.length = 1), le.reverse(); ae--;) le.push(0);
        le.reverse()
      }
      for ((ne = Ye.length) - (ae = re.length) < 0 && (ae = ne, le = re, re = Ye, Ye = le), je = 0; ae;) je = (Ye[--ae] = Ye[ae] + re[ae] + je) / ka | 0, Ye[ae] %= ka;
      for (je && (Ye.unshift(je), ++Me), ne = Ye.length; 0 == Ye[--ne];) Ye.pop();
      return Qe.d = Ye, Qe.e = Me, Ca ? aR(Qe, Ke) : Qe
    }

    function Va(ee, Qe, je) {
      if (ee !== ~~ee || ee < Qe || ee > je) throw Error(Ia + ee)
    }

    function ua(ee) {
      var Qe, je, le, Me = ee.length - 1,
        ae = "",
        Re = ee[0];
      if (Me > 0) {
        for (ae += Re, Qe = 1; Qe < Me; Qe++)(je = 7 - (le = ee[Qe] + "").length) && (ae += jR(je)), ae += le;
        (je = 7 - (le = (Re = ee[Qe]) + "").length) && (ae += jR(je))
      } else if (0 === Re) return "0";
      for (; Re % 10 === 0;) Re /= 10;
      return ae + Re
    }
    xa.absoluteValue = xa.abs = function() {
      var ee = new this.constructor(this);
      return ee.s && (ee.s = 1), ee
    }, xa.comparedTo = xa.cmp = function(ee) {
      var Qe, je, le, Me, ae = this;
      if (ee = new ae.constructor(ee), ae.s !== ee.s) return ae.s || -ee.s;
      if (ae.e !== ee.e) return ae.e > ee.e ^ ae.s < 0 ? 1 : -1;
      for (Qe = 0, je = (le = ae.d.length) < (Me = ee.d.length) ? le : Me; Qe < je; ++Qe)
        if (ae.d[Qe] !== ee.d[Qe]) return ae.d[Qe] > ee.d[Qe] ^ ae.s < 0 ? 1 : -1;
      return le === Me ? 0 : le > Me ^ ae.s < 0 ? 1 : -1
    }, xa.decimalPlaces = xa.dp = function() {
      var ee = this,
        Qe = ee.d.length - 1,
        je = 7 * (Qe - ee.e);
      if (Qe = ee.d[Qe])
        for (; Qe % 10 == 0; Qe /= 10) je--;
      return je < 0 ? 0 : je
    }, xa.dividedBy = xa.div = function(ee) {
      return Za(this, new this.constructor(ee))
    }, xa.dividedToIntegerBy = xa.idiv = function(ee) {
      var Qe = this.constructor;
      return aR(Za(this, new Qe(ee), 0, 1), Qe.precision)
    }, xa.equals = xa.eq = function(ee) {
      return !this.cmp(ee)
    }, xa.exponent = function() {
      return eR(this)
    }, xa.greaterThan = xa.gt = function(ee) {
      return this.cmp(ee) > 0
    }, xa.greaterThanOrEqualTo = xa.gte = function(ee) {
      return this.cmp(ee) >= 0
    }, xa.isInteger = xa.isint = function() {
      return this.e > this.d.length - 2
    }, xa.isNegative = xa.isneg = function() {
      return this.s < 0
    }, xa.isPositive = xa.ispos = function() {
      return this.s > 0
    }, xa.isZero = function() {
      return 0 === this.s
    }, xa.lessThan = xa.lt = function(ee) {
      return this.cmp(ee) < 0
    }, xa.lessThanOrEqualTo = xa.lte = function(ee) {
      return this.cmp(ee) < 1
    }, xa.logarithm = xa.log = function(ee) {
      var Qe, je = this,
        le = je.constructor,
        Me = le.precision,
        ae = Me + 5;
      if (void 0 === ee) ee = new le(10);
      else if ((ee = new le(ee)).s < 1 || ee.eq(Ja)) throw Error(ya + "NaN");
      if (je.s < 1) throw Error(ya + (je.s ? "NaN" : "-Infinity"));
      return je.eq(Ja) ? new le(0) : (Ca = !1, Qe = Za(lR(je, ae), lR(ee, ae), ae), Ca = !0, aR(Qe, Me))
    }, xa.minus = xa.sub = function(ee) {
      var Qe = this;
      return ee = new Qe.constructor(ee), Qe.s == ee.s ? RR(Qe, ee) : Ea(Qe, (ee.s = -ee.s, ee))
    }, xa.modulo = xa.mod = function(ee) {
      var Qe, je = this,
        le = je.constructor,
        Me = le.precision;
      if (!(ee = new le(ee)).s) throw Error(ya + "NaN");
      return je.s ? (Ca = !1, Qe = Za(je, ee, 0, 1).times(ee), Ca = !0, je.minus(Qe)) : aR(new le(je), Me)
    }, xa.naturalExponential = xa.exp = function() {
      return Da(this)
    }, xa.naturalLogarithm = xa.ln = function() {
      return lR(this)
    }, xa.negated = xa.neg = function() {
      var ee = new this.constructor(this);
      return ee.s = -ee.s || 0, ee
    }, xa.plus = xa.add = function(ee) {
      var Qe = this;
      return ee = new Qe.constructor(ee), Qe.s == ee.s ? Ea(Qe, ee) : RR(Qe, (ee.s = -ee.s, ee))
    }, xa.precision = xa.sd = function(ee) {
      var Qe, je, le, Me = this;
      if (void 0 !== ee && ee !== !!ee && 1 !== ee && 0 !== ee) throw Error(Ia + ee);
      if (Qe = eR(Me) + 1, je = 7 * (le = Me.d.length - 1) + 1, le = Me.d[le]) {
        for (; le % 10 == 0; le /= 10) je--;
        for (le = Me.d[0]; le >= 10; le /= 10) je++
      }
      return ee && Qe > je ? Qe : je
    }, xa.squareRoot = xa.sqrt = function() {
      var ee, Qe, je, le, Me, ae, Re, ne = this,
        Ye = ne.constructor;
      if (ne.s < 1) {
        if (!ne.s) return new Ye(0);
        throw Error(ya + "NaN")
      }
      for (ee = eR(ne), Ca = !1, 0 == (Me = Math.sqrt(+ne)) || Me == 1 / 0 ? (((Qe = ua(ne.d)).length + ee) % 2 == 0 && (Qe += "0"), Me = Math.sqrt(Qe), ee = sa((ee + 1) / 2) - (ee < 0 || ee % 2), le = new Ye(Qe = Me == 1 / 0 ? "5e" + ee : (Qe = Me.toExponential()).slice(0, Qe.indexOf("e") + 1) + ee)) : le = new Ye(Me.toString()), Me = Re = (je = Ye.precision) + 3;;)
        if (le = (ae = le).plus(Za(ne, ae, Re + 2)).times(.5), ua(ae.d).slice(0, Re) === (Qe = ua(le.d)).slice(0, Re)) {
          if (Qe = Qe.slice(Re - 3, Re + 1), Me == Re && "4999" == Qe) {
            if (aR(ae, je + 1, 0), ae.times(ae).eq(ne)) {
              le = ae;
              break
            }
          } else if ("9999" != Qe) break;
          Re += 4
        } return Ca = !0, aR(le, je)
    }, xa.times = xa.mul = function(ee) {
      var Qe, je, le, Me, ae, Re, ne, Ye, re, oe = this,
        Ke = oe.constructor,
        ie = oe.d,
        Ae = (ee = new Ke(ee)).d;
      if (!oe.s || !ee.s) return new Ke(0);
      for (ee.s *= oe.s, je = oe.e + ee.e, (Ye = ie.length) < (re = Ae.length) && (ae = ie, ie = Ae, Ae = ae, Re = Ye, Ye = re, re = Re), ae = [], le = Re = Ye + re; le--;) ae.push(0);
      for (le = re; --le >= 0;) {
        for (Qe = 0, Me = Ye + le; Me > le;) ne = ae[Me] + Ae[le] * ie[Me - le - 1] + Qe, ae[Me--] = ne % ka | 0, Qe = ne / ka | 0;
        ae[Me] = (ae[Me] + Qe) % ka | 0
      }
      for (; !ae[--Re];) ae.pop();
      return Qe ? ++je : ae.shift(), ee.d = ae, ee.e = je, Ca ? aR(ee, Ke.precision) : ee
    }, xa.toDecimalPlaces = xa.todp = function(ee, Qe) {
      var je = this,
        le = je.constructor;
      return je = new le(je), void 0 === ee ? je : (Va(ee, 0, Wa), void 0 === Qe ? Qe = le.rounding : Va(Qe, 0, 8), aR(je, ee + eR(je) + 1, Qe))
    }, xa.toExponential = function(ee, Qe) {
      var je, le = this,
        Me = le.constructor;
      return void 0 === ee ? je = nR(le, !0) : (Va(ee, 0, Wa), void 0 === Qe ? Qe = Me.rounding : Va(Qe, 0, 8), je = nR(le = aR(new Me(le), ee + 1, Qe), !0, ee + 1)), je
    }, xa.toFixed = function(ee, Qe) {
      var je, le, Me = this,
        ae = Me.constructor;
      return void 0 === ee ? nR(Me) : (Va(ee, 0, Wa), void 0 === Qe ? Qe = ae.rounding : Va(Qe, 0, 8), je = nR((le = aR(new ae(Me), ee + eR(Me) + 1, Qe)).abs(), !1, ee + eR(le) + 1), Me.isneg() && !Me.isZero() ? "-" + je : je)
    }, xa.toInteger = xa.toint = function() {
      var ee = this,
        Qe = ee.constructor;
      return aR(new Qe(ee), eR(ee) + 1, Qe.rounding)
    }, xa.toNumber = function() {
      return +this
    }, xa.toPower = xa.pow = function(ee) {
      var Qe, je, le, Me, ae, Re, ne = this,
        Ye = ne.constructor,
        re = +(ee = new Ye(ee));
      if (!ee.s) return new Ye(Ja);
      if (!(ne = new Ye(ne)).s) {
        if (ee.s < 1) throw Error(ya + "Infinity");
        return ne
      }
      if (ne.eq(Ja)) return ne;
      if (le = Ye.precision, ee.eq(Ja)) return aR(ne, le);
      if (Re = (Qe = ee.e) >= (je = ee.d.length - 1), ae = ne.s, Re) {
        if ((je = re < 0 ? -re : re) <= Oa) {
          for (Me = new Ye(Ja), Qe = Math.ceil(le / 7 + 4), Ca = !1; je % 2 && YR((Me = Me.times(ne)).d, Qe), 0 !== (je = sa(je / 2));) YR((ne = ne.times(ne)).d, Qe);
          return Ca = !0, ee.s < 0 ? new Ye(Ja).div(Me) : aR(Me, le)
        }
      } else if (ae < 0) throw Error(ya + "NaN");
      return ae = ae < 0 && 1 & ee.d[Math.max(Qe, je)] ? -1 : 1, ne.s = 1, Ca = !1, Me = ee.times(lR(ne, le + 12)), Ca = !0, (Me = Da(Me)).s = ae, Me
    }, xa.toPrecision = function(ee, Qe) {
      var je, le, Me = this,
        ae = Me.constructor;
      return void 0 === ee ? le = nR(Me, (je = eR(Me)) <= ae.toExpNeg || je >= ae.toExpPos) : (Va(ee, 1, Wa), void 0 === Qe ? Qe = ae.rounding : Va(Qe, 0, 8), le = nR(Me = aR(new ae(Me), ee, Qe), ee <= (je = eR(Me)) || je <= ae.toExpNeg, ee)), le
    }, xa.toSignificantDigits = xa.tosd = function(ee, Qe) {
      var je = this.constructor;
      return void 0 === ee ? (ee = je.precision, Qe = je.rounding) : (Va(ee, 1, Wa), void 0 === Qe ? Qe = je.rounding : Va(Qe, 0, 8)), aR(new je(this), ee, Qe)
    }, xa.toString = xa.valueOf = xa.val = xa.toJSON = xa[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ee = this,
        Qe = eR(ee),
        je = ee.constructor;
      return nR(ee, Qe <= je.toExpNeg || Qe >= je.toExpPos)
    };
    var Za = function() {
      function ee(ee, Qe) {
        var je, le = 0,
          Me = ee.length;
        for (ee = ee.slice(); Me--;) je = ee[Me] * Qe + le, ee[Me] = je % ka | 0, le = je / ka | 0;
        return le && ee.unshift(le), ee
      }

      function Qe(ee, Qe, je, le) {
        var Me, ae;
        if (je != le) ae = je > le ? 1 : -1;
        else
          for (Me = ae = 0; Me < je; Me++)
            if (ee[Me] != Qe[Me]) {
              ae = ee[Me] > Qe[Me] ? 1 : -1;
              break
            } return ae
      }

      function je(ee, Qe, je) {
        for (var le = 0; je--;) ee[je] -= le, le = ee[je] < Qe[je] ? 1 : 0, ee[je] = le * ka + ee[je] - Qe[je];
        for (; !ee[0] && ee.length > 1;) ee.shift()
      }
      return function(le, Me, ae, Re) {
        var ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe = le.constructor,
          ge = le.s == Me.s ? 1 : -1,
          te = le.d,
          Be = Me.d;
        if (!le.s) return new Fe(le);
        if (!Me.s) throw Error(ya + "Division by zero");
        for (Ye = le.e - Me.e, he = Be.length, ve = te.length, we = (Ae = new Fe(ge)).d = [], re = 0; Be[re] == (te[re] || 0);) ++re;
        if (Be[re] > (te[re] || 0) && --Ye, (me = null == ae ? ae = Fe.precision : Re ? ae + (eR(le) - eR(Me)) + 1 : ae) < 0) return new Fe(0);
        if (me = me / 7 + 2 | 0, re = 0, 1 == he)
          for (oe = 0, Be = Be[0], me++;
            (re < ve || oe) && me--; re++) pe = oe * ka + (te[re] || 0), we[re] = pe / Be | 0, oe = pe % Be | 0;
        else {
          for ((oe = ka / (Be[0] + 1) | 0) > 1 && (Be = ee(Be, oe), te = ee(te, oe), he = Be.length, ve = te.length), ce = he, Ne = (fe = te.slice(0, he)).length; Ne < he;) fe[Ne++] = 0;
          (Ge = Be.slice()).unshift(0), Se = Be[0], Be[1] >= ka / 2 && ++Se;
          do {
            oe = 0, (ne = Qe(Be, fe, he, Ne)) < 0 ? (Pe = fe[0], he != Ne && (Pe = Pe * ka + (fe[1] || 0)), (oe = Pe / Se | 0) > 1 ? (oe >= ka && (oe = ka - 1), 1 == (ne = Qe(Ke = ee(Be, oe), fe, ie = Ke.length, Ne = fe.length)) && (oe--, je(Ke, he < ie ? Ge : Be, ie))) : (0 == oe && (ne = oe = 1), Ke = Be.slice()), (ie = Ke.length) < Ne && Ke.unshift(0), je(fe, Ke, Ne), -1 == ne && (ne = Qe(Be, fe, he, Ne = fe.length)) < 1 && (oe++, je(fe, he < Ne ? Ge : Be, Ne)), Ne = fe.length) : 0 === ne && (oe++, fe = [0]), we[re++] = oe, ne && fe[0] ? fe[Ne++] = te[ce] || 0 : (fe = [te[ce]], Ne = 1)
          } while ((ce++ < ve || void 0 !== fe[0]) && me--)
        }
        return we[0] || we.shift(), Ae.e = Ye, aR(Ae, Re ? ae + eR(Ae) + 1 : ae)
      }
    }();

    function Da(ee, Qe) {
      var je, le, Me, ae, Re, ne = 0,
        Ye = 0,
        re = ee.constructor,
        oe = re.precision;
      if (eR(ee) > 16) throw Error(Ha + eR(ee));
      if (!ee.s) return new re(Ja);
      for (null == Qe ? (Ca = !1, Re = oe) : Re = Qe, ae = new re(.03125); ee.abs().gte(.1);) ee = ee.times(ae), Ye += 5;
      for (Re += Math.log(ba(2, Ye)) / Math.LN10 * 2 + 5 | 0, je = le = Me = new re(Ja), re.precision = Re;;) {
        if (le = aR(le.times(ee), Re), je = je.times(++ne), ua((ae = Me.plus(Za(le, je, Re))).d).slice(0, Re) === ua(Me.d).slice(0, Re)) {
          for (; Ye--;) Me = aR(Me.times(Me), Re);
          return re.precision = oe, null == Qe ? (Ca = !0, aR(Me, oe)) : Me
        }
        Me = ae
      }
    }

    function eR(ee) {
      for (var Qe = 7 * ee.e, je = ee.d[0]; je >= 10; je /= 10) Qe++;
      return Qe
    }

    function QR(ee, Qe, je) {
      if (Qe > ee.LN10.sd()) throw Ca = !0, je && (ee.precision = je), Error(ya + "LN10 precision limit exceeded");
      return aR(new ee(ee.LN10), Qe)
    }

    function jR(ee) {
      for (var Qe = ""; ee--;) Qe += "0";
      return Qe
    }

    function lR(ee, Qe) {
      var je, le, Me, ae, Re, ne, Ye, re, oe, Ke = 1,
        ie = ee,
        Ae = ie.d,
        we = ie.constructor,
        fe = we.precision;
      if (ie.s < 1) throw Error(ya + (ie.s ? "NaN" : "-Infinity"));
      if (ie.eq(Ja)) return new we(0);
      if (null == Qe ? (Ca = !1, re = fe) : re = Qe, ie.eq(10)) return null == Qe && (Ca = !0), QR(we, re);
      if (re += 10, we.precision = re, le = (je = ua(Ae)).charAt(0), ae = eR(ie), !(Math.abs(ae) < 15e14)) return Ye = QR(we, re + 2, fe).times(ae + ""), ie = lR(new we(le + "." + je.slice(1)), re - 10).plus(Ye), we.precision = fe, null == Qe ? (Ca = !0, aR(ie, fe)) : ie;
      for (; le < 7 && 1 != le || 1 == le && je.charAt(1) > 3;) le = (je = ua((ie = ie.times(ee)).d)).charAt(0), Ke++;
      for (ae = eR(ie), le > 1 ? (ie = new we("0." + je), ae++) : ie = new we(le + "." + je.slice(1)), ne = Re = ie = Za(ie.minus(Ja), ie.plus(Ja), re), oe = aR(ie.times(ie), re), Me = 3;;) {
        if (Re = aR(Re.times(oe), re), ua((Ye = ne.plus(Za(Re, new we(Me), re))).d).slice(0, re) === ua(ne.d).slice(0, re)) return ne = ne.times(2), 0 !== ae && (ne = ne.plus(QR(we, re + 2, fe).times(ae + ""))), ne = Za(ne, new we(Ke), re), we.precision = fe, null == Qe ? (Ca = !0, aR(ne, fe)) : ne;
        ne = Ye, Me += 2
      }
    }

    function MR(ee, Qe) {
      var je, le, Me;
      for ((je = Qe.indexOf(".")) > -1 && (Qe = Qe.replace(".", "")), (le = Qe.search(/e/i)) > 0 ? (je < 0 && (je = le), je += +Qe.slice(le + 1), Qe = Qe.substring(0, le)) : je < 0 && (je = Qe.length), le = 0; 48 === Qe.charCodeAt(le);) ++le;
      for (Me = Qe.length; 48 === Qe.charCodeAt(Me - 1);) --Me;
      if (Qe = Qe.slice(le, Me)) {
        if (Me -= le, je = je - le - 1, ee.e = sa(je / 7), ee.d = [], le = (je + 1) % 7, je < 0 && (le += 7), le < Me) {
          for (le && ee.d.push(+Qe.slice(0, le)), Me -= 7; le < Me;) ee.d.push(+Qe.slice(le, le += 7));
          le = 7 - (Qe = Qe.slice(le)).length
        } else le -= Me;
        for (; le--;) Qe += "0";
        if (ee.d.push(+Qe), Ca && (ee.e > Xa || ee.e < -Xa)) throw Error(Ha + je)
      } else ee.s = 0, ee.e = 0, ee.d = [0];
      return ee
    }

    function aR(ee, Qe, je) {
      var le, Me, ae, Re, ne, Ye, re, oe, Ke = ee.d;
      for (Re = 1, ae = Ke[0]; ae >= 10; ae /= 10) Re++;
      if ((le = Qe - Re) < 0) le += 7, Me = Qe, re = Ke[oe = 0];
      else {
        if ((oe = Math.ceil((le + 1) / 7)) >= (ae = Ke.length)) return ee;
        for (re = ae = Ke[oe], Re = 1; ae >= 10; ae /= 10) Re++;
        Me = (le %= 7) - 7 + Re
      }
      if (void 0 !== je && (ne = re / (ae = ba(10, Re - Me - 1)) % 10 | 0, Ye = Qe < 0 || void 0 !== Ke[oe + 1] || re % ae, Ye = je < 4 ? (ne || Ye) && (0 == je || je == (ee.s < 0 ? 3 : 2)) : ne > 5 || 5 == ne && (4 == je || Ye || 6 == je && (le > 0 ? Me > 0 ? re / ba(10, Re - Me) : 0 : Ke[oe - 1]) % 10 & 1 || je == (ee.s < 0 ? 8 : 7))), Qe < 1 || !Ke[0]) return Ye ? (ae = eR(ee), Ke.length = 1, Qe = Qe - ae - 1, Ke[0] = ba(10, (7 - Qe % 7) % 7), ee.e = sa(-Qe / 7) || 0) : (Ke.length = 1, Ke[0] = ee.e = ee.s = 0), ee;
      if (0 == le ? (Ke.length = oe, ae = 1, oe--) : (Ke.length = oe + 1, ae = ba(10, 7 - le), Ke[oe] = Me > 0 ? (re / ba(10, Re - Me) % ba(10, Me) | 0) * ae : 0), Ye)
        for (;;) {
          if (0 == oe) {
            (Ke[0] += ae) == ka && (Ke[0] = 1, ++ee.e);
            break
          }
          if (Ke[oe] += ae, Ke[oe] != ka) break;
          Ke[oe--] = 0, ae = 1
        }
      for (le = Ke.length; 0 === Ke[--le];) Ke.pop();
      if (Ca && (ee.e > Xa || ee.e < -Xa)) throw Error(Ha + eR(ee));
      return ee
    }

    function RR(ee, Qe) {
      var je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie = ee.constructor,
        Ae = ie.precision;
      if (!ee.s || !Qe.s) return Qe.s ? Qe.s = -Qe.s : Qe = new ie(ee), Ca ? aR(Qe, Ae) : Qe;
      if (Ye = ee.d, Ke = Qe.d, le = Qe.e, re = ee.e, Ye = Ye.slice(), Re = re - le) {
        for ((oe = Re < 0) ? (je = Ye, Re = -Re, ne = Ke.length) : (je = Ke, le = re, ne = Ye.length), Re > (Me = Math.max(Math.ceil(Ae / 7), ne) + 2) && (Re = Me, je.length = 1), je.reverse(), Me = Re; Me--;) je.push(0);
        je.reverse()
      } else {
        for ((oe = (Me = Ye.length) < (ne = Ke.length)) && (ne = Me), Me = 0; Me < ne; Me++)
          if (Ye[Me] != Ke[Me]) {
            oe = Ye[Me] < Ke[Me];
            break
          } Re = 0
      }
      for (oe && (je = Ye, Ye = Ke, Ke = je, Qe.s = -Qe.s), ne = Ye.length, Me = Ke.length - ne; Me > 0; --Me) Ye[ne++] = 0;
      for (Me = Ke.length; Me > Re;) {
        if (Ye[--Me] < Ke[Me]) {
          for (ae = Me; ae && 0 === Ye[--ae];) Ye[ae] = ka - 1;
          --Ye[ae], Ye[Me] += ka
        }
        Ye[Me] -= Ke[Me]
      }
      for (; 0 === Ye[--ne];) Ye.pop();
      for (; 0 === Ye[0]; Ye.shift()) --le;
      return Ye[0] ? (Qe.d = Ye, Qe.e = le, Ca ? aR(Qe, Ae) : Qe) : new ie(0)
    }

    function nR(ee, Qe, je) {
      var le, Me = eR(ee),
        ae = ua(ee.d),
        Re = ae.length;
      return Qe ? (je && (le = je - Re) > 0 ? ae = ae.charAt(0) + "." + ae.slice(1) + jR(le) : Re > 1 && (ae = ae.charAt(0) + "." + ae.slice(1)), ae = ae + (Me < 0 ? "e" : "e+") + Me) : Me < 0 ? (ae = "0." + jR(-Me - 1) + ae, je && (le = je - Re) > 0 && (ae += jR(le))) : Me >= Re ? (ae += jR(Me + 1 - Re), je && (le = je - Me - 1) > 0 && (ae = ae + "." + jR(le))) : ((le = Me + 1) < Re && (ae = ae.slice(0, le) + "." + ae.slice(le)), je && (le = je - Re) > 0 && (Me + 1 === Re && (ae += "."), ae += jR(le))), ee.s < 0 ? "-" + ae : ae
    }

    function YR(ee, Qe) {
      if (ee.length > Qe) return ee.length = Qe, !0
    }

    function rR(ee) {
      if (!ee || "object" !== typeof ee) throw Error(ya + "Object expected");
      var Qe, je, le, Me = ["precision", 1, Wa, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Qe = 0; Qe < Me.length; Qe += 3)
        if (void 0 !== (le = ee[je = Me[Qe]])) {
          if (!(sa(le) === le && le >= Me[Qe + 1] && le <= Me[Qe + 2])) throw Error(Ia + je + ": " + le);
          this[je] = le
        } if (void 0 !== (le = ee[je = "LN10"])) {
        if (le != Math.LN10) throw Error(Ia + je + ": " + le);
        this[je] = new this(le)
      }
      return this
    }
    var oR = function ee(Qe) {
      var je, le, Me;

      function ae(ee) {
        var Qe = this;
        if (!(Qe instanceof ae)) return new ae(ee);
        if (Qe.constructor = ae, ee instanceof ae) return Qe.s = ee.s, Qe.e = ee.e, void(Qe.d = (ee = ee.d) ? ee.slice() : ee);
        if ("number" === typeof ee) {
          if (0 * ee !== 0) throw Error(Ia + ee);
          if (ee > 0) Qe.s = 1;
          else {
            if (!(ee < 0)) return Qe.s = 0, Qe.e = 0, void(Qe.d = [0]);
            ee = -ee, Qe.s = -1
          }
          return ee === ~~ee && ee < 1e7 ? (Qe.e = 0, void(Qe.d = [ee])) : MR(Qe, ee.toString())
        }
        if ("string" !== typeof ee) throw Error(Ia + ee);
        if (45 === ee.charCodeAt(0) ? (ee = ee.slice(1), Qe.s = -1) : Qe.s = 1, !da.test(ee)) throw Error(Ia + ee);
        MR(Qe, ee)
      }
      if (ae.prototype = xa, ae.ROUND_UP = 0, ae.ROUND_DOWN = 1, ae.ROUND_CEIL = 2, ae.ROUND_FLOOR = 3, ae.ROUND_HALF_UP = 4, ae.ROUND_HALF_DOWN = 5, ae.ROUND_HALF_EVEN = 6, ae.ROUND_HALF_CEIL = 7, ae.ROUND_HALF_FLOOR = 8, ae.clone = ee, ae.config = ae.set = rR, void 0 === Qe && (Qe = {}), Qe)
        for (Me = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], je = 0; je < Me.length;) Qe.hasOwnProperty(le = Me[je++]) || (Qe[le] = this[le]);
      return ae.config(Qe), ae
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Ja = new oR(1);
    var KR, iR = oR;
    ! function(ee) {
      ee.AED = "aed", ee.AFN = "afn", ee.ALL = "all", ee.AMD = "amd", ee.ANG = "ang", ee.AOA = "aoa", ee.ARS = "ars", ee.AUD = "aud", ee.AWG = "awg", ee.AZN = "azn", ee.BAM = "bam", ee.BBD = "bbd", ee.BDT = "bdt", ee.BGN = "bgn", ee.BHD = "bhd", ee.BIF = "bif", ee.BMD = "bmd", ee.BND = "bnd", ee.BOB = "bob", ee.BOV = "bov", ee.BRL = "brl", ee.BSD = "bsd", ee.BTN = "btn", ee.BWP = "bwp", ee.BYN = "byn", ee.BYR = "byr", ee.BZD = "bzd", ee.CAD = "cad", ee.CDF = "cdf", ee.CHE = "che", ee.CHF = "chf", ee.CHW = "chw", ee.CLF = "clf", ee.CLP = "clp", ee.CNY = "cny", ee.COP = "cop", ee.COU = "cou", ee.CRC = "crc", ee.CUC = "cuc", ee.CUP = "cup", ee.CVE = "cve", ee.CZK = "czk", ee.DJF = "djf", ee.DKK = "dkk", ee.DOP = "dop", ee.DZD = "dzd", ee.EGP = "egp", ee.ERN = "ern", ee.ETB = "etb", ee.EUR = "eur", ee.FJD = "fjd", ee.FKP = "fkp", ee.GBP = "gbp", ee.GEL = "gel", ee.GHS = "ghs", ee.GIP = "gip", ee.GMD = "gmd", ee.GNF = "gnf", ee.GTQ = "gtq", ee.GYD = "gyd", ee.HKD = "hkd", ee.HNL = "hnl", ee.HRK = "hrk", ee.HTG = "htg", ee.HUF = "huf", ee.IDR = "idr", ee.ILS = "ils", ee.INR = "inr", ee.IQD = "iqd", ee.IRR = "irr", ee.ISK = "isk", ee.JMD = "jmd", ee.JOD = "jod", ee.JPY = "jpy", ee.KES = "kes", ee.KGS = "kgs", ee.KHR = "khr", ee.KMF = "kmf", ee.KPW = "kpw", ee.KRW = "krw", ee.KWD = "kwd", ee.KYD = "kyd", ee.KZT = "kzt", ee.LAK = "lak", ee.LBP = "lbp", ee.LKR = "lkr", ee.LRD = "lrd", ee.LSL = "lsl", ee.LTL = "ltl", ee.LVL = "lvl", ee.LYD = "lyd", ee.MAD = "mad", ee.MDL = "mdl", ee.MGA = "mga", ee.MKD = "mkd", ee.MMK = "mmk", ee.MNT = "mnt", ee.MOP = "mop", ee.MRO = "mro", ee.MUR = "mur", ee.MVR = "mvr", ee.MWK = "mwk", ee.MXN = "mxn", ee.MXV = "mxv", ee.MYR = "myr", ee.MZN = "mzn", ee.NAD = "nad", ee.NGN = "ngn", ee.NIO = "nio", ee.NOK = "nok", ee.NPR = "npr", ee.NZD = "nzd", ee.OMR = "omr", ee.PAB = "pab", ee.PEN = "pen", ee.PGK = "pgk", ee.PHP = "php", ee.PKR = "pkr", ee.PLN = "pln", ee.PYG = "pyg", ee.QAR = "qar", ee.RON = "ron", ee.RSD = "rsd", ee.RUB = "rub", ee.RWF = "rwf", ee.SAR = "sar", ee.SBD = "sbd", ee.SCR = "scr", ee.SDG = "sdg", ee.SEK = "sek", ee.SGD = "sgd", ee.SHP = "shp", ee.SLL = "sll", ee.SOS = "sos", ee.SRD = "srd", ee.SSP = "ssp", ee.STD = "std", ee.SVC = "svc", ee.SYP = "syp", ee.SZL = "szl", ee.THB = "thb", ee.TJS = "tjs", ee.TMT = "tmt", ee.TND = "tnd", ee.TOP = "top", ee.TRY = "try", ee.TTD = "ttd", ee.TWD = "twd", ee.TZS = "tzs", ee.UAH = "uah", ee.UGX = "ugx", ee.USD = "usd", ee.USN = "usn", ee.USS = "uss", ee.UYI = "uyi", ee.UYU = "uyu", ee.UZS = "uzs", ee.VEF = "vef", ee.VND = "vnd", ee.VUV = "vuv", ee.WST = "wst", ee.XAF = "xaf", ee.XAG = "xag", ee.XAU = "xau", ee.XBA = "xba", ee.XBB = "xbb", ee.XBC = "xbc", ee.XBD = "xbd", ee.XCD = "xcd", ee.XDR = "xdr", ee.XFU = "xfu", ee.XOF = "xof", ee.XPD = "xpd", ee.XPF = "xpf", ee.XPT = "xpt", ee.XSU = "xsu", ee.XTS = "xts", ee.XUA = "xua", ee.YER = "yer", ee.ZAR = "zar", ee.ZMW = "zmw", ee.ZWL = "zwl"
    }(KR || (KR = {}));
    const AR = {
      [KR.AED]: 2,
      [KR.AFN]: 2,
      [KR.ALL]: 2,
      [KR.AMD]: 2,
      [KR.ANG]: 2,
      [KR.AOA]: 2,
      [KR.ARS]: 2,
      [KR.AUD]: 2,
      [KR.AWG]: 2,
      [KR.AZN]: 2,
      [KR.BAM]: 2,
      [KR.BBD]: 2,
      [KR.BDT]: 2,
      [KR.BGN]: 2,
      [KR.BHD]: 3,
      [KR.BIF]: 0,
      [KR.BMD]: 2,
      [KR.BND]: 2,
      [KR.BOB]: 2,
      [KR.BOV]: 2,
      [KR.BRL]: 2,
      [KR.BSD]: 2,
      [KR.BTN]: 2,
      [KR.BWP]: 2,
      [KR.BYR]: 0,
      [KR.BYN]: 2,
      [KR.BZD]: 2,
      [KR.CAD]: 2,
      [KR.CDF]: 2,
      [KR.CHE]: 2,
      [KR.CHF]: 2,
      [KR.CHW]: 2,
      [KR.CLF]: 0,
      [KR.CLP]: 0,
      [KR.CNY]: 2,
      [KR.COP]: 2,
      [KR.COU]: 2,
      [KR.CRC]: 2,
      [KR.CUC]: 2,
      [KR.CUP]: 2,
      [KR.CVE]: 2,
      [KR.CZK]: 2,
      [KR.DJF]: 0,
      [KR.DKK]: 2,
      [KR.DOP]: 2,
      [KR.DZD]: 2,
      [KR.EGP]: 2,
      [KR.ERN]: 2,
      [KR.ETB]: 2,
      [KR.EUR]: 2,
      [KR.FJD]: 2,
      [KR.FKP]: 2,
      [KR.GBP]: 2,
      [KR.GEL]: 2,
      [KR.GHS]: 2,
      [KR.GIP]: 2,
      [KR.GMD]: 2,
      [KR.GNF]: 0,
      [KR.GTQ]: 2,
      [KR.GYD]: 2,
      [KR.HKD]: 2,
      [KR.HNL]: 2,
      [KR.HRK]: 2,
      [KR.HTG]: 2,
      [KR.HUF]: 2,
      [KR.IDR]: 2,
      [KR.ILS]: 2,
      [KR.INR]: 2,
      [KR.IQD]: 3,
      [KR.IRR]: 2,
      [KR.ISK]: 0,
      [KR.JMD]: 2,
      [KR.JOD]: 3,
      [KR.JPY]: 0,
      [KR.KES]: 2,
      [KR.KGS]: 2,
      [KR.KHR]: 2,
      [KR.KMF]: 0,
      [KR.KPW]: 2,
      [KR.KRW]: 0,
      [KR.KWD]: 3,
      [KR.KYD]: 2,
      [KR.KZT]: 2,
      [KR.LAK]: 2,
      [KR.LBP]: 2,
      [KR.LKR]: 2,
      [KR.LRD]: 2,
      [KR.LSL]: 2,
      [KR.LTL]: 2,
      [KR.LVL]: 2,
      [KR.LYD]: 3,
      [KR.MAD]: 2,
      [KR.MDL]: 2,
      [KR.MGA]: 2,
      [KR.MKD]: 2,
      [KR.MMK]: 2,
      [KR.MNT]: 2,
      [KR.MOP]: 2,
      [KR.MRO]: 2,
      [KR.MUR]: 2,
      [KR.MVR]: 2,
      [KR.MWK]: 2,
      [KR.MXN]: 2,
      [KR.MXV]: 2,
      [KR.MYR]: 2,
      [KR.MZN]: 2,
      [KR.NAD]: 2,
      [KR.NGN]: 2,
      [KR.NIO]: 2,
      [KR.NOK]: 2,
      [KR.NPR]: 2,
      [KR.NZD]: 2,
      [KR.OMR]: 3,
      [KR.PAB]: 2,
      [KR.PEN]: 2,
      [KR.PGK]: 2,
      [KR.PHP]: 2,
      [KR.PKR]: 2,
      [KR.PLN]: 2,
      [KR.PYG]: 0,
      [KR.QAR]: 2,
      [KR.RON]: 2,
      [KR.RSD]: 2,
      [KR.RUB]: 2,
      [KR.RWF]: 0,
      [KR.SAR]: 2,
      [KR.SBD]: 2,
      [KR.SCR]: 2,
      [KR.SDG]: 2,
      [KR.SEK]: 2,
      [KR.SGD]: 2,
      [KR.SHP]: 2,
      [KR.SLL]: 2,
      [KR.SOS]: 2,
      [KR.SRD]: 2,
      [KR.SSP]: 2,
      [KR.STD]: 2,
      [KR.SVC]: 2,
      [KR.SYP]: 2,
      [KR.SZL]: 2,
      [KR.THB]: 2,
      [KR.TJS]: 2,
      [KR.TMT]: 2,
      [KR.TND]: 3,
      [KR.TOP]: 2,
      [KR.TRY]: 2,
      [KR.TTD]: 2,
      [KR.TWD]: 2,
      [KR.TZS]: 2,
      [KR.UAH]: 2,
      [KR.UGX]: 0,
      [KR.USD]: 2,
      [KR.USN]: 2,
      [KR.USS]: 2,
      [KR.UYI]: 0,
      [KR.UYU]: 2,
      [KR.UZS]: 2,
      [KR.VEF]: 2,
      [KR.VND]: 0,
      [KR.VUV]: 0,
      [KR.WST]: 2,
      [KR.XAF]: 0,
      [KR.XAG]: 0,
      [KR.XAU]: 0,
      [KR.XBA]: 0,
      [KR.XBB]: 0,
      [KR.XBC]: 0,
      [KR.XBD]: 0,
      [KR.XCD]: 2,
      [KR.XDR]: 0,
      [KR.XFU]: 0,
      [KR.XOF]: 0,
      [KR.XPD]: 0,
      [KR.XPF]: 0,
      [KR.XPT]: 0,
      [KR.XSU]: 0,
      [KR.XTS]: 0,
      [KR.XUA]: 0,
      [KR.YER]: 2,
      [KR.ZAR]: 2,
      [KR.ZMW]: 2,
      [KR.ZWL]: 2
    };
    var wR, fR = {
        formatPrice: function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: je,
            currency: le
          } = ee;
          return Intl.NumberFormat(Qe, {
            style: "currency",
            currency: le
          }).format(function(ee, Qe) {
            const je = AR[Qe];
            if (null == je) return console.warn(`Unexpected currency ${Qe}`), ee;
            return new iR(ee).dividedBy(10 ** je).toNumber()
          }(je, le))
        }
      },
      NR = {
        exports: {}
      };
    wR || (wR = 1, function(ee, Qe) {
      var je = "__lodash_hash_undefined__",
        le = 9007199254740991,
        ae = "[object Arguments]",
        Re = "[object Array]",
        ne = "[object Boolean]",
        Ye = "[object Date]",
        re = "[object Error]",
        oe = "[object Function]",
        Ke = "[object Map]",
        ie = "[object Number]",
        Ae = "[object Object]",
        we = "[object Promise]",
        fe = "[object RegExp]",
        Ne = "[object Set]",
        Pe = "[object String]",
        me = "[object Symbol]",
        pe = "[object WeakMap]",
        ce = "[object ArrayBuffer]",
        ve = "[object DataView]",
        Se = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        he = /^\w*$/,
        Ge = /^\./,
        Fe = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ge = /\\(\\)?/g,
        te = /^\[object .+?Constructor\]$/,
        Be = /^(?:0|[1-9]\d*)$/,
        ze = {};
      ze["[object Float32Array]"] = ze["[object Float64Array]"] = ze["[object Int8Array]"] = ze["[object Int16Array]"] = ze["[object Int32Array]"] = ze["[object Uint8Array]"] = ze["[object Uint8ClampedArray]"] = ze["[object Uint16Array]"] = ze["[object Uint32Array]"] = !0, ze[ae] = ze[Re] = ze[ce] = ze[ne] = ze[ve] = ze[Ye] = ze[re] = ze[oe] = ze[Ke] = ze[ie] = ze[Ae] = ze[fe] = ze[Ne] = ze[Pe] = ze[pe] = !1;
      var Le = "object" == typeof Me && Me && Me.Object === Object && Me,
        Te = "object" == typeof self && self && self.Object === Object && self,
        Ue = Le || Te || Function("return this")(),
        qe = Qe && !Qe.nodeType && Qe,
        Je = qe && ee && !ee.nodeType && ee,
        We = Je && Je.exports === qe && Le.process,
        Ce = function() {
          try {
            return We && We.binding("util")
          } catch (ee) {}
        }(),
        ye = Ce && Ce.isTypedArray;

      function Ie(ee, Qe) {
        for (var je = -1, le = ee ? ee.length : 0; ++je < le && !1 !== Qe(ee[je], je, ee););
        return ee
      }

      function He(ee, Qe) {
        for (var je = -1, le = ee ? ee.length : 0; ++je < le;)
          if (Qe(ee[je], je, ee)) return !0;
        return !1
      }

      function se(ee) {
        var Qe = !1;
        if (null != ee && "function" != typeof ee.toString) try {
          Qe = !!(ee + "")
        } catch (je) {}
        return Qe
      }

      function be(ee) {
        var Qe = -1,
          je = Array(ee.size);
        return ee.forEach((function(ee, le) {
          je[++Qe] = [le, ee]
        })), je
      }

      function de(ee, Qe) {
        return function(je) {
          return ee(Qe(je))
        }
      }

      function ke(ee) {
        var Qe = -1,
          je = Array(ee.size);
        return ee.forEach((function(ee) {
          je[++Qe] = ee
        })), je
      }
      var Oe = Array.prototype,
        Xe = Function.prototype,
        xe = Object.prototype,
        Ee = Ue["__core-js_shared__"],
        Ve = function() {
          var ee = /[^.]+$/.exec(Ee && Ee.keys && Ee.keys.IE_PROTO || "");
          return ee ? "Symbol(src)_1." + ee : ""
        }(),
        ue = Xe.toString,
        Ze = xe.hasOwnProperty,
        De = xe.toString,
        eQ = RegExp("^" + ue.call(Ze).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        QQ = Ue.Symbol,
        jQ = Ue.Uint8Array,
        lQ = de(Object.getPrototypeOf, Object),
        MQ = Object.create,
        aQ = xe.propertyIsEnumerable,
        RQ = Oe.splice,
        nQ = de(Object.keys, Object),
        YQ = sQ(Ue, "DataView"),
        rQ = sQ(Ue, "Map"),
        oQ = sQ(Ue, "Promise"),
        KQ = sQ(Ue, "Set"),
        iQ = sQ(Ue, "WeakMap"),
        AQ = sQ(Object, "create"),
        wQ = VQ(YQ),
        fQ = VQ(rQ),
        NQ = VQ(oQ),
        PQ = VQ(KQ),
        mQ = VQ(iQ),
        pQ = QQ ? QQ.prototype : void 0,
        cQ = pQ ? pQ.valueOf : void 0,
        vQ = pQ ? pQ.toString : void 0;

      function SQ(ee) {
        var Qe = -1,
          je = ee ? ee.length : 0;
        for (this.clear(); ++Qe < je;) {
          var le = ee[Qe];
          this.set(le[0], le[1])
        }
      }

      function hQ(ee) {
        var Qe = -1,
          je = ee ? ee.length : 0;
        for (this.clear(); ++Qe < je;) {
          var le = ee[Qe];
          this.set(le[0], le[1])
        }
      }

      function GQ(ee) {
        var Qe = -1,
          je = ee ? ee.length : 0;
        for (this.clear(); ++Qe < je;) {
          var le = ee[Qe];
          this.set(le[0], le[1])
        }
      }

      function FQ(ee) {
        var Qe = -1,
          je = ee ? ee.length : 0;
        for (this.__data__ = new GQ; ++Qe < je;) this.add(ee[Qe])
      }

      function gQ(ee) {
        this.__data__ = new hQ(ee)
      }

      function tQ(ee, Qe) {
        var je = ej(ee) || DQ(ee) ? function(ee, Qe) {
            for (var je = -1, le = Array(ee); ++je < ee;) le[je] = Qe(je);
            return le
          }(ee.length, String) : [],
          le = je.length,
          Me = !!le;
        for (var ae in ee) !Ze.call(ee, ae) || Me && ("length" == ae || dQ(ae, le)) || je.push(ae);
        return je
      }

      function BQ(ee, Qe) {
        for (var je = ee.length; je--;)
          if (ZQ(ee[je][0], Qe)) return je;
        return -1
      }
      SQ.prototype.clear = function() {
        this.__data__ = AQ ? AQ(null) : {}
      }, SQ.prototype.delete = function(ee) {
        return this.has(ee) && delete this.__data__[ee]
      }, SQ.prototype.get = function(ee) {
        var Qe = this.__data__;
        if (AQ) {
          var le = Qe[ee];
          return le === je ? void 0 : le
        }
        return Ze.call(Qe, ee) ? Qe[ee] : void 0
      }, SQ.prototype.has = function(ee) {
        var Qe = this.__data__;
        return AQ ? void 0 !== Qe[ee] : Ze.call(Qe, ee)
      }, SQ.prototype.set = function(ee, Qe) {
        return this.__data__[ee] = AQ && void 0 === Qe ? je : Qe, this
      }, hQ.prototype.clear = function() {
        this.__data__ = []
      }, hQ.prototype.delete = function(ee) {
        var Qe = this.__data__,
          je = BQ(Qe, ee);
        return !(je < 0) && (je == Qe.length - 1 ? Qe.pop() : RQ.call(Qe, je, 1), !0)
      }, hQ.prototype.get = function(ee) {
        var Qe = this.__data__,
          je = BQ(Qe, ee);
        return je < 0 ? void 0 : Qe[je][1]
      }, hQ.prototype.has = function(ee) {
        return BQ(this.__data__, ee) > -1
      }, hQ.prototype.set = function(ee, Qe) {
        var je = this.__data__,
          le = BQ(je, ee);
        return le < 0 ? je.push([ee, Qe]) : je[le][1] = Qe, this
      }, GQ.prototype.clear = function() {
        this.__data__ = {
          hash: new SQ,
          map: new(rQ || hQ),
          string: new SQ
        }
      }, GQ.prototype.delete = function(ee) {
        return HQ(this, ee).delete(ee)
      }, GQ.prototype.get = function(ee) {
        return HQ(this, ee).get(ee)
      }, GQ.prototype.has = function(ee) {
        return HQ(this, ee).has(ee)
      }, GQ.prototype.set = function(ee, Qe) {
        return HQ(this, ee).set(ee, Qe), this
      }, FQ.prototype.add = FQ.prototype.push = function(ee) {
        return this.__data__.set(ee, je), this
      }, FQ.prototype.has = function(ee) {
        return this.__data__.has(ee)
      }, gQ.prototype.clear = function() {
        this.__data__ = new hQ
      }, gQ.prototype.delete = function(ee) {
        return this.__data__.delete(ee)
      }, gQ.prototype.get = function(ee) {
        return this.__data__.get(ee)
      }, gQ.prototype.has = function(ee) {
        return this.__data__.has(ee)
      }, gQ.prototype.set = function(ee, Qe) {
        var je = this.__data__;
        if (je instanceof hQ) {
          var le = je.__data__;
          if (!rQ || le.length < 199) return le.push([ee, Qe]), this;
          je = this.__data__ = new GQ(le)
        }
        return je.set(ee, Qe), this
      };
      var zQ = function(ee, Qe, je) {
        for (var le = -1, Me = Object(ee), ae = je(ee), Re = ae.length; Re--;) {
          var ne = ae[++le];
          if (!1 === Qe(Me[ne], ne, Me)) break
        }
        return ee
      };

      function LQ(ee, Qe) {
        return ee && zQ(ee, Qe, rj)
      }

      function TQ(ee, Qe) {
        for (var je = 0, le = (Qe = kQ(Qe, ee) ? [Qe] : yQ(Qe)).length; null != ee && je < le;) ee = ee[EQ(Qe[je++])];
        return je && je == le ? ee : void 0
      }

      function UQ(ee, Qe) {
        return null != ee && Qe in Object(ee)
      }

      function qQ(ee, Qe, je, le, Me) {
        return ee === Qe || (null == ee || null == Qe || !Mj(ee) && !aj(Qe) ? ee !== ee && Qe !== Qe : function(ee, Qe, je, le, Me, oe) {
          var we = ej(ee),
            pe = ej(Qe),
            Se = Re,
            he = Re;
          we || (Se = (Se = bQ(ee)) == ae ? Ae : Se), pe || (he = (he = bQ(Qe)) == ae ? Ae : he);
          var Ge = Se == Ae && !se(ee),
            Fe = he == Ae && !se(Qe),
            ge = Se == he;
          if (ge && !Ge) return oe || (oe = new gQ), we || Yj(ee) ? IQ(ee, Qe, je, le, Me, oe) : function(ee, Qe, je, le, Me, ae, Re) {
            switch (je) {
              case ve:
                if (ee.byteLength != Qe.byteLength || ee.byteOffset != Qe.byteOffset) return !1;
                ee = ee.buffer, Qe = Qe.buffer;
              case ce:
                return !(ee.byteLength != Qe.byteLength || !le(new jQ(ee), new jQ(Qe)));
              case ne:
              case Ye:
              case ie:
                return ZQ(+ee, +Qe);
              case re:
                return ee.name == Qe.name && ee.message == Qe.message;
              case fe:
              case Pe:
                return ee == Qe + "";
              case Ke:
                var oe = be;
              case Ne:
                var Ae = 2 & ae;
                if (oe || (oe = ke), ee.size != Qe.size && !Ae) return !1;
                var we = Re.get(ee);
                if (we) return we == Qe;
                ae |= 1, Re.set(ee, Qe);
                var pe = IQ(oe(ee), oe(Qe), le, Me, ae, Re);
                return Re.delete(ee), pe;
              case me:
                if (cQ) return cQ.call(ee) == cQ.call(Qe)
            }
            return !1
          }(ee, Qe, Se, je, le, Me, oe);
          if (!(2 & Me)) {
            var te = Ge && Ze.call(ee, "__wrapped__"),
              Be = Fe && Ze.call(Qe, "__wrapped__");
            if (te || Be) {
              var ze = te ? ee.value() : ee,
                Le = Be ? Qe.value() : Qe;
              return oe || (oe = new gQ), je(ze, Le, le, Me, oe)
            }
          }
          return !!ge && (oe || (oe = new gQ), function(ee, Qe, je, le, Me, ae) {
            var Re = 2 & Me,
              ne = rj(ee),
              Ye = ne.length,
              re = rj(Qe),
              oe = re.length;
            if (Ye != oe && !Re) return !1;
            for (var Ke = Ye; Ke--;) {
              var ie = ne[Ke];
              if (!(Re ? ie in Qe : Ze.call(Qe, ie))) return !1
            }
            var Ae = ae.get(ee);
            if (Ae && ae.get(Qe)) return Ae == Qe;
            var we = !0;
            ae.set(ee, Qe), ae.set(Qe, ee);
            for (var fe = Re; ++Ke < Ye;) {
              var Ne = ee[ie = ne[Ke]],
                Pe = Qe[ie];
              if (le) var me = Re ? le(Pe, Ne, ie, Qe, ee, ae) : le(Ne, Pe, ie, ee, Qe, ae);
              if (!(void 0 === me ? Ne === Pe || je(Ne, Pe, le, Me, ae) : me)) {
                we = !1;
                break
              }
              fe || (fe = "constructor" == ie)
            }
            if (we && !fe) {
              var pe = ee.constructor,
                ce = Qe.constructor;
              pe == ce || !("constructor" in ee) || !("constructor" in Qe) || "function" == typeof pe && pe instanceof pe && "function" == typeof ce && ce instanceof ce || (we = !1)
            }
            return ae.delete(ee), ae.delete(Qe), we
          }(ee, Qe, je, le, Me, oe))
        }(ee, Qe, qQ, je, le, Me))
      }

      function JQ(ee) {
        return !(!Mj(ee) || (Qe = ee, Ve && Ve in Qe)) && (jj(ee) || se(ee) ? eQ : te).test(VQ(ee));
        var Qe
      }

      function WQ(ee) {
        return "function" == typeof ee ? ee : null == ee ? oj : "object" == typeof ee ? ej(ee) ? (Qe = ee[0], je = ee[1], kQ(Qe) && OQ(je) ? XQ(EQ(Qe), je) : function(ee) {
          var le = function(ee, Qe, je) {
            var le = null == ee ? void 0 : TQ(ee, Qe);
            return void 0 === le ? je : le
          }(ee, Qe);
          return void 0 === le && le === je ? function(ee, Qe) {
            return null != ee && function(ee, Qe, je) {
              Qe = kQ(Qe, ee) ? [Qe] : yQ(Qe);
              for (var le, Me = -1, ae = Qe.length; ++Me < ae;) {
                var Re = EQ(Qe[Me]);
                if (!(le = null != ee && je(ee, Re))) break;
                ee = ee[Re]
              }
              return le || !!(ae = ee ? ee.length : 0) && lj(ae) && dQ(Re, ae) && (ej(ee) || DQ(ee))
            }(ee, Qe, UQ)
          }(ee, Qe) : qQ(je, le, void 0, 3)
        }) : function(ee) {
          var Qe = function(ee) {
            for (var Qe = rj(ee), je = Qe.length; je--;) {
              var le = Qe[je],
                Me = ee[le];
              Qe[je] = [le, Me, OQ(Me)]
            }
            return Qe
          }(ee);
          return 1 == Qe.length && Qe[0][2] ? XQ(Qe[0][0], Qe[0][1]) : function(je) {
            return je === ee || function(ee, Qe, je, le) {
              var Me = je.length,
                ae = Me;
              if (null == ee) return !ae;
              for (ee = Object(ee); Me--;) {
                var Re = je[Me];
                if (Re[2] ? Re[1] !== ee[Re[0]] : !(Re[0] in ee)) return !1
              }
              for (; ++Me < ae;) {
                var ne = (Re = je[Me])[0],
                  Ye = ee[ne],
                  re = Re[1];
                if (Re[2]) {
                  if (void 0 === Ye && !(ne in ee)) return !1
                } else if (!qQ(re, Ye, le, 3, new gQ)) return !1
              }
              return !0
            }(je, 0, Qe)
          }
        }(ee) : function(ee) {
          return kQ(ee) ? (Qe = EQ(ee), function(ee) {
            return null == ee ? void 0 : ee[Qe]
          }) : function(ee) {
            return function(Qe) {
              return TQ(Qe, ee)
            }
          }(ee);
          var Qe
        }(ee);
        var Qe, je
      }

      function CQ(ee) {
        if (! function(ee) {
            var Qe = ee && ee.constructor,
              je = "function" == typeof Qe && Qe.prototype || xe;
            return ee === je
          }(ee)) return nQ(ee);
        var Qe = [];
        for (var je in Object(ee)) Ze.call(ee, je) && "constructor" != je && Qe.push(je);
        return Qe
      }

      function yQ(ee) {
        return ej(ee) ? ee : xQ(ee)
      }

      function IQ(ee, Qe, je, le, Me, ae) {
        var Re = 2 & Me,
          ne = ee.length,
          Ye = Qe.length;
        if (ne != Ye && !(Re && Ye > ne)) return !1;
        var re = ae.get(ee);
        if (re && ae.get(Qe)) return re == Qe;
        var oe = -1,
          Ke = !0,
          ie = 1 & Me ? new FQ : void 0;
        for (ae.set(ee, Qe), ae.set(Qe, ee); ++oe < ne;) {
          var Ae = ee[oe],
            we = Qe[oe];
          if (le) var fe = Re ? le(we, Ae, oe, Qe, ee, ae) : le(Ae, we, oe, ee, Qe, ae);
          if (void 0 !== fe) {
            if (fe) continue;
            Ke = !1;
            break
          }
          if (ie) {
            if (!He(Qe, (function(ee, Qe) {
                if (!ie.has(Qe) && (Ae === ee || je(Ae, ee, le, Me, ae))) return ie.add(Qe)
              }))) {
              Ke = !1;
              break
            }
          } else if (Ae !== we && !je(Ae, we, le, Me, ae)) {
            Ke = !1;
            break
          }
        }
        return ae.delete(ee), ae.delete(Qe), Ke
      }

      function HQ(ee, Qe) {
        var je = ee.__data__;
        return function(ee) {
          var Qe = typeof ee;
          return "string" == Qe || "number" == Qe || "symbol" == Qe || "boolean" == Qe ? "__proto__" !== ee : null === ee
        }(Qe) ? je["string" == typeof Qe ? "string" : "hash"] : je.map
      }

      function sQ(ee, Qe) {
        var je = function(ee, Qe) {
          return null == ee ? void 0 : ee[Qe]
        }(ee, Qe);
        return JQ(je) ? je : void 0
      }
      var bQ = function(ee) {
        return De.call(ee)
      };

      function dQ(ee, Qe) {
        return !!(Qe = null == Qe ? le : Qe) && ("number" == typeof ee || Be.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Qe
      }

      function kQ(ee, Qe) {
        if (ej(ee)) return !1;
        var je = typeof ee;
        return !("number" != je && "symbol" != je && "boolean" != je && null != ee && !Rj(ee)) || he.test(ee) || !Se.test(ee) || null != Qe && ee in Object(Qe)
      }

      function OQ(ee) {
        return ee === ee && !Mj(ee)
      }

      function XQ(ee, Qe) {
        return function(je) {
          return null != je && je[ee] === Qe && (void 0 !== Qe || ee in Object(je))
        }
      }(YQ && bQ(new YQ(new ArrayBuffer(1))) != ve || rQ && bQ(new rQ) != Ke || oQ && bQ(oQ.resolve()) != we || KQ && bQ(new KQ) != Ne || iQ && bQ(new iQ) != pe) && (bQ = function(ee) {
        var Qe = De.call(ee),
          je = Qe == Ae ? ee.constructor : void 0,
          le = je ? VQ(je) : void 0;
        if (le) switch (le) {
          case wQ:
            return ve;
          case fQ:
            return Ke;
          case NQ:
            return we;
          case PQ:
            return Ne;
          case mQ:
            return pe
        }
        return Qe
      });
      var xQ = uQ((function(ee) {
        var Qe;
        ee = null == (Qe = ee) ? "" : function(ee) {
          if ("string" == typeof ee) return ee;
          if (Rj(ee)) return vQ ? vQ.call(ee) : "";
          var Qe = ee + "";
          return "0" == Qe && 1 / ee == -1 / 0 ? "-0" : Qe
        }(Qe);
        var je = [];
        return Ge.test(ee) && je.push(""), ee.replace(Fe, (function(ee, Qe, le, Me) {
          je.push(le ? Me.replace(ge, "$1") : Qe || ee)
        })), je
      }));

      function EQ(ee) {
        if ("string" == typeof ee || Rj(ee)) return ee;
        var Qe = ee + "";
        return "0" == Qe && 1 / ee == -1 / 0 ? "-0" : Qe
      }

      function VQ(ee) {
        if (null != ee) {
          try {
            return ue.call(ee)
          } catch (Qe) {}
          try {
            return ee + ""
          } catch (Qe) {}
        }
        return ""
      }

      function uQ(ee, Qe) {
        if ("function" != typeof ee || Qe && "function" != typeof Qe) throw new TypeError("Expected a function");
        var je = function() {
          var le = arguments,
            Me = Qe ? Qe.apply(this, le) : le[0],
            ae = je.cache;
          if (ae.has(Me)) return ae.get(Me);
          var Re = ee.apply(this, le);
          return je.cache = ae.set(Me, Re), Re
        };
        return je.cache = new(uQ.Cache || GQ), je
      }

      function ZQ(ee, Qe) {
        return ee === Qe || ee !== ee && Qe !== Qe
      }

      function DQ(ee) {
        return function(ee) {
          return aj(ee) && Qj(ee)
        }(ee) && Ze.call(ee, "callee") && (!aQ.call(ee, "callee") || De.call(ee) == ae)
      }
      uQ.Cache = GQ;
      var ej = Array.isArray;

      function Qj(ee) {
        return null != ee && lj(ee.length) && !jj(ee)
      }

      function jj(ee) {
        var Qe = Mj(ee) ? De.call(ee) : "";
        return Qe == oe || "[object GeneratorFunction]" == Qe
      }

      function lj(ee) {
        return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= le
      }

      function Mj(ee) {
        var Qe = typeof ee;
        return !!ee && ("object" == Qe || "function" == Qe)
      }

      function aj(ee) {
        return !!ee && "object" == typeof ee
      }

      function Rj(ee) {
        return "symbol" == typeof ee || aj(ee) && De.call(ee) == me
      }
      var nj, Yj = ye ? (nj = ye, function(ee) {
        return nj(ee)
      }) : function(ee) {
        return aj(ee) && lj(ee.length) && !!ze[De.call(ee)]
      };

      function rj(ee) {
        return Qj(ee) ? tQ(ee) : CQ(ee)
      }

      function oj(ee) {
        return ee
      }
      ee.exports = function(ee, Qe, je) {
        var le, Me = ej(ee) || Yj(ee);
        if (Qe = WQ(Qe), null == je)
          if (Me || Mj(ee)) {
            var ae = ee.constructor;
            je = Me ? ej(ee) ? new ae : [] : jj(ae) && Mj(le = lQ(ee)) ? MQ(le) : {}
          } else je = {};
        return (Me ? Ie : LQ)(ee, (function(ee, le, Me) {
          return Qe(je, ee, le, Me)
        })), je
      }
    }(NR, NR.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: PR
    } = le
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);