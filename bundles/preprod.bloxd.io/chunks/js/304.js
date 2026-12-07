export const id = 304;
export const ids = [304, 305];
export const modules = {
  44444: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      e: () => wb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(40749),
      rb = Qb(44450),
      fb = Qb(44415),
      mb = Qb(40674);
    let Ab = (() => {
        var bb;
        let Lb, Qb, fb = rb.e,
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        return bb = class extends fb {
          constructor(bb, Lb, Qb, Vb) {
            super(bb, Qb, Vb), this.groundColor = (0, Yb.l)(this, mb, new Sb.c(0, 0, 0)), this.direction = ((0, Yb.l)(this, Ab), (0, Yb.l)(this, Fb, void 0)), (0, Yb.l)(this, wb), this.direction = Lb || Hb.l.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(bb) {
            return this.direction = Hb.l.Normalize(bb.subtract(Hb.l.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(bb, Lb) {
            const Qb = Hb.l.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Qb.x, Qb.y, Qb.z, 0, Lb), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Lb), this
          }
          transferToNodeMaterialEffect(bb, Lb) {
            const Qb = Hb.l.Normalize(this.direction);
            return bb.setFloat3(Lb, Qb.x, Qb.y, Qb.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Hb.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return rb.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(bb, Lb) {
            bb["HEMILIGHT" + Lb] = !0
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(fb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.k)()], Qb = [(0, Vb.A)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "groundColor" in bb,
              get: bb => bb.groundColor,
              set: (bb, Lb) => {
                bb.groundColor = Lb
              }
            },
            metadata: Hb
          }, mb, Ab), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: bb => "direction" in bb,
              get: bb => bb.direction,
              set: (bb, Lb) => {
                bb.direction = Lb
              }
            },
            metadata: Hb
          }, Fb, wb), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      Fb = !1;

    function wb() {
      Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_3", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.HemisphericLight", Ab))
    }
  },
  41345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(41349);
    class Vb {
      static GetPlanes(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
        return Vb.GetPlanesToRef(bb, Lb), Lb
      }
      static GetNearPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
      }
      static GetFarPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
      }
      static GetLeftPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
      }
      static GetRightPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
      }
      static GetTopPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
      }
      static GetBottomPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
      }
      static GetPlanesToRef(bb, Lb) {
        Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
      }
      static IsPointInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; Qb++)
          if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
        return !0
      }
    }
  },
  41349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(40628);
    class Vb {
      constructor(bb, Lb, Qb, Vb) {
        this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
      }
      hrb() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let bb = this.normal.getHashCode();
        return bb = 397 * bb ^ this.d, bb
      }
      normalize() {
        const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lb = 0;
        return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
      }
      transform(bb) {
        const Lb = Vb._TmpMatrix;
        bb.invertToRef(Lb);
        const Qb = Lb.m,
          Yb = this.normal.x,
          Hb = this.normal.y,
          Sb = this.normal.z,
          rb = this.d,
          fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
          mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
          Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
          Fb = Yb * Qb[12] + Hb * Qb[13] + Sb * Qb[14] + rb * Qb[15];
        return new Vb(fb, mb, Ab, Fb)
      }
      dotCoordinate(bb) {
        return this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z + this.d
      }
      copyFromPoints(bb, Lb, Qb) {
        const Yb = Lb.x - bb.x,
          Vb = Lb.y - bb.y,
          Hb = Lb.z - bb.z,
          Sb = Qb.x - bb.x,
          rb = Qb.y - bb.y,
          fb = Qb.z - bb.z,
          mb = Vb * fb - Hb * rb,
          Ab = Hb * Sb - Yb * fb,
          Fb = Yb * rb - Vb * Sb,
          wb = Math.sqrt(mb * mb + Ab * Ab + Fb * Fb);
        let Xb;
        return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
      }
      isFrontFacingTo(bb, Lb) {
        return Yb.l.Dot(this.normal, bb) <= Lb
      }
      signedDistanceTo(bb) {
        return Yb.l.Dot(bb, this.normal) + this.d
      }
      static FromArray(bb) {
        return new Vb(bb[0], bb[1], bb[2], bb[3])
      }
      static FromPoints(bb, Lb, Qb) {
        const Yb = new Vb(0, 0, 0, 0);
        return Yb.copyFromPoints(bb, Lb, Qb), Yb
      }
      static FromPositionAndNormal(bb, Lb) {
        const Qb = new Vb(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(bb, Lb, Qb)
      }
      static FromPositionAndNormalToRef(bb, Lb, Qb) {
        return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
      }
      static SignedDistanceToPlaneFromPositionAndNormal(bb, Lb, Qb) {
        const Vb = -(Lb.x * bb.x + Lb.y * bb.y + Lb.z * bb.z);
        return Yb.l.Dot(Qb, Lb) + Vb
      }
    }
    Vb._TmpMatrix = Yb.c.Identity()
  },
  41678: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb, Yb) {
        this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
      }
      toGlobal(bb, Lb) {
        return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
      }
      toGlobalToRef(bb, Lb, Qb) {
        return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
      }
      clone() {
        return new Yb(this.x, this.y, this.width, this.height)
      }
    }
  },
  42357: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(42366);
    const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
      ...bb
    } : null : bb.clone(Lb) : null;
    class Hb {
      static DeepCopy(bb, Lb, Qb, Hb) {
        let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rb = function(bb) {
          const Lb = [];
          do {
            const Qb = Object.getOwnPropertyNames(bb);
            for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
          } while (bb = Object.getPrototypeOf(bb));
          return Lb
        }(bb);
        for (const mb of rb) {
          if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
          if (mb.endsWith("Observable")) continue;
          if (Qb && -1 !== Qb.indexOf(mb)) continue;
          const rb = bb[mb],
            Ab = typeof rb;
          if ("function" !== Ab) try {
            if ("object" === Ab)
              if (rb instanceof Uint8Array) Lb[mb] = Uint8Array.from(rb);
              else if (rb instanceof Array) {
              if (Lb[mb] = [], rb.length > 0)
                if ("object" == typeof rb[0])
                  for (let bb = 0; bb < rb.length; bb++) {
                    const Qb = Vb(rb[bb], Lb, Sb); - 1 === Lb[mb].indexOf(Qb) && Lb[mb].push(Qb)
                  } else Lb[mb] = rb.slice(0)
            } else Lb[mb] = Vb(rb, Lb, Sb);
            else Lb[mb] = rb
          } catch (fb) {
            Yb.d.Warn(fb.message)
          }
        }
      }
    }
  },
  41507: (bb, Lb, Qb) => {
    function Yb() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
        const Lb = 16 * Math.random() | 0;
        return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  42366: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      static _CheckLimit(bb, Lb) {
        let Qb = Yb._LogLimitOutputs[bb];
        return Qb ? Qb.current++ : (Qb = {
          limit: Lb,
          current: 1
        }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
      }
      static _GenerateLimitMessage(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = Yb._LogLimitOutputs[bb];
        if (!Qb || !Yb.MessageLimitReached) return;
        const Vb = this._Levels[Lb];
        Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
      }
      static _AddLogEntry(bb) {
        Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
      }
      static _FormatMessage(bb) {
        const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
          Qb = new Date;
        return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
      }
      static _LogDisabled(bb, Lb) {}
      static _LogEnabled() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
        if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
        const Hb = Yb._FormatMessage(Vb),
          Sb = this._Levels[bb],
          rb = Array.isArray(Lb) ? Lb.slice(1) : [];
        Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
        const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
        Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
      }
      static get LogCache() {
        return Yb._LogCache
      }
      static ClearLogCache() {
        Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb.errorsCount = 0
      }
      static set LogLevels(bb) {
        Yb.Log = Yb._LogDisabled, Yb.Warn = Yb._LogDisabled, Yb.Error = Yb._LogDisabled;
        const Lb = [Yb.MessageLogLevel, Yb.WarningLogLevel, Yb.ErrorLogLevel];
        for (const Qb of Lb)
          if ((bb & Qb) === Qb) {
            const bb = this._Levels[Qb];
            Yb[bb.name] = Yb._LogEnabled.bind(Yb, Qb)
          }
      }
    }
    Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
  },
  68027: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CreateScreenshot: () => Ob,
      CreateScreenshotAsync: () => Bb,
      CreateScreenshotForFrameGraphAsync: () => qb,
      CreateScreenshotUsingRenderTarget: () => tb,
      CreateScreenshotUsingRenderTargetAsync: () => Cb,
      CreateScreenshotWithResizeAsync: () => hb,
      RegisterScreenshotTools: () => Wb,
      ScreenshotTools: () => cb
    });
    var Yb = Qb(44671),
      Vb = Qb(57432),
      Hb = Qb(57417),
      Sb = Qb(44202),
      rb = Qb(57420),
      fb = Qb(40647),
      mb = Qb(40628);
    class Ab extends rb.f {
      static _GetDefines(bb) {
        if (!bb) return null;
        return bb.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(bb, Lb) {
        bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(735).then((() => Qb(68267))), Qb.e(736).then((() => Qb(68272)))]))) : Lb.push(Promise.all([Qb.e(737).then((() => Qb(68275))), Qb.e(738).then((() => Qb(68282)))]))
      }
      constructor(bb) {
        const Lb = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: bb,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fb.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Ab.VertexUrl,
          fragmentShader: Ab.FragmentUrl,
          uniforms: Ab.Uniforms
        };
        super({
          ...Lb,
          defines: Ab._GetDefines(Lb.engine)
        }), this.texelSize = new mb.i(0, 0)
      }
      bind() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(bb), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Ab.VertexUrl = "fxaa", Ab.FragmentUrl = "fxaa", Ab.Uniforms = ["texelSize"];
    class Fb extends Hb.d {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Vb = arguments.length > 3 ? arguments[3] : void 0,
          Hb = arguments.length > 4 ? arguments[4] : void 0,
          Sb = arguments.length > 5 ? arguments[5] : void 0,
          rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const fb = {
          uniforms: Ab.Uniforms,
          size: "number" === typeof Lb ? Lb : void 0,
          camera: Qb,
          samplingMode: Vb || Yb.f.BILINEAR_SAMPLINGMODE,
          engine: Hb,
          reusable: Sb,
          textureType: rb,
          ...Lb
        };
        super(bb, Ab.FragmentUrl, {
          effectWrapper: "number" !== typeof Lb && Lb.effectWrapper ? void 0 : new Ab(bb, Hb, fb),
          ...fb
        }), this.onApplyObservable.add((bb => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(bb, Lb, Qb, Yb) {
        return Sb.b.Parse((() => new Fb(bb.name, bb.options, Lb, bb.renderTargetSamplingMode, Qb.MG(), bb.reusable)), bb, Qb, Yb)
      }
    }
    var wb = Qb(42366),
      Xb = Qb(44290),
      Gb = Qb(57446),
      Tb = Qb(57427),
      kb = Qb(44076);
    const ib = 0;
    class ab {
      constructor(bb, Lb, Qb) {
        this.name = bb, this._parentTask = Lb, this._context = Qb, this.disabled = !1
      }
      setInitializeFunc(bb) {
        this._initFunc = bb
      }
      setExecuteFunc(bb) {
        this._executeFunc = bb
      }
      _execute() {
        this.disabled || this._executeFunc(this._context)
      }
      _initialize() {
        this._initFunc?.(this._context)
      }
      _isValid() {
        return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
      }
      _dispose() {}
    }
    class lb extends ab {
      static IsObjectListPass(bb) {
        return void 0 !== bb.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(bb) {
        this._objectList = bb
      }
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, Qb), this._engine = Yb
      }
      _isValid() {
        const bb = super._isValid();
        return bb || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class Nb extends ab {
      static IsRenderPass(bb) {
        return void 0 !== bb.setRenderTarget
      }
      get renderTarget() {
        return this._renderTarget
      }
      get renderTargetDepth() {
        return this._renderTargetDepth
      }
      get frameGraphRenderTarget() {
        return this._frameGraphRenderTarget
      }
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, Qb), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Yb
      }
      setRenderTarget(bb) {
        this._renderTarget = bb
      }
      setRenderTargetDepth(bb) {
        this._renderTargetDepth = bb
      }
      addDependencies(bb) {
        if (void 0 !== bb)
          if (Array.isArray(bb))
            for (const Lb of bb) this._dependencies.add(Lb);
          else this._dependencies.add(bb)
      }
      collectDependencies(bb) {
        const Lb = this._dependencies.keys();
        for (let Qb = Lb.next(); !0 !== Qb.done; Qb = Lb.next()) bb.add(Qb.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const Qb of this._renderTarget) void 0 !== Qb && bb.add(Qb);
          else bb.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && bb.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(bb) {
        const Lb = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Lb)
          for (const Qb of bb) Lb.setLayerAndFaceIndex(Qb.targetIndex, Qb.layerIndex, Qb.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const bb = super._isValid();
        return bb || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var sb = Qb(40655);
    class xb {
      get name() {
        return this._name
      }
      set name(bb) {
        this._name = bb
      }
      get disabled() {
        return this._disabled
      }
      set disabled(bb) {
        this._disabled = bb
      }
      get passes() {
        return this._passes
      }
      get passesDisabled() {
        return this._passesDisabled
      }
      getClassName() {
        return "FrameGraphTask"
      }
      initAsync() {
        return Promise.resolve()
      }
      isReady() {
        return !0
      }
      dispose() {
        this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
      }
      constructor(bb, Lb) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new sb.c, this.onBeforeTaskExecute = new sb.c, this.onAfterTaskExecute = new sb.c, this.name = bb, this._frameGraph = Lb, this._reset()
      }
      _reset() {
        for (const bb of this._passes) bb._dispose();
        for (const bb of this._passesDisabled) bb._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(bb, Lb) {
        Lb ? this._passesDisabled.push(bb) : this._passes.push(bb)
      }
      _checkTask() {
        let bb, Lb = null,
          Qb = null;
        for (const rb of this._passes) {
          const Yb = rb._isValid();
          if (Yb) throw new Error(`Pass "${rb.name}" is not valid. ${Yb}`);
          if (Nb.IsRenderPass(rb)) {
            const bb = Array.isArray(rb.renderTarget) ? rb.renderTarget : [rb.renderTarget];
            Lb = [];
            for (const Qb of bb) void 0 !== Qb && Lb.push(this._frameGraph.textureManager.getTextureFromHandle(Qb));
            Qb = void 0 !== rb.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(rb.renderTargetDepth) : null
          } else lb.IsObjectListPass(rb) && (bb = rb.objectList)
        }
        let Yb, Vb = null,
          Hb = [],
          Sb = null;
        for (const rb of this._passesDisabled) {
          const bb = rb._isValid();
          if (bb) throw new Error(`Pass "${rb.name}" is not valid. ${bb}`);
          if (Nb.IsRenderPass(rb)) {
            const bb = Array.isArray(rb.renderTarget) ? rb.renderTarget : [rb.renderTarget];
            Vb = [];
            for (const Lb of bb) void 0 !== Lb && Vb.push(this._frameGraph.textureManager.getTextureFromHandle(Lb));
            Hb = bb, Sb = void 0 !== rb.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(rb.renderTargetDepth) : null
          } else lb.IsObjectListPass(rb) && (Yb = rb.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Lb, Vb)) {
            let bb = !0;
            for (const Lb of Hb)
              if (void 0 !== Lb && !this._frameGraph.textureManager.isHistoryTexture(Lb)) {
                bb = !1;
                break
              } if (!bb) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (Qb !== Sb && null !== Sb) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (bb !== Yb && null !== Yb) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const bb = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Lb of bb) Lb._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const bb of this._passes) bb._initialize();
          for (const bb of this._passesDisabled) bb._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(bb, Lb) {
        if (null === bb || null === Lb) return bb === Lb;
        if (bb.length !== Lb.length) return !1;
        for (let Qb = 0; Qb < bb.length; Qb++)
          if (bb[Qb] !== Lb[Qb]) return !1;
        return !0
      }
    }
    class zb extends xb {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(bb) {
        this.postProcess.alphaMode = bb
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(bb, Lb, Qb) {
        super(bb, Lb), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Qb, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const Yb = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (Yb && (Yb.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, Yb), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), Yb) {
          const bb = this._frameGraph.textureManager.getTextureAbsoluteDimensions(Yb);
          this._sourceWidth = bb.width, this._sourceHeight = bb.height
        }
        const Vb = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = Vb.size.width, this._outputHeight = Vb.size.height;
        const Hb = this._frameGraph.addRenderPass(this.name);
        if (Hb.depthReadOnly = this.depthReadOnly, Hb.stencilReadOnly = this.stencilReadOnly, Hb.addDependencies(this.sourceTexture), Hb.setRenderTarget(this.outputTexture), Hb.setRenderTargetDepth(this.depthAttachmentTexture), Hb.setExecuteFunc((bb => {
            bb.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && bb.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Lb?.(bb), this.viewport && bb.setViewport(this.viewport), bb.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && bb.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), Qb?.(bb), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), bb.restoreDefaultFramebuffer(), bb.popDebugGroup()
          })), !bb) {
          const bb = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          bb.depthReadOnly = this.depthReadOnly, bb.stencilReadOnly = this.stencilReadOnly, bb.addDependencies(this.sourceTexture), bb.setRenderTarget(this.outputTexture), bb.setRenderTargetDepth(this.depthAttachmentTexture), bb.setExecuteFunc((bb => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && bb.setViewport(this.viewport), bb.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return Hb
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Pb extends zb {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb || new Ab(bb, Lb.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = super.record(bb, Lb, Qb);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Yb
      }
    }
    var gb = Qb(57440);
    class Jb extends zb {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb || new gb.f(bb, Lb.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var eb = Qb(44283),
      Kb = Qb(44382),
      pb = Qb(44333),
      Mb = Qb(44444),
      ob = Qb(40749);
    class jb {
      getRenderCamera(bb) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Lb;
          return Lb = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, bb && Lb && Lb.isRigCamera ? Lb.rigParent : Lb
        }
      }
      setRenderCamera(bb) {
        this._renderCamera = bb
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Mb.b("shared gizmo light", new mb.l(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = ob.c.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == jb._DefaultUtilityLayer ? jb._CreateDefaultUtilityLayerFromScene(fb.e.LastCreatedScene) : jb._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(bb) {
        return jb._DefaultUtilityLayer = new jb(bb), jb._DefaultUtilityLayer.originalScene.x_.addOnce((() => {
          jb._DefaultUtilityLayer = null
        })), jb._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == jb._DefaultKeepDepthUtilityLayer ? jb._CreateDefaultKeepUtilityLayerFromScene(fb.e.LastCreatedScene) : jb._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(bb) {
        return jb._DefaultKeepDepthUtilityLayer = new jb(bb), jb._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, jb._DefaultKeepDepthUtilityLayer.originalScene.x_.addOnce((() => {
          jb._DefaultKeepDepthUtilityLayer = null
        })), jb._DefaultKeepDepthUtilityLayer
      }
      constructor(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = bb, this.handleEvents = Lb, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new sb.c, this.utilityLayerScene = new eb.g(bb.MG(), {
          virtual: !0,
          useFloatingOrigin: bb.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = bb.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Lb && (this._originalPointerObserver = bb.onPrePointerObservable.add((Lb => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Lb.type !== Kb.c.POINTERMOVE && Lb.type !== Kb.c.POINTERUP && Lb.type !== Kb.c.POINTERDOWN && Lb.type !== Kb.c.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = bb.pointerX, this.utilityLayerScene.pointerY = bb.pointerY;
          const Qb = Lb.event;
          if (bb.isPointerCaptured(Qb.pointerId)) return void(this._pointerCaptures[Qb.pointerId] = !1);
          const Yb = Qb => {
              let Yb;
              if (Lb.nearInteractionPickingInfo) Yb = Lb.nearInteractionPickingInfo.pickedMesh.N_() == Qb ? Lb.nearInteractionPickingInfo : new pb.d;
              else if (Qb !== this.utilityLayerScene && Lb.originalPickingInfo) Yb = Lb.originalPickingInfo;
              else {
                let Vb = null;
                this._renderCamera && (Vb = Qb._activeCamera, Qb._activeCamera = this._renderCamera, Lb.ray = null), Yb = Lb.ray ? Qb.pickWithRay(Lb.ray) : Qb.wX(bb.pointerX, bb.pointerY), Vb && (Qb._activeCamera = Vb)
              }
              return Yb
            },
            Vb = Yb(this.utilityLayerScene);
          if (!Lb.ray && Vb && (Lb.ray = Vb.ray), Lb.originalPickingInfo?.aimTransform && Vb && (Vb.aimTransform = Lb.originalPickingInfo.aimTransform, Vb.gripTransform = Lb.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Lb), this.onlyCheckPointerDownEvents && Lb.type != Kb.c.POINTERDOWN) return Lb.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Kb.f(Lb.type, Lb.event, Vb), Lb.type), void(Lb.type === Kb.c.POINTERUP && this._pointerCaptures[Qb.pointerId] && (this._pointerCaptures[Qb.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Vb && Vb.hit && (Lb.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Kb.f(Lb.type, Lb.event, Vb), Lb.type), Lb.skipOnPointerObservable = !0);
          else {
            const Qb = Yb(bb),
              Hb = Lb.event;
            Qb && Vb && (0 === Vb.distance && Qb.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Qb.pickedMesh) ? (this._notifyObservers(Lb, Qb, Hb), Lb.skipOnPointerObservable = !0) : Lb.type === Kb.c.POINTERDOWN ? (this._pointerCaptures[Hb.pointerId] = !0, this._notifyObservers(Lb, Qb, Hb)) : Lb.type !== Kb.c.POINTERMOVE && Lb.type !== Kb.c.POINTERUP || (this._lastPointerEvents[Hb.pointerId] && (this.onPointerOutObservable.notifyObservers(Hb.pointerId), delete this._lastPointerEvents[Hb.pointerId]), this._notifyObservers(Lb, Qb, Hb)) : !this._pointerCaptures[Hb.pointerId] && (Vb.distance < Qb.distance || 0 === Qb.distance) ? (this._notifyObservers(Lb, Vb, Hb), Lb.skipOnPointerObservable || (Lb.skipOnPointerObservable = Vb.distance > 0)) : !this._pointerCaptures[Hb.pointerId] && Vb.distance >= Qb.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Qb.pickedMesh) ? (this._notifyObservers(Lb, Qb, Hb), Lb.skipOnPointerObservable = !0) : (Lb.type !== Kb.c.POINTERMOVE && Lb.type !== Kb.c.POINTERUP || this._lastPointerEvents[Hb.pointerId] && (this.onPointerOutObservable.notifyObservers(Hb.pointerId), delete this._lastPointerEvents[Hb.pointerId]), this._notifyObservers(Lb, Vb, Hb))), Lb.type === Kb.c.POINTERUP && this._pointerCaptures[Hb.pointerId] && (this._pointerCaptures[Hb.pointerId] = !1))
          }
        })), this._originalPointerObserver && bb.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, Qb || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((bb => {
          this.shouldRender && bb == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.x_.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(bb, Lb, Qb) {
        bb.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Kb.f(bb.type, bb.event, Lb), bb.type), this._lastPointerEvents[Qb.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const bb = this.utilityLayerScene.activeCamera.N_(),
            Lb = this.utilityLayerScene.activeCamera;
          Lb._scene = this.utilityLayerScene, Lb.leftCamera && (Lb.leftCamera._scene = this.utilityLayerScene), Lb.rightCamera && (Lb.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Lb._scene = bb, Lb.leftCamera && (Lb.leftCamera._scene = bb), Lb.rightCamera && (Lb.rightCamera._scene = bb)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.x_.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    jb._DefaultUtilityLayer = null, jb._DefaultKeepDepthUtilityLayer = null;
    const Ib = {
      FindMainCamera: function(bb) {
        return bb.findMainCamera()
      },
      FindMainObjectRenderer: function(bb) {
        return bb.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = bb.hT,
          Yb = new jb(Qb, Lb, !0);
        Yb.utilityLayerScene.activeCamera = Qb.activeCamera;
        let Vb = Ib.FindMainCamera(Qb.frameGraph);
        !Vb && Qb.cameras.length > 0 && (Vb = Qb.cameras[0]), Vb && (Yb.setRenderCamera(Vb), Yb.utilityLayerScene.activeCamera = Vb);
        const Hb = Qb.onAfterRenderObservable.add((() => {
          Yb.render()
        }));
        return Yb.utilityLayerScene.x_.addOnce((() => {
          Qb.onAfterRenderObservable.remove(Hb)
        })), Yb
      }
    };
    let Eb = null;

    function Ob(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 ? arguments[6] : void 0,
        rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: mb,
        width: Ab
      } = ub(bb, Lb, Qb);
      if (!mb || !Ab) return void wb.d.Error("Invalid 'size' parameter !");
      const Fb = Lb.N_();
      let Gb = Fb.activeCamera !== Lb;
      if (Fb.frameGraph) {
        const bb = Ib.FindMainObjectRenderer(Fb.frameGraph);
        bb && (Gb = bb.camera !== Lb)
      }
      Gb ? tb(bb, Lb, Qb, (bb => {
        if (Hb) {
          const Lb = new Blob([bb]);
          Xb.g.DownloadBlob(Lb), Yb && Yb("")
        } else Yb && Yb(bb)
      }), Vb, 1, bb.getCreationOptions().antialias, void 0, void 0, void 0, void 0, Sb) : bb.onEndFrameObservable.addOnce((() => {
        Eb || (Eb = document.createElement("canvas")), Eb.width = Ab, Eb.height = mb;
        const Lb = Eb.getContext("2d"),
          Qb = bb.getRenderingCanvas();
        if (!Lb || !Qb) return void wb.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Gb = Qb.width,
          Tb = Qb.height,
          kb = Eb.width,
          ib = Eb.height,
          ab = kb / Gb,
          lb = ib / Tb,
          Nb = rb ? Math.max(ab, lb) : Math.min(ab, lb),
          sb = Gb * Nb,
          xb = Tb * Nb,
          zb = (kb - sb) / 2,
          Pb = (ib - xb) / 2;
        Lb.save(), Lb.fillStyle = fb ? Fb.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Lb.fillRect(0, 0, Ab, mb), Lb.restore(), Lb.drawImage(Qb, 0, 0, Gb, Tb, zb, Pb, sb, xb), Hb ? (Xb.g.EncodeScreenshotCanvasData(Eb, void 0, Vb, void 0, Sb), Yb && Yb("")) : Xb.g.EncodeScreenshotCanvasData(Eb, Yb, Vb, void 0, Sb)
      }))
    }
    async function Bb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Vb = arguments.length > 4 ? arguments[4] : void 0,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((fb, mb) => {
        Ob(bb, Lb, Qb, (bb => {
          "undefined" !== typeof bb ? fb(bb) : mb(new Error("Data is undefined"))
        }), Yb, rb, Vb, Hb, Sb)
      }))
    }
    async function hb(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        Hb = arguments.length > 5 ? arguments[5] : void 0,
        Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((rb => {
        Ob(bb, Lb, {
          width: Qb,
          height: Yb
        }, (() => {
          rb()
        }), Vb, !0, Hb, Sb)
      }))
    }

    function tb(bb, Lb, Hb, Sb) {
      let rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        mb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ab = arguments.length > 7 ? arguments[7] : void 0,
        Xb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ib = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ab = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        lb = arguments.length > 11 ? arguments[11] : void 0,
        Nb = arguments.length > 12 ? arguments[12] : void 0,
        sb = arguments.length > 13 ? arguments[13] : void 0,
        xb = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        zb = arguments.length > 15 ? arguments[15] : void 0;
      const Pb = Lb.N_();
      if (Pb.frameGraph) return void qb(Pb.frameGraph, Lb, Hb, rb, fb, mb, Ab, lb, sb, !Sb).then((bb => {
        Sb && Sb(bb)
      }));
      const {
        height: gb,
        width: Jb,
        finalWidth: eb,
        finalHeight: Kb
      } = ub(bb, Lb, Hb), pb = {
        width: Jb,
        height: gb
      };
      if (!gb || !Jb) return void wb.d.Error("Invalid 'size' parameter !");
      bb.skipFrameRender = !0;
      const Mb = bb.getRenderWidth,
        ob = bb.getRenderHeight;
      bb.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && bb._currentRenderTarget ? bb._currentRenderTarget.width : Jb
      }, bb.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && bb._currentRenderTarget ? bb._currentRenderTarget.height : gb
      }, bb.onResizeObservable.hasObservers() && bb.onResizeObservable.notifyObservers(bb);
      const jb = new Vb.b("screenShot", pb, Pb, !1, !1, 0, !1, Yb.f.BILINEAR_SAMPLINGMODE, void 0, ib, void 0, void 0, void 0, fb);
      jb.renderList = Pb.meshes.slice(), jb.samples = fb, jb.renderSprites = Xb, jb.activeCamera = Lb, jb.forceLayerMaskCheck = ab, Nb?.(jb);
      const Ib = sb || Gb.DumpData,
        Eb = () => {
          Pb.incrementRenderId(), Pb.resetCachedMaterial(), (0, kb.f)((() => jb.isReadyForRendering() && Lb.isReady(!0)), (() => {
            bb.onEndFrameObservable.addOnce((() => {
              eb === Jb && Kb === gb ? jb.readPixels(void 0, void 0, void 0, !1).then((bb => {
                Ib(Jb, gb, bb, Sb, rb, Ab, !0, void 0, lb), jb.dispose()
              })) : (bb.isWebGPU ? Qb.e(731).then((() => Qb(68235))) : Qb.e(732).then((() => Qb(68241)))).then((async () => await (0, Tb.d)("pass", jb.getInternalTexture(), Pb, void 0, void 0, void 0, eb, Kb).then((Lb => {
                bb._readTexturePixels(Lb, eb, Kb, -1, 0, null, !0, !1, 0, 0).then((bb => {
                  Ib(eb, Kb, bb, Sb, rb, Ab, !0, void 0, lb), Lb.dispose()
                }))
              }))))
            })), Pb.incrementRenderId(), Pb.resetCachedMaterial();
            const Yb = Pb.activeCamera,
              Vb = Pb.activeCameras,
              Hb = Lb.outputRenderTarget,
              fb = Pb.spritesEnabled;
            Pb.activeCamera = Lb, Pb.activeCameras = null, Lb.outputRenderTarget = jb, Pb.spritesEnabled = Xb;
            const mb = Pb.meshes;
            Pb.meshes = jb.renderList || Pb.meshes;
            try {
              Pb.render()
            } finally {
              Pb.activeCamera = Yb, Pb.activeCameras = Vb, Lb.outputRenderTarget = Hb, Pb.spritesEnabled = fb, Pb.meshes = mb, bb.getRenderWidth = Mb, bb.getRenderHeight = ob, bb.onResizeObservable.hasObservers() && bb.onResizeObservable.notifyObservers(bb), Lb.getProjectionMatrix(!0), bb.skipFrameRender = !1
            }
          }), (() => {
            bb.skipFrameRender = !1, bb.getRenderWidth = Mb, bb.getRenderHeight = ob, zb?.()
          }), void 0, xb)
        };
      if (mb) {
        const bb = new Fb("antialiasing", 1, Pb.activeCamera);
        jb.addPostProcess(bb), bb.autoClear = !0, bb.onEffectCreatedObservable.addOnce((bb => {
          bb.isReady() ? Eb() : bb.onCompiled = () => {
            Eb()
          }
        }))
      } else Eb()
    }
    async function Cb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 ? arguments[6] : void 0,
        rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        mb = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Ab = arguments.length > 10 ? arguments[10] : void 0,
        Fb = arguments.length > 11 ? arguments[11] : void 0,
        wb = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((Xb, Gb) => {
        tb(bb, Lb, Qb, (bb => {
          "undefined" !== typeof bb ? Xb(bb) : Gb(new Error("Data is undefined"))
        }), Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb)
      }))
    }
    async function qb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 ? arguments[6] : void 0,
        rb = arguments.length > 7 ? arguments[7] : void 0,
        fb = arguments.length > 8 ? arguments[8] : void 0,
        mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Ab = arguments.length > 10 ? arguments[10] : void 0;
      const Fb = bb.engine,
        wb = bb.textureManager,
        {
          height: Xb,
          width: Tb,
          finalWidth: kb,
          finalHeight: ab
        } = ub(Fb, Lb, Qb),
        lb = {
          width: Tb,
          height: Xb
        },
        Nb = fb || Gb.DumpData,
        sb = bb.tasks,
        xb = sb.length,
        zb = bb.pausedExecution,
        gb = Fb.getCaps().parallelShaderCompile;
      wb.setBackBufferTextures(0, 0, {
        size: lb,
        options: {
          createMipMaps: !1,
          samples: Vb,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: lb,
        options: {
          createMipMaps: !1,
          samples: Vb,
          types: [0],
          formats: [Fb.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let eb = ib;
      if (Hb) {
        const Lb = new Pb("fxaa", bb);
        Lb.sourceTexture = eb, eb = Lb.outputTexture, bb.addTask(Lb)
      }
      if (kb !== Tb || ab !== Xb) {
        const Lb = new Jb("pass", bb);
        Lb.sourceTexture = eb, Lb.targetTexture = bb.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: kb,
            height: ab
          },
          options: {
            createMipMaps: !1,
            types: [0],
            formats: [5],
            samples: 1,
            labels: ["screenshot_final_texture"],
            useSRGBBuffers: [!1]
          },
          sizeIsPercentage: !1
        }), eb = Lb.outputTexture, bb.addTask(Lb)
      }
      const Kb = Ib.FindMainObjectRenderer(bb);
      let pb = null;
      Kb && (pb = Kb.camera, Kb.camera = Lb), Fb.getCaps().parallelShaderCompile = void 0, await bb.buildAsync();
      const Mb = Ab ?? (wb.hasHistoryTextures ? 32 : 1);
      for (let Gb = 0; Gb < Mb; ++Gb) bb.execute();
      bb.pausedExecution = !0, Fb.getCaps().parallelShaderCompile = gb;
      for (let Gb = xb; Gb < sb.length; ++Gb) bb.tasks[Gb].dispose();
      bb.tasks.length = xb, Kb && pb && (Kb.camera = pb);
      const ob = bb.textureManager.getTextureFromHandle(eb);
      return ob.incrementReferences(), wb.resetBackBufferTextures(), await bb.buildAsync(), bb.pausedExecution = zb, new Promise((bb => {
        Fb._readTexturePixels(ob, kb, ab, -1, 0, null, !0, !1, 0, 0).then((async Lb => {
          ob.dispose(), Nb(kb, ab, Lb, mb ? void 0 : Lb => bb(Lb), Yb, Sb, !0, void 0, rb), mb && bb(null)
        }))
      }))
    }

    function ub(bb, Lb, Qb) {
      let Yb = 0,
        Vb = 0,
        Hb = 0,
        Sb = 0;
      if ("object" === typeof Qb) {
        const rb = Qb.precision ? Math.abs(Qb.precision) : 1;
        Qb.width && Qb.height ? (Yb = Qb.height * rb, Vb = Qb.width * rb) : Qb.width && !Qb.height ? (Vb = Qb.width * rb, Yb = Math.round(Vb / bb.getAspectRatio(Lb))) : Qb.height && !Qb.width ? (Yb = Qb.height * rb, Vb = Math.round(Yb * bb.getAspectRatio(Lb))) : (Vb = Math.round(bb.getRenderWidth() * rb), Yb = Math.round(Vb / bb.getAspectRatio(Lb))), Qb.finalWidth && Qb.finalHeight ? (Sb = Qb.finalHeight, Hb = Qb.finalWidth) : Qb.finalWidth && !Qb.finalHeight ? (Hb = Qb.finalWidth, Sb = Math.round(Hb / bb.getAspectRatio(Lb))) : Qb.finalHeight && !Qb.finalWidth ? (Sb = Qb.finalHeight, Hb = Math.round(Sb * bb.getAspectRatio(Lb))) : (Hb = Vb, Sb = Yb)
      } else isNaN(Qb) || (Yb = Qb, Vb = Qb, Hb = Qb, Sb = Qb);
      return Vb && (Vb = Math.floor(Vb)), Yb && (Yb = Math.floor(Yb)), Hb && (Hb = Math.floor(Hb)), Sb && (Sb = Math.floor(Sb)), {
        height: 0 | Yb,
        width: 0 | Vb,
        finalWidth: 0 | Hb,
        finalHeight: 0 | Sb
      }
    }
    const cb = {
      CreateScreenshot: Ob,
      CreateScreenshotAsync: Bb,
      CreateScreenshotWithResizeAsync: hb,
      CreateScreenshotUsingRenderTarget: tb,
      CreateScreenshotUsingRenderTargetAsync: Cb,
      CreateScreenshotForFrameGraphAsync: qb
    };
    let yb = !1;

    function Wb() {
      if (yb) return;
      yb = !0;
      Xb.g.CreateScreenshot = Ob, Xb.g.CreateScreenshotAsync = Bb, Xb.g.CreateScreenshotUsingRenderTarget = tb, Xb.g.CreateScreenshotUsingRenderTargetAsync = Cb
    }
    Wb()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);