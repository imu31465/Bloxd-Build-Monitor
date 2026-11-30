export const id = 164;
export const ids = [164];
export const modules = {
  7960: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AP,
      e: () => Il
    });
    var oC = {};
    lC.r(oC), lC.d(oC, {
      d: () => ao,
      f: () => Ko,
      e: () => Ao,
      g: () => gl,
      k: () => Gl,
      n: () => Zo,
      p: () => Nl,
      q: () => Mo,
      r: () => wo,
      v: () => To,
      y: () => zl,
      z: () => jo,
      B: () => so,
      E: () => Uo,
      I: () => Yl,
      H: () => Do,
      M: () => Bo,
      N: () => So
    });
    var aC = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function PC(CC) {
      return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
    }
    var AC = {
      exports: {}
    };
    ! function(CC) {
      var DC = Object.prototype.hasOwnProperty,
        lC = "~";

      function oC() {}

      function aC(CC, DC, lC) {
        this.oc = CC, this.context = DC, this.once = lC || !1
      }

      function PC(CC, DC, oC, PC, AC) {
        if ("function" !== typeof oC) throw new TypeError("The listener must be a function");
        var KC = new aC(oC, PC || CC, AC),
          LC = lC ? lC + DC : DC;
        return CC._events[LC] ? CC._events[LC].oc ? CC._events[LC] = [CC._events[LC], KC] : CC._events[LC].push(KC) : (CC._events[LC] = KC, CC._eventsCount++), CC
      }

      function AC(CC, DC) {
        0 === --CC._eventsCount ? CC._events = new oC : delete CC._events[DC]
      }

      function KC() {
        this._events = new oC, this._eventsCount = 0
      }
      Object.create && (oC.prototype = Object.create(null), (new oC).__proto__ || (lC = !1)), KC.prototype.eventNames = function() {
        var CC, oC, aC = [];
        if (0 === this._eventsCount) return aC;
        for (oC in CC = this._events) DC.call(CC, oC) && aC.push(lC ? oC.slice(1) : oC);
        return Object.getOwnPropertySymbols ? aC.concat(Object.getOwnPropertySymbols(CC)) : aC
      }, KC.prototype.listeners = function(CC) {
        var DC = lC ? lC + CC : CC,
          oC = this._events[DC];
        if (!oC) return [];
        if (oC.oc) return [oC.oc];
        for (var aC = 0, PC = oC.length, AC = new Array(PC); aC < PC; aC++) AC[aC] = oC[aC].oc;
        return AC
      }, KC.prototype.listenerCount = function(CC) {
        var DC = lC ? lC + CC : CC,
          oC = this._events[DC];
        return oC ? oC.oc ? 1 : oC.length : 0
      }, KC.prototype.emit = function(CC, DC, oC, aC, PC, AC) {
        var KC = lC ? lC + CC : CC;
        if (!this._events[KC]) return !1;
        var LC, vC, bC = this._events[KC],
          cC = arguments.length;
        if (bC.oc) {
          switch (bC.once && this.removeListener(CC, bC.oc, void 0, !0), cC) {
            case 1:
              return bC.oc.call(bC.context), !0;
            case 2:
              return bC.oc.call(bC.context, DC), !0;
            case 3:
              return bC.oc.call(bC.context, DC, oC), !0;
            case 4:
              return bC.oc.call(bC.context, DC, oC, aC), !0;
            case 5:
              return bC.oc.call(bC.context, DC, oC, aC, PC), !0;
            case 6:
              return bC.oc.call(bC.context, DC, oC, aC, PC, AC), !0
          }
          for (vC = 1, LC = new Array(cC - 1); vC < cC; vC++) LC[vC - 1] = arguments[vC];
          bC.oc.apply(bC.context, LC)
        } else {
          var hC, kC = bC.length;
          for (vC = 0; vC < kC; vC++) switch (bC[vC].once && this.removeListener(CC, bC[vC].oc, void 0, !0), cC) {
            case 1:
              bC[vC].oc.call(bC[vC].context);
              break;
            case 2:
              bC[vC].oc.call(bC[vC].context, DC);
              break;
            case 3:
              bC[vC].oc.call(bC[vC].context, DC, oC);
              break;
            case 4:
              bC[vC].oc.call(bC[vC].context, DC, oC, aC);
              break;
            default:
              if (!LC)
                for (hC = 1, LC = new Array(cC - 1); hC < cC; hC++) LC[hC - 1] = arguments[hC];
              bC[vC].oc.apply(bC[vC].context, LC)
          }
        }
        return !0
      }, KC.prototype.on = function(CC, DC, lC) {
        return PC(this, CC, DC, lC, !1)
      }, KC.prototype.once = function(CC, DC, lC) {
        return PC(this, CC, DC, lC, !0)
      }, KC.prototype.removeListener = function(CC, DC, oC, aC) {
        var PC = lC ? lC + CC : CC;
        if (!this._events[PC]) return this;
        if (!DC) return AC(this, PC), this;
        var KC = this._events[PC];
        if (KC.oc) KC.oc !== DC || aC && !KC.once || oC && KC.context !== oC || AC(this, PC);
        else {
          for (var LC = 0, vC = [], bC = KC.length; LC < bC; LC++)(KC[LC].oc !== DC || aC && !KC[LC].once || oC && KC[LC].context !== oC) && vC.push(KC[LC]);
          vC.length ? this._events[PC] = 1 === vC.length ? vC[0] : vC : AC(this, PC)
        }
        return this
      }, KC.prototype.Gy = function(CC) {
        var DC;
        return CC ? (DC = lC ? lC + CC : CC, this._events[DC] && AC(this, DC)) : (this._events = new oC, this._eventsCount = 0), this
      }, KC.prototype.off = KC.prototype.removeListener, KC.prototype.addListener = KC.prototype.on, KC.prefixed = lC, KC.EventEmitter = KC, CC.exports = KC
    }(AC);
    var KC, LC, vC = PC(AC.exports);
    ! function(CC) {
      CC.assertEqual = CC => CC, CC.assertIs = function(CC) {}, CC.assertNever = function(CC) {
        throw new Error
      }, CC.arrayToEnum = CC => {
        const DC = {};
        for (const lC of CC) DC[lC] = lC;
        return DC
      }, CC.getValidEnumValues = DC => {
        const lC = CC.objectKeys(DC).filter((CC => "number" !== typeof DC[DC[CC]])),
          oC = {};
        for (const CC of lC) oC[CC] = DC[CC];
        return CC.objectValues(oC)
      }, CC.objectValues = DC => CC.objectKeys(DC).map((function(CC) {
        return DC[CC]
      })), CC.objectKeys = "function" === typeof Object.keys ? CC => Object.keys(CC) : CC => {
        const DC = [];
        for (const lC in CC) Object.prototype.hasOwnProperty.call(CC, lC) && DC.push(lC);
        return DC
      }, CC.find = (CC, DC) => {
        for (const lC of CC)
          if (DC(lC)) return lC
      }, CC.isInteger = "function" === typeof Number.isInteger ? CC => Number.isInteger(CC) : CC => "number" === typeof CC && isFinite(CC) && Math.floor(CC) === CC, CC.joinValues = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return CC.map((CC => "string" === typeof CC ? `'${CC}'` : CC)).join(DC)
      }, CC.jsonStringifyReplacer = (CC, DC) => "bigint" === typeof DC ? DC.toString() : DC
    }(KC || (KC = {})),
    function(CC) {
      CC.mergeShapes = (CC, DC) => ({
        ...CC,
        ...DC
      })
    }(LC || (LC = {}));
    const bC = KC.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      cC = CC => {
        switch (typeof CC) {
          case "undefined":
            return bC.undefined;
          case "string":
            return bC.string;
          case "number":
            return isNaN(CC) ? bC.nan : bC.number;
          case "boolean":
            return bC.boolean;
          case "function":
            return bC.function;
          case "bigint":
            return bC.bigint;
          case "symbol":
            return bC.symbol;
          case "object":
            return Array.isArray(CC) ? bC.array : null === CC ? bC.null : CC.then && "function" === typeof CC.then && CC.catch && "function" === typeof CC.catch ? bC.promise : "undefined" !== typeof Map && CC instanceof Map ? bC.map : "undefined" !== typeof Set && CC instanceof Set ? bC.set : "undefined" !== typeof Date && CC instanceof Date ? bC.date : bC.object;
          default:
            return bC.unknown
        }
      },
      hC = KC.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class kC extends Error {
      constructor(CC) {
        var DC;
        super(), DC = this, this.issues = [], this.addIssue = CC => {
          this.issues = [...this.issues, CC]
        }, this.addIssues = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          DC.issues = [...DC.issues, ...CC]
        };
        const lC = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, lC) : this.__proto__ = lC, this.name = "ZodError", this.issues = CC
      }
      get errors() {
        return this.issues
      }
      format(CC) {
        const DC = CC || function(CC) {
            return CC.message
          },
          lC = {
            _errors: []
          },
          oC = CC => {
            for (const aC of CC.issues)
              if ("invalid_union" === aC.code) aC.unionErrors.map(oC);
              else if ("invalid_return_type" === aC.code) oC(aC.returnTypeError);
            else if ("invalid_arguments" === aC.code) oC(aC.argumentsError);
            else if (0 === aC.path.length) lC._errors.push(DC(aC));
            else {
              let CC = lC,
                oC = 0;
              for (; oC < aC.path.length;) {
                const lC = aC.path[oC];
                oC === aC.path.length - 1 ? (CC[lC] = CC[lC] || {
                  _errors: []
                }, CC[lC]._errors.push(DC(aC))) : CC[lC] = CC[lC] || {
                  _errors: []
                }, CC = CC[lC], oC++
              }
            }
          };
        return oC(this), lC
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, KC.jsonStringifyReplacer, 2)
      }
      get yc() {
        return 0 === this.issues.length
      }
      flatten() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CC => CC.message;
        const DC = {},
          lC = [];
        for (const oC of this.issues) oC.path.length > 0 ? (DC[oC.path[0]] = DC[oC.path[0]] || [], DC[oC.path[0]].push(CC(oC))) : lC.push(CC(oC));
        return {
          formErrors: lC,
          fieldErrors: DC
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    kC.create = CC => new kC(CC);
    const QC = (CC, DC) => {
      let lC;
      switch (CC.code) {
        case hC.invalid_type:
          lC = CC.received === bC.undefined ? "Required" : `Expected ${CC.expected}, received ${CC.received}`;
          break;
        case hC.invalid_literal:
          lC = `Invalid literal value, expected ${JSON.stringify(CC.expected,KC.jsonStringifyReplacer)}`;
          break;
        case hC.unrecognized_keys:
          lC = `Unrecognized key(s) in object: ${KC.joinValues(CC.keys,", ")}`;
          break;
        case hC.invalid_union:
          lC = "Invalid input";
          break;
        case hC.invalid_union_discriminator:
          lC = `Invalid discriminator value. Expected ${KC.joinValues(CC.options)}`;
          break;
        case hC.invalid_enum_value:
          lC = `Invalid enum value. Expected ${KC.joinValues(CC.options)}, received '${CC.received}'`;
          break;
        case hC.invalid_arguments:
          lC = "Invalid function arguments";
          break;
        case hC.invalid_return_type:
          lC = "Invalid function return type";
          break;
        case hC.invalid_date:
          lC = "Invalid date";
          break;
        case hC.invalid_string:
          "object" === typeof CC.validation ? "includes" in CC.validation ? (lC = `Invalid input: must include "${CC.validation.includes}"`, "number" === typeof CC.validation.position && (lC = `${lC} at one or more positions greater than or equal to ${CC.validation.position}`)) : "startsWith" in CC.validation ? lC = `Invalid input: must start with "${CC.validation.startsWith}"` : "endsWith" in CC.validation ? lC = `Invalid input: must end with "${CC.validation.endsWith}"` : KC.assertNever(CC.validation) : lC = "regex" !== CC.validation ? `Invalid ${CC.validation}` : "Invalid";
          break;
        case hC.too_small:
          lC = "array" === CC.type ? `Array must contain ${CC.exact?"exactly":CC.inclusive?"at least":"more than"} ${CC.minimum} element(s)` : "string" === CC.type ? `String must contain ${CC.exact?"exactly":CC.inclusive?"at least":"over"} ${CC.minimum} character(s)` : "number" === CC.type ? `Number must be ${CC.exact?"exactly equal to ":CC.inclusive?"greater than or equal to ":"greater than "}${CC.minimum}` : "date" === CC.type ? `Date must be ${CC.exact?"exactly equal to ":CC.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(CC.minimum))}` : "Invalid input";
          break;
        case hC.too_big:
          lC = "array" === CC.type ? `Array must contain ${CC.exact?"exactly":CC.inclusive?"at most":"less than"} ${CC.maximum} element(s)` : "string" === CC.type ? `String must contain ${CC.exact?"exactly":CC.inclusive?"at most":"under"} ${CC.maximum} character(s)` : "number" === CC.type ? `Number must be ${CC.exact?"exactly":CC.inclusive?"less than or equal to":"less than"} ${CC.maximum}` : "bigint" === CC.type ? `BigInt must be ${CC.exact?"exactly":CC.inclusive?"less than or equal to":"less than"} ${CC.maximum}` : "date" === CC.type ? `Date must be ${CC.exact?"exactly":CC.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(CC.maximum))}` : "Invalid input";
          break;
        case hC.custom:
          lC = "Invalid input";
          break;
        case hC.invalid_intersection_types:
          lC = "Intersection results could not be merged";
          break;
        case hC.not_multiple_of:
          lC = `Number must be a multiple of ${CC.multipleOf}`;
          break;
        case hC.not_finite:
          lC = "Number must be finite";
          break;
        default:
          lC = DC.defaultError, KC.assertNever(CC)
      }
      return {
        message: lC
      }
    };
    let rC = QC;

    function yC() {
      return rC
    }
    const iC = CC => {
      const {
        data: DC,
        path: lC,
        errorMaps: oC,
        issueData: aC
      } = CC, PC = [...lC, ...aC.path || []], AC = {
        ...aC,
        path: PC
      };
      let KC = "";
      const LC = oC.filter((CC => !!CC)).slice().reverse();
      for (const vC of LC) KC = vC(AC, {
        data: DC,
        defaultError: KC
      }).message;
      return {
        ...aC,
        path: PC,
        message: aC.message || KC
      }
    };

    function XC(CC, DC) {
      const lC = iC({
        issueData: DC,
        data: CC.data,
        path: CC.path,
        errorMaps: [CC.common.contextualErrorMap, CC.schemaErrorMap, yC(), QC].filter((CC => !!CC))
      });
      CC.common.issues.push(lC)
    }
    class RC {
      constructor() {
        this.value = "valid"
      }
      HQ() {
        "valid" === this.value && (this.value = "HQ")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(CC, DC) {
        const lC = [];
        for (const oC of DC) {
          if ("aborted" === oC.status) return EC;
          "HQ" === oC.status && CC.HQ(), lC.push(oC.value)
        }
        return {
          status: CC.value,
          value: lC
        }
      }
      static async mergeObjectAsync(CC, DC) {
        const lC = [];
        for (const oC of DC) lC.push({
          key: await oC.key,
          value: await oC.value
        });
        return RC.mergeObjectSync(CC, lC)
      }
      static mergeObjectSync(CC, DC) {
        const lC = {};
        for (const oC of DC) {
          const {
            key: DC,
            value: aC
          } = oC;
          if ("aborted" === DC.status) return EC;
          if ("aborted" === aC.status) return EC;
          "HQ" === DC.status && CC.HQ(), "HQ" === aC.status && CC.HQ(), "__proto__" === DC.value || "undefined" === typeof aC.value && !oC.alwaysSet || (lC[DC.value] = aC.value)
        }
        return {
          status: CC.value,
          value: lC
        }
      }
    }
    const EC = Object.freeze({
        status: "aborted"
      }),
      xC = CC => ({
        status: "HQ",
        value: CC
      }),
      nC = CC => ({
        status: "valid",
        value: CC
      }),
      wC = CC => "aborted" === CC.status,
      uC = CC => "HQ" === CC.status,
      jC = CC => "valid" === CC.status,
      SC = CC => "undefined" !== typeof Promise && CC instanceof Promise;
    var BC;
    ! function(CC) {
      CC.errToObj = CC => "string" === typeof CC ? {
        message: CC
      } : CC || {}, CC.toString = CC => "string" === typeof CC ? CC : null === CC || void 0 === CC ? void 0 : CC.message
    }(BC || (BC = {}));
    class sC {
      constructor(CC, DC, lC, oC) {
        this._cachedPath = [], this.parent = CC, this.data = DC, this._path = lC, this._key = oC
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const ZC = (CC, DC) => {
      if (jC(DC)) return {
        success: !0,
        data: DC.value
      };
      if (!CC.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const DC = new kC(CC.common.issues);
          return this._error = DC, this._error
        }
      }
    };

    function UC(CC) {
      if (!CC) return {};
      const {
        errorMap: DC,
        invalid_type_error: lC,
        required_error: oC,
        description: aC
      } = CC;
      if (DC && (lC || oC)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (DC) return {
        errorMap: DC,
        description: aC
      };
      return {
        errorMap: (CC, DC) => "invalid_type" !== CC.code ? {
          message: DC.defaultError
        } : "undefined" === typeof DC.data ? {
          message: null !== oC && void 0 !== oC ? oC : DC.defaultError
        } : {
          message: null !== lC && void 0 !== lC ? lC : DC.defaultError
        },
        description: aC
      }
    }
    class TC {
      constructor(CC) {
        this.spa = this.safeParseAsync, this._def = CC, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(CC) {
        return cC(CC.data)
      }
      _getOrReturnCtx(CC, DC) {
        return DC || {
          common: CC.parent.common,
          data: CC.data,
          parsedType: cC(CC.data),
          schemaErrorMap: this._def.errorMap,
          path: CC.path,
          parent: CC.parent
        }
      }
      _processInputParams(CC) {
        return {
          status: new RC,
          ctx: {
            common: CC.parent.common,
            data: CC.data,
            parsedType: cC(CC.data),
            schemaErrorMap: this._def.errorMap,
            path: CC.path,
            parent: CC.parent
          }
        }
      }
      _parseSync(CC) {
        const DC = this._parse(CC);
        if (SC(DC)) throw new Error("Synchronous parse encountered promise.");
        return DC
      }
      _parseAsync(CC) {
        const DC = this._parse(CC);
        return Promise.resolve(DC)
      }
      parse(CC, DC) {
        const lC = this.safeParse(CC, DC);
        if (lC.success) return lC.data;
        throw lC.error
      }
      safeParse(CC, DC) {
        var lC;
        const oC = {
            common: {
              issues: [],
              async: null !== (lC = null === DC || void 0 === DC ? void 0 : DC.async) && void 0 !== lC && lC,
              contextualErrorMap: null === DC || void 0 === DC ? void 0 : DC.errorMap
            },
            path: (null === DC || void 0 === DC ? void 0 : DC.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: CC,
            parsedType: cC(CC)
          },
          aC = this._parseSync({
            data: CC,
            path: oC.path,
            parent: oC
          });
        return ZC(oC, aC)
      }
      async parseAsync(CC, DC) {
        const lC = await this.safeParseAsync(CC, DC);
        if (lC.success) return lC.data;
        throw lC.error
      }
      async safeParseAsync(CC, DC) {
        const lC = {
            common: {
              issues: [],
              contextualErrorMap: null === DC || void 0 === DC ? void 0 : DC.errorMap,
              async: !0
            },
            path: (null === DC || void 0 === DC ? void 0 : DC.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: CC,
            parsedType: cC(CC)
          },
          oC = this._parse({
            data: CC,
            path: lC.path,
            parent: lC
          }),
          aC = await (SC(oC) ? oC : Promise.resolve(oC));
        return ZC(lC, aC)
      }
      refine(CC, DC) {
        const lC = CC => "string" === typeof DC || "undefined" === typeof DC ? {
          message: DC
        } : "function" === typeof DC ? DC(CC) : DC;
        return this._refinement(((DC, oC) => {
          const aC = CC(DC),
            PC = () => oC.addIssue({
              code: hC.custom,
              ...lC(DC)
            });
          return "undefined" !== typeof Promise && aC instanceof Promise ? aC.then((CC => !!CC || (PC(), !1))) : !!aC || (PC(), !1)
        }))
      }
      refinement(CC, DC) {
        return this._refinement(((lC, oC) => !!CC(lC) || (oC.addIssue("function" === typeof DC ? DC(lC, oC) : DC), !1)))
      }
      _refinement(CC) {
        return new ED({
          schema: this,
          typeName: dD.ZodEffects,
          effect: {
            type: "refinement",
            refinement: CC
          }
        })
      }
      superRefine(CC) {
        return this._refinement(CC)
      }
      optional() {
        return xD.create(this, this._def)
      }
      nullable() {
        return nD.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return DD.create(this, this._def)
      }
      promise() {
        return RD.create(this, this._def)
      }
      or(CC) {
        return aD.create([this, CC], this._def)
      }
      and(CC) {
        return LD.create(this, CC, this._def)
      }
      transform(CC) {
        return new ED({
          ...UC(this._def),
          schema: this,
          typeName: dD.ZodEffects,
          effect: {
            type: "transform",
            transform: CC
          }
        })
      }
      default (CC) {
        const DC = "function" === typeof CC ? CC : () => CC;
        return new wD({
          ...UC(this._def),
          innerType: this,
          defaultValue: DC,
          typeName: dD.ZodDefault
        })
      }
      brand() {
        return new BD({
          typeName: dD.ZodBranded,
          type: this,
          ...UC(this._def)
        })
      } catch (CC) {
        const DC = "function" === typeof CC ? CC : () => CC;
        return new uD({
          ...UC(this._def),
          innerType: this,
          catchValue: DC,
          typeName: dD.ZodCatch
        })
      }
      describe(CC) {
        return new(0, this.constructor)({
          ...this._def,
          description: CC
        })
      }
      pipe(CC) {
        return sD.create(this, CC)
      }
      readonly() {
        return ZD.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const dC = /^c[^\s-]{8,}$/i,
      MC = /^[a-z][a-z0-9]*$/,
      IC = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      eC = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      qC = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let tC;
    const FC = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      JC = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class OC extends TC {
      _parse(CC) {
        this._def.coerce && (CC.data = String(CC.data));
        if (this._getType(CC) !== bC.string) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.string,
            received: DC.parsedType
          }), EC
        }
        const DC = new RC;
        let lC;
        for (const LC of this._def.checks)
          if ("min" === LC.kind) CC.data.length < LC.value && (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
            code: hC.too_small,
            minimum: LC.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: LC.message
          }), DC.HQ());
          else if ("max" === LC.kind) CC.data.length > LC.value && (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          code: hC.too_big,
          maximum: LC.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: LC.message
        }), DC.HQ());
        else if ("length" === LC.kind) {
          const oC = CC.data.length > LC.value,
            aC = CC.data.length < LC.value;
          (oC || aC) && (lC = this._getOrReturnCtx(CC, lC), oC ? XC(lC, {
            code: hC.too_big,
            maximum: LC.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: LC.message
          }) : aC && XC(lC, {
            code: hC.too_small,
            minimum: LC.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: LC.message
          }), DC.HQ())
        } else if ("email" === LC.kind) qC.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "email",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ());
        else if ("emoji" === LC.kind) tC || (tC = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), tC.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "emoji",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ());
        else if ("uuid" === LC.kind) eC.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "uuid",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ());
        else if ("cuid" === LC.kind) dC.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "cuid",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ());
        else if ("cuid2" === LC.kind) MC.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "cuid2",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ());
        else if ("ulid" === LC.kind) IC.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "ulid",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ());
        else if ("url" === LC.kind) try {
          new URL(CC.data)
        } catch (AC) {
          lC = this._getOrReturnCtx(CC, lC), XC(lC, {
            validation: "url",
            code: hC.invalid_string,
            message: LC.message
          }), DC.HQ()
        } else if ("regex" === LC.kind) {
          LC.regex.lastIndex = 0;
          LC.regex.test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
            validation: "regex",
            code: hC.invalid_string,
            message: LC.message
          }), DC.HQ())
        } else if ("trim" === LC.kind) CC.data = CC.data.trim();
        else if ("includes" === LC.kind) CC.data.includes(LC.value, LC.position) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          code: hC.invalid_string,
          validation: {
            includes: LC.value,
            position: LC.position
          },
          message: LC.message
        }), DC.HQ());
        else if ("toLowerCase" === LC.kind) CC.data = CC.data.toLowerCase();
        else if ("toUpperCase" === LC.kind) CC.data = CC.data.toUpperCase();
        else if ("startsWith" === LC.kind) CC.data.startsWith(LC.value) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          code: hC.invalid_string,
          validation: {
            startsWith: LC.value
          },
          message: LC.message
        }), DC.HQ());
        else if ("endsWith" === LC.kind) CC.data.endsWith(LC.value) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          code: hC.invalid_string,
          validation: {
            endsWith: LC.value
          },
          message: LC.message
        }), DC.HQ());
        else if ("datetime" === LC.kind) {
          ((PC = LC).precision ? PC.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${PC.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${PC.precision}}Z$`) : 0 === PC.precision ? PC.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : PC.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(CC.data) || (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
            code: hC.invalid_string,
            validation: "datetime",
            message: LC.message
          }), DC.HQ())
        } else "ip" === LC.kind ? (oC = CC.data, ("v4" !== (aC = LC.version) && aC || !FC.test(oC)) && ("v6" !== aC && aC || !JC.test(oC)) && (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          validation: "ip",
          code: hC.invalid_string,
          message: LC.message
        }), DC.HQ())) : KC.assertNever(LC);
        var oC, aC, PC;
        return {
          status: DC.value,
          value: CC.data
        }
      }
      _regex(CC, DC, lC) {
        return this.refinement((DC => CC.test(DC)), {
          validation: DC,
          code: hC.invalid_string,
          ...BC.errToObj(lC)
        })
      }
      _addCheck(CC) {
        return new OC({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      email(CC) {
        return this._addCheck({
          kind: "email",
          ...BC.errToObj(CC)
        })
      }
      url(CC) {
        return this._addCheck({
          kind: "url",
          ...BC.errToObj(CC)
        })
      }
      emoji(CC) {
        return this._addCheck({
          kind: "emoji",
          ...BC.errToObj(CC)
        })
      }
      uuid(CC) {
        return this._addCheck({
          kind: "uuid",
          ...BC.errToObj(CC)
        })
      }
      cuid(CC) {
        return this._addCheck({
          kind: "cuid",
          ...BC.errToObj(CC)
        })
      }
      cuid2(CC) {
        return this._addCheck({
          kind: "cuid2",
          ...BC.errToObj(CC)
        })
      }
      ulid(CC) {
        return this._addCheck({
          kind: "ulid",
          ...BC.errToObj(CC)
        })
      }
      ip(CC) {
        return this._addCheck({
          kind: "ip",
          ...BC.errToObj(CC)
        })
      }
      datetime(CC) {
        var DC;
        return "string" === typeof CC ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: CC
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === CC || void 0 === CC ? void 0 : CC.precision) ? null : null === CC || void 0 === CC ? void 0 : CC.precision,
          offset: null !== (DC = null === CC || void 0 === CC ? void 0 : CC.offset) && void 0 !== DC && DC,
          ...BC.errToObj(null === CC || void 0 === CC ? void 0 : CC.message)
        })
      }
      regex(CC, DC) {
        return this._addCheck({
          kind: "regex",
          regex: CC,
          ...BC.errToObj(DC)
        })
      }
      includes(CC, DC) {
        return this._addCheck({
          kind: "includes",
          value: CC,
          position: null === DC || void 0 === DC ? void 0 : DC.position,
          ...BC.errToObj(null === DC || void 0 === DC ? void 0 : DC.message)
        })
      }
      startsWith(CC, DC) {
        return this._addCheck({
          kind: "startsWith",
          value: CC,
          ...BC.errToObj(DC)
        })
      }
      endsWith(CC, DC) {
        return this._addCheck({
          kind: "endsWith",
          value: CC,
          ...BC.errToObj(DC)
        })
      }
      min(CC, DC) {
        return this._addCheck({
          kind: "min",
          value: CC,
          ...BC.errToObj(DC)
        })
      }
      max(CC, DC) {
        return this._addCheck({
          kind: "max",
          value: CC,
          ...BC.errToObj(DC)
        })
      }
      length(CC, DC) {
        return this._addCheck({
          kind: "length",
          value: CC,
          ...BC.errToObj(DC)
        })
      }
      nonempty(CC) {
        return this.min(1, BC.errToObj(CC))
      }
      trim() {
        return new OC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new OC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new OC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((CC => "datetime" === CC.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((CC => "email" === CC.kind))
      }
      get isURL() {
        return !!this._def.checks.find((CC => "url" === CC.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((CC => "emoji" === CC.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((CC => "uuid" === CC.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((CC => "cuid" === CC.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((CC => "cuid2" === CC.kind))
      }
      get isULID() {
        return !!this._def.checks.find((CC => "ulid" === CC.kind))
      }
      get isIP() {
        return !!this._def.checks.find((CC => "ip" === CC.kind))
      }
      get minLength() {
        let CC = null;
        for (const DC of this._def.checks) "min" === DC.kind && (null === CC || DC.value > CC) && (CC = DC.value);
        return CC
      }
      get maxLength() {
        let CC = null;
        for (const DC of this._def.checks) "max" === DC.kind && (null === CC || DC.value < CC) && (CC = DC.value);
        return CC
      }
    }

    function VC(CC, DC) {
      const lC = (CC.toString().split(".")[1] || "").length,
        oC = (DC.toString().split(".")[1] || "").length,
        aC = lC > oC ? lC : oC;
      return parseInt(CC.toFixed(aC).replace(".", "")) % parseInt(DC.toFixed(aC).replace(".", "")) / Math.pow(10, aC)
    }
    OC.create = CC => {
      var DC;
      return new OC({
        checks: [],
        typeName: dD.ZodString,
        coerce: null !== (DC = null === CC || void 0 === CC ? void 0 : CC.coerce) && void 0 !== DC && DC,
        ...UC(CC)
      })
    };
    class HC extends TC {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(CC) {
        this._def.coerce && (CC.data = Number(CC.data));
        if (this._getType(CC) !== bC.number) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.number,
            received: DC.parsedType
          }), EC
        }
        let DC;
        const lC = new RC;
        for (const oC of this._def.checks)
          if ("int" === oC.kind) KC.isInteger(CC.data) || (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
            code: hC.invalid_type,
            expected: "integer",
            received: "float",
            message: oC.message
          }), lC.HQ());
          else if ("min" === oC.kind) {
          (oC.inclusive ? CC.data < oC.value : CC.data <= oC.value) && (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
            code: hC.too_small,
            minimum: oC.value,
            type: "number",
            inclusive: oC.inclusive,
            exact: !1,
            message: oC.message
          }), lC.HQ())
        } else if ("max" === oC.kind) {
          (oC.inclusive ? CC.data > oC.value : CC.data >= oC.value) && (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
            code: hC.too_big,
            maximum: oC.value,
            type: "number",
            inclusive: oC.inclusive,
            exact: !1,
            message: oC.message
          }), lC.HQ())
        } else "multipleOf" === oC.kind ? 0 !== VC(CC.data, oC.value) && (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
          code: hC.not_multiple_of,
          multipleOf: oC.value,
          message: oC.message
        }), lC.HQ()) : "finite" === oC.kind ? Number.isFinite(CC.data) || (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
          code: hC.not_finite,
          message: oC.message
        }), lC.HQ()) : KC.assertNever(oC);
        return {
          status: lC.value,
          value: CC.data
        }
      }
      gte(CC, DC) {
        return this.setLimit("min", CC, !0, BC.toString(DC))
      }
      gt(CC, DC) {
        return this.setLimit("min", CC, !1, BC.toString(DC))
      }
      lte(CC, DC) {
        return this.setLimit("max", CC, !0, BC.toString(DC))
      }
      lt(CC, DC) {
        return this.setLimit("max", CC, !1, BC.toString(DC))
      }
      setLimit(CC, DC, lC, oC) {
        return new HC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: CC,
            value: DC,
            inclusive: lC,
            message: BC.toString(oC)
          }]
        })
      }
      _addCheck(CC) {
        return new HC({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      int(CC) {
        return this._addCheck({
          kind: "int",
          message: BC.toString(CC)
        })
      }
      positive(CC) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: BC.toString(CC)
        })
      }
      negative(CC) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: BC.toString(CC)
        })
      }
      nonpositive(CC) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: BC.toString(CC)
        })
      }
      nonnegative(CC) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: BC.toString(CC)
        })
      }
      multipleOf(CC, DC) {
        return this._addCheck({
          kind: "multipleOf",
          value: CC,
          message: BC.toString(DC)
        })
      }
      finite(CC) {
        return this._addCheck({
          kind: "finite",
          message: BC.toString(CC)
        })
      }
      safe(CC) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: BC.toString(CC)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: BC.toString(CC)
        })
      }
      get minValue() {
        let CC = null;
        for (const DC of this._def.checks) "min" === DC.kind && (null === CC || DC.value > CC) && (CC = DC.value);
        return CC
      }
      get maxValue() {
        let CC = null;
        for (const DC of this._def.checks) "max" === DC.kind && (null === CC || DC.value < CC) && (CC = DC.value);
        return CC
      }
      get isInt() {
        return !!this._def.checks.find((CC => "int" === CC.kind || "multipleOf" === CC.kind && KC.isInteger(CC.value)))
      }
      get isFinite() {
        let CC = null,
          DC = null;
        for (const lC of this._def.checks) {
          if ("finite" === lC.kind || "int" === lC.kind || "multipleOf" === lC.kind) return !0;
          "min" === lC.kind ? (null === DC || lC.value > DC) && (DC = lC.value) : "max" === lC.kind && (null === CC || lC.value < CC) && (CC = lC.value)
        }
        return Number.isFinite(DC) && Number.isFinite(CC)
      }
    }
    HC.create = CC => new HC({
      checks: [],
      typeName: dD.ZodNumber,
      coerce: (null === CC || void 0 === CC ? void 0 : CC.coerce) || !1,
      ...UC(CC)
    });
    class WC extends TC {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(CC) {
        this._def.coerce && (CC.data = BigInt(CC.data));
        if (this._getType(CC) !== bC.bigint) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.bigint,
            received: DC.parsedType
          }), EC
        }
        let DC;
        const lC = new RC;
        for (const oC of this._def.checks)
          if ("min" === oC.kind) {
            (oC.inclusive ? CC.data < oC.value : CC.data <= oC.value) && (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
              code: hC.too_small,
              type: "bigint",
              minimum: oC.value,
              inclusive: oC.inclusive,
              message: oC.message
            }), lC.HQ())
          } else if ("max" === oC.kind) {
          (oC.inclusive ? CC.data > oC.value : CC.data >= oC.value) && (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
            code: hC.too_big,
            type: "bigint",
            maximum: oC.value,
            inclusive: oC.inclusive,
            message: oC.message
          }), lC.HQ())
        } else "multipleOf" === oC.kind ? CC.data % oC.value !== BigInt(0) && (DC = this._getOrReturnCtx(CC, DC), XC(DC, {
          code: hC.not_multiple_of,
          multipleOf: oC.value,
          message: oC.message
        }), lC.HQ()) : KC.assertNever(oC);
        return {
          status: lC.value,
          value: CC.data
        }
      }
      gte(CC, DC) {
        return this.setLimit("min", CC, !0, BC.toString(DC))
      }
      gt(CC, DC) {
        return this.setLimit("min", CC, !1, BC.toString(DC))
      }
      lte(CC, DC) {
        return this.setLimit("max", CC, !0, BC.toString(DC))
      }
      lt(CC, DC) {
        return this.setLimit("max", CC, !1, BC.toString(DC))
      }
      setLimit(CC, DC, lC, oC) {
        return new WC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: CC,
            value: DC,
            inclusive: lC,
            message: BC.toString(oC)
          }]
        })
      }
      _addCheck(CC) {
        return new WC({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      positive(CC) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: BC.toString(CC)
        })
      }
      negative(CC) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: BC.toString(CC)
        })
      }
      nonpositive(CC) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: BC.toString(CC)
        })
      }
      nonnegative(CC) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: BC.toString(CC)
        })
      }
      multipleOf(CC, DC) {
        return this._addCheck({
          kind: "multipleOf",
          value: CC,
          message: BC.toString(DC)
        })
      }
      get minValue() {
        let CC = null;
        for (const DC of this._def.checks) "min" === DC.kind && (null === CC || DC.value > CC) && (CC = DC.value);
        return CC
      }
      get maxValue() {
        let CC = null;
        for (const DC of this._def.checks) "max" === DC.kind && (null === CC || DC.value < CC) && (CC = DC.value);
        return CC
      }
    }
    WC.create = CC => {
      var DC;
      return new WC({
        checks: [],
        typeName: dD.ZodBigInt,
        coerce: null !== (DC = null === CC || void 0 === CC ? void 0 : CC.coerce) && void 0 !== DC && DC,
        ...UC(CC)
      })
    };
    class mC extends TC {
      _parse(CC) {
        this._def.coerce && (CC.data = Boolean(CC.data));
        if (this._getType(CC) !== bC.boolean) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.boolean,
            received: DC.parsedType
          }), EC
        }
        return nC(CC.data)
      }
    }
    mC.create = CC => new mC({
      typeName: dD.ZodBoolean,
      coerce: (null === CC || void 0 === CC ? void 0 : CC.coerce) || !1,
      ...UC(CC)
    });
    class fC extends TC {
      _parse(CC) {
        this._def.coerce && (CC.data = new Date(CC.data));
        if (this._getType(CC) !== bC.date) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.date,
            received: DC.parsedType
          }), EC
        }
        if (isNaN(CC.data.getTime())) {
          return XC(this._getOrReturnCtx(CC), {
            code: hC.invalid_date
          }), EC
        }
        const DC = new RC;
        let lC;
        for (const oC of this._def.checks) "min" === oC.kind ? CC.data.getTime() < oC.value && (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          code: hC.too_small,
          message: oC.message,
          inclusive: !0,
          exact: !1,
          minimum: oC.value,
          type: "date"
        }), DC.HQ()) : "max" === oC.kind ? CC.data.getTime() > oC.value && (lC = this._getOrReturnCtx(CC, lC), XC(lC, {
          code: hC.too_big,
          message: oC.message,
          inclusive: !0,
          exact: !1,
          maximum: oC.value,
          type: "date"
        }), DC.HQ()) : KC.assertNever(oC);
        return {
          status: DC.value,
          value: new Date(CC.data.getTime())
        }
      }
      _addCheck(CC) {
        return new fC({
          ...this._def,
          checks: [...this._def.checks, CC]
        })
      }
      min(CC, DC) {
        return this._addCheck({
          kind: "min",
          value: CC.getTime(),
          message: BC.toString(DC)
        })
      }
      max(CC, DC) {
        return this._addCheck({
          kind: "max",
          value: CC.getTime(),
          message: BC.toString(DC)
        })
      }
      get minDate() {
        let CC = null;
        for (const DC of this._def.checks) "min" === DC.kind && (null === CC || DC.value > CC) && (CC = DC.value);
        return null != CC ? new Date(CC) : null
      }
      get maxDate() {
        let CC = null;
        for (const DC of this._def.checks) "max" === DC.kind && (null === CC || DC.value < CC) && (CC = DC.value);
        return null != CC ? new Date(CC) : null
      }
    }
    fC.create = CC => new fC({
      checks: [],
      coerce: (null === CC || void 0 === CC ? void 0 : CC.coerce) || !1,
      typeName: dD.ZodDate,
      ...UC(CC)
    });
    class GC extends TC {
      _parse(CC) {
        if (this._getType(CC) !== bC.symbol) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.symbol,
            received: DC.parsedType
          }), EC
        }
        return nC(CC.data)
      }
    }
    GC.create = CC => new GC({
      typeName: dD.ZodSymbol,
      ...UC(CC)
    });
    class gC extends TC {
      _parse(CC) {
        if (this._getType(CC) !== bC.undefined) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.undefined,
            received: DC.parsedType
          }), EC
        }
        return nC(CC.data)
      }
    }
    gC.create = CC => new gC({
      typeName: dD.ZodUndefined,
      ...UC(CC)
    });
    class zC extends TC {
      _parse(CC) {
        if (this._getType(CC) !== bC.null) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.null,
            received: DC.parsedType
          }), EC
        }
        return nC(CC.data)
      }
    }
    zC.create = CC => new zC({
      typeName: dD.ZodNull,
      ...UC(CC)
    });
    class YC extends TC {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(CC) {
        return nC(CC.data)
      }
    }
    YC.create = CC => new YC({
      typeName: dD.ZodAny,
      ...UC(CC)
    });
    class NC extends TC {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(CC) {
        return nC(CC.data)
      }
    }
    NC.create = CC => new NC({
      typeName: dD.ZodUnknown,
      ...UC(CC)
    });
    class pC extends TC {
      _parse(CC) {
        const DC = this._getOrReturnCtx(CC);
        return XC(DC, {
          code: hC.invalid_type,
          expected: bC.never,
          received: DC.parsedType
        }), EC
      }
    }
    pC.create = CC => new pC({
      typeName: dD.ZodNever,
      ...UC(CC)
    });
    class CD extends TC {
      _parse(CC) {
        if (this._getType(CC) !== bC.undefined) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.void,
            received: DC.parsedType
          }), EC
        }
        return nC(CC.data)
      }
    }
    CD.create = CC => new CD({
      typeName: dD.ZodVoid,
      ...UC(CC)
    });
    class DD extends TC {
      _parse(CC) {
        const {
          ctx: DC,
          status: lC
        } = this._processInputParams(CC), oC = this._def;
        if (DC.parsedType !== bC.array) return XC(DC, {
          code: hC.invalid_type,
          expected: bC.array,
          received: DC.parsedType
        }), EC;
        if (null !== oC.exactLength) {
          const CC = DC.data.length > oC.exactLength.value,
            aC = DC.data.length < oC.exactLength.value;
          (CC || aC) && (XC(DC, {
            code: CC ? hC.too_big : hC.too_small,
            minimum: aC ? oC.exactLength.value : void 0,
            maximum: CC ? oC.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: oC.exactLength.message
          }), lC.HQ())
        }
        if (null !== oC.minLength && DC.data.length < oC.minLength.value && (XC(DC, {
            code: hC.too_small,
            minimum: oC.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: oC.minLength.message
          }), lC.HQ()), null !== oC.maxLength && DC.data.length > oC.maxLength.value && (XC(DC, {
            code: hC.too_big,
            maximum: oC.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: oC.maxLength.message
          }), lC.HQ()), DC.common.async) return Promise.all([...DC.data].map(((CC, lC) => oC.type._parseAsync(new sC(DC, CC, DC.path, lC))))).then((CC => RC.mergeArray(lC, CC)));
        const aC = [...DC.data].map(((CC, lC) => oC.type._parseSync(new sC(DC, CC, DC.path, lC))));
        return RC.mergeArray(lC, aC)
      }
      get element() {
        return this._def.type
      }
      min(CC, DC) {
        return new DD({
          ...this._def,
          minLength: {
            value: CC,
            message: BC.toString(DC)
          }
        })
      }
      max(CC, DC) {
        return new DD({
          ...this._def,
          maxLength: {
            value: CC,
            message: BC.toString(DC)
          }
        })
      }
      length(CC, DC) {
        return new DD({
          ...this._def,
          exactLength: {
            value: CC,
            message: BC.toString(DC)
          }
        })
      }
      nonempty(CC) {
        return this.min(1, CC)
      }
    }

    function lD(CC) {
      if (CC instanceof oD) {
        const DC = {};
        for (const lC in CC.shape) {
          const oC = CC.shape[lC];
          DC[lC] = xD.create(lD(oC))
        }
        return new oD({
          ...CC._def,
          shape: () => DC
        })
      }
      return CC instanceof DD ? new DD({
        ...CC._def,
        type: lD(CC.element)
      }) : CC instanceof xD ? xD.create(lD(CC.unwrap())) : CC instanceof nD ? nD.create(lD(CC.unwrap())) : CC instanceof vD ? vD.create(CC.items.map((CC => lD(CC)))) : CC
    }
    DD.create = (CC, DC) => new DD({
      type: CC,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: dD.ZodArray,
      ...UC(DC)
    });
    class oD extends TC {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const CC = this._def.shape(),
          DC = KC.objectKeys(CC);
        return this._cached = {
          shape: CC,
          keys: DC
        }
      }
      _parse(CC) {
        if (this._getType(CC) !== bC.object) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.object,
            received: DC.parsedType
          }), EC
        }
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC), {
          shape: oC,
          keys: aC
        } = this._getCached(), PC = [];
        if (!(this._def.catchall instanceof pC && "strip" === this._def.unknownKeys))
          for (const KC in lC.data) aC.includes(KC) || PC.push(KC);
        const AC = [];
        for (const KC of aC) {
          const CC = oC[KC],
            DC = lC.data[KC];
          AC.push({
            key: {
              status: "valid",
              value: KC
            },
            value: CC._parse(new sC(lC, DC, lC.path, KC)),
            alwaysSet: KC in lC.data
          })
        }
        if (this._def.catchall instanceof pC) {
          const CC = this._def.unknownKeys;
          if ("passthrough" === CC)
            for (const DC of PC) AC.push({
              key: {
                status: "valid",
                value: DC
              },
              value: {
                status: "valid",
                value: lC.data[DC]
              }
            });
          else if ("strict" === CC) PC.length > 0 && (XC(lC, {
            code: hC.unrecognized_keys,
            keys: PC
          }), DC.HQ());
          else if ("strip" !== CC) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const CC = this._def.catchall;
          for (const DC of PC) {
            const oC = lC.data[DC];
            AC.push({
              key: {
                status: "valid",
                value: DC
              },
              value: CC._parse(new sC(lC, oC, lC.path, DC)),
              alwaysSet: DC in lC.data
            })
          }
        }
        return lC.common.async ? Promise.resolve().then((async () => {
          const CC = [];
          for (const DC of AC) {
            const lC = await DC.key;
            CC.push({
              key: lC,
              value: await DC.value,
              alwaysSet: DC.alwaysSet
            })
          }
          return CC
        })).then((CC => RC.mergeObjectSync(DC, CC))) : RC.mergeObjectSync(DC, AC)
      }
      get shape() {
        return this._def.shape()
      }
      strict(CC) {
        return BC.errToObj, new oD({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== CC ? {
            errorMap: (DC, lC) => {
              var oC, aC, PC, AC;
              const KC = null !== (PC = null === (aC = (oC = this._def).errorMap) || void 0 === aC ? void 0 : aC.call(oC, DC, lC).message) && void 0 !== PC ? PC : lC.defaultError;
              return "unrecognized_keys" === DC.code ? {
                message: null !== (AC = BC.errToObj(CC).message) && void 0 !== AC ? AC : KC
              } : {
                message: KC
              }
            }
          } : {}
        })
      }
      strip() {
        return new oD({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new oD({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(CC) {
        return new oD({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...CC
          })
        })
      }
      merge(CC) {
        return new oD({
          unknownKeys: CC._def.unknownKeys,
          catchall: CC._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...CC._def.shape()
          }),
          typeName: dD.ZodObject
        })
      }
      setKey(CC, DC) {
        return this.augment({
          [CC]: DC
        })
      }
      catchall(CC) {
        return new oD({
          ...this._def,
          catchall: CC
        })
      }
      yk(CC) {
        const DC = {};
        return KC.objectKeys(CC).forEach((lC => {
          CC[lC] && this.shape[lC] && (DC[lC] = this.shape[lC])
        })), new oD({
          ...this._def,
          shape: () => DC
        })
      }
      omit(CC) {
        const DC = {};
        return KC.objectKeys(this.shape).forEach((lC => {
          CC[lC] || (DC[lC] = this.shape[lC])
        })), new oD({
          ...this._def,
          shape: () => DC
        })
      }
      deepPartial() {
        return lD(this)
      }
      partial(CC) {
        const DC = {};
        return KC.objectKeys(this.shape).forEach((lC => {
          const oC = this.shape[lC];
          CC && !CC[lC] ? DC[lC] = oC : DC[lC] = oC.optional()
        })), new oD({
          ...this._def,
          shape: () => DC
        })
      }
      required(CC) {
        const DC = {};
        return KC.objectKeys(this.shape).forEach((lC => {
          if (CC && !CC[lC]) DC[lC] = this.shape[lC];
          else {
            let CC = this.shape[lC];
            for (; CC instanceof xD;) CC = CC._def.innerType;
            DC[lC] = CC
          }
        })), new oD({
          ...this._def,
          shape: () => DC
        })
      }
      keyof() {
        return yD(KC.objectKeys(this.shape))
      }
    }
    oD.create = (CC, DC) => new oD({
      shape: () => CC,
      unknownKeys: "strip",
      catchall: pC.create(),
      typeName: dD.ZodObject,
      ...UC(DC)
    }), oD.strictCreate = (CC, DC) => new oD({
      shape: () => CC,
      unknownKeys: "strict",
      catchall: pC.create(),
      typeName: dD.ZodObject,
      ...UC(DC)
    }), oD.lazycreate = (CC, DC) => new oD({
      shape: CC,
      unknownKeys: "strip",
      catchall: pC.create(),
      typeName: dD.ZodObject,
      ...UC(DC)
    });
    class aD extends TC {
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC), lC = this._def.options;
        if (DC.common.async) return Promise.all(lC.map((async CC => {
          const lC = {
            ...DC,
            common: {
              ...DC.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await CC._parseAsync({
              data: DC.data,
              path: DC.path,
              parent: lC
            }),
            ctx: lC
          }
        }))).then((function(CC) {
          for (const DC of CC)
            if ("valid" === DC.result.status) return DC.result;
          for (const oC of CC)
            if ("HQ" === oC.result.status) return DC.common.issues.push(...oC.ctx.common.issues), oC.result;
          const lC = CC.map((CC => new kC(CC.ctx.common.issues)));
          return XC(DC, {
            code: hC.invalid_union,
            unionErrors: lC
          }), EC
        }));
        {
          let CC;
          const oC = [];
          for (const PC of lC) {
            const lC = {
                ...DC,
                common: {
                  ...DC.common,
                  issues: []
                },
                parent: null
              },
              aC = PC._parseSync({
                data: DC.data,
                path: DC.path,
                parent: lC
              });
            if ("valid" === aC.status) return aC;
            "HQ" !== aC.status || CC || (CC = {
              result: aC,
              ctx: lC
            }), lC.common.issues.length && oC.push(lC.common.issues)
          }
          if (CC) return DC.common.issues.push(...CC.ctx.common.issues), CC.result;
          const aC = oC.map((CC => new kC(CC)));
          return XC(DC, {
            code: hC.invalid_union,
            unionErrors: aC
          }), EC
        }
      }
      get options() {
        return this._def.options
      }
    }
    aD.create = (CC, DC) => new aD({
      options: CC,
      typeName: dD.ZodUnion,
      ...UC(DC)
    });
    const PD = CC => CC instanceof QD ? PD(CC.schema) : CC instanceof ED ? PD(CC.innerType()) : CC instanceof rD ? [CC.value] : CC instanceof iD ? CC.options : CC instanceof XD ? Object.keys(CC.enum) : CC instanceof wD ? PD(CC._def.innerType) : CC instanceof gC ? [void 0] : CC instanceof zC ? [null] : null;
    class AD extends TC {
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC);
        if (DC.parsedType !== bC.object) return XC(DC, {
          code: hC.invalid_type,
          expected: bC.object,
          received: DC.parsedType
        }), EC;
        const lC = this.discriminator,
          oC = DC.data[lC],
          aC = this.optionsMap.get(oC);
        return aC ? DC.common.async ? aC._parseAsync({
          data: DC.data,
          path: DC.path,
          parent: DC
        }) : aC._parseSync({
          data: DC.data,
          path: DC.path,
          parent: DC
        }) : (XC(DC, {
          code: hC.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [lC]
        }), EC)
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
      static create(CC, DC, lC) {
        const oC = new Map;
        for (const aC of DC) {
          const DC = PD(aC.shape[CC]);
          if (!DC) throw new Error(`A discriminator value for key \`${CC}\` could not be extracted from all schema options`);
          for (const lC of DC) {
            if (oC.has(lC)) throw new Error(`Discriminator property ${String(CC)} has duplicate value ${String(lC)}`);
            oC.set(lC, aC)
          }
        }
        return new AD({
          typeName: dD.ZodDiscriminatedUnion,
          discriminator: CC,
          options: DC,
          optionsMap: oC,
          ...UC(lC)
        })
      }
    }

    function KD(CC, DC) {
      const lC = cC(CC),
        oC = cC(DC);
      if (CC === DC) return {
        valid: !0,
        data: CC
      };
      if (lC === bC.object && oC === bC.object) {
        const lC = KC.objectKeys(DC),
          oC = KC.objectKeys(CC).filter((CC => -1 !== lC.indexOf(CC))),
          aC = {
            ...CC,
            ...DC
          };
        for (const PC of oC) {
          const lC = KD(CC[PC], DC[PC]);
          if (!lC.valid) return {
            valid: !1
          };
          aC[PC] = lC.data
        }
        return {
          valid: !0,
          data: aC
        }
      }
      if (lC === bC.array && oC === bC.array) {
        if (CC.length !== DC.length) return {
          valid: !1
        };
        const lC = [];
        for (let oC = 0; oC < CC.length; oC++) {
          const aC = KD(CC[oC], DC[oC]);
          if (!aC.valid) return {
            valid: !1
          };
          lC.push(aC.data)
        }
        return {
          valid: !0,
          data: lC
        }
      }
      return lC === bC.date && oC === bC.date && +CC === +DC ? {
        valid: !0,
        data: CC
      } : {
        valid: !1
      }
    }
    class LD extends TC {
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC), oC = (CC, oC) => {
          if (wC(CC) || wC(oC)) return EC;
          const aC = KD(CC.value, oC.value);
          return aC.valid ? ((uC(CC) || uC(oC)) && DC.HQ(), {
            status: DC.value,
            value: aC.data
          }) : (XC(lC, {
            code: hC.invalid_intersection_types
          }), EC)
        };
        return lC.common.async ? Promise.all([this._def.left._parseAsync({
          data: lC.data,
          path: lC.path,
          parent: lC
        }), this._def.right._parseAsync({
          data: lC.data,
          path: lC.path,
          parent: lC
        })]).then((CC => {
          let [DC, lC] = CC;
          return oC(DC, lC)
        })) : oC(this._def.left._parseSync({
          data: lC.data,
          path: lC.path,
          parent: lC
        }), this._def.right._parseSync({
          data: lC.data,
          path: lC.path,
          parent: lC
        }))
      }
    }
    LD.create = (CC, DC, lC) => new LD({
      left: CC,
      right: DC,
      typeName: dD.ZodIntersection,
      ...UC(lC)
    });
    class vD extends TC {
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC);
        if (lC.parsedType !== bC.array) return XC(lC, {
          code: hC.invalid_type,
          expected: bC.array,
          received: lC.parsedType
        }), EC;
        if (lC.data.length < this._def.items.length) return XC(lC, {
          code: hC.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), EC;
        !this._def.rest && lC.data.length > this._def.items.length && (XC(lC, {
          code: hC.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), DC.HQ());
        const oC = [...lC.data].map(((CC, DC) => {
          const oC = this._def.items[DC] || this._def.rest;
          return oC ? oC._parse(new sC(lC, CC, lC.path, DC)) : null
        })).filter((CC => !!CC));
        return lC.common.async ? Promise.all(oC).then((CC => RC.mergeArray(DC, CC))) : RC.mergeArray(DC, oC)
      }
      get items() {
        return this._def.items
      }
      rest(CC) {
        return new vD({
          ...this._def,
          rest: CC
        })
      }
    }
    vD.create = (CC, DC) => {
      if (!Array.isArray(CC)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new vD({
        items: CC,
        typeName: dD.ZodTuple,
        rest: null,
        ...UC(DC)
      })
    };
    class bD extends TC {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC);
        if (lC.parsedType !== bC.object) return XC(lC, {
          code: hC.invalid_type,
          expected: bC.object,
          received: lC.parsedType
        }), EC;
        const oC = [],
          aC = this._def.keyType,
          PC = this._def.valueType;
        for (const AC in lC.data) oC.push({
          key: aC._parse(new sC(lC, AC, lC.path, AC)),
          value: PC._parse(new sC(lC, lC.data[AC], lC.path, AC))
        });
        return lC.common.async ? RC.mergeObjectAsync(DC, oC) : RC.mergeObjectSync(DC, oC)
      }
      get element() {
        return this._def.valueType
      }
      static create(CC, DC, lC) {
        return new bD(DC instanceof TC ? {
          keyType: CC,
          valueType: DC,
          typeName: dD.ZodRecord,
          ...UC(lC)
        } : {
          keyType: OC.create(),
          valueType: CC,
          typeName: dD.ZodRecord,
          ...UC(DC)
        })
      }
    }
    class cD extends TC {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC);
        if (lC.parsedType !== bC.map) return XC(lC, {
          code: hC.invalid_type,
          expected: bC.map,
          received: lC.parsedType
        }), EC;
        const oC = this._def.keyType,
          aC = this._def.valueType,
          PC = [...lC.data.entries()].map(((CC, DC) => {
            let [PC, AC] = CC;
            return {
              key: oC._parse(new sC(lC, PC, lC.path, [DC, "key"])),
              value: aC._parse(new sC(lC, AC, lC.path, [DC, "value"]))
            }
          }));
        if (lC.common.async) {
          const CC = new Map;
          return Promise.resolve().then((async () => {
            for (const lC of PC) {
              const oC = await lC.key,
                aC = await lC.value;
              if ("aborted" === oC.status || "aborted" === aC.status) return EC;
              "HQ" !== oC.status && "HQ" !== aC.status || DC.HQ(), CC.set(oC.value, aC.value)
            }
            return {
              status: DC.value,
              value: CC
            }
          }))
        } {
          const CC = new Map;
          for (const lC of PC) {
            const oC = lC.key,
              aC = lC.value;
            if ("aborted" === oC.status || "aborted" === aC.status) return EC;
            "HQ" !== oC.status && "HQ" !== aC.status || DC.HQ(), CC.set(oC.value, aC.value)
          }
          return {
            status: DC.value,
            value: CC
          }
        }
      }
    }
    cD.create = (CC, DC, lC) => new cD({
      valueType: DC,
      keyType: CC,
      typeName: dD.ZodMap,
      ...UC(lC)
    });
    class hD extends TC {
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC);
        if (lC.parsedType !== bC.set) return XC(lC, {
          code: hC.invalid_type,
          expected: bC.set,
          received: lC.parsedType
        }), EC;
        const oC = this._def;
        null !== oC.minSize && lC.data.size < oC.minSize.value && (XC(lC, {
          code: hC.too_small,
          minimum: oC.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: oC.minSize.message
        }), DC.HQ()), null !== oC.maxSize && lC.data.size > oC.maxSize.value && (XC(lC, {
          code: hC.too_big,
          maximum: oC.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: oC.maxSize.message
        }), DC.HQ());
        const aC = this._def.valueType;

        function PC(CC) {
          const lC = new Set;
          for (const oC of CC) {
            if ("aborted" === oC.status) return EC;
            "HQ" === oC.status && DC.HQ(), lC.add(oC.value)
          }
          return {
            status: DC.value,
            value: lC
          }
        }
        const AC = [...lC.data.values()].map(((CC, DC) => aC._parse(new sC(lC, CC, lC.path, DC))));
        return lC.common.async ? Promise.all(AC).then((CC => PC(CC))) : PC(AC)
      }
      min(CC, DC) {
        return new hD({
          ...this._def,
          minSize: {
            value: CC,
            message: BC.toString(DC)
          }
        })
      }
      max(CC, DC) {
        return new hD({
          ...this._def,
          maxSize: {
            value: CC,
            message: BC.toString(DC)
          }
        })
      }
      size(CC, DC) {
        return this.min(CC, DC).max(CC, DC)
      }
      nonempty(CC) {
        return this.min(1, CC)
      }
    }
    hD.create = (CC, DC) => new hD({
      valueType: CC,
      minSize: null,
      maxSize: null,
      typeName: dD.ZodSet,
      ...UC(DC)
    });
    class kD extends TC {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC);
        if (DC.parsedType !== bC.function) return XC(DC, {
          code: hC.invalid_type,
          expected: bC.function,
          received: DC.parsedType
        }), EC;

        function lC(CC, lC) {
          return iC({
            data: CC,
            path: DC.path,
            errorMaps: [DC.common.contextualErrorMap, DC.schemaErrorMap, yC(), QC].filter((CC => !!CC)),
            issueData: {
              code: hC.invalid_arguments,
              argumentsError: lC
            }
          })
        }

        function oC(CC, lC) {
          return iC({
            data: CC,
            path: DC.path,
            errorMaps: [DC.common.contextualErrorMap, DC.schemaErrorMap, yC(), QC].filter((CC => !!CC)),
            issueData: {
              code: hC.invalid_return_type,
              returnTypeError: lC
            }
          })
        }
        const aC = {
            errorMap: DC.common.contextualErrorMap
          },
          PC = DC.data;
        if (this._def.returns instanceof RD) {
          const CC = this;
          return nC((async function() {
            for (var DC = arguments.length, AC = new Array(DC), KC = 0; KC < DC; KC++) AC[KC] = arguments[KC];
            const LC = new kC([]),
              vC = await CC._def.args.parseAsync(AC, aC).catch((CC => {
                throw LC.addIssue(lC(AC, CC)), LC
              })),
              bC = await Reflect.apply(PC, this, vC);
            return await CC._def.returns._def.type.parseAsync(bC, aC).catch((CC => {
              throw LC.addIssue(oC(bC, CC)), LC
            }))
          }))
        } {
          const CC = this;
          return nC((function() {
            for (var DC = arguments.length, AC = new Array(DC), KC = 0; KC < DC; KC++) AC[KC] = arguments[KC];
            const LC = CC._def.args.safeParse(AC, aC);
            if (!LC.success) throw new kC([lC(AC, LC.error)]);
            const vC = Reflect.apply(PC, this, LC.data),
              bC = CC._def.returns.safeParse(vC, aC);
            if (!bC.success) throw new kC([oC(vC, bC.error)]);
            return bC.data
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
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return new kD({
          ...this._def,
          args: vD.create(DC).rest(NC.create())
        })
      }
      returns(CC) {
        return new kD({
          ...this._def,
          returns: CC
        })
      }
      implement(CC) {
        return this.parse(CC)
      }
      strictImplement(CC) {
        return this.parse(CC)
      }
      static create(CC, DC, lC) {
        return new kD({
          args: CC || vD.create([]).rest(NC.create()),
          returns: DC || NC.create(),
          typeName: dD.ZodFunction,
          ...UC(lC)
        })
      }
    }
    class QD extends TC {
      get schema() {
        return this._def.getter()
      }
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC);
        return this._def.getter()._parse({
          data: DC.data,
          path: DC.path,
          parent: DC
        })
      }
    }
    QD.create = (CC, DC) => new QD({
      getter: CC,
      typeName: dD.ZodLazy,
      ...UC(DC)
    });
    class rD extends TC {
      _parse(CC) {
        if (CC.data !== this._def.value) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            received: DC.data,
            code: hC.invalid_literal,
            expected: this._def.value
          }), EC
        }
        return {
          status: "valid",
          value: CC.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function yD(CC, DC) {
      return new iD({
        values: CC,
        typeName: dD.ZodEnum,
        ...UC(DC)
      })
    }
    rD.create = (CC, DC) => new rD({
      value: CC,
      typeName: dD.ZodLiteral,
      ...UC(DC)
    });
    class iD extends TC {
      _parse(CC) {
        if ("string" !== typeof CC.data) {
          const DC = this._getOrReturnCtx(CC),
            lC = this._def.values;
          return XC(DC, {
            expected: KC.joinValues(lC),
            received: DC.parsedType,
            code: hC.invalid_type
          }), EC
        }
        if (-1 === this._def.values.indexOf(CC.data)) {
          const DC = this._getOrReturnCtx(CC),
            lC = this._def.values;
          return XC(DC, {
            received: DC.data,
            code: hC.invalid_enum_value,
            options: lC
          }), EC
        }
        return nC(CC.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const CC = {};
        for (const DC of this._def.values) CC[DC] = DC;
        return CC
      }
      get Values() {
        const CC = {};
        for (const DC of this._def.values) CC[DC] = DC;
        return CC
      }
      get Enum() {
        const CC = {};
        for (const DC of this._def.values) CC[DC] = DC;
        return CC
      }
      extract(CC) {
        return iD.create(CC)
      }
      exclude(CC) {
        return iD.create(this.options.filter((DC => !CC.includes(DC))))
      }
    }
    iD.create = yD;
    class XD extends TC {
      _parse(CC) {
        const DC = KC.getValidEnumValues(this._def.values),
          lC = this._getOrReturnCtx(CC);
        if (lC.parsedType !== bC.string && lC.parsedType !== bC.number) {
          const CC = KC.objectValues(DC);
          return XC(lC, {
            expected: KC.joinValues(CC),
            received: lC.parsedType,
            code: hC.invalid_type
          }), EC
        }
        if (-1 === DC.indexOf(CC.data)) {
          const CC = KC.objectValues(DC);
          return XC(lC, {
            received: lC.data,
            code: hC.invalid_enum_value,
            options: CC
          }), EC
        }
        return nC(CC.data)
      }
      get enum() {
        return this._def.values
      }
    }
    XD.create = (CC, DC) => new XD({
      values: CC,
      typeName: dD.ZodNativeEnum,
      ...UC(DC)
    });
    class RD extends TC {
      unwrap() {
        return this._def.type
      }
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC);
        if (DC.parsedType !== bC.promise && !1 === DC.common.async) return XC(DC, {
          code: hC.invalid_type,
          expected: bC.promise,
          received: DC.parsedType
        }), EC;
        const lC = DC.parsedType === bC.promise ? DC.data : Promise.resolve(DC.data);
        return nC(lC.then((CC => this._def.type.parseAsync(CC, {
          path: DC.path,
          errorMap: DC.common.contextualErrorMap
        }))))
      }
    }
    RD.create = (CC, DC) => new RD({
      type: CC,
      typeName: dD.ZodPromise,
      ...UC(DC)
    });
    class ED extends TC {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === dD.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC), oC = this._def.effect || null, aC = {
          addIssue: CC => {
            XC(lC, CC), CC.fatal ? DC.abort() : DC.HQ()
          },
          get path() {
            return lC.path
          }
        };
        if (aC.addIssue = aC.addIssue.bind(aC), "preprocess" === oC.type) {
          const CC = oC.transform(lC.data, aC);
          return lC.common.issues.length ? {
            status: "HQ",
            value: lC.data
          } : lC.common.async ? Promise.resolve(CC).then((CC => this._def.schema._parseAsync({
            data: CC,
            path: lC.path,
            parent: lC
          }))) : this._def.schema._parseSync({
            data: CC,
            path: lC.path,
            parent: lC
          })
        }
        if ("refinement" === oC.type) {
          const CC = CC => {
            const DC = oC.refinement(CC, aC);
            if (lC.common.async) return Promise.resolve(DC);
            if (DC instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return CC
          };
          if (!1 === lC.common.async) {
            const oC = this._def.schema._parseSync({
              data: lC.data,
              path: lC.path,
              parent: lC
            });
            return "aborted" === oC.status ? EC : ("HQ" === oC.status && DC.HQ(), CC(oC.value), {
              status: DC.value,
              value: oC.value
            })
          }
          return this._def.schema._parseAsync({
            data: lC.data,
            path: lC.path,
            parent: lC
          }).then((lC => "aborted" === lC.status ? EC : ("HQ" === lC.status && DC.HQ(), CC(lC.value).then((() => ({
            status: DC.value,
            value: lC.value
          }))))))
        }
        if ("transform" === oC.type) {
          if (!1 === lC.common.async) {
            const CC = this._def.schema._parseSync({
              data: lC.data,
              path: lC.path,
              parent: lC
            });
            if (!jC(CC)) return CC;
            const PC = oC.transform(CC.value, aC);
            if (PC instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: DC.value,
              value: PC
            }
          }
          return this._def.schema._parseAsync({
            data: lC.data,
            path: lC.path,
            parent: lC
          }).then((CC => jC(CC) ? Promise.resolve(oC.transform(CC.value, aC)).then((CC => ({
            status: DC.value,
            value: CC
          }))) : CC))
        }
        KC.assertNever(oC)
      }
    }
    ED.create = (CC, DC, lC) => new ED({
      schema: CC,
      typeName: dD.ZodEffects,
      effect: DC,
      ...UC(lC)
    }), ED.createWithPreprocess = (CC, DC, lC) => new ED({
      schema: DC,
      effect: {
        type: "preprocess",
        transform: CC
      },
      typeName: dD.ZodEffects,
      ...UC(lC)
    });
    class xD extends TC {
      _parse(CC) {
        return this._getType(CC) === bC.undefined ? nC(void 0) : this._def.innerType._parse(CC)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    xD.create = (CC, DC) => new xD({
      innerType: CC,
      typeName: dD.ZodOptional,
      ...UC(DC)
    });
    class nD extends TC {
      _parse(CC) {
        return this._getType(CC) === bC.null ? nC(null) : this._def.innerType._parse(CC)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    nD.create = (CC, DC) => new nD({
      innerType: CC,
      typeName: dD.ZodNullable,
      ...UC(DC)
    });
    class wD extends TC {
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC);
        let lC = DC.data;
        return DC.parsedType === bC.undefined && (lC = this._def.defaultValue()), this._def.innerType._parse({
          data: lC,
          path: DC.path,
          parent: DC
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    wD.create = (CC, DC) => new wD({
      innerType: CC,
      typeName: dD.ZodDefault,
      defaultValue: "function" === typeof DC.default ? DC.default : () => DC.default,
      ...UC(DC)
    });
    class uD extends TC {
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC), lC = {
          ...DC,
          common: {
            ...DC.common,
            issues: []
          }
        }, oC = this._def.innerType._parse({
          data: lC.data,
          path: lC.path,
          parent: {
            ...lC
          }
        });
        return SC(oC) ? oC.then((CC => ({
          status: "valid",
          value: "valid" === CC.status ? CC.value : this._def.catchValue({
            get error() {
              return new kC(lC.common.issues)
            },
            input: lC.data
          })
        }))) : {
          status: "valid",
          value: "valid" === oC.status ? oC.value : this._def.catchValue({
            get error() {
              return new kC(lC.common.issues)
            },
            input: lC.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    uD.create = (CC, DC) => new uD({
      innerType: CC,
      typeName: dD.ZodCatch,
      catchValue: "function" === typeof DC.catch ? DC.catch : () => DC.catch,
      ...UC(DC)
    });
    class jD extends TC {
      _parse(CC) {
        if (this._getType(CC) !== bC.nan) {
          const DC = this._getOrReturnCtx(CC);
          return XC(DC, {
            code: hC.invalid_type,
            expected: bC.nan,
            received: DC.parsedType
          }), EC
        }
        return {
          status: "valid",
          value: CC.data
        }
      }
    }
    jD.create = CC => new jD({
      typeName: dD.ZodNaN,
      ...UC(CC)
    });
    const SD = Symbol("zod_brand");
    class BD extends TC {
      _parse(CC) {
        const {
          ctx: DC
        } = this._processInputParams(CC), lC = DC.data;
        return this._def.type._parse({
          data: lC,
          path: DC.path,
          parent: DC
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class sD extends TC {
      _parse(CC) {
        const {
          status: DC,
          ctx: lC
        } = this._processInputParams(CC);
        if (lC.common.async) {
          return (async () => {
            const CC = await this._def.in._parseAsync({
              data: lC.data,
              path: lC.path,
              parent: lC
            });
            return "aborted" === CC.status ? EC : "HQ" === CC.status ? (DC.HQ(), xC(CC.value)) : this._def.out._parseAsync({
              data: CC.value,
              path: lC.path,
              parent: lC
            })
          })()
        } {
          const CC = this._def.in._parseSync({
            data: lC.data,
            path: lC.path,
            parent: lC
          });
          return "aborted" === CC.status ? EC : "HQ" === CC.status ? (DC.HQ(), {
            status: "HQ",
            value: CC.value
          }) : this._def.out._parseSync({
            data: CC.value,
            path: lC.path,
            parent: lC
          })
        }
      }
      static create(CC, DC) {
        return new sD({
          in: CC,
          out: DC,
          typeName: dD.ZodPipeline
        })
      }
    }
    class ZD extends TC {
      _parse(CC) {
        const DC = this._def.innerType._parse(CC);
        return jC(DC) && (DC.value = Object.freeze(DC.value)), DC
      }
    }
    ZD.create = (CC, DC) => new ZD({
      innerType: CC,
      typeName: dD.ZodReadonly,
      ...UC(DC)
    });
    const UD = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 ? arguments[2] : void 0;
        return CC ? YC.create().superRefine(((oC, aC) => {
          var PC, AC;
          if (!CC(oC)) {
            const CC = "function" === typeof DC ? DC(oC) : "string" === typeof DC ? {
                message: DC
              } : DC,
              KC = null === (AC = null !== (PC = CC.fatal) && void 0 !== PC ? PC : lC) || void 0 === AC || AC,
              LC = "string" === typeof CC ? {
                message: CC
              } : CC;
            aC.addIssue({
              code: "custom",
              ...LC,
              fatal: KC
            })
          }
        })) : YC.create()
      },
      TD = {
        object: oD.lazycreate
      };
    var dD;
    ! function(CC) {
      CC.ZodString = "ZodString", CC.ZodNumber = "ZodNumber", CC.ZodNaN = "ZodNaN", CC.ZodBigInt = "ZodBigInt", CC.ZodBoolean = "ZodBoolean", CC.ZodDate = "ZodDate", CC.ZodSymbol = "ZodSymbol", CC.ZodUndefined = "ZodUndefined", CC.ZodNull = "ZodNull", CC.ZodAny = "ZodAny", CC.ZodUnknown = "ZodUnknown", CC.ZodNever = "ZodNever", CC.ZodVoid = "ZodVoid", CC.ZodArray = "ZodArray", CC.ZodObject = "ZodObject", CC.ZodUnion = "ZodUnion", CC.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", CC.ZodIntersection = "ZodIntersection", CC.ZodTuple = "ZodTuple", CC.ZodRecord = "ZodRecord", CC.ZodMap = "ZodMap", CC.ZodSet = "ZodSet", CC.ZodFunction = "ZodFunction", CC.ZodLazy = "ZodLazy", CC.ZodLiteral = "ZodLiteral", CC.ZodEnum = "ZodEnum", CC.ZodEffects = "ZodEffects", CC.ZodNativeEnum = "ZodNativeEnum", CC.ZodOptional = "ZodOptional", CC.ZodNullable = "ZodNullable", CC.ZodDefault = "ZodDefault", CC.ZodCatch = "ZodCatch", CC.ZodPromise = "ZodPromise", CC.ZodBranded = "ZodBranded", CC.ZodPipeline = "ZodPipeline", CC.ZodReadonly = "ZodReadonly"
    }(dD || (dD = {}));
    const MD = OC.create,
      ID = HC.create,
      eD = jD.create,
      qD = WC.create,
      tD = mC.create,
      FD = fC.create,
      JD = GC.create,
      OD = gC.create,
      VD = zC.create,
      HD = YC.create,
      WD = NC.create,
      mD = pC.create,
      fD = CD.create,
      GD = DD.create,
      gD = oD.create,
      zD = oD.strictCreate,
      YD = aD.create,
      ND = AD.create,
      pD = LD.create,
      Cl = vD.create,
      Dl = bD.create,
      ll = cD.create,
      ol = hD.create,
      al = kD.create,
      Pl = QD.create,
      Al = rD.create,
      Kl = iD.create,
      Ll = XD.create,
      vl = RD.create,
      bl = ED.create,
      cl = xD.create,
      hl = nD.create,
      kl = ED.createWithPreprocess,
      Ql = sD.create,
      rl = {
        string: CC => OC.create({
          ...CC,
          coerce: !0
        }),
        number: CC => HC.create({
          ...CC,
          coerce: !0
        }),
        boolean: CC => mC.create({
          ...CC,
          coerce: !0
        }),
        bigint: CC => WC.create({
          ...CC,
          coerce: !0
        }),
        date: CC => fC.create({
          ...CC,
          coerce: !0
        })
      },
      yl = EC;
    var il = Object.freeze({
        __proto__: null,
        defaultErrorMap: QC,
        setErrorMap: function(CC) {
          rC = CC
        },
        getErrorMap: yC,
        makeIssue: iC,
        EMPTY_PATH: [],
        addIssueToContext: XC,
        ParseStatus: RC,
        INVALID: EC,
        DIRTY: xC,
        OK: nC,
        isAborted: wC,
        isDirty: uC,
        isValid: jC,
        isAsync: SC,
        get util() {
          return KC
        },
        get objectUtil() {
          return LC
        },
        ZodParsedType: bC,
        getParsedType: cC,
        ZodType: TC,
        ZodString: OC,
        ZodNumber: HC,
        ZodBigInt: WC,
        ZodBoolean: mC,
        ZodDate: fC,
        ZodSymbol: GC,
        ZodUndefined: gC,
        ZodNull: zC,
        ZodAny: YC,
        ZodUnknown: NC,
        ZodNever: pC,
        ZodVoid: CD,
        ZodArray: DD,
        ZodObject: oD,
        ZodUnion: aD,
        ZodDiscriminatedUnion: AD,
        ZodIntersection: LD,
        ZodTuple: vD,
        ZodRecord: bD,
        ZodMap: cD,
        ZodSet: hD,
        ZodFunction: kD,
        ZodLazy: QD,
        ZodLiteral: rD,
        ZodEnum: iD,
        ZodNativeEnum: XD,
        ZodPromise: RD,
        ZodEffects: ED,
        ZodTransformer: ED,
        ZodOptional: xD,
        ZodNullable: nD,
        ZodDefault: wD,
        ZodCatch: uD,
        ZodNaN: jD,
        BRAND: SD,
        ZodBranded: BD,
        ZodPipeline: sD,
        ZodReadonly: ZD,
        custom: UD,
        Schema: TC,
        ZodSchema: TC,
        late: TD,
        get ZodFirstPartyTypeKind() {
          return dD
        },
        coerce: rl,
        any: HD,
        array: GD,
        bigint: qD,
        boolean: tD,
        date: FD,
        discriminatedUnion: ND,
        effect: bl,
        enum: Kl,
        function: al,
        instanceof: function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${CC.name}`
          };
          return UD((DC => DC instanceof CC), DC)
        },
        intersection: pD,
        lazy: Pl,
        literal: Al,
        map: ll,
        nan: eD,
        nativeEnum: Ll,
        never: mD,
        null: VD,
        nullable: hl,
        number: ID,
        object: gD,
        oboolean: () => tD().optional(),
        onumber: () => ID().optional(),
        optional: cl,
        ostring: () => MD().optional(),
        pipeline: Ql,
        preprocess: kl,
        promise: vl,
        record: Dl,
        set: ol,
        strictObject: zD,
        string: MD,
        symbol: JD,
        transformer: bl,
        tuple: Cl,
        undefined: OD,
        union: YD,
        unknown: WD,
        void: fD,
        NEVER: yl,
        ZodIssueCode: hC,
        quotelessJson: CC => JSON.stringify(CC, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: kC
      }),
      Xl = {
        exports: {}
      };
    ! function(CC) {
      var DC = function(CC) {
        var lC = 1e7,
          oC = 9007199254740992,
          aC = hC(oC),
          PC = "0123456789abcdefghijklmnopqrstuvwxyz",
          AC = "function" === typeof BigInt;

        function KC(CC, DC, lC, oC) {
          return "undefined" === typeof CC ? KC[0] : "undefined" !== typeof DC && (10 !== +DC || lC) ? mC(CC, DC, lC, oC) : YC(CC)
        }

        function LC(CC, DC) {
          this.value = CC, this.sign = DC, this.isSmall = !1
        }

        function vC(CC) {
          this.value = CC, this.sign = CC < 0, this.isSmall = !0
        }

        function bC(CC) {
          this.value = CC
        }

        function cC(CC) {
          return -oC < CC && CC < oC
        }

        function hC(CC) {
          return CC < 1e7 ? [CC] : CC < 1e14 ? [CC % 1e7, Math.floor(CC / 1e7)] : [CC % 1e7, Math.floor(CC / 1e7) % 1e7, Math.floor(CC / 1e14)]
        }

        function kC(CC) {
          QC(CC);
          var DC = CC.length;
          if (DC < 4 && UC(CC, aC) < 0) switch (DC) {
            case 0:
              return 0;
            case 1:
              return CC[0];
            case 2:
              return CC[0] + CC[1] * lC;
            default:
              return CC[0] + (CC[1] + CC[2] * lC) * lC
          }
          return CC
        }

        function QC(CC) {
          for (var DC = CC.length; 0 === CC[--DC];);
          CC.length = DC + 1
        }

        function rC(CC) {
          for (var DC = new Array(CC), lC = -1; ++lC < CC;) DC[lC] = 0;
          return DC
        }

        function yC(CC) {
          return CC > 0 ? Math.floor(CC) : Math.ceil(CC)
        }

        function iC(CC, DC) {
          var oC, aC, PC = CC.length,
            AC = DC.length,
            KC = new Array(PC),
            LC = 0,
            vC = lC;
          for (aC = 0; aC < AC; aC++) LC = (oC = CC[aC] + DC[aC] + LC) >= vC ? 1 : 0, KC[aC] = oC - LC * vC;
          for (; aC < PC;) LC = (oC = CC[aC] + LC) === vC ? 1 : 0, KC[aC++] = oC - LC * vC;
          return LC > 0 && KC.push(LC), KC
        }

        function XC(CC, DC) {
          return CC.length >= DC.length ? iC(CC, DC) : iC(DC, CC)
        }

        function RC(CC, DC) {
          var oC, aC, PC = CC.length,
            AC = new Array(PC),
            KC = lC;
          for (aC = 0; aC < PC; aC++) oC = CC[aC] - KC + DC, DC = Math.floor(oC / KC), AC[aC] = oC - DC * KC, DC += 1;
          for (; DC > 0;) AC[aC++] = DC % KC, DC = Math.floor(DC / KC);
          return AC
        }

        function EC(CC, DC) {
          var oC, aC, PC = CC.length,
            AC = DC.length,
            KC = new Array(PC),
            LC = 0,
            vC = lC;
          for (oC = 0; oC < AC; oC++)(aC = CC[oC] - LC - DC[oC]) < 0 ? (aC += vC, LC = 1) : LC = 0, KC[oC] = aC;
          for (oC = AC; oC < PC; oC++) {
            if (!((aC = CC[oC] - LC) < 0)) {
              KC[oC++] = aC;
              break
            }
            aC += vC, KC[oC] = aC
          }
          for (; oC < PC; oC++) KC[oC] = CC[oC];
          return QC(KC), KC
        }

        function xC(CC, DC, oC) {
          var aC, PC, AC = CC.length,
            KC = new Array(AC),
            bC = -DC,
            cC = lC;
          for (aC = 0; aC < AC; aC++) PC = CC[aC] + bC, bC = Math.floor(PC / cC), PC %= cC, KC[aC] = PC < 0 ? PC + cC : PC;
          return "number" === typeof(KC = kC(KC)) ? (oC && (KC = -KC), new vC(KC)) : new LC(KC, oC)
        }

        function nC(CC, DC) {
          var oC, aC, PC, AC, KC = CC.length,
            LC = DC.length,
            vC = rC(KC + LC),
            bC = lC;
          for (PC = 0; PC < KC; ++PC) {
            AC = CC[PC];
            for (var cC = 0; cC < LC; ++cC) oC = AC * DC[cC] + vC[PC + cC], aC = Math.floor(oC / bC), vC[PC + cC] = oC - aC * bC, vC[PC + cC + 1] += aC
          }
          return QC(vC), vC
        }

        function wC(CC, DC) {
          var oC, aC, PC = CC.length,
            AC = new Array(PC),
            KC = lC,
            LC = 0;
          for (aC = 0; aC < PC; aC++) oC = CC[aC] * DC + LC, LC = Math.floor(oC / KC), AC[aC] = oC - LC * KC;
          for (; LC > 0;) AC[aC++] = LC % KC, LC = Math.floor(LC / KC);
          return AC
        }

        function uC(CC, DC) {
          for (var lC = []; DC-- > 0;) lC.push(0);
          return lC.concat(CC)
        }

        function jC(CC, DC) {
          var lC = Math.max(CC.length, DC.length);
          if (lC <= 30) return nC(CC, DC);
          lC = Math.ceil(lC / 2);
          var oC = CC.slice(lC),
            aC = CC.slice(0, lC),
            PC = DC.slice(lC),
            AC = DC.slice(0, lC),
            KC = jC(aC, AC),
            LC = jC(oC, PC),
            vC = jC(XC(aC, oC), XC(AC, PC)),
            bC = XC(XC(KC, uC(EC(EC(vC, KC), LC), lC)), uC(LC, 2 * lC));
          return QC(bC), bC
        }

        function SC(CC, DC, oC) {
          return new LC(CC < lC ? wC(DC, CC) : nC(DC, hC(CC)), oC)
        }

        function BC(CC) {
          var DC, oC, aC, PC, AC = CC.length,
            KC = rC(AC + AC),
            LC = lC;
          for (aC = 0; aC < AC; aC++) {
            oC = 0 - (PC = CC[aC]) * PC;
            for (var vC = aC; vC < AC; vC++) DC = PC * CC[vC] * 2 + KC[aC + vC] + oC, oC = Math.floor(DC / LC), KC[aC + vC] = DC - oC * LC;
            KC[aC + AC] = oC
          }
          return QC(KC), KC
        }

        function sC(CC, DC) {
          var oC, aC, PC, AC, KC = CC.length,
            LC = rC(KC),
            vC = lC;
          for (PC = 0, oC = KC - 1; oC >= 0; --oC) PC = (AC = PC * vC + CC[oC]) - (aC = yC(AC / DC)) * DC, LC[oC] = 0 | aC;
          return [LC, 0 | PC]
        }

        function ZC(CC, DC) {
          var oC, aC = YC(DC);
          if (AC) return [new bC(CC.value / aC.value), new bC(CC.value % aC.value)];
          var PC, cC = CC.value,
            iC = aC.value;
          if (0 === iC) throw new Error("Cannot divide by zero");
          if (CC.isSmall) return aC.isSmall ? [new vC(yC(cC / iC)), new vC(cC % iC)] : [KC[0], CC];
          if (aC.isSmall) {
            if (1 === iC) return [CC, KC[0]];
            if (-1 == iC) return [CC.gr(), KC[0]];
            var XC = Math.abs(iC);
            if (XC < lC) {
              PC = kC((oC = sC(cC, XC))[0]);
              var RC = oC[1];
              return CC.sign && (RC = -RC), "number" === typeof PC ? (CC.sign !== aC.sign && (PC = -PC), [new vC(PC), new vC(RC)]) : [new LC(PC, CC.sign !== aC.sign), new vC(RC)]
            }
            iC = hC(XC)
          }
          var xC = UC(cC, iC);
          if (-1 === xC) return [KC[0], CC];
          if (0 === xC) return [KC[CC.sign === aC.sign ? 1 : -1], KC[0]];
          oC = cC.length + iC.length <= 200 ? function(CC, DC) {
            var oC, aC, PC, AC, KC, LC, vC, bC = CC.length,
              cC = DC.length,
              hC = lC,
              QC = rC(DC.length),
              yC = DC[cC - 1],
              iC = Math.ceil(hC / (2 * yC)),
              XC = wC(CC, iC),
              RC = wC(DC, iC);
            for (XC.length <= bC && XC.push(0), RC.push(0), yC = RC[cC - 1], aC = bC - cC; aC >= 0; aC--) {
              for (oC = hC - 1, XC[aC + cC] !== yC && (oC = Math.floor((XC[aC + cC] * hC + XC[aC + cC - 1]) / yC)), PC = 0, AC = 0, LC = RC.length, KC = 0; KC < LC; KC++) PC += oC * RC[KC], vC = Math.floor(PC / hC), AC += XC[aC + KC] - (PC - vC * hC), PC = vC, AC < 0 ? (XC[aC + KC] = AC + hC, AC = -1) : (XC[aC + KC] = AC, AC = 0);
              for (; 0 !== AC;) {
                for (oC -= 1, PC = 0, KC = 0; KC < LC; KC++)(PC += XC[aC + KC] - hC + RC[KC]) < 0 ? (XC[aC + KC] = PC + hC, PC = 0) : (XC[aC + KC] = PC, PC = 1);
                AC += PC
              }
              QC[aC] = oC
            }
            return XC = sC(XC, iC)[0], [kC(QC), kC(XC)]
          }(cC, iC) : function(CC, DC) {
            for (var oC, aC, PC, AC, KC, LC = CC.length, vC = DC.length, bC = [], cC = [], hC = lC; LC;)
              if (cC.unshift(CC[--LC]), QC(cC), UC(cC, DC) < 0) bC.push(0);
              else {
                PC = cC[(aC = cC.length) - 1] * hC + cC[aC - 2], AC = DC[vC - 1] * hC + DC[vC - 2], aC > vC && (PC = (PC + 1) * hC), oC = Math.ceil(PC / AC);
                do {
                  if (UC(KC = wC(DC, oC), cC) <= 0) break;
                  oC--
                } while (oC);
                bC.push(oC), cC = EC(cC, KC)
              } return bC.reverse(), [kC(bC), kC(cC)]
          }(cC, iC), PC = oC[0];
          var nC = CC.sign !== aC.sign,
            uC = oC[1],
            jC = CC.sign;
          return "number" === typeof PC ? (nC && (PC = -PC), PC = new vC(PC)) : PC = new LC(PC, nC), "number" === typeof uC ? (jC && (uC = -uC), uC = new vC(uC)) : uC = new LC(uC, jC), [PC, uC]
        }

        function UC(CC, DC) {
          if (CC.length !== DC.length) return CC.length > DC.length ? 1 : -1;
          for (var lC = CC.length - 1; lC >= 0; lC--)
            if (CC[lC] !== DC[lC]) return CC[lC] > DC[lC] ? 1 : -1;
          return 0
        }

        function TC(CC) {
          var DC = CC.abs();
          return !DC.isUnit() && (!!(DC.equals(2) || DC.equals(3) || DC.equals(5)) || !(DC.isEven() || DC.isDivisibleBy(3) || DC.isDivisibleBy(5)) && (!!DC.lesser(49) || void 0))
        }

        function dC(CC, lC) {
          for (var oC, aC, PC, AC = CC.prev(), KC = AC, LC = 0; KC.isEven();) KC = KC.divide(2), LC++;
          CC: for (aC = 0; aC < lC.length; aC++)
            if (!CC.lesser(lC[aC]) && !(PC = DC(lC[aC]).modPow(KC, CC)).isUnit() && !PC.equals(AC)) {
              for (oC = LC - 1; 0 != oC; oC--) {
                if ((PC = PC.square().mod(CC)).isUnit()) return !1;
                if (PC.equals(AC)) continue CC
              }
              return !1
            }
          return !0
        }
        LC.prototype = Object.create(KC.prototype), vC.prototype = Object.create(KC.prototype), bC.prototype = Object.create(KC.prototype), LC.prototype.add = function(CC) {
          var DC = YC(CC);
          if (this.sign !== DC.sign) return this.subtract(DC.gr());
          var lC = this.value,
            oC = DC.value;
          return DC.isSmall ? new LC(RC(lC, Math.abs(oC)), this.sign) : new LC(XC(lC, oC), this.sign)
        }, LC.prototype.plus = LC.prototype.add, vC.prototype.add = function(CC) {
          var DC = YC(CC),
            lC = this.value;
          if (lC < 0 !== DC.sign) return this.subtract(DC.gr());
          var oC = DC.value;
          if (DC.isSmall) {
            if (cC(lC + oC)) return new vC(lC + oC);
            oC = hC(Math.abs(oC))
          }
          return new LC(RC(oC, Math.abs(lC)), lC < 0)
        }, vC.prototype.plus = vC.prototype.add, bC.prototype.add = function(CC) {
          return new bC(this.value + YC(CC).value)
        }, bC.prototype.plus = bC.prototype.add, LC.prototype.subtract = function(CC) {
          var DC = YC(CC);
          if (this.sign !== DC.sign) return this.add(DC.gr());
          var lC = this.value,
            oC = DC.value;
          return DC.isSmall ? xC(lC, Math.abs(oC), this.sign) : function(CC, DC, lC) {
            var oC;
            return UC(CC, DC) >= 0 ? oC = EC(CC, DC) : (oC = EC(DC, CC), lC = !lC), "number" === typeof(oC = kC(oC)) ? (lC && (oC = -oC), new vC(oC)) : new LC(oC, lC)
          }(lC, oC, this.sign)
        }, LC.prototype.minus = LC.prototype.subtract, vC.prototype.subtract = function(CC) {
          var DC = YC(CC),
            lC = this.value;
          if (lC < 0 !== DC.sign) return this.add(DC.gr());
          var oC = DC.value;
          return DC.isSmall ? new vC(lC - oC) : xC(oC, Math.abs(lC), lC >= 0)
        }, vC.prototype.minus = vC.prototype.subtract, bC.prototype.subtract = function(CC) {
          return new bC(this.value - YC(CC).value)
        }, bC.prototype.minus = bC.prototype.subtract, LC.prototype.gr = function() {
          return new LC(this.value, !this.sign)
        }, vC.prototype.gr = function() {
          var CC = this.sign,
            DC = new vC(-this.value);
          return DC.sign = !CC, DC
        }, bC.prototype.gr = function() {
          return new bC(-this.value)
        }, LC.prototype.abs = function() {
          return new LC(this.value, !1)
        }, vC.prototype.abs = function() {
          return new vC(Math.abs(this.value))
        }, bC.prototype.abs = function() {
          return new bC(this.value >= 0 ? this.value : -this.value)
        }, LC.prototype.multiply = function(CC) {
          var DC, oC, aC, PC = YC(CC),
            AC = this.value,
            vC = PC.value,
            bC = this.sign !== PC.sign;
          if (PC.isSmall) {
            if (0 === vC) return KC[0];
            if (1 === vC) return this;
            if (-1 === vC) return this.gr();
            if ((DC = Math.abs(vC)) < lC) return new LC(wC(AC, DC), bC);
            vC = hC(DC)
          }
          return oC = AC.length, aC = vC.length, new LC(-.012 * oC - .012 * aC + 15e-6 * oC * aC > 0 ? jC(AC, vC) : nC(AC, vC), bC)
        }, LC.prototype.times = LC.prototype.multiply, vC.prototype._multiplyBySmall = function(CC) {
          return cC(CC.value * this.value) ? new vC(CC.value * this.value) : SC(Math.abs(CC.value), hC(Math.abs(this.value)), this.sign !== CC.sign)
        }, LC.prototype._multiplyBySmall = function(CC) {
          return 0 === CC.value ? KC[0] : 1 === CC.value ? this : -1 === CC.value ? this.gr() : SC(Math.abs(CC.value), this.value, this.sign !== CC.sign)
        }, vC.prototype.multiply = function(CC) {
          return YC(CC)._multiplyBySmall(this)
        }, vC.prototype.times = vC.prototype.multiply, bC.prototype.multiply = function(CC) {
          return new bC(this.value * YC(CC).value)
        }, bC.prototype.times = bC.prototype.multiply, LC.prototype.square = function() {
          return new LC(BC(this.value), !1)
        }, vC.prototype.square = function() {
          var CC = this.value * this.value;
          return cC(CC) ? new vC(CC) : new LC(BC(hC(Math.abs(this.value))), !1)
        }, bC.prototype.square = function(CC) {
          return new bC(this.value * this.value)
        }, LC.prototype.divmod = function(CC) {
          var DC = ZC(this, CC);
          return {
            quotient: DC[0],
            remainder: DC[1]
          }
        }, bC.prototype.divmod = vC.prototype.divmod = LC.prototype.divmod, LC.prototype.divide = function(CC) {
          return ZC(this, CC)[0]
        }, bC.prototype.over = bC.prototype.divide = function(CC) {
          return new bC(this.value / YC(CC).value)
        }, vC.prototype.over = vC.prototype.divide = LC.prototype.over = LC.prototype.divide, LC.prototype.mod = function(CC) {
          return ZC(this, CC)[1]
        }, bC.prototype.mod = bC.prototype.remainder = function(CC) {
          return new bC(this.value % YC(CC).value)
        }, vC.prototype.remainder = vC.prototype.mod = LC.prototype.remainder = LC.prototype.mod, LC.prototype.pow = function(CC) {
          var DC, lC, oC, aC = YC(CC),
            PC = this.value,
            AC = aC.value;
          if (0 === AC) return KC[1];
          if (0 === PC) return KC[0];
          if (1 === PC) return KC[1];
          if (-1 === PC) return aC.isEven() ? KC[1] : KC[-1];
          if (aC.sign) return KC[0];
          if (!aC.isSmall) throw new Error("The exponent " + aC.toString() + " is too large.");
          if (this.isSmall && cC(DC = Math.pow(PC, AC))) return new vC(yC(DC));
          for (lC = this, oC = KC[1]; !0 & AC && (oC = oC.times(lC), --AC), 0 !== AC;) AC /= 2, lC = lC.square();
          return oC
        }, vC.prototype.pow = LC.prototype.pow, bC.prototype.pow = function(CC) {
          var DC = YC(CC),
            lC = this.value,
            oC = DC.value,
            aC = BigInt(0),
            PC = BigInt(1),
            AC = BigInt(2);
          if (oC === aC) return KC[1];
          if (lC === aC) return KC[0];
          if (lC === PC) return KC[1];
          if (lC === BigInt(-1)) return DC.isEven() ? KC[1] : KC[-1];
          if (DC.isNegative()) return new bC(aC);
          for (var LC = this, vC = KC[1];
            (oC & PC) === PC && (vC = vC.times(LC), --oC), oC !== aC;) oC /= AC, LC = LC.square();
          return vC
        }, LC.prototype.modPow = function(CC, DC) {
          if (CC = YC(CC), (DC = YC(DC)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var lC = KC[1],
            oC = this.mod(DC);
          for (CC.isNegative() && (CC = CC.multiply(KC[-1]), oC = oC.modInv(DC)); CC.isPositive();) {
            if (oC.isZero()) return KC[0];
            CC.isOdd() && (lC = lC.multiply(oC).mod(DC)), CC = CC.divide(2), oC = oC.square().mod(DC)
          }
          return lC
        }, bC.prototype.modPow = vC.prototype.modPow = LC.prototype.modPow, LC.prototype.compareAbs = function(CC) {
          var DC = YC(CC),
            lC = this.value,
            oC = DC.value;
          return DC.isSmall ? 1 : UC(lC, oC)
        }, vC.prototype.compareAbs = function(CC) {
          var DC = YC(CC),
            lC = Math.abs(this.value),
            oC = DC.value;
          return DC.isSmall ? lC === (oC = Math.abs(oC)) ? 0 : lC > oC ? 1 : -1 : -1
        }, bC.prototype.compareAbs = function(CC) {
          var DC = this.value,
            lC = YC(CC).value;
          return (DC = DC >= 0 ? DC : -DC) === (lC = lC >= 0 ? lC : -lC) ? 0 : DC > lC ? 1 : -1
        }, LC.prototype.compare = function(CC) {
          if (CC === 1 / 0) return -1;
          if (CC === -1 / 0) return 1;
          var DC = YC(CC),
            lC = this.value,
            oC = DC.value;
          return this.sign !== DC.sign ? DC.sign ? 1 : -1 : DC.isSmall ? this.sign ? -1 : 1 : UC(lC, oC) * (this.sign ? -1 : 1)
        }, LC.prototype.compareTo = LC.prototype.compare, vC.prototype.compare = function(CC) {
          if (CC === 1 / 0) return -1;
          if (CC === -1 / 0) return 1;
          var DC = YC(CC),
            lC = this.value,
            oC = DC.value;
          return DC.isSmall ? lC == oC ? 0 : lC > oC ? 1 : -1 : lC < 0 !== DC.sign ? lC < 0 ? -1 : 1 : lC < 0 ? 1 : -1
        }, vC.prototype.compareTo = vC.prototype.compare, bC.prototype.compare = function(CC) {
          if (CC === 1 / 0) return -1;
          if (CC === -1 / 0) return 1;
          var DC = this.value,
            lC = YC(CC).value;
          return DC === lC ? 0 : DC > lC ? 1 : -1
        }, bC.prototype.compareTo = bC.prototype.compare, LC.prototype.equals = function(CC) {
          return 0 === this.compare(CC)
        }, bC.prototype.eq = bC.prototype.equals = vC.prototype.eq = vC.prototype.equals = LC.prototype.eq = LC.prototype.equals, LC.prototype.notEquals = function(CC) {
          return 0 !== this.compare(CC)
        }, bC.prototype.neq = bC.prototype.notEquals = vC.prototype.neq = vC.prototype.notEquals = LC.prototype.neq = LC.prototype.notEquals, LC.prototype.greater = function(CC) {
          return this.compare(CC) > 0
        }, bC.prototype.gt = bC.prototype.greater = vC.prototype.gt = vC.prototype.greater = LC.prototype.gt = LC.prototype.greater, LC.prototype.lesser = function(CC) {
          return this.compare(CC) < 0
        }, bC.prototype.lt = bC.prototype.lesser = vC.prototype.lt = vC.prototype.lesser = LC.prototype.lt = LC.prototype.lesser, LC.prototype.greaterOrEquals = function(CC) {
          return this.compare(CC) >= 0
        }, bC.prototype.geq = bC.prototype.greaterOrEquals = vC.prototype.geq = vC.prototype.greaterOrEquals = LC.prototype.geq = LC.prototype.greaterOrEquals, LC.prototype.lesserOrEquals = function(CC) {
          return this.compare(CC) <= 0
        }, bC.prototype.leq = bC.prototype.lesserOrEquals = vC.prototype.leq = vC.prototype.lesserOrEquals = LC.prototype.leq = LC.prototype.lesserOrEquals, LC.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, vC.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, bC.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, LC.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, vC.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, bC.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, LC.prototype.isPositive = function() {
          return !this.sign
        }, vC.prototype.isPositive = function() {
          return this.value > 0
        }, bC.prototype.isPositive = vC.prototype.isPositive, LC.prototype.isNegative = function() {
          return this.sign
        }, vC.prototype.isNegative = function() {
          return this.value < 0
        }, bC.prototype.isNegative = vC.prototype.isNegative, LC.prototype.isUnit = function() {
          return !1
        }, vC.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, bC.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, LC.prototype.isZero = function() {
          return !1
        }, vC.prototype.isZero = function() {
          return 0 === this.value
        }, bC.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, LC.prototype.isDivisibleBy = function(CC) {
          var DC = YC(CC);
          return !DC.isZero() && (!!DC.isUnit() || (0 === DC.compareAbs(2) ? this.isEven() : this.mod(DC).isZero()))
        }, bC.prototype.isDivisibleBy = vC.prototype.isDivisibleBy = LC.prototype.isDivisibleBy, LC.prototype.isPrime = function(lC) {
          var oC = TC(this);
          if (oC !== CC) return oC;
          var aC = this.abs(),
            PC = aC.bitLength();
          if (PC <= 64) return dC(aC, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var AC = Math.log(2) * PC.toJSNumber(), KC = Math.ceil(!0 === lC ? 2 * Math.pow(AC, 2) : AC), LC = [], vC = 0; vC < KC; vC++) LC.push(DC(vC + 2));
          return dC(aC, LC)
        }, bC.prototype.isPrime = vC.prototype.isPrime = LC.prototype.isPrime, LC.prototype.isProbablePrime = function(lC, oC) {
          var aC = TC(this);
          if (aC !== CC) return aC;
          for (var PC = this.abs(), AC = lC === CC ? 5 : lC, KC = [], LC = 0; LC < AC; LC++) KC.push(DC.randBetween(2, PC.minus(2), oC));
          return dC(PC, KC)
        }, bC.prototype.isProbablePrime = vC.prototype.isProbablePrime = LC.prototype.isProbablePrime, LC.prototype.modInv = function(CC) {
          for (var lC, oC, aC, PC = DC.zero, AC = DC.one, KC = YC(CC), LC = this.abs(); !LC.isZero();) lC = KC.divide(LC), oC = PC, aC = KC, PC = AC, KC = LC, AC = oC.subtract(lC.multiply(AC)), LC = aC.subtract(lC.multiply(LC));
          if (!KC.isUnit()) throw new Error(this.toString() + " and " + CC.toString() + " are not co-prime");
          return -1 === PC.compare(0) && (PC = PC.add(CC)), this.isNegative() ? PC.gr() : PC
        }, bC.prototype.modInv = vC.prototype.modInv = LC.prototype.modInv, LC.prototype.next = function() {
          var CC = this.value;
          return this.sign ? xC(CC, 1, this.sign) : new LC(RC(CC, 1), this.sign)
        }, vC.prototype.next = function() {
          var CC = this.value;
          return CC + 1 < oC ? new vC(CC + 1) : new LC(aC, !1)
        }, bC.prototype.next = function() {
          return new bC(this.value + BigInt(1))
        }, LC.prototype.prev = function() {
          var CC = this.value;
          return this.sign ? new LC(RC(CC, 1), !0) : xC(CC, 1, this.sign)
        }, vC.prototype.prev = function() {
          var CC = this.value;
          return CC - 1 > -oC ? new vC(CC - 1) : new LC(aC, !0)
        }, bC.prototype.prev = function() {
          return new bC(this.value - BigInt(1))
        };
        for (var MC = [1]; 2 * MC[MC.length - 1] <= lC;) MC.push(2 * MC[MC.length - 1]);
        var IC = MC.length,
          eC = MC[IC - 1];

        function qC(CC) {
          return Math.abs(CC) <= lC
        }

        function tC(CC, lC, oC) {
          lC = YC(lC);
          for (var aC = CC.isNegative(), PC = lC.isNegative(), AC = aC ? CC.not() : CC, KC = PC ? lC.not() : lC, LC = 0, vC = 0, bC = null, cC = null, hC = []; !AC.isZero() || !KC.isZero();) LC = (bC = ZC(AC, eC))[1].toJSNumber(), aC && (LC = eC - 1 - LC), vC = (cC = ZC(KC, eC))[1].toJSNumber(), PC && (vC = eC - 1 - vC), AC = bC[0], KC = cC[0], hC.push(oC(LC, vC));
          for (var kC = 0 !== oC(aC ? 1 : 0, PC ? 1 : 0) ? DC(-1) : DC(0), QC = hC.length - 1; QC >= 0; QC -= 1) kC = kC.multiply(eC).add(DC(hC[QC]));
          return kC
        }
        LC.prototype.shiftLeft = function(CC) {
          var DC = YC(CC).toJSNumber();
          if (!qC(DC)) throw new Error(String(DC) + " is too large for shifting.");
          if (DC < 0) return this.shiftRight(-DC);
          var lC = this;
          if (lC.isZero()) return lC;
          for (; DC >= IC;) lC = lC.multiply(eC), DC -= IC - 1;
          return lC.multiply(MC[DC])
        }, bC.prototype.shiftLeft = vC.prototype.shiftLeft = LC.prototype.shiftLeft, LC.prototype.shiftRight = function(CC) {
          var DC, lC = YC(CC).toJSNumber();
          if (!qC(lC)) throw new Error(String(lC) + " is too large for shifting.");
          if (lC < 0) return this.shiftLeft(-lC);
          for (var oC = this; lC >= IC;) {
            if (oC.isZero() || oC.isNegative() && oC.isUnit()) return oC;
            oC = (DC = ZC(oC, eC))[1].isNegative() ? DC[0].prev() : DC[0], lC -= IC - 1
          }
          return (DC = ZC(oC, MC[lC]))[1].isNegative() ? DC[0].prev() : DC[0]
        }, bC.prototype.shiftRight = vC.prototype.shiftRight = LC.prototype.shiftRight, LC.prototype.not = function() {
          return this.gr().prev()
        }, bC.prototype.not = vC.prototype.not = LC.prototype.not, LC.prototype.and = function(CC) {
          return tC(this, CC, (function(CC, DC) {
            return CC & DC
          }))
        }, bC.prototype.and = vC.prototype.and = LC.prototype.and, LC.prototype.or = function(CC) {
          return tC(this, CC, (function(CC, DC) {
            return CC | DC
          }))
        }, bC.prototype.or = vC.prototype.or = LC.prototype.or, LC.prototype.xor = function(CC) {
          return tC(this, CC, (function(CC, DC) {
            return CC ^ DC
          }))
        }, bC.prototype.xor = vC.prototype.xor = LC.prototype.xor;
        var FC = 1 << 30;

        function JC(CC) {
          var DC = CC.value,
            oC = "number" === typeof DC ? DC | FC : "bigint" === typeof DC ? DC | BigInt(FC) : DC[0] + DC[1] * lC | 1073758208;
          return oC & -oC
        }

        function OC(CC, lC) {
          if (lC.compareTo(CC) <= 0) {
            var oC = OC(CC, lC.square(lC)),
              aC = oC.p,
              PC = oC.e,
              AC = aC.multiply(lC);
            return AC.compareTo(CC) <= 0 ? {
              p: AC,
              e: 2 * PC + 1
            } : {
              p: aC,
              e: 2 * PC
            }
          }
          return {
            p: DC(1),
            e: 0
          }
        }

        function VC(CC, DC) {
          return CC = YC(CC), DC = YC(DC), CC.greater(DC) ? CC : DC
        }

        function HC(CC, DC) {
          return CC = YC(CC), DC = YC(DC), CC.lesser(DC) ? CC : DC
        }

        function WC(CC, DC) {
          if (CC = YC(CC).abs(), DC = YC(DC).abs(), CC.equals(DC)) return CC;
          if (CC.isZero()) return DC;
          if (DC.isZero()) return CC;
          for (var lC, oC, aC = KC[1]; CC.isEven() && DC.isEven();) lC = HC(JC(CC), JC(DC)), CC = CC.divide(lC), DC = DC.divide(lC), aC = aC.multiply(lC);
          for (; CC.isEven();) CC = CC.divide(JC(CC));
          do {
            for (; DC.isEven();) DC = DC.divide(JC(DC));
            CC.greater(DC) && (oC = DC, DC = CC, CC = oC), DC = DC.subtract(CC)
          } while (!DC.isZero());
          return aC.isUnit() ? CC : CC.multiply(aC)
        }
        LC.prototype.bitLength = function() {
          var CC = this;
          return CC.compareTo(DC(0)) < 0 && (CC = CC.gr().subtract(DC(1))), 0 === CC.compareTo(DC(0)) ? DC(0) : DC(OC(CC, DC(2)).e).add(DC(1))
        }, bC.prototype.bitLength = vC.prototype.bitLength = LC.prototype.bitLength;
        var mC = function(CC, DC, lC, oC) {
          lC = lC || PC, CC = String(CC), oC || (CC = CC.toLowerCase(), lC = lC.toLowerCase());
          var aC, AC = CC.length,
            KC = Math.abs(DC),
            LC = {};
          for (aC = 0; aC < lC.length; aC++) LC[lC[aC]] = aC;
          for (aC = 0; aC < AC; aC++) {
            if ("-" !== (cC = CC[aC]) && (cC in LC && LC[cC] >= KC)) {
              if ("1" === cC && 1 === KC) continue;
              throw new Error(cC + " is not a valid digit in base " + DC + ".")
            }
          }
          DC = YC(DC);
          var vC = [],
            bC = "-" === CC[0];
          for (aC = bC ? 1 : 0; aC < CC.length; aC++) {
            var cC;
            if ((cC = CC[aC]) in LC) vC.push(YC(LC[cC]));
            else {
              if ("<" !== cC) throw new Error(cC + " is not a valid character");
              var hC = aC;
              do {
                aC++
              } while (">" !== CC[aC] && aC < CC.length);
              vC.push(YC(CC.slice(hC + 1, aC)))
            }
          }
          return fC(vC, DC, bC)
        };

        function fC(CC, DC, lC) {
          var oC, aC = KC[0],
            PC = KC[1];
          for (oC = CC.length - 1; oC >= 0; oC--) aC = aC.add(CC[oC].times(PC)), PC = PC.times(DC);
          return lC ? aC.gr() : aC
        }

        function GC(CC, lC) {
          if ((lC = DC(lC)).isZero()) {
            if (CC.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (lC.equals(-1)) {
            if (CC.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (CC.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-CC.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var oC = Array.apply(null, Array(CC.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return oC.unshift([1]), {
              value: [].concat.apply([], oC),
              isNegative: !1
            }
          }
          var aC = !1;
          if (CC.isNegative() && lC.isPositive() && (aC = !0, CC = CC.abs()), lC.isUnit()) return CC.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(CC.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: aC
          };
          for (var PC, AC = [], KC = CC; KC.isNegative() || KC.compareAbs(lC) >= 0;) {
            PC = KC.divmod(lC), KC = PC.quotient;
            var LC = PC.remainder;
            LC.isNegative() && (LC = lC.minus(LC).abs(), KC = KC.next()), AC.push(LC.toJSNumber())
          }
          return AC.push(KC.toJSNumber()), {
            value: AC.reverse(),
            isNegative: aC
          }
        }

        function gC(CC, DC, lC) {
          var oC = GC(CC, DC);
          return (oC.isNegative ? "-" : "") + oC.value.map((function(CC) {
            return function(CC, DC) {
              return CC < (DC = DC || PC).length ? DC[CC] : "<" + CC + ">"
            }(CC, lC)
          })).join("")
        }

        function zC(CC) {
          if (cC(+CC)) {
            var DC = +CC;
            if (DC === yC(DC)) return AC ? new bC(BigInt(DC)) : new vC(DC);
            throw new Error("Invalid integer: " + CC)
          }
          var lC = "-" === CC[0];
          lC && (CC = CC.slice(1));
          var oC = CC.split(/e/i);
          if (oC.length > 2) throw new Error("Invalid integer: " + oC.join("e"));
          if (2 === oC.length) {
            var aC = oC[1];
            if ("+" === aC[0] && (aC = aC.slice(1)), (aC = +aC) !== yC(aC) || !cC(aC)) throw new Error("Invalid integer: " + aC + " is not a valid exponent.");
            var PC = oC[0],
              KC = PC.indexOf(".");
            if (KC >= 0 && (aC -= PC.length - KC - 1, PC = PC.slice(0, KC) + PC.slice(KC + 1)), aC < 0) throw new Error("Cannot include negative exponent part for integers");
            CC = PC += new Array(aC + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(CC)) throw new Error("Invalid integer: " + CC);
          if (AC) return new bC(BigInt(lC ? "-" + CC : CC));
          for (var hC = [], kC = CC.length, rC = kC - 7; kC > 0;) hC.push(+CC.slice(rC, kC)), (rC -= 7) < 0 && (rC = 0), kC -= 7;
          return QC(hC), new LC(hC, lC)
        }

        function YC(CC) {
          return "number" === typeof CC ? function(CC) {
            if (AC) return new bC(BigInt(CC));
            if (cC(CC)) {
              if (CC !== yC(CC)) throw new Error(CC + " is not an integer.");
              return new vC(CC)
            }
            return zC(CC.toString())
          }(CC) : "string" === typeof CC ? zC(CC) : "bigint" === typeof CC ? new bC(CC) : CC
        }
        LC.prototype.toArray = function(CC) {
          return GC(this, CC)
        }, vC.prototype.toArray = function(CC) {
          return GC(this, CC)
        }, bC.prototype.toArray = function(CC) {
          return GC(this, CC)
        }, LC.prototype.toString = function(DC, lC) {
          if (DC === CC && (DC = 10), 10 !== DC) return gC(this, DC, lC);
          for (var oC, aC = this.value, PC = aC.length, AC = String(aC[--PC]); --PC >= 0;) oC = String(aC[PC]), AC += "0000000".slice(oC.length) + oC;
          return (this.sign ? "-" : "") + AC
        }, vC.prototype.toString = function(DC, lC) {
          return DC === CC && (DC = 10), 10 != DC ? gC(this, DC, lC) : String(this.value)
        }, bC.prototype.toString = vC.prototype.toString, bC.prototype.toJSON = LC.prototype.toJSON = vC.prototype.toJSON = function() {
          return this.toString()
        }, LC.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, LC.prototype.toJSNumber = LC.prototype.valueOf, vC.prototype.valueOf = function() {
          return this.value
        }, vC.prototype.toJSNumber = vC.prototype.valueOf, bC.prototype.valueOf = bC.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var NC = 0; NC < 1e3; NC++) KC[NC] = YC(NC), NC > 0 && (KC[-NC] = YC(-NC));
        return KC.one = KC[1], KC.zero = KC[0], KC.minusOne = KC[-1], KC.max = VC, KC.min = HC, KC.gcd = WC, KC.lcm = function(CC, DC) {
          return CC = YC(CC).abs(), DC = YC(DC).abs(), CC.divide(WC(CC, DC)).multiply(DC)
        }, KC.isInstance = function(CC) {
          return CC instanceof LC || CC instanceof vC || CC instanceof bC
        }, KC.randBetween = function(CC, DC, oC) {
          CC = YC(CC), DC = YC(DC);
          var aC = oC || Math.random,
            PC = HC(CC, DC),
            AC = VC(CC, DC).subtract(PC).add(1);
          if (AC.isSmall) return PC.add(Math.floor(aC() * AC));
          for (var LC = GC(AC, lC).value, vC = [], bC = !0, cC = 0; cC < LC.length; cC++) {
            var hC = bC ? LC[cC] : lC,
              kC = yC(aC() * hC);
            vC.push(kC), kC < hC && (bC = !1)
          }
          return PC.add(KC.Nb(vC, lC, !1))
        }, KC.Nb = function(CC, DC, lC) {
          return fC(CC.map(YC), YC(DC || 10), lC)
        }, KC
      }();
      CC.hasOwnProperty("exports") && (CC.exports = DC)
    }(Xl);
    var Rl = PC(Xl.exports);

    function El(CC, DC, lC) {
      let oC = 0;
      for (let aC = 0; aC < lC; aC++) {
        const lC = CC[DC + aC];
        if (void 0 === lC) break;
        oC += lC * 16 ** aC
      }
      return oC
    }

    function xl(CC) {
      const DC = [];
      for (let lC = 0; lC < CC.length; lC++) {
        let oC = Number(CC[lC]);
        for (let CC = 0; oC || CC < DC.length; CC++) oC += 10 * (DC[CC] || 0), DC[CC] = oC % 16, oC = (oC - DC[CC]) / 16
      }
      return DC
    }
    class nl {
      static fromString(CC) {
        return new nl(function(CC) {
          const DC = xl(CC),
            lC = Array(4);
          for (let oC = 0; oC < 4; oC++) lC[3 - oC] = El(DC, 4 * oC, 4);
          return lC
        }(CC), CC)
      }
      static fromBit(CC) {
        const DC = Array(4),
          lC = Math.floor(CC / 16);
        for (let oC = 0; oC < 4; oC++) DC[3 - oC] = oC === lC ? 1 << CC - 16 * lC : 0;
        return new nl(DC)
      }
      constructor(CC, DC) {
        this.parts = CC, this.str = DC
      }
      and(CC) {
        let {
          parts: DC
        } = CC;
        return new nl(this.parts.map(((CC, lC) => CC & DC[lC])))
      }
      or(CC) {
        let {
          parts: DC
        } = CC;
        return new nl(this.parts.map(((CC, lC) => CC | DC[lC])))
      }
      xor(CC) {
        let {
          parts: DC
        } = CC;
        return new nl(this.parts.map(((CC, lC) => CC ^ DC[lC])))
      }
      not() {
        return new nl(this.parts.map((CC => ~CC)))
      }
      equals(CC) {
        let {
          parts: DC
        } = CC;
        return this.parts.every(((CC, lC) => CC === DC[lC]))
      }
      toString() {
        if (null != this.str) return this.str;
        const CC = new Array(16);
        return this.parts.forEach(((DC, lC) => {
          const oC = xl(DC.toString());
          for (let aC = 0; aC < 4; aC++) CC[aC + 4 * lC] = oC[3 - aC] || 0
        })), this.str = Rl.Nb(CC, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const wl = function() {
      try {
        return BigInt, !0
      } catch (CC) {
        return !1
      }
    }();
    wl && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const ul = {},
      jl = wl ? function(CC) {
        return BigInt(CC)
      } : function(CC) {
        return CC instanceof nl ? CC : ("number" === typeof CC && (CC = CC.toString()), null != ul[CC] || (ul[CC] = nl.fromString(CC)), ul[CC])
      },
      Sl = jl(0),
      Bl = wl ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl)
      } : function() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl).and(CC)
      },
      sl = wl ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl)
      } : function() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl).or(CC)
      },
      Zl = wl ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl)
      } : function() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sl;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl).xor(CC)
      },
      Ul = wl ? function(CC, DC) {
        return CC === DC
      } : function(CC, DC) {
        return null == CC || null == DC ? CC == DC : CC.equals(DC)
      };
    var Tl, dl, Ml, Il, el = {
      combine: function() {
        let CC = arguments.length <= 0 ? void 0 : arguments[0];
        for (let DC = 1; DC < arguments.length; DC++) CC = sl(CC, DC < 0 || arguments.length <= DC ? void 0 : arguments[DC]);
        return CC
      },
      add: function(CC, DC) {
        return DC === Sl ? CC : sl(CC, DC)
      },
      remove: function(CC, DC) {
        return DC === Sl ? CC : Zl(CC, Bl(CC, DC))
      },
      filter: Bl,
      invert: wl ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sl).not()
      },
      has: function(CC, DC) {
        return Ul(Bl(CC, DC), DC)
      },
      hasAny: function(CC, DC) {
        return !Ul(Bl(CC, DC), Sl)
      },
      equals: Ul,
      deserialize: jl,
      getFlag: wl ? function(CC) {
        return BigInt(1) << BigInt(CC)
      } : function(CC) {
        return nl.fromBit(CC)
      }
    };
    ! function(CC) {
      CC[CC.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", CC[CC.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", CC[CC.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", CC[CC.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", CC[CC.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", CC[CC.RATELIMITED = 4002] = "RATELIMITED", CC[CC.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", CC[CC.INVALID_VERSION = 4004] = "INVALID_VERSION", CC[CC.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Tl || (Tl = {})),
    function(CC) {
      CC[CC.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", CC[CC.INVALID_COMMAND = 4002] = "INVALID_COMMAND", CC[CC.INVALID_EVENT = 4004] = "INVALID_EVENT", CC[CC.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(dl || (dl = {})),
    function(CC) {
      CC.LANDSCAPE = "landscape", CC.PORTRAIT = "portrait"
    }(Ml || (Ml = {})),
    function(CC) {
      CC.MOBILE = "mobile", CC.DESKTOP = "desktop"
    }(Il || (Il = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: el.getFlag(0),
      ADMINISTRATOR: el.getFlag(3)
    });

    function ql(CC) {
      return kl((DC => {
        var lC;
        const [oC] = null !== (lC = Object.entries(CC).find((CC => {
          let [, lC] = CC;
          return lC === DC
        }))) && void 0 !== lC ? lC : [];
        return null != DC && void 0 === oC ? CC.UNHANDLED : DC
      }), MD().or(ID()))
    }
    const tl = il.object({
        image_url: il.string()
      }),
      Fl = il.object({
        mediaUrl: il.string().max(1024)
      }),
      Jl = il.object({
        access_token: il.union([il.string(), il.null()]).optional()
      }),
      Ol = il.object({
        access_token: il.string(),
        user: il.object({
          username: il.string(),
          discriminator: il.string(),
          id: il.string(),
          avatar: il.union([il.string(), il.null()]).optional(),
          public_flags: il.number(),
          global_name: il.union([il.string(), il.null()]).optional()
        }),
        scopes: il.array(function(CC) {
          const DC = UD().transform((DC => {
            const lC = CC.safeParse(DC);
            return lC.success ? lC.data : CC._def.defaultValue()
          }));
          return DC.overlayType = CC, DC
        }(il.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(il.literal(-1)).default(-1))),
        expires: il.string(),
        application: il.object({
          description: il.string(),
          icon: il.union([il.string(), il.null()]).optional(),
          id: il.string(),
          rpc_origins: il.array(il.string()).optional(),
          name: il.string()
        })
      }),
      Vl = il.object({
        participants: il.array(il.object({
          id: il.string(),
          username: il.string(),
          global_name: il.union([il.string(), il.null()]).optional(),
          discriminator: il.string(),
          avatar: il.union([il.string(), il.null()]).optional(),
          flags: il.number(),
          bot: il.boolean(),
          avatar_decoration_data: il.union([il.object({
            asset: il.string(),
            skuId: il.string().optional()
          }), il.null()]).optional(),
          premium_type: il.union([il.number(), il.null()]).optional(),
          nickname: il.string().optional()
        }))
      });
    var Hl;
    ! function(CC) {
      CC.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", CC.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", CC.AUTHENTICATE = "AUTHENTICATE", CC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Hl || (Hl = {}));
    const Wl = il.object({}).optional().nullable(),
      ml = il.void(),
      fl = {
        [Hl.INITIATE_IMAGE_UPLOAD]: {
          request: ml,
          response: tl
        },
        [Hl.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Fl,
          response: Wl
        },
        [Hl.AUTHENTICATE]: {
          request: Jl,
          response: Ol
        },
        [Hl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: ml,
          response: Vl
        }
      },
      Gl = "DISPATCH";
    var gl;
    ! function(CC) {
      CC.AUTHORIZE = "AUTHORIZE", CC.AUTHENTICATE = "AUTHENTICATE", CC.GET_GUILDS = "GET_GUILDS", CC.GET_GUILD = "GET_GUILD", CC.GET_CHANNEL = "GET_CHANNEL", CC.GET_CHANNELS = "GET_CHANNELS", CC.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", CC.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", CC.SUBSCRIBE = "SUBSCRIBE", CC.UNSUBSCRIBE = "UNSUBSCRIBE", CC.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", CC.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", CC.SET_ACTIVITY = "SET_ACTIVITY", CC.GET_SKUS = "GET_SKUS", CC.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", CC.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", CC.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", CC.START_PURCHASE = "START_PURCHASE", CC.SET_CONFIG = "SET_CONFIG", CC.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", CC.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", CC.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", CC.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", CC.CAPTURE_LOG = "CAPTURE_LOG", CC.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", CC.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", CC.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", CC.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", CC.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", CC.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", CC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(gl || (gl = {}));
    const zl = gD({
        cmd: MD(),
        data: WD(),
        evt: VD(),
        nonce: MD()
      }).passthrough(),
      Yl = (ql(Object.assign(Object.assign({}, Ol.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), gD({
        id: MD(),
        username: MD(),
        discriminator: MD(),
        global_name: MD().optional().nullable(),
        avatar: MD().optional().nullable(),
        avatar_decoration_data: gD({
          asset: MD(),
          sku_id: MD().optional()
        }).nullable(),
        bot: tD(),
        flags: ID().optional().nullable(),
        premium_type: ID().optional().nullable()
      })),
      Nl = gD({
        user: Yl,
        nick: MD().optional().nullable(),
        roles: GD(MD()),
        joined_at: MD(),
        deaf: tD(),
        mute: tD()
      }),
      pl = gD({
        id: MD(),
        name: MD().optional().nullable(),
        roles: GD(MD()).optional().nullable(),
        user: Yl.optional().nullable(),
        require_colons: tD().optional().nullable(),
        managed: tD().optional().nullable(),
        animated: tD().optional().nullable(),
        available: tD().optional().nullable()
      }),
      Co = gD({
        mute: tD(),
        deaf: tD(),
        self_mute: tD(),
        self_deaf: tD(),
        suppress: tD()
      }),
      Do = gD({
        mute: tD(),
        nick: MD(),
        user: Yl,
        voice_state: Co,
        volume: ID()
      }),
      oo = ql({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      ao = gD({
        name: MD(),
        type: ID(),
        url: MD().optional().nullable(),
        created_at: ID().optional().nullable(),
        timestamps: gD({
          start: ID(),
          end: ID()
        }).partial().optional().nullable(),
        application_id: MD().optional().nullable(),
        details: MD().optional().nullable(),
        state: MD().optional().nullable(),
        emoji: pl.optional().nullable(),
        party: gD({
          id: MD().optional().nullable(),
          size: GD(ID()).optional().nullable()
        }).optional().nullable(),
        assets: gD({
          large_image: MD().nullable(),
          large_text: MD().nullable(),
          small_image: MD().nullable(),
          small_text: MD().nullable()
        }).partial().optional().nullable(),
        secrets: gD({
          join: MD(),
          match: MD()
        }).partial().optional().nullable(),
        instance: tD().optional().nullable(),
        flags: ID().optional().nullable()
      }),
      Po = gD({
        id: MD(),
        type: ql({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: MD(),
        deny: MD()
      }),
      Ao = {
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
      Ko = gD({
        id: MD(),
        type: ql(Ao),
        guild_id: MD().optional().nullable(),
        position: ID().optional().nullable(),
        permission_overwrites: GD(Po).optional().nullable(),
        name: MD().optional().nullable(),
        topic: MD().optional().nullable(),
        nsfw: tD().optional().nullable(),
        last_message_id: MD().optional().nullable(),
        bitrate: ID().optional().nullable(),
        user_limit: ID().optional().nullable(),
        rate_limit_per_user: ID().optional().nullable(),
        recipients: GD(Yl).optional().nullable(),
        icon: MD().optional().nullable(),
        owner_id: MD().optional().nullable(),
        application_id: MD().optional().nullable(),
        parent_id: MD().optional().nullable(),
        last_pin_timestamp: MD().optional().nullable()
      }),
      Lo = gD({
        user: Yl,
        guild_id: MD(),
        status: oo,
        activities: GD(ao),
        client_status: gD({
          desktop: oo,
          mobile: oo,
          web: oo
        }).partial()
      }),
      vo = gD({
        id: MD(),
        name: MD(),
        color: ID(),
        hoist: tD(),
        position: ID(),
        permissions: MD(),
        managed: tD(),
        mentionable: tD()
      }),
      bo = (gD({
        id: MD(),
        name: MD(),
        owner_id: MD(),
        icon: MD().nullable(),
        icon_hash: MD().optional().nullable(),
        splash: MD().nullable(),
        discovery_splash: MD().nullable(),
        owner: tD().optional().nullable(),
        permissions: MD().optional().nullable(),
        region: MD(),
        afk_channel_id: MD().nullable(),
        afk_timeout: ID(),
        widget_enabled: tD().optional().nullable(),
        widget_channel_id: MD().optional().nullable(),
        verification_level: ID(),
        default_message_notifications: ID(),
        explicit_content_filter: ID(),
        roles: GD(vo),
        emojis: GD(pl),
        features: GD(MD()),
        mfa_level: ID(),
        application_id: MD().nullable(),
        system_channel_id: MD().nullable(),
        system_channel_flags: ID(),
        rules_channel_id: MD().nullable(),
        joined_at: MD().optional().nullable(),
        large: tD().optional().nullable(),
        unavailable: tD().optional().nullable(),
        member_count: ID().optional().nullable(),
        voice_states: GD(Co).optional().nullable(),
        members: GD(Nl).optional().nullable(),
        channels: GD(Ko).optional().nullable(),
        presences: GD(Lo).optional().nullable(),
        max_presences: ID().optional().nullable(),
        max_members: ID().optional().nullable(),
        vanity_url_code: MD().nullable(),
        description: MD().nullable(),
        banner: MD().nullable(),
        premium_tier: ID(),
        premium_subscription_count: ID().optional().nullable(),
        preferred_locale: MD(),
        public_updates_channel_id: MD().nullable(),
        max_video_channel_users: ID().optional().nullable(),
        approximate_member_count: ID().optional().nullable(),
        approximate_presence_count: ID().optional().nullable()
      }), gD({
        id: MD(),
        guild_id: MD(),
        type: ID(),
        name: MD()
      })),
      co = gD({
        id: MD(),
        filename: MD(),
        size: ID(),
        url: MD(),
        proxy_url: MD(),
        height: ID().optional().nullable(),
        width: ID().optional().nullable()
      }),
      ho = gD({
        text: MD(),
        icon_url: MD().optional().nullable(),
        proxy_icon_url: MD().optional().nullable()
      }),
      ko = gD({
        url: MD().optional().nullable(),
        proxy_url: MD().optional().nullable(),
        height: ID().optional().nullable(),
        width: ID().optional().nullable()
      }),
      Qo = ko.omit({
        proxy_url: !0
      }),
      ro = gD({
        name: MD().optional().nullable(),
        url: MD().optional().nullable()
      }),
      yo = gD({
        name: MD().optional().nullable(),
        url: MD().optional().nullable(),
        icon_url: MD().optional().nullable(),
        proxy_icon_url: MD().optional().nullable()
      }),
      io = gD({
        name: MD(),
        value: MD(),
        inline: tD()
      }),
      Xo = gD({
        title: MD().optional().nullable(),
        type: MD().optional().nullable(),
        description: MD().optional().nullable(),
        url: MD().optional().nullable(),
        timestamp: MD().optional().nullable(),
        color: ID().optional().nullable(),
        footer: ho.optional().nullable(),
        image: ko.optional().nullable(),
        thumbnail: ko.optional().nullable(),
        video: Qo.optional().nullable(),
        provider: ro.optional().nullable(),
        author: yo.optional().nullable(),
        fields: GD(io).optional().nullable()
      }),
      Ro = gD({
        count: ID(),
        me: tD(),
        emoji: pl
      }),
      Eo = gD({
        type: ID(),
        party_id: MD().optional().nullable()
      }),
      xo = gD({
        id: MD(),
        cover_image: MD().optional().nullable(),
        description: MD(),
        icon: MD().optional().nullable(),
        name: MD()
      }),
      no = gD({
        message_id: MD().optional().nullable(),
        channel_id: MD().optional().nullable(),
        guild_id: MD().optional().nullable()
      }),
      wo = gD({
        id: MD(),
        channel_id: MD(),
        guild_id: MD().optional().nullable(),
        author: Yl.optional().nullable(),
        member: Nl.optional().nullable(),
        content: MD(),
        timestamp: MD(),
        edited_timestamp: MD().optional().nullable(),
        tts: tD(),
        mention_everyone: tD(),
        mentions: GD(Yl),
        mention_roles: GD(MD()),
        mention_channels: GD(bo),
        attachments: GD(co),
        embeds: GD(Xo),
        reactions: GD(Ro).optional().nullable(),
        nonce: YD([MD(), ID()]).optional().nullable(),
        pinned: tD(),
        webhook_id: MD().optional().nullable(),
        type: ID(),
        activity: Eo.optional().nullable(),
        application: xo.optional().nullable(),
        message_reference: no.optional().nullable(),
        flags: ID().optional().nullable(),
        stickers: GD(WD()).optional().nullable(),
        referenced_message: WD().optional().nullable()
      }),
      uo = gD({
        id: MD(),
        name: MD()
      }),
      jo = gD({
        type: ql({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: ID(),
        name: MD()
      }),
      So = gD({
        type: ql({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: tD(),
        threshold: ID(),
        shortcut: GD(jo),
        delay: ID()
      }),
      Bo = gD({
        device_id: MD(),
        volume: ID(),
        available_devices: GD(uo)
      }),
      so = (gD({
        type: ql({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: MD(),
        vendor: gD({
          name: MD(),
          url: MD()
        }),
        model: gD({
          name: MD(),
          url: MD()
        }),
        related: GD(MD()),
        echo_cancellation: tD().optional().nullable(),
        noise_suppression: tD().optional().nullable(),
        automatic_gain_control: tD().optional().nullable(),
        hardware_mute: tD().optional().nullable()
      }), gD({
        id: MD(),
        name: MD(),
        type: ql({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: gD({
          amount: ID(),
          currency: MD()
        }),
        application_id: MD(),
        flags: ID(),
        release_date: MD().nullable()
      })),
      Zo = gD({
        id: MD(),
        sku_id: MD(),
        application_id: MD(),
        user_id: MD(),
        gift_code_flags: ID(),
        type: ql({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: MD().optional().nullable(),
        branches: GD(MD()).optional().nullable(),
        starts_at: MD().optional().nullable(),
        ends_at: MD().optional().nullable(),
        parent_id: MD().optional().nullable(),
        consumed: tD().optional().nullable(),
        deleted: tD().optional().nullable(),
        gift_code_batch_id: MD().optional().nullable()
      }),
      Uo = (ql({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), ql({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      To = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Mo = (ql(To), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Io = (ql(Mo), "ERROR");
    var eo;
    ! function(CC) {
      CC.READY = "READY", CC.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", CC.SPEAKING_START = "SPEAKING_START", CC.SPEAKING_STOP = "SPEAKING_STOP", CC.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", CC.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", CC.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", CC.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", CC.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", CC.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(eo || (eo = {}));
    const qo = zl.extend({
        evt: Ll(eo),
        nonce: MD().nullable(),
        cmd: Al(Gl),
        data: gD({}).passthrough()
      }),
      to = zl.extend({
        evt: Al(Io),
        data: gD({
          code: ID(),
          message: MD().optional()
        }).passthrough(),
        cmd: Ll(gl),
        nonce: MD().nullable()
      }),
      Fo = qo.extend({
        evt: MD()
      }),
      Jo = YD([qo, Fo, to]);
    const Oo = {
      [eo.READY]: {
        payload: qo.extend({
          evt: Al(eo.READY),
          data: gD({
            v: ID(),
            config: gD({
              cdn_host: MD().optional(),
              api_endpoint: MD(),
              environment: MD()
            }),
            user: gD({
              id: MD(),
              username: MD(),
              discriminator: MD(),
              avatar: MD().optional()
            }).optional()
          })
        })
      },
      [eo.VOICE_STATE_UPDATE]: {
        payload: qo.extend({
          evt: Al(eo.VOICE_STATE_UPDATE),
          data: Do
        }),
        subscribeArgs: gD({
          channel_id: MD()
        })
      },
      [eo.SPEAKING_START]: {
        payload: qo.extend({
          evt: Al(eo.SPEAKING_START),
          data: gD({
            lobby_id: MD().optional(),
            channel_id: MD().optional(),
            user_id: MD()
          })
        }),
        subscribeArgs: gD({
          lobby_id: MD().nullable().optional(),
          channel_id: MD().nullable().optional()
        })
      },
      [eo.SPEAKING_STOP]: {
        payload: qo.extend({
          evt: Al(eo.SPEAKING_STOP),
          data: gD({
            lobby_id: MD().optional(),
            channel_id: MD().optional(),
            user_id: MD()
          })
        }),
        subscribeArgs: gD({
          lobby_id: MD().nullable().optional(),
          channel_id: MD().nullable().optional()
        })
      },
      [eo.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: qo.extend({
          evt: Al(eo.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: gD({
            layout_mode: ql(Mo)
          })
        })
      },
      [eo.ORIENTATION_UPDATE]: {
        payload: qo.extend({
          evt: Al(eo.ORIENTATION_UPDATE),
          data: gD({
            screen_orientation: ql(To),
            orientation: Ll(Ml)
          })
        })
      },
      [eo.CURRENT_USER_UPDATE]: {
        payload: qo.extend({
          evt: Al(eo.CURRENT_USER_UPDATE),
          data: Yl
        })
      },
      [eo.ENTITLEMENT_CREATE]: {
        payload: qo.extend({
          evt: Al(eo.ENTITLEMENT_CREATE),
          data: gD({
            entitlement: Zo
          })
        })
      },
      [eo.THERMAL_STATE_UPDATE]: {
        payload: qo.extend({
          evt: Al(eo.THERMAL_STATE_UPDATE),
          data: gD({
            thermal_state: Uo
          })
        })
      },
      [eo.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: qo.extend({
          evt: Al(eo.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: gD({
            participants: Vl.shape.participants
          })
        })
      }
    };
    const Vo = gD({}).nullable(),
      Ho = gD({
        code: MD()
      }),
      Wo = gD({
        guilds: GD(gD({
          id: MD(),
          name: MD()
        }))
      }),
      mo = gD({
        id: MD(),
        name: MD(),
        icon_url: MD().optional(),
        members: GD(Nl)
      }),
      fo = gD({
        id: MD(),
        type: ql(Ao),
        guild_id: MD().optional().nullable(),
        name: MD().optional().nullable(),
        topic: MD().optional().nullable(),
        bitrate: ID().optional().nullable(),
        user_limit: ID().optional().nullable(),
        position: ID().optional().nullable(),
        voice_states: GD(Do),
        messages: GD(wo)
      }),
      Go = gD({
        channels: GD(Ko)
      }),
      go = (fo.nullable(), fo.nullable()),
      zo = fo.nullable(),
      Yo = (gD({
        input: Bo,
        output: Bo,
        mode: So,
        automatic_gain_control: tD(),
        echo_cancellation: tD(),
        noise_suppression: tD(),
        qos: tD(),
        silence_warning: tD(),
        deaf: tD(),
        mute: tD()
      }), gD({
        evt: MD()
      })),
      No = gD({
        shortcut: jo
      }),
      po = ao,
      Ca = gD({
        skus: GD(so)
      }),
      Da = gD({
        entitlements: GD(Zo)
      }),
      la = GD(Zo).nullable(),
      oa = gD({
        use_interactive_pip: tD()
      }),
      aa = gD({
        locale: MD()
      }),
      Pa = gD({
        enabled: tD()
      }),
      Aa = gD({
        permissions: qD().or(MD())
      }),
      Ka = gD({
        iosKeyboardResizesView: cl(tD())
      }),
      La = zl.extend({
        cmd: Ll(gl),
        evt: VD()
      });

    function va(CC) {
      let {
        cmd: DC,
        data: lC
      } = CC;
      switch (DC) {
        case gl.AUTHORIZE:
          return Ho.parse(lC);
        case gl.CAPTURE_SHORTCUT:
          return No.parse(lC);
        case gl.ENCOURAGE_HW_ACCELERATION:
          return Pa.parse(lC);
        case gl.GET_CHANNEL:
          return fo.parse(lC);
        case gl.GET_CHANNELS:
          return Go.parse(lC);
        case gl.GET_CHANNEL_PERMISSIONS:
          return Aa.parse(lC);
        case gl.GET_GUILD:
          return mo.parse(lC);
        case gl.GET_GUILDS:
          return Wo.parse(lC);
        case gl.GET_PLATFORM_BEHAVIORS:
          return Ka.parse(lC);
        case gl.GET_CHANNEL:
          return fo.parse(lC);
        case gl.SELECT_TEXT_CHANNEL:
          return zo.parse(lC);
        case gl.SELECT_VOICE_CHANNEL:
          return go.parse(lC);
        case gl.SET_ACTIVITY:
          return po.parse(lC);
        case gl.GET_SKUS_EMBEDDED:
          return Ca.parse(lC);
        case gl.GET_ENTITLEMENTS_EMBEDDED:
          return Da.parse(lC);
        case gl.SET_CONFIG:
          return oa.parse(lC);
        case gl.START_PURCHASE:
          return la.parse(lC);
        case gl.SUBSCRIBE:
        case gl.UNSUBSCRIBE:
          return Yo.parse(lC);
        case gl.USER_SETTINGS_GET_LOCALE:
          return aa.parse(lC);
        case gl.OPEN_EXTERNAL_LINK:
        case gl.SET_ORIENTATION_LOCK_STATE:
        case gl.SET_CERTIFIED_DEVICES:
        case gl.SEND_ANALYTICS_EVENT:
        case gl.OPEN_INVITE_DIALOG:
        case gl.CAPTURE_LOG:
        case gl.GET_SKUS:
        case gl.GET_ENTITLEMENTS:
          return Vo.parse(lC);
        case gl.AUTHENTICATE:
        case gl.INITIATE_IMAGE_UPLOAD:
        case gl.OPEN_SHARE_MOMENT_DIALOG:
        case gl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: CC
          } = fl[DC];
          return CC.parse(lC);
        default:
          ! function(CC, DC) {
            throw DC
          }(0, new Error(`Unrecognized command ${DC}`))
      }
    }
    gD({
      frame_id: MD(),
      platform: Ll(Il).optional().nullable()
    }), gD({
      v: Al(1),
      encoding: Al("json").optional(),
      client_id: MD(),
      frame_id: MD()
    });
    const ba = gD({
        code: ID(),
        message: MD().optional()
      }),
      ca = gD({
        evt: MD().nullable(),
        nonce: MD().nullable(),
        data: WD().nullable(),
        cmd: MD()
      }).passthrough();

    function ha(CC) {
      const DC = ca.parse(CC);
      return null != DC.evt ? DC.evt === Io ? to.parse(DC) : function(CC) {
        const DC = CC.evt;
        if (!(DC in eo)) throw new Error(`Unrecognized event type ${CC.evt}`);
        return Oo[DC].payload.parse(CC)
      }(Jo.parse(DC)) : function(CC) {
        return Object.assign(Object.assign({}, CC), {
          data: va(CC)
        })
      }(La.passthrough().parse(DC))
    }

    function ka(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const aC = zl.extend({
        cmd: Al(DC),
        data: lC
      });
      return async lC => {
        const PC = await CC({
          cmd: DC,
          args: lC,
          transfer: oC(lC)
        });
        return aC.parse(PC).data
      }
    }

    function Qa(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const lC = fl[CC].response,
        oC = zl.extend({
          cmd: Al(CC),
          data: lC
        });
      return lC => async aC => {
        const PC = await lC({
          cmd: CC,
          args: aC,
          transfer: DC(aC)
        });
        return oC.parse(PC).data
      }
    }
    const ra = Qa(Hl.AUTHENTICATE),
      ya = CC => ka(CC, gl.AUTHORIZE, Ho),
      ia = CC => ka(CC, gl.CAPTURE_LOG, Vo),
      Xa = CC => ka(CC, gl.ENCOURAGE_HW_ACCELERATION, Pa),
      Ra = CC => ka(CC, gl.GET_ENTITLEMENTS_EMBEDDED, Da),
      Ea = CC => ka(CC, gl.GET_SKUS_EMBEDDED, Ca),
      xa = CC => ka(CC, gl.GET_CHANNEL_PERMISSIONS, Aa),
      na = CC => ka(CC, gl.GET_PLATFORM_BEHAVIORS, Ka),
      wa = CC => ka(CC, gl.OPEN_EXTERNAL_LINK, Vo),
      ua = CC => ka(CC, gl.OPEN_INVITE_DIALOG, Vo),
      ja = Qa(Hl.OPEN_SHARE_MOMENT_DIALOG);
    ao.yk({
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
      type: ao.shape.type.optional(),
      instance: ao.shape.instance.optional()
    }).nullable();
    const Sa = CC => ka(CC, gl.SET_ACTIVITY, po),
      Ba = CC => ka(CC, gl.SET_CONFIG, oa);
    const sa = CC => ({
        lock_state: CC.lock_state,
        picture_in_picture_lock_state: CC.picture_in_picture_lock_state
      }),
      Za = CC => function(CC) {
        let {
          sendCommand: DC,
          cmd: lC,
          response: oC,
          fallbackTransform: aC,
          transferTransform: PC = () => {}
        } = CC;
        const AC = zl.extend({
          cmd: Al(lC),
          data: oC
        });
        return async CC => {
          try {
            const oC = await DC({
              cmd: lC,
              args: CC,
              transfer: PC(CC)
            });
            return AC.parse(oC).data
          } catch (oC) {
            if (oC.code === dl.INVALID_PAYLOAD) {
              const oC = aC(CC),
                KC = await DC({
                  cmd: lC,
                  args: oC,
                  transfer: PC(oC)
                });
              return AC.parse(KC).data
            }
            throw oC
          }
        }
      }({
        sendCommand: CC,
        cmd: gl.SET_ORIENTATION_LOCK_STATE,
        response: Vo,
        fallbackTransform: sa
      }),
      Ua = CC => ka(CC, gl.START_PURCHASE, la),
      Ta = CC => ka(CC, gl.USER_SETTINGS_GET_LOCALE, aa),
      da = Qa(Hl.INITIATE_IMAGE_UPLOAD),
      Ma = CC => ka(CC, gl.GET_CHANNEL, fo),
      Ia = Qa(Hl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var ea = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function qa(CC) {
      return "string" === typeof CC && ea.test(CC)
    }
    for (var ta = [], Fa = 0; Fa < 256; ++Fa) ta.push((Fa + 256).toString(16).substr(1));

    function Ja(CC) {
      var DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lC = (ta[CC[DC + 0]] + ta[CC[DC + 1]] + ta[CC[DC + 2]] + ta[CC[DC + 3]] + "-" + ta[CC[DC + 4]] + ta[CC[DC + 5]] + "-" + ta[CC[DC + 6]] + ta[CC[DC + 7]] + "-" + ta[CC[DC + 8]] + ta[CC[DC + 9]] + "-" + ta[CC[DC + 10]] + ta[CC[DC + 11]] + ta[CC[DC + 12]] + ta[CC[DC + 13]] + ta[CC[DC + 14]] + ta[CC[DC + 15]]).toLowerCase();
      if (!qa(lC)) throw TypeError("Stringified UUID is invalid");
      return lC
    }
    var Oa;

    function Va(CC, DC, lC) {
      function oC(CC, oC, aC, PC) {
        if ("string" === typeof CC && (CC = function(CC) {
            CC = unescape(encodeURIComponent(CC));
            for (var DC = [], lC = 0; lC < CC.length; ++lC) DC.push(CC.charCodeAt(lC));
            return DC
          }(CC)), "string" === typeof oC && (oC = function(CC) {
            if (!qa(CC)) throw TypeError("Invalid UUID");
            var DC, lC = new Uint8Array(16);
            return lC[0] = (DC = parseInt(CC.slice(0, 8), 16)) >>> 24, lC[1] = DC >>> 16 & 255, lC[2] = DC >>> 8 & 255, lC[3] = 255 & DC, lC[4] = (DC = parseInt(CC.slice(9, 13), 16)) >>> 8, lC[5] = 255 & DC, lC[6] = (DC = parseInt(CC.slice(14, 18), 16)) >>> 8, lC[7] = 255 & DC, lC[8] = (DC = parseInt(CC.slice(19, 23), 16)) >>> 8, lC[9] = 255 & DC, lC[10] = (DC = parseInt(CC.slice(24, 36), 16)) / 1099511627776 & 255, lC[11] = DC / 4294967296 & 255, lC[12] = DC >>> 24 & 255, lC[13] = DC >>> 16 & 255, lC[14] = DC >>> 8 & 255, lC[15] = 255 & DC, lC
          }(oC)), 16 !== oC.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var AC = new Uint8Array(16 + CC.length);
        if (AC.set(oC), AC.set(CC, oC.length), (AC = lC(AC))[6] = 15 & AC[6] | DC, AC[8] = 63 & AC[8] | 128, aC) {
          PC = PC || 0;
          for (var KC = 0; KC < 16; ++KC) aC[PC + KC] = AC[KC];
          return aC
        }
        return Ja(AC)
      }
      try {
        oC.name = CC
      } catch (aC) {}
      return oC.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", oC.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", oC
    }

    function Ha(CC) {
      return 14 + (CC + 64 >>> 9 << 4) + 1
    }

    function Wa(CC, DC) {
      var lC = (65535 & CC) + (65535 & DC);
      return (CC >> 16) + (DC >> 16) + (lC >> 16) << 16 | 65535 & lC
    }

    function ma(CC, DC, lC, oC, aC, PC) {
      return Wa((AC = Wa(Wa(DC, CC), Wa(oC, PC))) << (KC = aC) | AC >>> 32 - KC, lC);
      var AC, KC
    }

    function fa(CC, DC, lC, oC, aC, PC, AC) {
      return ma(DC & lC | ~DC & oC, CC, DC, aC, PC, AC)
    }

    function Ga(CC, DC, lC, oC, aC, PC, AC) {
      return ma(DC & oC | lC & ~oC, CC, DC, aC, PC, AC)
    }

    function ga(CC, DC, lC, oC, aC, PC, AC) {
      return ma(DC ^ lC ^ oC, CC, DC, aC, PC, AC)
    }

    function za(CC, DC, lC, oC, aC, PC, AC) {
      return ma(lC ^ (DC | ~oC), CC, DC, aC, PC, AC)
    }
    Va("v3", 48, (function(CC) {
      if ("string" === typeof CC) {
        var DC = unescape(encodeURIComponent(CC));
        CC = new Uint8Array(DC.length);
        for (var lC = 0; lC < DC.length; ++lC) CC[lC] = DC.charCodeAt(lC)
      }
      return function(CC) {
        for (var DC = [], lC = 32 * CC.length, oC = "0123456789abcdef", aC = 0; aC < lC; aC += 8) {
          var PC = CC[aC >> 5] >>> aC % 32 & 255,
            AC = parseInt(oC.charAt(PC >>> 4 & 15) + oC.charAt(15 & PC), 16);
          DC.push(AC)
        }
        return DC
      }(function(CC, DC) {
        CC[DC >> 5] |= 128 << DC % 32, CC[Ha(DC) - 1] = DC;
        for (var lC = 1732584193, oC = -271733879, aC = -1732584194, PC = 271733878, AC = 0; AC < CC.length; AC += 16) {
          var KC = lC,
            LC = oC,
            vC = aC,
            bC = PC;
          lC = fa(lC, oC, aC, PC, CC[AC], 7, -680876936), PC = fa(PC, lC, oC, aC, CC[AC + 1], 12, -389564586), aC = fa(aC, PC, lC, oC, CC[AC + 2], 17, 606105819), oC = fa(oC, aC, PC, lC, CC[AC + 3], 22, -1044525330), lC = fa(lC, oC, aC, PC, CC[AC + 4], 7, -176418897), PC = fa(PC, lC, oC, aC, CC[AC + 5], 12, 1200080426), aC = fa(aC, PC, lC, oC, CC[AC + 6], 17, -1473231341), oC = fa(oC, aC, PC, lC, CC[AC + 7], 22, -45705983), lC = fa(lC, oC, aC, PC, CC[AC + 8], 7, 1770035416), PC = fa(PC, lC, oC, aC, CC[AC + 9], 12, -1958414417), aC = fa(aC, PC, lC, oC, CC[AC + 10], 17, -42063), oC = fa(oC, aC, PC, lC, CC[AC + 11], 22, -1990404162), lC = fa(lC, oC, aC, PC, CC[AC + 12], 7, 1804603682), PC = fa(PC, lC, oC, aC, CC[AC + 13], 12, -40341101), aC = fa(aC, PC, lC, oC, CC[AC + 14], 17, -1502002290), lC = Ga(lC, oC = fa(oC, aC, PC, lC, CC[AC + 15], 22, 1236535329), aC, PC, CC[AC + 1], 5, -165796510), PC = Ga(PC, lC, oC, aC, CC[AC + 6], 9, -1069501632), aC = Ga(aC, PC, lC, oC, CC[AC + 11], 14, 643717713), oC = Ga(oC, aC, PC, lC, CC[AC], 20, -373897302), lC = Ga(lC, oC, aC, PC, CC[AC + 5], 5, -701558691), PC = Ga(PC, lC, oC, aC, CC[AC + 10], 9, 38016083), aC = Ga(aC, PC, lC, oC, CC[AC + 15], 14, -660478335), oC = Ga(oC, aC, PC, lC, CC[AC + 4], 20, -405537848), lC = Ga(lC, oC, aC, PC, CC[AC + 9], 5, 568446438), PC = Ga(PC, lC, oC, aC, CC[AC + 14], 9, -1019803690), aC = Ga(aC, PC, lC, oC, CC[AC + 3], 14, -187363961), oC = Ga(oC, aC, PC, lC, CC[AC + 8], 20, 1163531501), lC = Ga(lC, oC, aC, PC, CC[AC + 13], 5, -1444681467), PC = Ga(PC, lC, oC, aC, CC[AC + 2], 9, -51403784), aC = Ga(aC, PC, lC, oC, CC[AC + 7], 14, 1735328473), lC = ga(lC, oC = Ga(oC, aC, PC, lC, CC[AC + 12], 20, -1926607734), aC, PC, CC[AC + 5], 4, -378558), PC = ga(PC, lC, oC, aC, CC[AC + 8], 11, -2022574463), aC = ga(aC, PC, lC, oC, CC[AC + 11], 16, 1839030562), oC = ga(oC, aC, PC, lC, CC[AC + 14], 23, -35309556), lC = ga(lC, oC, aC, PC, CC[AC + 1], 4, -1530992060), PC = ga(PC, lC, oC, aC, CC[AC + 4], 11, 1272893353), aC = ga(aC, PC, lC, oC, CC[AC + 7], 16, -155497632), oC = ga(oC, aC, PC, lC, CC[AC + 10], 23, -1094730640), lC = ga(lC, oC, aC, PC, CC[AC + 13], 4, 681279174), PC = ga(PC, lC, oC, aC, CC[AC], 11, -358537222), aC = ga(aC, PC, lC, oC, CC[AC + 3], 16, -722521979), oC = ga(oC, aC, PC, lC, CC[AC + 6], 23, 76029189), lC = ga(lC, oC, aC, PC, CC[AC + 9], 4, -640364487), PC = ga(PC, lC, oC, aC, CC[AC + 12], 11, -421815835), aC = ga(aC, PC, lC, oC, CC[AC + 15], 16, 530742520), lC = za(lC, oC = ga(oC, aC, PC, lC, CC[AC + 2], 23, -995338651), aC, PC, CC[AC], 6, -198630844), PC = za(PC, lC, oC, aC, CC[AC + 7], 10, 1126891415), aC = za(aC, PC, lC, oC, CC[AC + 14], 15, -1416354905), oC = za(oC, aC, PC, lC, CC[AC + 5], 21, -57434055), lC = za(lC, oC, aC, PC, CC[AC + 12], 6, 1700485571), PC = za(PC, lC, oC, aC, CC[AC + 3], 10, -1894986606), aC = za(aC, PC, lC, oC, CC[AC + 10], 15, -1051523), oC = za(oC, aC, PC, lC, CC[AC + 1], 21, -2054922799), lC = za(lC, oC, aC, PC, CC[AC + 8], 6, 1873313359), PC = za(PC, lC, oC, aC, CC[AC + 15], 10, -30611744), aC = za(aC, PC, lC, oC, CC[AC + 6], 15, -1560198380), oC = za(oC, aC, PC, lC, CC[AC + 13], 21, 1309151649), lC = za(lC, oC, aC, PC, CC[AC + 4], 6, -145523070), PC = za(PC, lC, oC, aC, CC[AC + 11], 10, -1120210379), aC = za(aC, PC, lC, oC, CC[AC + 2], 15, 718787259), oC = za(oC, aC, PC, lC, CC[AC + 9], 21, -343485551), lC = Wa(lC, KC), oC = Wa(oC, LC), aC = Wa(aC, vC), PC = Wa(PC, bC)
        }
        return [lC, oC, aC, PC]
      }(function(CC) {
        if (0 === CC.length) return [];
        for (var DC = 8 * CC.length, lC = new Uint32Array(Ha(DC)), oC = 0; oC < DC; oC += 8) lC[oC >> 5] |= (255 & CC[oC / 8]) << oC % 32;
        return lC
      }(CC), 8 * CC.length))
    }));
    var Ya = new Uint8Array(16);

    function Na() {
      if (!Oa && !(Oa = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return Oa(Ya)
    }

    function pa(CC, DC, lC) {
      var oC = (CC = CC || {}).random || (CC.rng || Na)();
      if (oC[6] = 15 & oC[6] | 64, oC[8] = 63 & oC[8] | 128, DC) {
        lC = lC || 0;
        for (var aC = 0; aC < 16; ++aC) DC[lC + aC] = oC[aC];
        return DC
      }
      return Ja(oC)
    }

    function CP(CC, DC, lC, oC) {
      switch (CC) {
        case 0:
          return DC & lC ^ ~DC & oC;
        case 1:
        case 3:
          return DC ^ lC ^ oC;
        case 2:
          return DC & lC ^ DC & oC ^ lC & oC
      }
    }

    function DP(CC, DC) {
      return CC << DC | CC >>> 32 - DC
    }
    Va("v5", 80, (function(CC) {
      var DC = [1518500249, 1859775393, 2400959708, 3395469782],
        lC = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof CC) {
        var oC = unescape(encodeURIComponent(CC));
        CC = [];
        for (var aC = 0; aC < oC.length; ++aC) CC.push(oC.charCodeAt(aC))
      } else Array.isArray(CC) || (CC = Array.prototype.slice.call(CC));
      CC.push(128);
      for (var PC = CC.length / 4 + 2, AC = Math.ceil(PC / 16), KC = new Array(AC), LC = 0; LC < AC; ++LC) {
        for (var vC = new Uint32Array(16), bC = 0; bC < 16; ++bC) vC[bC] = CC[64 * LC + 4 * bC] << 24 | CC[64 * LC + 4 * bC + 1] << 16 | CC[64 * LC + 4 * bC + 2] << 8 | CC[64 * LC + 4 * bC + 3];
        KC[LC] = vC
      }
      KC[AC - 1][14] = 8 * (CC.length - 1) / Math.pow(2, 32), KC[AC - 1][14] = Math.floor(KC[AC - 1][14]), KC[AC - 1][15] = 8 * (CC.length - 1) & 4294967295;
      for (var cC = 0; cC < AC; ++cC) {
        for (var hC = new Uint32Array(80), kC = 0; kC < 16; ++kC) hC[kC] = KC[cC][kC];
        for (var QC = 16; QC < 80; ++QC) hC[QC] = DP(hC[QC - 3] ^ hC[QC - 8] ^ hC[QC - 14] ^ hC[QC - 16], 1);
        for (var rC = lC[0], yC = lC[1], iC = lC[2], XC = lC[3], RC = lC[4], EC = 0; EC < 80; ++EC) {
          var xC = Math.floor(EC / 20),
            nC = DP(rC, 5) + CP(xC, yC, iC, XC) + RC + DC[xC] + hC[EC] >>> 0;
          RC = XC, XC = iC, iC = DP(yC, 30) >>> 0, yC = rC, rC = nC
        }
        lC[0] = lC[0] + rC >>> 0, lC[1] = lC[1] + yC >>> 0, lC[2] = lC[2] + iC >>> 0, lC[3] = lC[3] + XC >>> 0, lC[4] = lC[4] + RC >>> 0
      }
      return [lC[0] >> 24 & 255, lC[0] >> 16 & 255, lC[0] >> 8 & 255, 255 & lC[0], lC[1] >> 24 & 255, lC[1] >> 16 & 255, lC[1] >> 8 & 255, 255 & lC[1], lC[2] >> 24 & 255, lC[2] >> 16 & 255, lC[2] >> 8 & 255, 255 & lC[2], lC[3] >> 24 & 255, lC[3] >> 16 & 255, lC[3] >> 8 & 255, 255 & lC[3], lC[4] >> 24 & 255, lC[4] >> 16 & 255, lC[4] >> 8 & 255, 255 & lC[4]]
    }));
    class lP extends Error {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(DC), this.code = CC, this.message = DC, this.name = "Discord SDK Error"
      }
    }
    const oP = ["log", "warn", "debug", "info", "error"];
    var aP;
    ! function(CC) {
      CC[CC.HANDSHAKE = 0] = "HANDSHAKE", CC[CC.FRAME = 1] = "FRAME", CC[CC.CLOSE = 2] = "CLOSE", CC[CC.HELLO = 3] = "HELLO"
    }(aP || (aP = {}));
    const PP = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class AP {
      getTransfer(CC) {
        var DC;
        switch (CC.cmd) {
          case gl.SUBSCRIBE:
          case gl.UNSUBSCRIBE:
            return;
          default:
            return null !== (DC = CC.transfer) && void 0 !== DC ? DC : void 0
        }
      }
      constructor(CC, DC) {
        var lC;
        if (this.eventBus = new vC, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = CC => {
            var DC;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const lC = pa();
            null === (DC = this.source) || void 0 === DC || DC.postMessage([aP.FRAME, Object.assign(Object.assign({}, CC), {
              nonce: lC
            })], this.sourceOrigin, this.getTransfer(CC));
            return new Promise(((CC, DC) => {
              this.pendingCommands.set(lC, {
                resolve: CC,
                reject: DC
              })
            }))
          }, this.commands = (lC = this.sendCommand, {
            authenticate: ra(lC),
            authorize: ya(lC),
            captureLog: ia(lC),
            encourageHardwareAcceleration: Xa(lC),
            getChannel: Ma(lC),
            getChannelPermissions: xa(lC),
            getEntitlements: Ra(lC),
            getPlatformBehaviors: na(lC),
            getSkus: Ea(lC),
            openExternalLink: wa(lC),
            openInviteDialog: ua(lC),
            openShareMomentDialog: ja(lC),
            setActivity: Sa(lC),
            setConfig: Ba(lC),
            setOrientationLockState: Za(lC),
            startPurchase: Ua(lC),
            userSettingsGetLocale: Ta(lC),
            initiateImageUpload: da(lC),
            getInstanceConnectedParticipants: Ia(lC)
          }), this.handleMessage = CC => {
            if (!PP.has(CC.origin)) return;
            const DC = CC.data;
            if (!Array.isArray(DC)) return;
            const [lC, oC] = DC;
            switch (lC) {
              case aP.HELLO:
                return;
              case aP.CLOSE:
                return this.handleClose(oC);
              case aP.HANDSHAKE:
                return this.handleHandshake();
              case aP.FRAME:
                return this.handleFrame(oC);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = CC, this.configuration = null !== DC && void 0 !== DC ? DC : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = Il.DESKTOP, this.guildId = null, void(this.channelId = null);
        const oC = new URLSearchParams(this._getSearch()),
          aC = oC.get("frame_id");
        if (!aC) throw new Error("frame_id query param is not defined");
        this.frameId = aC;
        const PC = oC.get("instance_id");
        if (!PC) throw new Error("instance_id query param is not defined");
        this.instanceId = PC;
        const AC = oC.get("platform");
        if (!AC) throw new Error("platform query param is not defined");
        if (AC !== Il.DESKTOP && AC !== Il.MOBILE) throw new Error(`Invalid query param "platform" of "${AC}". Valid values are "${Il.DESKTOP}" or "${Il.MOBILE}"`);
        this.platform = AC, this.guildId = oC.get("guild_id"), this.channelId = oC.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var CC;
          return [null !== (CC = window.parent.opener) && void 0 !== CC ? CC : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(CC, DC) {
        var lC;
        window.removeEventListener("message", this.handleMessage);
        const oC = pa();
        null === (lC = this.source) || void 0 === lC || lC.postMessage([aP.CLOSE, {
          code: CC,
          message: DC,
          nonce: oC
        }], this.sourceOrigin)
      }
      async subscribe(CC, DC) {
        for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
        const [PC] = oC, AC = this.eventBus.listenerCount(CC), KC = this.eventBus.on(CC, DC);
        return Object.values(eo).includes(CC) && CC !== eo.READY && 0 === AC && await this.sendCommand({
          cmd: gl.SUBSCRIBE,
          args: PC,
          evt: CC
        }), KC
      }
      async unsubscribe(CC, DC) {
        for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
        const [PC] = oC;
        return CC !== eo.READY && 1 === this.eventBus.listenerCount(CC) && await this.sendCommand({
          cmd: gl.UNSUBSCRIBE,
          evt: CC,
          args: PC
        }), this.eventBus.off(CC, DC)
      }
      async ready() {
        this.isReady || await new Promise((CC => {
          this.eventBus.once(eo.READY, CC)
        }))
      }
      handshake() {
        var CC;
        null === (CC = this.source) || void 0 === CC || CC.postMessage([aP.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(eo.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const CC = (CC, DC) => {
          this.commands.captureLog({
            level: CC,
            message: DC
          })
        };
        oP.forEach((DC => {
          ! function(CC, DC, lC) {
            const oC = CC[DC],
              aC = CC;
            oC && (CC[DC] = function() {
              const CC = [].slice.call(arguments),
                PC = "" + CC.join(" ");
              lC(DC, PC), oC.apply(aC, CC)
            })
          }(console, DC, CC)
        }))
      }
      handleClose(CC) {
        ba.parse(CC)
      }
      handleHandshake() {}
      handleFrame(CC) {
        var DC, lC;
        let oC;
        try {
          oC = ha(CC)
        } catch (aC) {
          return console.error("Failed to parse", CC), void console.error(aC)
        }
        if ("DISPATCH" === oC.cmd) this.eventBus.emit(oC.evt, oC.data);
        else {
          if (oC.evt === Io) {
            if (null != oC.nonce) return null === (DC = this.pendingCommands.get(oC.nonce)) || void 0 === DC || DC.reject(oC.data), void this.pendingCommands.delete(oC.nonce);
            this.eventBus.emit("error", new lP(oC.data.code, oC.data.message))
          }
          if (null == oC.nonce) return void console.error("Missing nonce", CC);
          null === (lC = this.pendingCommands.get(oC.nonce)) || void 0 === lC || lC.resolve(oC), this.pendingCommands.delete(oC.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var KP, LP = 1e9,
      vP = !0,
      bP = "[DecimalError] ",
      cP = bP + "Invalid argument: ",
      hP = bP + "Exponent out of range: ",
      kP = Math.floor,
      QP = Math.pow,
      rP = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      yP = 1e7,
      iP = 9007199254740991,
      XP = kP(1286742750677284.5),
      RP = {};

    function EP(CC, DC) {
      var lC, oC, aC, PC, AC, KC, LC, vC, bC = CC.constructor,
        cC = bC.precision;
      if (!CC.s || !DC.s) return DC.s || (DC = new bC(CC)), vP ? UP(DC, cC) : DC;
      if (LC = CC.d, vC = DC.d, AC = CC.e, aC = DC.e, LC = LC.slice(), PC = AC - aC) {
        for (PC < 0 ? (oC = LC, PC = -PC, KC = vC.length) : (oC = vC, aC = AC, KC = LC.length), PC > (KC = (AC = Math.ceil(cC / 7)) > KC ? AC + 1 : KC + 1) && (PC = KC, oC.length = 1), oC.reverse(); PC--;) oC.push(0);
        oC.reverse()
      }
      for ((KC = LC.length) - (PC = vC.length) < 0 && (PC = KC, oC = vC, vC = LC, LC = oC), lC = 0; PC;) lC = (LC[--PC] = LC[PC] + vC[PC] + lC) / yP | 0, LC[PC] %= yP;
      for (lC && (LC.unshift(lC), ++aC), KC = LC.length; 0 == LC[--KC];) LC.pop();
      return DC.d = LC, DC.e = aC, vP ? UP(DC, cC) : DC
    }

    function xP(CC, DC, lC) {
      if (CC !== ~~CC || CC < DC || CC > lC) throw Error(cP + CC)
    }

    function nP(CC) {
      var DC, lC, oC, aC = CC.length - 1,
        PC = "",
        AC = CC[0];
      if (aC > 0) {
        for (PC += AC, DC = 1; DC < aC; DC++)(lC = 7 - (oC = CC[DC] + "").length) && (PC += BP(lC)), PC += oC;
        (lC = 7 - (oC = (AC = CC[DC]) + "").length) && (PC += BP(lC))
      } else if (0 === AC) return "0";
      for (; AC % 10 === 0;) AC /= 10;
      return PC + AC
    }
    RP.absoluteValue = RP.abs = function() {
      var CC = new this.constructor(this);
      return CC.s && (CC.s = 1), CC
    }, RP.comparedTo = RP.cmp = function(CC) {
      var DC, lC, oC, aC, PC = this;
      if (CC = new PC.constructor(CC), PC.s !== CC.s) return PC.s || -CC.s;
      if (PC.e !== CC.e) return PC.e > CC.e ^ PC.s < 0 ? 1 : -1;
      for (DC = 0, lC = (oC = PC.d.length) < (aC = CC.d.length) ? oC : aC; DC < lC; ++DC)
        if (PC.d[DC] !== CC.d[DC]) return PC.d[DC] > CC.d[DC] ^ PC.s < 0 ? 1 : -1;
      return oC === aC ? 0 : oC > aC ^ PC.s < 0 ? 1 : -1
    }, RP.decimalPlaces = RP.dp = function() {
      var CC = this,
        DC = CC.d.length - 1,
        lC = 7 * (DC - CC.e);
      if (DC = CC.d[DC])
        for (; DC % 10 == 0; DC /= 10) lC--;
      return lC < 0 ? 0 : lC
    }, RP.dividedBy = RP.div = function(CC) {
      return wP(this, new this.constructor(CC))
    }, RP.dividedToIntegerBy = RP.idiv = function(CC) {
      var DC = this.constructor;
      return UP(wP(this, new DC(CC), 0, 1), DC.precision)
    }, RP.equals = RP.eq = function(CC) {
      return !this.cmp(CC)
    }, RP.exponent = function() {
      return jP(this)
    }, RP.greaterThan = RP.gt = function(CC) {
      return this.cmp(CC) > 0
    }, RP.greaterThanOrEqualTo = RP.gte = function(CC) {
      return this.cmp(CC) >= 0
    }, RP.isInteger = RP.isint = function() {
      return this.e > this.d.length - 2
    }, RP.isNegative = RP.isneg = function() {
      return this.s < 0
    }, RP.isPositive = RP.ispos = function() {
      return this.s > 0
    }, RP.isZero = function() {
      return 0 === this.s
    }, RP.lessThan = RP.lt = function(CC) {
      return this.cmp(CC) < 0
    }, RP.lessThanOrEqualTo = RP.lte = function(CC) {
      return this.cmp(CC) < 1
    }, RP.logarithm = RP.log = function(CC) {
      var DC, lC = this,
        oC = lC.constructor,
        aC = oC.precision,
        PC = aC + 5;
      if (void 0 === CC) CC = new oC(10);
      else if ((CC = new oC(CC)).s < 1 || CC.eq(KP)) throw Error(bP + "NaN");
      if (lC.s < 1) throw Error(bP + (lC.s ? "NaN" : "-Infinity"));
      return lC.eq(KP) ? new oC(0) : (vP = !1, DC = wP(sP(lC, PC), sP(CC, PC), PC), vP = !0, UP(DC, aC))
    }, RP.minus = RP.sub = function(CC) {
      var DC = this;
      return CC = new DC.constructor(CC), DC.s == CC.s ? TP(DC, CC) : EP(DC, (CC.s = -CC.s, CC))
    }, RP.modulo = RP.mod = function(CC) {
      var DC, lC = this,
        oC = lC.constructor,
        aC = oC.precision;
      if (!(CC = new oC(CC)).s) throw Error(bP + "NaN");
      return lC.s ? (vP = !1, DC = wP(lC, CC, 0, 1).times(CC), vP = !0, lC.minus(DC)) : UP(new oC(lC), aC)
    }, RP.naturalExponential = RP.exp = function() {
      return uP(this)
    }, RP.naturalLogarithm = RP.ln = function() {
      return sP(this)
    }, RP.negated = RP.neg = function() {
      var CC = new this.constructor(this);
      return CC.s = -CC.s || 0, CC
    }, RP.plus = RP.add = function(CC) {
      var DC = this;
      return CC = new DC.constructor(CC), DC.s == CC.s ? EP(DC, CC) : TP(DC, (CC.s = -CC.s, CC))
    }, RP.precision = RP.sd = function(CC) {
      var DC, lC, oC, aC = this;
      if (void 0 !== CC && CC !== !!CC && 1 !== CC && 0 !== CC) throw Error(cP + CC);
      if (DC = jP(aC) + 1, lC = 7 * (oC = aC.d.length - 1) + 1, oC = aC.d[oC]) {
        for (; oC % 10 == 0; oC /= 10) lC--;
        for (oC = aC.d[0]; oC >= 10; oC /= 10) lC++
      }
      return CC && DC > lC ? DC : lC
    }, RP.squareRoot = RP.sqrt = function() {
      var CC, DC, lC, oC, aC, PC, AC, KC = this,
        LC = KC.constructor;
      if (KC.s < 1) {
        if (!KC.s) return new LC(0);
        throw Error(bP + "NaN")
      }
      for (CC = jP(KC), vP = !1, 0 == (aC = Math.sqrt(+KC)) || aC == 1 / 0 ? (((DC = nP(KC.d)).length + CC) % 2 == 0 && (DC += "0"), aC = Math.sqrt(DC), CC = kP((CC + 1) / 2) - (CC < 0 || CC % 2), oC = new LC(DC = aC == 1 / 0 ? "1e" + CC : (DC = aC.toExponential()).slice(0, DC.indexOf("e") + 1) + CC)) : oC = new LC(aC.toString()), aC = AC = (lC = LC.precision) + 3;;)
        if (oC = (PC = oC).plus(wP(KC, PC, AC + 2)).times(.5), nP(PC.d).slice(0, AC) === (DC = nP(oC.d)).slice(0, AC)) {
          if (DC = DC.slice(AC - 3, AC + 1), aC == AC && "4999" == DC) {
            if (UP(PC, lC + 1, 0), PC.times(PC).eq(KC)) {
              oC = PC;
              break
            }
          } else if ("9999" != DC) break;
          AC += 4
        } return vP = !0, UP(oC, lC)
    }, RP.times = RP.mul = function(CC) {
      var DC, lC, oC, aC, PC, AC, KC, LC, vC, bC = this,
        cC = bC.constructor,
        hC = bC.d,
        kC = (CC = new cC(CC)).d;
      if (!bC.s || !CC.s) return new cC(0);
      for (CC.s *= bC.s, lC = bC.e + CC.e, (LC = hC.length) < (vC = kC.length) && (PC = hC, hC = kC, kC = PC, AC = LC, LC = vC, vC = AC), PC = [], oC = AC = LC + vC; oC--;) PC.push(0);
      for (oC = vC; --oC >= 0;) {
        for (DC = 0, aC = LC + oC; aC > oC;) KC = PC[aC] + kC[oC] * hC[aC - oC - 1] + DC, PC[aC--] = KC % yP | 0, DC = KC / yP | 0;
        PC[aC] = (PC[aC] + DC) % yP | 0
      }
      for (; !PC[--AC];) PC.pop();
      return DC ? ++lC : PC.shift(), CC.d = PC, CC.e = lC, vP ? UP(CC, cC.precision) : CC
    }, RP.toDecimalPlaces = RP.todp = function(CC, DC) {
      var lC = this,
        oC = lC.constructor;
      return lC = new oC(lC), void 0 === CC ? lC : (xP(CC, 0, LP), void 0 === DC ? DC = oC.rounding : xP(DC, 0, 8), UP(lC, CC + jP(lC) + 1, DC))
    }, RP.toExponential = function(CC, DC) {
      var lC, oC = this,
        aC = oC.constructor;
      return void 0 === CC ? lC = dP(oC, !0) : (xP(CC, 0, LP), void 0 === DC ? DC = aC.rounding : xP(DC, 0, 8), lC = dP(oC = UP(new aC(oC), CC + 1, DC), !0, CC + 1)), lC
    }, RP.toFixed = function(CC, DC) {
      var lC, oC, aC = this,
        PC = aC.constructor;
      return void 0 === CC ? dP(aC) : (xP(CC, 0, LP), void 0 === DC ? DC = PC.rounding : xP(DC, 0, 8), lC = dP((oC = UP(new PC(aC), CC + jP(aC) + 1, DC)).abs(), !1, CC + jP(oC) + 1), aC.isneg() && !aC.isZero() ? "-" + lC : lC)
    }, RP.toInteger = RP.toint = function() {
      var CC = this,
        DC = CC.constructor;
      return UP(new DC(CC), jP(CC) + 1, DC.rounding)
    }, RP.toNumber = function() {
      return +this
    }, RP.toPower = RP.pow = function(CC) {
      var DC, lC, oC, aC, PC, AC, KC = this,
        LC = KC.constructor,
        vC = +(CC = new LC(CC));
      if (!CC.s) return new LC(KP);
      if (!(KC = new LC(KC)).s) {
        if (CC.s < 1) throw Error(bP + "Infinity");
        return KC
      }
      if (KC.eq(KP)) return KC;
      if (oC = LC.precision, CC.eq(KP)) return UP(KC, oC);
      if (AC = (DC = CC.e) >= (lC = CC.d.length - 1), PC = KC.s, AC) {
        if ((lC = vC < 0 ? -vC : vC) <= iP) {
          for (aC = new LC(KP), DC = Math.ceil(oC / 7 + 4), vP = !1; lC % 2 && MP((aC = aC.times(KC)).d, DC), 0 !== (lC = kP(lC / 2));) MP((KC = KC.times(KC)).d, DC);
          return vP = !0, CC.s < 0 ? new LC(KP).div(aC) : UP(aC, oC)
        }
      } else if (PC < 0) throw Error(bP + "NaN");
      return PC = PC < 0 && 1 & CC.d[Math.max(DC, lC)] ? -1 : 1, KC.s = 1, vP = !1, aC = CC.times(sP(KC, oC + 12)), vP = !0, (aC = uP(aC)).s = PC, aC
    }, RP.toPrecision = function(CC, DC) {
      var lC, oC, aC = this,
        PC = aC.constructor;
      return void 0 === CC ? oC = dP(aC, (lC = jP(aC)) <= PC.toExpNeg || lC >= PC.toExpPos) : (xP(CC, 1, LP), void 0 === DC ? DC = PC.rounding : xP(DC, 0, 8), oC = dP(aC = UP(new PC(aC), CC, DC), CC <= (lC = jP(aC)) || lC <= PC.toExpNeg, CC)), oC
    }, RP.toSignificantDigits = RP.tosd = function(CC, DC) {
      var lC = this.constructor;
      return void 0 === CC ? (CC = lC.precision, DC = lC.rounding) : (xP(CC, 1, LP), void 0 === DC ? DC = lC.rounding : xP(DC, 0, 8)), UP(new lC(this), CC, DC)
    }, RP.toString = RP.valueOf = RP.val = RP.toJSON = RP[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var CC = this,
        DC = jP(CC),
        lC = CC.constructor;
      return dP(CC, DC <= lC.toExpNeg || DC >= lC.toExpPos)
    };
    var wP = function() {
      function CC(CC, DC) {
        var lC, oC = 0,
          aC = CC.length;
        for (CC = CC.slice(); aC--;) lC = CC[aC] * DC + oC, CC[aC] = lC % yP | 0, oC = lC / yP | 0;
        return oC && CC.unshift(oC), CC
      }

      function DC(CC, DC, lC, oC) {
        var aC, PC;
        if (lC != oC) PC = lC > oC ? 1 : -1;
        else
          for (aC = PC = 0; aC < lC; aC++)
            if (CC[aC] != DC[aC]) {
              PC = CC[aC] > DC[aC] ? 1 : -1;
              break
            } return PC
      }

      function lC(CC, DC, lC) {
        for (var oC = 0; lC--;) CC[lC] -= oC, oC = CC[lC] < DC[lC] ? 1 : 0, CC[lC] = oC * yP + CC[lC] - DC[lC];
        for (; !CC[0] && CC.length > 1;) CC.shift()
      }
      return function(oC, aC, PC, AC) {
        var KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC = oC.constructor,
          SC = oC.s == aC.s ? 1 : -1,
          BC = oC.d,
          sC = aC.d;
        if (!oC.s) return new jC(oC);
        if (!aC.s) throw Error(bP + "Division by zero");
        for (LC = oC.e - aC.e, wC = sC.length, xC = BC.length, QC = (kC = new jC(SC)).d = [], vC = 0; sC[vC] == (BC[vC] || 0);) ++vC;
        if (sC[vC] > (BC[vC] || 0) && --LC, (XC = null == PC ? PC = jC.precision : AC ? PC + (jP(oC) - jP(aC)) + 1 : PC) < 0) return new jC(0);
        if (XC = XC / 7 + 2 | 0, vC = 0, 1 == wC)
          for (bC = 0, sC = sC[0], XC++;
            (vC < xC || bC) && XC--; vC++) RC = bC * yP + (BC[vC] || 0), QC[vC] = RC / sC | 0, bC = RC % sC | 0;
        else {
          for ((bC = yP / (sC[0] + 1) | 0) > 1 && (sC = CC(sC, bC), BC = CC(BC, bC), wC = sC.length, xC = BC.length), EC = wC, yC = (rC = BC.slice(0, wC)).length; yC < wC;) rC[yC++] = 0;
          (uC = sC.slice()).unshift(0), nC = sC[0], sC[1] >= yP / 2 && ++nC;
          do {
            bC = 0, (KC = DC(sC, rC, wC, yC)) < 0 ? (iC = rC[0], wC != yC && (iC = iC * yP + (rC[1] || 0)), (bC = iC / nC | 0) > 1 ? (bC >= yP && (bC = yP - 1), 1 == (KC = DC(cC = CC(sC, bC), rC, hC = cC.length, yC = rC.length)) && (bC--, lC(cC, wC < hC ? uC : sC, hC))) : (0 == bC && (KC = bC = 1), cC = sC.slice()), (hC = cC.length) < yC && cC.unshift(0), lC(rC, cC, yC), -1 == KC && (KC = DC(sC, rC, wC, yC = rC.length)) < 1 && (bC++, lC(rC, wC < yC ? uC : sC, yC)), yC = rC.length) : 0 === KC && (bC++, rC = [0]), QC[vC++] = bC, KC && rC[0] ? rC[yC++] = BC[EC] || 0 : (rC = [BC[EC]], yC = 1)
          } while ((EC++ < xC || void 0 !== rC[0]) && XC--)
        }
        return QC[0] || QC.shift(), kC.e = LC, UP(kC, AC ? PC + jP(kC) + 1 : PC)
      }
    }();

    function uP(CC, DC) {
      var lC, oC, aC, PC, AC, KC = 0,
        LC = 0,
        vC = CC.constructor,
        bC = vC.precision;
      if (jP(CC) > 16) throw Error(hP + jP(CC));
      if (!CC.s) return new vC(KP);
      for (null == DC ? (vP = !1, AC = bC) : AC = DC, PC = new vC(.03125); CC.abs().gte(.1);) CC = CC.times(PC), LC += 5;
      for (AC += Math.log(QP(2, LC)) / Math.LN10 * 2 + 5 | 0, lC = oC = aC = new vC(KP), vC.precision = AC;;) {
        if (oC = UP(oC.times(CC), AC), lC = lC.times(++KC), nP((PC = aC.plus(wP(oC, lC, AC))).d).slice(0, AC) === nP(aC.d).slice(0, AC)) {
          for (; LC--;) aC = UP(aC.times(aC), AC);
          return vC.precision = bC, null == DC ? (vP = !0, UP(aC, bC)) : aC
        }
        aC = PC
      }
    }

    function jP(CC) {
      for (var DC = 7 * CC.e, lC = CC.d[0]; lC >= 10; lC /= 10) DC++;
      return DC
    }

    function SP(CC, DC, lC) {
      if (DC > CC.LN10.sd()) throw vP = !0, lC && (CC.precision = lC), Error(bP + "LN10 precision limit exceeded");
      return UP(new CC(CC.LN10), DC)
    }

    function BP(CC) {
      for (var DC = ""; CC--;) DC += "0";
      return DC
    }

    function sP(CC, DC) {
      var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC = 1,
        hC = CC,
        kC = hC.d,
        QC = hC.constructor,
        rC = QC.precision;
      if (hC.s < 1) throw Error(bP + (hC.s ? "NaN" : "-Infinity"));
      if (hC.eq(KP)) return new QC(0);
      if (null == DC ? (vP = !1, vC = rC) : vC = DC, hC.eq(10)) return null == DC && (vP = !0), SP(QC, vC);
      if (vC += 10, QC.precision = vC, oC = (lC = nP(kC)).charAt(0), PC = jP(hC), !(Math.abs(PC) < 15e14)) return LC = SP(QC, vC + 2, rC).times(PC + ""), hC = sP(new QC(oC + "." + lC.slice(1)), vC - 10).plus(LC), QC.precision = rC, null == DC ? (vP = !0, UP(hC, rC)) : hC;
      for (; oC < 7 && 1 != oC || 1 == oC && lC.charAt(1) > 3;) oC = (lC = nP((hC = hC.times(CC)).d)).charAt(0), cC++;
      for (PC = jP(hC), oC > 1 ? (hC = new QC("0." + lC), PC++) : hC = new QC(oC + "." + lC.slice(1)), KC = AC = hC = wP(hC.minus(KP), hC.plus(KP), vC), bC = UP(hC.times(hC), vC), aC = 3;;) {
        if (AC = UP(AC.times(bC), vC), nP((LC = KC.plus(wP(AC, new QC(aC), vC))).d).slice(0, vC) === nP(KC.d).slice(0, vC)) return KC = KC.times(2), 0 !== PC && (KC = KC.plus(SP(QC, vC + 2, rC).times(PC + ""))), KC = wP(KC, new QC(cC), vC), QC.precision = rC, null == DC ? (vP = !0, UP(KC, rC)) : KC;
        KC = LC, aC += 2
      }
    }

    function ZP(CC, DC) {
      var lC, oC, aC;
      for ((lC = DC.indexOf(".")) > -1 && (DC = DC.replace(".", "")), (oC = DC.search(/e/i)) > 0 ? (lC < 0 && (lC = oC), lC += +DC.slice(oC + 1), DC = DC.substring(0, oC)) : lC < 0 && (lC = DC.length), oC = 0; 48 === DC.charCodeAt(oC);) ++oC;
      for (aC = DC.length; 48 === DC.charCodeAt(aC - 1);) --aC;
      if (DC = DC.slice(oC, aC)) {
        if (aC -= oC, lC = lC - oC - 1, CC.e = kP(lC / 7), CC.d = [], oC = (lC + 1) % 7, lC < 0 && (oC += 7), oC < aC) {
          for (oC && CC.d.push(+DC.slice(0, oC)), aC -= 7; oC < aC;) CC.d.push(+DC.slice(oC, oC += 7));
          oC = 7 - (DC = DC.slice(oC)).length
        } else oC -= aC;
        for (; oC--;) DC += "0";
        if (CC.d.push(+DC), vP && (CC.e > XP || CC.e < -XP)) throw Error(hP + lC)
      } else CC.s = 0, CC.e = 0, CC.d = [0];
      return CC
    }

    function UP(CC, DC, lC) {
      var oC, aC, PC, AC, KC, LC, vC, bC, cC = CC.d;
      for (AC = 1, PC = cC[0]; PC >= 10; PC /= 10) AC++;
      if ((oC = DC - AC) < 0) oC += 7, aC = DC, vC = cC[bC = 0];
      else {
        if ((bC = Math.ceil((oC + 1) / 7)) >= (PC = cC.length)) return CC;
        for (vC = PC = cC[bC], AC = 1; PC >= 10; PC /= 10) AC++;
        aC = (oC %= 7) - 7 + AC
      }
      if (void 0 !== lC && (KC = vC / (PC = QP(10, AC - aC - 1)) % 10 | 0, LC = DC < 0 || void 0 !== cC[bC + 1] || vC % PC, LC = lC < 4 ? (KC || LC) && (0 == lC || lC == (CC.s < 0 ? 3 : 2)) : KC > 5 || 5 == KC && (4 == lC || LC || 6 == lC && (oC > 0 ? aC > 0 ? vC / QP(10, AC - aC) : 0 : cC[bC - 1]) % 10 & 1 || lC == (CC.s < 0 ? 8 : 7))), DC < 1 || !cC[0]) return LC ? (PC = jP(CC), cC.length = 1, DC = DC - PC - 1, cC[0] = QP(10, (7 - DC % 7) % 7), CC.e = kP(-DC / 7) || 0) : (cC.length = 1, cC[0] = CC.e = CC.s = 0), CC;
      if (0 == oC ? (cC.length = bC, PC = 1, bC--) : (cC.length = bC + 1, PC = QP(10, 7 - oC), cC[bC] = aC > 0 ? (vC / QP(10, AC - aC) % QP(10, aC) | 0) * PC : 0), LC)
        for (;;) {
          if (0 == bC) {
            (cC[0] += PC) == yP && (cC[0] = 1, ++CC.e);
            break
          }
          if (cC[bC] += PC, cC[bC] != yP) break;
          cC[bC--] = 0, PC = 1
        }
      for (oC = cC.length; 0 === cC[--oC];) cC.pop();
      if (vP && (CC.e > XP || CC.e < -XP)) throw Error(hP + jP(CC));
      return CC
    }

    function TP(CC, DC) {
      var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC = CC.constructor,
        kC = hC.precision;
      if (!CC.s || !DC.s) return DC.s ? DC.s = -DC.s : DC = new hC(CC), vP ? UP(DC, kC) : DC;
      if (LC = CC.d, cC = DC.d, oC = DC.e, vC = CC.e, LC = LC.slice(), AC = vC - oC) {
        for ((bC = AC < 0) ? (lC = LC, AC = -AC, KC = cC.length) : (lC = cC, oC = vC, KC = LC.length), AC > (aC = Math.max(Math.ceil(kC / 7), KC) + 2) && (AC = aC, lC.length = 1), lC.reverse(), aC = AC; aC--;) lC.push(0);
        lC.reverse()
      } else {
        for ((bC = (aC = LC.length) < (KC = cC.length)) && (KC = aC), aC = 0; aC < KC; aC++)
          if (LC[aC] != cC[aC]) {
            bC = LC[aC] < cC[aC];
            break
          } AC = 0
      }
      for (bC && (lC = LC, LC = cC, cC = lC, DC.s = -DC.s), KC = LC.length, aC = cC.length - KC; aC > 0; --aC) LC[KC++] = 0;
      for (aC = cC.length; aC > AC;) {
        if (LC[--aC] < cC[aC]) {
          for (PC = aC; PC && 0 === LC[--PC];) LC[PC] = yP - 1;
          --LC[PC], LC[aC] += yP
        }
        LC[aC] -= cC[aC]
      }
      for (; 0 === LC[--KC];) LC.pop();
      for (; 0 === LC[0]; LC.shift()) --oC;
      return LC[0] ? (DC.d = LC, DC.e = oC, vP ? UP(DC, kC) : DC) : new hC(0)
    }

    function dP(CC, DC, lC) {
      var oC, aC = jP(CC),
        PC = nP(CC.d),
        AC = PC.length;
      return DC ? (lC && (oC = lC - AC) > 0 ? PC = PC.charAt(0) + "." + PC.slice(1) + BP(oC) : AC > 1 && (PC = PC.charAt(0) + "." + PC.slice(1)), PC = PC + (aC < 0 ? "e" : "e+") + aC) : aC < 0 ? (PC = "0." + BP(-aC - 1) + PC, lC && (oC = lC - AC) > 0 && (PC += BP(oC))) : aC >= AC ? (PC += BP(aC + 1 - AC), lC && (oC = lC - aC - 1) > 0 && (PC = PC + "." + BP(oC))) : ((oC = aC + 1) < AC && (PC = PC.slice(0, oC) + "." + PC.slice(oC)), lC && (oC = lC - AC) > 0 && (aC + 1 === AC && (PC += "."), PC += BP(oC))), CC.s < 0 ? "-" + PC : PC
    }

    function MP(CC, DC) {
      if (CC.length > DC) return CC.length = DC, !0
    }

    function IP(CC) {
      if (!CC || "object" !== typeof CC) throw Error(bP + "Object expected");
      var DC, lC, oC, aC = ["precision", 1, LP, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (DC = 0; DC < aC.length; DC += 3)
        if (void 0 !== (oC = CC[lC = aC[DC]])) {
          if (!(kP(oC) === oC && oC >= aC[DC + 1] && oC <= aC[DC + 2])) throw Error(cP + lC + ": " + oC);
          this[lC] = oC
        } if (void 0 !== (oC = CC[lC = "LN10"])) {
        if (oC != Math.LN10) throw Error(cP + lC + ": " + oC);
        this[lC] = new this(oC)
      }
      return this
    }
    var eP = function CC(DC) {
      var lC, oC, aC;

      function PC(CC) {
        var DC = this;
        if (!(DC instanceof PC)) return new PC(CC);
        if (DC.constructor = PC, CC instanceof PC) return DC.s = CC.s, DC.e = CC.e, void(DC.d = (CC = CC.d) ? CC.slice() : CC);
        if ("number" === typeof CC) {
          if (0 * CC !== 0) throw Error(cP + CC);
          if (CC > 0) DC.s = 1;
          else {
            if (!(CC < 0)) return DC.s = 0, DC.e = 0, void(DC.d = [0]);
            CC = -CC, DC.s = -1
          }
          return CC === ~~CC && CC < 1e7 ? (DC.e = 0, void(DC.d = [CC])) : ZP(DC, CC.toString())
        }
        if ("string" !== typeof CC) throw Error(cP + CC);
        if (45 === CC.charCodeAt(0) ? (CC = CC.slice(1), DC.s = -1) : DC.s = 1, !rP.test(CC)) throw Error(cP + CC);
        ZP(DC, CC)
      }
      if (PC.prototype = RP, PC.ROUND_UP = 0, PC.ROUND_DOWN = 1, PC.ROUND_CEIL = 2, PC.ROUND_FLOOR = 3, PC.ROUND_HALF_UP = 4, PC.ROUND_HALF_DOWN = 5, PC.ROUND_HALF_EVEN = 6, PC.ROUND_HALF_CEIL = 7, PC.ROUND_HALF_FLOOR = 8, PC.clone = CC, PC.config = PC.set = IP, void 0 === DC && (DC = {}), DC)
        for (aC = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], lC = 0; lC < aC.length;) DC.hasOwnProperty(oC = aC[lC++]) || (DC[oC] = this[oC]);
      return PC.config(DC), PC
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    KP = new eP(1);
    var qP;
    ! function(CC) {
      CC.AED = "aed", CC.AFN = "afn", CC.ALL = "all", CC.AMD = "amd", CC.ANG = "ang", CC.AOA = "aoa", CC.ARS = "ars", CC.AUD = "aud", CC.AWG = "awg", CC.AZN = "azn", CC.BAM = "bam", CC.BBD = "bbd", CC.BDT = "bdt", CC.BGN = "bgn", CC.BHD = "bhd", CC.BIF = "bif", CC.BMD = "bmd", CC.BND = "bnd", CC.BOB = "bob", CC.BOV = "bov", CC.BRL = "brl", CC.BSD = "bsd", CC.BTN = "btn", CC.BWP = "bwp", CC.BYN = "byn", CC.BYR = "byr", CC.BZD = "bzd", CC.CAD = "cad", CC.CDF = "cdf", CC.CHE = "che", CC.CHF = "chf", CC.CHW = "chw", CC.CLF = "clf", CC.CLP = "clp", CC.CNY = "cny", CC.COP = "cop", CC.COU = "cou", CC.CRC = "crc", CC.CUC = "cuc", CC.CUP = "cup", CC.CVE = "cve", CC.CZK = "czk", CC.DJF = "djf", CC.DKK = "dkk", CC.DOP = "dop", CC.DZD = "dzd", CC.EGP = "egp", CC.ERN = "ern", CC.ETB = "etb", CC.EUR = "eur", CC.FJD = "fjd", CC.FKP = "fkp", CC.GBP = "gbp", CC.GEL = "gel", CC.GHS = "ghs", CC.GIP = "gip", CC.GMD = "gmd", CC.GNF = "gnf", CC.GTQ = "gtq", CC.GYD = "gyd", CC.HKD = "hkd", CC.HNL = "hnl", CC.HRK = "hrk", CC.HTG = "htg", CC.HUF = "huf", CC.IDR = "idr", CC.ILS = "ils", CC.INR = "inr", CC.IQD = "iqd", CC.IRR = "irr", CC.ISK = "isk", CC.JMD = "jmd", CC.JOD = "jod", CC.JPY = "jpy", CC.KES = "kes", CC.KGS = "kgs", CC.KHR = "khr", CC.KMF = "kmf", CC.KPW = "kpw", CC.KRW = "krw", CC.KWD = "kwd", CC.KYD = "kyd", CC.KZT = "kzt", CC.LAK = "lak", CC.LBP = "lbp", CC.LKR = "lkr", CC.LRD = "lrd", CC.LSL = "lsl", CC.LTL = "ltl", CC.LVL = "lvl", CC.LYD = "lyd", CC.MAD = "mad", CC.MDL = "mdl", CC.MGA = "mga", CC.MKD = "mkd", CC.MMK = "mmk", CC.MNT = "mnt", CC.MOP = "mop", CC.MRO = "mro", CC.MUR = "mur", CC.MVR = "mvr", CC.MWK = "mwk", CC.MXN = "mxn", CC.MXV = "mxv", CC.MYR = "myr", CC.MZN = "mzn", CC.NAD = "nad", CC.NGN = "ngn", CC.NIO = "nio", CC.NOK = "nok", CC.NPR = "npr", CC.NZD = "nzd", CC.OMR = "omr", CC.PAB = "pab", CC.PEN = "pen", CC.PGK = "pgk", CC.PHP = "php", CC.PKR = "pkr", CC.PLN = "pln", CC.PYG = "pyg", CC.QAR = "qar", CC.RON = "ron", CC.RSD = "rsd", CC.RUB = "rub", CC.RWF = "rwf", CC.SAR = "sar", CC.SBD = "sbd", CC.SCR = "scr", CC.SDG = "sdg", CC.SEK = "sek", CC.SGD = "sgd", CC.SHP = "shp", CC.SLL = "sll", CC.SOS = "sos", CC.SRD = "srd", CC.SSP = "ssp", CC.STD = "std", CC.SVC = "svc", CC.SYP = "syp", CC.SZL = "szl", CC.THB = "thb", CC.TJS = "tjs", CC.TMT = "tmt", CC.TND = "tnd", CC.TOP = "top", CC.TRY = "try", CC.TTD = "ttd", CC.TWD = "twd", CC.TZS = "tzs", CC.UAH = "uah", CC.UGX = "ugx", CC.USD = "usd", CC.USN = "usn", CC.USS = "uss", CC.UYI = "uyi", CC.UYU = "uyu", CC.UZS = "uzs", CC.VEF = "vef", CC.VND = "vnd", CC.VUV = "vuv", CC.WST = "wst", CC.XAF = "xaf", CC.XAG = "xag", CC.XAU = "xau", CC.XBA = "xba", CC.XBB = "xbb", CC.XBC = "xbc", CC.XBD = "xbd", CC.XCD = "xcd", CC.XDR = "xdr", CC.XFU = "xfu", CC.XOF = "xof", CC.XPD = "xpd", CC.XPF = "xpf", CC.XPT = "xpt", CC.XSU = "xsu", CC.XTS = "xts", CC.XUA = "xua", CC.YER = "yer", CC.ZAR = "zar", CC.ZMW = "zmw", CC.ZWL = "zwl"
    }(qP || (qP = {}));
    qP.AED, qP.AFN, qP.ALL, qP.AMD, qP.ANG, qP.AOA, qP.ARS, qP.AUD, qP.AWG, qP.AZN, qP.BAM, qP.BBD, qP.BDT, qP.BGN, qP.BHD, qP.BIF, qP.BMD, qP.BND, qP.BOB, qP.BOV, qP.BRL, qP.BSD, qP.BTN, qP.BWP, qP.BYR, qP.BYN, qP.BZD, qP.CAD, qP.CDF, qP.CHE, qP.CHF, qP.CHW, qP.CLF, qP.CLP, qP.CNY, qP.COP, qP.COU, qP.CRC, qP.CUC, qP.CUP, qP.CVE, qP.CZK, qP.DJF, qP.DKK, qP.DOP, qP.DZD, qP.EGP, qP.ERN, qP.ETB, qP.EUR, qP.FJD, qP.FKP, qP.GBP, qP.GEL, qP.GHS, qP.GIP, qP.GMD, qP.GNF, qP.GTQ, qP.GYD, qP.HKD, qP.HNL, qP.HRK, qP.HTG, qP.HUF, qP.IDR, qP.ILS, qP.INR, qP.IQD, qP.IRR, qP.ISK, qP.JMD, qP.JOD, qP.JPY, qP.KES, qP.KGS, qP.KHR, qP.KMF, qP.KPW, qP.KRW, qP.KWD, qP.KYD, qP.KZT, qP.LAK, qP.LBP, qP.LKR, qP.LRD, qP.LSL, qP.LTL, qP.LVL, qP.LYD, qP.MAD, qP.MDL, qP.MGA, qP.MKD, qP.MMK, qP.MNT, qP.MOP, qP.MRO, qP.MUR, qP.MVR, qP.MWK, qP.MXN, qP.MXV, qP.MYR, qP.MZN, qP.NAD, qP.NGN, qP.NIO, qP.NOK, qP.NPR, qP.NZD, qP.OMR, qP.PAB, qP.PEN, qP.PGK, qP.PHP, qP.PKR, qP.PLN, qP.PYG, qP.QAR, qP.RON, qP.RSD, qP.RUB, qP.RWF, qP.SAR, qP.SBD, qP.SCR, qP.SDG, qP.SEK, qP.SGD, qP.SHP, qP.SLL, qP.SOS, qP.SRD, qP.SSP, qP.STD, qP.SVC, qP.SYP, qP.SZL, qP.THB, qP.TJS, qP.TMT, qP.TND, qP.TOP, qP.TRY, qP.TTD, qP.TWD, qP.TZS, qP.UAH, qP.UGX, qP.USD, qP.USN, qP.USS, qP.UYI, qP.UYU, qP.UZS, qP.VEF, qP.VND, qP.VUV, qP.WST, qP.XAF, qP.XAG, qP.XAU, qP.XBA, qP.XBB, qP.XBC, qP.XBD, qP.XCD, qP.XDR, qP.XFU, qP.XOF, qP.XPD, qP.XPF, qP.XPT, qP.XSU, qP.XTS, qP.XUA, qP.YER, qP.ZAR, qP.ZMW, qP.ZWL;
    var tP = {
      exports: {}
    };
    ! function(CC, DC) {
      var lC = "__lodash_hash_undefined__",
        oC = 9007199254740991,
        PC = "[object Arguments]",
        AC = "[object Array]",
        KC = "[object Boolean]",
        LC = "[object Date]",
        vC = "[object Error]",
        bC = "[object Function]",
        cC = "[object Map]",
        hC = "[object Number]",
        kC = "[object Object]",
        QC = "[object Promise]",
        rC = "[object RegExp]",
        yC = "[object Set]",
        iC = "[object String]",
        XC = "[object Symbol]",
        RC = "[object WeakMap]",
        EC = "[object ArrayBuffer]",
        xC = "[object DataView]",
        nC = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        wC = /^\w*$/,
        uC = /^\./,
        jC = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        SC = /\\(\\)?/g,
        BC = /^\[object .+?Constructor\]$/,
        sC = /^(?:0|[1-9]\d*)$/,
        ZC = {};
      ZC["[object Float32Array]"] = ZC["[object Float64Array]"] = ZC["[object Int8Array]"] = ZC["[object Int16Array]"] = ZC["[object Int32Array]"] = ZC["[object Uint8Array]"] = ZC["[object Uint8ClampedArray]"] = ZC["[object Uint16Array]"] = ZC["[object Uint32Array]"] = !0, ZC[PC] = ZC[AC] = ZC[EC] = ZC[KC] = ZC[xC] = ZC[LC] = ZC[vC] = ZC[bC] = ZC[cC] = ZC[hC] = ZC[kC] = ZC[rC] = ZC[yC] = ZC[iC] = ZC[RC] = !1;
      var UC = "object" == typeof aC && aC && aC.Object === Object && aC,
        TC = "object" == typeof self && self && self.Object === Object && self,
        dC = UC || TC || Function("return this")(),
        MC = DC && !DC.nodeType && DC,
        IC = MC && CC && !CC.nodeType && CC,
        eC = IC && IC.exports === MC && UC.process,
        qC = function() {
          try {
            return eC && eC.binding("util")
          } catch (CC) {}
        }(),
        tC = qC && qC.isTypedArray;

      function FC(CC, DC) {
        for (var lC = -1, oC = CC ? CC.length : 0; ++lC < oC && !1 !== DC(CC[lC], lC, CC););
        return CC
      }

      function JC(CC, DC) {
        for (var lC = -1, oC = CC ? CC.length : 0; ++lC < oC;)
          if (DC(CC[lC], lC, CC)) return !0;
        return !1
      }

      function OC(CC) {
        var DC = !1;
        if (null != CC && "function" != typeof CC.toString) try {
          DC = !!(CC + "")
        } catch (lC) {}
        return DC
      }

      function VC(CC) {
        var DC = -1,
          lC = Array(CC.size);
        return CC.forEach((function(CC, oC) {
          lC[++DC] = [oC, CC]
        })), lC
      }

      function HC(CC, DC) {
        return function(lC) {
          return CC(DC(lC))
        }
      }

      function WC(CC) {
        var DC = -1,
          lC = Array(CC.size);
        return CC.forEach((function(CC) {
          lC[++DC] = CC
        })), lC
      }
      var mC = Array.prototype,
        fC = Function.prototype,
        GC = Object.prototype,
        gC = dC["__core-js_shared__"],
        zC = function() {
          var CC = /[^.]+$/.exec(gC && gC.keys && gC.keys.IE_PROTO || "");
          return CC ? "Symbol(src)_1." + CC : ""
        }(),
        YC = fC.toString,
        NC = GC.hasOwnProperty,
        pC = GC.toString,
        CD = RegExp("^" + YC.call(NC).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        DD = dC.Symbol,
        lD = dC.Uint8Array,
        oD = HC(Object.getPrototypeOf, Object),
        aD = Object.create,
        PD = GC.propertyIsEnumerable,
        AD = mC.splice,
        KD = HC(Object.keys, Object),
        LD = VD(dC, "DataView"),
        vD = VD(dC, "Map"),
        bD = VD(dC, "Promise"),
        cD = VD(dC, "Set"),
        hD = VD(dC, "WeakMap"),
        kD = VD(Object, "create"),
        QD = YD(LD),
        rD = YD(vD),
        yD = YD(bD),
        iD = YD(cD),
        XD = YD(hD),
        RD = DD ? DD.prototype : void 0,
        ED = RD ? RD.valueOf : void 0,
        xD = RD ? RD.toString : void 0;

      function nD(CC) {
        var DC = -1,
          lC = CC ? CC.length : 0;
        for (this.clear(); ++DC < lC;) {
          var oC = CC[DC];
          this.set(oC[0], oC[1])
        }
      }

      function wD(CC) {
        var DC = -1,
          lC = CC ? CC.length : 0;
        for (this.clear(); ++DC < lC;) {
          var oC = CC[DC];
          this.set(oC[0], oC[1])
        }
      }

      function uD(CC) {
        var DC = -1,
          lC = CC ? CC.length : 0;
        for (this.clear(); ++DC < lC;) {
          var oC = CC[DC];
          this.set(oC[0], oC[1])
        }
      }

      function jD(CC) {
        var DC = -1,
          lC = CC ? CC.length : 0;
        for (this.__data__ = new uD; ++DC < lC;) this.add(CC[DC])
      }

      function SD(CC) {
        this.__data__ = new wD(CC)
      }

      function BD(CC, DC) {
        var lC = Dl(CC) || Cl(CC) ? function(CC, DC) {
            for (var lC = -1, oC = Array(CC); ++lC < CC;) oC[lC] = DC(lC);
            return oC
          }(CC.length, String) : [],
          oC = lC.length,
          aC = !!oC;
        for (var PC in CC) !DC && !NC.call(CC, PC) || aC && ("length" == PC || WD(PC, oC)) || lC.push(PC);
        return lC
      }

      function sD(CC, DC) {
        for (var lC = CC.length; lC--;)
          if (pD(CC[lC][0], DC)) return lC;
        return -1
      }
      nD.prototype.clear = function() {
        this.__data__ = kD ? kD(null) : {}
      }, nD.prototype.delete = function(CC) {
        return this.has(CC) && delete this.__data__[CC]
      }, nD.prototype.get = function(CC) {
        var DC = this.__data__;
        if (kD) {
          var oC = DC[CC];
          return oC === lC ? void 0 : oC
        }
        return NC.call(DC, CC) ? DC[CC] : void 0
      }, nD.prototype.has = function(CC) {
        var DC = this.__data__;
        return kD ? void 0 !== DC[CC] : NC.call(DC, CC)
      }, nD.prototype.set = function(CC, DC) {
        return this.__data__[CC] = kD && void 0 === DC ? lC : DC, this
      }, wD.prototype.clear = function() {
        this.__data__ = []
      }, wD.prototype.delete = function(CC) {
        var DC = this.__data__,
          lC = sD(DC, CC);
        return !(lC < 0) && (lC == DC.length - 1 ? DC.pop() : AD.call(DC, lC, 1), !0)
      }, wD.prototype.get = function(CC) {
        var DC = this.__data__,
          lC = sD(DC, CC);
        return lC < 0 ? void 0 : DC[lC][1]
      }, wD.prototype.has = function(CC) {
        return sD(this.__data__, CC) > -1
      }, wD.prototype.set = function(CC, DC) {
        var lC = this.__data__,
          oC = sD(lC, CC);
        return oC < 0 ? lC.push([CC, DC]) : lC[oC][1] = DC, this
      }, uD.prototype.clear = function() {
        this.__data__ = {
          hash: new nD,
          map: new(vD || wD),
          string: new nD
        }
      }, uD.prototype.delete = function(CC) {
        return OD(this, CC).delete(CC)
      }, uD.prototype.get = function(CC) {
        return OD(this, CC).get(CC)
      }, uD.prototype.has = function(CC) {
        return OD(this, CC).has(CC)
      }, uD.prototype.set = function(CC, DC) {
        return OD(this, CC).set(CC, DC), this
      }, jD.prototype.add = jD.prototype.push = function(CC) {
        return this.__data__.set(CC, lC), this
      }, jD.prototype.has = function(CC) {
        return this.__data__.has(CC)
      }, SD.prototype.clear = function() {
        this.__data__ = new wD
      }, SD.prototype.delete = function(CC) {
        return this.__data__.delete(CC)
      }, SD.prototype.get = function(CC) {
        return this.__data__.get(CC)
      }, SD.prototype.has = function(CC) {
        return this.__data__.has(CC)
      }, SD.prototype.set = function(CC, DC) {
        var lC = this.__data__;
        if (lC instanceof wD) {
          var oC = lC.__data__;
          if (!vD || oC.length < 199) return oC.push([CC, DC]), this;
          lC = this.__data__ = new uD(oC)
        }
        return lC.set(CC, DC), this
      };
      var ZD, UD = function(CC, DC, lC) {
        for (var oC = -1, aC = Object(CC), PC = lC(CC), AC = PC.length; AC--;) {
          var KC = PC[ZD ? AC : ++oC];
          if (!1 === DC(aC[KC], KC, aC)) break
        }
        return CC
      };

      function TD(CC, DC) {
        return CC && UD(CC, DC, bl)
      }

      function dD(CC, DC) {
        for (var lC = 0, oC = (DC = mD(DC, CC) ? [DC] : FD(DC)).length; null != CC && lC < oC;) CC = CC[zD(DC[lC++])];
        return lC && lC == oC ? CC : void 0
      }

      function MD(CC, DC) {
        return null != CC && DC in Object(CC)
      }

      function ID(CC, DC, lC, oC, aC) {
        return CC === DC || (null == CC || null == DC || !Pl(CC) && !Al(DC) ? CC !== CC && DC !== DC : function(CC, DC, lC, oC, aC, bC) {
          var QC = Dl(CC),
            RC = Dl(DC),
            nC = AC,
            wC = AC;
          QC || (nC = (nC = HD(CC)) == PC ? kC : nC);
          RC || (wC = (wC = HD(DC)) == PC ? kC : wC);
          var uC = nC == kC && !OC(CC),
            jC = wC == kC && !OC(DC),
            SC = nC == wC;
          if (SC && !uC) return bC || (bC = new SD), QC || vl(CC) ? JD(CC, DC, lC, oC, aC, bC) : function(CC, DC, lC, oC, aC, PC, AC) {
            switch (lC) {
              case xC:
                if (CC.byteLength != DC.byteLength || CC.byteOffset != DC.byteOffset) return !1;
                CC = CC.buffer, DC = DC.buffer;
              case EC:
                return !(CC.byteLength != DC.byteLength || !oC(new lD(CC), new lD(DC)));
              case KC:
              case LC:
              case hC:
                return pD(+CC, +DC);
              case vC:
                return CC.name == DC.name && CC.message == DC.message;
              case rC:
              case iC:
                return CC == DC + "";
              case cC:
                var bC = VC;
              case yC:
                var kC = 2 & PC;
                if (bC || (bC = WC), CC.size != DC.size && !kC) return !1;
                var QC = AC.get(CC);
                if (QC) return QC == DC;
                PC |= 1, AC.set(CC, DC);
                var RC = JD(bC(CC), bC(DC), oC, aC, PC, AC);
                return AC.delete(CC), RC;
              case XC:
                if (ED) return ED.call(CC) == ED.call(DC)
            }
            return !1
          }(CC, DC, nC, lC, oC, aC, bC);
          if (!(2 & aC)) {
            var BC = uC && NC.call(CC, "__wrapped__"),
              sC = jC && NC.call(DC, "__wrapped__");
            if (BC || sC) {
              var ZC = BC ? CC.value() : CC,
                UC = sC ? DC.value() : DC;
              return bC || (bC = new SD), lC(ZC, UC, oC, aC, bC)
            }
          }
          if (!SC) return !1;
          return bC || (bC = new SD),
            function(CC, DC, lC, oC, aC, PC) {
              var AC = 2 & aC,
                KC = bl(CC),
                LC = KC.length,
                vC = bl(DC),
                bC = vC.length;
              if (LC != bC && !AC) return !1;
              var cC = LC;
              for (; cC--;) {
                var hC = KC[cC];
                if (!(AC ? hC in DC : NC.call(DC, hC))) return !1
              }
              var kC = PC.get(CC);
              if (kC && PC.get(DC)) return kC == DC;
              var QC = !0;
              PC.set(CC, DC), PC.set(DC, CC);
              var rC = AC;
              for (; ++cC < LC;) {
                var yC = CC[hC = KC[cC]],
                  iC = DC[hC];
                if (oC) var XC = AC ? oC(iC, yC, hC, DC, CC, PC) : oC(yC, iC, hC, CC, DC, PC);
                if (!(void 0 === XC ? yC === iC || lC(yC, iC, oC, aC, PC) : XC)) {
                  QC = !1;
                  break
                }
                rC || (rC = "constructor" == hC)
              }
              if (QC && !rC) {
                var RC = CC.constructor,
                  EC = DC.constructor;
                RC == EC || !("constructor" in CC) || !("constructor" in DC) || "function" == typeof RC && RC instanceof RC && "function" == typeof EC && EC instanceof EC || (QC = !1)
              }
              return PC.delete(CC), PC.delete(DC), QC
            }(CC, DC, lC, oC, aC, bC)
        }(CC, DC, ID, lC, oC, aC))
      }

      function eD(CC) {
        return !(!Pl(CC) || (DC = CC, zC && zC in DC)) && (ol(CC) || OC(CC) ? CD : BC).test(YD(CC));
        var DC
      }

      function qD(CC) {
        return "function" == typeof CC ? CC : null == CC ? cl : "object" == typeof CC ? Dl(CC) ? function(CC, DC) {
          if (mD(CC) && fD(DC)) return GD(zD(CC), DC);
          return function(lC) {
            var oC = function(CC, DC, lC) {
              var oC = null == CC ? void 0 : dD(CC, DC);
              return void 0 === oC ? lC : oC
            }(lC, CC);
            return void 0 === oC && oC === DC ? function(CC, DC) {
              return null != CC && function(CC, DC, lC) {
                DC = mD(DC, CC) ? [DC] : FD(DC);
                var oC, aC = -1,
                  PC = DC.length;
                for (; ++aC < PC;) {
                  var AC = zD(DC[aC]);
                  if (!(oC = null != CC && lC(CC, AC))) break;
                  CC = CC[AC]
                }
                if (oC) return oC;
                PC = CC ? CC.length : 0;
                return !!PC && al(PC) && WD(AC, PC) && (Dl(CC) || Cl(CC))
              }(CC, DC, MD)
            }(lC, CC) : ID(DC, oC, void 0, 3)
          }
        }(CC[0], CC[1]) : function(CC) {
          var DC = function(CC) {
            var DC = bl(CC),
              lC = DC.length;
            for (; lC--;) {
              var oC = DC[lC],
                aC = CC[oC];
              DC[lC] = [oC, aC, fD(aC)]
            }
            return DC
          }(CC);
          if (1 == DC.length && DC[0][2]) return GD(DC[0][0], DC[0][1]);
          return function(lC) {
            return lC === CC || function(CC, DC, lC, oC) {
              var aC = lC.length,
                PC = aC,
                AC = !oC;
              if (null == CC) return !PC;
              for (CC = Object(CC); aC--;) {
                var KC = lC[aC];
                if (AC && KC[2] ? KC[1] !== CC[KC[0]] : !(KC[0] in CC)) return !1
              }
              for (; ++aC < PC;) {
                var LC = (KC = lC[aC])[0],
                  vC = CC[LC],
                  bC = KC[1];
                if (AC && KC[2]) {
                  if (void 0 === vC && !(LC in CC)) return !1
                } else {
                  var cC = new SD;
                  if (oC) var hC = oC(vC, bC, LC, CC, DC, cC);
                  if (!(void 0 === hC ? ID(bC, vC, oC, 3, cC) : hC)) return !1
                }
              }
              return !0
            }(lC, CC, DC)
          }
        }(CC) : function(CC) {
          return mD(CC) ? (DC = zD(CC), function(CC) {
            return null == CC ? void 0 : CC[DC]
          }) : function(CC) {
            return function(DC) {
              return dD(DC, CC)
            }
          }(CC);
          var DC
        }(CC)
      }

      function tD(CC) {
        if (! function(CC) {
            var DC = CC && CC.constructor,
              lC = "function" == typeof DC && DC.prototype || GC;
            return CC === lC
          }(CC)) return KD(CC);
        var DC = [];
        for (var lC in Object(CC)) NC.call(CC, lC) && "constructor" != lC && DC.push(lC);
        return DC
      }

      function FD(CC) {
        return Dl(CC) ? CC : gD(CC)
      }

      function JD(CC, DC, lC, oC, aC, PC) {
        var AC = 2 & aC,
          KC = CC.length,
          LC = DC.length;
        if (KC != LC && !(AC && LC > KC)) return !1;
        var vC = PC.get(CC);
        if (vC && PC.get(DC)) return vC == DC;
        var bC = -1,
          cC = !0,
          hC = 1 & aC ? new jD : void 0;
        for (PC.set(CC, DC), PC.set(DC, CC); ++bC < KC;) {
          var kC = CC[bC],
            QC = DC[bC];
          if (oC) var rC = AC ? oC(QC, kC, bC, DC, CC, PC) : oC(kC, QC, bC, CC, DC, PC);
          if (void 0 !== rC) {
            if (rC) continue;
            cC = !1;
            break
          }
          if (hC) {
            if (!JC(DC, (function(CC, DC) {
                if (!hC.has(DC) && (kC === CC || lC(kC, CC, oC, aC, PC))) return hC.add(DC)
              }))) {
              cC = !1;
              break
            }
          } else if (kC !== QC && !lC(kC, QC, oC, aC, PC)) {
            cC = !1;
            break
          }
        }
        return PC.delete(CC), PC.delete(DC), cC
      }

      function OD(CC, DC) {
        var lC = CC.__data__;
        return function(CC) {
          var DC = typeof CC;
          return "string" == DC || "number" == DC || "symbol" == DC || "boolean" == DC ? "__proto__" !== CC : null === CC
        }(DC) ? lC["string" == typeof DC ? "string" : "hash"] : lC.map
      }

      function VD(CC, DC) {
        var lC = function(CC, DC) {
          return null == CC ? void 0 : CC[DC]
        }(CC, DC);
        return eD(lC) ? lC : void 0
      }
      var HD = function(CC) {
        return pC.call(CC)
      };

      function WD(CC, DC) {
        return !!(DC = null == DC ? oC : DC) && ("number" == typeof CC || sC.test(CC)) && CC > -1 && CC % 1 == 0 && CC < DC
      }

      function mD(CC, DC) {
        if (Dl(CC)) return !1;
        var lC = typeof CC;
        return !("number" != lC && "symbol" != lC && "boolean" != lC && null != CC && !Kl(CC)) || (wC.test(CC) || !nC.test(CC) || null != DC && CC in Object(DC))
      }

      function fD(CC) {
        return CC === CC && !Pl(CC)
      }

      function GD(CC, DC) {
        return function(lC) {
          return null != lC && (lC[CC] === DC && (void 0 !== DC || CC in Object(lC)))
        }
      }(LD && HD(new LD(new ArrayBuffer(1))) != xC || vD && HD(new vD) != cC || bD && HD(bD.resolve()) != QC || cD && HD(new cD) != yC || hD && HD(new hD) != RC) && (HD = function(CC) {
        var DC = pC.call(CC),
          lC = DC == kC ? CC.constructor : void 0,
          oC = lC ? YD(lC) : void 0;
        if (oC) switch (oC) {
          case QD:
            return xC;
          case rD:
            return cC;
          case yD:
            return QC;
          case iD:
            return yC;
          case XD:
            return RC
        }
        return DC
      });
      var gD = ND((function(CC) {
        var DC;
        CC = null == (DC = CC) ? "" : function(CC) {
          if ("string" == typeof CC) return CC;
          if (Kl(CC)) return xD ? xD.call(CC) : "";
          var DC = CC + "";
          return "0" == DC && 1 / CC == -1 / 0 ? "-0" : DC
        }(DC);
        var lC = [];
        return uC.test(CC) && lC.push(""), CC.replace(jC, (function(CC, DC, oC, aC) {
          lC.push(oC ? aC.replace(SC, "$1") : DC || CC)
        })), lC
      }));

      function zD(CC) {
        if ("string" == typeof CC || Kl(CC)) return CC;
        var DC = CC + "";
        return "0" == DC && 1 / CC == -1 / 0 ? "-0" : DC
      }

      function YD(CC) {
        if (null != CC) {
          try {
            return YC.call(CC)
          } catch (DC) {}
          try {
            return CC + ""
          } catch (DC) {}
        }
        return ""
      }

      function ND(CC, DC) {
        if ("function" != typeof CC || DC && "function" != typeof DC) throw new TypeError("Expected a function");
        var lC = function() {
          var oC = arguments,
            aC = DC ? DC.apply(this, oC) : oC[0],
            PC = lC.cache;
          if (PC.has(aC)) return PC.get(aC);
          var AC = CC.apply(this, oC);
          return lC.cache = PC.set(aC, AC), AC
        };
        return lC.cache = new(ND.Cache || uD), lC
      }

      function pD(CC, DC) {
        return CC === DC || CC !== CC && DC !== DC
      }

      function Cl(CC) {
        return function(CC) {
          return Al(CC) && ll(CC)
        }(CC) && NC.call(CC, "callee") && (!PD.call(CC, "callee") || pC.call(CC) == PC)
      }
      ND.Cache = uD;
      var Dl = Array.isArray;

      function ll(CC) {
        return null != CC && al(CC.length) && !ol(CC)
      }

      function ol(CC) {
        var DC = Pl(CC) ? pC.call(CC) : "";
        return DC == bC || "[object GeneratorFunction]" == DC
      }

      function al(CC) {
        return "number" == typeof CC && CC > -1 && CC % 1 == 0 && CC <= oC
      }

      function Pl(CC) {
        var DC = typeof CC;
        return !!CC && ("object" == DC || "function" == DC)
      }

      function Al(CC) {
        return !!CC && "object" == typeof CC
      }

      function Kl(CC) {
        return "symbol" == typeof CC || Al(CC) && pC.call(CC) == XC
      }
      var Ll, vl = tC ? (Ll = tC, function(CC) {
        return Ll(CC)
      }) : function(CC) {
        return Al(CC) && al(CC.length) && !!ZC[pC.call(CC)]
      };

      function bl(CC) {
        return ll(CC) ? BD(CC) : tD(CC)
      }

      function cl(CC) {
        return CC
      }
      CC.exports = function(CC, DC, lC) {
        var oC, aC = Dl(CC) || vl(CC);
        if (DC = qD(DC), null == lC)
          if (aC || Pl(CC)) {
            var PC = CC.constructor;
            lC = aC ? Dl(CC) ? new PC : [] : ol(PC) ? Pl(oC = oD(CC)) ? aD(oC) : {} : {}
          } else lC = {};
        return (aC ? FC : TD)(CC, (function(CC, oC, aC) {
          return DC(lC, CC, oC, aC)
        })), lC
      }
    }(tP, tP.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      g: FP
    } = oC
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);