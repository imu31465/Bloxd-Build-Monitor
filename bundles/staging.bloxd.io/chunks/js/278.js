export const id = 278;
export const ids = [278, 279];
export const modules = {
  43011: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => ix
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39428),
      cx = Ox(39555),
      Jx = Ox(43013),
      tx = Ox(42989),
      Sx = Ox(39478);
    let Dx = (() => {
        var xx;
        let Hx, Ox, tx = Jx.e,
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        return xx = class extends tx {
          constructor(xx, Hx, Ox, Kx) {
            super(xx, Ox, Kx), this.groundColor = (0, rx.k)(this, Sx, new cx.e(0, 0, 0)), this.direction = ((0, rx.k)(this, Dx), (0, rx.k)(this, ox, void 0)), (0, rx.k)(this, ix), this.direction = Hx || hx.n.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(xx) {
            return this.direction = hx.n.Normalize(xx.subtract(hx.n.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(xx, Hx) {
            const Ox = hx.n.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Ox.x, Ox.y, Ox.z, 0, Hx), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Hx), this
          }
          transferToNodeMaterialEffect(xx, Hx) {
            const Ox = hx.n.Normalize(this.direction);
            return xx.setFloat3(Hx, Ox.x, Ox.y, Ox.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = hx.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Jx.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(xx, Hx) {
            xx["HEMILIGHT" + Hx] = !0
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(tx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.p)()], Ox = [(0, Kx.J)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "groundColor" in xx,
              get: xx => xx.groundColor,
              set: (xx, Hx) => {
                xx.groundColor = Hx
              }
            },
            metadata: hx
          }, Sx, Dx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: xx => "direction" in xx,
              get: xx => xx.direction,
              set: (xx, Hx) => {
                xx.direction = Hx
              }
            },
            metadata: hx
          }, ox, ix), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      ox = !1;

    function ix() {
      ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_3", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.HemisphericLight", Dx))
    }
  },
  40111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(40114);
    class Kx {
      static GetPlanes(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
        return Kx.GetPlanesToRef(xx, Hx), Hx
      }
      static GetNearPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
      }
      static GetFarPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
      }
      static GetLeftPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
      }
      static GetRightPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
      }
      static GetTopPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
      }
      static GetBottomPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
      }
      static GetPlanesToRef(xx, Hx) {
        Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
      }
      static IsPointInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; Ox++)
          if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  40114: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(39428);
    class Kx {
      constructor(xx, Hx, Ox, Kx) {
        this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
      }
      Jhx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Hx = 0;
        return 0 !== xx && (Hx = 1 / xx), this.normal.x *= Hx, this.normal.y *= Hx, this.normal.z *= Hx, this.d *= Hx, this
      }
      transform(xx) {
        const Hx = Kx._TmpMatrix;
        xx.invertToRef(Hx);
        const Ox = Hx.m,
          rx = this.normal.x,
          hx = this.normal.y,
          cx = this.normal.z,
          Jx = this.d,
          tx = rx * Ox[0] + hx * Ox[1] + cx * Ox[2] + Jx * Ox[3],
          Sx = rx * Ox[4] + hx * Ox[5] + cx * Ox[6] + Jx * Ox[7],
          Dx = rx * Ox[8] + hx * Ox[9] + cx * Ox[10] + Jx * Ox[11],
          ox = rx * Ox[12] + hx * Ox[13] + cx * Ox[14] + Jx * Ox[15];
        return new Kx(tx, Sx, Dx, ox)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, Hx, Ox) {
        const rx = Hx.x - xx.x,
          Kx = Hx.y - xx.y,
          hx = Hx.z - xx.z,
          cx = Ox.x - xx.x,
          Jx = Ox.y - xx.y,
          tx = Ox.z - xx.z,
          Sx = Kx * tx - hx * Jx,
          Dx = hx * cx - rx * tx,
          ox = rx * Jx - Kx * cx,
          ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
        let Xx;
        return Xx = 0 !== ix ? 1 / ix : 0, this.normal.x = Sx * Xx, this.normal.y = Dx * Xx, this.normal.z = ox * Xx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, Hx) {
        return rx.n.Dot(this.normal, xx) <= Hx
      }
      signedDistanceTo(xx) {
        return rx.n.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Kx(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, Hx, Ox) {
        const rx = new Kx(0, 0, 0, 0);
        return rx.copyFromPoints(xx, Hx, Ox), rx
      }
      static FromPositionAndNormal(xx, Hx) {
        const Ox = new Kx(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, Hx, Ox)
      }
      static FromPositionAndNormalToRef(xx, Hx, Ox) {
        return Ox.normal.xR(Hx), Ox.normal.normalize(), Ox.d = -xx.dot(Ox.normal), Ox
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, Hx, Ox) {
        const Kx = -(Hx.x * xx.x + Hx.y * xx.y + Hx.z * xx.z);
        return rx.n.Dot(Ox, Hx) + Kx
      }
    }
    Kx._TmpMatrix = rx.b.Identity()
  },
  40448: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox, rx) {
        this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
      }
      toGlobal(xx, Hx) {
        return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
      }
      toGlobalToRef(xx, Hx, Ox) {
        return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
      }
      clone() {
        return new rx(this.x, this.y, this.width, this.height)
      }
    }
  },
  41062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(41066);
    const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(Hx) : null;
    class hx {
      static DeepCopy(xx, Hx, Ox, hx) {
        let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Jx = function(xx) {
          const Hx = [];
          do {
            const Ox = Object.getOwnPropertyNames(xx);
            for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return Hx
        }(xx);
        for (const Sx of Jx) {
          if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
          if (Sx.endsWith("Observable")) continue;
          if (Ox && -1 !== Ox.indexOf(Sx)) continue;
          const Jx = xx[Sx],
            Dx = typeof Jx;
          if ("function" !== Dx) try {
            if ("object" === Dx)
              if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
              else if (Jx instanceof Array) {
              if (Hx[Sx] = [], Jx.length > 0)
                if ("object" == typeof Jx[0])
                  for (let xx = 0; xx < Jx.length; xx++) {
                    const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
                  } else Hx[Sx] = Jx.slice(0)
            } else Hx[Sx] = Kx(Jx, Hx, cx);
            else Hx[Sx] = Jx
          } catch (tx) {
            rx.d.Warn(tx.message)
          }
        }
      }
    }
  },
  40270: (xx, Hx, Ox) => {
    function rx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const Hx = 16 * Math.random() | 0;
        return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
      }))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  41066: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static _CheckLimit(xx, Hx) {
        let Ox = rx._LogLimitOutputs[xx];
        return Ox ? Ox.current++ : (Ox = {
          limit: Hx,
          current: 1
        }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
      }
      static _GenerateLimitMessage(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ox = rx._LogLimitOutputs[xx];
        if (!Ox || !rx.MessageLimitReached) return;
        const Kx = this._Levels[Hx];
        Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
      }
      static _AddLogEntry(xx) {
        rx._LogCache = xx + rx._LogCache, rx.OnNewCacheEntry && rx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
          Ox = new Date;
        return "[" + Hx(Ox.getHours()) + ":" + Hx(Ox.getMinutes()) + ":" + Hx(Ox.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, Hx) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
        if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
        const hx = rx._FormatMessage(Kx),
          cx = this._Levels[xx],
          Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
        cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
        const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
        rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
      }
      static get LogCache() {
        return rx._LogCache
      }
      static ClearLogCache() {
        rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
      }
      static set LogLevels(xx) {
        rx.Log = rx._LogDisabled, rx.Warn = rx._LogDisabled, rx.Error = rx._LogDisabled;
        const Hx = [rx.MessageLogLevel, rx.WarningLogLevel, rx.ErrorLogLevel];
        for (const Ox of Hx)
          if ((xx & Ox) === Ox) {
            const xx = this._Levels[Ox];
            rx[xx.name] = rx._LogEnabled.bind(rx, Ox)
          }
      }
    }
    rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels = [{}, {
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
    }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
  },
  65464: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CreateScreenshot: () => lx,
      CreateScreenshotAsync: () => ex,
      CreateScreenshotForFrameGraphAsync: () => Ux,
      CreateScreenshotUsingRenderTarget: () => Ex,
      CreateScreenshotUsingRenderTargetAsync: () => Rx,
      CreateScreenshotWithResizeAsync: () => px,
      RegisterScreenshotTools: () => wx,
      ScreenshotTools: () => Lx
    });
    var rx = Ox(43225),
      Kx = Ox(55208),
      hx = Ox(55181),
      cx = Ox(42758),
      Jx = Ox(55188),
      tx = Ox(39456),
      Sx = Ox(39428);
    class Dx extends Jx.g {
      static _GetDefines(xx) {
        if (!xx) return null;
        return xx.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
      }
      _gatherImports(xx, Hx) {
        xx ? (this._webGPUReady = !0, Hx.push(Promise.all([Ox.e(698).then((() => Ox(65700))), Ox.e(699).then((() => Ox(65706)))]))) : Hx.push(Promise.all([Ox.e(700).then((() => Ox(65708))), Ox.e(701).then((() => Ox(65711)))]))
      }
      constructor(xx) {
        const Hx = {
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: xx,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || tx.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          vertexShader: Dx.VertexUrl,
          fragmentShader: Dx.FragmentUrl,
          uniforms: Dx.Uniforms
        };
        super({
          ...Hx,
          defines: Dx._GetDefines(Hx.engine)
        }), this.texelSize = new Sx.m(0, 0)
      }
      bind() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        super.bind(xx), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
      }
    }
    Dx.VertexUrl = "fxaa", Dx.FragmentUrl = "fxaa", Dx.Uniforms = ["texelSize"];
    class ox extends hx.c {
      getClassName() {
        return "FxaaPostProcess"
      }
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          hx = arguments.length > 4 ? arguments[4] : void 0,
          cx = arguments.length > 5 ? arguments[5] : void 0,
          Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const tx = {
          uniforms: Dx.Uniforms,
          size: "number" === typeof Hx ? Hx : void 0,
          camera: Ox,
          samplingMode: Kx || rx.c.BILINEAR_SAMPLINGMODE,
          engine: hx,
          reusable: cx,
          textureType: Jx,
          ...Hx
        };
        super(xx, Dx.FragmentUrl, {
          effectWrapper: "number" !== typeof Hx && Hx.effectWrapper ? void 0 : new Dx(xx, hx, tx),
          ...tx
        }), this.onApplyObservable.add((xx => {
          this._effectWrapper.texelSize = this.texelSize
        }))
      }
      static _Parse(xx, Hx, Ox, rx) {
        return cx.c.Parse((() => new ox(xx.name, xx.options, Hx, xx.renderTargetSamplingMode, Ox.rj(), xx.reusable)), xx, Ox, rx)
      }
    }
    var ix = Ox(41066),
      Xx = Ox(42853),
      Ix = Ox(55215),
      jx = Ox(55201),
      Nx = Ox(42610);
    const Ax = 0;
    class fx {
      constructor(xx, Hx, Ox) {
        this.name = xx, this._parentTask = Hx, this._context = Ox, this.disabled = !1
      }
      setInitializeFunc(xx) {
        this._initFunc = xx
      }
      setExecuteFunc(xx) {
        this._executeFunc = xx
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
    class Tx extends fx {
      static IsObjectListPass(xx) {
        return void 0 !== xx.setObjectList
      }
      get objectList() {
        return this._objectList
      }
      setObjectList(xx) {
        this._objectList = xx
      }
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, Ox), this._engine = rx
      }
      _isValid() {
        const xx = super._isValid();
        return xx || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
      }
    }
    class ax extends fx {
      static IsRenderPass(xx) {
        return void 0 !== xx.setRenderTarget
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
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, Ox), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = rx
      }
      setRenderTarget(xx) {
        this._renderTarget = xx
      }
      setRenderTargetDepth(xx) {
        this._renderTargetDepth = xx
      }
      addDependencies(xx) {
        if (void 0 !== xx)
          if (Array.isArray(xx))
            for (const Hx of xx) this._dependencies.add(Hx);
          else this._dependencies.add(xx)
      }
      collectDependencies(xx) {
        const Hx = this._dependencies.keys();
        for (let Ox = Hx.next(); !0 !== Ox.done; Ox = Hx.next()) xx.add(Ox.value);
        if (void 0 !== this._renderTarget)
          if (Array.isArray(this._renderTarget))
            for (const Ox of this._renderTarget) void 0 !== Ox && xx.add(Ox);
          else xx.add(this._renderTarget);
        void 0 !== this._renderTargetDepth && xx.add(this._renderTargetDepth)
      }
      setOutputLayerAndFaceIndices(xx) {
        const Hx = this.frameGraphRenderTarget.renderTargetWrapper;
        if (Hx)
          for (const Ox of xx) Hx.setLayerAndFaceIndex(Ox.targetIndex, Ox.layerIndex, Ox.faceIndex)
      }
      _initialize() {
        this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
      }
      _execute() {
        this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
      }
      _isValid() {
        const xx = super._isValid();
        return xx || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
      }
      _dispose() {
        this._frameGraphRenderTarget?.dispose()
      }
    }
    var Px = Ox(39463);
    class zx {
      get name() {
        return this._name
      }
      set name(xx) {
        this._name = xx
      }
      get disabled() {
        return this._disabled
      }
      set disabled(xx) {
        this._disabled = xx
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
      constructor(xx, Hx) {
        this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new Px.c, this.onBeforeTaskExecute = new Px.c, this.onAfterTaskExecute = new Px.c, this.name = xx, this._frameGraph = Hx, this._reset()
      }
      _reset() {
        for (const xx of this._passes) xx._dispose();
        for (const xx of this._passesDisabled) xx._dispose();
        this._passes.length = 0, this._passesDisabled.length = 0
      }
      _addPass(xx, Hx) {
        Hx ? this._passesDisabled.push(xx) : this._passes.push(xx)
      }
      _checkTask() {
        let xx, Hx = null,
          Ox = null;
        for (const Jx of this._passes) {
          const rx = Jx._isValid();
          if (rx) throw new Error(`Pass "${Jx.name}" is not valid. ${rx}`);
          if (ax.IsRenderPass(Jx)) {
            const xx = Array.isArray(Jx.renderTarget) ? Jx.renderTarget : [Jx.renderTarget];
            Hx = [];
            for (const Ox of xx) void 0 !== Ox && Hx.push(this._frameGraph.textureManager.getTextureFromHandle(Ox));
            Ox = void 0 !== Jx.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Jx.renderTargetDepth) : null
          } else Tx.IsObjectListPass(Jx) && (xx = Jx.objectList)
        }
        let rx, Kx = null,
          hx = [],
          cx = null;
        for (const Jx of this._passesDisabled) {
          const xx = Jx._isValid();
          if (xx) throw new Error(`Pass "${Jx.name}" is not valid. ${xx}`);
          if (ax.IsRenderPass(Jx)) {
            const xx = Array.isArray(Jx.renderTarget) ? Jx.renderTarget : [Jx.renderTarget];
            Kx = [];
            for (const Hx of xx) void 0 !== Hx && Kx.push(this._frameGraph.textureManager.getTextureFromHandle(Hx));
            hx = xx, cx = void 0 !== Jx.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(Jx.renderTargetDepth) : null
          } else Tx.IsObjectListPass(Jx) && (rx = Jx.objectList)
        }
        if (this._passesDisabled.length > 0) {
          if (!this._checkSameRenderTarget(Hx, Kx)) {
            let xx = !0;
            for (const Hx of hx)
              if (void 0 !== Hx && !this._frameGraph.textureManager.isHistoryTexture(Hx)) {
                xx = !1;
                break
              } if (!xx) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
          }
          if (Ox !== cx && null !== cx) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
          if (xx !== rx && null !== rx) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
        }
      }
      _execute() {
        const xx = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
        this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const Hx of xx) Hx._execute()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
        this.onAfterTaskExecute.notifyObservers(this)
      }
      _initializePasses() {
        this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
        try {
          for (const xx of this._passes) xx._initialize();
          for (const xx of this._passesDisabled) xx._initialize()
        } finally {
          this._frameGraph.engine._debugPopGroup?.()
        }
      }
      _checkSameRenderTarget(xx, Hx) {
        if (null === xx || null === Hx) return xx === Hx;
        if (xx.length !== Hx.length) return !1;
        for (let Ox = 0; Ox < xx.length; Ox++)
          if (xx[Ox] !== Hx[Ox]) return !1;
        return !0
      }
    }
    class Wx extends zx {
      get alphaMode() {
        return this.postProcess.alphaMode
      }
      set alphaMode(xx) {
        this.postProcess.alphaMode = xx
      }
      get drawWrapper() {
        return this._postProcessDrawWrapper
      }
      constructor(xx, Hx, Ox) {
        super(xx, Hx), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Ox, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture = this._frameGraph.textureManager.createDanglingHandle(), this.outputDepthAttachmentTexture = this._frameGraph.textureManager.createDanglingHandle()
      }
      isReady() {
        return this.postProcess.isReady()
      }
      getClassName() {
        return "FrameGraphPostProcessTask"
      }
      record() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
        const rx = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
        if (rx && (rx.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, rx), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentTexture, this.depthAttachmentTexture), rx) {
          const xx = this._frameGraph.textureManager.getTextureAbsoluteDimensions(rx);
          this._sourceWidth = xx.width, this._sourceHeight = xx.height
        }
        const Kx = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
        this._outputWidth = Kx.size.width, this._outputHeight = Kx.size.height;
        const hx = this._frameGraph.addRenderPass(this.name);
        if (hx.depthReadOnly = this.depthReadOnly, hx.stencilReadOnly = this.stencilReadOnly, hx.addDependencies(this.sourceTexture), hx.setRenderTarget(this.outputTexture), hx.setRenderTargetDepth(this.depthAttachmentTexture), hx.setExecuteFunc((xx => {
            xx.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && xx.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Hx?.(xx), this.viewport && xx.setViewport(this.viewport), xx.applyFullScreenEffect(this._postProcessDrawWrapper, (() => {
              void 0 !== this.sourceTexture && xx.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), Ox?.(xx), this.postProcess.bind()
            }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), xx.restoreDefaultFramebuffer(), xx.popDebugGroup()
          })), !xx) {
          const xx = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
          xx.depthReadOnly = this.depthReadOnly, xx.stencilReadOnly = this.stencilReadOnly, xx.addDependencies(this.sourceTexture), xx.setRenderTarget(this.outputTexture), xx.setRenderTargetDepth(this.depthAttachmentTexture), xx.setExecuteFunc((xx => {
            void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && xx.setViewport(this.viewport), xx.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
          }))
        }
        return hx
      }
      dispose() {
        this.postProcess.dispose(), super.dispose()
      }
    }
    class Yx extends Wx {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, Ox || new Dx(xx, Hx.engine))
      }
      getClassName() {
        return "FrameGraphFXAATask"
      }
      record() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = super.record(xx, Hx, Ox);
        return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, rx
      }
    }
    var Fx = Ox(55213);
    class ux extends Wx {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, Ox || new Fx.h(xx, Hx.engine))
      }
      getClassName() {
        return "FrameGraphPassTask"
      }
    }
    var dx = Ox(42849),
      Gx = Ox(42946),
      bx = Ox(42906),
      Mx = Ox(43011),
      Qx = Ox(39555);
    class mx {
      getRenderCamera(xx) {
        if (this._renderCamera) return this._renderCamera;
        {
          let Hx;
          return Hx = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, xx && Hx && Hx.isRigCamera ? Hx.rigParent : Hx
        }
      }
      setRenderCamera(xx) {
        this._renderCamera = xx
      }
      _getSharedGizmoLight() {
        return this._sharedGizmoLight || (this._sharedGizmoLight = new Mx.c("shared gizmo light", new Sx.n(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Qx.e.Gray()), this._sharedGizmoLight
      }
      static get DefaultUtilityLayer() {
        return null == mx._DefaultUtilityLayer ? mx._CreateDefaultUtilityLayerFromScene(tx.c.LastCreatedScene) : mx._DefaultUtilityLayer
      }
      static _CreateDefaultUtilityLayerFromScene(xx) {
        return mx._DefaultUtilityLayer = new mx(xx), mx._DefaultUtilityLayer.originalScene.gL.addOnce((() => {
          mx._DefaultUtilityLayer = null
        })), mx._DefaultUtilityLayer
      }
      static get DefaultKeepDepthUtilityLayer() {
        return null == mx._DefaultKeepDepthUtilityLayer ? mx._CreateDefaultKeepUtilityLayerFromScene(tx.c.LastCreatedScene) : mx._DefaultKeepDepthUtilityLayer
      }
      static _CreateDefaultKeepUtilityLayerFromScene(xx) {
        return mx._DefaultKeepDepthUtilityLayer = new mx(xx), mx._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, mx._DefaultKeepDepthUtilityLayer.originalScene.gL.addOnce((() => {
          mx._DefaultKeepDepthUtilityLayer = null
        })), mx._DefaultKeepDepthUtilityLayer
      }
      constructor(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.originalScene = xx, this.handleEvents = Hx, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.processAllEvents = !1, this.pickingEnabled = !0, this.onPointerOutObservable = new Px.c, this.utilityLayerScene = new dx.i(xx.rj(), {
          virtual: !0,
          useFloatingOrigin: xx.floatingOriginMode
        }), this.utilityLayerScene.useRightHandedSystem = xx.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Hx && (this._originalPointerObserver = xx.onPrePointerObservable.add((Hx => {
          if (!this.utilityLayerScene.activeCamera) return;
          if (!this.pickingEnabled) return;
          if (!this.processAllEvents && Hx.type !== Gx.d.POINTERMOVE && Hx.type !== Gx.d.POINTERUP && Hx.type !== Gx.d.POINTERDOWN && Hx.type !== Gx.d.POINTERDOUBLETAP) return;
          this.utilityLayerScene.pointerX = xx.pointerX, this.utilityLayerScene.pointerY = xx.pointerY;
          const Ox = Hx.event;
          if (xx.isPointerCaptured(Ox.pointerId)) return void(this._pointerCaptures[Ox.pointerId] = !1);
          const rx = Ox => {
              let rx;
              if (Hx.nearInteractionPickingInfo) rx = Hx.nearInteractionPickingInfo.pickedMesh.qL() == Ox ? Hx.nearInteractionPickingInfo : new bx.b;
              else if (Ox !== this.utilityLayerScene && Hx.originalPickingInfo) rx = Hx.originalPickingInfo;
              else {
                let Kx = null;
                this._renderCamera && (Kx = Ox._activeCamera, Ox._activeCamera = this._renderCamera, Hx.ray = null), rx = Hx.ray ? Ox.pickWithRay(Hx.ray) : Ox.EX(xx.pointerX, xx.pointerY), Kx && (Ox._activeCamera = Kx)
              }
              return rx
            },
            Kx = rx(this.utilityLayerScene);
          if (!Hx.ray && Kx && (Hx.ray = Kx.ray), Hx.originalPickingInfo?.aimTransform && Kx && (Kx.aimTransform = Hx.originalPickingInfo.aimTransform, Kx.gripTransform = Hx.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Hx), this.onlyCheckPointerDownEvents && Hx.type != Gx.d.POINTERDOWN) return Hx.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Gx.k(Hx.type, Hx.event, Kx), Hx.type), void(Hx.type === Gx.d.POINTERUP && this._pointerCaptures[Ox.pointerId] && (this._pointerCaptures[Ox.pointerId] = !1));
          if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Kx && Kx.hit && (Hx.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Gx.k(Hx.type, Hx.event, Kx), Hx.type), Hx.skipOnPointerObservable = !0);
          else {
            const Ox = rx(xx),
              hx = Hx.event;
            Ox && Kx && (0 === Kx.distance && Ox.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Ox.pickedMesh) ? (this._notifyObservers(Hx, Ox, hx), Hx.skipOnPointerObservable = !0) : Hx.type === Gx.d.POINTERDOWN ? (this._pointerCaptures[hx.pointerId] = !0, this._notifyObservers(Hx, Ox, hx)) : Hx.type !== Gx.d.POINTERMOVE && Hx.type !== Gx.d.POINTERUP || (this._lastPointerEvents[hx.pointerId] && (this.onPointerOutObservable.notifyObservers(hx.pointerId), delete this._lastPointerEvents[hx.pointerId]), this._notifyObservers(Hx, Ox, hx)) : !this._pointerCaptures[hx.pointerId] && (Kx.distance < Ox.distance || 0 === Ox.distance) ? (this._notifyObservers(Hx, Kx, hx), Hx.skipOnPointerObservable || (Hx.skipOnPointerObservable = Kx.distance > 0)) : !this._pointerCaptures[hx.pointerId] && Kx.distance >= Ox.distance && (this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Ox.pickedMesh) ? (this._notifyObservers(Hx, Ox, hx), Hx.skipOnPointerObservable = !0) : (Hx.type !== Gx.d.POINTERMOVE && Hx.type !== Gx.d.POINTERUP || this._lastPointerEvents[hx.pointerId] && (this.onPointerOutObservable.notifyObservers(hx.pointerId), delete this._lastPointerEvents[hx.pointerId]), this._notifyObservers(Hx, Kx, hx))), Hx.type === Gx.d.POINTERUP && this._pointerCaptures[hx.pointerId] && (this._pointerCaptures[hx.pointerId] = !1))
          }
        })), this._originalPointerObserver && xx.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, Ox || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((xx => {
          this.shouldRender && xx == this.getRenderCamera() && this.render()
        }))), this._sceneDisposeObserver = this.originalScene.gL.add((() => {
          this.dispose()
        })), this._updateCamera()
      }
      _notifyObservers(xx, Hx, Ox) {
        xx.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Gx.k(xx.type, xx.event, Hx), xx.type), this._lastPointerEvents[Ox.pointerId] = !0)
      }
      render() {
        if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
          const xx = this.utilityLayerScene.activeCamera.qL(),
            Hx = this.utilityLayerScene.activeCamera;
          Hx._scene = this.utilityLayerScene, Hx.leftCamera && (Hx.leftCamera._scene = this.utilityLayerScene), Hx.rightCamera && (Hx.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Hx._scene = xx, Hx.leftCamera && (Hx.leftCamera._scene = xx), Hx.rightCamera && (Hx.rightCamera._scene = xx)
        }
      }
      dispose() {
        this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.gL.remove(this._sceneDisposeObserver), this._originalPointerObserver && this.originalScene.onPrePointerObservable.remove(this._originalPointerObserver), this.utilityLayerScene.dispose()
      }
      _updateCamera() {
        this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
      }
    }
    mx._DefaultUtilityLayer = null, mx._DefaultKeepDepthUtilityLayer = null;
    const sx = {
      FindMainCamera: function(xx) {
        return xx.findMainCamera()
      },
      FindMainObjectRenderer: function(xx) {
        return xx.findMainObjectRenderer()
      },
      CreateUtilityLayerRenderer: function(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = xx.oN,
          rx = new mx(Ox, Hx, !0);
        rx.utilityLayerScene.activeCamera = Ox.activeCamera;
        let Kx = sx.FindMainCamera(Ox.frameGraph);
        !Kx && Ox.cameras.length > 0 && (Kx = Ox.cameras[0]), Kx && (rx.setRenderCamera(Kx), rx.utilityLayerScene.activeCamera = Kx);
        const hx = Ox.onAfterRenderObservable.add((() => {
          rx.render()
        }));
        return rx.utilityLayerScene.gL.addOnce((() => {
          Ox.onAfterRenderObservable.remove(hx)
        })), rx
      }
    };
    let nx = null;

    function lx(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cx = arguments.length > 6 ? arguments[6] : void 0,
        Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
      const {
        height: Sx,
        width: Dx
      } = qx(xx, Hx, Ox);
      if (!Sx || !Dx) return void ix.d.Error("Invalid 'size' parameter !");
      const ox = Hx.qL();
      let Ix = ox.activeCamera !== Hx;
      if (ox.frameGraph) {
        const xx = sx.FindMainObjectRenderer(ox.frameGraph);
        xx && (Ix = xx.camera !== Hx)
      }
      Ix ? Ex(xx, Hx, Ox, (xx => {
        if (hx) {
          const Hx = new Blob([xx]);
          Xx.h.DownloadBlob(Hx), rx && rx("")
        } else rx && rx(xx)
      }), Kx, 1, xx.getCreationOptions().antialias, void 0, void 0, void 0, void 0, cx) : xx.onEndFrameObservable.addOnce((() => {
        nx || (nx = document.createElement("canvas")), nx.width = Dx, nx.height = Sx;
        const Hx = nx.getContext("2d"),
          Ox = xx.getRenderingCanvas();
        if (!Hx || !Ox) return void ix.d.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
        const Ix = Ox.width,
          jx = Ox.height,
          Nx = nx.width,
          Ax = nx.height,
          fx = Nx / Ix,
          Tx = Ax / jx,
          ax = Jx ? Math.max(fx, Tx) : Math.min(fx, Tx),
          Px = Ix * ax,
          zx = jx * ax,
          Wx = (Nx - Px) / 2,
          Yx = (Ax - zx) / 2;
        Hx.save(), Hx.fillStyle = tx ? ox.clearColor.toHexString() : "rgba(0, 0, 0, 0)", Hx.fillRect(0, 0, Dx, Sx), Hx.restore(), Hx.drawImage(Ox, 0, 0, Ix, jx, Wx, Yx, Px, zx), hx ? (Xx.h.EncodeScreenshotCanvasData(nx, void 0, Kx, void 0, cx), rx && rx("")) : Xx.h.EncodeScreenshotCanvasData(nx, rx, Kx, void 0, cx)
      }))
    }
    async function ex(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Kx = arguments.length > 4 ? arguments[4] : void 0,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      return await new Promise(((tx, Sx) => {
        lx(xx, Hx, Ox, (xx => {
          "undefined" !== typeof xx ? tx(xx) : Sx(new Error("Data is undefined"))
        }), rx, Jx, Kx, hx, cx)
      }))
    }
    async function px(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        hx = arguments.length > 5 ? arguments[5] : void 0,
        cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return await new Promise((Jx => {
        lx(xx, Hx, {
          width: Ox,
          height: rx
        }, (() => {
          Jx()
        }), Kx, !0, hx, cx)
      }))
    }

    function Ex(xx, Hx, hx, cx) {
      let Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        tx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
        Sx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Dx = arguments.length > 7 ? arguments[7] : void 0,
        Xx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ax = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        fx = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
        Tx = arguments.length > 11 ? arguments[11] : void 0,
        ax = arguments.length > 12 ? arguments[12] : void 0,
        Px = arguments.length > 13 ? arguments[13] : void 0,
        zx = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
        Wx = arguments.length > 15 ? arguments[15] : void 0;
      const Yx = Hx.qL();
      if (Yx.frameGraph) return void Ux(Yx.frameGraph, Hx, hx, Jx, tx, Sx, Dx, Tx, Px, !cx).then((xx => {
        cx && cx(xx)
      }));
      const {
        height: Fx,
        width: ux,
        finalWidth: dx,
        finalHeight: Gx
      } = qx(xx, Hx, hx), bx = {
        width: ux,
        height: Fx
      };
      if (!Fx || !ux) return void ix.d.Error("Invalid 'size' parameter !");
      xx.skipFrameRender = !0;
      const Mx = xx.getRenderWidth,
        Qx = xx.getRenderHeight;
      xx.getRenderWidth = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && xx._currentRenderTarget ? xx._currentRenderTarget.width : ux
      }, xx.getRenderHeight = function() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && xx._currentRenderTarget ? xx._currentRenderTarget.height : Fx
      }, xx.onResizeObservable.hasObservers() && xx.onResizeObservable.notifyObservers(xx);
      const mx = new Kx.b("screenShot", bx, Yx, !1, !1, 0, !1, rx.c.BILINEAR_SAMPLINGMODE, void 0, Ax, void 0, void 0, void 0, tx);
      mx.renderList = Yx.meshes.slice(), mx.samples = tx, mx.renderSprites = Xx, mx.activeCamera = Hx, mx.forceLayerMaskCheck = fx, ax?.(mx);
      const sx = Px || Ix.DumpData,
        nx = () => {
          Yx.incrementRenderId(), Yx.resetCachedMaterial(), (0, Nx.e)((() => mx.isReadyForRendering() && Hx.isReady(!0)), (() => {
            xx.onEndFrameObservable.addOnce((() => {
              dx === ux && Gx === Fx ? mx.readPixels(void 0, void 0, void 0, !1).then((xx => {
                sx(ux, Fx, xx, cx, Jx, Dx, !0, void 0, Tx), mx.dispose()
              })) : (xx.isWebGPU ? Ox.e(694).then((() => Ox(65662))) : Ox.e(695).then((() => Ox(65668)))).then((async () => await (0, jx.e)("pass", mx.getInternalTexture(), Yx, void 0, void 0, void 0, dx, Gx).then((Hx => {
                xx._readTexturePixels(Hx, dx, Gx, -1, 0, null, !0, !1, 0, 0).then((xx => {
                  sx(dx, Gx, xx, cx, Jx, Dx, !0, void 0, Tx), Hx.dispose()
                }))
              }))))
            })), Yx.incrementRenderId(), Yx.resetCachedMaterial();
            const rx = Yx.activeCamera,
              Kx = Yx.activeCameras,
              hx = Hx.outputRenderTarget,
              tx = Yx.spritesEnabled;
            Yx.activeCamera = Hx, Yx.activeCameras = null, Hx.outputRenderTarget = mx, Yx.spritesEnabled = Xx;
            const Sx = Yx.meshes;
            Yx.meshes = mx.renderList || Yx.meshes;
            try {
              Yx.render()
            } finally {
              Yx.activeCamera = rx, Yx.activeCameras = Kx, Hx.outputRenderTarget = hx, Yx.spritesEnabled = tx, Yx.meshes = Sx, xx.getRenderWidth = Mx, xx.getRenderHeight = Qx, xx.onResizeObservable.hasObservers() && xx.onResizeObservable.notifyObservers(xx), Hx.getProjectionMatrix(!0), xx.skipFrameRender = !1
            }
          }), (() => {
            xx.skipFrameRender = !1, xx.getRenderWidth = Mx, xx.getRenderHeight = Qx, Wx?.()
          }), void 0, zx)
        };
      if (Sx) {
        const xx = new ox("antialiasing", 1, Yx.activeCamera);
        mx.addPostProcess(xx), xx.autoClear = !0, xx.onEffectCreatedObservable.addOnce((xx => {
          xx.isReady() ? nx() : xx.onCompiled = () => {
            nx()
          }
        }))
      } else nx()
    }
    async function Rx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cx = arguments.length > 6 ? arguments[6] : void 0,
        Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Sx = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
        Dx = arguments.length > 10 ? arguments[10] : void 0,
        ox = arguments.length > 11 ? arguments[11] : void 0,
        ix = arguments.length > 12 ? arguments[12] : void 0;
      return await new Promise(((Xx, Ix) => {
        Ex(xx, Hx, Ox, (xx => {
          "undefined" !== typeof xx ? Xx(xx) : Ix(new Error("Data is undefined"))
        }), rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix)
      }))
    }
    async function Ux(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cx = arguments.length > 6 ? arguments[6] : void 0,
        Jx = arguments.length > 7 ? arguments[7] : void 0,
        tx = arguments.length > 8 ? arguments[8] : void 0,
        Sx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Dx = arguments.length > 10 ? arguments[10] : void 0;
      const ox = xx.engine,
        ix = xx.textureManager,
        {
          height: Xx,
          width: jx,
          finalWidth: Nx,
          finalHeight: fx
        } = qx(ox, Hx, Ox),
        Tx = {
          width: jx,
          height: Xx
        },
        ax = tx || Ix.DumpData,
        Px = xx.tasks,
        zx = Px.length,
        Wx = xx.pausedExecution,
        Fx = ox.getCaps().parallelShaderCompile;
      ix.setBackBufferTextures(0, 0, {
        size: Tx,
        options: {
          createMipMaps: !1,
          samples: Kx,
          types: [0],
          formats: [5],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot color"]
        },
        sizeIsPercentage: !1
      }, {
        size: Tx,
        options: {
          createMipMaps: !1,
          samples: Kx,
          types: [0],
          formats: [ox.isStencilEnable ? 13 : 14],
          useSRGBBuffers: [!1],
          creationFlags: [0],
          labels: ["screenshot depth"]
        },
        sizeIsPercentage: !1
      });
      let dx = Ax;
      if (hx) {
        const Hx = new Yx("fxaa", xx);
        Hx.sourceTexture = dx, dx = Hx.outputTexture, xx.addTask(Hx)
      }
      if (Nx !== jx || fx !== Xx) {
        const Hx = new ux("pass", xx);
        Hx.sourceTexture = dx, Hx.targetTexture = xx.textureManager.createRenderTargetTexture("pass_output", {
          size: {
            width: Nx,
            height: fx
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
        }), dx = Hx.outputTexture, xx.addTask(Hx)
      }
      const Gx = sx.FindMainObjectRenderer(xx);
      let bx = null;
      Gx && (bx = Gx.camera, Gx.camera = Hx), ox.getCaps().parallelShaderCompile = void 0, await xx.buildAsync();
      const Mx = Dx ?? (ix.hasHistoryTextures ? 32 : 1);
      for (let Ix = 0; Ix < Mx; ++Ix) xx.execute();
      xx.pausedExecution = !0, ox.getCaps().parallelShaderCompile = Fx;
      for (let Ix = zx; Ix < Px.length; ++Ix) xx.tasks[Ix].dispose();
      xx.tasks.length = zx, Gx && bx && (Gx.camera = bx);
      const Qx = xx.textureManager.getTextureFromHandle(dx);
      return Qx.incrementReferences(), ix.resetBackBufferTextures(), await xx.buildAsync(), xx.pausedExecution = Wx, new Promise((xx => {
        ox._readTexturePixels(Qx, Nx, fx, -1, 0, null, !0, !1, 0, 0).then((async Hx => {
          Qx.dispose(), ax(Nx, fx, Hx, Sx ? void 0 : Hx => xx(Hx), rx, cx, !0, void 0, Jx), Sx && xx(null)
        }))
      }))
    }

    function qx(xx, Hx, Ox) {
      let rx = 0,
        Kx = 0,
        hx = 0,
        cx = 0;
      if ("object" === typeof Ox) {
        const Jx = Ox.precision ? Math.abs(Ox.precision) : 1;
        Ox.width && Ox.height ? (rx = Ox.height * Jx, Kx = Ox.width * Jx) : Ox.width && !Ox.height ? (Kx = Ox.width * Jx, rx = Math.round(Kx / xx.getAspectRatio(Hx))) : Ox.height && !Ox.width ? (rx = Ox.height * Jx, Kx = Math.round(rx * xx.getAspectRatio(Hx))) : (Kx = Math.round(xx.getRenderWidth() * Jx), rx = Math.round(Kx / xx.getAspectRatio(Hx))), Ox.finalWidth && Ox.finalHeight ? (cx = Ox.finalHeight, hx = Ox.finalWidth) : Ox.finalWidth && !Ox.finalHeight ? (hx = Ox.finalWidth, cx = Math.round(hx / xx.getAspectRatio(Hx))) : Ox.finalHeight && !Ox.finalWidth ? (cx = Ox.finalHeight, hx = Math.round(cx * xx.getAspectRatio(Hx))) : (hx = Kx, cx = rx)
      } else isNaN(Ox) || (rx = Ox, Kx = Ox, hx = Ox, cx = Ox);
      return Kx && (Kx = Math.floor(Kx)), rx && (rx = Math.floor(rx)), hx && (hx = Math.floor(hx)), cx && (cx = Math.floor(cx)), {
        height: 0 | rx,
        width: 0 | Kx,
        finalWidth: 0 | hx,
        finalHeight: 0 | cx
      }
    }
    const Lx = {
      CreateScreenshot: lx,
      CreateScreenshotAsync: ex,
      CreateScreenshotWithResizeAsync: px,
      CreateScreenshotUsingRenderTarget: Ex,
      CreateScreenshotUsingRenderTargetAsync: Rx,
      CreateScreenshotForFrameGraphAsync: Ux
    };
    let Vx = !1;

    function wx() {
      if (Vx) return;
      Vx = !0;
      Xx.h.CreateScreenshot = lx, Xx.h.CreateScreenshotAsync = ex, Xx.h.CreateScreenshotUsingRenderTarget = Ex, Xx.h.CreateScreenshotUsingRenderTargetAsync = Rx
    }
    wx()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);