export const id = 283;
export const ids = [283];
export const modules = {
  57772: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Kt,
      g: () => Ut,
      i: () => bt,
      m: () => et
    });
    var Lt = ht(41327),
      Rt = ht(43006),
      At = ht(43e3);

    function bt(tt, pt, ht, Lt) {
      const Rt = At.w;
      pt.fill(0), tt.gravity.toArray(pt, Rt.gravity), tt.colorDead.toArray(pt, Rt.colorDead), ht[Rt.ramp] = tt.useRampGradients ? 1 : 0;
      const bt = tt.getColorGradients(),
        Ut = Tt(tt, bt, "colour", Lt);
      ht[Rt.colorCount] = Ut;
      for (let At = 0; At < Ut; At++) {
        var Gt;
        const tt = bt[Ot(bt, At)];
        pt[Rt.colorPositions + At] = tt.gradient, tt.color1.toArray(pt, Rt.color1 + 4 * At), (null !== (Gt = tt.color2) && void 0 !== Gt ? Gt : tt.color1).toArray(pt, Rt.color2 + 4 * At)
      }
      const et = tt.getVelocityGradients(),
        kt = Tt(tt, et, "sK", Lt);
      ht[Rt.velocityCount] = kt;
      for (let At = 0; At < kt; At++) qt(pt, Rt.sK + 4 * At, et[Ot(et, At)]);
      const mt = tt.useRampGradients ? tt.getColorRemapGradients() : null,
        rt = Tt(tt, mt, "colour remap", Lt);
      ht[Rt.remapCount] = rt;
      for (let At = 0; At < rt; At++) qt(pt, Rt.remap + 4 * At, mt[Ot(mt, At)])
    }

    function Ut() {
      return {
        key: [],
        texels: new Uint8Array(4 * At.m)
      }
    }
    const Gt = [];

    function et(tt, pt) {
      return kt(tt, Gt), !it(Gt, pt.key) && (pt.key.length = 0, pt.key.push(...Gt), pt.key.length > 0 && function(tt, pt) {
        for (let ht = 0; ht < At.m; ht++) Rt.i.GetCurrentGradient(ht / At.m, tt, ((tt, pt, ht) => {
          Lt.Color3.LerpToRef(tt.color, pt.color, ht, mt)
        })), pt[4 * ht] = 255 * mt.r, pt[4 * ht + 1] = 255 * mt.g, pt[4 * ht + 2] = 255 * mt.b, pt[4 * ht + 3] = 255
      }(tt.getRampGradients(), pt.texels), !0)
    }

    function kt(tt, pt) {
      pt.length = 0;
      const ht = tt.useRampGradients ? tt.getRampGradients() : null;
      if (null !== ht && void 0 !== ht && ht.length) {
        pt.push(ht.length);
        for (const tt of ht) pt.push(tt.gradient, tt.color.r, tt.color.g, tt.color.b)
      }
    }
    const mt = new Lt.Color3;

    function Tt(tt, pt, ht, Lt) {
      return pt ? pt.length > At.d ? (Lt(`particleStops:${ht}`, `GPU particles use the first 2 and last ${At.d-2} of more than ${At.d} ${ht} gradient stops (${tt.name})`), At.d) : pt.length : 0
    }

    function Ot(tt, pt) {
      return pt < 2 || tt.length <= At.d ? pt : tt.length - At.d + pt
    }
    const rt = new Float32Array(At.s),
      ft = new Uint32Array(rt.buffer);

    function Kt(tt, pt, ht) {
      return bt(tt, rt, ft, ht), pt && it(ft, pt) ? null : ft.slice()
    }

    function it(tt, pt) {
      if (tt.length !== pt.length) return !1;
      for (let ht = 0; ht < tt.length; ht++)
        if (tt[ht] !== pt[ht]) return !1;
      return !0
    }

    function qt(tt, pt, ht) {
      var Lt;
      tt[pt] = ht.gradient, tt[pt + 1] = ht.factor1, tt[pt + 2] = null !== (Lt = ht.factor2) && void 0 !== Lt ? Lt : ht.factor1
    }
  },
  45962: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      const Lt = pt * pt * 4,
        Rt = tt[0].layers,
        At = Rt * (tt.length - 1) + tt[tt.length - 1].layers,
        bt = new Uint8Array(At * Lt);
      tt.forEach(((pt, ht) => {
        const At = ht + 1 < tt.length ? Math.min(pt.layers, Rt) : pt.layers;
        bt.set(new Uint8Array(pt.pixels.buffer, pt.pixels.byteOffset, At * Lt), ht * Rt * Lt)
      }));
      const Ut = Math.max(1, Math.min(At, ht || At));
      if (Ut === At) return [{
        pixels: bt,
        layers: At
      }];
      const Gt = [];
      for (let et = 0; et < At; et += Ut) {
        const tt = Math.min(At, et + Ut);
        Gt.push({
          pixels: bt.slice(et * Lt, tt * Lt),
          layers: tt - et
        })
      }
      return Gt
    }
    ht.d(pt, {
      e: () => Lt,
      f: () => At
    });
    const Rt = new WeakMap;

    function At(tt, pt, ht) {
      var Lt, At;
      const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
      Rt.set(tt, bt);
      const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
      bt.set(pt[0], Ut);
      const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
      if (Gt) return Gt.built;
      const et = {
        urls: [...pt],
        built: ht()
      };
      return Ut.push(et), et.built.catch((() => {
        Ut.splice(Ut.indexOf(et), 1)
      })), et.built
    }
  },
  57766: (tt, pt, ht) => {
    function Lt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const pt = new Set;
      return (ht, Lt) => {
        pt.has(ht) || (pt.add(ht), console.warn(tt + Lt))
      }
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  57825: (tt, pt, ht) => {
    ht.d(pt, {
      createLiteRendererAsync: () => Sk,
      liteBabylonBackend: () => vt,
      setPipelineFailureHook: () => Gp
    });
    var Lt = ht(41327),
      Rt = ht(41689),
      At = ht(42113),
      bt = ht(41384),
      Ut = ht(42123);
    class Gt extends Ut.e {
      constructor() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        super(...pt), this.color = new Lt.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: pt[0].bJ().getUniqueId(),
          shaderPath: "color",
          fillMode: 4,
          sideOrientation: null,
          alphaMode: 2,
          forceDepthWrite: !1,
          disableDepthWrite: !1,
          backFaceCulling: !0,
          cullBackFaces: !0,
          depthFunction: 0,
          zOffset: 0,
          zOffsetUnits: 0,
          disableColorWrite: !1,
          getClassName: () => "ShaderMaterial",
          needAlphaBlendingForMesh: tt => tt.visibility < 1 || tt.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const et = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      kt = tt => 1 << et.indexOf(tt),
      mt = kt("VERTEXCOLOR"),
      Tt = kt("INSTANCES"),
      Ot = kt("THIN_INSTANCES"),
      rt = kt("INSTANCESCOLOR"),
      ft = kt("FOG"),
      Kt = kt("LITE_FRONT_LAYER");

    function it(tt, pt, ht, Lt) {
      let Rt = 0;
      return tt.isVerticesDataPresent("color") && (Rt |= mt), "none" !== pt && (Rt |= Tt), "thin" === pt && (Rt |= Ot, tt.isVerticesDataPresent("instanceColor") && (Rt |= rt)), Lt.fogEnabled && tt.applyFog && 0 !== Lt.fogMode && (Rt |= ft), ht >= 1 && (Rt |= Kt), Rt
    }

    function qt(tt, pt) {
      tt.updateColor4("color", pt.color, pt.alpha)
    }
    var ot = ht(42038),
      It = ht(41478);
    var Qt = ht(41398),
      Yt = ht(41342),
      Bt = ht(42024),
      Dt = ht(42033),
      Mt = ht(41376),
      Ct = ht(41378),
      jt = ht(41388);
    const lt = Yt.c.GLSL;
    class Xt {
      constructor(tt, pt) {
        this.name = tt, this.bK = pt, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.iJ = {
          addOnce: tt => {
            this.disposers.push(tt)
          }
        }, this.uniqueId = pt.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      bJ() {
        return this.bK
      }
      getClassName() {
        return "LiteMaterial"
      }
      freeze() {
        this.checkReadyOnlyOnce = !0
      }
      unfreeze() {
        this.checkReadyOnlyOnce = !1
      }
      markDirty() {}
      get fillMode() {
        return this.model.fillMode
      }
      needAlphaBlendingForMesh(tt) {
        return (0, Mt.P)(this.model, tt.visibility, tt.hasVertexAlpha)
      }
      needAlphaTestingForMesh(tt) {
        return (0, Mt.S)(this.model, tt.visibility, tt.hasVertexAlpha)
      }
      dispose() {
        (0, It.m)(this);
        for (const tt of this.disposers.splice(0)) tt()
      }
      get model() {
        return (0, Mt.$)(this)
      }
    }
    const st = new WeakSet;

    function dt(tt) {
      return st.has(tt)
    }

    function Wt(tt) {
      st.add(tt)
    }
    const ut = {
      create: (tt, pt) => ((0, Qt.m)(tt, new Xt(tt.name, pt)), Ct.d.defines()),
      write: () => {},
      addFeature: (tt, pt) => {
        const ht = tt.mirror;
        pt.feature === Dt.i && pt.state.dirLightCount > 0 && (tt.disableLighting = !0, (0, Mt.Z)(tt)), "BLOXD_LIGHTING" in pt.defines && (0, It.j)(ht), pt.feature === Bt.e && ((0, ot.j)(pt.state, lt), function(tt, pt) {
          const ht = tt.bJ().Vr();
          setTimeout((() => {
            ht.atlasArrays(pt.sources).then((ht => {
              (0, ot.d)(tt, pt, ht.map((tt => ({
                atlas: tt,
                layers: tt.layers
              }))), ht[0].layerWidth, lt)
            })).catch((tt => {
              console.error("Failed to build the atlas's texture arrays", tt)
            }))
          }))
        }(ht, pt.state))
      },
      texture: (tt, pt, ht) => {
        let {
          data: Lt,
          sets: Rt
        } = ht;
        var At;
        (Wt(tt), Lt) && (tt.uvSet = null !== (At = null === Rt || void 0 === Rt ? void 0 : Rt.coordinatesIndex) && void 0 !== At ? At : 0, (0, Qt.bb)(tt.matrix, null !== Rt && void 0 !== Rt ? Rt : {}))
      },
      cube: Wt,
      canvas: (tt, pt, ht) => {
        let {
          width: Lt,
          height: Rt,
          mipmaps: At,
          samplingMode: bt = jt.g.trilinear,
          hasAlpha: Ut = !1,
          wrap: Gt = jt.c.clamp
        } = ht;
        const et = function(tt) {
            return tt.getContext("2d", {
              willReadFrequently: !0
            }), tt
          }(tt.Vr().createCanvas(Lt, Rt)),
          kt = new jt.h("2d", {
            kind: "canvas",
            width: Lt,
            height: Rt,
            canvas: et
          }, {
            samplingMode: bt,
            wrapU: Gt,
            wrapV: Gt,
            noMipmap: !At,
            invertY: !0
          });
        return kt.hasAlpha = Ut, Wt(kt), kt
      }
    };
    var Pt = ht(41501),
      gt = ht(41258);
    class Ft {
      constructor(tt, pt, ht) {
        this.engine = tt, this.clearColor = pt, this.ambientColor = ht, this.onBeforeRenderObservable = new gt.c, this.onBeforeCameraRenderObservable = new gt.c, this.onAfterRenderObservable = new gt.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.eW = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      Vr() {
        return this.engine
      }
      getUniqueId() {
        return ++this.lastId
      }
      getFrameId() {
        return this.frameId
      }
      getAnimationRatio() {
        return this.animationRatio
      }
      addPendingData(tt) {
        this.pending.push(tt)
      }
      removePendingData(tt) {
        const pt = this.pending.indexOf(tt); - 1 !== pt && this.pending.splice(pt, 1)
      }
      getWaitingItemsCount() {
        return this.pending.length
      }
      isReady() {
        return 0 === this.pending.length
      }
      getActiveMeshes() {
        return []
      }
      render() {
        this.frameId++, this.animationRatio = .06 * Math.max(1, Math.min(this.engine.getDeltaTime(), 1e3)), this.draw(), this.onAfterRenderObservable.notifyObservers(this)
      }
    }

    function nt() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const vt = {
      pbt: nt,
      gkt: (tt, pt) => {
        const ht = new Ft(tt.engine, Lt.d.FromArray(pt.clearColor), Lt.Color3.FromArray(pt.ambientColor));
        (0, bt.b)(ut, ht), tt.bK = ht,
          function(tt, pt) {
            const ht = Object.assign((0, Pt.k)(tt, "camera"), {
              layerMask: 268435455
            });
            tt.model.nodes.setWorldSource(ht.row, tt.model.view.worldMatrix), tt.camera = pt.activeCamera = ht
          }(tt, ht), (0, Rt.h)(tt, ((tt, pt, ht) => (0, At.g)(tt, pt, ht, Ut.e)))
      },
      dkt: () => {},
      setBabylonFog: () => {},
      nkt: nt,
      wkt: () => {},
      linesFromArrays: (tt, pt, ht) => (0, At.g)(tt, pt, ht, Gt),
      UK: () => {},
      Nkt: nt
    };
    var Zt = ht(57872),
      yt = ht(57882),
      Nt = ht(57898);
    class wt {
      constructor(tt) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const pt = new Promise((tt => {
          this.refused = tt
        }));
        this.deviceLost = Promise.race([tt, pt]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(tt) {
        (function(tt) {
          const {
            name: pt,
            message: ht
          } = null !== tt && void 0 !== tt ? tt : {};
          return "InvalidStateError" === pt && "string" === typeof ht && ht.startsWith("GPUDevice.")
        })(tt) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: tt.message,
          framesRefused: !0
        }))
      }
    }
    var xt = ht(45962),
      Ht = ht(43022);

    function Vt(tt) {
      return Math.max(4, 4 * Math.ceil(tt / 4))
    }

    function ct(tt, pt, ht, Lt) {
      const Rt = tt.createBuffer({
        label: Lt,
        size: Vt(pt.byteLength),
        usage: ht,
        mappedAtCreation: !0
      });
      return new Uint8Array(Rt.getMappedRange(), 0, pt.byteLength).set(new Uint8Array(pt.buffer, pt.byteOffset, pt.byteLength)), Rt.unmap(), Rt
    }

    function zt(tt, pt) {
      return Math.floor(Math.log2(Math.max(tt, pt))) + 1
    }

    function Et(tt, pt, ht, Lt, Rt, At) {
      const bt = tt.createTexture({
          label: At,
          size: {
            width: ht,
            height: Lt,
            depthOrArrayLayers: Rt
          },
          format: "rgba8unorm",
          mipLevelCount: zt(ht, Lt),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Ut = (pt, ht, Lt, At) => {
          tt.queue.writeTexture({
            texture: bt,
            mipLevel: ht
          }, pt, {
            bytesPerRow: 4 * Lt,
            rowsPerImage: At
          }, {
            width: Lt,
            height: At,
            depthOrArrayLayers: Rt
          })
        };
      Ut(pt, 0, ht, Lt);
      let Gt = 1;
      for (const et of function*(tt, pt, ht, Lt) {
          let Rt = tt,
            At = pt,
            bt = ht;
          for (; At > 1 || bt > 1;) {
            const tt = Math.max(1, At >> 1),
              pt = Math.max(1, bt >> 1),
              ht = new Uint8Array(tt * pt * Lt * 4),
              Ut = 4 * At;
            let Gt = 0;
            for (let et = 0; et < Lt; et++) {
              const Lt = et * Ut * bt;
              for (let et = 0; et < pt; et++) {
                const pt = Lt + Math.min(2 * et, bt - 1) * Ut,
                  kt = Lt + Math.min(2 * et + 1, bt - 1) * Ut;
                for (let Lt = 0; Lt < tt; Lt++) {
                  const tt = 4 * Math.min(2 * Lt, At - 1),
                    bt = 4 * Math.min(2 * Lt + 1, At - 1);
                  for (let Lt = 0; Lt < 4; Lt++) ht[Gt++] = Rt[pt + tt + Lt] + Rt[pt + bt + Lt] + Rt[kt + tt + Lt] + Rt[kt + bt + Lt] + 2 >> 2
                }
              }
            }
            yield {
              data: ht,
              width: tt,
              height: pt
            }, Rt = ht, At = tt, bt = pt
          }
        }(pt, ht, Lt, Rt)) Ut(et.data, Gt++, et.width, et.height);
      return bt
    }
    const St = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function Jt(tt) {
      if (tt.startsWith("data:")) {
        const pt = tt.search(/[;,]/);
        return `data:${pt>5?tt.slice(5,pt):""} URL of ${tt.length} characters`
      }
      return tt.length > 80 ? `${tt.slice(0,80)}...` : tt
    }
    async function tp(tt) {
      const pt = await fetch(tt);
      if (!pt.ok) throw new Error(`${Jt(tt)}: ${pt.status} ${pt.statusText}`);
      return createImageBitmap(await pt.blob(), St)
    }
    async function pp(tt) {
      const pt = await tp(tt),
        ht = new OffscreenCanvas(pt.width, pt.height),
        Lt = ht.getContext("2d", {
          willReadFrequently: !0
        });
      if (!Lt) throw new Error("No 2D context to decode an image");
      Lt.drawImage(pt, 0, 0);
      const {
        data: Rt
      } = Lt.getImageData(0, 0, pt.width, pt.height);
      return pt.close(), {
        pixels: new Uint8Array(Rt.buffer, Rt.byteOffset, Rt.byteLength),
        width: ht.width,
        height: ht.height
      }
    }

    function hp(tt, pt) {
      return (0, xt.f)(tt, pt.urls, (async () => {
        const ht = await Promise.all(pt.urls.map((async (tt, ht) => {
            var Lt, Rt, At, bt, Ut;
            return null !== (bt = null !== (Rt = null === (At = pt.pixels) || void 0 === At ? void 0 : At[ht]) && void 0 !== Rt ? Rt : null, Ut = pt.layerWidth, Lt = null !== bt && void 0 !== bt && bt.byteLength && Ut && bt.byteLength % (Ut * Ut * 4) === 0 ? {
              pixels: bt,
              layerWidth: Ut,
              layers: bt.byteLength / (Ut * Ut * 4)
            } : null) && void 0 !== Lt ? Lt : await async function(tt) {
              const {
                pixels: pt,
                width: ht
              } = await pp(tt);
              return {
                pixels: pt,
                layerWidth: ht,
                layers: pt.byteLength / (ht * ht * 4)
              }
            }(tt)
          }))),
          Lt = ht[0].layerWidth;
        return (0, xt.e)(ht, Lt, tt.limits.maxTextureArrayLayers).map(((ht, Rt) => {
          let {
            pixels: At,
            layers: bt
          } = ht;
          return {
            texture: Et(tt, At, Lt, Lt, bt, `atlas-${Rt}-${Jt(pt.urls[0])}`),
            layerWidth: Lt,
            layers: bt
          }
        }))
      }))
    }
    const Lp = new Map([
        [0, "zero"],
        [1, "one"],
        [768, "src"],
        [769, "one-minus-src"],
        [770, "src-alpha"],
        [771, "one-minus-src-alpha"],
        [772, "dst-alpha"],
        [773, "one-minus-dst-alpha"],
        [774, "dst"],
        [775, "one-minus-dst"],
        [776, "src-alpha-saturated"]
      ]),
      Rp = new Map([
        [1, [770, 1, "add"]],
        [2, [770, 771, "add"]],
        [3, [0, 769, "add"]],
        [4, [774, 0, "add"]],
        [5, [770, 769, "add"]],
        [6, [1, 1, "add"]],
        [7, [1, 771, "add"]],
        [8, [1, 771, "add"]],
        [10, [1, 769, "add"]],
        [11, [1, 1, "add"]],
        [14, [1, 771, "add"]],
        [15, [1, 1, "add"]],
        [17, [770, 771, "add"]],
        [18, [1, 1, "min"]],
        [19, [1, 1, "max"]]
      ]);

    function Ap(tt) {
      for (const pt of (0, Ht.i)(tt))
        if (!Rp.has((0, Ht.f)(pt))) return !1;
      return !0
    }

    function bp(tt) {
      const pt = Rp.get(tt);
      if (!pt) return null;
      const [ht, Lt, Rt] = pt;
      return {
        srcFactor: Lp.get(ht),
        dstFactor: Lp.get(Lt),
        operation: Rt
      }
    }
    let Up = null;

    function Gp(tt) {
      Up = tt
    }
    const ep = new WeakSet;

    function kp(tt) {
      return ep.has(tt)
    }

    function mp(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var At;
      kp(tt) || (null === (At = Up) || void 0 === At || At(pt, ht, Lt, Rt))
    }
    class Tp {
      constructor(tt) {
        this.resources = tt, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let pt = 0; pt < 4; pt++) this.inputs[`world${pt}`] = new fp(this.matrixKey, 16 * pt, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(tt, pt) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, tt, !0), pt && this.resources.vertexBufferCreated(this.attributesKey, pt, !0)
      }
    }
    class Op extends Tp {
      constructor(tt, pt, ht) {
        super(tt), this.mesh = pt, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const Lt = this.inputs;
        let Rt = 0;
        for (const {
            size: bt
          }
          of ht) Rt += bt;
        for (const {
            name: bt,
            offset: Ut,
            size: Gt,
            type: et
          }
          of ht) Lt[bt] = new fp(this.attributesKey, 4 * Ut, 4 * Rt, Gt, !0, et);
        this.rowStride = Rt, tt.Wht.set(pt, this);
        const At = pt.isVerticesDataPresent;
        pt.isVerticesDataPresent = (tt, ht) => tt in Lt || At.call(pt, tt, ht)
      }
      attach(tt, pt) {
        this.matrices = tt, this.attributes = pt, this.bind(tt, pt), this.mirror(tt, tt.length, tt.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      mLt(tt) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, tt ? 64 * tt : void 0)
      }
      TLt() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(tt, pt) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * tt, 16 * pt)
      }
      attributeRows(tt, pt) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, tt * this.rowStride, pt * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(tt, pt, ht) {
        const Lt = this.mesh._thinInstanceDataStorage;
        Lt.matrixData = tt, Lt.matrixBufferSize = pt, Lt.worldMatrices = null, Lt.instancesCount = ht
      }
    }
    class rp extends Tp {
      constructor(tt, pt, ht) {
        var Lt, Rt, At, bt;
        super(tt), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.interleavedKinds) && void 0 !== Lt ? Lt : null, this.offsets = null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.interleavedOffsets) && void 0 !== Rt ? Rt : [], this.rowStride = null !== (At = null === ht || void 0 === ht ? void 0 : ht.interleavedRowStride) && void 0 !== At ? At : 0, null === (bt = this.layout) || void 0 === bt || bt.forEach(((tt, pt) => {
          this.inputs[tt] = new fp(this.attributesKey, 4 * this.offsets[pt], 4 * this.rowStride, ht.strides[tt])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), tt.batchUploads.set(pt, this), pt.iJ.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(tt) {
        const pt = this.packedBatch;
        return pt.renderSelf ? 0 === tt ? this.packedSource : pt.instances[tt - 1] : pt.instances[tt]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(tt, pt, ht, Lt) {
        const Rt = (pt.renderSelf ? 1 : 0) + pt.rows.length;
        if (this.frame = Lt, this.count = Rt, this.packedSource = tt, this.packedBatch = pt, 0 === Rt) return;
        if (tt.getWorldMatrix(), 16 * Rt > this.matrices.length) {
          let tt = this.matrices.length / 16;
          for (; tt < Rt;) tt *= 2;
          this.matrices = new Float32Array(16 * tt), this.attributes &&= new Float32Array(tt * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let At = 0;
        pt.renderSelf && this.packRow(At++, tt, pt.row, ht);
        for (let bt = 0; bt < pt.rows.length; bt++) this.packRow(At++, pt.instances[bt], pt.rows[bt], ht);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * Rt), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, Rt * this.rowStride)
      }
      packRow(tt, pt, ht, Lt) {
        const Rt = this.matrices;
        if (ht < 0) Rt.set(pt.getWorldMatrix().m, 16 * tt);
        else
          for (let et = 0; et < 16; et++) Rt[16 * tt + et] = Lt[16 * ht + et];
        const At = this.attributes;
        if (!At) return;
        const bt = pt.R6,
          Ut = this.layout;
        for (let et = 0; et < Ut.length; et++) {
          var Gt;
          const pt = null !== (Gt = bt[Ut[et]]) && void 0 !== Gt ? Gt : 0,
            ht = tt * this.rowStride + this.offsets[et];
          pt.toArray ? pt.toArray(At, ht) : pt.copyToArray ? pt.copyToArray(At, ht) : At[ht] = pt
        }
      }
    }
    class fp {
      constructor(tt, pt, ht, Lt) {
        let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = tt, this.byteOffset = pt, this.byteStride = ht, this.size = Lt, this.instanced = Rt, this.type = At, this.normalized = bt
      }
      getBuffer() {
        return this.key
      }
      getSize() {
        return this.size
      }
      getIsInstanced() {
        return this.instanced
      }
    }
    const Kp = "CANVAS_ALPHA_ONE",
      ip = `override ${Kp}: bool = false;`,
      qp = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function op(tt, pt, ht) {
      var Lt;
      let Rt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qp;
      const bt = null !== (Lt = pt._colorFormat) && void 0 !== Lt ? Lt : "bgra8unorm",
        Ut = Rt ? 15 : 0;
      return ht ? {
        ...tt,
        targets: [{
          format: bt,
          blend: {
            color: ht,
            alpha: At
          },
          writeMask: Ut
        }]
      } : {
        ...tt,
        constants: {
          ...tt.constants,
          [Kp]: 1
        },
        targets: [{
          format: bt,
          writeMask: Ut
        }]
      }
    }

    function Ip(tt, pt) {
      tt._renderables.push(pt)
    }

    function Qp(tt) {
      return tt._device
    }

    function Yp(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = tt._frameGraph) || void 0 === ht ? void 0 : ht._tasks) && void 0 !== pt ? pt : []
    }

    function Bp(tt) {
      return tt._currentEncoder
    }

    function Dp(tt) {
      return tt.createBindGroupLayout({
        label: "lite-scene-equivalent",
        entries: [{
          binding: 0,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      })
    }
    const Mp = "greater-equal",
      Cp = 2e5,
      jp = 1e5,
      lp = new WeakMap;

    function Xp(tt, pt) {
      let ht = lp.get(tt);
      if (!ht) {
        ht = {
          module: tt.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, lp.set(tt, ht)
      }
      const Lt = `${pt._colorFormat}|${pt._depthStencilFormat}|${pt._sampleCount}`;
      let Rt = ht.pipelines.get(Lt);
      if (!Rt) {
        var At;
        const {
          module: bt
        } = ht;
        Rt = tt.createRenderPipeline({
          label: `placeholder ${Lt}`,
          layout: tt.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: bt,
            entryPoint: "v"
          },
          fragment: {
            module: bt,
            entryPoint: "f",
            targets: [{
              format: null !== (At = pt._colorFormat) && void 0 !== At ? At : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: pt._depthStencilFormat ? {
            format: pt._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: pt._sampleCount
          }
        }), ht.pipelines.set(Lt, Rt)
      }
      return Rt
    }

    function sp(tt, pt, ht) {
      const Lt = pt.eye,
        Rt = pt.viewMatrix;
      tt[0] = Lt[0] + Rt[2] * ht, tt[1] = Lt[1] + Rt[6] * ht, tt[2] = Lt[2] + Rt[10] * ht
    }
    var dp = ht(42166),
      Wp = ht(57766),
      Pp = ht(41356),
      gp = ht(40143),
      Fp = ht(43052);
    const np = Math.PI,
      vp = np / 1.95,
      Zp = [5e-4 / 94, 125e-7, 5e-4 / 18],
      yp = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((tt => {
        let [pt, ht] = tt;
        return .434 * np * Math.pow(2 * np / pt, 2) * ht
      }));

    function Np(tt, pt, ht) {
      const {
        up: Lt,
        mieDirectionalG: Rt
      } = tt, At = 1 - Hp(1 - Math.exp(pt[1] / 45e4), 0, 1), bt = tt.rayleigh - (1 - At), Ut = Math.hypot(pt[0], pt[1], pt[2]), Gt = Ut > 0 ? 1 / Ut : 0, et = ht.sunDir;
      for (let Ot = 0; Ot < 3; Ot++) et[Ot] = pt[Ot] * Gt;
      const kt = et[0] * Lt[0] + et[1] * Lt[1] + et[2] * Lt[2],
        mt = 1e3 * Math.max(0, 1 - Math.exp(-(vp - Math.acos(Hp(kt, -1, 1))) / 1.5));
      ht.sunE = mt;
      const Tt = .2 * tt.turbidity * 1e-17 * tt.mieCoefficient;
      for (let Ot = 0; Ot < 3; Ot++) {
        const tt = Zp[Ot] * bt,
          pt = yp[Ot] * Tt,
          Lt = mt / (tt + pt);
        ht.inScatterR[Ot] = tt * Lt, ht.inScatterM[Ot] = pt * Lt, ht.extinctionBeta[Ot] = 8400 * tt + 1250 * pt
      }
      return ht.sunsetMix = Hp(Math.pow(1 - kt, 5), 0, 1), ht.sunDiscE = 19e3 * mt, ht.mieScale = (1 - Rt * Rt) / (4 * np), ht.mieBase = 1 + Rt * Rt, ht.mieSlope = 2 * Rt, ht
    }
    const wp = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const xp = 1 / function(tt) {
      const {
        A: pt,
        B: ht,
        C: Lt,
        D: Rt,
        E: At,
        F: bt
      } = wp;
      return (tt * (pt * tt + Lt * ht) + Rt * At) / (tt * (pt * tt + ht) + Rt * bt) - At / bt
    }(1e3);

    function Hp(tt, pt, ht) {
      return Math.min(Math.max(tt, pt), ht)
    }
    const Vp = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      cp = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${Vp};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      zp = cp.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function ap(tt, pt) {
      return pt ? `${pt}${tt[0].toUpperCase()}${tt.slice(1)}` : tt
    }

    function Ep(tt) {
      return cp.replace(new RegExp(`\\b(${zp.join("|")})\\b`, "g"), (pt => ap(pt, tt)))
    }

    function Sp(tt, pt, ht) {
      return {
        position: pt,
        exposure: `${tt}.exposure`,
        turbidity: `${tt}.turbidity`,
        rayleigh: `${tt}.rayleigh`,
        zenithOffset: `${tt}.zenithOffset`,
        tint: ht
      }
    }
    const Jp = [128, 64],
      th = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function ph(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !Lt;
      const At = tt => ap(tt, Lt),
        {
          position: bt,
          exposure: Ut,
          turbidity: Gt,
          rayleigh: et,
          zenithOffset: kt,
          tint: mt
        } = pt,
        Tt = `let radiance = ${At("earthSkyRadiance")}(${At("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${kt}), ${tt}.sun, ${tt}.up, ${Gt}, ${et}, ${tt}.mieStrength, ${tt}.mieFocus));`;
      if (!Rt) return `\tlet toSky = ${bt} - ${tt}.viewFrom;\n\t${Tt}\n\t${ht} = ${At("earthSkyColour")}(radiance, ${Ut}) * ${mt};\n`;
      const [Ot, rt] = Jp, {
        texture: ft,
        sampler: Kt
      } = !0 === Rt ? th : Rt;
      return `\tlet toSky = ${bt} - ${tt}.viewFrom;\n\tlet cosTheta = dot(toSky, ${tt}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${kt};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${tt}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${ft}, ${Kt}, (uv * vec2f(${Ot-1}.0, ${rt-1}.0) + 0.5) / vec2f(${Ot}.0, ${rt}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${At("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${Tt}\n\t\tlutColour = ${At("earthSkyColour")}(radiance, ${Ut});\n\t}\n\t${ht} = lutColour * ${mt};\n`
    }

    function hh(tt, pt) {
      return `fn ${tt}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${pt}.y;\n\tlet fogEnd = ${pt}.z;\n\tlet fogDensity = ${pt}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${pt}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${pt}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${pt}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var Lh = ht(9011);
    const Rh = new Map([
      ["float", {
        wgsl: "f32",
        align: 1,
        floats: 1
      }],
      ["vec2", {
        wgsl: "vec2f",
        align: 2,
        floats: 2
      }],
      ["vec3", {
        wgsl: "vec3f",
        align: 4,
        floats: 3
      }],
      ["vec4", {
        wgsl: "vec4f",
        align: 4,
        floats: 4
      }],
      ["mat4", {
        wgsl: "mat4x4f",
        align: 4,
        floats: 16
      }]
    ]);

    function Ah(tt, pt) {
      const ht = new Map;
      let Lt = 0;
      const Rt = [],
        At = [],
        bt = [];
      for (const et of pt) {
        var Ut, Gt;
        const pt = null !== (Ut = et.type.trim().split(/\s+/).pop()) && void 0 !== Ut ? Ut : et.type,
          kt = Rh.get(pt);
        if (!kt) throw new Error(`Lite: no uniform layout for ${et.name}: ${et.type}`);
        const mt = null !== (Gt = et.arraySize) && void 0 !== Gt ? Gt : 0,
          Tt = mt ? 4 : kt.align;
        Lt = Math.ceil(Lt / Tt) * Tt;
        const Ot = mt ? 4 * Math.ceil(kt.floats / 4) : kt.floats;
        if (ht.set(et.name, {
            offset: Lt,
            floats: kt.floats,
            arraySize: mt,
            stride: Ot
          }), mt && kt.floats <= 2) {
          const pt = `${tt}_${bt.length}_strided`;
          At.push(`struct ${pt} {\n\t@size(16) el: ${kt.wgsl},\n}`), bt.push(et.name), Rt.push(`\t@align(16) ${et.name}: array<${pt}, ${mt}>,`)
        } else mt ? Rt.push(`\t@align(16) ${et.name}: array<${kt.wgsl}, ${mt}>,`) : Rt.push(`\t${et.name}: ${kt.wgsl},`);
        Lt += mt ? Ot * mt : kt.floats
      }
      return {
        slots: ht,
        floats: Math.max(4, 4 * Math.ceil(Lt / 4)),
        wgsl: `${At.join("\n")}\nstruct ${tt} {\n${Rt.join("\n")}\n}\n`,
        stridedArrays: bt
      }
    }
    const bh = [{
        name: "fogColour",
        type: "vec3"
      }, {
        name: "sunOpacity",
        type: "float"
      }, {
        name: "skyLightColour",
        type: "vec3"
      }, {
        name: "moonOpacity",
        type: "float"
      }, {
        name: "ambientLightColour",
        type: "vec3"
      }, {
        name: "starOpacity",
        type: "float"
      }],
      Uh = "BloxdSpSkyUniforms",
      Gh = [{
        name: "viewFrom",
        type: "vec3"
      }, {
        name: "zenithOffset",
        type: "vec3"
      }, {
        name: "up",
        type: "vec3"
      }, {
        name: "sun",
        type: "vec3"
      }, {
        name: "tint",
        type: "vec3"
      }, {
        name: "exposure",
        type: "float"
      }, {
        name: "turbidity",
        type: "float"
      }, {
        name: "rayleigh",
        type: "float"
      }, {
        name: "mieStrength",
        type: "float"
      }, {
        name: "mieFocus",
        type: "float"
      }, {
        name: "fogOn",
        type: "float"
      }, {
        name: "boxCentre",
        type: "vec3"
      }, {
        name: "boxHalf",
        type: "float"
      }, {
        name: "clear",
        type: "vec3"
      }, {
        name: "kind",
        type: "float"
      }, {
        name: "cubeMatrix",
        type: "mat4"
      }, {
        name: "cubeLevel",
        type: "float"
      }, {
        name: "cubeOppositeZ",
        type: "float"
      }, {
        name: "cubeLuminance",
        type: "float"
      }, {
        name: "fogInfos",
        type: "vec4"
      }, ...bh],
      eh = Ah(Uh, [...Gh, {
        name: "sunDir",
        type: "vec3"
      }]),
      kh = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      mh = 0,
      Th = 1,
      Oh = 2,
      rh = "bloxdSpSky",
      fh = "bloxdSpScatter",
      Kh = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function ih(tt, pt) {
      const ht = `${gp.l}.lit != 0u`,
        Lt = {
          ...pt,
          luminance: `${tt}.exposure`,
          turbidity: `${tt}.turbidity`,
          rayleigh: `${tt}.rayleigh`,
          yCameraOffset: `${tt}.zenithOffset.y`,
          fogColour: `${tt}.fogColour`,
          sunOpacity: `${tt}.sunOpacity`,
          moonOpacity: `${tt}.moonOpacity`,
          starOpacity: `${tt}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${tt}.skyLightColour, ${ht})`,
          ambientLightColour: `select(vec3f(1.0), ${tt}.ambientLightColour, ${ht})`
        };
      return `BloxdSkyIn(${Kh.map((tt=>Lt[tt])).join(", ")})`
    }

    function qh(tt, pt, ht) {
      const Lt = function(tt, pt) {
          return {
            position: `${tt}.position`,
            exposure: `${tt}.luminance`,
            turbidity: `${tt}.turbidity`,
            rayleigh: `${tt}.rayleigh`,
            zenithOffset: `vec3f(${pt}.zenithOffset.x, ${tt}.yCameraOffset, ${pt}.zenithOffset.z)`,
            tint: `${tt}.tint`
          }
        }("bloxdSpIn", tt),
        Rt = Sp(tt, Lt.position, Lt.tint),
        At = Object.keys(Lt).filter((tt => Lt[tt] !== Rt[tt])).map((tt => `all(vec3f(${Lt[tt]}) == vec3f(${Rt[tt]}))`)),
        bt = ph(tt, Rt, "let bloxdSpPlain", !0 === ht ? "" : pt, ht);
      return `fn ${Lh.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${At.join(" && ")}) {\n${bt.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${ph(tt,Lt,"let bloxdSpColour",pt)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const oh = "bloxdSpSkyPixel";

    function Ih(tt, pt) {
      return tt ? `\n\t${oh} = ${pt};\n` : ""
    }
    const Qh = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${rh}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${rh}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${rh}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${rh}.cubeLevel;\n`;

    function Yh(tt, pt) {
      if (!tt) return "";
      const ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!pt) return `fn ${Lh.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Lh.f}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${ht}`;
      const Lt = gp.d,
        Rt = gp.x,
        At = rh;
      return `${eh.wgsl}@group(${Lt}) @binding(${Rt.lookup}) var ${kh.texture}: texture_2d<f32>;\n@group(${Lt}) @binding(${Rt.lookupSampler}) var ${kh.sampler}: sampler;\n@group(${Lt}) @binding(${Rt.uniform}) var<uniform> ${At}: ${Uh};\n@group(${Lt}) @binding(${Rt.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${Lt}) @binding(${Rt.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${oh}: vec2f;\n${Ep(fh)}${hh("bloxdSpSkyFog",`${At}.fogInfos`)}\n${qh(rh,fh,kh)}${ht}fn ${Lh.f}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${At}.kind == ${Th}.0) {\n${function(tt){return`\t\tlet bloxdSpFrom = ${rh}.viewFrom - ${rh}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${rh}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${rh}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${ih(rh,{position:`${rh}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:oh,tint:`${rh}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${tt}(bloxdSpIn).colour;\n`}(tt)}\t}\n\tif (${At}.kind == ${Oh}.0) {\n${Qh}\t}\n\treturn ${At}.clear;\n}\n`
    }
    const Bh = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Dh(tt, pt) {
      const ht = new Map(pt),
        Lt = [],
        Rt = [],
        At = () => 0 === Rt.length || Rt[Rt.length - 1].active;
      let bt = null;
      const Ut = () => {
        const tt = [...ht].filter((tt => {
            let [, pt] = tt;
            return !0 !== pt
          })),
          pt = tt.map((tt => {
            let [pt] = tt;
            return pt
          })).join("|");
        bt = tt.length ? new RegExp(`\\b(${pt})\\b`, "g") : null
      };
      Ut();
      for (const Gt of tt.split("\n")) {
        const tt = Bh.exec(Gt);
        if (!tt) {
          At() && Lt.push(bt ? Mh(Gt, bt, ht) : Gt);
          continue
        }
        const pt = tt[1],
          et = tt[2].trim();
        if ("ifdef" === pt || "ifndef" === pt || "if" === pt) {
          const tt = At(),
            Lt = "if" === pt ? Ch(et, ht) : ht.has(et) === ("ifdef" === pt);
          Rt.push({
            active: tt && Lt,
            parentActive: tt,
            taken: Lt
          })
        } else if ("elif" === pt || "else" === pt) {
          const tt = Rt[Rt.length - 1];
          if (!tt) throw new Error(`#${pt} without #if`);
          const Lt = !tt.taken && ("else" === pt || Ch(et, ht));
          tt.active = tt.parentActive && Lt, tt.taken = tt.taken || Lt
        } else if ("endif" === pt) {
          if (!Rt.pop()) throw new Error("#endif without #if")
        } else if (At()) {
          const [tt, ...Lt] = et.split(/\s+/);
          "undef" === pt ? ht.delete(tt) : ht.set(tt, !Lt.length || Lt.join(" ")), Ut()
        }
      }
      if (Rt.length) throw new Error("Unterminated #if");
      return Lt.join("\n")
    }

    function Mh(tt, pt, ht) {
      return tt.replace(pt, (tt => {
        const pt = ht.get(tt);
        return "string" === typeof pt ? pt : tt
      }))
    }

    function Ch(tt, pt) {
      var ht;
      const Lt = null !== (ht = tt.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== ht ? ht : [];
      let Rt = 0;
      const At = () => Lt[Rt],
        bt = () => Lt[Rt++],
        Ut = tt => {
          const ht = /^\d/.test(tt) ? tt : pt.get(tt);
          return "string" === typeof ht ? parseInt(ht) : Number.NaN
        },
        Gt = () => {
          const tt = bt();
          if ("!" === tt) return !Gt();
          if ("(" === tt) {
            const tt = kt();
            return bt(), tt
          }
          if ("defined" === tt) {
            const tt = "(" === At();
            tt && bt();
            const ht = bt();
            return tt && bt(), pt.has(ht)
          }
          const ht = At();
          if ("==" === ht || "!=" === ht || ">" === ht || "<" === ht || ">=" === ht || "<=" === ht) {
            bt();
            const pt = Ut(tt),
              Lt = Ut(bt());
            if (Number.isNaN(pt) || Number.isNaN(Lt)) return !1;
            switch (ht) {
              case "==":
                return pt === Lt;
              case "!=":
                return pt !== Lt;
              case ">":
                return pt > Lt;
              case "<":
                return pt < Lt;
              case ">=":
                return pt >= Lt;
              default:
                return pt <= Lt
            }
          }
          return pt.has(tt)
        },
        et = () => {
          let tt = Gt();
          for (;
            "&&" === At();) {
            bt();
            const pt = Gt();
            tt = tt && pt
          }
          return tt
        },
        kt = () => {
          let tt = et();
          for (;
            "||" === At();) {
            bt();
            const pt = et();
            tt = tt || pt
          }
          return tt
        },
        mt = kt();
      if (Rt !== Lt.length) throw new Error(`Cannot evaluate #if ${tt}`);
      return mt
    }
    var jh = ht(41463),
      lh = ht(41573),
      Xh = ht(41577);
    const sh = 32,
      dh = [10, 3, 10],
      Wh = [21, 7, 21],
      uh = Wh[0] * Wh[1] * Wh[2],
      Ph = 0,
      gh = 1,
      Fh = 2,
      nh = 3,
      vh = 64,
      Zh = 512,
      yh = 4 * uh,
      Nh = 1536,
      wh = yh + uh * Nh,
      xh = 1073741824,
      Hh = wh + 1;

    function Vh(tt, pt) {
      const ht = tt % pt;
      return ht < 0 ? ht + pt : ht
    }

    function ch(tt, pt, ht) {
      return Lt = Vh(tt, Wh[0]), Rt = Vh(pt, Wh[1]), At = Vh(ht, Wh[2]), Lt + Wh[0] * (Rt + Wh[1] * At);
      var Lt, Rt, At
    }

    function zh(tt, pt, ht) {
      return tt + 8 * (pt + 8 * ht)
    }

    function ah(tt, pt, ht) {
      return tt + 4 * (pt + 4 * ht)
    }
    const Eh = 65535,
      Sh = 0,
      Jh = 1,
      tL = 2,
      pL = 3;

    function hL(tt) {
      return Math.ceil(tt * tt / 32)
    }
    const LL = 8192,
      RL = 1 << 18,
      AL = 65536,
      bL = 294912,
      UL = 128,
      GL = 4096,
      eL = 16,
      kL = 16385,
      mL = 81921,
      TL = 147457,
      OL = 4194304;
    const rL = [0, 0, 0],
      fL = [0, 0, 0];

    function KL(tt, pt, ht, Lt) {
      ! function(tt, pt, ht) {
        const [Lt, Rt, At] = [tt[0], tt[1], tt[2]];
        let bt, Ut, Gt;
        Math.abs(Rt) < .99 ? (bt = At, Ut = 0, Gt = -Lt) : (bt = -Rt, Ut = Lt, Gt = 0);
        const et = Math.hypot(bt, Ut, Gt);
        pt[0] = bt / et, pt[1] = Ut / et, pt[2] = Gt / et, ht[0] = Rt * pt[2] - At * pt[1], ht[1] = At * pt[0] - Lt * pt[2], ht[2] = Lt * pt[1] - Rt * pt[0]
      }(Lt, rL, fL);
      const Rt = 1 / 32;
      for (const [At, bt] of [
          [0, rL],
          [4, fL]
        ]) {
        for (let ht = 0; ht < 3; ht++) tt[pt + At + ht] = bt[ht] * Rt;
        tt[pt + At + 3] = -(bt[0] * ht[0] + bt[1] * ht[1] + bt[2] * ht[2]) * Rt
      }
    }
    class iL {
      constructor() {
        this.words = new Uint32Array(TL), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      Mm(tt, pt) {
        this.parts = 0, this.refs = 0, this.view = tt, this.viewAt = pt;
        const ht = tt[pt + 1] * tt[pt + 6] - tt[pt + 2] * tt[pt + 5],
          Lt = tt[pt + 2] * tt[pt + 4] - tt[pt] * tt[pt + 6],
          Rt = tt[pt] * tt[pt + 5] - tt[pt + 1] * tt[pt + 4],
          At = Math.hypot(ht, Lt, Rt) || 1;
        this.light[0] = ht / At, this.light[1] = Lt / At, this.light[2] = Rt / At
      }
      add(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= GL || ! function(tt, pt, ht) {
            const Lt = tt[pt],
              Rt = tt[pt + 1],
              At = tt[pt + 2],
              bt = tt[pt + 3],
              Ut = tt[pt + 4],
              Gt = tt[pt + 5],
              et = tt[pt + 6],
              kt = tt[pt + 7],
              mt = tt[pt + 8],
              Tt = tt[pt + 9],
              Ot = tt[pt + 10],
              rt = tt[pt + 11],
              ft = tt[pt + 12],
              Kt = tt[pt + 13],
              it = tt[pt + 14],
              qt = tt[pt + 15],
              ot = Lt * Gt - Rt * Ut,
              It = Lt * et - At * Ut,
              Qt = Lt * kt - bt * Ut,
              Yt = Rt * et - At * Gt,
              Bt = Rt * kt - bt * Gt,
              Dt = At * kt - bt * et,
              Mt = mt * Kt - Tt * ft,
              Ct = mt * it - Ot * ft,
              jt = mt * qt - rt * ft,
              lt = Tt * it - Ot * Kt,
              Xt = Tt * qt - rt * Kt,
              st = Ot * qt - rt * it,
              dt = ot * st - It * Xt + Qt * lt + Yt * jt - Bt * Ct + Dt * Mt;
            if (!(Math.abs(dt) > 1e-12)) return !1;
            const Wt = 1 / dt;
            return ht[0] = (Gt * st - et * Xt + kt * lt) * Wt, ht[1] = (At * Xt - Rt * st - bt * lt) * Wt, ht[2] = (Kt * Dt - it * Bt + qt * Yt) * Wt, ht[3] = (Ot * Bt - Tt * Dt - rt * Yt) * Wt, ht[4] = (et * jt - Ut * st - kt * Ct) * Wt, ht[5] = (Lt * st - At * jt + bt * Ct) * Wt, ht[6] = (it * Qt - ft * Dt - qt * It) * Wt, ht[7] = (mt * Dt - Ot * Qt + rt * It) * Wt, ht[8] = (Ut * Xt - Gt * jt + kt * Mt) * Wt, ht[9] = (Rt * jt - Lt * Xt - bt * Mt) * Wt, ht[10] = (ft * Bt - Kt * Qt + qt * ot) * Wt, ht[11] = (Tt * Qt - mt * Bt - rt * ot) * Wt, ht[12] = (Gt * Ct - Ut * lt - et * Mt) * Wt, ht[13] = (Lt * lt - Rt * Ct + At * Mt) * Wt, ht[14] = (Kt * It - ft * Yt - it * ot) * Wt, ht[15] = (mt * Yt - Tt * It + Ot * ot) * Wt, !0
          }(pt, ht, this.inverse)) return;
        const {
          view: Lt,
          viewAt: Rt
        } = this, At = ht;
        let bt = 1 / 0,
          Ut = 1 / 0,
          Gt = -1 / 0,
          et = -1 / 0,
          kt = -1 / 0;
        const [mt, Tt, Ot] = this.light;
        for (let Qt = 0; Qt < 8; Qt++) {
          const ht = 1 & Qt ? tt.hi[0] : tt.lo[0],
            rt = 2 & Qt ? tt.hi[1] : tt.lo[1],
            ft = 4 & Qt ? tt.hi[2] : tt.lo[2],
            Kt = ht * pt[At] + rt * pt[At + 4] + ft * pt[At + 8] + pt[At + 12],
            it = ht * pt[At + 1] + rt * pt[At + 5] + ft * pt[At + 9] + pt[At + 13],
            qt = ht * pt[At + 2] + rt * pt[At + 6] + ft * pt[At + 10] + pt[At + 14],
            ot = Lt[Rt] * Kt + Lt[Rt + 1] * it + Lt[Rt + 2] * qt + Lt[Rt + 3],
            It = Lt[Rt + 4] * Kt + Lt[Rt + 5] * it + Lt[Rt + 6] * qt + Lt[Rt + 7];
          bt = Math.min(bt, ot), Ut = Math.min(Ut, It), Gt = Math.max(Gt, ot), et = Math.max(et, It), kt = Math.max(kt, mt * Kt + Tt * it + Ot * qt)
        }
        if (Gt < -1 || et < -1 || bt >= 1 || Ut >= 1) return;
        const rt = this.parts++,
          ft = this.rects;
        ft[4 * rt] = qL(bt), ft[4 * rt + 1] = qL(Ut), ft[4 * rt + 2] = qL(Gt), ft[4 * rt + 3] = qL(et);
        const Kt = this.inverse,
          {
            cell: it,
            dims: qt,
            lo: ot
          } = tt,
          It = mL + rt * eL;
        for (let Qt = 0; Qt < 3; Qt++) this.floats[It + 4 * Qt] = Kt[Qt] / it, this.floats[It + 4 * Qt + 1] = Kt[4 + Qt] / it, this.floats[It + 4 * Qt + 2] = Kt[8 + Qt] / it, this.floats[It + 4 * Qt + 3] = (Kt[12 + Qt] - ot[Qt]) / it;
        this.words[It + 12] = tt.at, this.floats[It + 13] = kt + .001 * (1 + Math.abs(kt)), this.words[It + 14] = qt[0] | qt[1] << 8 | qt[2] << 16
      }
      finish() {
        const tt = UL,
          {
            counts: pt,
            rects: ht,
            words: Lt
          } = this;
        pt.fill(0);
        let Rt = 0,
          At = 0;
        for (; At < this.parts; At++) {
          const Lt = 4 * At,
            bt = (ht[Lt + 2] - ht[Lt] + 1) * (ht[Lt + 3] - ht[Lt + 1] + 1);
          if (Rt + bt > 65536) break;
          Rt += bt;
          for (let Rt = ht[Lt + 1]; Rt <= ht[Lt + 3]; Rt++)
            for (let At = ht[Lt]; At <= ht[Lt + 2]; At++) pt[Rt * tt + At]++
        }
        let bt = 0;
        for (let Gt = 0; Gt < 16384; Gt++) Lt[Gt] = bt, bt += pt[Gt], pt[Gt] = Lt[Gt];
        Lt[16384] = bt;
        for (let Gt = 0; Gt < At; Gt++) {
          const Rt = 4 * Gt;
          for (let At = ht[Rt + 1]; At <= ht[Rt + 3]; At++)
            for (let bt = ht[Rt]; bt <= ht[Rt + 2]; bt++) Lt[kL + pt[At * tt + bt]++] = Gt
        }
        const Ut = this.floats;
        for (let Gt = 0; Gt < 16384; Gt++) {
          const tt = kL + Lt[Gt],
            pt = tt + Math.min(Lt[Gt + 1] - Lt[Gt], 64);
          for (let ht = tt + 1; ht < pt; ht++) {
            const pt = Lt[ht],
              Rt = Ut[81934 + pt * eL];
            let At = ht - 1;
            for (; At >= tt && Ut[81934 + Lt[At] * eL] < Rt; At--) Lt[At + 1] = Lt[At];
            Lt[At + 1] = pt
          }
        }
        this.refs = Rt
      }
    }

    function qL(tt) {
      return Math.min(127, Math.max(0, Math.floor((.5 * tt + .5) * UL)))
    }

    function oL(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < 4; At++)
        for (let bt = 0; bt < 4; bt++) Rt[4 * At + bt] = tt[pt + 4 * At] * ht[Lt + bt] + tt[pt + 4 * At + 1] * ht[Lt + 4 + bt] + tt[pt + 4 * At + 2] * ht[Lt + 8 + bt] + tt[pt + 4 * At + 3] * ht[Lt + 12 + bt]
    }

    function IL(tt, pt, ht, Lt, Rt) {
      const At = tt[0] - pt,
        bt = tt[1] - ht,
        Ut = tt[2] - Lt,
        Gt = tt[3] - pt,
        et = tt[4] - ht,
        kt = tt[5] - Lt,
        mt = tt[6] - pt,
        Tt = tt[7] - ht,
        Ot = tt[8] - Lt;
      if (Math.min(At, Gt, mt) > Rt || Math.max(At, Gt, mt) < -Rt) return !1;
      if (Math.min(bt, et, Tt) > Rt || Math.max(bt, et, Tt) < -Rt) return !1;
      if (Math.min(Ut, kt, Ot) > Rt || Math.max(Ut, kt, Ot) < -Rt) return !1;
      const rt = Gt - At,
        ft = et - bt,
        Kt = kt - Ut,
        it = mt - Gt,
        qt = Tt - et,
        ot = Ot - kt,
        It = ft * ot - Kt * qt,
        Qt = Kt * it - rt * ot,
        Yt = rt * qt - ft * it;
      if (Math.abs(It * At + Qt * bt + Yt * Ut) > Rt * (Math.abs(It) + Math.abs(Qt) + Math.abs(Yt))) return !1;
      const Bt = [rt, ft, Kt, it, qt, ot, At - mt, bt - Tt, Ut - Ot];
      for (let Dt = 0; Dt < 3; Dt++) {
        const tt = Bt[3 * Dt],
          pt = Bt[3 * Dt + 1],
          ht = Bt[3 * Dt + 2];
        for (let Lt = 0; Lt < 3; Lt++) {
          const rt = 0 === Lt ? 0 : 1 === Lt ? ht : -pt,
            ft = 0 === Lt ? -ht : 1 === Lt ? 0 : tt,
            Kt = 0 === Lt ? pt : 1 === Lt ? -tt : 0,
            it = rt * At + ft * bt + Kt * Ut,
            qt = rt * Gt + ft * et + Kt * kt,
            ot = rt * mt + ft * Tt + Kt * Ot,
            It = Rt * (Math.abs(rt) + Math.abs(ft) + Math.abs(Kt));
          if (Math.min(it, qt, ot) > It || Math.max(it, qt, ot) < -It) return !1
        }
      }
      return !0
    }
    const QL = new Float32Array(1);
    new Uint32Array(QL.buffer);
    var YL = ht(43064);

    function BL(tt) {
      const [pt, ht, Lt] = YL.o;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${tt.group}) @binding(${tt.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${pt-1}, ${ht-1}, ${Lt-1});\n}\n`
    }

    function DL(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Rt, At, bt] = Wh, [Ut, Gt, et] = dh, kt = Math.log2(sh), mt = Lt ? "var<private> bloxdSpCrossed: bool;\n" : "", Tt = Lt ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${tt.group}) @binding(${tt.bO}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${tt.group}) @binding(${tt.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${ht?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${mt}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Jh}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${tL}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${ht?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${pL}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${Rt}, ${At}, ${bt});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${Rt} * (s.y + ${At} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Ut}, ${Gt}, ${et}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${kt}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${nh}u) {\n\t\treturn named && state == ${Fh}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${yh}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${wh}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${pt?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${pt?`\t\tif (exits && step > 0 && step % ${jL} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${kt}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Ph}u || kind == ${gh}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Fh}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${yh}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${Tt}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const ML = {
      group: 0,
      uniform: 0,
      bO: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function CL() {
      const tt = ML;
      return `${BL(tt)}${DL(tt,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${YL.e}>,\n}\n@group(${tt.group}) @binding(${tt.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${tt.group}) @binding(${tt.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${YL.i})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${YL.e}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${YL.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const jL = 2;
    const lL = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function XL(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const Lt = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${pt.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        Rt = "trace" === ht || "lit" === ht,
        At = "maskEdge" === ht ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        bt = Rt ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${pt.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${pt.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===ht?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${At};\n`,
        Ut = tt.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Rt?function(){const[tt,pt,ht]=YL.o;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${tt}.0, ${pt}.0, ${ht}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${bt}}\n` : "",
        Gt = tt.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${pt.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${pt.renderOffset});\n}\n${function(tt){const[pt,ht,Lt]=YL.o;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${pt}.0, ${ht}.0, ${Lt}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${tt.eyePosition} - vec3f(bloxdSpLo - ${tt.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${tt.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(pt)}` : "";
      return `${Lt}${Ut}${Gt}`
    }
    const sL = "bloxdSpOwnTexture";

    function dL(tt) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${tt.texture}) - 1u)))`
    }
    const WL = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((tt => {
        const pt = (tt, pt) => 0 === tt ? `-bloxdSpStep.${pt}` : 1 === tt ? "0.0" : `bloxdSpStep.${pt}`;
        return `vec2f(${pt(tt%3,"x")}, ${pt(Math.floor(tt/3),"y")})`
      })),
      uL = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const PL = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${dp.h.map((tt=>{let[pt,ht]=tt;return`\tbloxdSpOut.${pt} = (bloxdSpWord & ${ht}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function gL(tt) {
      return `bloxdSpFlags(${tt})`
    }
    const FL = `${gp.l}.eyePosition`;

    function nL(tt, pt, ht, Lt, Rt) {
      const At = tt.indexOf(pt);
      if (At < 0 || tt.indexOf(pt, At + 1) >= 0) throw new Error(`Lite's ${Rt} program changed at the shader pack ${Lt} hook: ${At<0?"no":"more than one"} anchor (lite/${Rt}ShaderPack.ts)`);
      return tt.slice(0, At) + ht + tt.slice(At + pt.length)
    }

    function vL(tt) {
      return tt.sunShadow || tt.airShadow
    }

    function ZL(tt, pt) {
      return pt && vL(tt)
    }
    const yL = {
      group: gp.d,
      ...gp.A
    };

    function NL(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!vL(tt)) return "";
      if (pt) {
        const pt = yL,
          Rt = "trace" === ht || "lit" === ht;
        let At = "";
        tt.sunShadow && (At = Rt ? `${DL(pt,!0,"lit"===ht)}${Lt=pt,`@group(${Lt.group}) @binding(${Lt.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${Lt.group}) @binding(${Lt.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(tt, pt, ht) {
          const Lt = `@group(${tt}) @binding(${pt}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return ht ? `${Lt}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${lL}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((tt=>`\t{\n\t\tlet o = vec2i(${tt});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : Lt
        }(pt.group, gp.D, "maskEdge" === ht));
        const bt = {
          shadowDirection: `${gp.l}.shadowDirection`,
          renderOffset: `${gp.l}.renderOffset`,
          eyePosition: `${gp.l}.eyePosition`
        };
        return `${BL(pt)}${At}${function(tt){const[pt,ht,Lt]=YL.o;return`@group(${tt.group}) @binding(${tt.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${tt.group}) @binding(${tt.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${pt}.0, ${ht}.0, ${Lt}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(pt)}${XL(tt,bt,ht)}`
      }
      var Lt;
      return `${tt.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${tt.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function wL(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!pt) return "";
      const At = (bt = "fragmentInputs.vPositionW", Ut = tt.sunShadow ? {
        normal: ht,
        flags: Lt
      } : null, `\n\tbloxdSpShadowPosition = ${bt};\n${Ut?`\tbloxdSpShadowNormal = normalize(${Ut.normal});\n\tbloxdSpShadowEmissive = (${Ut.flags} & ${dp.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Ut.flags} & ${dp.i}u) != 0u;\n`:""}`);
      var bt, Ut;
      return tt.sunShadow && ("mask" === Rt || "maskEdge" === Rt) ? `${At}${Gt="fragmentInputs.position",et="maskEdge"===Rt,`\n\tbloxdSpShadowPixel = vec2i(${Gt}.xy);\n${et?`\tbloxdSpShadowZ = ${Gt}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${Gt}.z), dpdy(${Gt}.z));\n`:""}`}` : At;
      var Gt, et
    }
    const xL = "bloxdSpTextureRotation",
      HL = "bloxdSpTextureLayers",
      VL = "bloxdSpOwnLayer",
      cL = `@group(${gp.d}) @binding(${gp.G}) var<storage, read> ${HL}: array<u32>;\n`;

    function zL(tt) {
      const pt = "vertexOutputs.vPackTexture";
      return `\t${pt} = ${HL}[min(u32(${tt}), arrayLength(&${HL}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${pt} |= select(0u, 0x80000000u, (${pt} & 0xffffu) == u32(${tt}) + 1u);\n`:""}`
    }

    function aL(tt) {
      return void 0 !== tt.uv
    }

    function EL(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const ht = function(tt) {
        if (!tt) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (aL(tt)) return function(tt) {
          const {
            texture: pt,
            cells: ht,
            layers: Lt
          } = tt, Rt = `textureDimensions(${pt}, bloxdSpLevel)`, At = ht ? `max(vec2u(vec2f(${Rt}) / ${ht}), vec2u(1u))` : Rt, bt = ht ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${At};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${ht}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${ht}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${pt}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${Rt} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${At};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${pt}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let Ut;
          if (ht)
            if (1 === Lt.length) Ut = `\treturn bloxdSpOwnTexel(${Lt[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const tt = Lt.length - 1;
              Ut = `\tvar bloxdSpColour = bloxdSpOwnTexel(${Lt[tt]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let pt = tt - 1; pt >= 0; pt--) Ut += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${Lt[pt]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              Ut += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else Ut = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${tt.id?`var<private> ${sL}: u32;\n`:""}${bt}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${dL(tt)};\n\treturn ${At};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${tt.id?sL:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${dL(tt)};\n${Ut}}\n`
        }(tt);
        const pt = tt,
          ht = tt => {
            const ht = tt > 0 ? `bloxdSpLayer - ${pt.layers*tt}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${tt}, ${pt.sampler}, bloxdSpTurned, ${ht}, round(bloxdSpMipLevel));`
          };
        let Lt = "";
        for (let At = 0; At < pt.count - 1; At++) Lt += `\tif (bloxdSpLayer < ${pt.layers*(At+1)}u) {\n\t\t${ht(At)}\n\t}\n`;
        const Rt = pt.ownLayer ? `var<private> ${sL}: u32;\nvar<private> ${VL}: f32;\n` : "";
        return `var<private> ${xL}: u32;\n${Rt}${cL}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${xL} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${xL} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${xL} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${SL(pt)}${Lt}\t${ht(pt.count-1)}\n}\n`
      }(tt);
      return pt.includes("bloxdTexelNeighbourhood") ? `${ht}${tt&&!aL(tt)?function(tt,pt,ht){const Lt=WL.map(((tt,pt)=>`\tlet bloxdSpTurned${pt} = bloxdSpTurn(bloxdSpUv + ${tt});\n`)),Rt=(pt,ht)=>{const Lt=pt>0?`bloxdSpLayer - ${tt.layers*pt}u`:"bloxdSpLayer",Rt=WL.map(((Rt,At)=>`${ht}\ttextureSampleLevel(textureAtlas${pt}, ${tt.sampler}, bloxdSpTurned${At}, ${Lt}, bloxdSpLevel),\n`));return`${ht}return array<vec4f, 9>(\n${Rt.join("")}${ht});\n`};let At="";for(let bt=0;bt<tt.count-1;bt++)At+=`\
      tif(bloxdSpLayer < $ {
          tt.layers * (bt + 1)
        }
        u) {
        \
        n$ {
          Rt(bt, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          ht
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        uL
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        Lt.join("")
      }
      $ {
        pt
      }
      $ {
        At
      }
      $ {
        Rt(tt.count - 1, "\t")
      }
    }\
    n`}(tt,SL(tt),xL):function(){const tt=WL.map((tt=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      tt
    }, bloxdSpMipLevel), \n`));return`
    $ {
      uL
    }\
    treturn array < vec4f, 9 > (\n$ {
        tt.join("")
      }\
      t);\
    n
  }\
  n`}()}`: ht
}

function SL(tt) {
  if (!tt.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const pt = tt.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return tt.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${VL}));\n\tif (bloxdSpTextureId != ${sL}) {${pt.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${pt}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function JL(tt, pt, ht) {
  return !!tt.surface && "bloxdDefaultSurface" !== tt.surface && function(tt, pt) {
    return "liquid" === pt || !tt
  }(pt, ht)
}

function tR(tt, pt) {
  return tt.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${pt.vertexLocalPosition}, ${gL(pt.vertexFlags)});\n\t\tlet bloxdSpVertex = ${tt.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function pR(tt, pt, ht, Lt, Rt) {
  if (!tt.surface) return "";
  const At = (tt, pt) => `\n\tlet bloxdSpTexelUV = ${tt};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${pt}) - 1u));`;
  let bt = "",
    Ut = "0u, 0u, vec2f(0.0), 0.0";
  const Gt = Lt && aL(Lt) ? Lt : null,
    et = Lt && !aL(Lt) ? Lt : null;
  if (Gt) {
    bt = `${Gt.id?`\n\tlet bloxdSpTexture = ${Gt.id};\n\t${sL} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${Gt.uv};${At(function(tt,pt){var ht;return`${null!==(ht=tt.levelUv)&&void 0!==ht?ht:tt.cells?`${pt} / ${tt.cells}`:pt} * vec2f(textureDimensions(${tt.texture}))`}(Gt,"bloxdSpUv"),Gt.texture)}`, Ut = (Gt.id ? `${sL}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (et) {
    bt = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${et.ownLayer?`\n\t${xL} = (bloxdSpTexture >> 16u) & 3u;\n\t${sL} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${VL} = ${et.ownLayer};`:`\n\t${xL} = bloxdSpTexture >> 16u;`}${At(`fragmentInputs.vMainUV1 * ${(0,jh.rb)(et.width)}`,"textureAtlas0")}`, Ut = `bloxdSpTexture & 0xffffu, ${xL}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const kt = Rt.overlayColour,
    mt = kt ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    Tt = "bloxdDefaultSurface" !== tt.surface || kt ? `\n\tbaseColor = vec4f(${mt}, baseColor.a);` : "",
    Ot = JL(tt, pt, ht) ? `\n\t${Rt.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${bt}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Rt.alpha}, ${Rt.enchantTier}, ${Rt.enchantColour}, ${Rt.enchantSpeed}, ${null!==kt&&void 0!==kt?kt:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Rt.normal}, ${Rt.localPosition}, ${gL(Rt.flags)}, ${Ut});\n\tlet bloxdSpSurface = ${tt.surface}(bloxdSpSurfaceIn);${Tt}${Ot}\n`
}
const hR = "bloxdSpLightIn";

function LR(tt, pt, ht, Lt) {
  if (!tt.light) return "";
  const {
    lambert: Rt,
    diffuse: At,
    emissive: bt,
    ambient: Ut,
    fogColour: Gt,
    fogAlpha: et,
    normal: kt,
    glow: mt
  } = Lt, Tt = [`${jh.m}.rgb`, `${jh.m}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", jh.k], Ot = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function rt(tt, pt) {
    return null === mt ? tt : `mix(${tt}, ${pt}, ${mt})`
  }
  const ft = (pt ? Tt.map(((tt, pt) => rt(tt, Ot[pt]))) : Ot).join(", "),
    Kt = ht ? rt(Rt, "0.0") : "0.0";
  return `\tvar ${hR} = BloxdLightIn(vec3f(0.0), ${Kt}, ${At}, ${rt(bt,"vec3f(1.0)")}, ${Ut}, ${ft}, ${Gt}, ${et}, fragmentInputs.vPositionW, ${kt}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${hR}.litColour = bloxdLitColour(bloxdSpSurface, ${hR});\n`
}

function RR(tt) {
  return tt.light ? `\n\t{\n\t\tlet bloxdSpLight = ${tt.light}(bloxdSpSurface, ${hR});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const AR = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  bR = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  UR = "\treturn color;\n}",
  GR = {
    vertexFlags: "vertexOutputs.vBlockFlags",
    vertexLocalPosition: "vec3f(0.0)",
    flags: "fragmentInputs.vBlockFlags",
    normal: "fragmentInputs.vNormalW",
    alpha: "alpha",
    alphaOut: "alpha",
    lambert: "fragmentInputs.vTerrainLambert",
    diffuse: "material.vDiffuseColor.rgb",
    emissive: "material.emissiveAndLevel.xyz",
    ambient: "ambient",
    fogColour: "select(vec3f(0.0), uniforms.vFogColor, uniforms.vFogInfos.x != 0.0)",
    fogAlpha: "1.0 - fog",
    enchantTier: "0u",
    enchantColour: "vec4f(0.0)",
    enchantSpeed: "0.0",
    localPosition: "vec3f(0.0)",
    overlayColour: null,
    glow: null
  };
const eR = Object.freeze({});

function kR(tt) {
  var pt;
  return !(null === (pt = (0, Fp.d)(tt)) || void 0 === pt || !pt.sceneDepth)
}

function mR(tt) {
  const pt = (0, Fp.d)(tt);
  return !!pt && JL(pt.hooks, pt.strict, pt.program)
}

function TR(tt) {
  return tt.animated && OR(tt).texel
}

function OR(tt) {
  return (0, Fp.b)(tt.packVariant, tt.liquid ? "liquid" : "terrain")
}

function rR(tt, pt, ht, Lt) {
  return nL(tt, pt, ht, Lt, "terrain")
}

function fR(tt, pt, ht) {
  let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const At = OR(tt),
    {
      hooks: bt
    } = At,
    Ut = ZL(At, Lt),
    Gt = "edge" === Rt ? "maskEdge" : "plain" === Rt ? "mask" : "trace",
    et = tR(bt, GR);
  et && (pt = rR(pt, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${et}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const kt = "atlas" === tt.texture ? {
      count: tt.atlasCount,
      layers: tt.atlasLayers,
      width: tt.kht,
      sampler: "atlasSampler",
      frame: tt.animated ? ht : null,
      ownLayer: TR(tt) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    mt = `${Ih(At.sky,"fragmentInputs.position.xy")}${At.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${wL(At,Ut,GR.normal,GR.flags,Gt)}${pR(bt,At.strict,At.program,kt,GR)}`;
  mt && (pt = rR(pt, AR, `${AR.slice(0,-1)}${mt}`, "surface"));
  const Tt = RR(bt);
  Tt && (pt = rR(pt, bR, `${LR(bt,tt.lighting,tt.dirLightCount>0,GR)}${bR}`, "light input"), pt = rR(pt, UR, `${Tt.slice(1)}${UR}`, "light"));
  const Ot = `${At.sceneDepth?`@group(${gp.d}) @binding(${gp.u}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${FL};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${NL(At,Ut,Gt)}${Yh(At.sky,!0,At.stars)}${EL(kt,At.code)}`;
  return `${(0,gp.N)()}${Ot}${PL}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${At.code}${pt}`
}
const KR = Yt.c.WGSL;

function iR(tt) {
  return void 0 !== tt.packVariant
}
const qR = {
    xkt: 0,
    Hkt: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  oR = qR.aoLevels + 4,
  IR = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  QR = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  YR = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  BR = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  DR = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  MR = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  CR = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  jR = 0,
  lR = 3,
  XR = 4,
  sR = 5,
  dR = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${lh.e}, ${lh.e}, corner == 0u || corner == 3u);\n\tlet dv = select(-${lh.e}, ${lh.e}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  WR = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((tt=>Xh.c>>tt&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const uR = {
  Pm: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: tt => `animDataPerTex[${tt}]`
};

function PR(tt, pt) {
  let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uR;
  return `\n\tlet atlasIdxIn = ${tt};\n\tlet animTick = ${ht.Pm};\n\tlet animTickStride = ${ht.stride};\n\tlet numAnimTextures = ${ht.count};\n\t${(0,Bt.d)(Yt.c.WGSL,ht.perTexture)}\n\t${pt}animLayer;\n`
}

function gR(tt) {
  const pt = (pt, ht) => {
    const Lt = pt > 0 ? `fragmentInputs.texAtlasIndex - ${tt.atlasLayers.toFixed(1)} * ${pt.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${ht?"textureSampleLevel":"textureSample"}(textureAtlas${pt}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${Lt}))${ht?", atlasLod":""})`
  };
  if (1 === tt.atlasCount) return `baseColor = ${pt(0,!1)};`;
  let ht = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,jh.rb)(tt.kht)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let Lt = 0; Lt < tt.atlasCount; Lt++) {
    const Rt = tt.atlasLayers * (Lt + 1) - .5;
    ht += `${Lt>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,jh.rb)(Rt)}) {\n\t\tbaseColor = ${pt(Lt,!0)};\n\t}`
  }
  return ht
}

function FR(tt) {
  return `terrain-${tt.texture}${"atlas"===tt.texture?tt.atlasCount:""}${tt.animated?"-anim":""}${tt.alphaTest?"-test":""}${tt.lighting?"-lit":""}-dir${tt.dirLightCount}${tt.packed?"-packed":""}${iR(tt)?`-sp${tt.packVariant}`:""}${tt.liquid?"-liquid":""}${tt.resting?"-rest":""}`
}

function nR(tt) {
  let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const Lt = function(tt) {
    let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const ht = "none" !== tt.texture,
      Lt = "atlas" === tt.texture,
      Rt = tt.dirLightCount > 0,
      At = iR(tt);
    if (tt.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${tt.dirLightCount}`);
    let bt = 1,
      Ut = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (Lt) {
      tt.animated && (Ut += `@group(2) @binding(${bt++}) var<storage, read> animDataPerTex: array<f32>;\n`), Ut += `@group(2) @binding(${bt++}) var atlasSampler: sampler;\n`;
      for (let pt = 0; pt < tt.atlasCount; pt++) Ut += `@group(2) @binding(${bt++}) var textureAtlas${pt}: texture_2d_array<f32>;\n`
    } else "single" === tt.texture && (Ut += `@group(2) @binding(${bt++}) var diffuseSamplerSampler: sampler;\n`, Ut += `@group(2) @binding(${bt++}) var diffuseSampler: texture_2d<f32>;\n`);
    const Gt = function(tt) {
        const pt = CR,
          ht = "none" !== tt.texture,
          Lt = "atlas" === tt.texture,
          Rt = iR(tt),
          At = tt.dirLightCount > 0;
        return tt.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${ht?"uv: vec2f,":""}\n\t${Lt?"texAtlasIndices: f32,":""}\n\t${tt.lighting?"aPackedLightLevels: f32,":""}\n\t${Rt?"blockFlagWords: vec2u,":""}\n}\n${dR}\n${WR}\n${"single"===tt.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${ht?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===tt.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${Lt?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${tt.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${Rt?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${At?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${pt.position}) position: vec3f,\n\t@location(${pt.normal}) normal: vec4f,\n\t@location(${pt.color}) color: vec4f,\n\t${ht?`@location(${pt.uv}) uv: vec2f,`:""}\n\t${tt.lighting?`@location(${pt.packedLight}) aPackedLightLevels: f32,`:""}\n\t${Rt?`@location(${pt.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: At ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(tt),
      et = `\n${BR}\n${QR}\n${YR}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Ut}\n${ip}\n${Gt.declarations}\nstruct Varyings {\n\t${"none"===pt?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t// Flat, as is vTerrainLambert: every face here is the voxel mesher's, axis-aligned with one unit normal at each corner\n\t@location(1) @interpolate(flat) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${tt.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${Rt?"@location(5) @interpolate(flat) vTerrainLambert: f32,":""}\n\t${ht?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${Lt?"@location(7) texAtlasIndex: f32,":""}\n\t${tt.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${At?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${At&&Lt?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${tt.resting?"":(0,jh.u)(KR)}\n${MR}\n\n@vertex\nfn mainVertex(${Gt.parameter}) -> Varyings {\n\t${Gt.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${At?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${dp.e.placed}u;`:""}\n\t${At&&Lt?function(tt){return zL("vertexInputs.texAtlasIndices",TR(tt)).trim()}(tt):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${tt.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${ht?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${Lt?function(tt){return tt?PR("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(tt.animated):""}\n\t${"single"===tt.texture&&tt.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,jh.bb)(KR)}\n\t${(0,jh.O)(KR,tt.dirLightCount)}\n\t${Rt?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${tt.resting?"":DR}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Lt?gR(tt):""}\n\t${"single"===tt.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${ht?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${tt.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${Rt?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${Kp}));\n\t${iR(tt)?(0,jh.ob)(Yt.c.WGSL):(0,jh.X)(KR)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      kt = new Set;
    tt.lighting && kt.add("BLOXD_LIGHTING");
    Rt && kt.add("BLOXD_TERRAIN_DIRECTIONAL");
    return Dh(et, new Map([...kt].map((tt => [tt, !0]))))
  }(tt, ht);
  if (!iR(tt)) return Lt;
  const Rt = fR(tt, Lt, PR, pt, ht);
  return "none" === ht ? Rt : `${Rt}${function(tt){const pt="none"!==tt.texture&&tt.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${tt.resting?"":DR}\n\t${tt.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${pt&&"atlas"===tt.texture?gR(tt):""}\n\t${pt&&"single"===tt.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${pt?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${dp.e.emissive}u) != 0u;\n\treturn vec4f(fragmentInputs.vNormalW * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(tt)}`
}
const vR = [{
    name: "vDiffuseColor",
    type: "vec4"
  }, {
    name: "vDiffuseInfos",
    type: "vec2"
  }, {
    name: "alphaCutOff",
    type: "float"
  }, {
    name: "vEmissiveColor",
    type: "vec3"
  }, {
    name: "vAmbientColor",
    type: "vec3"
  }, {
    name: "vSpecularColor",
    type: "vec4"
  }, {
    name: "diffuseMatrix",
    type: "mat4"
  }, {
    name: "vReflectionInfos",
    type: "vec2"
  }, {
    name: "reflectionMatrix",
    type: "mat4"
  }],
  ZR = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  yR = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function NR(tt, pt) {
  return `#if defined(${tt}) && ${tt}DIRECTUV == 0\nvarying v${pt}UV: vec2f;\n#endif`
}

function wR(tt, pt, ht) {
  return `#if defined(${tt}) && ${tt}DIRECTUV == 0\nif (uniforms.v${pt}Infos.x==0.)\n{vertexOutputs.v${pt}UV= (uniforms.${ht}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${pt}UV= (uniforms.${ht}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function xR(tt, pt, ht) {
  return `#ifdef ${tt}\n#if ${tt}DIRECTUV == 1\n#define v${pt}UV vMainUV1\n#elif ${tt}DIRECTUV == 2\n#define v${pt}UV vMainUV2\n#else\nvarying v${pt}UV: vec2f;\n#endif\nvar ${ht}SamplerSampler: sampler;\nvar ${ht}Sampler: texture_2d<f32>;\n#endif`
}
const HR = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  VR = 256,
  cR = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  zR = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  aR = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  ER = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  SR = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  JR = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  tA = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  pA = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${zR}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${NR("OPACITY","Opacity")}\n${NR("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${tA}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${aR}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${wR("OPACITY","Opacity","opacity")}\n${wR("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ER}\n#define CUSTOM_VERTEX_MAIN_END\n${SR}\n}\n`;
const hA = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${xR("OPACITY","Opacity","opacity")}\n${xR("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${tA}\n${JR}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((tt,pt)=>function(tt){const pt=`
frame.lights[LITE_LIGHT$ {
    tt
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  tt
}\
nvar diffuse$ {
  tt
}: vec4f = $ {
  pt
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  tt
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  pt
}.vLightData, diffuse$ {
  tt
}.rgb, $ {
  pt
}.vLightSpecular.rgb, diffuse$ {
  tt
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(pt))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, LA = /^([gimus]+)!/, RA = new Set;

function AA(tt) {
  RA.has(tt) || (RA.add(tt), console.warn(`Lite: no place for plugin code at ${tt} in the standard shader: it is left out`))
}

function bA(tt, pt) {
  let ht = tt;
  const Lt = new Map;
  for (const [At, bt] of pt) {
    var Rt;
    Lt.set(At, `${null!==(Rt=Lt.get(At))&&void 0!==Rt?Rt:""}${bt}\n`)
  }
  for (const [At, bt] of Lt) {
    if (!At.startsWith("!")) {
      const tt = `#define ${At}`;
      if (!ht.includes(tt)) {
        AA(At);
        continue
      }
      ht = ht.replace(tt, (() => `\n${bt}\n${tt}`));
      continue
    }
    let tt = At.substring(1),
      pt = "g";
    if (tt.startsWith("!")) pt = "", tt = tt.substring(1);
    else {
      const ht = LA.exec(tt);
      ht && (pt = ht[1], tt = tt.substring(pt.length + 1))
    }
    const Lt = new RegExp(tt, pt.includes("g") ? pt : `${pt}g`);
    let Rt = Lt.exec(ht);
    for (Rt || AA(At); Rt;) {
      const tt = Rt,
        pt = bt.replace(/\$(\d+)/g, ((pt, ht) => Number(ht) < tt.length ? tt[Number(ht)] : ""));
      ht = ht.substring(0, tt.index) + pt + ht.substring(tt.index + tt[0].length), Lt.lastIndex = tt.index + pt.length, Rt = Lt.exec(ht)
    }
  }
  return ht
}
const UA = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  GA = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  eA = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function kA(tt) {
  const pt = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let ht = tt.replace(UA, ((tt, ht, Lt, Rt, At, bt) => ("attribute" === ht ? pt.attributes.push({
    name: At,
    type: bt
  }) : void 0 === ht ? pt.varyings.push({
    name: At,
    type: bt,
    interpolation: TA(bt, Lt, Rt)
  }) : pt.uniforms.push({
    name: At,
    type: mA(bt)
  }), "")));
  return ht = ht.replace(GA, ((tt, ht) => (pt.samplers.add(ht), ""))), ht = ht.replace(eA, ((tt, ht, Lt) => (pt.textures.push({
    name: ht,
    type: Lt
  }), ""))), pt.body = ht, pt
}

function mA(tt) {
  const pt = tt.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    ht = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(pt);
  if (!ht) throw new Error(`Lite: unsupported uniform type ${tt}`);
  return ht
}

function TA(tt, pt, ht) {
  return void 0 === pt && void 0 === ht ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(tt.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === pt ? "@interpolate(flat) " : `@interpolate(${null!==pt&&void 0!==pt?pt:"perspective"}, ${null!==ht&&void 0!==ht?ht:"center"}) `
}

function OA(tt) {
  return iA({
    defines: tt.defines,
    vertex: bA(pA, tt.vertexCode),
    fragment: bA(hA, tt.fragmentCode),
    members: [...vR, ...tt.defines.has("OPACITY") ? ZR : [], ...tt.defines.has("EMISSIVE") ? yR : [], ...tt.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function rA(tt) {
  const pt = tt.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (pt === tt) throw new Error("Lite: fragment main has no return");
  return pt
}
const fA = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${zR}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${aR}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ER}\n${SR}\n}\n`,
  KA = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${JR}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function iA(tt) {
  const pt = tt.defines,
    ht = kA(Dh(tt.vertex, pt)),
    Lt = kA(Dh(tt.fragment, pt)),
    Rt = new Map;
  for (const ot of [...ht.varyings, ...Lt.varyings]) Rt.has(ot.name) || Rt.set(ot.name, ot);
  const At = [...Rt.values()].map(((tt, pt) => `\t@location(${pt}) ${tt.interpolation}${tt.name}: ${tt.type},`)),
    bt = [...tt.members];
  for (const ot of [...ht.uniforms, ...Lt.uniforms]) bt.some((tt => tt.name === ot.name)) || bt.push(ot);
  const Ut = Ah(tt.structName, bt),
    Gt = [],
    et = [];
  let kt = 1;
  const mt = new Set;
  for (const ot of [...ht.textures, ...Lt.textures]) {
    if (mt.has(ot.name)) continue;
    mt.add(ot.name);
    const tt = `${ot.name}Sampler`,
      pt = kt++,
      ht = kt++,
      Lt = ot.type.startsWith("texture_2d_array") ? "2d-array" : ot.type.startsWith("texture_cube") ? "cube" : "2d";
    Gt.push({
      name: ot.name,
      binding: pt,
      samplerBinding: ht,
      dimension: Lt
    }), et.push(`@group(2) @binding(${pt}) var ${ot.name}: ${ot.type};`), et.push(`@group(2) @binding(${ht}) var ${tt}: sampler;`)
  }
  for (const ot of [...ht.samplers, ...Lt.samplers])
    if (!mt.has(ot.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${ot} has no texture`);
  const Tt = [BR, cR, Ut.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${tt.structName};`, ...et].join("\n"),
    Ot = ht.attributes,
    rt = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...ht.attributes.map(((tt, pt) => `\t@location(${pt}) ${tt.name}: ${tt.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    ft = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...At, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Kt = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Lt.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...At, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", ip, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${Kp}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    it = tt => {
      for (const pt of Ut.stridedArrays) tt = tt.replace(new RegExp(`\\b${pt}\\s*\\[(.*?)\\]`, "g"), `${pt}[$1].el`);
      return tt
    };
  return {
    vertex: `${Tt}\n${rt}\n${ft}\n${it(ht.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${Tt}\n${Kt}\n${rA((qt=it(Lt.body),qt.includes("fragmentInputs.position")?qt.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):qt))}`,
    attributes: Ot,
    material: Ut,
    textures: Gt
  };
  var qt
}
const qA = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  oA = tt => ({
    name: tt,
    type: "vec3"
  }),
  IA = tt => ({
    name: tt,
    type: "float"
  }),
  QA = [oA("viewFrom"), IA("exposureScale"), oA("zenithOffset"), IA("fogOn"), oA("up"), IA("ditherOn"), oA("sun"), IA("turbidity"), oA("tint"), IA("rayleigh"), oA("sunDir"), IA("mieStrength"), oA("inScatterR"), IA("mieFocus"), oA("inScatterM"), IA("sunE"), oA("extinctionBeta"), IA("sunsetMix"), IA("mieScale"), IA("mieBase"), IA("mieSlope"), IA("sunDiscE"), IA("exposure")],
  YA = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  BA = Ah("EarthSkyUniforms", [...QA, IA("stars")]),
  DA = Ah("EarthSkyUniforms", [...QA, ...bh]),
  MA = "starsCovered",
  CA = "EARTH_SKY_GATE_OPEN",
  jA = Ah("EarthSkyUniforms", [...QA, IA(MA), ...bh]),
  lA = "cone",
  XA = {
    name: lA,
    type: "vec4",
    arraySize: 2
  },
  sA = Ah("EarthSkyUniforms", [...QA, IA(MA), ...bh, XA]),
  dA = Ah("EarthSkyUniforms", [...QA, ...bh, IA("stars")]),
  WA = Ah("EarthSkyUniforms", [...QA, IA(MA), ...bh, IA("stars")]),
  uA = Ah("EarthSkyUniforms", [...QA, IA(MA), ...bh, IA("stars"), XA]),
  PA = Ah("EarthSkyUniforms", [...QA, IA("stars"), XA]),
  [gA, FA, nA, vA] = ["input.position.x", "input.position.y", `sky.${lA}[0]`, `sky.${lA}[1]`],
  ZA = `dot(${vA}.yzw, vec3f(${gA}, ${FA}, 1.0))`,
  yA = `${ZA} * abs(${ZA}) > ${gA} * (${nA}.x * ${gA} + ${nA}.y * ${FA} + ${nA}.w) + ${FA} * (${nA}.z * ${FA} + ${vA}.x) + 1.0`;

function NA(tt) {
  return `${BR}\n${cR}\n${tt.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const wA = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${qA.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  xA = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  HA = Object.entries(wp).map((tt => {
    let [pt, ht] = tt;
    return `const TONE_${pt}: f32 = ${ht};`
  })).join(" "),
  VA = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  cA = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  zA = `@group(2) @binding(${cA.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${cA.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function aA(tt, pt) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${Vp};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${tt};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${pt};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function EA() {
  const [tt, pt] = Jp;
  return `${BA.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${xA}\n${HA}\n${VA}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${aA("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${tt-1}.0, ${pt-1}.0))) * ${xp}, 1.0);\n}\n`
}
const SA = `@group(2) @binding(${YA.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${YA.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  JA = `override ${CA}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function tb(tt, pt) {
  let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${ip}\n${pt?SA:""}${xA}\n${zA}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${HA}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${VA}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${aA("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${xp};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${hh("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${tt}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===pt?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":"shown"===pt?"\t// The stars, unfogged, by the share the cloud cover leaves clear, as the stars-only pass adds them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom) * clamp(bloxdSpStarsShown, 0.0, 1.0), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${Kp}) { colour.a = ${ht}; }\n\treturn colour;\n}\n`
}

function pb(tt) {
  return `earthSky-sp${tt}`
}

function hb(tt) {
  let {
    stars: pt = !0,
    cover: ht = !1,
    fold: Lt = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === tt) {
    const tt = NA(BA),
      ht = ph("sky", Sp("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      Lt = [cA, YA];
    return {
      vertex: tt + wA,
      fragment: tt + tb(ht, pt ? "add" : "read"),
      attributes: [],
      material: BA,
      textures: Lt
    }
  }
  const Rt = (0, Fp.b)(tt, "sky"),
    At = Lt ? ht ? uA : Rt.stars ? WA : dA : ht ? sA : Rt.stars ? jA : DA,
    bt = NA(At),
    Ut = ih("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    Gt = `\tlet skyColour = ${Rt.hooks.light}(${Ut}).colour;\n`,
    {
      scattering: et,
      defaultLight: kt
    } = {
      scattering: Ep(fh),
      defaultLight: qh("sky", fh, !0)
    },
    mt = Rt.stars ? JA : "",
    Tt = `${CA} && sky.${MA} != 0.0`,
    Ot = ht ? `(${Tt}) || ${yA}` : Tt,
    rt = Rt.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${Ot})` : "1.0";
  return {
    vertex: bt + wA,
    fragment: `${(0,gp.N)()}${et}${kt}${mt}${Rt.code}${bt}${tb(Gt,Lt?Rt.stars?"shown":"add":null,rt)}`,
    attributes: [],
    material: At,
    textures: Lt ? [cA, YA] : [cA]
  }
}

function Lb() {
  let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const pt = tt ? PA : BA,
    ht = NA(pt);
  return {
    vertex: ht + wA,
    fragment: ht + `${SA}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${tt?`select(1.0, 0.0, ${yA})`:"1.0"});\n}\n`,
    attributes: [],
    material: pt,
    textures: [YA]
  }
}
const Rb = {
  color: {
    srcFactor: "dst-alpha",
    dstFactor: "one",
    operation: "add"
  },
  alpha: {
    srcFactor: "one",
    dstFactor: "zero",
    operation: "add"
  }
};
class Ab {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(tt, pt, ht, Lt, Rt) {
    ht !== this.pipeline && (tt.setPipeline(ht), this.pipeline = ht), tt.setBindGroup(1, Lt, [Rt]);
    const At = pt.material.bindGroup;
    At !== this.materialGroup && (tt.setBindGroup(2, At), this.materialGroup = At);
    const bt = pt.program.packGroup;
    bt && bt !== this.packGroup && (tt.setBindGroup(gp.d, bt), this.packGroup = bt);
    const {
      vertexBuffers: Ut,
      vertexOffsets: Gt
    } = this;
    for (let et = 0; et < pt.vertexBuffers.length; et++) Ut[et] === pt.vertexBuffers[et] && Gt[et] === pt.vertexOffsets[et] || (tt.setVertexBuffer(et, pt.vertexBuffers[et], pt.vertexOffsets[et]), Ut[et] = pt.vertexBuffers[et], Gt[et] = pt.vertexOffsets[et]);
    pt.indexBuffer && pt.indexBuffer !== this.indexBuffer && (tt.setIndexBuffer(pt.indexBuffer, pt.indexFormat), this.indexBuffer = pt.indexBuffer)
  }
}
class bb {
  constructor(tt, pt, ht, Lt) {
    this.modelMeshes = tt, this.Sht = pt, this.maker = ht, this.warnOnce = Lt, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (tt, pt) => {
      (pt < -1 || pt > 1) && this.warnOnce(`group:${pt}`, `rendering group ${pt} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(tt) {
    this.collectGroup(tt, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(tt, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(tt, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Sht.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(Ub), this.transparentDraws.sort(Gb)
  }
  collectGroup(tt, pt, ht, Lt, Rt) {
    const At = this.modelMeshes.group(pt),
      bt = this.Sht.group(pt),
      Ut = 0 === pt ? null === bt || void 0 === bt ? void 0 : bt.opaque : void 0;
    this.collectList(tt, null === At || void 0 === At ? void 0 : At.opaque, Ut || null === bt || void 0 === bt ? void 0 : bt.opaque, pt, !1, ht, Rt), Ut && (this.Sht.drawn += this.maker.bundleDraws(tt, Ut, pt)), this.collectList(tt, null === At || void 0 === At ? void 0 : At.alphaTest, void 0, pt, !1, ht, Rt), this.collectList(tt, null === At || void 0 === At ? void 0 : At.transparent, null === bt || void 0 === bt ? void 0 : bt.transparent, pt, !0, Lt, Rt)
  }
  collectList(tt, pt, ht, Lt, Rt, At, bt) {
    var Ut;
    const Gt = At.length;
    pt && this.maker.pushDraws(tt, pt.units, pt.units.length, Lt, Rt, At, pt.rows), ht && (this.Sht.drawn += this.maker.pushDraws(tt, ht, ht.length, Lt, Rt, At));
    const et = Rt ? null === (Ut = this.modelMeshes.group(Lt)) || void 0 === Ut ? void 0 : Ut.text : void 0;
    et && this.maker.pushDraws(tt, et.units, et.units.length, Lt, !0, At, et.rows), bt && eb(At, Gt)
  }
}

function Ub(tt, pt) {
  return tt.program.id - pt.program.id || tt.material.owner.uniqueId - pt.material.owner.uniqueId
}

function Gb(tt, pt) {
  return tt.material.owner.uniqueId - pt.material.owner.uniqueId
}

function eb(tt, pt) {
  for (let ht = pt + 1; ht < tt.length; ht++) {
    const Lt = tt[ht];
    let Rt = ht - 1;
    for (; Rt >= pt && Gb(tt[Rt], Lt) > 0; Rt--) tt[Rt + 1] = tt[Rt];
    tt[Rt + 1] = Lt
  }
}
const kb = {};

function mb(tt) {
  return tt.hasThinInstances ? "thin" : tt.Vkt || tt._userInstancedBuffersStorage ? "instanced" : "none"
}

function Tb(tt, pt, ht) {
  return tt ? (ht._needUVs = !0, tt.optimizeUVAllocation && (0, jt.D)(tt.matrix) ? (ht[`${pt}DIRECTUV`] = tt.uvSet + 1, ht[`MAINUV${tt.uvSet+1}`] = !0) : ht[`${pt}DIRECTUV`] = 0, !0) : (ht[`${pt}DIRECTUV`] = 0, !1)
}

function Ob(tt) {
  const pt = new Map;
  for (const ht in tt) {
    if (95 === ht.charCodeAt(0)) continue;
    const Lt = tt[ht],
      Rt = typeof Lt;
    "number" === Rt || "string" === Rt ? pt.set(ht, String(Lt)) : Lt && "function" !== Rt && pt.set(ht, !0)
  }
  return pt
}

function rb(tt) {
  let pt = "";
  for (const [ht, Lt] of tt) pt += !0 === Lt ? `${ht};` : `${ht}=${Lt};`;
  return pt
}

function fb(tt) {
  const pt = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: ht
    }
    of tt.features)
    for (const tt in ht) pt[tt] = ht[tt];
  return pt
}

function Kb(tt) {
  const pt = tt.parts.geometry;
  return null !== pt && void 0 !== pt && pt.live ? pt : null
}

function ib(tt) {
  var pt;
  return null !== (pt = Kb(tt)) && void 0 !== pt ? pt : kb
}
class qb {
  constructor(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = tt, this.warnOnce = pt, this.programWithModel = ht, this.packFailed = Lt, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(tt, pt, ht, Lt, Rt) {
    const At = pt.owner;
    let bt = this.drawStates.get(pt);
    if (!bt) {
      const tt = pt.parts.materials[pt.range];
      if (!tt) return this.warnOnce("model", `${ht.name} on ${At.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      bt = {
        defines: fb(tt),
        model: tt,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: Rt,
        groupId: Lt,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(pt, bt)
    }
    if (this.programCurrent(bt, pt, Rt, Lt)) return bt.program;
    const {
      model: Ut
    } = bt, Gt = ib(pt), et = this.instanceLayout(At, Rt), kt = this.definesBits(At);
    if (!this.prepareModelDefines(tt, At, Ut, bt.defines, Lt, Rt)) return null;
    bt.instancing = Rt, bt.groupId = Lt, bt.modelVersion = Ut.version, bt.geometry = Gt, bt.instanceLayout = et, bt.definesBits = kt;
    const mt = rb(Ob(bt.defines));
    return mt === bt.definesKey && bt.packVariant === this.modelPackVariant && bt.program && !this.packFailed(bt.program) || (bt.definesKey = mt, bt.packVariant = this.modelPackVariant, bt.program = this.programWithModel(Ut, bt.defines, mt)), bt.program
  }
  programCurrent(tt, pt, ht, Lt) {
    return null !== tt.program && !this.packFailed(tt.program) && tt.instancing === ht && tt.groupId === Lt && this.definesHold(tt, pt, ht)
  }
  definesHold(tt, pt, ht) {
    return tt.modelVersion === tt.model.version && tt.geometry === ib(pt) && tt.instanceLayout === this.instanceLayout(pt.owner, ht) && tt.definesBits === this.definesBits(pt.owner) && tt.packVariant === this.modelPackVariant
  }
  modelPackKind(tt) {
    var pt;
    return 0 === this.modelPackVariant ? null : null !== (pt = (0, Mt.r)(tt, Dt.i.name)) && void 0 !== pt && pt.active ? "placed" : tt.item ? "item" : tt.lifeform ? "lifeform" : tt.box ? "box" : null
  }
  instanceLayout(tt, pt) {
    var ht, Lt, Rt;
    return "thin" === pt ? null !== (Rt = this.resources.Wht.get(tt)) && void 0 !== Rt ? Rt : null : "instanced" === pt && null !== (ht = null === (Lt = tt._userInstancedBuffersStorage) || void 0 === Lt ? void 0 : Lt.interleavedKinds) && void 0 !== ht ? ht : null
  }
  definesBits(tt) {
    const pt = this.view;
    return (tt.visibility < 1 ? 1 : 0) | (tt.hasVertexAlpha ? 2 : 0) | (tt.applyFog ? 4 : 0) | (tt.useVertexColors ? 8 : 0) | (tt.nonUniformScaling ? 16 : 0) | (pt.fogEnabled && 0 !== pt.fogMode ? 32 : 0) | (pt.lightsEnabled ? 64 : 0) | pt.lightCount << 7
  }
  prepareLightDefines(tt, pt, ht) {
    let Lt = 0;
    if (this.view.lightsEnabled && !pt) {
      const pt = Math.min(ht, 4);
      for (; Lt < this.view.lightCount && (tt[`LIGHT${Lt}`] = !0, tt[`LITE_LIGHT${Lt}_SLOT`] = Lt, Lt++, tt._needNormals = !0, Lt !== pt););
    }
    for (let Rt = Lt; Rt < 4; Rt++) tt[`LIGHT${Rt}`] = !1, tt[`LITE_LIGHT${Rt}_SLOT`] = void 0
  }
  prepareModelDefines(tt, pt, ht, Lt, Rt, At) {
    const {
      features: bt
    } = ht;
    Lt._needNormals = !1, Lt._needUVs = !1;
    const Ut = this.view;
    this.prepareLightDefines(Lt, ht.disableLighting, ht.maxSimultaneousLights), Lt.MAINUV1 = !1, Lt.MAINUV2 = !1;
    const Gt = ht.diffuseTexture;
    Gt ? (Lt._needUVs = !0, Lt.DIFFUSE = !0, Gt.optimizeUVAllocation && (0, jt.D)(Gt.matrix) ? (Lt.DIFFUSEDIRECTUV = Gt.uvSet + 1, Lt[`MAINUV${Gt.uvSet+1}`] = !0) : Lt.DIFFUSEDIRECTUV = 0, Gt.uvSet > 1 && this.warnOnce(`uvset:${ht.name}`, `${ht.name} samples UV set ${Gt.uvSet+1}, which is not supported`)) : (Lt.DIFFUSE = !1, Lt.DIFFUSEDIRECTUV = 0);
    const et = ht.opacityTexture,
      kt = ht.emissiveTexture;
    Lt.OPACITY = Tb(et, "OPACITY", Lt), Lt.OPACITYRGB = null !== et && et.getAlphaFromRGB, Lt.EMISSIVE = Tb(kt, "EMISSIVE", Lt), (et && et.uvSet > 1 || kt && kt.uvSet > 1) && this.warnOnce(`uvset:${ht.name}`, `${ht.name} samples a UV set past 2, which is not supported`);
    const mt = ht.reflectionTexture,
      Tt = null !== mt;
    if (Tt) {
      if (!this.resources.boundTexture(mt)) return !1;
      Lt._needNormals = !0
    }
    Lt.REFLECTION = Tt, Lt.REFLECTIONMAP_3D = Tt, Lt.REFLECTIONMAP_SKYBOX = Tt, Lt.REFLECTIONMAP_OPPOSITEZ = Tt && (tt.useRightHandedSystem ? !mt.invertZ : mt.invertZ), Lt.ROUGHNESS = Tt && ht.roughness > 0, Lt.REFLECTIONOVERALPHA = Tt && ht.useReflectionOverAlpha, Lt.LITE_REFLECTION_LUMINANCE = Tt && "cube" === mt.source.kind && mt.source.luminance, (pt.skeleton || pt.morphTargetManager) && this.warnOnce(`skin:${pt.name}`, `${pt.name} has bones or morph targets, which are not supported`), Lt.FOG = ht.fogEnabled && pt.applyFog && Ut.fogEnabled && 0 !== Ut.fogMode, Lt.NONUNIFORMSCALING = pt.nonUniformScaling;
    const {
      visibility: Ot,
      hasVertexAlpha: rt
    } = pt;
    Lt.ALPHATEST = (0, Mt.S)(ht, Ot, rt), Lt.ALPHAFROMDIFFUSE = (0, Mt.eb)(ht), Lt.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== ht.transparencyMode, Lt.ALPHABLEND = null === ht.transparencyMode || (0, Mt.P)(ht, Ot, rt), Lt.PREMULTIPLYALPHA = 7 === ht.alphaMode || 8 === ht.alphaMode, Lt.EMISSIVEASILLUMINATION = ht.useEmissiveAsIllumination, Lt.LINKEMISSIVEWITHDIFFUSE = ht.linkEmissiveWithDiffuse, Lt.TWOSIDEDLIGHTING = !ht.backFaceCulling && ht.twoSidedLighting, Lt.INSTANCES = "none" !== At, Lt.THIN_INSTANCES = "thin" === At, Lt.LITE_FRONT_LAYER = Rt >= 1;
    for (const {
        feature: Bt,
        state: Dt,
        active: Mt
      }
      of bt) {
      var ft, Kt;
      if (Mt) null === (ft = (Kt = (0, Pp.f)(Bt)).prepareDefinesBeforeAttributes) || void 0 === ft || ft.call(Kt, Dt, Lt, tt, pt)
    }
    this.modelPackKind(ht) && (Lt._needNormals = !0), Lt.NORMAL = Lt._needNormals && pt.isVerticesDataPresent("normal"), Lt.UV1 = Lt._needUVs && pt.isVerticesDataPresent("uv"), Lt.UV2 = Lt._needUVs && pt.isVerticesDataPresent("uv2");
    const it = pt.useVertexColors && pt.isVerticesDataPresent("color");
    Lt.VERTEXCOLOR = it, Lt.VERTEXALPHA = pt.hasVertexAlpha && it, Lt.INSTANCESCOLOR = "none" !== At && pt.isVerticesDataPresent("instanceColor");
    for (const {
        feature: Bt,
        state: Dt,
        active: Mt
      }
      of bt) {
      var qt, ot;
      if (Mt) null === (qt = (ot = (0, Pp.f)(Bt)).prepareDefines) || void 0 === qt || qt.call(ot, Dt, Lt, tt, pt, ht)
    }
    const It = tt.Vr();
    for (const {
        feature: Bt,
        state: Dt,
        active: Mt
      }
      of bt) {
      var Qt, Yt;
      if (Mt && !1 === (null === (Qt = (Yt = (0, Pp.f)(Bt)).isReadyForSubMesh) || void 0 === Qt ? void 0 : Qt.call(Yt, Dt, Lt, tt, It))) return !1
    }
    return !0
  }
}

function ob(tt, pt, ht) {
  return tt.codeVersion !== pt.version && function(tt, pt) {
    const ht = [],
      Lt = [];
    for (const {
        feature: Tt,
        state: Ot,
        active: rt
      }
      of pt.features) {
      var Rt, At, bt, Ut;
      if (rt) Ib(null === (Rt = (At = (0, Pp.f)(Tt)).getCustomCode) || void 0 === Rt ? void 0 : Rt.call(At, Ot, "vertex", Yt.c.WGSL), ht), Ib(null === (bt = (Ut = (0, Pp.f)(Tt)).getCustomCode) || void 0 === bt ? void 0 : bt.call(Ut, Ot, "fragment", Yt.c.WGSL), Lt)
    }
    const Gt = [];
    for (const {
        feature: Tt,
        state: Ot
      }
      of pt.features) {
      var et, kt;
      const tt = null === (et = (kt = (0, Pp.f)(Tt)).getUniforms) || void 0 === et ? void 0 : et.call(kt, Ot, Yt.c.WGSL);
      for (const pt of null !== (mt = null === tt || void 0 === tt ? void 0 : tt.ubo) && void 0 !== mt ? mt : []) {
        var mt;
        pt.size && pt.type && Gt.push({
          name: pt.name,
          type: pt.type,
          arraySize: pt.arraySize
        })
      }
    }
    tt.vertexCode = ht, tt.fragmentCode = Lt, tt.pluginUniforms = Gt, tt.codeKey = JSON.stringify([ht, Lt, Gt]), tt.codeVersion = pt.version
  }(tt, pt), `${ht}#${tt.codeKey}`
}

function Ib(tt, pt) {
  if (tt)
    for (const ht in tt) tt[ht] && pt.push([ht, tt[ht]])
}
const Qb = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class Yb {
  constructor(tt) {
    this.warnOnce = tt, this.states = new Map
  }
  renderState(tt, pt, ht, Lt) {
    var Rt;
    let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      bt = null !== (Rt = tt.sideOrientation) && void 0 !== Rt ? Rt : pt.sideOrientation;
    pt._getWorldMatrixDeterminant() < 0 && (bt = 0 === bt ? 1 : 0);
    const Ut = "triangle-list" === At,
      Gt = ht ? tt.alphaMode : 0,
      et = (!ht || (0 === Gt || tt.forceDepthWrite)) && !tt.disableDepthWrite,
      kt = Ut && tt.backFaceCulling ? tt.cullBackFaces ? "back" : "front" : "none",
      mt = Ut && 0 !== bt ? "ccw" : "cw",
      Tt = tt.depthFunction,
      Ot = Ut ? tt.zOffset : 0,
      rt = Ut ? tt.zOffsetUnits : 0,
      ft = !tt.disableColorWrite;
    return Lt && Lt.alphaMode === Gt && Lt.depthWrite === et && Lt.depthFunction === Tt && Lt.cullMode === kt && Lt.frontFace === mt && Lt.zOffset === Ot && Lt.zOffsetUnits === rt && Lt.colourWrite === ft && Lt.topology === At ? Lt : this.stateFor(Gt, et, Tt, kt, mt, Ot, rt, ft, At)
  }
  stateFor(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
    const et = `${tt}|${pt}|${ht}|${Lt}|${Rt}|${At}|${bt}|${Ut}|${Gt}`;
    let kt = this.states.get(et);
    if (!kt) {
      var mt;
      const Tt = tt ? bp(tt) : null;
      tt && !Tt && this.warnOnce(`alpha:${tt}`, `alpha mode ${tt} is not supported`), kt = {
        key: et,
        alphaMode: tt,
        depthFunction: ht,
        zOffset: At,
        zOffsetUnits: bt,
        topology: Gt,
        blend: Tt,
        depthWrite: pt,
        depthCompare: ht && null !== (mt = Qb.get(ht)) && void 0 !== mt ? mt : null,
        cullMode: Lt,
        frontFace: Rt,
        depthBias: -bt,
        depthBiasSlopeScale: -At,
        colourWrite: Ut
      }, this.states.set(et, kt)
    }
    return kt
  }
}
var Bb = ht(41495);

function Db(tt) {
  if (!tt.frozen) return -1;
  let pt = tt.version;
  for (const {
      feature: ht,
      state: Lt,
      active: Rt
    }
    of tt.features) {
    if (!Rt || !ht.bind) continue;
    const tt = (0, Pp.f)(ht).uniformsVersion;
    if (!tt) return -1;
    pt += tt(Lt)
  }
  return pt
}
class Mb {
  constructor(tt, pt, ht) {
    this.slots = tt, this.data = pt, this.textures = ht, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(tt, pt) {
    this.write4(tt, pt, 0, 0, 0, 1)
  }
  updateFloat2(tt, pt, ht) {
    this.write4(tt, pt, ht, 0, 0, 2)
  }
  updateFloat3(tt, pt, ht, Lt) {
    this.write4(tt, pt, ht, Lt, 0, 3)
  }
  updateFloat4(tt, pt, ht, Lt, Rt) {
    this.write4(tt, pt, ht, Lt, Rt, 4)
  }
  updateVector3(tt, pt) {
    this.write4(tt, pt.x, pt.y, pt.z, 0, 3)
  }
  updateVector4(tt, pt) {
    this.write4(tt, pt.x, pt.y, pt.z, pt.w, 4)
  }
  updateColor3(tt, pt) {
    this.write4(tt, pt.r, pt.g, pt.b, 0, 3)
  }
  updateColor4(tt, pt, ht) {
    this.write4(tt, pt.r, pt.g, pt.b, ht, 4)
  }
  updateFloatsFrom(tt, pt, ht, Lt) {
    const Rt = this.slots.get(tt);
    if (!Rt) return;
    const At = this.data,
      bt = Rt.offset;
    for (let Ut = 0; Ut < Lt; Ut++) At[bt + Ut] = pt[ht + Ut]
  }
  updateFloat3TimesFloats(tt, pt, ht, Lt) {
    const Rt = this.slots.get(tt);
    if (!Rt) return;
    const At = this.data,
      bt = Rt.offset;
    At[bt] = pt[ht] * Lt[0], At[bt + 1] = pt[ht + 1] * Lt[1], At[bt + 2] = pt[ht + 2] * Lt[2]
  }
  kLt(tt, pt) {
    const ht = this.slots.get(tt);
    ht && this.data.set(pt.m, ht.offset)
  }
  updateMatrixFloats(tt, pt) {
    const ht = this.slots.get(tt);
    ht && this.data.set(pt, ht.offset)
  }
  updateFloatArray(tt, pt) {
    const ht = this.slots.get(tt);
    if (!ht) return;
    if (!ht.arraySize || ht.stride === ht.floats) return void this.data.set(pt, ht.offset);
    const Lt = Math.min(pt.length, ht.floats * ht.arraySize);
    for (let Rt = 0; Rt < Lt; Rt++) this.data[ht.offset + Math.floor(Rt / ht.floats) * ht.stride + Rt % ht.floats] = pt[Rt]
  }
  updateArray(tt, pt) {
    this.updateFloatArray(tt, pt)
  }
  setTexture(tt, pt) {
    this.textures.set(tt, pt), this.expected.delete(tt)
  }
  expectTexture(tt) {
    this.textures.set(tt, null), this.expected.add(tt)
  }
  write4(tt, pt, ht, Lt, Rt, At) {
    const bt = this.slots.get(tt);
    if (!bt) return;
    const Ut = this.data,
      Gt = bt.offset;
    Ut[Gt] = pt, At > 1 && (Ut[Gt + 1] = ht), At > 2 && (Ut[Gt + 2] = Lt), At > 3 && (Ut[Gt + 3] = Rt)
  }
}

function Cb(tt, pt) {
  const ht = HR,
    Lt = Bb.e,
    Rt = tt.lights,
    At = Math.min(tt.lightCount, 8);
  for (let bt = 0; bt < At; bt++) {
    const tt = ht.lights + bt * ht.lightStride,
      At = bt * Bb.b;
    pt[tt] = Rt[At + Lt.vector], pt[tt + 1] = Rt[At + Lt.vector + 1], pt[tt + 2] = Rt[At + Lt.vector + 2], pt[tt + 3] = Rt[At + Lt.kind] === Bb.d.directional ? 1 : 0, pt[tt + 4] = Rt[At + Lt.diffuse], pt[tt + 5] = Rt[At + Lt.diffuse + 1], pt[tt + 6] = Rt[At + Lt.diffuse + 2], pt[tt + 7] = Rt[At + Lt.range], pt[tt + 8] = Rt[At + Lt.specular], pt[tt + 9] = Rt[At + Lt.specular + 1], pt[tt + 10] = Rt[At + Lt.specular + 2], pt[tt + 11] = Rt[At + Lt.range]
  }
  pt[ht.fogInfos] = tt.fogMode, pt[ht.fogInfos + 1] = tt.fogStart, pt[ht.fogInfos + 2] = tt.fogEnd, pt[ht.fogInfos + 3] = tt.fogDensity, pt[ht.fogColour] = tt.fogColour[0], pt[ht.fogColour + 1] = tt.fogColour[1], pt[ht.fogColour + 2] = tt.fogColour[2], pt[ht.outputHeight] = tt.renderHeight, pt[ht.animTick] = tt.animTick, pt[ht.timeMs] = tt.timeMs
}
class jb {
  constructor(tt) {
    this.instancesOf = tt
  }
  refreshModelUniforms(tt, pt, ht, Lt) {
    const Rt = Db(ht);
    if (Rt >= 0 && Rt === pt.heldVersion && pt.textures.get("diffuseSampler") === ht.diffuseTexture && pt.textures.get("reflectionCubeSampler") === ht.reflectionTexture && pt.textures.get("opacitySampler") === ht.opacityTexture && pt.textures.get("emissiveSampler") === ht.emissiveTexture) return !0;
    if (Rt < 0)
      for (const At of this.instancesOf(ht)) At.heldVersion = -1;
    return this.writeModelUniforms(tt, pt, ht, Lt), pt.heldVersion = Rt, !1
  }
  writeModelUniforms(tt, pt, ht, Lt) {
    const {
      ubo: Rt
    } = pt, At = ht.diffuseTexture, bt = ht.diffuseColor;
    Rt.updateFloat4("vDiffuseColor", bt[0], bt[1], bt[2], ht.alpha), At && (Rt.updateFloat2("vDiffuseInfos", At.uvSet, At.level), Rt.updateMatrixFloats("diffuseMatrix", At.matrix)), Rt.updateFloat("alphaCutOff", ht.alphaCutOff), Rt.updateFloatsFrom("vEmissiveColor", ht.emissiveColor, 0, 3), Rt.updateFloat3TimesFloats("vAmbientColor", Lt.ambientColour, 0, ht.ambientColor);
    const Ut = ht.specularColor;
    Rt.updateFloat4("vSpecularColor", Ut[0], Ut[1], Ut[2], ht.specularPower), Rt.setTexture("diffuseSampler", At);
    const Gt = ht.opacityTexture;
    Gt && (Rt.updateFloat2("vOpacityInfos", Gt.uvSet, Gt.level), Rt.updateMatrixFloats("opacityMatrix", Gt.matrix)), Rt.setTexture("opacitySampler", Gt);
    const et = ht.emissiveTexture;
    et && (Rt.updateFloat2("vEmissiveInfos", et.uvSet, et.level), Rt.updateMatrixFloats("emissiveMatrix", et.matrix)), Rt.setTexture("emissiveSampler", et);
    const kt = ht.reflectionTexture;
    kt && Rt.updateMatrixFloats("reflectionMatrix", kt.matrix), Rt.updateFloat2("vReflectionInfos", kt ? kt.level * tt.iblIntensity : 0, ht.roughness), Rt.setTexture("reflectionCubeSampler", kt);
    const mt = tt.Vr();
    for (const {
        feature: rt,
        state: ft,
        active: Kt
      }
      of ht.features) {
      var Tt, Ot;
      if (Kt) null === (Tt = (Ot = (0, Pp.f)(rt)).bind) || void 0 === Tt || Tt.call(Ot, ft, Rt, tt, mt)
    }
  }
}

function lb(tt) {
  const pt = tt.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(pt) ? "u32" : /i32|^vec\di$/.test(pt) ? "i32" : "f32"
}

function Xb(tt, pt) {
  const ht = tt.getSize(),
    Lt = lb(pt),
    Rt = tt => 4 === ht ? `${tt}x4` : 2 === ht ? `${tt}x2` : null;
  if ("f32" === Lt) {
    if (5126 === tt.type) return 1 === ht ? "float32" : ht >= 2 && ht <= 4 ? `float32x${ht}` : null;
    if (!tt.normalized) return null;
    switch (tt.type) {
      case 5121:
        return Rt("unorm8");
      case 5120:
        return Rt("snorm8");
      case 5123:
        return Rt("unorm16");
      case 5122:
        return Rt("snorm16")
    }
    return null
  }
  const At = "u32" === Lt ? "uint" : "sint";
  switch (tt.type) {
    case 5125:
    case 5124:
      return 1 === ht ? `${At}32` : ht <= 4 ? `${At}32x${ht}` : null;
    case 5121:
    case 5120:
      return Rt(`${At}8`);
    case 5123:
    case 5122:
      return Rt(`${At}16`)
  }
  return null
}

function sb(tt) {
  var pt;
  const ht = /(8|16|32)(?:x(\d))?$/.exec(tt);
  return ht ? Number(ht[1]) / 8 * Number(null !== (pt = ht[2]) && void 0 !== pt ? pt : 1) : 4
}
class db {
  constructor(tt, pt, ht) {
    this.resources = tt, this.limits = pt, this.warnOnce = ht, this.layouts = new Map
  }
  resolveInputs(tt, pt, ht, Lt) {
    const Rt = [],
      At = ht.program.attributes,
      bt = [];
    for (let kt = 0; kt < At.length; kt++) {
      const ht = At[kt],
        Ut = ht.optional ? null : this.resources.vertexInput(tt, ht.name, Lt);
      if (!Ut) {
        const tt = lb(ht.type),
          pt = "u32" === tt ? "uint32x4" : "i32" === tt ? "sint32x4" : "float32x4";
        bt.push(null);
        const Lt = Rt.find((tt => null === tt.data));
        Lt ? Lt.attributes.push({
          shaderLocation: kt,
          offset: 0,
          format: pt
        }) : Rt.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: kt,
            offset: 0,
            format: pt
          }]
        });
        continue
      }
      const Gt = Ut.getBuffer();
      bt.push(Ut);
      const et = Xb(Ut, ht.type);
      if (!et) return this.warnOnce(`format:${pt}:${ht.name}`, `${pt}'s ${ht.name} (type ${Ut.type}, size ${Ut.getSize()}) has no WebGPU vertex format`), null;
      const mt = Ut.getIsInstanced() ? "instance" : "vertex",
        Tt = Ut.byteStride,
        Ot = sb(et),
        rt = Rt.find((tt => tt.data === Gt && tt.stride === Tt && tt.step === mt && Ut.byteOffset >= tt.base && Ut.byteOffset - tt.base + Ot <= Tt));
      rt ? rt.attributes.push({
        shaderLocation: kt,
        offset: Ut.byteOffset - rt.base,
        format: et
      }) : Rt.push({
        data: Gt,
        base: Ut.byteOffset,
        stride: Tt,
        step: mt,
        attributes: [{
          shaderLocation: kt,
          offset: 0,
          format: et
        }]
      })
    }
    if (Rt.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${pt}`, `${pt} needs ${Rt.length} vertex buffers`), null;
    let Ut = "";
    for (const kt of Rt) {
      Ut += `${kt.stride}${"instance"===kt.step?"i":"v"}`;
      for (const tt of kt.attributes) Ut += `,${tt.shaderLocation}:${tt.offset}:${tt.format}`;
      Ut += ";"
    }
    let Gt = this.layouts.get(Ut);
    Gt || (Gt = {
      key: Ut,
      buffers: Rt.map((tt => ({
        arrayStride: tt.stride,
        stepMode: tt.step,
        attributes: tt.attributes
      }))),
      instanceEnds: Rt.map((tt => {
        let pt = -1;
        if ("instance" === tt.step)
          for (const ht of tt.attributes) pt = Math.max(pt, ht.offset + sb(ht.format));
        return pt
      }))
    }, this.layouts.set(Ut, Gt));
    const et = Rt.map((tt => tt.base));
    return {
      program: ht,
      sources: bt,
      layout: Gt,
      slotData: Rt.map((tt => tt.data)),
      ZH: et,
      buffers: [],
      offsets: et,
      ends: [],
      state: null,
      pipelineKey: "",
      pipeline: null,
      pipelineTarget: "",
      geometry: null,
      instanceLayout: null,
      draw: null,
      retained: null,
      gpuVersion: -1,
      fitInstances: 0
    }
  }
}

function Wb(tt, pt, ht, Lt) {
  const Rt = pt.program.program.attributes;
  for (let At = 0; At < Rt.length; At++) {
    if ((Rt[At].optional ? null : ht.vertexInput(tt, Rt[At].name, Lt)) !== pt.sources[At]) return !1
  }
  return !0
}
var ub = ht(41223);
const Pb = new ub.ar,
  gb = new ub.ar,
  Fb = new ub.Quaternion,
  nb = new Float64Array(3),
  vb = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  Zb = new WeakMap,
  yb = new Float64Array(16);

function Nb(tt, pt, ht) {
  var Lt;
  const Rt = ht.worldMatrix;
  tt.updateFloat3("viewFrom", Rt[12], Rt[13], Rt[14]), tt.updateFloatsFrom("zenithOffset", pt.cameraOffset, 0, 3), tt.updateFloatsFrom("up", pt.up, 0, 3), pt.luminance > 0 && Zb.set(pt, pt.luminance);
  const At = null !== (Lt = Zb.get(pt)) && void 0 !== Lt ? Lt : 0;
  var bt;
  tt.updateFloat("exposure", At), tt.updateFloat("exposureScale", At > 0 ? (bt = At, Math.log2(2 / Math.pow(bt, 4))) : 0), tt.updateFloat("turbidity", pt.turbidity), tt.updateFloat("rayleigh", pt.rayleigh), tt.updateFloat("mieStrength", pt.mieCoefficient), tt.updateFloat("mieFocus", pt.mieDirectionalG), tt.updateFloatsFrom("tint", pt.tint, 0, 3), tt.updateFloat("fogOn", pt.fog && ht.fogEnabled && 0 !== ht.fogMode ? 1 : 0), tt.updateFloat("ditherOn", pt.dithering ? 1 : 0);
  const Ut = pt.sunPosition;
  if (Pb.set(Ut[0], Ut[1], Ut[2]), !pt.useSunPosition) {
    const tt = Math.PI * (pt.inclination - .5),
      ht = 2 * Math.PI * (pt.azimuth - .5);
    Pb.set(pt.LO * Math.cos(ht) * Math.cos(tt), pt.LO * Math.sin(-tt), pt.LO * Math.sin(ht) * Math.cos(tt)), ub.Quaternion.FromUnitVectorsToRef(ub.ar.UpReadOnly, gb.set(pt.up[0], pt.up[1], pt.up[2]), Fb), Pb.rotateByQuaternionToRef(Fb, Pb)
  }
  tt.updateVector3("sun", Pb), nb[0] = Pb.x, nb[1] = Pb.y, nb[2] = Pb.z;
  const Gt = Np(pt, nb, vb);
  tt.updateFloatsFrom("sunDir", Gt.sunDir, 0, 3), tt.updateFloat("sunE", Gt.sunE), tt.updateFloatsFrom("inScatterR", Gt.inScatterR, 0, 3), tt.updateFloatsFrom("inScatterM", Gt.inScatterM, 0, 3), tt.updateFloatsFrom("extinctionBeta", Gt.extinctionBeta, 0, 3), tt.updateFloat("sunsetMix", Gt.sunsetMix), tt.updateFloat("sunDiscE", Gt.sunDiscE), tt.updateFloat("mieScale", Gt.mieScale), tt.updateFloat("mieBase", Gt.mieBase), tt.updateFloat("mieSlope", Gt.mieSlope)
}

function wb(tt, pt) {
  const ht = pt.fogEnabled && 0 !== pt.fogMode ? 1 : 0,
    Lt = pt.fogColour;
  tt.updateFloat3("fogColour", Lt[0] * ht, Lt[1] * ht, Lt[2] * ht), tt.updateFloatsFrom("skyLightColour", pt.skyLightColour, 0, 3), tt.updateFloatsFrom("ambientLightColour", pt.ambientLightColour, 0, 3);
  const Rt = pt.XAt;
  tt.updateFloat("sunOpacity", Rt[0]), tt.updateFloat("moonOpacity", Rt[1]), tt.updateFloat("starOpacity", Rt[2])
}

function xb(tt, pt) {
  const ht = yb;
  ht[0] = pt.far, ht[5] = pt.far, ht[10] = pt.far, ht[15] = 1;
  const Lt = tt.infiniteDistance;
  for (let Rt = 0; Rt < 3; Rt++) ht[12 + Rt] = tt.position[Rt] + (Lt ? pt.worldMatrix[12 + Rt] : 0);
  return yb
}
var Hb;
const Vb = "earth-sky-lut",
  cb = new WeakMap;

function zb(tt) {
  let pt = cb.get(tt);
  if (!pt) {
    const ht = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    pt = {
      view: tt.createTexture({
        label: Vb,
        size: [...Jp],
        format: "rgba16float",
        usage: ht
      }).createView(),
      sampler: tt.createSampler({
        label: Vb,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, cb.set(tt, pt)
  }
  return pt
}

function ab() {
  const {
    lookup: tt,
    lookupSampler: pt
  } = gp.x, ht = GPUShaderStage.FRAGMENT;
  return [{
    binding: tt,
    visibility: ht,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: pt,
    visibility: ht,
    sampler: {
      type: "filtering"
    }
  }]
}

function Eb(tt) {
  const {
    view: pt,
    sampler: ht
  } = zb(tt), {
    lookup: Lt,
    lookupSampler: Rt
  } = gp.x;
  return [{
    binding: Lt,
    resource: pt
  }, {
    binding: Rt,
    resource: ht
  }]
}
const Sb = [...new Set((null !== (Hb = EA().match(/\bsky\.\w+/g)) && void 0 !== Hb ? Hb : []).map((tt => tt.slice(4))))].map((tt => BA.slots.get(tt)));
class Jb {
  constructor(tt, pt) {
    this.device = tt, this.handle = {}, this.drawn = new Float32Array(BA.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const ht = zb(tt);
    this.target = ht.view, pt.bindEngineTexture(this.handle, ht), this.layout = tt.createBindGroupLayout({
      label: Vb,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(tt, pt) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: ht
    } = this;
    if (Sb.every((pt => {
        let {
          offset: Lt,
          floats: Rt
        } = pt;
        for (let At = Lt; At < Lt + Rt; At++)
          if (tt[At] !== ht[At]) return !1;
        return !0
      }))) return;
    let Lt = this.groups.get(pt);
    Lt || (Lt = this.device.createBindGroup({
      label: Vb,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: pt
        }
      }]
    }), this.groups.set(pt, Lt)), this.pending = {
      data: tt,
      group: Lt
    }
  }
  encode(tt) {
    const {
      pending: pt,
      pipeline: ht
    } = this;
    if (!pt || !ht) return;
    this.pending = null, this.drawn.set(pt.data.subarray(0, this.drawn.length));
    const Lt = tt.beginRenderPass({
      label: Vb,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    Lt.setPipeline(ht), Lt.setBindGroup(0, pt.group), Lt.draw(3), Lt.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const tt = this.device.createShaderModule({
      label: Vb,
      code: EA()
    });
    this.device.createRenderPipelineAsync({
      label: Vb,
      layout: this.device.createPipelineLayout({
        label: Vb,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: tt,
        entryPoint: "vs"
      },
      fragment: {
        module: tt,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((tt => {
      this.pipeline = tt
    }), (tt => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", tt), mp(this.device, "mesh", Vb, tt)
    }))
  }
}
var tU = ht(41698),
  pU = ht(41533);
const hU = new Float64Array(9),
  LU = new Float64Array(3),
  RU = new Float64Array(4);

function AU(tt, pt) {
  return hU[3 * tt] * hU[3 * pt] + hU[3 * tt + 1] * hU[3 * pt + 1] + hU[3 * tt + 2] * hU[3 * pt + 2]
}

function bU(tt, pt, ht) {
  return LU[tt] * LU[pt] - AU(tt, pt) / ht
}

function UU(tt, pt, ht, Lt, Rt) {
  const At = Math.sqrt(pt * pt - tt * ht),
    bt = Math.floor((pt - At) / ht) - 2,
    Ut = Math.ceil((pt + At) / ht) + 2,
    Gt = ht > 0 && bt <= Ut;
  RU[Rt] = Gt ? Math.min(Math.max(bt, 0), Lt) : 0, RU[Rt + 1] = Gt ? Math.min(Math.max(Ut, 0), Lt) : Lt
}

function GU(tt, pt, ht, Lt, Rt, At) {
  tt[4 * pt] = ht, tt[4 * pt + 1] = Lt, tt[4 * pt + 2] = Rt, tt[4 * pt + 3] = At
}

function eU(tt, pt, ht, Lt, Rt) {
  const At = pt;
  if (At[1] || At[3] || At[4] || At[7] || At[12] || At[13] || At[15] || !(At[0] && At[5] && At[11] && Lt > 0 && Rt > 0)) return !1;
  const bt = 1 / At[11],
    Ut = 2 / (At[0] * Lt),
    Gt = -2 / (At[5] * Rt),
    et = -(1 + At[8] * bt) / At[0],
    kt = (1 - At[9] * bt) / At[5];
  for (let ft = 0; ft < 3; ft++) hU[ft] = ht[ft] * Ut, hU[3 + ft] = ht[4 + ft] * Gt, hU[6 + ft] = ht[ft] * et + ht[4 + ft] * kt + ht[8 + ft] * bt;
  const mt = AU(2, 2),
    Tt = Math.cos(tt.angle) * Math.sqrt(mt);
  if (!(Tt > 0)) return !1;
  const Ot = tt.uniform,
    rt = tt.screen;
  rt[0] = AU(0, 0) / mt, rt[1] = 2 * AU(0, 1) / mt, rt[2] = AU(1, 1) / mt, rt[3] = 2 * AU(0, 2) / mt, rt[4] = 2 * AU(1, 2) / mt;
  for (let ft = 0; ft < 3; ft++) LU[ft] = (hU[3 * ft] * Ot[0] + hU[3 * ft + 1] * Ot[1] + hU[3 * ft + 2] * Ot[2]) / Tt, rt[5 + ft] = LU[ft];
  return function(tt, pt, ht, Lt) {
    const Rt = bU(0, 0, tt),
      At = bU(0, 1, tt),
      bt = bU(1, 1, tt),
      Ut = bU(0, 2, tt),
      Gt = bU(1, 2, tt),
      et = bU(2, 2, tt),
      kt = Rt * bt - At ** 2;
    UU(bt * et - Gt ** 2, At * Gt - Ut * bt, kt, pt, 0), UU(Rt * et - Ut ** 2, At * Ut - Rt * Gt, kt, ht, 2);
    const mt = RU[0],
      Tt = RU[1],
      Ot = RU[2],
      rt = RU[3];
    GU(Lt, 0, 0, 0, pt, Ot), GU(Lt, 1, 0, rt, pt, ht - rt), GU(Lt, 2, 0, Ot, mt, rt - Ot), GU(Lt, 3, Tt, Ot, pt - Tt, rt - Ot), GU(Lt, 4, mt, Ot, Tt - mt, rt - Ot)
  }(mt, Lt, Rt, tt.cut), tt.width = Lt, tt.height = Rt, !0
}
class kU {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function mU(tt, pt, ht, Lt, Rt) {
  const At = tt[pt + 12] - ht[0],
    bt = tt[pt + 13] - ht[1],
    Ut = tt[pt + 14] - ht[2],
    Gt = Math.hypot(At, bt, Ut),
    et = Math.hypot(tt[pt], tt[pt + 1], tt[pt + 2]),
    kt = Math.hypot(tt[pt + 4], tt[pt + 5], tt[pt + 6]);
  return Gt > 0 && et > 0 && kt > 0 && (Rt.angle = Math.atan(Math.hypot(et, kt) / (2 * Gt)) + Lt, Rt.pad = Lt, Rt.ringTan = 1.6 * Math.min(et, kt) / (2 * Gt), Rt.uniform[0] = At / Gt, Rt.uniform[1] = bt / Gt, Rt.uniform[2] = Ut / Gt, Rt.uniform[3] = Math.cos(Rt.angle), !0)
}

function TU(tt, pt, ht) {
  const Lt = Math.min(Math.abs(tt[0]) * pt, Math.abs(tt[5]) * ht) / 2;
  return Lt > 0 ? Math.atan(1 / Lt) : Math.PI / 2
}

function OU(tt, pt) {
  const ht = tt.angle + pt;
  return pt <= tt.pad && ht < Math.PI / 2 && Math.tan(ht) <= tt.ringTan
}

function rU(tt, pt) {
  const ht = tt.uniform,
    Lt = -Math.sin(tt.angle);
  for (let Rt = 8; Rt < 24; Rt += 4)
    if (pt[Rt] * ht[0] + pt[Rt + 1] * ht[1] + pt[Rt + 2] * ht[2] < Lt) return !1;
  return !0
}
const fU = (tt, pt) => ({
    srcFactor: tt,
    dstFactor: pt,
    operation: "add"
  }),
  KU = new WeakMap,
  iU = {
    color: Rb.color,
    alpha: fU("one", "one-minus-src-alpha")
  };
class qU {
  constructor() {
    this.geometry = (0, pU.k)(function() {
      const tt = (0, tU.j)({
          width: 1,
          height: 1
        }),
        {
          positions: pt,
          normals: ht,
          uvs: Lt,
          indices: Rt
        } = tt,
        At = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const bt of [1, 1.6])
        for (let Rt = 0; Rt < 4; Rt++) pt.push(tt.positions[3 * Rt] * bt, tt.positions[3 * Rt + 1] * bt, 0), ht.push(0, 0, -1), Lt.push((tt.uvs[2 * Rt] - .5) * bt + .5, (tt.uvs[2 * Rt + 1] - .5) * bt + .5), At.push(1, 1, 1, 0);
      for (let bt = 0; bt < 4; bt++) {
        const tt = (bt + 1) % 4;
        Rt.push(4 + bt, 8 + bt, 8 + tt, 4 + bt, 8 + tt, 4 + tt)
      }
      return {
        positions: pt,
        normals: ht,
        uvs: Lt,
        indices: Rt,
        named: {
          color: At
        }
      }
    }()), this.cone = new kU, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new kU, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  BO(tt, pt, ht) {
    this.projection.set(ht.projectionMatrix);
    const Lt = TU(ht.projectionMatrix, ht.renderWidth, ht.renderHeight),
      Rt = this.eye;
    for (let bt = 0; bt < 3; bt++) Rt[bt] = ht.worldMatrix[12 + bt];
    this.width = ht.renderWidth, this.height = ht.renderHeight, this.sighted = null;
    let At = null;
    for (const bt of tt) {
      const tt = bt.material.model,
        Ut = bt.slotOffset / 4,
        Gt = this.spare;
      if (null !== tt && void 0 !== tt && tt.skyBody && tt.alpha * pt[Ut + 16] > 0 && (this.sighted ??= bt, mU(pt, Ut, Rt, Lt, Gt) && rU(Gt, ht.frustum) && OU(Gt, Lt))) {
        if (At) return null;
        At = bt, this.spare = this.cone, this.cone = Gt, this.opaque = tt.alpha * pt[Ut + 16] >= 1
      }
    }
    return At && eU(this.cone, ht.projectionMatrix, ht.worldMatrix, ht.renderWidth, ht.renderHeight) ? At : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(tt, pt, ht) {
    const Lt = this.madeOf;
    return Lt[0] === tt && Lt[1] === pt && Lt[2] === ht.program && Lt[3] === ht.state || (Lt.splice(0, 4, tt, pt, ht.program, ht.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(tt, pt) {
    (this.building ? pt && this.complete : this.warmOn.has(tt)) ? this.warmOn.add(tt): (this.warmOn.delete(tt), this.cold = !0)
  }
  secondKey(tt) {
    let pt = this.secondKeys.get(tt);
    return pt || (pt = {}, this.secondKeys.set(tt, pt)), pt
  }
  warm(tt) {
    for (const pt of tt) this.warmDraw(pt)
  }
  warmDraw(tt) {
    let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    tt ? pt.push(tt) : this.complete = !1
  }
  set(tt, pt, ht, Lt, Rt, At, bt) {
    for (const Ut of tt) Ut === Rt ? this.list.push(At, bt) : this.list.push(Ut === tt[0] ? pt : Ut === ht ? Lt : Ut);
    this.twins.set(pt, tt[0]), this.needs.push(pt, tt[0]), Lt && (this.twins.set(Lt, ht), this.needs.push(Lt, ht)), this.needs.push(At, bt)
  }
  setNight(tt, pt, ht, Lt) {
    this.list.push(tt[0], Lt, pt);
    for (const Rt of tt) Rt !== tt[0] && Rt !== pt && Rt !== ht && this.list.push(Rt);
    this.needs.push(tt[0], pt, Lt)
  }
  draw(tt, pt) {
    if (0 === this.twins.size) return pt(this.list);
    const {
      cut: ht,
      width: Lt,
      height: Rt
    } = this.cone, At = this.one;
    let bt = 0;
    for (const Ut of this.list) {
      const Gt = this.twins.get(Ut);
      if (At[0] = Ut, Gt) {
        for (let Lt = 0; Lt < ht.length; Lt += 4) ht[Lt + 2] > 0 && ht[Lt + 3] > 0 && (tt.setScissorRect(ht[Lt], ht[Lt + 1], ht[Lt + 2], ht[Lt + 3]), At[0] = Lt < 16 ? Gt : Ut, bt += pt(At));
        tt.setScissorRect(0, 0, Lt, Rt)
      } else bt += pt(At)
    }
    return bt
  }
  fits(tt) {
    const {
      targetWidth: pt,
      targetHeight: ht
    } = tt;
    return pt === this.cone.width && ht === this.cone.height && OU(this.cone, TU(this.projection, pt, ht))
  }
  aheadOn(tt) {
    return this.ahead && tt.targetWidth === this.width && tt.targetHeight === this.height
  }
}
class oU {
  constructor(tt, pt) {
    this.device = tt, this.resources = pt, this.version = 0, this.data = new Float32Array(eh.floats), this.ubo = new Mb(eh.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(tt, pt, ht, Lt) {
    var Rt;
    if (! function(tt) {
        return !!tt && Lh.e.some((pt => {
          var ht;
          return !(null === (ht = (0, Fp.d)(tt.defineFor(pt))) || void 0 === ht || !ht.sky)
        }))
      }(Lt)) return;
    const At = this.ubo;
    let bt = mh;
    pt && (Nb(At, pt, tt), wb(At, tt), At.updateFloat4("fogInfos", tt.fogMode, tt.fogStart, tt.fogEnd, tt.fogDensity), At.updateFloatsFrom("boxCentre", xb(pt, tt), 12, 3), At.updateFloat("boxHalf", tt.far / 2), bt = Th);
    let Ut = null;
    !pt && ht && (Ut = this.resources.boundTexture(ht), Ut && (At.updateMatrixFloats("cubeMatrix", ht.matrix), At.updateFloat("cubeLevel", ht.level), At.updateFloat("cubeOppositeZ", ht.invertZ ? 1 : 0), At.updateFloat("cubeLuminance", "cube" === ht.source.kind && ht.source.luminance ? 1 : 0), bt = Oh)), At.updateFloatsFrom("clear", tt.clearColour, 0, 3), At.updateFloat("kind", bt), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (Rt = Ut) && void 0 !== Rt ? Rt : this.standInCube())
  }
  entries() {
    var tt;
    const pt = gp.x,
      ht = null !== (tt = this.cube) && void 0 !== tt ? tt : this.standInCube();
    return [{
      binding: pt.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: pt.cube,
      resource: ht.view
    }, {
      binding: pt.sampler,
      resource: ht.sampler
    }, ...Eb(this.device)]
  }
  bindCube(tt) {
    var pt;
    (null === (pt = this.cube) || void 0 === pt ? void 0 : pt.view) === tt.view && this.cube.sampler === tt.sampler || (this.cube = tt, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * eh.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const tt = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: tt.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: "shader-pack-sky-stand-in"
        })
      }
    }
    return this.standIn
  }
}
var IU = ht(43061);
const QU = new WeakMap,
  YU = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  BU = new WeakMap;

function DU(tt) {
  let pt = BU.get(tt);
  if (!pt) {
    const ht = gp.t,
      Lt = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      Rt = tt.createTexture({
        label: "shader-pack-noise",
        size: [ht, ht],
        format: "rgba8unorm",
        usage: Lt
      });
    tt.queue.writeTexture({
      texture: Rt
    }, (0, gp.O)(), {
      bytesPerRow: 4 * ht
    }, [ht, ht]);
    const At = tt.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    pt = {
      view: Rt.createView(),
      sampler: At
    }, BU.set(tt, pt)
  }
  return pt
}
const MU = {
  tile: new WeakMap,
  reach: new WeakMap
};

function CU(tt, pt) {
  let ht = MU[pt].get(tt);
  if (!ht) {
    const Lt = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [Rt, At] = "tile" === pt ? ["sky-cells", "r32float"] : ["sky-cell-reach", IU.l.reach.format];
    ht = tt.createTexture({
      label: Rt,
      size: [IU.l.size, IU.l.size],
      format: At,
      usage: Lt
    }).createView(), MU[pt].set(tt, ht)
  }
  return ht
}

function jU(tt) {
  return CU(tt, "tile")
}

function lU(tt) {
  return CU(tt, "reach")
}

function XU(tt) {
  return `${tt.depth?"-depth":""}${tt.sunShadow?"-shadow":""}${tt.shadowMask?"-mask":""}${tt.sky?"-sky":""}${tt.noise?"-noise":""}${tt.cells?"-cells":""}${"reach"===tt.cells?"-reach":""}`
}

function sU(tt) {
  let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${tt.depth||pt&&tt.shadowMask?"terrain-":""}shader-pack-inputs${XU(tt)}`
}

function dU(tt, pt) {
  let ht = QU.get(tt);
  ht || (ht = new Map, QU.set(tt, ht));
  const Lt = XU(pt);
  let Rt = ht.get(Lt);
  if (!Rt) {
    const At = [{
      binding: gp.b,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: gp.h
      }
    }, {
      binding: gp.G,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (pt.depth && At.push({
        binding: gp.u,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), pt.sunShadow && At.push(... function() {
        const tt = GPUShaderStage.FRAGMENT,
          pt = gp.A;
        return [{
          binding: pt.uniform,
          visibility: tt,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: pt.bO,
          visibility: tt,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: pt.special,
          visibility: tt,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: pt.volume,
          visibility: tt,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: pt.sampler,
          visibility: tt,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: pt.entities,
          visibility: tt,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: pt.entityGrids,
          visibility: tt,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), pt.shadowMask && At.push({
        binding: gp.D,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), pt.sky && At.push(... function() {
        const tt = GPUShaderStage.FRAGMENT,
          pt = gp.x;
        return [{
          binding: pt.uniform,
          visibility: tt,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * eh.floats
          }
        }, {
          binding: pt.cube,
          visibility: tt,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: pt.sampler,
          visibility: tt,
          sampler: {
            type: "filtering"
          }
        }, ...ab()]
      }()), pt.noise && At.push(... function() {
        const tt = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: gp.s.texture,
          visibility: tt,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: gp.s.sampler,
          visibility: tt,
          sampler: {
            type: "filtering"
          }
        }]
      }()), pt.cells) {
      const tt = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      At.push({
        binding: IU.l.texture,
        visibility: tt,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === pt.cells && At.push({
        binding: IU.l.reach.texture,
        visibility: tt,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    Rt = tt.createBindGroupLayout({
      label: sU(pt),
      entries: At
    }), ht.set(Lt, Rt)
  }
  return Rt
}

function WU(tt) {
  return dU(tt, YU)
}

function uU(tt, pt) {
  if (!pt) return !1;
  const ht = (0, Fp.d)(tt);
  return !!ht && ZL(ht, pt)
}

function PU(tt) {
  var pt;
  return !(null === (pt = (0, Fp.d)(tt)) || void 0 === pt || !pt.sky)
}

function gU(tt) {
  var pt;
  return !(null === (pt = (0, Fp.d)(tt)) || void 0 === pt || !pt.noise)
}

function FU(tt) {
  const pt = (0, Fp.d)(tt);
  return null !== pt && void 0 !== pt && pt.skyCellReach ? "reach" : !(null === pt || void 0 === pt || !pt.skyCells) && "tile"
}

function nU(tt, pt) {
  let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!iR(pt)) return [];
  return [dU(tt, {
    depth: kR(pt.packVariant),
    sunShadow: uU(pt.packVariant, ht),
    shadowMask: Lt,
    sky: PU(pt.packVariant),
    noise: gU(pt.packVariant),
    cells: FU(pt.packVariant)
  })]
}
class vU {
  constructor(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = tt, this.sunShadow = ht, this.sky = Lt, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(gp.h), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = tt.createBuffer({
      label: "shader-pack-inputs",
      size: gp.h,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Rt = (0, gp.J)(pt);
    this.textures = tt.createBuffer({
      label: "shader-pack-textures",
      size: Rt.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), tt.queue.writeBuffer(this.textures, 0, Rt), this.bindGroup = tt.createBindGroup({
      label: "shader-pack-inputs",
      layout: WU(tt),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: gp.b,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: gp.G,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(tt, pt, ht) {
    (0, gp.R)(this.data, {
      seconds: tt.seconds(),
      lit: ht,
      renderOffset: tt.renderOffset(),
      sunDirection: tt.sunDirection(),
      eyePosition: pt,
      shadowDirection: tt.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(tt, pt) {
    var ht;
    let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const Ut = pt ? this.sunShadow : null;
    if ((pt || Lt) && !Ut) throw new Error("A shader pack program binds sun shadows on a page without them");
    const Gt = Rt ? this.sky : null;
    if (Rt && !Gt) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!tt && !Ut && !Gt && !At && !bt) return this.bindGroup;
    tt && this.depthView !== tt && (this.depthView = tt, this.forgetGroups((tt => tt.depth))), Lt && this.maskView !== Lt && (this.maskView = Lt, this.forgetGroups((tt => !!tt.shadowMask))), Gt && this.skyVersion !== Gt.version && (this.skyVersion = Gt.version, this.forgetGroups((tt => !!tt.sky)));
    const et = (tt ? 1 : 0) | (Ut ? 2 : 0) | (Lt ? 4 : 0) | (Gt ? 8 : 0) | (At ? 16 : 0) | (bt ? 32 : 0) | ("reach" === bt ? 64 : 0);
    let kt = null === (ht = this.partsBindGroups[et]) || void 0 === ht ? void 0 : ht.group;
    if (!kt) {
      const pt = {
          depth: !!tt,
          sunShadow: !!Ut,
          shadowMask: !!Lt,
          sky: Rt,
          noise: At,
          cells: bt
        },
        ht = this.entries();
      if (tt && ht.push({
          binding: gp.u,
          resource: tt
        }), Ut && ht.push(...Ut.entries()), Lt && ht.push({
          binding: gp.D,
          resource: Lt
        }), Gt && ht.push(...Gt.entries()), At) {
        const {
          view: tt,
          sampler: pt
        } = DU(this.device);
        ht.push({
          binding: gp.s.texture,
          resource: tt
        }, {
          binding: gp.s.sampler,
          resource: pt
        })
      }
      bt && ht.push({
        binding: IU.l.texture,
        resource: jU(this.device)
      }), "reach" === bt && ht.push({
        binding: IU.l.reach.texture,
        resource: lU(this.device)
      }), kt = this.device.createBindGroup({
        label: sU(pt, !0),
        layout: dU(this.device, pt),
        entries: ht
      }), this.partsBindGroups[et] = {
        parts: pt,
        group: kt
      }
    }
    return kt
  }
  forgetGroups(tt) {
    for (const [pt, ht] of this.partsBindGroups.entries()) ht && tt(ht.parts) && (this.partsBindGroups[pt] = void 0)
  }
  bind(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    tt.setBindGroup(gp.d, this.bindGroupFor(pt, ht, Lt, Rt, At, bt))
  }
}
const ZU = {
  name: "earthSky",
  uniqueId: -1
};
class yU {
  constructor(tt, pt, ht) {
    this.meshes = tt, this.device = pt, this.resources = ht, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new qU, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0, this.readsStars = void 0, this.readsStars = function(tt) {
      var pt;
      return "arm" === (null === (pt = tt.adapterInfo) || void 0 === pt ? void 0 : pt.vendor)
    }(pt)
  }
  starsInSky() {
    return null !== null ? null : this.readsStars
  }
  foldedSkyProgram() {
    return this.packProgram(!0)
  }
  packProgram(tt) {
    const pt = tt ? "the shader pack's sky program reading the stars" : "the shader pack's sky program, so the sky draws without the pack",
      ht = this.skyPackVariant,
      Lt = tt ? `${pb(ht)}-fold` : pb(ht),
      Rt = this.meshes.programOnce(Lt, Lt, {
        ...YU,
        noise: gU(ht),
        cells: FU(ht)
      }, pt, (() => hb(ht, {
        fold: tt
      })));
    return Rt && !Rt.failed ? Rt : null
  }
  packSkyProgram() {
    var tt;
    return null !== (tt = this.packProgram(!1)) && void 0 !== tt ? tt : this.plainEarthSky(!1)
  }
  plainEarthSky(tt) {
    return tt ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", hb(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", hb(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const tt = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(pb(this.skyPackVariant));
    return tt && !tt.failed ? tt.key : "earthSky"
  }
  pushEarthSky(tt, pt) {
    this.earthSkyLut ??= new Jb(this.device, this.resources);
    const ht = this.meshes.lists.skyDraws[0],
      Lt = ht && function(tt) {
        var pt;
        const ht = tt.material.model,
          Lt = null === ht || void 0 === ht ? void 0 : ht.reflectionTexture,
          Rt = null === (pt = tt.unit) || void 0 === pt ? void 0 : pt.owner;
        if (null === ht || void 0 === ht || !ht.stars || !Lt || "cube" !== Lt.source.kind || !Lt.source.luminance || Lt.invertZ || !Rt) return !1;
        return function(tt) {
          for (let pt = 0; pt < 16; pt++)
            if (tt[pt] !== (pt % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(Lt.matrix) && Rt.infiniteDistance && function(tt) {
          const pt = tt[0];
          return pt > 0 && tt[5] === pt && tt[10] === pt && 0 === tt[1] && 0 === tt[2] && 0 === tt[4] && 0 === tt[6] && 0 === tt[8] && 0 === tt[9]
        }(Rt.getWorldMatrix().m) && !(ht.fogEnabled && Rt.applyFog)
      }(ht) ? ht : null;
    let Rt = null;
    if (Lt) {
      const tt = Lt.material.model.reflectionTexture;
      Rt = this.starsAt ??= {
        cube: tt,
        brightness: 0
      }, Rt.cube = tt, Rt.brightness = function(tt, pt) {
        var ht, Lt;
        const Rt = tt.material.model;
        return Rt.reflectionTexture.level * pt * Rt.alpha * (null !== (ht = null === (Lt = tt.unit) || void 0 === Lt ? void 0 : Lt.owner.visibility) && void 0 !== ht ? ht : 1)
      }(Lt, pt)
    } else this.starsAt = null;
    if (0 !== this.skyPackVariant) return void this.pushPackSky(tt, Lt, Rt);
    const At = !!Rt && Rt.brightness > 0,
      bt = this.earthSkyDraw(this.plainEarthSky(At), tt, Rt);
    if (!bt) return;
    this.placeEarthSky(bt, tt);
    const Ut = this.meshes.compiling > 0 || !bt.inputs.pipeline;
    !At && Ut ? this.standIn(bt, this.plainEarthSky(!0), tt, Rt) : Ut && this.earthSkyStarless && this.standIn(bt, this.earthSkyStarless, tt, null), Lt && this.meshes.lists.skyDraws.shift(), bt.warms = Lt, this.meshes.lists.skyDraws.unshift(bt)
  }
  pushPackSky(tt, pt, ht) {
    const Lt = this.packSkyProgram(),
      Rt = Lt.program.material.slots.has(MA),
      At = "earthSky" !== Lt.kind && this.starsInSky(),
      bt = pt && At ? this.foldedSkyProgram() : null;
    if (bt && ht && ht.brightness > 0 && this.pushFoldedSky(tt, ht, Lt, bt, Rt)) return;
    const Ut = pt && ht.brightness > 0 && Rt ? this.starsProgram(!1) : null,
      Gt = Ut && this.earthSkyDraw(Ut, tt, ht),
      et = this.earthSkyDraw(Lt, tt, null);
    if (!et) return;
    this.placeEarthSky(et, tt), bt && (et.warms = this.earthSkyDraw(bt, tt, null));
    const kt = Gt && this.earthSkyDraw(Lt, tt, null, !0);
    kt && (kt.slotOffset = Gt.slotOffset = et.slotOffset, kt.whileCompiling = et, kt.needs = Gt, Gt.whileCompiling = pt, Gt.needs = kt, this.meshes.lists.skyDraws[0] = Gt), this.meshes.lists.skyDraws.unshift(kt || et), Rt && this.pushSkyBodyCover(tt, Lt, kt ? Gt : null, ht, At)
  }
  pushFoldedSky(tt, pt, ht, Lt, Rt) {
    const At = this.earthSkyDraw(Lt, tt, pt);
    if (!At) return !1;
    this.placeEarthSky(At, tt), (this.meshes.compiling > 0 || !At.inputs.pipeline) && this.standIn(At, ht, tt, null);
    const bt = this.meshes.lists.skyDraws;
    return bt.shift(), bt.unshift(At), Rt && this.pushSkyBodyCover(tt, Lt, null, pt, !0), !0
  }
  pushSkyBodyCover(tt, pt, ht, Lt, Rt) {
    const At = this.skyBodyCover,
      bt = this.meshes.lists.skyDraws,
      Ut = At.BO(bt, this.meshes.meshSlots.data, this.meshes.view),
      Gt = At.sighted;
    if (!Gt && !Lt) return;
    if (this.coverProgram(pt), !Ut) {
      if (Gt && (At.ahead = !0, At.warming("ahead", pt, Gt))) {
        if (At.warmDraw(this.bodyCoverDraw(Gt, Gt.program, 2)), this.ringedProgram(Gt)) {
          const bt = this.coverDraws(tt, pt, ht, Lt, Gt);
          At.warm(ht ? bt : [bt[0], bt[2], bt[3]]), this.warmOther(tt, pt, ht, Rt)
        }
        ht || this.warmDusk(tt, pt, Rt)
      }
      return
    }
    const et = null !== ht && At.opaque,
      kt = At.warming(et ? "once" : ht ? "pass" : "day", pt, Ut);
    if (et) {
      const Rt = this.bodyCoverDraw(Ut, Ut.program, 2);
      return void(Rt && (Rt.count = 6, At.setNight(bt, ht, Ut, Rt), kt && this.ringedProgram(Ut) && (At.warm(this.coverDraws(tt, pt, ht, Lt, Ut)), this.warmCoverGate(tt, pt, ht))))
    }
    const mt = this.coverDraws(tt, pt, ht, Lt, Ut),
      Tt = mt[0],
      Ot = mt[1],
      rt = mt[2],
      ft = mt[3];
    Tt && rt && ft && (Ot || !ht) && (Tt.slotOffset = bt[0].slotOffset, Ot && (Ot.slotOffset = Tt.slotOffset), At.set(bt, Tt, ht, Ot, Ut, rt, ft), kt && (At.warmDraw(this.bodyCoverDraw(Ut, Ut.program, 2)), this.warmOther(tt, pt, ht, Rt))), kt && !ht && (At.ahead ||= !this.ringedProgram(Ut), this.warmDusk(tt, pt, Rt))
  }
  warmOther(tt, pt, ht, Lt) {
    if (!Lt) return void this.warmCoverGate(tt, pt, ht);
    const Rt = NU(pt) ? this.packProgram(!1) : this.foldedSkyProgram();
    if (!Rt) return void this.warmCoverGate(tt, pt, ht);
    const At = this.coverProgram(Rt);
    this.skyBodyCover.warmDraw(At && this.earthSkyDraw(At, tt, null, !1, this.skyBodyCover.cone.screen)), this.coverProgram(pt)
  }
  warmCoverGate(tt, pt, ht) {
    const Lt = this.coverProgram(pt);
    this.skyBodyCover.warmDraw(Lt && this.earthSkyDraw(Lt, tt, null, null === ht, this.skyBodyCover.cone.screen))
  }
  warmDusk(tt, pt, ht) {
    const Lt = this.skyBodyCover;
    if (ht && NU(pt)) return;
    const Rt = ht ? this.foldedSkyProgram() : null;
    Rt ? Lt.warmDraw(this.earthSkyDraw(Rt, tt, null), Lt.dusk) : (Lt.warmDraw(this.earthSkyDraw(this.starsProgram(!1), tt, null), Lt.dusk), Lt.warmDraw(this.earthSkyDraw(this.starsProgram(!0), tt, null, !1, Lt.cone.screen), Lt.dusk), Lt.warmDraw(this.earthSkyDraw(pt, tt, null, !0), Lt.dusk))
  }
  coverDraws(tt, pt, ht, Lt, Rt) {
    const At = this.coverProgram(pt),
      bt = this.skyBodyCover.cone.screen,
      Ut = this.coverMade;
    Ut[0] = At && this.earthSkyDraw(At, tt, null, null !== ht, bt), Ut[1] = ht && this.earthSkyDraw(this.starsProgram(!0), tt, Lt, !1, bt);
    const Gt = this.ringedProgram(Rt);
    return Ut[2] = Gt && this.bodyCoverDraw(Rt, Gt, 0), Ut[3] = Gt && Ut[2] && this.bodyCoverDraw(Rt, Gt, 1), Ut
  }
  coverProgram(tt) {
    var pt;
    if ((null === (pt = this.covered) || void 0 === pt ? void 0 : pt[0]) !== tt) {
      const pt = this.meshes.programOnce(`${tt.key}-cover`, `${tt.key}-cover`, tt.packParts, "the sky's cover of the sun and moon", (() => hb(this.skyPackVariant, {
        cover: !0,
        fold: NU(tt)
      })));
      this.covered = [tt, pt], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(tt) {
    return tt ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", Lb(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", Lb(), "earthSky")
  }
  ringedProgram(tt) {
    const pt = this.ringedPrograms.get(tt.program);
    if (void 0 !== pt) return pt;
    const ht = this.meshes.drawDefines.drawStates.get(tt.unit);
    if (!ht) return null;
    const Lt = ht.defines,
      Rt = {
        ...Lt,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      At = Lt.ALPHABLEND && !(Lt.ALPHATEST || Lt.VERTEXCOLOR || Lt.INSTANCES || Lt.PREMULTIPLYALPHA) ? this.meshes.programWithModel(ht.model, Rt, rb(Ob(Rt))) : null;
    return this.ringedPrograms.set(tt.program, At), At
  }
  bodyCoverDraw(tt, pt, ht) {
    const Lt = this.skyBodyCover.geometry,
      Rt = tt.material.model,
      At = this.meshes.modelInstance(Rt, pt),
      bt = At.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(tt.unit.owner.bJ(), At, Rt, this.meshes.view),
      Ut = 1 === ht ? this.skyBodyCover.secondKey(At) : At,
      Gt = this.meshes.bindMaterial(At, bt) && this.meshes.vertexInputs(Ut, Lt, "skyBodyCover", pt, Lt),
      et = this.resources.modelIndex(Lt),
      kt = this.resources.gpuBuffer(et);
    if (!Gt || !kt) return null;
    const mt = this.meshes.makeDraw(pt, Gt, function(tt) {
      let pt = KU.get(tt);
      if (!pt) {
        const ht = fU("dst-alpha", "one-minus-dst-alpha");
        pt = [{
          ...tt,
          key: `${tt.key}|cover-body1`,
          blend: fU("zero", "one"),
          blendAlpha: fU("zero", "src-alpha")
        }, {
          ...tt,
          key: `${tt.key}|cover-body2`,
          blend: ht,
          blendAlpha: fU("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...tt,
          key: `${tt.key}|cover-night`,
          blend: ht,
          blendAlpha: fU("zero", "zero"),
          canvasAlphaOne: !0
        }], KU.set(tt, pt)
      }
      return pt
    }(tt.state)[ht], At, 1);
    return mt.indexBuffer = kt, mt.indexFormat = this.resources.indexFormat(et), mt.count = 30, mt.slotOffset = tt.slotOffset, mt
  }
  placeEarthSky(tt, pt) {
    this.earthSkyLut.update(tt.material.data, tt.material.buffer);
    const ht = xb(pt, this.meshes.view);
    tt.slotOffset = this.meshes.writeMeshSlot(ht, 1), tt.whileCompiling = null, tt.warms = null
  }
  standIn(tt, pt, ht, Lt) {
    const Rt = pt === tt.program ? null : this.earthSkyDraw(pt, ht, Lt);
    Rt && (Rt.slotOffset = tt.slotOffset, Rt.whileCompiling = Rt.needs = Rt.warms = null, tt.whileCompiling = Rt)
  }
  earthSkyDraw(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const At = Lt ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let bt = At.get(tt);
    if (bt || (bt = this.meshes.newMaterialInstance(ZU, null, tt), bt.ubo.setTexture(cA.name, this.earthSkyLut.handle), At.set(tt, bt)), Nb(bt.ubo, pt, this.meshes.view), Rt && bt.ubo.updateFloatsFrom(lA, Rt, 0, 8), "earthSky" === tt.kind) bt.ubo.updateFloat("stars", ht ? ht.brightness : 0), bt.ubo.setTexture(YA.name, ht ? ht.cube : this.noStarsCube());
    else if (wb(bt.ubo, this.meshes.view), bt.ubo.updateFloat(MA, Lt ? 1 : 0), NU(tt)) {
      const tt = null !== ht && void 0 !== ht ? ht : this.starsAt;
      bt.ubo.updateFloat("stars", tt ? tt.brightness : 0), bt.ubo.setTexture(YA.name, tt ? tt.cube : this.noStarsCube())
    }
    const Ut = this.meshes.vertexInputs(bt, ZU, "earthSky", tt, null);
    if (tt.failed || !Ut || !this.meshes.bindMaterial(bt, !1)) return null;
    let Gt = Ut.state;
    if (!Gt)
      if (Gt = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), tt === this.earthSkyStarsOnly || tt === this.earthSkyStarsCover) {
        const {
          color: pt,
          alpha: ht
        } = tt === this.earthSkyStarsOnly ? Rb : iU;
        Gt = {
          ...Gt,
          key: `${Gt.key}|stars`,
          blend: pt,
          blendAlpha: ht
        }
      } else Lt && (Gt = {
        ...Gt,
        key: `${Gt.key}|open`,
        gateOpen: !0
      });
    const et = this.meshes.makeDraw(tt, Ut, Gt, bt, 1);
    return et.count = qA.length, et
  }
  noStarsCube() {
    if (!this.noStars) {
      const tt = "earth-sky-no-stars",
        pt = this.device.createTexture({
          label: tt,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: pt.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: tt
        })
      })
    }
    return this.noStars
  }
}

function NU(tt) {
  return tt.program.material.slots.has("stars")
}
const wU = "sky-cells",
  xU = new WeakMap;

function HU(tt, pt) {
  return tt.createBindGroupLayout({
    label: wU,
    entries: pt
  })
}
class VU {
  constructor(tt) {
    this.device = tt, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const pt = GPUShaderStage.COMPUTE,
      {
        out: ht
      } = IU.l.bindings,
      Lt = HU(tt, [{
        binding: ht,
        visibility: pt,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      Rt = HU(tt, [{
        binding: gp.b,
        visibility: pt,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: gp.s.texture,
        visibility: pt,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: gp.s.sampler,
        visibility: pt,
        sampler: {
          type: "filtering"
        }
      }]),
      At = HU(tt, []);
    this.layout = tt.createPipelineLayout({
      label: wU,
      bindGroupLayouts: [Lt, At, At, Rt]
    });
    const bt = tt.createBuffer({
        label: wU,
        size: gp.h,
        usage: GPUBufferUsage.UNIFORM
      }),
      Ut = DU(tt);
    this.groups = {
      own: tt.createBindGroup({
        label: wU,
        layout: Lt,
        entries: [{
          binding: ht,
          resource: jU(tt)
        }]
      }),
      empty: tt.createBindGroup({
        label: wU,
        layout: At,
        entries: []
      }),
      pack: tt.createBindGroup({
        label: wU,
        layout: Rt,
        entries: [{
          binding: gp.b,
          resource: {
            buffer: bt
          }
        }, {
          binding: gp.s.texture,
          resource: Ut.view
        }, {
          binding: gp.s.sampler,
          resource: Ut.sampler
        }]
      })
    }
  }
  update(tt) {
    var pt, ht;
    const Lt = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.skyCellsCodeId()) && void 0 !== pt ? pt : 0;
    this.readsReach = 0 !== Lt && !0 === (null === tt || void 0 === tt ? void 0 : tt.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), Lt !== this.codeId && (this.codeId = Lt, this.pipeline = null, this.failed = !1, 0 === Lt || this.baked || this.build(Lt));
    const Rt = this.baked ? null : this.pipeline;
    (Rt || (this.baked || this.failed) && this.reachDue && null !== (ht = this.reach) && void 0 !== ht && ht.pipeline) && this.submit(Rt), xU.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var tt;
    return this.readsReach && this.reached !== this.tile && !(null !== (tt = this.reach) && void 0 !== tt && tt.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(tt) {
    var pt;
    const {
      own: ht,
      empty: Lt,
      pack: Rt
    } = this.groups, At = this.device.createCommandEncoder({
      label: wU
    }), bt = At.beginComputePass({
      label: wU
    });
    tt && (bt.setPipeline(tt), bt.setBindGroup(0, ht), bt.setBindGroup(1, Lt), bt.setBindGroup(2, Lt), bt.setBindGroup(gp.d, Rt), bt.dispatchWorkgroups(IU.l.workgroups, IU.l.workgroups), this.tile = this.codeId);
    const Ut = this.reachDue ? null === (pt = this.reach) || void 0 === pt ? void 0 : pt.pipeline : null;
    Ut && (bt.setPipeline(Ut), bt.setBindGroup(0, this.reach.group), bt.dispatchWorkgroups(IU.l.reach.workgroups, IU.l.reach.workgroups), this.reached = this.tile), bt.end(), this.device.queue.submit([At.finish()])
  }
  build(tt) {
    const pt = (0, Fp.d)(tt).code,
      ht = this.device.createShaderModule({
        label: wU,
        code: (0, gp.N)() + pt + IU.e
      }),
      Lt = IU.l.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${wU}-${Lt}`,
      layout: this.layout,
      compute: {
        module: ht,
        entryPoint: Lt
      }
    }).then((pt => {
      this.codeId === tt && (this.pipeline = pt)
    }), (pt => {
      this.codeId === tt && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", pt), mp(this.device, "mesh", wU, pt))
    }))
  }
  buildReach() {
    const {
      bindings: tt,
      entry: pt
    } = IU.l.reach, ht = GPUShaderStage.COMPUTE, Lt = HU(this.device, [{
      binding: tt.values,
      visibility: ht,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: tt.out,
      visibility: ht,
      storageTexture: {
        access: "write-only",
        format: IU.l.reach.format
      }
    }]), Rt = [{
      binding: tt.values,
      resource: jU(this.device)
    }, {
      binding: tt.out,
      resource: lU(this.device)
    }], At = {
      group: this.device.createBindGroup({
        label: wU,
        layout: Lt,
        entries: Rt
      }),
      pipeline: null,
      failed: !1
    }, bt = this.device.createShaderModule({
      label: `${wU}-reach`,
      code: IU.h
    }), Ut = this.device.createPipelineLayout({
      label: `${wU}-reach`,
      bindGroupLayouts: [Lt]
    });
    return this.device.createComputePipelineAsync({
      label: `${wU}-${pt}`,
      layout: Ut,
      compute: {
        module: bt,
        entryPoint: pt
      }
    }).then((tt => {
      At.pipeline = tt
    }), (tt => {
      At.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", tt), mp(this.device, "mesh", `${wU}-reach`, tt)
    })), At
  }
}
const cU = 64;
class zU {
  constructor(tt, pt, ht, Lt) {
    this.device = tt, this.layout = pt, this.frameBuffer = ht, this.label = Lt, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(tt) {
    if (tt * cU <= this.data.length) return !1;
    let pt = 2 * this.data.length;
    for (; tt * cU > pt;) pt *= 2;
    const ht = new Float32Array(pt);
    return ht.set(this.data), this.data = ht, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const Rt = this.data,
      At = tt * cU;
    let bt = Rt[At + 16] !== ht;
    for (let Ut = 0; Ut < 16 && !bt; Ut++) bt = Rt[At + Ut] !== pt[Lt + Ut];
    if (bt) {
      for (let tt = 0; tt < 16; tt++) Rt[At + tt] = pt[Lt + tt];
      Rt[At + 16] = ht
    }
    return bt
  }
  upload(tt, pt) {
    this.device.queue.writeBuffer(this.buffer, tt * VR, this.data, tt * cU, (pt - tt) * cU)
  }
  createBuffer() {
    return this.device.createBuffer({
      label: this.label,
      size: this.data.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  createBindGroup() {
    return this.device.createBindGroup({
      label: this.label,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.frameBuffer
        }
      }, {
        binding: 1,
        resource: {
          buffer: this.buffer,
          size: 80
        }
      }]
    })
  }
}

function aU(tt) {
  return tt.gpu[jt.e.lite] ??= tt.materials.map(((pt, ht) => ({
    parts: tt,
    range: ht,
    owner: tt.owner
  })))
}

function EU(tt) {
  var pt, ht, Lt;
  return null !== (pt = null !== (ht = null === (Lt = tt.parts.materials[tt.range]) || void 0 === Lt ? void 0 : Lt.mirror) && void 0 !== ht ? ht : tt.owner.material) && void 0 !== pt ? pt : null
}
const SU = ["opaque", "alphaTest", "transparent", "text"];

function JU(tt) {
  for (const pt of SU) tt[pt].units.length = 0, tt[pt].rows.length = 0
}
class tG {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Wp.c)("Lite: ")
  }
  attach(tt, pt) {
    this.model = tt, this.mirror = pt
  }
  get worlds() {
    return this.model.nodes.Zm
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(tt) {
    return this.groups.get(tt)
  }
  forEachGroup(tt) {
    this.groups.forEach(tt)
  }
  forEachSelected(tt) {
    for (const [pt, ht] of this.groups)
      for (const Lt of SU)
        for (const Rt of ht[Lt].units) tt(Rt.owner, "text" === Lt ? "transparent" : Lt, pt)
  }
  select(tt, pt) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(JU);
    const {
      model: ht,
      mirror: Lt
    } = this;
    if (!ht || !Lt || !tt) return;
    this.rows.length < ht.nodes.capacity && (this.rows = new Int32Array(ht.nodes.capacity));
    const Rt = this.rows,
      At = ht.meshes;
    for (let Ut = 0; Ut < At.looseCount; Ut++) {
      const tt = At.loose[Ut],
        ht = Lt.nodes[tt];
      ht && !ht.isBlocked && ht.isEnabled() && !ht.sm.hasAZeroComponent && At.selects(tt, pt.frustum) && (this.activate(ht, tt), this.selectedCount++)
    }
    const bt = At.selectTextPlanes(pt.frustum, Rt);
    for (let Ut = 0; Ut < bt; Ut++) {
      const pt = Rt[Ut],
        At = Lt.nodes[pt],
        bt = ht.meshes.parts[pt];
      if (!At.isVisible || !(At.visibility > 0) || 0 === (At.layerMask & tt.layerMask) || !bt) continue;
      const Gt = this.groupOf(ht.meshes.layer[pt]).text;
      for (const tt of aU(bt)) Gt.units.push(tt), Gt.rows.push(pt);
      this.selectedCount++
    }
  }
  instanceBatch(tt) {
    const pt = this.batchOf(tt);
    return pt.dispatched || (pt.dispatched = pt.renderSelf = !0, pt.row = this.rowOf(tt)), pt
  }
  rowOf(tt) {
    return tt.row
  }
  activate(tt, pt) {
    if (!tt.qJ) {
      const ht = tt;
      if (ht.Vkt) {
        const tt = this.batchOf(ht);
        tt.dispatched = !0, tt.renderSelf = !0, tt.row = pt
      }
      return void this.dispatch(ht, pt, pt)
    }
    const ht = tt,
      Lt = ht.ckt;
    if (Lt._getWorldMatrixDeterminant() >= 0 !== ht._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Lt.name}`, `A mirrored InstancedMesh of ${Lt.name} is not drawn yet`);
    const Rt = this.batchOf(Lt);
    Rt.instances.push(ht), Rt.rows.push(pt), Rt.dispatched || (Rt.dispatched = !0, this.dispatch(Lt, pt, this.rowOf(Lt)))
  }
  batchOf(tt) {
    let pt = this.batches.get(tt);
    return pt || (pt = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(tt, pt)), pt.frame !== this.frame && (pt.frame = this.frame, pt.dispatched = !1, pt.renderSelf = !1, pt.instances.length = 0, pt.rows.length = 0), pt
  }
  dispatch(tt, pt, ht) {
    const {
      layer: Lt,
      parts: Rt
    } = this.model.meshes;
    if (!Rt[pt]) return;
    const At = this.groupOf(Lt[pt]),
      bt = tt;
    for (const Ut of aU(Rt[pt])) {
      const tt = EU(Ut);
      if (!tt) continue;
      const pt = tt.needAlphaBlendingForMesh(bt) ? At.transparent : tt.needAlphaTestingForMesh(bt) ? At.alphaTest : At.opaque;
      pt.units.push(Ut), pt.rows.push(ht)
    }
  }
  groupOf(tt) {
    let pt = this.groups.get(tt);
    return pt || (pt = {
      opaque: {
        units: [],
        rows: []
      },
      alphaTest: {
        units: [],
        rows: []
      },
      transparent: {
        units: [],
        rows: []
      },
      text: {
        units: [],
        rows: []
      }
    }, this.groups.set(tt, pt)), pt
  }
}

function pG(tt) {
  tt.opaque.length = 0, tt.transparent.length = 0
}
class hG {
  constructor() {
    this.held = new Map, this.enabled = [], this.groups = new Map, this.km = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(tt) {
    if (this.held.has(tt)) return;
    const pt = {
      mesh: tt,
      observer: tt.onEffectiveEnabledStateChangedObservable.add((tt => {
        this.RD(pt, tt)
      })),
      index: -1,
      steady: null
    };
    this.held.set(tt, pt), this.RD(pt, tt.isEnabled())
  }
  remove(tt) {
    const pt = this.held.get(tt);
    pt && (pt.observer.remove(!0), this.RD(pt, !1), this.held.delete(tt))
  }
  dropSteady() {
    for (const tt of this.held.values()) tt.steady = null
  }
  base(tt) {
    return this.held.get(tt)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      held: this.held.size
    }
  }
  forEachSelected(tt) {
    for (const [pt, ht] of this.groups) {
      for (const Lt of ht.opaque) tt(Lt.owner, "opaque", pt);
      for (const Lt of ht.transparent) tt(Lt.owner, "transparent", pt)
    }
    for (const pt of this.km) tt(pt.mesh, "opaque", 0)
  }
  group(tt) {
    return this.groups.get(tt)
  }
  forEachGroup(tt) {
    this.groups.forEach(tt)
  }
  select(tt, pt) {
    if (this.drawn = 0, this.selected = 0, this.km.length = 0, this.groups.forEach(pG), !tt) return;
    const ht = this.enabled;
    for (let Lt = 0; Lt < ht.length; Lt++) {
      const Rt = ht[Lt];
      if (Rt.steady && pt(Rt, tt)) {
        this.selected++, this.km.push(Rt);
        continue
      }
      const At = Rt.mesh;
      if (At.isBlocked || At.sm.hasAZeroComponent) continue;
      if (!At.isVisible || At.visibility <= 0 || 0 === (At.layerMask & tt.layerMask)) continue;
      if (At.Vkt) {
        this.warned.has(At.name) || (this.warned.add(At.name), console.warn(`Lite: thin instance base ${At.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: bt
      } = At;
      if (!bt) continue;
      At.computeWorldMatrix(), this.selected++;
      const Ut = this.listsFor(At.renderingGroupId);
      for (const tt of aU(bt)) {
        const pt = EU(tt);
        pt && (pt.needAlphaBlendingForMesh(At) ? Ut.transparent.push(tt) : Ut.opaque.push(tt))
      }
    }
  }
  RD(tt, pt) {
    if (pt === tt.index >= 0) return;
    tt.steady = null;
    const ht = this.enabled;
    if (pt) tt.index = ht.length, ht.push(tt);
    else {
      const pt = ht.pop();
      pt !== tt && (ht[tt.index] = pt, pt.index = tt.index), tt.index = -1
    }
  }
  listsFor(tt) {
    let pt = this.groups.get(tt);
    return pt || (pt = {
      opaque: [],
      transparent: []
    }, this.groups.set(tt, pt)), pt
  }
}
var LG = ht(44165);
class RG {
  constructor() {
    this.bundle = null, this.stale = !0, this.held = new Set
  }
}
class AG {
  constructor(tt, pt, ht) {
    this.device = tt, this.slots = pt, this.host = ht, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new RG, this.RV = new RG, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new Ab, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = tt => {
      tt.seen !== this.frame && (tt.draw && (tt.draw = null, this.args[5 * tt.slot + 1] = 0, this.argsDirty = !0, this.RV.stale ||= tt.RV), this.frame - tt.seen > 120 && (this.records.delete(tt.unit), this.freeSlots.push(tt.slot), tt.recorded && (this.bundleOf(tt).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(tt) {
      var pt, ht;
      let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (pt = null === (ht = globalThis.navigator) || void 0 === ht ? void 0 : ht.userAgent) && void 0 !== pt ? pt : "";
      const Rt = tt.adapterInfo;
      return "intel" === (null === Rt || void 0 === Rt ? void 0 : Rt.vendor) && "gen-12lp" === Rt.architecture && Lt.includes("Windows")
    }(tt), (0, LG.D)(this.direct)
  }
  gC() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, LG.D)(this.directThisFrame)
  }
  add(tt, pt, ht, Lt) {
    let Rt = this.records.get(tt);
    return Rt || (Rt = this.createRecord(tt), this.records.set(tt, Rt)), Rt.recorded && UG(Rt, pt) || (this.bundleOf(Rt).stale = !0), this.place(Rt, pt, ht, Lt), Rt
  }
  bundleOf(tt) {
    return tt.RV ? this.RV : this.main
  }
  addAgain(tt, pt, ht, Lt) {
    tt.recorded || (this.bundleOf(tt).stale = !0), this.place(tt, pt, ht, Lt)
  }
  place(tt, pt, ht, Lt) {
    tt.seen = this.frame, tt.RV && null === tt.draw && (this.RV.stale = !0), tt.draw = pt, this.drawn++, ht && this.slots.write(tt.slot, ht, Lt) && (this.slotsFrom = Math.min(this.slotsFrom, tt.slot), this.slotsTo = Math.max(this.slotsTo, tt.slot));
    const Rt = this.args,
      At = 5 * tt.slot;
    Rt[At] === pt.count && Rt[At + 1] === pt.instances && Rt[At + 2] === pt.first || (Rt[At] = pt.count, Rt[At + 1] = pt.instances, Rt[At + 2] = pt.first, this.argsDirty = !0, this.RV.stale ||= tt.RV)
  }
  Xm() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(tt) {
    for (const pt of this.records.values()) pt.draw && pt.seen === this.frame && !pt.RV && tt(pt.draw, this.slots.data, pt.slot * VR / 4)
  }
  resourceDestroyed(tt) {
    this.main.stale ||= this.main.held.has(tt), this.RV.stale ||= this.RV.held.has(tt)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.RV.stale = !0
  }
  execute(tt, pt, ht) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(tt, pt, ht, "direct"), this.drawn;
    const Lt = this.host.sceneGroup(pt);
    if (!Lt) return this.main.bundle = null, this.RV.bundle = null, this.recordedSceneGroup = null, this.encode(tt, pt, ht, "direct"), this.drawn;
    this.recordedTarget === ht && this.recordedSceneGroup === Lt || (this.recordedTarget = ht, this.recordedSceneGroup = Lt, this.main.stale = !0, this.RV.stale = !0);
    const Rt = this.main,
      At = this.RV;
    let bt = !1;
    !Rt.stale && Rt.bundle || (Rt.bundle = this.record(pt, ht, Lt, "indirect"), bt = !0);
    const Ut = (0, LG.k)();
    return (At.stale || this.rangedEpoch !== Ut) && (this.rangedEpoch = Ut, At.bundle = this.drawsRanged() ? this.record(pt, ht, Lt, "RV") : this.noRangedBundle(), bt = !0), bt && (this.bundles = At.bundle ? [Rt.bundle, At.bundle] : [Rt.bundle]), tt.executeBundles(this.bundles), tt.setBindGroup(0, Lt), this.drawn
  }
  record(tt, pt, ht, Lt) {
    const Rt = this.device.createRenderBundleEncoder({
      label: "RV" === Lt ? "thin-bases-ranged" : "thin-bases",
      colorFormats: tt._colorFormat ? [tt._colorFormat] : [],
      depthStencilFormat: tt._depthStencilFormat,
      sampleCount: tt._sampleCount
    });
    return Rt.setBindGroup(0, ht), this.encode(Rt, tt, pt, Lt), Rt.finish()
  }
  noRangedBundle() {
    for (const tt of this.records.values()) tt.RV && (tt.recorded = !1);
    return this.RV.held.clear(), this.RV.stale = !1, null
  }
  drawsRanged() {
    for (const tt of this.records.values())
      if (tt.RV && tt.draw) return !0;
    return !1
  }
  encode(tt, pt, ht, Lt) {
    const Rt = [];
    for (const Gt of this.records.values()) "direct" !== Lt && Gt.RV !== ("RV" === Lt) || (Gt.recorded = !1, Gt.draw && Rt.push(Gt));
    Rt.sort(GG);
    const At = "direct" === Lt ? null : "RV" === Lt ? this.RV : this.main;
    null === At || void 0 === At || At.held.clear(), this.binder.reset();
    let bt = !1;
    for (const Gt of Rt) {
      var Ut;
      const Rt = Gt.draw,
        et = this.host.pipelineFor(Rt, pt, ht);
      if (!et) {
        this.host.pipelineCompiling(Rt, ht) ? bt = !0 : At && this.keep(Gt, Rt, At.held);
        continue
      }
      let kt;
      if (Gt.RV && "indirect" !== Lt) {
        const tt = Gt.unit.owner;
        kt = "direct" === Lt && (0, LG.r)(tt) || (0, LG.n)(tt) || void 0
      }
      if (At && this.keep(Gt, Rt, At.held), 0 === (null === (Ut = kt) || void 0 === Ut ? void 0 : Ut.count)) continue;
      this.binder.bind(tt, Rt, et, this.slots.bindGroup, Gt.slot * VR);
      const mt = 5 * Gt.slot;
      if ("indirect" === Lt) {
        Rt.indexBuffer ? tt.drawIndexedIndirect(this.argsBuffer, 4 * mt) : tt.drawIndirect(this.argsBuffer, 4 * mt);
        continue
      }
      const Tt = this.args;
      kt ? bG(tt, null !== Rt.indexBuffer, Tt, mt, kt) : Rt.indexBuffer ? tt.drawIndexed(Tt[mt], Tt[mt + 1], Tt[mt + 2], 0, 0) : tt.draw(Tt[mt], Tt[mt + 1], Tt[mt + 2], 0)
    }
    At && (At.stale = bt)
  }
  keep(tt, pt, ht) {
    tt.recorded = !0, tt.pipelineKey = pt.pipelineKey, tt.materialGroup = pt.material.bindGroup, tt.vertexBuffers.length = 0, tt.vertexBuffers.push(...pt.vertexBuffers), tt.vertexOffsets = pt.vertexOffsets, tt.indexBuffer = pt.indexBuffer, tt.indexFormat = pt.indexFormat;
    for (const Lt of pt.vertexBuffers) ht.add(Lt);
    pt.indexBuffer && ht.add(pt.indexBuffer), ht.add(pt.material.buffer);
    for (const Lt of pt.material.bound) Lt && ht.add(Lt)
  }
  createRecord(tt) {
    let pt = this.freeSlots.pop();
    return void 0 === pt && (pt = this.slotCount++, this.grow()), {
      unit: tt,
      slot: pt,
      RV: void 0 !== (0, LG.n)(tt.owner),
      seen: -1,
      draw: null,
      recorded: !1,
      pipelineKey: "",
      materialGroup: null,
      vertexBuffers: [],
      vertexOffsets: [],
      indexBuffer: null,
      indexFormat: "uint16"
    }
  }
  grow() {
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.RV.stale = !0), 5 * this.slotCount > this.args.length) {
      const tt = new Uint32Array(2 * this.args.length);
      tt.set(this.args), this.args = tt, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
    }
  }
  createArgsBuffer() {
    return this.device.createBuffer({
      label: "thin-bases-args",
      size: this.args.byteLength,
      usage: GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_DST
    })
  }
}

function bG(tt, pt, ht, Lt, Rt) {
  const At = ht[Lt + 1],
    bt = Rt.data;
  for (let Ut = 0; Ut < Rt.count; Ut++) {
    const Rt = Math.min(bt[2 * Ut], At),
      Gt = Math.min(bt[2 * Ut + 1], At - Rt);
    0 !== Gt && (pt ? tt.drawIndexed(ht[Lt], Gt, ht[Lt + 2], 0, Rt) : tt.draw(ht[Lt], Gt, ht[Lt + 2], Rt))
  }
}

function UG(tt, pt) {
  if (tt.pipelineKey !== pt.pipelineKey || tt.materialGroup !== pt.material.bindGroup || tt.indexBuffer !== pt.indexBuffer || tt.indexFormat !== pt.indexFormat || tt.vertexOffsets !== pt.vertexOffsets || tt.vertexBuffers.length !== pt.vertexBuffers.length) return !1;
  for (let ht = 0; ht < tt.vertexBuffers.length; ht++)
    if (tt.vertexBuffers[ht] !== pt.vertexBuffers[ht]) return !1;
  return !0
}

function GG(tt, pt) {
  return Ub(tt.draw, pt.draw)
}

function eG(tt, pt, ht) {
  if (tt.gpuVersion === pt.gpuBuffersVersion) return !0;
  let Lt;
  do {
    if (Lt = pt.gpuBuffersVersion, !kG(tt, pt, ht)) return !1
  } while (pt.gpuBuffersVersion !== Lt);
  return tt.gpuVersion = Lt, tt.fitInstances = 0, !0
}

function kG(tt, pt, ht) {
  let Lt = null;
  for (let At = 0; At < tt.slotData.length; At++) {
    var Rt;
    const bt = tt.slotData[At],
      Ut = bt ? pt.gpuBuffer(bt) : ht;
    if (!Ut) return !1;
    bt && tt.layout.instanceEnds[At] < 0 && pt.cover(bt, Number.POSITIVE_INFINITY), tt.buffers[At] = Ut;
    const Gt = tt.ZH[At] + (bt ? pt.gpuOffset(bt) : 0);
    Gt !== (null !== (Rt = Lt) && void 0 !== Rt ? Rt : tt.offsets)[At] && (Lt ??= tt.offsets.slice(), Lt[At] = Gt), tt.ends[At] = bt ? pt.gpuEnd(bt) : Ut.size
  }
  return Lt && (tt.offsets = Lt), !0
}

function mG(tt, pt, ht, Lt) {
  if (pt <= tt.fitInstances) return null;
  const {
    layout: Rt,
    ends: At,
    offsets: bt,
    slotData: Ut,
    ZH: Gt
  } = tt;
  let et = !1;
  for (let kt = 0; kt < Rt.buffers.length; kt++) {
    const tt = Rt.instanceEnds[kt];
    if (tt < 0) continue;
    const Lt = (pt - 1) * Rt.buffers[kt].arrayStride + tt;
    if (At[kt] - bt[kt] < Lt) return {
      index: kt,
      needed: Lt
    };
    const mt = Ut[kt];
    mt && ht.cover(mt, Gt[kt] + Lt) && (et = !0)
  }
  return et && eG(tt, ht, Lt), tt.fitInstances = pt, null
}
var TG = ht(42021),
  OG = ht(42044);
const rG = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  fG = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  KG = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  iG = "atlasIdxIn",
  qG = `((vertexInputs.aPackedLightLevels >> 16u) | ${dp.e.placed}u)`,
  oG = "u32(vertexInputs.aShaderPackItem.x)",
  IG = `${dp.e.lifeform}u`;

function QG(tt) {
  return "item" === tt.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const YG = "bloxdSpEnchant",
  BG = "floor(finalWorld[3].xyz)";

function DG(tt, pt, ht) {
  return "placed" === pt.kind && tt.reads[ht].includes("bloxdFragmentBlockPosition")
}

function MG(tt, pt) {
  let [ht, Lt] = tt;
  return ht === pt.point && Lt === pt.code
}

function CG(tt, pt) {
  var ht;
  return null === (ht = tt.find((tt => tt[pt]))) || void 0 === ht ? void 0 : ht[pt]
}

function jG(tt, pt) {
  const ht = CG(tt, "texture"),
    Lt = CG(tt, "enchantTier"),
    Rt = CG(tt, "glow"),
    At = CG(tt, "overlay"),
    bt = At ? pt.filter((tt => MG(tt, At))).length : 0;
  return At && 1 === bt ? {
    texture: ht,
    overlay: At,
    enchantTier: Lt,
    glow: Rt
  } : {
    texture: ht,
    enchantTier: Lt,
    glow: Rt
  }
}

function lG(tt) {
  if ("item" === tt.kind) {
    return {
      vertexFlags: `(${oG} & 0xffffu)`,
      varying: "vPackItem",
      value: oG,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return tt.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: qG,
    varying: "vPackFlags",
    value: qG,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function XG(tt) {
  return "lifeform" === tt.kind ? IG : "0u"
}

function sG(tt) {
  return !!tt.BLOXD_PLUGIN_ENCHANTMENT
}

function dG(tt, pt) {
  const {
    enchantTier: ht
  } = pt;
  return ht && sG(pt.defines) && "lifeform" === pt.kind && nG(tt, "enchantTier") ? ht : null
}

function WG(tt, pt) {
  return sG(pt.defines) && nG(tt, "enchantSpeed")
}

function uG(tt) {
  const {
    overlay: pt,
    defines: ht
  } = tt;
  if (!pt || !ht.DIFFUSE) return null;
  const Lt = ht.VERTEXCOLOR || ht.INSTANCESCOLOR && ht.INSTANCES;
  return `vec4f(${pt.colour}.rgb * uniforms.vDiffuseInfos.y${Lt?" * fragmentInputs.vColor.rgb":""}, ${pt.colour}.a)`
}
const PG = "fragmentInputs.vPackTexture";

function gG(tt) {
  const {
    atlas: pt,
    defines: ht,
    texture: Lt
  } = tt;
  if (pt || !ht.DIFFUSE) return null;
  if (Lt) return {
    texture: "diffuseSampler",
    ...Lt
  };
  const Rt = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===ht.DIFFUSEDIRECTUV?"vMainUV1":2===ht.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== tt.kind) return Rt;
  if (!ht.BLOXD_PLUGIN_ANIMATED) return {
    ...Rt,
    id: PG
  };
  const At = Yt.c.WGSL,
    bt = (0, Yt.xb)(At, "uAnimStatesNum"),
    Ut = (0, Yt.X)(At, (0, TG.f)(At), bt),
    Gt = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${bt})`,
    layers: [Ut],
    uv: `vec2f(${Gt}.x, ${Gt}.y * ${bt} - ${Ut})`,
    levelUv: Gt,
    id: PG
  }
}

function FG(tt, pt) {
  return "box" === pt.kind && !!tt.hooks.surface && null !== gG(pt)
}

function nG(tt, pt) {
  return tt.reads.fragment.includes(pt)
}

function vG(tt) {
  return !!tt.BLOXD_LIGHTING && !tt.BLOXD_UNLIT
}

function ZG(tt, pt, ht, Lt) {
  const Rt = tt.filter((tt => {
    let [ht, Lt] = tt;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === ht && Lt === pt
  }));
  if (1 !== Rt.length) throw new Error(`A model program for shader packs has ${0===Rt.length?"no":"more than one"} ${Lt} code before fog (lite/modelShaderPack.ts)`);
  return tt.map((tt => tt === Rt[0] ? [tt[0], ht] : tt))
}

function yG(tt, pt, ht, Lt) {
  const {
    hooks: Rt
  } = tt, {
    kind: At,
    defines: bt
  } = pt, Ut = [...ht];
  var Gt;
  pt.atlas && Rt.surface && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", zL(iG)]), "item" === At && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Yt.d)(Yt.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), FG(tt, pt) && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Yt.d)(Yt.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (Gt = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${HL}[min(u32(${Gt}) - 1u, arrayLength(&${HL}) - 1u)], ${Gt} > 0.5);\n`)]);
  const et = lG(pt);
  et && (Rt.surface || Rt.light) && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${et.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${et.varying} = ${et.value};`]);
  let kt = Lt;
  if (DG(tt, pt, "fragment") && (Ut.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${BG});`]), kt = [...kt, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), nG(tt, "localPosition") && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${QG(pt)};`]), sG(bt) && Rt.surface) {
    WG(tt, pt) && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const ht = dG(tt, pt);
    ht && Ut.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${ht});`]);
    const Lt = (0, Yt.jb)(Yt.c.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    kt = [...ZG(kt, (0, OG.l)(Yt.c.WGSL), Lt, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, OG.d)(YG)]]
  }
  const {
    overlay: mt
  } = pt;
  mt && uG(pt) && Rt.surface && (kt = kt.filter((tt => !MG(tt, mt))));
  const Tt = Rt.light ? function(tt) {
    return "placed" === tt.kind ? {
      name: "terrain",
      engine: (0, jh.X)(Yt.c.WGSL),
      pack: (0, jh.ob)(Yt.c.WGSL)
    } : tt.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, jh.Q)(Yt.c.WGSL),
      pack: (0, jh.hb)(Yt.c.WGSL)
    } : null
  }(pt) : null;
  if (Tt && (kt = ZG(kt, Tt.engine, Tt.pack, `${Tt.name} light`), "placed" !== At && vG(bt))) {
    const tt = bt.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Yt.xb)(Yt.c.WGSL, "uEntityLightLevels") : (0, Yt.Ib)(Yt.c.WGSL, "aLightLevels");
    Ut.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${jh.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, jh.lb)(Yt.c.WGSL, tt)])
  }
  return {
    vertexCode: Ut,
    fragmentCode: kt
  }
}

function NG(tt, pt, ht, Lt) {
  return nL(tt, pt, ht, Lt, "model")
}
const wG = "\t@builtin(position) position: vec4f,\n";

function xG(tt, pt) {
  const ht = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(tt)[0];
  return `${ht}${pt}${tt.slice(ht.length)}`
}

function HG(tt, pt, ht) {
  let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: Rt
  } = pt, At = ZL(pt, Lt), {
    kind: bt,
    defines: Ut
  } = ht, Gt = function(tt, pt) {
    var ht, Lt, Rt, At;
    const {
      defines: bt
    } = pt, Ut = lG(pt), Gt = !!bt.FOG, et = sG(bt), kt = null !== (ht = null === Ut || void 0 === Ut ? void 0 : Ut.enchantTier) && void 0 !== ht ? ht : dG(tt, pt) ? "fragmentInputs.vPackEnchantTier" : "0u", mt = "lifeform" === pt.kind && !bt.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (Lt = null === Ut || void 0 === Ut ? void 0 : Ut.vertexFlags) && void 0 !== Lt ? Lt : XG(pt),
      vertexLocalPosition: QG(pt),
      flags: null !== (Rt = null === Ut || void 0 === Ut ? void 0 : Ut.flags) && void 0 !== Rt ? Rt : XG(pt),
      normal: "normalW",
      alpha: mt ? "alpha * baseColor.a" : "alpha",
      alphaOut: mt ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: Gt ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: Gt ? "1.0 - fog" : "0.0",
      enchantTier: kt,
      enchantColour: et ? `${YG}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: WG(tt, pt) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: nG(tt, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: uG(pt),
      glow: null !== (At = pt.glow) && void 0 !== At ? At : null
    }
  }(pt, ht), et = tt.material.slots.has("uAnimDataPerTex"), kt = tt.textures.filter((tt => /^textureAtlas\d+$/.test(tt.name))).length, mt = ht.atlas && kt > 0 ? {
    count: kt,
    layers: ht.atlas.layers,
    width: ht.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: et ? (pt, ht) => PR(pt, ht, function(tt) {
      const pt = tt.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        Pm: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: tt => `uniforms.uAnimDataPerTex[${tt}]${pt}`
      }
    }(tt)) : null,
    ownLayer: et && pt.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, Tt = "placed" === bt ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", Ot = null !== mt && void 0 !== mt ? mt : gG(ht), rt = function(tt, ht, Lt) {
    let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const At = `${NL(pt,ht)}${Yh(pt.sky,Lt,pt.stars)}${Rt}${EL(tt,pt.code)}`;
    return `${(0,gp.N)()}${At}${PL}${Tt}${pt.code}`
  };
  let {
    vertex: ft,
    fragment: Kt
  } = tt;
  null !== mt && void 0 !== mt && mt.ownLayer && (ft = NG(ft, zL(iG).trim(), zL(iG, !0).trim(), "texture word"));
  const it = tR(Rt, Gt);
  if (it) {
    const tt = DG(pt, ht, "vertex") ? `\tbloxdSpCell = ${BG};\n` : "";
    ft = NG(ft, rG, `${tt}${it.slice(1)}${rG}`, "vertex")
  }
  const qt = `${Ih(pt.sky,"input.position.xy")}${wL(pt,At,function(tt,pt){return pt.TWOSIDEDLIGHTING?tt:`select(-(${tt}), ${tt}, fragmentInputs.frontFacing)`}(Gt.normal,Ut),Gt.flags)}${pR(Rt,pt.strict,pt.program,Ot,Gt)}`;
  qt && (Kt = NG(Kt, fG, `${qt.slice(1)}${fG}`, "surface")), At && pt.sunShadow && !Ut.TWOSIDEDLIGHTING && (Kt = NG(Kt, wG, `${wG}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const ot = RR(Rt);
  if (ot) {
    const tt = LR(Rt, vG(Ut), !0, Gt);
    Kt = NG(Kt, KG, `${tt}${ot.slice(1)}${KG}`, "light")
  }
  const It = FG(pt, ht) ? cL : "";
  return {
    ...tt,
    vertex: xG(ft, rt(mt, !1, !1, It)),
    fragment: xG(Kt, rt(Ot, At, !0))
  }
}
class VG {
  constructor(tt, pt) {
    this.resources = tt, this.epoch = pt, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const tt of this.instances.values()) tt.released = !0, this.resources.destroyBuffer(tt.buffer);
    this.instances.clear()
  }
}

function cG(tt) {
  return tt.failed && null !== tt.packGroup
}
class zG {
  constructor(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hG,
      Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tG;
    this.device = tt, this.resources = pt, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Sht = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Ab, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new jb((tt => this.modelSlot(tt).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Wp.c)("Lite: "), this.renderStates = new Yb(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (tt, pt) => this.keepSteady(tt, pt), this.lists = void 0, this.slotCount = 0, this.Sht = Lt, this.modelMeshes = Rt, this.lists = new bb(Rt, Lt, this, this.warnOnce), this.earthSkyDraws = new yU(this, tt, pt), this.drawDefines = new qb(pt, this.warnOnce, ((tt, pt, ht) => this.programWithModel(tt, pt, ht)), cG), this.vertexLayouts = new db(pt, tt.limits, this.warnOnce), this.sceneLayout = Dp(tt), this.frameLayout = tt.createBindGroupLayout({
      label: "meshes-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0,
          minBindingSize: 80
        }
      }]
    }), this.frameBuffer = tt.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new zU(tt, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = tt.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new AG(tt, new zU(tt, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (tt, pt, ht) => this.pipelineFor(tt, pt, ht),
      pipelineCompiling: (tt, pt) => !tt.program.failed && !1 !== this.pipelines.get(`${tt.pipelineKey}|${pt}`),
      sceneGroup: tt => {
        const pt = ht(tt);
        return pt || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), pt
      }
    }), pt.onDestroy = tt => {
      this.thinBundle.resourceDestroyed(tt)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Rt = {
      order: tt,
      isTransparent: pt,
      _direct: !pt,
      bind: (tt, pt) => this.createBinding(Rt, pt, ht, Lt)
    };
    return Rt
  }
  get pipelinesCompiling() {
    var tt;
    return this.compiling + (null !== (tt = this.skyCells) && void 0 !== tt && tt.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(tt) {
    var pt;
    null === (pt = this.earthSkyDraws.earthSkyLut) || void 0 === pt || pt.encode(tt)
  }
  prepare(tt, pt, ht) {
    var Lt, Rt, At;
    let bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = pt, this.drawDefines.view = pt, this.thinBundle.gC(), this.writeFrameUniforms();
    const Ut = null !== (Lt = null === bt || void 0 === bt ? void 0 : bt.defineFor("model")) && void 0 !== Lt ? Lt : 0;
    this.drawDefines.modelPackVariant = Ut, this.earthSkyDraws.skyPackVariant = null !== (Rt = null === bt || void 0 === bt ? void 0 : bt.defineFor("sky")) && void 0 !== Rt ? Rt : 0, !bt || 0 === Ut && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new vU(this.device, bt.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(bt, pt.eye, bt.pK()), this.refreshSkyPackGroups()), (0 !== (null !== (At = null === bt || void 0 === bt ? void 0 : bt.skyCellsCodeId()) && void 0 !== At ? At : 0) || this.skyCells) && (this.skyCells ??= new VU(this.device), this.skyCells.update(bt)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const Gt = tt.activeCamera;
    this.Sht.select(Gt, this.keepSteadyBase), this.modelMeshes.select(Gt, pt), this.lists.collect(tt), ht && this.earthSkyDraws.pushEarthSky(ht, tt.iblIntensity), this.thinBundle.Xm(), this.uploadMeshSlots()
  }
  pushDraws(tt, pt, ht, Lt, Rt, At) {
    let bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const Ut = At.length;
    for (let Gt = 0; Gt < ht; Gt++) {
      const ht = pt[Gt];
      let Ut = this.retainedDraw(tt, ht, Lt, Rt);
      if (void 0 === Ut && (Ut = this.drawFor(tt, ht, Lt, Rt), this.retain(ht, Ut)), Ut) {
        const tt = ht.owner,
          pt = bt ? bt[Gt] : -1;
        Ut.slotOffset = pt < 0 ? this.writeMeshSlot(tt.getWorldMatrix().m, tt.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[pt], 16 * pt), At.push(Ut)
      }
    }
    return At.length - Ut
  }
  bundleDraws(tt, pt, ht) {
    let Lt = 0;
    for (const Rt of pt) {
      let pt = this.retainedDraw(tt, Rt, ht, !1);
      const At = void 0 !== pt;
      if (void 0 === pt && (pt = this.drawFor(tt, Rt, ht, !1), this.retain(Rt, pt)), pt) {
        const tt = Rt.owner,
          ht = this.thinBundle.add(Rt, pt, tt.getWorldMatrix().m, tt.visibility);
        At && this.steadyFrom(Rt, pt, ht), Lt++
      }
    }
    return Lt
  }
  steadyFrom(tt, pt, ht) {
    const Lt = tt.owner,
      Rt = this.Sht.base(Lt),
      At = Lt.material,
      {
        drawState: bt,
        instance: Ut
      } = pt.inputs.retained;
    if (!Rt || !At || 1 !== tt.parts.materials.length || EU(tt) !== At) return;
    const Gt = Rt.steady ??= {
      unit: tt,
      material: At,
      visibility: 1,
      draw: pt,
      record: ht,
      drawState: bt,
      instance: Ut,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    Gt.unit = tt, Gt.material = At, Gt.visibility = Lt.visibility, Gt.draw = pt, Gt.record = ht, Gt.drawState = bt, Gt.instance = Ut, Gt.bindGroup = Ut.bindGroup, Gt.gpuVersion = this.resources.gpuBuffersVersion, Gt.fitInstances = pt.inputs.fitInstances, Gt.worldFlag = Lt.getWorldMatrix().updateFlag, Gt.handedFrame = this.frame
  }
  keepSteady(tt, pt) {
    const ht = tt.steady;
    if (ht.handedFrame !== this.frame - 1 || (this.frame + ht.phase) % 8 === 0) return !1;
    const Lt = tt.mesh,
      {
        unit: Rt,
        draw: At,
        instance: bt,
        drawState: Ut
      } = ht,
      Gt = Lt.forcedInstanceCount || Lt.LLt;
    if (!Lt.isVisible || Lt.Vkt || Lt.visibility !== ht.visibility || 0 === (Lt.layerMask & pt.layerMask) || Lt.material !== ht.material || 0 !== Lt.renderingGroupId || Lt.hasVertexAlpha || !this.drawDefines.definesHold(Ut, Rt, Ut.instancing) || ht.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(At.inputs, Rt, Ut.instancing, At.program) || At.program.failed || bt.released || Gt <= 0 || Gt > ht.fitInstances) return !1;
    if (bt.frame !== this.frame && this.bindMaterial(bt, this.modelUniforms.refreshModelUniforms(Lt.bJ(), bt, bt.model, this.view)), !bt.bindable || bt.bindGroup !== ht.bindGroup) return !1;
    const et = Lt.computeWorldMatrix(),
      kt = et.updateFlag !== ht.worldFlag;
    return ht.worldFlag = et.updateFlag, At.instances = Gt, this.thinBundle.addAgain(ht.record, At, kt ? et.m : null, ht.visibility), ht.handedFrame = this.frame, this.Sht.drawn++, !0
  }
  retainedDraw(tt, pt, ht, Lt) {
    const Rt = this.inputs.get(pt),
      At = null === Rt || void 0 === Rt ? void 0 : Rt.retained;
    if (!Rt || !At) return;
    const {
      drawState: bt,
      program: Ut,
      instance: Gt,
      instancing: et
    } = At, kt = pt.owner;
    if (mb(kt) !== et) return;
    const mt = this.instanceCount(kt, et);
    if (mt <= 0) return null;
    if (Gt.released || Ut.failed || bt.program !== Ut || !this.drawDefines.programCurrent(bt, pt, et, ht) || !this.inputsStamped(Rt, pt, et, Ut) || kt.isUnIndexed !== At.unIndexed || this.indexKey(pt) !== At.indexData) return;
    if (At.indexBuffer && At.gpuVersion !== this.resources.gpuBuffersVersion) {
      const tt = this.resources.gpuBuffer(At.indexData);
      if (!tt) return;
      At.indexBuffer = tt, At.gpuVersion = this.resources.gpuBuffersVersion
    }
    let Tt = !1;
    if (Gt.frame !== this.frame && (Tt = this.modelUniforms.refreshModelUniforms(tt, Gt, Gt.model, this.view)), !this.bindMaterial(Gt, Tt) || !this.withGpuBuffers(Rt) || !this.instanceBuffersFit(kt.name, Rt, mt)) return null;
    const Ot = this.makeDraw(Ut, Rt, this.renderStates.renderState(bt.model, kt, Lt, Rt.state), Gt, mt);
    return this.setRange(Ot, pt, At.indexBuffer, At.indexData), Ot
  }
  retain(tt, pt) {
    const ht = this.drawDefines.drawStates.get(tt);
    if (!pt || !ht || ht.program !== pt.program) {
      const pt = this.inputs.get(tt);
      return void(pt && (pt.retained = null))
    }
    const Lt = tt.owner,
      Rt = ht.instancing,
      At = this.indexKey(tt),
      bt = pt.inputs.retained;
    bt ? (bt.drawState = ht, bt.instancing = Rt, bt.program = pt.program, bt.instance = pt.material, bt.indexData = At, bt.unIndexed = Lt.isUnIndexed, bt.indexBuffer = pt.indexBuffer, bt.gpuVersion = this.resources.gpuBuffersVersion) : pt.inputs.retained = {
      drawState: ht,
      instancing: Rt,
      program: pt.program,
      instance: pt.material,
      indexData: At,
      unIndexed: Lt.isUnIndexed,
      indexBuffer: pt.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(tt, pt, ht, Lt) {
    const Rt = pt.owner,
      At = EU(pt);
    if (!At) return null;
    const bt = At.getClassName();
    let Ut = null;
    if (function(tt) {
        return "LinesMesh" === tt.getClassName()
      }(Rt)) {
      if (! function(tt) {
          return "ShaderMaterial" === tt.getClassName() && "color" === tt.shaderPath
        }(At)) return this.warnOnce(`lines:${bt}`, `A LinesMesh with a ${bt} is not drawn yet (${At.name})`), null;
      Ut = Rt
    } else if ("StandardMaterial" !== bt && "LiteMaterial" !== bt) return this.warnOnce(`class:${bt}`, `${bt} is not drawn yet (${At.name})`), null;
    const Gt = mb(Rt),
      et = this.instanceCount(Rt, Gt);
    if (et <= 0) return null;
    const kt = Ut ? this.lineProgramFor(Rt, ht, Gt) : this.drawDefines.programFor(tt, pt, At, ht, Gt);
    if (!kt || kt.failed) return null;
    const mt = Ut ? null : this.drawDefines.drawStates.get(pt).model,
      Tt = mt ? this.modelInstance(mt, kt) : this.materialInstance(Rt, kt);
    let Ot = !1;
    if (Tt.frame !== this.frame && (Ut ? qt(Tt.ubo, Ut) : Ot = this.modelUniforms.refreshModelUniforms(tt, Tt, Tt.model, this.view)), !this.bindMaterial(Tt, Ot)) return null;
    const rt = this.meshInputs(pt, kt, Gt);
    if (!rt || !this.instanceBuffersFit(Rt.name, rt, et)) return null;
    const ft = this.indexKey(pt);
    let Kt = null;
    if (ft && !Rt.isUnIndexed && (Kt = this.resources.gpuBuffer(ft), !Kt)) return null;
    const it = this.renderStates.renderState(null !== mt && void 0 !== mt ? mt : At, Rt, Lt, rt.state, Ut ? "line-list" : "triangle-list"),
      ot = this.makeDraw(kt, rt, it, Tt, et);
    return this.setRange(ot, pt, Kt, ft), ot
  }
  indexKey(tt) {
    const pt = Kb(tt);
    return pt ? this.resources.modelIndex(pt) : null
  }
  setRange(tt, pt, ht, Lt) {
    ht && (tt.indexBuffer = ht, tt.indexFormat = this.resources.indexFormat(Lt));
    const Rt = 4 * pt.range + (ht ? 0 : 2);
    tt.unit = pt, tt.first = pt.parts.CK[Rt], tt.count = pt.parts.CK[Rt + 1]
  }
  makeDraw(tt, pt, ht, Lt, Rt) {
    pt.state !== ht && (pt.state = ht, pt.pipelineKey = `${tt.id}|${pt.layout.key}|${ht.key}`, pt.pipeline = null);
    const At = pt.draw ??= {
      program: tt,
      inputs: pt,
      pipelineKey: "",
      layout: pt.layout,
      state: ht,
      material: Lt,
      slotOffset: 0,
      vertexBuffers: pt.buffers,
      vertexOffsets: pt.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: Rt,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return At.program = tt, At.pipelineKey = pt.pipelineKey, At.state = ht, At.material = Lt, At.vertexOffsets = pt.offsets, At.indexBuffer = null, At.instances = Rt, At
  }
  instanceCount(tt, pt) {
    switch (pt) {
      case "thin":
        return tt.forcedInstanceCount || tt.LLt;
      case "instanced":
        return this.prepareInstances(tt);
      case "none":
        return 1
    }
  }
  prepareInstances(tt) {
    const pt = function(tt, pt) {
      const ht = pt._userInstancedBuffersStorage,
        Lt = tt.batchUploads.get(pt);
      if (Lt) {
        var Rt;
        if (Lt.layout === (null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.interleavedKinds) && void 0 !== Rt ? Rt : null)) return Lt;
        Lt.release()
      }
      return new rp(tt, pt, ht)
    }(this.resources, tt);
    return pt.frame !== this.frame && pt.pack(tt, this.modelMeshes.instanceBatch(tt), this.modelMeshes.worlds, this.frame), pt.count
  }
  programWithModel(tt, pt, ht) {
    const Lt = this.modelSlot(tt),
      Rt = ob(Lt, tt, ht),
      At = this.drawDefines.modelPackKind(tt),
      bt = At ? function(tt, pt, ht, Lt) {
        const Rt = (0, Mt.r)(tt, Bt.e.name),
          At = [];
        for (const {
            feature: Gt,
            state: et,
            active: kt
          }
          of tt.features) {
          var bt, Ut;
          const tt = kt ? null === (bt = (Ut = (0, Pp.f)(Gt)).Dr) || void 0 === bt ? void 0 : bt.call(Ut, et) : void 0;
          tt && At.push(tt)
        }
        return {
          kind: pt,
          atlas: null !== Rt && void 0 !== Rt && Rt.active ? (0, Bt.c)(Rt.state) : null,
          defines: ht,
          ...jG(At, Lt)
        }
      }(tt, At, pt, Lt.fragmentCode) : null;
    if (bt && function(tt) {
        const pt = tt.defines;
        return (null === tt.atlas || !!pt.DIFFUSE && 1 === pt.DIFFUSEDIRECTUV) && !!pt.NORMAL && !pt.REFLECTION && !pt.EMISSIVEASILLUMINATION && !pt.LINKEMISSIVEWITHDIFFUSE
      }(bt)) {
      const ht = this.modelPackProgram(tt, pt, `${Rt}#${At}#sp${this.drawDefines.modelPackVariant}`, Lt, bt);
      if (ht && !ht.failed) return ht
    }
    return this.programOnce(Rt, "standard", null, `a program for ${tt.name}`, (() => OA({
      defines: Ob(pt),
      vertexCode: Lt.vertexCode,
      fragmentCode: Lt.fragmentCode,
      pluginUniforms: Lt.pluginUniforms
    })))
  }
  programOnce(tt, pt, ht, Lt, Rt) {
    const At = this.programs.get(tt);
    if (At || this.unbuildable.has(tt)) return null !== At && void 0 !== At ? At : null;
    let bt;
    try {
      bt = Rt()
    } catch (Ut) {
      return this.unbuildable.add(tt), this.warnOnce(`build:${tt}`, `could not build ${Lt}: ${String(Ut)}`), null
    }
    return this.createProgram(tt, bt, pt, ht)
  }
  refreshSkyPackGroups() {
    const tt = this.shaderPackSky;
    if (!tt || tt.version === this.packSkyVersion) return;
    this.packSkyVersion = tt.version;
    let pt = !1;
    for (const ht of this.programs.values()) {
      const tt = ht.packParts;
      null !== tt && void 0 !== tt && tt.sky && (ht.packGroup = this.packInputs.bindGroupFor(null, tt.sunShadow, null, tt.sky, tt.noise, tt.cells), pt = !0)
    }
    pt && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(tt, pt, ht, Lt, Rt) {
    const At = this.drawDefines.modelPackVariant,
      bt = {
        depth: !1,
        sunShadow: uU(At, !!this.sunShadow),
        sky: PU(At),
        noise: gU(At),
        cells: FU(At)
      };
    return this.programOnce(ht, `standard-sp${At}`, bt, `a shader pack program for ${tt.name}, which draws without the pack`, (() => {
      const tt = function(tt) {
          return (0, Fp.b)(tt, "model")
        }(At),
        ht = yG(tt, Rt, Lt.vertexCode, Lt.fragmentCode);
      return HG(OA({
        defines: Ob(pt),
        ...ht,
        pluginUniforms: Lt.pluginUniforms
      }), tt, Rt, !!this.sunShadow)
    }))
  }
  lineProgramFor(tt, pt, ht) {
    const Lt = it(tt, ht, pt, this.view);
    let Rt = this.linePrograms.get(Lt);
    var At;
    return Rt || (Rt = this.createProgram(`lines#${Lt}`, (At = function(tt) {
      const pt = new Map;
      for (let ht = 0; ht < et.length; ht++) tt & 1 << ht && pt.set(et[ht], !0);
      return pt
    }(Lt), iA({
      defines: At,
      vertex: fA,
      fragment: KA,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(Lt, Rt)), Rt
  }
  createProgram(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Rt = this.nextProgramId++,
      At = `${ht}-${Rt}`,
      bt = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      Ut = [{
        binding: 0,
        visibility: bt,
        buffer: {
          type: "uniform"
        }
      }];
    for (const kt of pt.textures) Ut.push({
      binding: kt.binding,
      visibility: bt,
      texture: {
        viewDimension: kt.dimension
      }
    }), Ut.push({
      binding: kt.samplerBinding,
      visibility: bt,
      sampler: {}
    });
    const Gt = this.device.createBindGroupLayout({
        label: At,
        entries: Ut
      }),
      et = {
        key: tt,
        id: Rt,
        kind: ht,
        program: pt,
        vertex: this.device.createShaderModule({
          label: `${At}-vertex`,
          code: pt.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${At}-fragment`,
          code: pt.fragment
        }),
        materialLayout: Gt,
        pipelineLayout: this.device.createPipelineLayout({
          label: At,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Gt, ...Lt ? [dU(this.device, Lt)] : []]
        }),
        packGroup: Lt ? this.packInputs.bindGroupFor(null, Lt.sunShadow, null, Lt.sky, Lt.noise, Lt.cells) : null,
        packParts: Lt,
        failed: !1
      };
    return this.programs.set(tt, et), et
  }
  writeFrameUniforms() {
    const tt = this.frameUniforms;
    Cb(this.view, tt), this.device.queue.writeBuffer(this.frameBuffer, 0, tt)
  }
  materialInstance(tt, pt) {
    let ht = this.materials.get(tt);
    if (!ht) {
      const pt = new Map;
      this.materials.set(tt, pt);
      const {
        resources: Lt,
        materials: Rt
      } = this;
      tt.iJ.addOnce((() => {
        for (const tt of pt.values()) tt.released = !0, Lt.destroyBuffer(tt.buffer);
        Rt.delete(tt)
      })), ht = pt
    }
    let Lt = ht.get(pt.key);
    return Lt || (Lt = this.newMaterialInstance(tt, null, pt), ht.set(pt.key, Lt)), Lt
  }
  modelInstance(tt, pt) {
    const ht = this.modelSlot(tt);
    let Lt = ht.instances.get(pt.key);
    return Lt || (Lt = this.newMaterialInstance(tt, tt, pt), ht.instances.set(pt.key, Lt)), Lt
  }
  modelSlot(tt) {
    var pt;
    let ht = tt.gpu[jt.e.lite];
    return (null === (pt = ht) || void 0 === pt ? void 0 : pt.epoch) !== this.resources.epoch && (ht = new VG(this.resources, this.resources.epoch), tt.gpu[jt.e.lite] = ht), ht
  }
  newMaterialInstance(tt, pt, ht) {
    const Lt = ht.program.material.floats,
      Rt = new Float32Array(Lt),
      At = new Map;
    return {
      owner: tt,
      model: pt,
      program: ht,
      data: Rt,
      uploaded: new Float32Array(Lt).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${tt.name}-uniforms`,
        size: Math.max(16, 4 * Lt),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: At,
      ubo: new Mb(ht.program.material.slots, Rt, At),
      bindGroup: null,
      bound: new Array(2 * ht.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(tt) {
    const {
      data: pt,
      uploaded: ht
    } = tt;
    for (let Lt = 0; Lt < pt.length; Lt++)
      if (pt[Lt] !== ht[Lt]) return ht.set(pt), void this.device.queue.writeBuffer(tt.buffer, 0, pt)
  }
  bindMaterial(tt, pt) {
    return tt.frame !== this.frame && (tt.frame = this.frame, pt || this.uploadIfChanged(tt), tt.bindable = this.bindTextures(tt)), tt.bindable
  }
  bindTextures(tt) {
    const {
      program: pt,
      bound: ht
    } = tt, Lt = pt.program.textures;
    let Rt = !tt.bindGroup,
      At = !0;
    for (let bt = 0; bt < Lt.length; bt++) {
      const pt = tt.textures.get(Lt[bt].name),
        Ut = pt ? this.resources.boundTexture(pt) : null;
      Ut ? ht[2 * bt] === Ut.view && ht[2 * bt + 1] === Ut.sampler || (ht[2 * bt] = Ut.view, ht[2 * bt + 1] = Ut.sampler, Rt = !0) : (pt || tt.ubo.expected.has(Lt[bt].name) || this.warnOnce(`texture:${tt.owner.name}:${Lt[bt].name}`, `${tt.owner.name} has no ${Lt[bt].name}`), At = !1)
    }
    if (!At) return Rt && (tt.bindGroup = null), !1;
    if (Rt) {
      const Rt = [{
        binding: 0,
        resource: {
          buffer: tt.buffer
        }
      }];
      for (let tt = 0; tt < Lt.length; tt++) Rt.push({
        binding: Lt[tt].binding,
        resource: ht[2 * tt]
      }), Rt.push({
        binding: Lt[tt].samplerBinding,
        resource: ht[2 * tt + 1]
      });
      tt.bindGroup = this.device.createBindGroup({
        label: `${tt.owner.name}-material`,
        layout: pt.materialLayout,
        entries: Rt
      })
    }
    return !0
  }
  writeMeshSlot(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, tt, pt, ht), this.slotCount++ * VR
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(tt, pt, ht, Lt, Rt) {
    let At = this.inputs.get(tt);
    if (!At || At.program !== Lt || !Wb(pt, At, this.resources, Rt)) {
      var bt;
      if (At = null !== (bt = this.vertexLayouts.resolveInputs(pt, ht, Lt, Rt)) && void 0 !== bt ? bt : void 0, !At) return null;
      this.inputs.set(tt, At)
    }
    return this.withGpuBuffers(At)
  }
  meshInputs(tt, pt, ht) {
    const Lt = this.inputs.get(tt);
    if (Lt && this.inputsStamped(Lt, tt, ht, pt)) return this.withGpuBuffers(Lt);
    const Rt = tt.owner,
      At = Kb(tt),
      bt = this.vertexInputs(tt, Rt, Rt.name, pt, At);
    return bt && (bt.geometry = ib(tt), bt.instanceLayout = this.drawDefines.instanceLayout(Rt, ht)), bt
  }
  inputsStamped(tt, pt, ht, Lt) {
    return function(tt, pt, ht, Lt) {
      return tt.program === ht && tt.geometry === ib(pt) && tt.instanceLayout === Lt
    }(tt, pt, Lt, this.drawDefines.instanceLayout(pt.owner, ht))
  }
  withGpuBuffers(tt) {
    return eG(tt, this.resources, this.zeroBuffer) ? tt : null
  }
  instanceBuffersFit(tt, pt, ht) {
    const Lt = mG(pt, ht, this.resources, this.zeroBuffer);
    if (Lt) {
      const Rt = pt.ends[Lt.index] - pt.offsets[Lt.index] + pt.ZH[Lt.index];
      return this.warnOnce(`overrun:${tt}`, `${tt} draws ${ht} instances from a ${Rt}-byte buffer (${Lt.needed} needed)`), !1
    }
    return !0
  }
  createBinding(tt, pt, ht, Lt) {
    const Rt = `${pt._colorFormat}|${pt._depthStencilFormat}|${pt._depthCompare}|${pt._sampleCount}`,
      At = Xp(this.device, pt);
    if (tt === this.skyLastRenderable) {
      let ht = null;
      return {
        renderable: tt,
        pipeline: At,
        draw: tt => ht ? this.drawSky(tt, pt, Rt, ht) : 0,
        update: tt => {
          ht = tt
        }
      }
    }
    return {
      renderable: tt,
      pipeline: At,
      draw: tt => (Lt ? Lt.execute(tt, pt, Rt) : 0) + this.drawList(tt, pt, Rt, ht)
    }
  }
  drawSky(tt, pt, ht, Lt) {
    const Rt = this.skyCovered(pt, ht, Lt),
      At = Rt ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      bt = At.length > 0;
    if (bt) {
      var Ut;
      const ht = (null !== (Ut = pt._depthCompare) && void 0 !== Ut ? Ut : Mp).startsWith("greater") ? 0 : 1;
      tt.setViewport(0, 0, Lt.targetWidth, Lt.targetHeight, ht, ht)
    }
    const Gt = Rt ? this.earthSkyDraws.skyBodyCover.draw(tt, (Lt => this.drawList(tt, pt, ht, Lt))) : this.drawList(tt, pt, ht, At);
    return bt && tt.setViewport(0, 0, Lt.targetWidth, Lt.targetHeight, 0, 1), Gt
  }
  skyCovered(tt, pt, ht) {
    const Lt = this.earthSkyDraws.skyBodyCover,
      Rt = Lt.needs.length > 0 && Lt.fits(ht);
    if (!Rt && !Lt.aheadOn(ht)) return !1;
    for (const Ut of this.lists.skyDraws) this.readyDraw(Ut, tt, pt);
    let At = Rt;
    for (const Ut of Lt.needs) At = null !== this.pipelineFor(Ut, tt, pt) && At;
    let bt = !0;
    for (const Ut of Lt.warms) bt = this.settledOn(Ut, tt, pt) && bt;
    for (const Ut of Lt.dusk) bt = this.settledOn(Ut, tt, pt) && bt;
    return Lt.warmedOn(pt, bt), At
  }
  settledOn(tt, pt, ht) {
    return null !== this.pipelineFor(tt, pt, ht) || tt.program.failed || !1 === this.pipelines.get(`${tt.pipelineKey}|${ht}`)
  }
  drawList(tt, pt, ht, Lt) {
    let Rt = 0;
    const At = this.binder;
    At.reset();
    for (const bt of Lt) {
      const Lt = this.readyDraw(bt, pt, ht);
      Lt && (At.bind(tt, Lt, Lt.inputs.pipeline, this.meshSlots.bindGroup, Lt.slotOffset), Lt.indexBuffer ? tt.drawIndexed(Lt.count, Lt.instances, Lt.first, 0, 0) : tt.draw(Lt.count, Lt.instances, Lt.first, 0), Rt++)
    }
    return Rt
  }
  awaitsCells(tt) {
    var pt;
    return !(null === (pt = tt.packParts) || void 0 === pt || !pt.cells) && ! function(tt) {
      var pt;
      return null !== (pt = xU.get(tt)) && void 0 !== pt && pt
    }(this.device)
  }
  readyDraw(tt, pt, ht) {
    const Lt = tt.whileCompiling && this.readyDraw(tt.whileCompiling, pt, ht),
      Rt = !!this.pipelineFor(tt, pt, ht) && (!tt.needs || !!this.pipelineFor(tt.needs, pt, ht));
    return tt.warms && this.pipelineFor(tt.warms, pt, ht), Rt ? tt : Lt
  }
  pipelineFor(tt, pt, ht) {
    var Lt, Rt;
    if (tt.program.failed) return null;
    const At = this.awaitsCells(tt.program),
      bt = tt.inputs;
    if (bt.pipeline && bt.pipelineTarget === ht) return At ? null : bt.pipeline;
    const Ut = `${tt.pipelineKey}|${ht}`,
      Gt = this.pipelines.get(Ut);
    if (void 0 !== Gt) return Gt && (bt.pipeline = Gt, bt.pipelineTarget = ht), At ? null : Gt || null;
    this.pipelines.set(Ut, null);
    const {
      program: et,
      layout: kt,
      state: mt
    } = tt;
    let Tt;
    mt.canvasAlphaOne && (Tt = {
      [Kp]: 1
    }), mt.gateOpen && (Tt = {
      ...Tt,
      [CA]: 1
    });
    const Ot = {
      label: `standard-${et.id}`,
      layout: et.pipelineLayout,
      vertex: {
        module: et.vertex,
        entryPoint: "main",
        buffers: kt.buffers
      },
      fragment: op({
        module: et.fragment,
        entryPoint: "main",
        constants: Tt
      }, pt, mt.blend, mt.colourWrite, mt.blendAlpha),
      depthStencil: pt._depthStencilFormat ? {
        format: pt._depthStencilFormat,
        depthCompare: null !== (Lt = null !== (Rt = mt.depthCompare) && void 0 !== Rt ? Rt : pt._depthCompare) && void 0 !== Lt ? Lt : Mp,
        depthWriteEnabled: mt.depthWrite,
        depthBias: mt.depthBias,
        depthBiasSlopeScale: mt.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: pt._sampleCount
      },
      primitive: {
        topology: mt.topology,
        frontFace: mt.frontFace,
        cullMode: mt.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(Ot).then((tt => {
      this.compiling--, this.pipelines.set(Ut, tt)
    }), (tt => {
      this.compiling--, this.reportFailure(et, Ut, tt)
    })), null
  }
  forEachSunShadowCaster(tt) {
    const pt = this.caster,
      ht = (ht, Lt, Rt) => {
        const At = ht.unit && function(tt) {
          const pt = tt.material.model;
          return null !== pt && (pt.lifeform || pt.item) && pt.castsSunShadow && "triangle-list" === tt.state.topology
        }(ht) ? Kb(ht.unit) : null;
        if (!At) return;
        const bt = ht.unit.owner;
        switch (pt.geometry = At, pt.skip = bt.noSunShadowVertices, pt.indexed = null !== ht.indexBuffer, pt.first = ht.first, pt.count = ht.count, pt.Zm = Lt, pt.worldAt = Rt, pt.instances = null, pt.instanceCount = 1, pt.thin = !1, mb(bt)) {
          case "thin": {
            const tt = bt._thinInstanceDataStorage.matrixData;
            if (!tt) return;
            pt.instances = tt, pt.instanceCount = Math.min(ht.instances, tt.length / 16), pt.thin = !0;
            break
          }
          case "instanced": {
            const tt = this.resources.batchUploads.get(bt);
            if (!tt || tt.frame !== this.frame || !this.writeBatchCasters(tt)) return;
            break
          }
        }
        tt(pt)
      };
    for (const Lt of this.lists.opaqueDraws) ht(Lt, this.meshSlots.data, Lt.slotOffset / 4);
    this.thinBundle.forEachDrawn(ht)
  }
  writeBatchCasters(tt) {
    const {
      caster: pt
    } = this, ht = tt.packedMatrices, Lt = tt.count;
    pt.instances = ht, pt.instanceCount = Lt;
    let Rt = -1;
    for (let At = 0; At < Lt; At++) {
      const pt = aG(tt.packedRowMesh(At));
      pt && Rt < 0 ? (this.casterWorlds.length < 16 * Lt && (this.casterWorlds = new Float32Array(ht.length)), this.casterWorlds.set(ht.subarray(0, 16 * At)), Rt = At) : !pt && Rt >= 0 && (this.casterWorlds.set(ht.subarray(16 * At, 16 * At + 16), 16 * Rt), Rt++)
    }
    return Rt >= 0 && (pt.instances = this.casterWorlds, pt.instanceCount = Rt), pt.instanceCount > 0
  }
  async reportFailure(tt, pt, ht) {
    const Lt = [];
    let Rt = !0;
    for (const [At, bt] of [
        ["vertex", tt.vertex],
        ["fragment", tt.fragment]
      ]) {
      const tt = await bt.getCompilationInfo();
      for (const pt of tt.messages) Rt &&= "error" !== pt.type, Lt.push(`${At}:${pt.lineNum}:${pt.linePos} ${pt.type}: ${pt.message}`)
    }
    if (Rt && !tt.packGroup) return this.pipelines.set(pt, !1), console.error(`Lite: pipeline ${pt} failed`, ht), void mp(this.device, "mesh", tt.kind, ht);
    tt.failed || (tt.failed = !0, console.error(`Lite: program ${tt.id} failed`, ht, Lt.join("\n"), {
      program: tt.program,
      key: tt.key
    }), mp(this.device, "mesh", tt.kind, ht, Rt ? null : Lt[0]))
  }
}

function aG(tt) {
  var pt, ht;
  const Lt = null === (pt = tt.R6) || void 0 === pt || null === (ht = pt.aShaderPackItem) || void 0 === ht ? void 0 : ht.x;
  return void 0 !== Lt && 0 !== (Lt & dp.i)
}
var EG = ht(57858),
  SG = ht(57862),
  JG = ht(57867),
  te = ht(57830);
const pe = [0, 3, 1, 4, 2, 5];

function he(tt, pt, ht, Lt, Rt) {
  const At = ht[0].width;
  try {
    return Rt ? function(tt, pt, ht) {
      const Lt = (0, te.d)(tt, ht, ht, 6);
      for (let Rt = 0; Rt < 6; Rt++)(0, te.f)(tt, Lt, Rt, pt[pe[Rt]], {
        invertY: !1
      });
      return Lt.texture
    }(tt, ht, At) : function(tt, pt, ht, Lt) {
      const Rt = tt.createTexture({
        label: "sink-cube",
        size: {
          width: ht,
          height: ht,
          depthOrArrayLayers: 6
        },
        format: Lt,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let At = 0; At < 6; At++) tt.queue.copyExternalImageToTexture({
        source: pt[pe[At]]
      }, {
        texture: Rt,
        origin: {
          x: 0,
          y: 0,
          z: At
        }
      }, {
        width: ht,
        height: ht
      });
      return Rt
    }(pt, ht, At, 1 === Lt ? "r8unorm" : "rgba8unorm")
  } finally {
    Le(ht)
  }
}

function Le(tt) {
  for (const pt of null !== tt && void 0 !== tt ? tt : []) null === pt || void 0 === pt || pt.close()
}
async function Re(tt) {
  const pt = [],
    ht = [];
  if (await Promise.all(tt.map(((tt, Lt) => (pt[Lt] = null, tt.then((tt => {
      pt[Lt] = tt
    }), (tt => {
      ht.push(tt)
    })))))), ht.length > 0) throw Le(pt), ht[0];
  return pt
}
class Ae {
  constructor(tt) {
    this.capacity = tt, this.starts = [], this.lengths = [], this.used = 0, tt > 0 && (this.starts.push(0), this.lengths.push(tt))
  }
  allocate(tt) {
    let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: ht,
      lengths: Lt
    } = this;
    for (let Rt = 0; Rt < ht.length && ht[Rt] + tt <= pt; Rt++) {
      if (Lt[Rt] < tt) continue;
      const pt = ht[Rt];
      return Lt[Rt] === tt ? (ht.splice(Rt, 1), Lt.splice(Rt, 1)) : (ht[Rt] += tt, Lt[Rt] -= tt), this.used += tt, pt
    }
    return -1
  }
  free(tt, pt) {
    this.used -= pt;
    const ht = Math.min(tt + pt, this.capacity);
    ht > tt && this.release(tt, ht - tt)
  }
  take(tt, pt) {
    const {
      starts: ht,
      lengths: Lt
    } = this;
    let Rt = ht.length - 1;
    for (; Rt >= 0 && ht[Rt] > tt;) Rt--;
    if (Rt < 0 || tt + pt > ht[Rt] + Lt[Rt]) throw new Error(`RangeAllocator: [${tt}, ${tt+pt}) is not free`);
    const At = ht[Rt] + Lt[Rt];
    ht[Rt] === tt ? At === tt + pt ? (ht.splice(Rt, 1), Lt.splice(Rt, 1)) : (ht[Rt] = tt + pt, Lt[Rt] = At - tt - pt) : (Lt[Rt] = tt - ht[Rt], At > tt + pt && (ht.splice(Rt + 1, 0, tt + pt), Lt.splice(Rt + 1, 0, At - tt - pt))), this.used += pt
  }
  grow(tt) {
    const pt = this.capacity;
    this.capacity = tt, this.release(pt, tt - pt)
  }
  truncate(tt) {
    const {
      starts: pt,
      lengths: ht
    } = this;
    for (let Lt = pt.length - 1; Lt >= 0 && pt[Lt] + ht[Lt] > tt; Lt--) pt[Lt] >= tt ? (pt.splice(Lt, 1), ht.splice(Lt, 1)) : ht[Lt] = tt - pt[Lt];
    this.capacity = tt
  }
  release(tt, pt) {
    const {
      starts: ht,
      lengths: Lt
    } = this;
    let Rt = 0,
      At = ht.length;
    for (; Rt < At;) {
      const pt = Rt + At >> 1;
      ht[pt] < tt ? Rt = pt + 1 : At = pt
    }
    const bt = Rt,
      Ut = bt > 0 && ht[bt - 1] + Lt[bt - 1] === tt,
      Gt = bt < ht.length && tt + pt === ht[bt];
    Ut && Gt ? (Lt[bt - 1] += pt + Lt[bt], ht.splice(bt, 1), Lt.splice(bt, 1)) : Ut ? Lt[bt - 1] += pt : Gt ? (ht[bt] = tt, Lt[bt] += pt) : (ht.splice(bt, 0, tt), Lt.splice(bt, 0, pt))
  }
}
const be = 256;
class Ue {
  constructor(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = tt, this.onReplaced = pt, this.mergeGap = ht, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.CK = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const Rt = Math.max(be, Math.ceil(Lt / be) * be);
    this.bytes = new Uint8Array(Rt), this.words = new Uint32Array(this.bytes.buffer), this.CK = new Ae(Rt / be)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(tt) {
    return Math.max(1, Math.ceil(tt / be)) * be
  }
  allocate(tt) {
    let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt;
    const Lt = Ue.slotBytes(tt),
      Rt = Lt / be;
    let At = this.CK.allocate(Rt);
    At < 0 && (this.grow(this.CK.capacity + Rt), At = this.CK.allocate(Rt));
    const bt = At * be;
    return this.growTo(bt + Math.max(ht, Lt)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, bt, bt + Lt), pt && this.bytes.set(new Uint8Array(pt.buffer, pt.byteOffset, Math.min(pt.byteLength, Lt)), bt), this.markDirty(bt, bt + Lt), bt
  }
  growTo(tt) {
    const pt = Math.ceil(tt / be);
    pt > this.CK.capacity && this.grow(pt)
  }
  free(tt, pt) {
    this.freed.push(tt, pt)
  }
  write(tt, pt, ht, Lt) {
    let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (Lt <= 0) return;
    Lt <= 1024 && 0 === (3 & (tt | ht | Lt)) ? this.copyWords(tt >> 2, pt.buffer, ht >> 2, Lt >> 2) : this.bytes.set(new Uint8Array(pt.buffer, ht, Lt), tt);
    let At = tt + Lt;
    if (Rt) {
      const pt = tt + 4 * Math.ceil(Lt / 4);
      this.bytes.fill(0, At, pt), At = pt
    }
    this.markDirty(tt, At)
  }
  copyWords(tt, pt, ht, Lt) {
    let Rt = this.sourceWords.get(pt);
    Rt || (Rt = new Uint32Array(pt, 0, pt.byteLength >> 2), this.sourceWords.set(pt, Rt));
    const At = this.words;
    for (let bt = 0; bt < Lt; bt++) At[tt + bt] = Rt[ht + bt]
  }
  move(tt, pt, ht) {
    this.bytes.copyWithin(pt, tt, tt + ht), this.markDirty(pt, pt + ht)
  }
  flush() {
    for (const pt of this.retired) this.onReplaced(pt), pt.destroy();
    this.retired.length = 0;
    const tt = this.dirtyStarts.length;
    if (tt > 0) {
      const {
        dirtyStarts: pt,
        dirtyEnds: ht,
        order: Lt
      } = this;
      Lt.length = tt;
      for (let Ut = 0; Ut < tt; Ut++) Lt[Ut] = Ut;
      tt > 1 && Lt.sort(((tt, ht) => pt[tt] - pt[ht]));
      const Rt = this.mergeGap;
      let At = pt[Lt[0]],
        bt = ht[Lt[0]];
      for (let Ut = 1; Ut < tt; Ut++) {
        const tt = Lt[Ut];
        pt[tt] - bt <= Rt ? bt = Math.max(bt, ht[tt]) : (this.send(At, bt), At = pt[tt], bt = ht[tt])
      }
      this.send(At, bt), pt.length = 0, ht.length = 0
    }
    this.holding = !1
  }
  Xm() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const tt = this.freed;
    for (let pt = 0; pt < tt.length; pt += 2) this.CK.free(tt[pt] / be, tt[pt + 1] / be);
    tt.length = 0
  }
  send(tt, pt) {
    this.device.queue.writeBuffer(this.gpu, tt, this.bytes.buffer, tt, pt - tt);
    for (const ht of this.replaced) {
      const Lt = Math.min(pt, ht.size);
      Lt > tt && this.device.queue.writeBuffer(ht, tt, this.bytes.buffer, tt, Lt - tt)
    }
  }
  markDirty(tt, pt) {
    tt &= -4, pt = pt + 3 & -4, this.holding ? (this.dirtyStarts.push(tt), this.dirtyEnds.push(pt)) : this.send(tt, pt)
  }
  grow(tt) {
    const pt = this.CK.capacity,
      ht = Math.max(2 * pt, tt),
      Lt = new Uint8Array(ht * be);
    Lt.set(this.bytes);
    const Rt = this.gpu;
    this.gpu = this.createGpu(Lt.byteLength), this.bytes = Lt, this.words = new Uint32Array(Lt.buffer), this.CK.grow(ht), Rt && (this.replaced.push(Rt), this.onReplaced(Rt)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, pt * be)
  }
  createGpu(tt) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: tt,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Ge(tt) {
  return Array.isArray(tt) ? new Float32Array(tt) : tt
}

function ee(tt, pt, ht, Lt, Rt) {
  const At = Vt(Rt),
    bt = Math.min(Rt, Lt.byteLength);
  if (At === bt && Lt.byteOffset % 4 === 0) return void tt.queue.writeBuffer(pt, ht, Lt.buffer, Lt.byteOffset, At);
  const Ut = new Uint8Array(At);
  Ut.set(new Uint8Array(Lt.buffer, Lt.byteOffset, bt)), tt.queue.writeBuffer(pt, ht, Ut)
}

function ke(tt, pt, ht) {
  const Lt = "linear",
    Rt = "nearest";
  let At = Rt,
    bt = Rt,
    Ut = "nearest",
    Gt = !pt;
  switch (tt) {
    case 11:
      At = Lt, bt = Lt;
      break;
    case 3:
      At = Lt, bt = Lt, Ut = pt ? "linear" : "nearest";
      break;
    case 8:
      Ut = pt ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      bt = Lt;
      break;
    case 6:
      bt = Lt, Ut = pt ? "linear" : "nearest";
      break;
    case 7:
      bt = Lt, Gt = !0;
      break;
    case 9:
      At = Lt;
      break;
    case 10:
      At = Lt, Ut = pt ? "linear" : "nearest";
      break;
    case 2:
      At = Lt, bt = Lt, ht > 1 ? (Ut = "linear", Gt = !1) : Gt = !0;
      break;
    case 12:
      At = Lt, Gt = !0;
      break;
    default:
      Gt = !0
  }
  return ht > 1 && !Gt ? {
    magFilter: Lt,
    minFilter: Lt,
    mipmapFilter: "linear",
    maxAnisotropy: ht
  } : {
    magFilter: At,
    minFilter: bt,
    mipmapFilter: Ut,
    ...Gt ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function me(tt) {
  return 0 === tt ? "clamp-to-edge" : 2 === tt ? "mirror-repeat" : "repeat"
}
class Te {
  constructor(tt, pt) {
    let {
      vertexArena: ht = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = tt, this.device = pt, this.buffers = new WeakMap, this.Wht = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = ht ? this.createArena() : null
  }
  createArena() {
    return new Ue(this.device, (tt => {
      var pt;
      null === (pt = this.onDestroy) || void 0 === pt || pt.call(this, tt), this.gpuBuffersVersion++
    }))
  }
  rebind(tt, pt) {
    this.engine = tt, this.device = pt, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const ht of this.liveUploads) ht.rebind();
    for (const ht of this.rebindWaiters.splice(0)) ht()
  }
  flushUploads() {
    var tt;
    null === (tt = this.arena) || void 0 === tt || tt.flush()
  }
  endUploadFrame() {
    var tt;
    null === (tt = this.arena) || void 0 === tt || tt.Xm()
  }
  vertexBufferCreated(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ht ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(tt);
    const Rt = Ge(pt);
    tt.capacity = Rt.byteLength, this.buffers.set(tt, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: ht && null !== this.arena,
      pending: Rt,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Lt
    })
  }
  vertexBufferUpdated(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      Lt = arguments.length > 3 ? arguments[3] : void 0;
    const Rt = this.buffers.get(tt);
    if (!Rt) return;
    const At = Ge(pt),
      bt = void 0 === Lt ? At.byteLength : Math.min(Lt, At.byteLength);
    this.update(Rt, At, ht, bt)
  }
  vertexBufferFloatsUpdated(tt, pt, ht, Lt) {
    const Rt = this.buffers.get(tt);
    if (!Rt) return;
    const At = ht * Float32Array.BYTES_PER_ELEMENT,
      bt = (Lt - ht) * Float32Array.BYTES_PER_ELEMENT;
    Rt.slot >= 0 && bt > 0 && At + bt <= Rt.size ? this.writeSlot(Rt, At, pt, pt.byteOffset + At, bt, !1) : Rt.gpu && bt > 0 && At + bt <= Rt.gpu.size ? this.device.queue.writeBuffer(Rt.gpu, At, pt.buffer, pt.byteOffset + At, bt) : this.update(Rt, pt.subarray(ht, Lt), At, bt)
  }
  indexBufferCreated(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(tt);
    const Lt = function(tt) {
      if (tt instanceof Uint16Array || tt instanceof Uint32Array) return tt;
      for (let pt = 0; pt < tt.length; pt++)
        if (tt[pt] >= 65535) return new Uint32Array(tt);
      return new Uint16Array(tt)
    }(pt);
    tt.is32Bits = 4 === Lt.BYTES_PER_ELEMENT, tt.capacity = Lt.byteLength, this.buffers.set(tt, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: Lt,
      ownsPending: Lt !== pt,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: ht
    })
  }
  bufferDeleted(tt) {
    const pt = this.buffers.get(tt);
    null !== pt && void 0 !== pt && pt.gpu ? (this.destroyBuffer(pt.gpu), this.gpuBuffersVersion++) : pt && pt.slot >= 0 && (this.arena.free(pt.slot, pt.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(tt)
  }
  update(tt, pt, ht, Lt) {
    if (tt.slot >= 0) this.updateSlot(tt, pt, ht, Lt);
    else if (tt.gpu) {
      if (ht + Vt(Lt) > tt.gpu.size) {
        const pt = this.device.createBuffer({
            label: tt.label,
            size: Vt(Math.max(2 * tt.gpu.size, ht + Lt)),
            usage: tt.usage | GPUBufferUsage.COPY_SRC
          }),
          Rt = this.device.createCommandEncoder();
        Rt.copyBufferToBuffer(tt.gpu, 0, pt, 0, tt.gpu.size), this.device.queue.submit([Rt.finish()]), this.destroyBuffer(tt.gpu), this.gpuBuffersVersion++, tt.gpu = pt
      }
      ee(this.device, tt.gpu, ht, pt, Lt)
    } else {
      const At = new Uint8Array(pt.buffer, pt.byteOffset, Lt),
        bt = tt.pending;
      if (bt && tt.ownsPending && ht + Lt <= bt.byteLength) new Uint8Array(bt.buffer, bt.byteOffset, bt.byteLength).set(At, ht);
      else if (bt && 0 === ht && Lt === bt.byteLength && pt.byteLength === Lt) tt.pending = pt, tt.ownsPending = !1;
      else {
        var Rt;
        const pt = new Uint8Array(Math.max(null !== (Rt = null === bt || void 0 === bt ? void 0 : bt.byteLength) && void 0 !== Rt ? Rt : 0, ht + Lt));
        bt && pt.set(new Uint8Array(bt.buffer, bt.byteOffset, bt.byteLength)), pt.set(At, ht), tt.pending = pt, tt.ownsPending = !0
      }
    }
  }
  updateSlot(tt, pt, ht, Lt) {
    const Rt = this.arena;
    ht + Vt(Lt) > tt.size && (tt.size = Vt(Math.max(2 * tt.size, ht + Lt)), Rt.growTo(tt.slot + tt.size), this.gpuBuffersVersion++), 0 === Lt ? this.writeSlot(tt, ht, re, 0, 4, !1) : this.writeSlot(tt, ht, pt, pt.byteOffset, Lt, !0)
  }
  writeSlot(tt, pt, ht, Lt, Rt, At) {
    const bt = pt + (At ? Vt(Rt) : Rt);
    bt > tt.slotBytes && this.moveSlot(tt, bt), this.arena.write(tt.slot + pt, ht, Lt, Rt, At)
  }
  moveSlot(tt, pt) {
    const ht = this.arena,
      Lt = Ue.slotBytes(Math.max(pt, Math.min(2 * tt.slotBytes, tt.size))),
      Rt = ht.allocate(Lt, null, tt.size);
    ht.move(tt.slot, Rt, tt.slotBytes), ht.free(tt.slot, tt.slotBytes), tt.slot = Rt, tt.slotBytes = Lt, this.gpuBuffersVersion++
  }
  cover(tt, pt) {
    const ht = this.buffers.get(tt);
    if (!ht || ht.slot < 0) return !1;
    const Lt = Math.min(pt, ht.size);
    return !(Lt <= ht.slotBytes) && (this.moveSlot(ht, Lt), !0)
  }
  destroyBuffer(tt) {
    var pt;
    null === (pt = this.onDestroy) || void 0 === pt || pt.call(this, tt), tt.destroy()
  }
  gpuBuffer(tt) {
    const pt = this.buffers.get(tt);
    if (!pt) return null;
    if (pt.slot >= 0) return this.arena.buffer;
    if (pt.arena && pt.pending) {
      const tt = pt.pending,
        ht = this.arena;
      return pt.size = Vt(tt.byteLength), pt.slotBytes = Ue.slotBytes(function(tt) {
        const pt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength);
        let ht = pt.length;
        if (tt.byteOffset % 4 === 0) {
          for (; ht % 4 !== 0 && 0 === pt[ht - 1];) ht--;
          if (ht % 4 === 0) {
            const pt = new Uint32Array(tt.buffer, tt.byteOffset, ht / 4);
            let Lt = pt.length;
            for (; Lt > 0 && 0 === pt[Lt - 1];) Lt--;
            ht = 4 * Lt
          }
        }
        for (; ht > 0 && 0 === pt[ht - 1];) ht--;
        return ht
      }(tt)), pt.slot = ht.allocate(pt.slotBytes, tt, pt.size), pt.pending = null, ht.buffer
    }
    if (!pt.gpu && pt.pending) {
      const tt = pt.pending;
      pt.gpu = this.device.createBuffer({
        label: pt.label,
        size: Vt(tt.byteLength),
        usage: pt.usage
      }), ee(this.device, pt.gpu, 0, tt, tt.byteLength), pt.pending = null
    }
    return pt.gpu
  }
  gpuOffset(tt) {
    var pt, ht;
    const Lt = null !== (pt = null === (ht = this.buffers.get(tt)) || void 0 === ht ? void 0 : ht.slot) && void 0 !== pt ? pt : -1;
    return Lt < 0 ? 0 : Lt
  }
  gpuEnd(tt) {
    var pt, ht;
    const Lt = this.buffers.get(tt);
    return Lt ? Lt.slot >= 0 ? Lt.slot + Lt.size : null !== (pt = null === (ht = Lt.gpu) || void 0 === ht ? void 0 : ht.size) && void 0 !== pt ? pt : 0 : 0
  }
  vertexInput(tt, pt, ht) {
    var Lt, Rt, At, bt;
    return null !== (Lt = null !== (Rt = ht && this.modelInput(ht, pt)) && void 0 !== Rt ? Rt : null === (At = null !== (bt = this.Wht.get(tt)) && void 0 !== bt ? bt : this.batchUploads.get(tt)) || void 0 === At ? void 0 : At.inputs[pt]) && void 0 !== Lt ? Lt : null
  }
  modelInput(tt, pt) {
    const ht = this.geometrySlot(tt);
    let Lt = ht.inputs.get(pt);
    if (void 0 === Lt) {
      const Rt = tt.vertexAttributes.find((tt => tt.kind === pt));
      Lt = Rt ? new fp(this.modelKey(ht, Rt.data, !1), Rt.offset, Rt.stride, Rt.components, !1, Rt.glType, Rt.isNormalized) : null, ht.inputs.set(pt, Lt)
    }
    return Lt
  }
  modelIndex(tt) {
    return tt.indexData && this.modelKey(this.geometrySlot(tt), tt.indexData, !0)
  }
  geometrySlot(tt) {
    var pt;
    let ht = tt.gpu[jt.e.lite];
    if ((null === (pt = ht) || void 0 === pt ? void 0 : pt.epoch) !== this.epoch) {
      const pt = new Map,
        Lt = () => {
          for (const tt of pt.values()) this.bufferDeleted(tt)
        },
        Rt = tt => {
          const ht = pt.get(tt);
          ht && this.vertexBufferUpdated(ht, tt)
        };
      ht = {
        keys: pt,
        inputs: new Map,
        release: Lt,
        updated: Rt,
        epoch: this.epoch
      }, tt.gpu[jt.e.lite] = ht
    }
    return ht
  }
  modelKey(tt, pt, ht) {
    let Lt = tt.keys.get(pt);
    if (!Lt) {
      if (ht) {
        const tt = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(tt, pt, "model-indices"), Lt = tt
      } else Lt = {
        capacity: 0
      }, this.vertexBufferCreated(Lt, pt, !1, "model-vertices");
      tt.keys.set(pt, Lt)
    }
    return Lt
  }
  indexFormat(tt) {
    return tt.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(tt, pt) {
    --tt.refs > 0 || (this.releaseTexture(tt), Le(tt.images), null !== pt && this.textures.delete(pt))
  }
  load(tt, pt) {
    const {
      epoch: ht
    } = this, Lt = pt.decoded = async function(tt) {
      if ("cube" === tt.kind) return async function(tt) {
        if (6 !== tt.length) throw new Error(`${tt.length} files where six faces were expected`);
        const pt = await Re(tt.map((tt => tp(tt)))),
          ht = pt[0].width;
        return Re(pt.map((async tt => {
          if (tt.width === ht && tt.height === ht) return tt;
          try {
            return await createImageBitmap(tt, {
              ...St,
              resizeWidth: ht,
              resizeHeight: ht
            })
          } finally {
            tt.close()
          }
        })))
      }(tt.files);
      if ("data" === tt.kind && tt.data) return [await createImageBitmap(new Blob([tt.data]), St)];
      return [await tp(Oe(tt))]
    }(tt.source).then((tt => {
      0 === pt.refs || ht !== this.epoch ? Le(tt) : pt.images = tt
    }));
    this.track(pt, Oe(tt.source), Lt, (() => {
      pt.wanted && !pt.failed && pt.refs > 0 && this.upload(tt, pt)
    }))
  }
  canvasUpdated(tt, pt, ht) {
    const {
      state: Lt
    } = this.textureSlot(tt);
    Lt.dynamicSource = {
      invertY: pt,
      premultiplied: ht
    }, Lt.dynamic && this.pushDynamic(tt.source, Lt)
  }
  bindEngineTexture(tt, pt) {
    this.handleBindings.set(tt, pt)
  }
  async atlasArrays(tt) {
    const {
      device: pt,
      epoch: ht
    } = this;
    let Lt;
    try {
      Lt = await hp(pt, tt)
    } catch (At) {
      if (ht === this.epoch) {
        if (!kp(pt)) throw At;
        await new Promise((tt => {
          this.rebindWaiters.push(tt)
        }))
      }
      return this.atlasArrays(tt)
    }
    if (Lt.forEach(((pt, ht) => {
        this.atlasSources.has(pt) || this.atlasSources.set(pt, {
          sources: tt,
          index: ht,
          stride: Lt[0].layers
        })
      })), ht !== this.epoch) return Lt;
    const Rt = (0, EG.b)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const bt of Lt) this.handleBindings.has(bt) || this.handleBindings.set(bt, {
      view: bt.texture.createView({
        dimension: "2d-array"
      }),
      sampler: Rt
    });
    return Lt
  }
  boundTexture(tt) {
    const pt = this.handleBindings.get(tt);
    if (pt) return pt;
    const ht = this.atlasSources.get(tt);
    if (ht) return this.rebuildAtlas(tt, ht), null;
    const Lt = tt;
    if (Lt.released) return null;
    const Rt = this.textureSlot(Lt, !0),
      {
        state: At
      } = Rt;
    if (!At.view && (At.wanted = !0, At.loading || At.failed || this.upload(Lt, At), !At.view)) return null;
    const bt = this.chosenSampler(Lt, Rt),
      Ut = Rt.bound;
    return Ut && Ut.view === At.view && Ut.sampler === bt ? Ut : (Rt.bound = {
      view: At.view,
      sampler: bt
    }, Rt.bound)
  }
  rebuildAtlas(tt, pt) {
    let {
      sources: ht,
      index: Lt,
      stride: Rt
    } = pt;
    if (this.atlasRebuilds.has(tt)) return;
    this.atlasRebuilds.add(tt);
    const {
      epoch: At
    } = this;
    this.atlasArrays(ht).then((pt => {
      pt[0].layers === Rt && pt[Lt] ? At === this.epoch && this.handleBindings.set(tt, this.handleBindings.get(pt[Lt])) : console.error(`Lite: the new device splits the atlas ${Jt(ht.urls[0])} into other arrays than its materials read`)
    }), (tt => {
      console.error(`Lite: could not build the atlas ${Jt(ht.urls[0])} again on a new device`, tt)
    }))
  }
  textureLoaded(tt) {
    var pt, ht;
    return null !== (pt = null === (ht = this.heldSlot(tt)) || void 0 === ht ? void 0 : ht.state.decoded) && void 0 !== pt ? pt : null
  }
  textureFailed(tt) {
    var pt;
    return !0 === (null === (pt = this.heldSlot(tt)) || void 0 === pt ? void 0 : pt.state.failed)
  }
  heldSlot(tt) {
    const pt = tt.gpu[jt.e.lite];
    return (null === pt || void 0 === pt ? void 0 : pt.epoch) === this.epoch ? pt : void 0
  }
  chosenSampler(tt, pt) {
    const {
      samplingMode: ht,
      wrapU: Lt,
      wrapV: Rt
    } = tt.sampler, At = pt.state.hasMips, bt = function(tt, pt) {
      const {
        bilinear: ht,
        trilinear: Lt
      } = jt.g;
      return !pt && tt !== ht || 11 !== tt && tt !== Lt && tt !== ht ? 1 : 4
    }(ht, At), Ut = pt.sampler;
    if (Ut && Ut.samplingMode === ht && Ut.hasMips === At && Ut.anisotropy === bt && Ut.wrapU === Lt && Ut.wrapV === Rt) return Ut.sampler;
    const Gt = this.samplerFor(ht, At, bt, Lt, Rt);
    return pt.sampler = {
      samplingMode: ht,
      hasMips: At,
      anisotropy: bt,
      wrapU: Lt,
      wrapV: Rt,
      sampler: Gt
    }, Gt
  }
  releaseTexture(tt) {
    var pt, ht;
    tt.view && (null === (ht = this.onDestroy) || void 0 === ht || ht.call(this, tt.view));
    null === (pt = tt.destroy) || void 0 === pt || pt.call(tt)
  }
  textureSlot(tt) {
    let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const ht = tt.gpu[jt.e.lite];
    if ((null === ht || void 0 === ht ? void 0 : ht.epoch) === this.epoch) return ht;
    const Lt = function(tt) {
      let {
        source: pt,
        sampler: ht
      } = tt;
      return "canvas" === pt.kind ? null : `${pt.kind}|${Oe(pt)}|${ht.noMipmap}|${ht.samplingMode}|${ht.invertY}`
    }(tt);
    let Rt = null === Lt ? void 0 : this.textures.get(Lt);
    var At;
    Rt || (Rt = {
      refs: 0,
      view: null,
      destroy: null,
      loading: !1,
      decoded: null,
      failed: !1,
      wanted: !1,
      hasMips: !1,
      images: null,
      dynamic: null,
      dynamicSource: null !== (At = null === ht || void 0 === ht ? void 0 : ht.state.dynamicSource) && void 0 !== At ? At : null
    }, null !== Lt && (this.textures.set(Lt, Rt), this.load(tt, Rt), pt && !ht && this.firstBindDecodes++));
    Rt.refs++;
    const bt = Rt,
      {
        epoch: Ut
      } = this,
      Gt = {
        state: Rt,
        bound: null,
        sampler: null,
        release: () => {
          Ut === this.epoch && this.releaseSlot(bt, Lt)
        },
        epoch: Ut
      };
    return tt.gpu[jt.e.lite] = Gt, Gt
  }
  samplerFor(tt, pt, ht, Lt, Rt) {
    const At = `${tt}|${pt}|${ht}|${Lt}|${Rt}`;
    let bt = this.samplers.get(At);
    if (!bt) {
      const Ut = {
        ...ke(tt, pt, ht),
        addressModeU: me(Lt),
        addressModeV: me(Rt)
      };
      bt = (0, EG.b)(this.engine, Ut), this.samplers.set(At, bt)
    }
    return bt
  }
  upload(tt, pt) {
    const {
      source: ht,
      sampler: Lt
    } = tt;
    pt.hasMips = !Lt.noMipmap, "canvas" === ht.kind ? this.createDynamic(ht, pt) : "cube" === ht.kind ? this.uploadCube(pt, ht.luminance) : this.uploadImage(pt, !0 === Lt.invertY, ht.url)
  }
  uploadImage(tt, pt, ht) {
    const [Lt] = tt.images;
    tt.images = null;
    const {
      epoch: Rt
    } = this, At = (0, SG.c)(this.engine, Lt, {
      mipMaps: tt.hasMips,
      invertY: pt,
      srgb: !1
    }).then((pt => {
      Lt.close(), 0 !== tt.refs && Rt === this.epoch ? (tt.view = pt.view, tt.destroy = pt.texture.destroy.bind(pt.texture)) : pt.texture.destroy()
    }));
    this.track(tt, ht, At)
  }
  track(tt, pt, ht, Lt) {
    const {
      epoch: Rt
    } = this;
    tt.loading = !0, this.pending++, ht.catch((ht => {
      Rt === this.epoch && (tt.failed = !0, console.warn(`Lite: could not load texture ${Jt(pt)}`, ht), (0, jt.Q)(pt, ht))
    })).finally((() => {
      Rt === this.epoch && (tt.loading = !1, this.pending--, null === Lt || void 0 === Lt || Lt())
    }))
  }
  uploadCube(tt, pt) {
    const ht = tt.images;
    tt.images = null;
    const Lt = he(this.engine, this.device, ht, (0, jt.v)(pt), tt.hasMips);
    tt.view = Lt.createView({
      dimension: "cube"
    }), tt.destroy = () => {
      Lt.destroy()
    }
  }
  createDynamic(tt, pt) {
    const {
      canvas: ht
    } = tt, Lt = (0, JG.c)(this.engine, Math.max(1, ht.width), Math.max(1, ht.height), {
      mipMaps: pt.hasMips,
      srgb: !1
    });
    pt.dynamic = Lt, pt.view = Lt.view, pt.destroy = () => {
      Lt.texture.destroy()
    }, this.pushDynamic(tt, pt)
  }
  pushDynamic(tt, pt) {
    const ht = pt.dynamicSource,
      Lt = pt.dynamic,
      {
        canvas: Rt
      } = tt;
    if (ht && Lt && 0 !== Rt.width && 0 !== Rt.height) return Rt.width !== Lt.width || Rt.height !== Lt.height ? (this.releaseTexture(pt), pt.dynamic = null, pt.view = null, void this.createDynamic(tt, pt)) : void(0, JG.d)(this.engine, Lt, Rt, {
      invertY: ht.invertY,
      premultiplyAlpha: ht.premultiplied
    })
  }
}

function Oe(tt) {
  return "cube" === tt.kind ? tt.rootUrl : "canvas" === tt.kind ? "canvas" : tt.url
}
const re = new Uint8Array(4);
var fe = ht(43050);

function Ke(tt) {
  const pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  tt._colorAttachment.storeOp = tt._targetSignature._sampleCount > 1 ? pt : "store";
  const ht = tt._renderPassDescriptor.depthStencilAttachment;
  ht && (ht.depthStoreOp = pt, ht.stencilStoreOp && (ht.stencilStoreOp = pt))
}
var ie = ht(41957),
  qe = ht(41432),
  oe = ht(41487),
  Ie = ht(41523),
  Qe = ht(44170);
const Ye = new Float64Array([1, 1, 1]),
  Be = new Float64Array([0, 1, 0]),
  De = new Float64Array(4),
  Me = new Float32Array(16),
  Ce = new Float64Array(3),
  je = new Float64Array(4);

function le(tt, pt, ht) {
  tt.fov = pt.fov, tt.near = pt.near, tt.far = pt.far, tt.renderWidth = ht.renderWidth, tt.renderHeight = ht.renderHeight, (0, Ie.t)(pt.holderRotation, 0, De, 0), (0, Ie.e)(Ye, 0, De, 0, pt.holderPosition, 0, Me);
  const Lt = pt.Zpt;
  Ce[0] = Lt[0], Ce[1] = Lt[1], Ce[2] = Lt[2] + 1;
  const Rt = tt.viewMatrix;
  (0, Ie.m)(Lt, Ce, Be, Rt), (0, Ie.j)(Rt, 0, Rt), (0, Ie.p)(Rt, Me, 0, Rt), (0, Ie.j)(Rt, 0, Rt);
  const At = tt.worldMatrix;
  (0, Ie.j)(Rt, 0, At), tt.eye[0] = At[12], tt.eye[1] = At[13], tt.eye[2] = At[14], je[0] = tt.fov, je[1] = tt.renderWidth / tt.renderHeight, je[2] = tt.near, je[3] = tt.far, (0, Ie.s)(je, tt.projectionMatrix), (0, Ie.p)(Rt, tt.projectionMatrix, 0, tt.viewProjectionMatrix), (0, Qe.e)(tt.viewProjectionMatrix, tt.frustum)
}

function Xe(tt, pt) {
  let ht = tt.frustumPlanes;
  ht || (ht = tt.frustumPlanes = Array.from({
    length: 6
  }, (() => new ie.d(0, 0, 0, 0))));
  for (let Lt = 0; Lt < 6; Lt++) {
    const tt = ht[Lt].normal;
    tt._x = pt[4 * Lt], tt._y = pt[4 * Lt + 1], tt._z = pt[4 * Lt + 2], tt._isDirty = !0, ht[Lt].d = pt[4 * Lt + 3]
  }
}

function se(tt, pt) {
  const ht = pt.clearColor;
  tt.clearColour[0] = ht.r, tt.clearColour[1] = ht.g, tt.clearColour[2] = ht.b, tt.clearColour[3] = ht.a;
  const Lt = pt.ambientColor;
  tt.ambientColour[0] = Lt.r, tt.ambientColour[1] = Lt.g, tt.ambientColour[2] = Lt.b, tt.animationRatio = pt.animationRatio, tt.frameId = pt.frameId, tt.version++
}

function de(tt, pt) {
  (0, oe.D)(pt, tt.skyLightColour, 0, tt.ambientLightColour, 0), tt.XAt.set(pt.XAt)
}

function We(tt) {
  const pt = tt.model.view;
  return pt.animTick = (0, qe.c)(), pt.timeMs = performance.now(), se(pt, tt.bK), tt.FT.Dr && de(pt, tt), tt.model.update(pt.frameId), pt
}

function ue(tt) {
  const pt = tt.bK,
    {
      view: ht,
      vpt: Lt
    } = tt.model;
  return le(ht, Lt, pt.Vr()), pt.onBeforeRenderObservable.notifyObservers(pt), Xe(pt, ht.frustum), pt.onBeforeCameraRenderObservable.notifyObservers(pt.activeCamera), We(tt)
}
var Pe = ht(41603),
  ge = ht(42013);

function Fe(tt) {
  var pt, ht;
  const Lt = (0, Mt.$)(tt);
  if (!Lt || Lt.diffuseTexture && (0, ge.j)(tt)) return null;
  const Rt = null === (pt = (0, Mt.r)(Lt, Bt.e.name)) || void 0 === pt ? void 0 : pt.state,
    At = null === (ht = (0, Mt.r)(Lt, TG.b.name)) || void 0 === ht ? void 0 : ht.state,
    bt = new Float32Array(16);
  return function(tt, pt, ht, Lt, Rt) {
    var At, bt;
    const Ut = IR;
    Rt.set(tt.diffuseColor, Ut.diffuse), Rt[Ut.diffuse + 3] = tt.alpha, Rt.set(tt.ambientColor, Ut.ambientAndCutoff), Rt[Ut.ambientAndCutoff + 3] = tt.alphaCutOff, Rt.set(tt.emissiveColor, Ut.emissiveAndLevel), Rt[Ut.emissiveAndLevel + 3] = null !== (At = null === (bt = tt.diffuseTexture) || void 0 === bt ? void 0 : bt.level) && void 0 !== At ? At : 1, Rt[Ut.anim + 3] = Lt ? 1 : 0, null !== pt && void 0 !== pt && pt.animDataPerTex ? (Rt[Ut.anim + 1] = qe.b, Rt[Ut.anim + 2] = pt.animDataPerTex.length / 3 - 1) : ht && (Rt[Ut.anim + 1] = ht.numAnimStates, Rt[Ut.anim + 2] = ht.ticksPerAnimState)
  }(Lt, Rt, At, (0, ge.p)(tt), bt), {
    model: Lt,
    atlas: Rt,
    texture: Rt ? "atlas" : Lt.diffuseTexture ? "single" : "none",
    animated: Rt ? !!Rt.animDataPerTex : !!At,
    liquid: (0, ge.m)(tt),
    customRenderMat: (0, ge.j)(tt),
    uniformData: bt
  }
}
var ne = ht(5308);
class ve {
  constructor(tt) {
    this.units = tt, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var tt;
    this.buffer.destroy(), null === (tt = this.twin) || void 0 === tt || tt.destroy()
  }
}
class Ze {
  constructor(tt, pt) {
    this.arena = tt, this.CK = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.CK = new Ae(pt);
    const ht = new ve(pt);
    ht.buffer = this.createBuffer(ht, !1), this.backings.push(ht), this.refresh()
  }
  get capacity() {
    return this.CK.capacity
  }
  get canGrow() {
    return this.growable && !this.dropped
  }
  get live() {
    return !this.dropped
  }
  get hasTwin() {
    return null !== this.backings[this.backings.length - 1].twin
  }
  get allocatedBytes() {
    let tt = 0;
    for (const pt of this.backings) tt += pt.units * (this.arena.unitBytes + (pt.twin ? this.arena.twinUnitBytes : 0));
    return tt
  }
  holds(tt) {
    return tt.start + tt.length <= this.usable
  }
  bindable(tt) {
    return !tt || !!this.twin
  }
  draws(tt, pt) {
    return this.holds(tt) && this.bindable(pt)
  }
  lost(tt) {
    return this.dropped || tt.start + tt.length > this.capacity
  }
  write(tt, pt) {
    const {
      device: ht,
      unitBytes: Lt
    } = this.arena;
    for (const Rt of this.backings) {
      const At = (Rt.units - tt.start) * Lt;
      At > 0 && ht.queue.writeBuffer(Rt.buffer, tt.start * Lt, pt, 0, Math.min(pt.byteLength, At))
    }
  }
  writeLight(tt, pt) {
    const {
      device: ht,
      twinUnitBytes: Lt,
      verticesPerUnit: Rt
    } = this.arena, {
      light: At,
      count: bt
    } = this.arena.twinLight(pt, Math.min(pt.length, tt.length * Rt));
    for (const Ut of this.backings) {
      Ut.twin || (Ut.twin = this.createBuffer(Ut, !0));
      const pt = (Ut.units - tt.start) * Rt;
      pt > 0 && ht.queue.writeBuffer(Ut.twin, tt.start * Lt, At, 0, Math.min(bt, pt))
    }
  }
  grow(tt) {
    this.arena.assertNotDrawing();
    const {
      device: pt,
      unitBytes: ht,
      label: Lt
    } = this.arena, Rt = this.backings[this.backings.length - 1], At = new ve(tt), bt = pt.createCommandEncoder({
      label: `${Lt}-grow`
    });
    At.buffer = this.createBuffer(At, !1), bt.copyBufferToBuffer(Rt.buffer, 0, At.buffer, 0, Rt.units * ht), Rt.twin && (At.twin = this.createBuffer(At, !0), bt.copyBufferToBuffer(Rt.twin, 0, At.twin, 0, Rt.units * this.arena.twinUnitBytes)), pt.queue.submit([bt.finish()]), this.backings.push(At), this.CK.grow(tt)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const tt of this.backings) tt.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(tt, pt) {
    const {
      device: ht,
      unitBytes: Lt,
      twinUnitBytes: Rt,
      usage: At,
      label: bt
    } = this.arena;
    ht.pushErrorScope("out-of-memory");
    const Ut = ht.createBuffer({
      label: pt ? `${bt}-light` : bt,
      size: tt.units * (pt ? Rt : Lt),
      usage: (pt ? this.arena.twinUsage : At) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, ht.popErrorScope().then((ht => {
      this.arena.awaitingVerdict--, this.settle(tt, pt, !ht, !0)
    }), (ht => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${bt} buffer, taken as failed: ${String(ht)}`), this.settle(tt, pt, !1, !1)
    })), Ut
  }
  settle(tt, pt, ht, Lt) {
    const Rt = this.backings.indexOf(tt);
    if (!(this.dropped || Rt < 0)) {
      if (!ht) {
        if (Lt && this.arena.ranOutOfMemory(tt.units, tt.units * (pt ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === Rt) return void this.drop();
        for (const tt of this.backings.splice(Rt)) tt.destroy();
        return this.CK.truncate(this.backings[Rt - 1].units), this.growable = !1, void this.promote()
      }
      pt ? tt.twinReady = !0 : (tt.bufferReady = !0, this.arena.allocatedBuffer(tt.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: tt
    } = this;
    let pt = 0;
    for (; pt + 1 < tt.length && tt[pt].ready && tt[pt + 1].ready;) pt++;
    for (const ht of tt.splice(0, pt)) ht.destroy();
    this.refresh()
  }
  refresh() {
    const tt = this.backings[0];
    this.buffer = tt.buffer, this.twin = tt.twinReady ? tt.twin : null, this.usable = !this.dropped && tt.bufferReady ? tt.units : 0
  }
}
class ye {
  constructor(tt, pt, ht, Lt) {
    let {
      verticesPerUnit: Rt = 1,
      twinUsage: At = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = tt, this.unitBytes = pt, this.usage = ht, this.label = Lt, this.pages = [], this.lm = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Wp.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), pt % 4 !== 0) throw new Error(`${Lt}: ${pt}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = Rt, this.twinUsage = At, this.twinValueBytes = Rt > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * Rt
  }
  twinLight(tt, pt) {
    if (4 === this.twinValueBytes) return this.widened.length < pt && (this.widened = new Float32Array(Math.max(pt, 2 * this.widened.length))), this.widened.set(tt.subarray(0, pt)), {
      light: this.widened,
      count: pt
    };
    const ht = pt % this.verticesPerUnit;
    if (0 === ht) return {
      light: tt,
      count: pt
    };
    const Lt = pt - ht + this.verticesPerUnit;
    return this.padded.length < Lt && (this.padded = new Uint16Array(Math.max(Lt, 2 * this.padded.length))), this.padded.set(tt.subarray(0, pt)), this.padded.fill(0, pt, Lt), {
      light: this.padded,
      count: Lt
    }
  }
  allocate(tt) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), tt > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const Rt of this.pages) {
      const pt = Rt.CK.allocate(tt);
      if (pt >= 0) return {
        page: Rt,
        start: pt,
        length: tt
      }
    }
    const pt = this.pages[this.pages.length - 1];
    if (null !== pt && void 0 !== pt && pt.canGrow) {
      const ht = Math.min(this.ceiling, Math.max(2 * pt.capacity, pt.capacity + tt));
      if (ht - pt.capacity >= tt) return pt.grow(ht), {
        page: pt,
        start: pt.CK.allocate(tt),
        length: tt
      }
    }
    pt && pt !== this.pages[0] && 0 === pt.CK.used && pt.drop();
    const ht = Math.floor(1048576 / this.unitBytes),
      Lt = new Ze(this, Math.max(tt, Math.min(this.ceiling, ht)));
    return this.pages.push(Lt), {
      page: Lt,
      start: Lt.CK.allocate(tt),
      length: tt
    }
  }
  free(tt) {
    this.assertNotDrawing(), tt.page.CK.free(tt.start, tt.length), this.dropIfEmpty(tt.page)
  }
  reallocate(tt, pt, ht) {
    if (this.assertNotDrawing(), !tt.page.draws(tt, ht)) {
      this.free(tt);
      const ht = this.allocate(pt);
      return ht && {
        range: ht,
        km: !1
      }
    }
    if (tt.page.CK.free(tt.start, tt.length), pt <= this.limit)
      for (const Rt of this.pages) {
        const Lt = Rt.bindable(ht) ? Rt.CK.allocate(pt, Rt.usable) : -1;
        if (Lt >= 0) return this.dropIfEmpty(tt.page), {
          range: {
            page: Rt,
            start: Lt,
            length: pt
          },
          km: !1
        }
      }
    tt.page.CK.take(tt.start, tt.length);
    const Lt = this.allocate(pt);
    return !Lt || Lt.page.draws(Lt, ht) ? (this.free(tt), Lt && {
      range: Lt,
      km: !1
    }) : {
      range: Lt,
      km: !0
    }
  }
  dropIfEmpty(tt) {
    0 === tt.CK.used && tt !== this.pages[0] && tt !== this.pages[this.pages.length - 1] && tt.drop()
  }
  retire() {
    for (const tt of this.pages) tt.retire()
  }
  remove(tt) {
    const pt = this.pages.indexOf(tt);
    pt >= 0 && this.pages.splice(pt, 1)
  }
  ranOutOfMemory(tt, pt) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${pt}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, tt), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, tt) / 2));
    const ht = performance.now();
    ht >= this.shortageUntil && (this.forgetFailedAt = ht + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = ht + 1e3)
  }
  allocatedBuffer(tt) {
    tt >= this.failed && (this.failed = 1 / 0);
    const pt = Math.min(2 * tt, Math.floor((tt + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, pt))
  }
  stats() {
    let tt = 0,
      pt = 0,
      ht = 0,
      Lt = 0;
    for (const Rt of this.pages) tt += Rt.capacity, pt += Rt.CK.used, ht += Rt.hasTwin ? Rt.capacity * this.twinUnitBytes : 0, Lt += Rt.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: tt * this.unitBytes,
      usedBytes: pt * this.unitBytes,
      twinBytes: ht,
      allocatedBytes: Lt
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: tt,
      maxStorageBufferBindingSize: pt
    } = this.device.limits;
    let ht = Math.floor(Math.min(67108864, tt) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (ht = Math.min(ht, Math.floor(pt / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (ht = Math.min(ht, Math.floor(pt / this.twinUnitBytes))), ht
  }
}
const Ne = 16383;

function we(tt, pt, ht, Lt, Rt) {
  let At = 0;
  for (let bt = ht; bt < Lt; bt += Ne) tt.drawIndexed(6 * Math.min(Ne, Lt - bt), 1, 0, pt + 4 * bt, Rt), At++;
  return At
}
class xe {
  constructor(tt, pt) {
    this.recordsGroup = pt, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const ht = lh.i.strideWithoutAtlas;
    this.vertexArena = new ye(tt, ht, GPUBufferUsage.VERTEX, `terrain-vertices-${ht}`), this.quadArena = new ye(tt, Pe.b, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const Lt = (0, Xh.d)(new Uint16Array(98298), Ne);
    this.quadPattern = tt.createBuffer({
      label: "terrain-quad-pattern",
      size: Lt.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), tt.queue.writeBuffer(this.quadPattern, 0, Lt)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(tt, pt, ht, Lt, Rt) {
    const At = pt.packedVertices,
      bt = At ? this.quadArena : this.vertexArena,
      Ut = At ? ht : Lt,
      Gt = tt.vertices;
    let et;
    if (Gt && Gt.page.arena === bt) et = bt.reallocate(Gt, Ut, Rt);
    else {
      const tt = bt.allocate(Ut),
        pt = !!tt && !!Gt && Gt.page.draws(Gt, Rt) && !tt.page.draws(tt, Rt);
      !pt && Gt && Gt.page.arena.free(Gt), et = tt && {
        range: tt,
        km: pt
      }
    }
    if (!et) return tt.vertices = null, tt.lit = !1, "tooBig";
    const {
      range: kt
    } = et, mt = At ? new Uint8Array(At.buffer, At.byteOffset, At.byteLength) : new Uint8Array(pt.vertices);
    return kt.page.write(kt, mt), et.km ? kt : (tt.vertices = kt, tt.lit = !1, "placed")
  }
  setLight(tt, pt) {
    const {
      vertices: ht
    } = tt;
    ht && 0 !== pt.length && ht.page.live && (pt.length < tt.vertexCount ? ht.page.arena.warnOnce("shortLight", `a part's ${pt.length} light values are fewer than its ${tt.vertexCount} vertices, so its light is left as it was`) : (ht.page.writeLight(ht, pt), tt.lit = !0))
  }
  lightFullSky(tt, pt) {
    this.fullSky.length < pt && (this.fullSky = new Uint16Array(Math.max(pt, 4096)).fill(ne.f));
    for (const ht of tt) {
      const tt = ht.vertices;
      tt.page.live && (tt.page.writeLight(tt, this.fullSky), ht.lit = !0)
    }
  }
  backed(tt) {
    const {
      vertices: pt
    } = tt;
    return !!pt && pt.page.holds(pt)
  }
  lost(tt) {
    const {
      vertices: pt
    } = tt;
    return !!pt && pt.page.lost(pt)
  }
  release(tt) {
    tt.vertices && tt.vertices.page.arena.free(tt.vertices), tt.vertices = null, tt.lit = !1
  }
  setDrawing(tt) {
    this.forgetBound()
  }
  draw(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pt.faceCount;
    const At = pt.vertices,
      bt = At.page,
      Ut = ht ? bt.twin : null;
    if (!bt.holds(At) || ht && !Ut) return 0;
    const {
      verticesPerUnit: Gt
    } = bt.arena;
    let et = At.start * Gt;
    this.boundPattern || (tt.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const kt = Lt + Rt;
    if (Gt > 1) return bt.buffer === this.boundRecords && Ut === this.boundRecordsLight || (tt.setBindGroup(1, this.recordsGroup(bt.buffer, Ut)), this.boundRecords = bt.buffer, this.boundRecordsLight = Ut), we(tt, et, Lt, kt, pt.slot);
    bt.buffer !== this.boundVertices && (tt.setVertexBuffer(0, bt.buffer), this.boundVertices = bt.buffer), Ut && Ut !== this.boundLight && (tt.setVertexBuffer(1, Ut), this.boundLight = Ut);
    const mt = pt.faceCount;
    return kt <= mt ? we(tt, et, Lt, kt, pt.slot) : we(tt, et, Lt, mt, pt.slot) + we(tt, et, Math.max(Lt, mt) - mt, kt - mt, pt.slot)
  }
  get buffersAwaitingVerdict() {
    let tt = 0;
    for (const pt of this.arenas()) tt += pt.awaitingVerdict;
    return tt
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class He {
  constructor(tt, pt, ht, Lt) {
    this.device = tt, this.splitBefore = pt, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = tt.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Rt = tt.createShaderModule({
      label: "scene-depth-copy",
      code: (At = ht._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${At?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var At;
    tt.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: Rt,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: Rt,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((tt => {
      this.pipeline = tt, this.building = !1
    }), (tt => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", tt)
    })), ht._executeWithTransmission = () => this.execute(ht, Lt)
  }
  get compiling() {
    return this.building
  }
  setWanted(tt) {
    this.wanted = tt
  }
  setPlanes(tt, pt) {
    tt === this.near && pt === this.far || (this.near = tt, this.far = pt, this.unproject[0] = tt / (pt - tt), this.unproject[1] = pt * tt / (pt - tt), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var tt, pt;
    return null !== (tt = null === (pt = this.copy) || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null
  }
  execute(tt, pt) {
    var ht;
    null === (ht = this.retired) || void 0 === ht || ht.destroy(), this.retired = null;
    const Lt = Bp(pt),
      Rt = tt._transparentBindings,
      At = this.wanted && this.pipeline ? this.splitIndex(Rt) : -1,
      bt = tt._colorAttachment,
      Ut = bt.resolveTarget;
    At >= 0 && (bt.resolveTarget = void 0, Ke(tt, !0));
    let Gt = Lt.beginRenderPass(tt._renderPassDescriptor);
    Gt.setBindGroup(0, tt._sceneBG);
    let et = this.drawList(Gt, pt, tt._opaqueBindings, 0, tt._opaqueBindings.length);
    if (et += this.drawList(Gt, pt, tt._directBindings, 0, tt._directBindings.length), et += this.drawList(Gt, pt, Rt, 0, At >= 0 ? At : Rt.length), Gt.end(), At < 0) return et;
    Ke(tt);
    const kt = tt._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: mt,
        stencilLoadOp: Tt
      } = kt,
      Ot = bt.loadOp;
    bt.resolveTarget = Ut;
    try {
      this.copyDepth(Lt, tt), bt.loadOp = "load", kt.depthLoadOp = "load", Tt && (kt.stencilLoadOp = "load"), Gt = Lt.beginRenderPass(tt._renderPassDescriptor), Gt.setBindGroup(0, tt._sceneBG), et += this.drawList(Gt, pt, Rt, At, Rt.length), Gt.end()
    } finally {
      bt.loadOp = Ot, kt.depthLoadOp = mt, kt.stencilLoadOp = Tt
    }
    return et
  }
  splitIndex(tt) {
    for (let pt = 0; pt < tt.length; pt++)
      if (tt[pt].renderable === this.splitBefore) return pt;
    return -1
  }
  drawList(tt, pt, ht, Lt, Rt) {
    let At = null,
      bt = 0;
    for (let Ut = Lt; Ut < Rt; Ut++) {
      const Lt = ht[Ut],
        Rt = Lt.renderable.mesh;
      Rt && !1 === Rt.visible || (Lt.pipeline !== At && (tt.setPipeline(Lt.pipeline), At = Lt.pipeline), bt += Lt.draw(tt, pt))
    }
    return bt
  }
  copyDepth(tt, pt) {
    var ht, Lt;
    const Rt = (null !== (ht = pt._config.depth) && void 0 !== ht ? ht : pt._config.rt)._depthTexture,
      At = (null === (Lt = this.copy) || void 0 === Lt ? void 0 : Lt.source) === Rt ? this.copy : this.remakeCopy(Rt),
      bt = tt.beginRenderPass(At.pass);
    bt.setPipeline(this.pipeline), bt.setBindGroup(0, At.bindGroup), bt.draw(3), bt.end()
  }
  remakeCopy(tt) {
    var pt, ht;
    this.retired = null !== (pt = null === (ht = this.copy) || void 0 === ht ? void 0 : ht.texture) && void 0 !== pt ? pt : null;
    const Lt = this.device.createTexture({
        label: "scene-depth",
        size: [tt.width, tt.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Rt = Lt.createView(),
      At = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: tt.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      bt = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: Rt,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: tt,
      texture: Lt,
      view: Rt,
      bindGroup: At,
      pass: bt
    }, this.copy
  }
}
const Ve = "rgba8unorm";

function ce(tt) {
  return tt ? 15 : 1
}
class ze {
  constructor(tt, pt, ht, Lt) {
    this.device = tt, this.terrain = Lt, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = pt._targetSignature._sampleCount > 1, this.cameraBuffer = tt.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = tt.createBindGroupLayout({
      label: "sun-shadow-mask",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 2,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "float"
        }
      }]
    });
    const Rt = tt.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = tt.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: Rt,
      entries: []
    });
    const At = tt.createShaderModule({
      label: "sun-shadow-mask",
      code: (bt = this.edge, `${(0,gp.N)()}${NL({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${bt?lL:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${ce(bt)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${bt?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var bt;
    tt.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: tt.createPipelineLayout({
        bindGroupLayouts: [this.layout, Rt, Rt, dU(tt, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: At,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: At,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((tt => {
      this.pipeline = tt, this.building = !1
    }), (tt => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", tt)
    }));
    const Ut = pt._executeWithTransmission;
    pt._executeWithTransmission = tt => this.execute(pt, ht, (() => Ut ? Ut(tt) : function(tt, pt) {
      const ht = Bp(pt).beginRenderPass(tt._renderPassDescriptor);
      ht.setBindGroup(0, tt._sceneBG);
      let Lt = ae(ht, pt, tt._opaqueBindings);
      return Lt += ae(ht, pt, tt._directBindings), Lt += ae(ht, pt, tt._transparentBindings), ht.end(), Lt
    }(pt, ht)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var tt, pt;
    return null !== (tt = null === (pt = this.targets) || void 0 === pt ? void 0 : pt.maskView) && void 0 !== tt ? tt : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(tt) {
    ! function(tt, pt) {
      const ht = tt.worldMatrix,
        Lt = tt.projectionMatrix,
        Rt = 1 / Lt[0],
        At = 1 / Lt[5],
        bt = tt.far * tt.near / (tt.far - tt.near);
      pt[0] = tt.eye[0], pt[1] = tt.eye[1], pt[2] = tt.eye[2], pt[3] = 2 ** -23 / bt, pt[4] = ht[0] * Rt, pt[5] = ht[1] * Rt, pt[6] = ht[2] * Rt, pt[7] = bt, pt[8] = ht[4] * At, pt[9] = ht[5] * At, pt[10] = ht[6] * At, pt[11] = tt.near / (tt.far - tt.near), pt[12] = ht[8], pt[13] = ht[9], pt[14] = ht[10], pt[15] = 0
    }(tt, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(tt, pt, ht) {
    if (this.retire(), !this.terrain.readsMask) return ht();
    const Lt = this.targetsFor(tt),
      Rt = Bp(pt),
      At = tt._renderPassDescriptor.depthStencilAttachment;
    this.edge || (Lt.prepass.depthStencilAttachment.view = At.view);
    const bt = this.terrain.drawPrepass(Rt, Lt.prepass, tt._sceneBG);
    if (0 === bt) return ht();
    if (this.trace(Rt, Lt), this.edge) return bt + 1 + ht();
    const {
      depthLoadOp: Ut,
      stencilLoadOp: Gt
    } = At;
    At.depthLoadOp = "load", Gt && (At.stencilLoadOp = "load");
    try {
      return bt + 1 + ht()
    } finally {
      At.depthLoadOp = Ut, At.stencilLoadOp = Gt
    }
  }
  trace(tt, pt) {
    const ht = this.terrain.sunShadowGroup(),
      Lt = tt.beginRenderPass(pt.trace);
    this.pipeline && ht && (Lt.setPipeline(this.pipeline), Lt.setBindGroup(0, pt.bindGroup), Lt.setBindGroup(1, this.empty), Lt.setBindGroup(2, this.empty), Lt.setBindGroup(3, ht), Lt.draw(3)), Lt.end()
  }
  retire() {
    const tt = this.retired;
    var pt;
    tt && (tt.mask.destroy(), tt.normals.destroy(), null === (pt = tt.depth) || void 0 === pt || pt.destroy(), this.retired = null)
  }
  targetsFor(tt) {
    var pt, ht;
    const Lt = (null !== (pt = tt._config.depth) && void 0 !== pt ? pt : tt._config.rt)._depthTexture;
    return (null === (ht = this.targets) || void 0 === ht ? void 0 : ht.source) === Lt ? this.targets : this.remake(tt, Lt)
  }
  remake(tt, pt) {
    var ht;
    this.retired = this.targets;
    const Lt = [pt.width, pt.height],
      Rt = this.device.createTexture({
        label: "sun-shadow-mask",
        size: Lt,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      At = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: Lt,
        format: Ve,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      bt = null !== (ht = tt._targetSignature._depthStencilFormat) && void 0 !== ht ? ht : pt.format,
      Ut = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: Lt,
        format: bt,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      Gt = tt._renderPassDescriptor.depthStencilAttachment,
      et = bt.includes("stencil"),
      kt = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: At.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: Ut ? Ut.createView() : Gt.view,
          depthClearValue: Gt.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...et ? {
            stencilClearValue: Gt.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      mt = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== Ut && void 0 !== Ut ? Ut : pt).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: At.createView()
        }]
      }),
      Tt = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: Rt.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [ce(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: pt,
      mask: Rt,
      maskView: Rt.createView(),
      normals: At,
      depth: Ut,
      bindGroup: mt,
      prepass: kt,
      trace: Tt
    }, this.targets
  }
}

function ae(tt, pt, ht) {
  let Lt = null,
    Rt = 0;
  for (const At of ht) {
    const ht = At.renderable.mesh;
    ht && !1 === ht.visible || (At.pipeline !== Lt && (tt.setPipeline(At.pipeline), Lt = At.pipeline), Rt += At.draw(tt, pt))
  }
  return Rt
}
const Ee = 6e4,
  Se = {
    status: "ok"
  },
  Je = {
    status: "skipped"
  };
async function tk(tt, pt) {
  const {
    isCancelled: ht
  } = tt;
  if (ht()) return {
    status: "pA"
  };
  const {
    target: Lt
  } = pt;
  if (!Lt) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const Rt = [],
    At = Promise.all(Array.from(new Set(tt.materials), (async ht => {
      Rt.push(await async function(tt, pt, ht, Lt) {
        const Rt = {
          lighting: tt.lighting,
          dirLightCount: Math.min(tt.dirLightCount, 4),
          Dr: tt.runtime
        };
        try {
          const At = pt.material(Lt);
          return At && iR(pt.programKey(At, !1, Rt)) ? (await At.ready, tt.isCancelled() ? Se : At.bindGroupLayout ? await async function(tt, pt, ht, Lt) {
            const {
              device: Rt
            } = tt;
            let At, bt;
            Rt.pushErrorScope("validation");
            try {
              At = tt.pipelineBuild(pt, ht, Lt)
            } finally {
              bt = Rt.popErrorScope().catch((() => null))
            }
            const [Ut, Gt] = await Promise.all([bt, At.built.then((() => null), (tt => null !== tt && void 0 !== tt ? tt : new Error("pipeline failed")))]);
            if (!Ut && !Gt) return Se;
            const et = await pk(At.module),
              kt = et.length > 0 ? et.map((tt => `${At.name} ${tt.lineNum}:${tt.linePos}: ${tt.message}`)).join("\n") : `${At.name}: ${hk(null!==Gt&&void 0!==Gt?Gt:Ut)}`;
            return {
              status: "failed",
              material: pt.model.name,
              message: kt
            }
          }(pt, At, pt.programKey(At, "none" !== At.texture, Rt), ht): (console.warn(`Shader pack: skipped the compile check for "${Lt.name}", whose textures failed to load`), Je)) : Se
        } catch (At) {
          return {
            status: "failed",
            material: Lt.name,
            message: hk(At)
          }
        }
      }(tt, pt, Lt, ht))
    }))),
    bt = function(tt, pt) {
      let ht, Lt, Rt = !1;
      const At = new Promise((At => {
        var bt;
        ht = setTimeout((() => {
          At("timeout")
        }), null !== (bt = pt.timeoutMs) && void 0 !== bt ? bt : Ee), Lt = setInterval((() => {
          pt.isCancelled() && At("pA")
        }), 50), tt.lost.then((() => {
          Rt = !0, At("lost")
        }))
      }));
      return {
        signal: At,
        lost: () => Rt,
        dispose: () => {
          clearTimeout(ht), clearInterval(Lt)
        }
      }
    }(pt.device, tt);
  let Ut;
  try {
    Ut = await Promise.race([At.then((() => "done")), bt.signal])
  } finally {
    bt.dispose()
  }
  if ("pA" === Ut || ht()) return {
    status: "pA"
  };
  const Gt = Rt.find((tt => "failed" === tt.status));
  return Gt && "lost" !== Ut && !bt.lost() && await new Promise((tt => {
    setTimeout(tt, 0)
  })), "lost" === Ut || bt.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : Gt ? {
    status: "failed",
    failure: {
      material: Gt.material,
      message: Gt.message
    }
  } : "timeout" === Ut ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(et=tt.timeoutMs)&&void 0!==et?et:Ee)/1e3} s`), {
    status: "skipped"
  }) : Rt.some((tt => "skipped" === tt.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var et
}
async function pk(tt) {
  if (!tt) return [];
  try {
    return (await tt.getCompilationInfo()).messages.filter((tt => "error" === tt.type))
  } catch {
    return []
  }
}

function hk(tt) {
  var pt;
  return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.message) && void 0 !== pt ? pt : String(tt)
}

function Lk(tt, pt, ht, Lt, Rt) {
  iR(pt) ? pk(Lt).then((pt => {
    const [Lt] = pt;
    mp(tt, "terrain", ht, Rt, Lt ? `${Lt.lineNum}:${Lt.linePos} error: ${Lt.message}` : null)
  })) : mp(tt, "terrain", ht, Rt)
}
var Rk = ht(41607),
  Ak = ht(41621),
  bk = ht(41635),
  Uk = ht(5297);

function Gk(tt, pt, ht, Lt, Rt) {
  const At = Math.hypot(ht[0], ht[1], ht[2]);
  if (!(At > 0)) return;
  const bt = [ht[0] / At, ht[1] / At, ht[2] / At],
    Ut = [Math.floor(pt[0]), Math.floor(pt[1]), Math.floor(pt[2])],
    Gt = [0, 0, 0],
    et = [1 / 0, 1 / 0, 1 / 0],
    kt = [1 / 0, 1 / 0, 1 / 0];
  for (let Ot = 0; Ot < 3; Ot++) bt[Ot] > 0 ? (Gt[Ot] = 1, et[Ot] = (Ut[Ot] + 1 - pt[Ot]) / bt[Ot], kt[Ot] = 1 / bt[Ot]) : bt[Ot] < 0 && (Gt[Ot] = -1, et[Ot] = (Ut[Ot] - pt[Ot]) / bt[Ot], kt[Ot] = -1 / bt[Ot]);
  const {
    Bm: mt
  } = tt;
  let Tt = tt.stt(Ut[0], Ut[1], Ut[2]);
  for (;;) {
    const pt = et[0] < et[1] ? et[0] < et[2] ? 0 : 2 : et[1] < et[2] ? 1 : 2;
    if (et[pt] > Lt) return;
    const ht = Gt[pt] > 0 ? Ut[pt] + 1 : Ut[pt];
    Ut[pt] += Gt[pt], et[pt] += kt[pt];
    const At = tt.stt(Ut[0], Ut[1], Ut[2]),
      bt = At !== Tt && !(tt.opaque[Tt] && tt.opaque[At]);
    if (bt) {
      const Lt = [Ut[0], Ut[1], Ut[2]];
      Lt[pt] = ht;
      const At = Math.floor(Lt[0] / mt),
        bt = Math.floor(Lt[1] / mt),
        Gt = Math.floor(Lt[2] / mt);
      !tt.isDrawn(At, bt, Gt) && tt.hasParts(At, bt, Gt) && Rt.add(`${At},${bt},${Gt}`)
    }
    if (bt && tt.occluders[At]) return;
    Tt = At
  }
}

function ek(tt, pt) {
  return tt.group - pt.group || tt.nearest - pt.nearest
}
class kk {
  constructor(tt, pt) {
    this.device = tt, this.FY = pt, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var tt;
    const pt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.next++;
    if (8 * pt >= this.data.length) {
      const tt = new Float32Array(2 * this.data.length);
      tt.set(this.data), this.data = tt, this.words = new Uint32Array(tt.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.FY()
    }
    return pt
  }
  release(tt) {
    this.free.push(tt)
  }
  set(tt, pt, ht, Lt, Rt) {
    const At = 8 * tt + jR;
    this.data[At] = pt, this.data[At + 1] = ht, this.data[At + 2] = Lt, this.setVisibility(tt, Rt)
  }
  setVisibility(tt, pt) {
    this.data[8 * tt + lR] = pt, this.markDirty(tt, tt)
  }
  setFaces(tt, pt, ht) {
    const Lt = 8 * tt;
    this.words[Lt + XR] = pt, this.words[Lt + sR] = ht, this.markDirty(tt, tt)
  }
  markDirty(tt, pt) {
    this.dirtyMin = Math.min(this.dirtyMin, tt), this.dirtyMax = Math.max(this.dirtyMax, pt)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const mk = CR,
  Tk = !0;
const Ok = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: mk.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  rk = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class fk {
  constructor(tt) {
    this.device = tt, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(oR), this.dirLightUniforms = this.frameUniforms.subarray(qR.dirLights, qR.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Wp.c)(), this.faceGroups = !0, this.visibilityGraph = Tk, this.visCull = Tk, this.visCheck = !1, this.visCullMinDistance = bk.i, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Ik, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.Dr = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new xe(tt, ((tt, pt) => this.recordsGroup(tt, pt))), this.slots = new kk(tt, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = Dp(tt), this.frameLayout = tt.createBindGroupLayout({
      label: "terrain-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }, {
        binding: 2,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }, {
        binding: 3,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }]
    }), this.frameBuffer = tt.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = tt.createSampler({
      label: "terrain",
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    }), this.opaqueRenderable = {
      order: 100,
      isTransparent: !1,
      _direct: !0,
      bind: (tt, pt) => this.createBinding(this.opaqueRenderable, pt, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (tt, pt) => this.createBinding(this.transparentRenderable, pt, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(tt, pt) {
    this.sceneDepth = new He(this.device, this.transparentRenderable, tt, pt)
  }
  createFrameBindGroup() {
    let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return this.device.createBindGroup({
      label: "terrain-frame",
      layout: this.frameLayout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.frameBuffer
        }
      }, {
        binding: 1,
        resource: {
          buffer: this.slots.buffer
        }
      }, {
        binding: 2,
        resource: {
          buffer: null !== tt && void 0 !== tt ? tt : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== pt && void 0 !== pt ? pt : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(tt, pt) {
    const ht = null !== pt && void 0 !== pt ? pt : tt;
    let Lt = this.recordsGroups.get(ht);
    return Lt || (Lt = this.createFrameBindGroup(tt, pt), this.recordsGroups.set(ht, Lt)), Lt
  }
  setChunkMesh(tt, pt, ht) {
    var Lt;
    let Rt = this.chunks.get(tt);
    Rt ? (this.dropPending(Rt), this.remeshOwed.delete(Rt)) : (Rt = {
      mesh: tt,
      slot: this.slots.allocate(),
      origin: [ht[0], ht[1], ht[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: tt.visibility,
      LO: 0,
      faceGroups: null,
      planePX: 0,
      planeNX: 0,
      planePY: 0,
      planeNY: 0,
      planePZ: 0,
      planeNZ: 0,
      faceMask: -1,
      faceEpoch: -1,
      rangeCount: 1,
      first0: 0,
      count0: 0,
      first1: 0,
      count1: 0,
      ci: NaN,
      cj: NaN,
      ck: NaN,
      key: NaN
    }, this.chunks.set(tt, Rt), this.writeSlot(Rt));
    const At = (0, Pe.f)(pt),
      bt = {
        material: tt.material ? this.materialFor(tt.material) : null,
        packed: !!pt.packedVertices,
        vertexCount: At,
        faceCount: At / 4,
        faceGroups: null !== (Lt = pt.faceGroups) && void 0 !== Lt ? Lt : null
      };
    if (0 === bt.faceCount) return this.geometry.release(Rt), void this.setShape(Rt, bt);
    const Ut = this.geometry.replace(Rt, pt, bt.faceCount, At, this.lighting);
    if ("tooBig" === Ut) return this.setShape(Rt, bt), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Rt.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === Ut ? (Rt.pendingLosses = 0, this.setShape(Rt, bt), this.setFaces(Rt)) : this.pending.set(Rt, {
      ...bt,
      slot: Rt.slot,
      vertices: Ut,
      lit: !1
    }), pt.jr && this.setChunkMeshLight(tt, pt.jr)
  }
  setChunkMeshLight(tt, pt) {
    const ht = this.chunks.get(tt);
    var Lt;
    ht && this.geometry.setLight(null !== (Lt = this.pending.get(ht)) && void 0 !== Lt ? Lt : ht, pt)
  }
  setShape(tt, pt) {
    tt.material = pt.material, tt.packed = pt.packed, tt.vertexCount = pt.vertexCount, tt.faceCount = pt.faceCount;
    const {
      faceGroups: ht
    } = pt;
    if (tt.faceGroups = ht, ht) {
      const pt = Rk.j;
      tt.planePX = ht[pt], tt.planeNX = ht[pt + 1], tt.planePY = ht[pt + 2], tt.planeNY = ht[pt + 3], tt.planePZ = ht[pt + 4], tt.planeNZ = ht[pt + 5]
    }
    this.drawWhole(tt)
  }
  setFaces(tt) {
    tt.packed && this.slots.setFaces(tt.slot, tt.vertices.start + tt.faceCount, tt.faceCount)
  }
  dropPending(tt) {
    const pt = this.pending.get(tt);
    pt && (this.geometry.release(pt), this.pending.delete(tt))
  }
  settlePending(tt, pt) {
    const ht = pt.vertices,
      {
        page: Lt
      } = ht;
    Lt.lost(ht) ? (this.dropPending(tt), this.remeshOwed.add(tt)) : Lt.draws(ht, this.lighting) ? (tt.pendingLosses = 0, this.geometry.release(tt), this.pending.delete(tt), this.setShape(tt, pt), tt.vertices = ht, tt.lit = pt.lit, this.setFaces(tt)) : this.lighting && !pt.lit && this.geometry.lightFullSky([pt], pt.vertexCount)
  }
  drawStats() {
    let tt = this.transparent.length;
    for (const pt of this.opaqueBatches) tt += pt.meshes.length;
    return {
      drawn: tt,
      loaded: this.chunks.size,
      triangles: this.submittedTriangles,
      visCulled: this.visCulledParts,
      visCulledTriangles: this.visCulledTriangles,
      visViolations: this.visViolations,
      visSweeps: this.visSweeps,
      visPassable: this.visPassable.size
    }
  }
  get pipelinesCompiling() {
    return this.compiling
  }
  get buffersAwaitingVerdict() {
    return this.geometry.buffersAwaitingVerdict
  }
  removeChunkMesh(tt) {
    const pt = this.chunks.get(tt);
    pt && (this.dropPending(pt), this.remeshOwed.delete(pt), this.geometry.release(pt), this.slots.release(pt.slot), this.chunks.delete(tt))
  }
  remeshLost(tt, pt) {
    this.geometry.release(pt), this.remesh(tt, pt, pt.lostRemeshes++)
  }
  remesh(tt, pt, ht) {
    pt.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** ht);
    const Lt = tt.Zm,
      [Rt, At, bt] = Lt.Pbt(pt.origin[0], pt.origin[1], pt.origin[2]),
      Ut = Lt.gf.Ff(Rt, At, bt);
    Ut && (Ut.uf = !0, Ut.Zf = !0, Lt.Pf(Ut, !1))
  }
  chooseFaceRanges(tt, pt, ht) {
    const Lt = this.faceRanges;
    tt.faceMask = ht, tt.rangeCount = (0, Ak.m)(pt, ht, Lt), tt.first0 = Lt[0], tt.count0 = Lt[1], tt.first1 = Lt[2], tt.count1 = Lt[3]
  }
  drawWhole(tt) {
    tt.faceMask = -1, tt.faceEpoch = -1, tt.rangeCount = 1, tt.first0 = 0, tt.count0 = tt.faceCount
  }
  writeSlot(tt) {
    const [pt, ht, Lt] = this.originOffset;
    this.slots.set(tt.slot, tt.origin[0] - pt, tt.origin[1] - ht, tt.origin[2] - Lt, tt.visibility)
  }
  materialFor(tt) {
    const pt = this.materials.get(tt);
    if (pt) return pt;
    const ht = Fe(tt);
    if (!ht) return this.warnOnce(`material:${tt.name}`, `Lite terrain cannot draw material "${tt.name}"; its chunks are skipped.`), null;
    const {
      model: Lt,
      atlas: Rt,
      texture: At,
      animated: bt,
      uniformData: Ut
    } = ht, Gt = {
      id: this.materials.size,
      model: Lt,
      texture: At,
      animated: bt,
      uniformData: Ut,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${tt.name}`,
        size: Ut.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: ht.liquid,
      customRenderMat: ht.customRenderMat,
      atlasCount: 0,
      kht: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(tt, Gt), this.device.queue.writeBuffer(Gt.uniformBuffer, 0, Ut), Gt.ready = this.createMaterialBindGroup(Gt, Rt).catch((pt => {
      console.error(`Lite terrain failed to load the textures of material "${tt.name}"`, pt)
    })), Gt
  }
  materialLayout(tt) {
    const pt = function(tt) {
        const pt = ["uniforms"];
        if ("atlas" === tt.texture) {
          tt.animated && pt.push("animData"), pt.push("sampler");
          for (let ht = 0; ht < tt.atlasCount; ht++) pt.push("textureArray")
        } else "single" === tt.texture && pt.push("sampler", "texture");
        return pt
      }(tt),
      ht = pt.join(",");
    let Lt = this.materialLayouts.get(ht);
    if (!Lt) {
      const tt = GPUShaderStage.FRAGMENT;
      Lt = this.device.createBindGroupLayout({
        label: `terrain-material-${ht}`,
        entries: pt.map(((pt, ht) => {
          switch (pt) {
            case "uniforms":
              return {
                binding: ht, visibility: GPUShaderStage.VERTEX | tt, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: ht, visibility: GPUShaderStage.VERTEX | tt, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: ht, visibility: tt, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: ht, visibility: tt, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: ht, visibility: tt, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(ht, Lt)
    }
    return Lt
  }
  async createMaterialBindGroup(tt, pt) {
    const ht = [{
      buffer: tt.uniformBuffer
    }];
    if (pt) {
      const Lt = await hp(this.device, pt.sources);
      tt.atlasCount = Lt.length, tt.kht = Lt[0].layerWidth, tt.atlasLayers = Lt[0].layers, pt.animDataPerTex && ht.push({
        buffer: ct(this.device, Float32Array.from(pt.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), ht.push(this.sampler);
      for (const tt of Lt) ht.push(tt.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === tt.texture) {
      const {
        url: pt
      } = tt.model.diffuseTexture.source, {
        pixels: Lt,
        width: Rt,
        height: At
      } = await pp(pt);
      ht.push(this.sampler), ht.push(Et(this.device, Lt, Rt, At, 1, `terrain-${pt}`).createView({
        dimension: "2d"
      }))
    }
    const Lt = this.materialLayout(this.programKey(tt, !1));
    tt.bindGroupLayout = Lt, tt.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${tt.model.name}`,
      layout: Lt,
      entries: ht.map(((tt, pt) => ({
        binding: pt,
        resource: tt
      })))
    })
  }
  programKey(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const Lt = ht ? ht.lighting : this.lighting,
      Rt = ht ? ht.Dr : this.Dr,
      At = {
        texture: tt.texture,
        atlasCount: tt.atlasCount,
        kht: tt.kht,
        atlasLayers: tt.atlasLayers,
        animated: tt.animated,
        alphaTest: tt.model.transparencyMode === Mt.l.alphaTest,
        lighting: Lt,
        dirLightCount: ht ? ht.dirLightCount : this.dirLightCount,
        packed: pt
      };
    if (!Rt) return At;
    const bt = this.shaderPackFields(tt, Rt),
      Ut = "atlas" === tt.texture && tt.model.transparencyMode === Mt.l.opaque && mR(bt.packVariant);
    return {
      ...At,
      ...bt,
      alphaTest: At.alphaTest || Ut
    }
  }
  shaderPackFields(tt, pt) {
    const ht = this.packVariant(tt, pt);
    return void 0 === ht ? eR : {
      packVariant: ht,
      liquid: tt.liquid
    }
  }
  packVariant(tt, pt) {
    return tt.customRenderMat ? void 0 : function(tt, pt) {
      const ht = tt ? tt.defineFor(pt ? "liquid" : "terrain") : 0;
      return 0 === ht ? void 0 : ht
    }(pt, tt.liquid)
  }
  isBlended(tt) {
    return tt.model.transparencyMode === Mt.l.alphaBlend
  }
  shaderModule(tt, pt) {
    let ht = this.modules.get(tt);
    return ht || (ht = this.device.createShaderModule({
      label: pt,
      code: tt
    }), this.modules.set(tt, ht)), ht
  }
  pipelineFor(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!tt.bindGroupLayout) return null;
    if (!Lt) return this.pipelineOf(tt, pt, ht);
    const Rt = this.pipelineIdNow(tt, pt, !0, ht),
      At = this.pipelines.get(Rt);
    if (At) return At;
    const bt = this.pipelineOf(tt, pt, ht);
    return bt && void 0 === At && this.startPipeline(Rt, tt, {
      ...this.programKey(tt, pt),
      resting: Lt
    }, ht), bt
  }
  pipelineOf(tt, pt, ht) {
    const Lt = this.pipelineIdNow(tt, pt, !1, ht),
      Rt = this.pipelines.get(Lt);
    return void 0 !== Rt ? Rt : (this.startPipeline(Lt, tt, this.programKey(tt, pt), ht), null)
  }
  pipelineIdNow(tt, pt, ht, Lt) {
    const {
      lighting: Rt,
      dirLightCount: At
    } = this, {
      transparencyMode: bt,
      backFaceCulling: Ut
    } = tt.model, Gt = this.packVariant(tt, this.Dr), et = (pt ? 2 : 0) + (ht ? 1 : 0), kt = tt.pipelineIds[et];
    if (null !== kt && kt.lighting === Rt && kt.dirLightCount === At && kt.packVariant === Gt && kt.transparencyMode === bt && kt.cull === Ut && kt.atlasCount === tt.atlasCount && kt.kht === tt.kht && kt.atlasLayers === tt.atlasLayers && kt.colorFormat === Lt._colorFormat && kt.depthStencilFormat === Lt._depthStencilFormat && kt.sampleCount === Lt._sampleCount) return kt.id;
    const mt = this.programKey(tt, pt),
      Tt = this.pipelineId(tt, ht ? {
        ...mt,
        resting: ht
      } : mt, Lt);
    return tt.pipelineIds[et] = {
      id: Tt,
      lighting: Rt,
      dirLightCount: At,
      packVariant: Gt,
      transparencyMode: bt,
      cull: Ut,
      atlasCount: tt.atlasCount,
      kht: tt.kht,
      atlasLayers: tt.atlasLayers,
      colorFormat: Lt._colorFormat,
      depthStencilFormat: Lt._depthStencilFormat,
      sampleCount: Lt._sampleCount
    }, Tt
  }
  pipelineId(tt, pt, ht) {
    return Kk(pt, this.isBlended(tt), tt.model.backFaceCulling, ht)
  }
  pipelineBuild(tt, pt, ht) {
    var Lt;
    const Rt = this.pipelineId(tt, pt, ht);
    return null !== (Lt = this.builds.get(Rt)) && void 0 !== Lt ? Lt : this.startPipeline(Rt, tt, pt, ht)
  }
  startPipeline(tt, pt, ht, Lt) {
    var Rt;
    this.pipelines.set(tt, null);
    const At = FR(ht),
      bt = this.isBlended(pt),
      Ut = this.shadowMask && Lt._depthStencilFormat ? function(tt, pt, ht, Lt) {
        if (void 0 === tt.packVariant || tt.liquid || pt) return "none";
        const Rt = (0, Fp.d)(tt.packVariant);
        return null === Rt || void 0 === Rt || !Rt.sunShadow || !ZL(Rt, ht) || Rt.discards || tt.alphaTest && mR(tt.packVariant) ? "none" : Lt ? "edge" : "plain"
      }(ht, bt, !!this.sunShadow, Lt._sampleCount > 1) : "none";
    let Gt;
    try {
      Gt = nR(ht, !!this.sunShadow, Ut)
    } catch (Kt) {
      if (!iR(ht)) throw Kt;
      return this.failedPackBuild(tt, ht, At, Kt)
    }
    const et = this.shaderModule(Gt, At),
      kt = [];
    ht.packed || (kt.push(function(tt, pt) {
      const ht = [{
        shaderLocation: mk.position,
        offset: lh.i.Mh,
        format: "float32x3"
      }, {
        shaderLocation: mk.normal,
        offset: lh.i.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: mk.color,
        offset: lh.i.colorOffset,
        format: "unorm8x4"
      }];
      return tt && ht.push({
        shaderLocation: mk.uv,
        offset: lh.i.uvOffset,
        format: "float32x2"
      }), pt && ht.push({
        shaderLocation: mk.blockFlagWords,
        offset: lh.i.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: lh.i.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: ht
      }
    }("none" !== ht.texture, iR(ht))), ht.lighting && kt.push(Ok));
    const mt = pt.model.backFaceCulling,
      Tt = {
        label: At,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, pt.bindGroupLayout, ...nU(this.device, ht, !!this.sunShadow, "none" !== Ut)]
        }),
        vertex: {
          module: et,
          entryPoint: "mainVertex",
          buffers: kt
        },
        fragment: op({
          module: et,
          entryPoint: "mainFragment"
        }, Lt, bt ? rk : null),
        depthStencil: Lt._depthStencilFormat ? {
          format: Lt._depthStencilFormat,
          depthCompare: null !== (Rt = Lt._depthCompare) && void 0 !== Rt ? Rt : Mp,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: Lt._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: mt ? "back" : "none"
        }
      },
      Ot = ht.resting ? 0 : 1;
    this.compiling += Ot;
    const rt = "none" === Ut ? this.device.createRenderPipelineAsync(Tt) : this.startMaskPipelines(et, Tt, "edge" === Ut);
    rt.then((pt => {
      this.compiling -= Ot, this.pipelines.set(tt, pt)
    }), (tt => {
      this.compiling -= Ot, console.error(`Lite terrain pipeline ${At} failed`, tt), Lk(this.device, ht, At, et, tt)
    }));
    const ft = {
      name: At,
      module: et,
      built: rt
    };
    return this.builds.set(tt, ft), ft
  }
  startMaskPipelines(tt, pt, ht) {
    const Lt = pt.depthStencil,
      Rt = this.device.createRenderPipelineAsync(ht ? pt : {
        ...pt,
        depthStencil: {
          ...Lt,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      At = this.device.createRenderPipelineAsync({
        ...pt,
        label: `${pt.label}-prepass`,
        fragment: {
          module: tt,
          entryPoint: "prepassFragment",
          targets: [{
            format: Ve
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([Rt, At]).then((tt => {
      let [pt, ht] = tt;
      return this.prepassOf.set(pt, ht), this.maskPipelines++, pt
    }))
  }
  failedPackBuild(tt, pt, ht, Lt) {
    console.error(`Lite terrain pipeline ${ht} failed`, Lt), Lk(this.device, pt, ht, null, Lt);
    const Rt = Promise.reject(Lt);
    Rt.catch((() => {}));
    const At = {
      name: ht,
      module: null,
      built: Rt
    };
    return this.builds.set(tt, At), At
  }
  checkShaderPack(tt) {
    return tk(tt, {
      device: this.device,
      target: this.target,
      material: tt => this.materialFor(tt),
      programKey: (tt, pt, ht) => this.programKey(tt, pt, ht),
      pipelineBuild: (tt, pt, ht) => this.pipelineBuild(tt, pt, ht)
    })
  }
  createBinding(tt, pt, ht) {
    return this.target = pt, {
      renderable: tt,
      pipeline: Xp(this.device, pt),
      draw: tt => {
        this.geometry.setDrawing(!0);
        try {
          return ht ? this.drawTransparent(tt, pt) : this.drawOpaque(tt, pt)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(tt, pt) {
    var ht, Lt, Rt, At;
    const {
      FT: bt
    } = tt;
    this.lighting = tt.pK;
    const Ut = (0, oe.z)(pt);
    this.dirLightCount = Math.min(Ut, 4), this.Dr = null !== (ht = bt.Dr) && void 0 !== ht ? ht : null, Ut > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(tt, pt), this.animateMaterials(pt.animTick);
    const Gt = bt.tO,
      et = Gt[0] !== this.originOffset[0] || Gt[1] !== this.originOffset[1] || Gt[2] !== this.originOffset[2];
    et && (this.originOffset[0] = Gt[0], this.originOffset[1] = Gt[1], this.originOffset[2] = Gt[2]);
    const kt = pt.eye;
    this.eye[0] = kt[0], this.eye[1] = kt[1], this.eye[2] = kt[2], this.writeShaderPackInputs();
    const mt = pt.projectionMatrix,
      Tt = 0 === mt[15];
    let Ot = 0;
    (et || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: rt
    } = this;
    sp(this.transparentRenderable._worldCenter, pt, jp), this.resetBatches(Tt), this.transparent.length = 0, this.unlit.length = 0;
    const ft = bt.Zm.Dm,
      Kt = ft / 2 * Math.sqrt(3);
    let it = 0;
    const qt = !!this.Dr && kR(this.Dr.defineFor("liquid"));
    let ot = !1;
    const It = null !== (Lt = null === (Rt = bt.nC) || void 0 === Rt ? void 0 : Rt.visibility) && void 0 !== Lt ? Lt : null,
      Qt = this.visCull && Tt && 0 === this.compiling && null !== It && bt.Zm.ekt[0] >= this.visCullMinDistance ? this.target : null,
      Yt = this.visPassable,
      Bt = this.visCandidates,
      Dt = this.visCandidateBatches;
    Yt.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let Mt = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let Ct = 0;
    const jt = (tt, ht) => {
      if (!ht) return this.transparent.push(tt), void(Ct += 2 * tt.faceCount);
      if (null !== tt.faceGroups && ht.faceCull) {
        if (0 === Ot && (Ot = (0, Ak.c)(mt, pt.renderWidth, pt.renderHeight), Ot !== this.faceFocalPx && (this.faceFocalPx = Ot, rt = ++this.faceEpoch)), tt.faceEpoch !== rt) {
          tt.faceEpoch = rt;
          const pt = Math.sqrt(tt.LO) + Kt,
            ht = (0, Ak.h)(tt.planePX, tt.planeNX, tt.planePY, tt.planeNY, tt.planePZ, tt.planeNZ, this.eye[0] - (tt.origin[0] - this.originOffset[0]), this.eye[1] - (tt.origin[1] - this.originOffset[1]), this.eye[2] - (tt.origin[2] - this.originOffset[2]), (0, Ak.e)(pt, Ot));
          ht !== tt.faceMask && this.chooseFaceRanges(tt, tt.faceGroups, ht)
        }
        if (0 === tt.rangeCount) return
      } else - 1 !== tt.faceMask && this.drawWhole(tt);
      ht.meshes.push(tt), Ct += 2 * ((tt.rangeCount > 0 ? tt.count0 : 0) + (tt.rangeCount > 1 ? tt.count1 : 0))
    };
    for (const [Xt, st] of this.pending) this.settlePending(Xt, st);
    for (const Xt of this.remeshOwed) performance.now() >= Xt.lostRetryAt && (this.remeshOwed.delete(Xt), this.remesh(bt, Xt, Xt.pendingLosses++));
    for (const Xt of this.chunks.values()) {
      et && this.writeSlot(Xt);
      const tt = Xt.mesh.visibility;
      tt !== Xt.visibility && (Xt.visibility = tt, this.slots.setVisibility(Xt.slot, tt));
      const {
        material: ht
      } = Xt;
      this.geometry.lost(Xt) && performance.now() >= Xt.lostRetryAt && this.remeshLost(bt, Xt);
      const Lt = !(null === ht || void 0 === ht || !ht.bindGroup) && this.geometry.backed(Xt),
        Rt = Lt && this.lighting && !Xt.vertices.page.twin;
      if (Qt && (Number.isNaN(Xt.key) && (Xt.ci = Math.floor(Xt.origin[0] / ft), Xt.cj = Math.floor(Xt.origin[1] / ft), Xt.ck = Math.floor(Xt.origin[2] / ft), Xt.key = (0, Uk.g)(Xt.ci, Xt.cj, Xt.ck)), (!Lt || tt < 1 || Rt || !this.batchDraws(ht, Xt.packed, Qt)) && this.visSeeThrough(Xt, Qt) && Yt.add(Xt.key)), !Lt) continue;
      Rt || (Xt.lostRemeshes = 0);
      const At = Xt.origin[0] - this.originOffset[0],
        Ut = Xt.origin[1] - this.originOffset[1],
        Gt = Xt.origin[2] - this.originOffset[2];
      if (!(0, Qe.d)(pt.frustum, At, Ut, Gt, ft)) continue;
      const kt = At + ft / 2 - this.eye[0],
        mt = Ut + ft / 2 - this.eye[1],
        Ot = Gt + ft / 2 - this.eye[2];
      if (Xt.LO = kt * kt + mt * mt + Ot * Ot, this.lighting && !Xt.lit && (it = Math.max(it, Xt.vertexCount), this.unlit.push(Xt)), Rt) continue;
      const rt = this.isBlended(ht) ? null : this.batchFor(ht, Xt.packed, Xt.vertices.page, 1 === tt, Tt);
      Qt ? (Bt[Mt] = Xt, Dt[Mt++] = rt) : jt(Xt, rt)
    }
    const lt = Qt ? this.sweepVisibility(tt, pt, It) : null;
    null === (At = (0, LG.u)(bt)) || void 0 === At || At.update(pt.frustum, this.originOffset, ft, lt);
    for (let Xt = 0; Xt < Mt; Xt++) {
      const tt = Bt[Xt];
      !lt || lt.isDrawn(tt.ci, tt.cj, tt.ck) ? jt(tt, Dt[Xt]) : (this.visCulledParts++, this.visCulledTriangles += 2 * tt.faceCount)
    }
    for (const Xt of this.transparent) ot ||= qt && Xt.material.liquid && !Xt.material.customRenderMat;
    this.submittedTriangles = Ct, lt && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(tt, pt, lt)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(ot) : ot && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && it > 0 && this.geometry.lightFullSky(this.unlit, it);
    for (const Xt of this.opaqueBatches) this.chunkSorter.sort(Xt.meshes, 1) || Xt.meshes.sort(ik);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(qk)
  }
  sweepVisibility(tt, pt, ht) {
    const {
      Zm: Lt
    } = tt.FT, Rt = Lt.Dm, At = this.visPassable, bt = this.eye[0] + this.originOffset[0], Ut = this.eye[1] + this.originOffset[1], Gt = this.eye[2] + this.originOffset[2];
    if (!ht.eyeClear(bt, Ut, Gt, pt.near, pt.projectionMatrix, Lt)) return null;
    const [et, kt] = Lt.ekt, mt = ht.update(bt, Ut, Gt, Rt, et, kt, At);
    return this.visSweeps = ht.sweeps, mt ? ht : null
  }
  visSeeThrough(tt, pt) {
    const {
      material: ht
    } = tt;
    return (!ht || !this.isBlended(ht)) && (tt.mesh.visibility < 1 || !(null !== ht && void 0 !== ht && ht.bindGroup) || tt.faceCount > 0 && (!this.geometry.backed(tt) || this.lighting && !tt.vertices.page.twin) || !this.batchDraws(ht, tt.packed, pt))
  }
  batchDraws(tt, pt, ht) {
    var Lt;
    const Rt = pt ? 2 : 0;
    if (tt === this.visDrawsMaterial && function(tt, pt) {
        return 0 !== (tt & 1 << pt)
      }(this.visDrawsBits, Rt)) return 0 !== (this.visDrawsBits & 2 << Rt);
    let At = null !== (Lt = this.visBatchDraws.get(tt)) && void 0 !== Lt ? Lt : 0;
    if (!(At & 1 << Rt)) {
      At |= 1 << Rt | (!!tt.bindGroupLayout && this.canDraw(tt, pt) && !!this.pipelines.get(this.pipelineIdNow(tt, pt, !1, ht)) ? 2 << Rt : 0), this.visBatchDraws.set(tt, At)
    }
    return this.visDrawsMaterial = tt, this.visDrawsBits = At, 0 !== (At & 2 << Rt)
  }
  runVisCheck(tt, pt, ht) {
    const {
      FT: Lt
    } = tt, {
      Zm: Rt
    } = Lt, At = Rt.Dm, bt = new Set;
    for (const Ot of this.chunks.values()) bt.add(Ot.key);
    const Ut = ub.Matrix.FromArray(pt.viewProjectionMatrix).invert(),
      [Gt, et, kt] = this.originOffset,
      mt = new ub.ar,
      Tt = function(tt, pt, ht, Lt) {
        const Rt = new Set;
        for (let At = 0; At < 27; At++)
          for (let bt = 0; bt < 48; bt++) {
            const Ut = ht((bt + .5) / 48 * 2 - 1, (At + .5) / 27 * 2 - 1);
            Gk(tt, pt, [Ut[0] - pt[0], Ut[1] - pt[1], Ut[2] - pt[2]], Lt, Rt)
          }
        return Rt
      }({
        stt: (tt, pt, ht) => Rt.stt(tt, pt, ht),
        occluders: ht.occluders,
        opaque: ht.opaque,
        Bm: At,
        isDrawn: (tt, pt, Lt) => ht.isDrawn(tt, pt, Lt),
        hasParts: (tt, pt, ht) => bt.has((0, Uk.g)(tt, pt, ht))
      }, [this.eye[0] + Gt, this.eye[1] + et, this.eye[2] + kt], ((tt, pt) => (ub.ar.TransformCoordinatesFromFloatsToRef(tt, pt, .5, Ut, mt), [mt.x + Gt, mt.y + et, mt.z + kt])), (Rt.ekt[0] + 1) * At);
    this.visViolations = Tt.size;
    for (const Ot of Tt) this.warnOnce(`vis:${Ot}`, `Lite terrain cave culling skipped chunk ${Ot}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const tt = this.Dr;
    !tt || 0 === tt.defineFor("terrain") && 0 === tt.defineFor("liquid") || (this.shaderPackInputs ??= new vU(this.device, tt.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(tt, this.eye, this.lighting))
  }
  bindShaderPackInputs(tt, pt, ht) {
    var Lt, Rt, At, bt;
    let Ut = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const Gt = this.packVariant(pt, ht);
    if (void 0 === Gt) return;
    this.shaderPackInputs || (this.shaderPackInputs = new vU(this.device, ht.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ht, this.eye, this.lighting));
    const et = kR(Gt) ? null !== (Lt = null === (Rt = this.sceneDepth) || void 0 === Rt ? void 0 : Rt.view) && void 0 !== Lt ? Lt : this.standIn() : null,
      kt = Ut ? null !== (At = null === (bt = this.shadowMask) || void 0 === bt ? void 0 : bt.view) && void 0 !== At ? At : this.standIn() : null;
    this.shaderPackInputs.bind(tt, et, uU(Gt, !!this.sunShadow), kt, PU(Gt), gU(Gt), FU(Gt))
  }
  standIn() {
    return this.depthStandIn ??= this.device.createTexture({
      label: "scene-depth-stand-in",
      size: [1, 1],
      format: "r32float",
      usage: GPUTextureUsage.TEXTURE_BINDING
    }).createView()
  }
  sunShadowGroup() {
    var tt, pt;
    return null !== (tt = null === (pt = this.shaderPackInputs) || void 0 === pt ? void 0 : pt.bindGroupFor(null, !0)) && void 0 !== tt ? tt : null
  }
  resetBatches(tt) {
    const pt = this.opaqueBatches;
    let ht = 0;
    for (const Lt of pt) Lt.meshes.length > 0 && (Lt.meshes.length = 0, Lt.faceCull = this.batchFaceCull(Lt.material, tt), pt[ht++] = Lt);
    pt.length = ht
  }
  orderBatches() {
    const tt = this.opaqueBatches;
    for (let pt = 0; pt < tt.length; pt++) {
      const ht = tt[pt];
      ht.group = pt;
      for (let Lt = 0; Lt < pt; Lt++) {
        const pt = tt[Lt];
        if (pt.material === ht.material && pt.packed === ht.packed) {
          ht.group = pt.group;
          break
        }
      }
      ht.nearest = ht.meshes.length > 0 ? ht.meshes[0].LO : 1 / 0
    }
    tt.sort(ek)
  }
  batchFor(tt, pt, ht, Lt, Rt) {
    for (const bt of this.opaqueBatches)
      if (bt.material === tt && bt.packed === pt && bt.page === ht && bt.resting === Lt) return bt;
    const At = {
      material: tt,
      packed: pt,
      page: ht,
      resting: Lt,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(tt, Rt)
    };
    return this.opaqueBatches.push(At), At
  }
  batchFaceCull(tt, pt) {
    return !(!pt || !(0, Rk.o)(tt.model)) && (!this.Dr || ! function(tt) {
      var pt;
      return !(null === (pt = (0, Fp.d)(tt)) || void 0 === pt || !pt.movesVertices)
    }(this.packVariant(tt, this.Dr)))
  }
  writeFrameUniforms(tt, pt) {
    const ht = this.frameUniforms,
      Lt = qR;
    if ((0, oe.C)(tt, ht), ht[Lt.fogInfos] = pt.fogEnabled ? pt.fogMode : 0, ht[Lt.fogInfos + 1] = pt.fogStart, ht[Lt.fogInfos + 2] = pt.fogEnd, ht[Lt.fogInfos + 3] = pt.fogDensity, ht.set(pt.fogColour, Lt.fogColour), ht[Lt.outputHeight] = pt.renderHeight, ht.set(pt.ambientColour, Lt.sceneAmbient), (0, oe.t)(pt, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const pt = (0, Pe.j)(tt.Kf, tt.yr, tt.Nr);
      for (let tt = 0; tt < 4; tt++) ht[Lt.aoLevels + tt] = pt[tt] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, ht)
  }
  animateMaterials(tt) {
    const pt = IR.anim;
    for (const ht of this.materials.values()) ht.animated && (ht.uniformData[pt] = tt, this.device.queue.writeBuffer(ht.uniformBuffer, 4 * pt, ht.uniformData, pt, 1))
  }
  canDraw(tt, pt) {
    return !("atlas" === tt.texture && !pt) || (this.warnOnce(`stride:${tt.id}`, `Lite terrain: material "${tt.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(tt, pt) {
    let ht = 0;
    tt.setBindGroup(1, this.frameBindGroup);
    for (const Lt of this.opaqueBatches) {
      if (!Lt.meshes.length || !this.canDraw(Lt.material, Lt.packed)) continue;
      const Rt = this.pipelineFor(Lt.material, Lt.packed, pt, Lt.resting);
      Rt && (tt.setPipeline(Rt), tt.setBindGroup(2, Lt.material.bindGroup), this.Dr && this.bindShaderPackInputs(tt, Lt.material, this.Dr, this.prepassOf.has(Rt)), ht += this.drawBatch(tt, Lt))
    }
    return ht
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(tt, pt, ht) {
    const Lt = this.target,
      Rt = this.Dr;
    if (!Lt || !Rt || 0 === this.maskPipelines) return 0;
    let At = 0,
      bt = null;
    this.geometry.setDrawing(!0);
    try {
      for (const Ut of this.opaqueBatches) {
        if (!Ut.meshes.length || !this.canDraw(Ut.material, Ut.packed)) continue;
        const Gt = this.pipelineFor(Ut.material, Ut.packed, Lt, Ut.resting),
          et = Gt && this.prepassOf.get(Gt);
        et && (bt || (bt = tt.beginRenderPass(pt), bt.setBindGroup(0, ht), bt.setBindGroup(1, this.frameBindGroup)), bt.setPipeline(et), bt.setBindGroup(2, Ut.material.bindGroup), this.bindShaderPackInputs(bt, Ut.material, Rt, !0), At += this.drawBatch(bt, Ut))
      }
    } finally {
      var Ut;
      null === (Ut = bt) || void 0 === Ut || Ut.end(), this.geometry.setDrawing(!1)
    }
    return At
  }
  drawBatch(tt, pt) {
    let ht = 0;
    for (const Lt of pt.meshes) {
      const {
        rangeCount: pt
      } = Lt;
      pt > 0 && (ht += this.geometry.draw(tt, Lt, this.lighting, Lt.first0, Lt.count0), pt > 1 && (ht += this.geometry.draw(tt, Lt, this.lighting, Lt.first1, Lt.count1)))
    }
    return ht
  }
  drawTransparent(tt, pt) {
    let ht = 0,
      Lt = null,
      Rt = null;
    tt.setBindGroup(1, this.frameBindGroup);
    for (const At of this.transparent) {
      const bt = At.material;
      if (!this.canDraw(bt, At.packed)) continue;
      const Ut = this.pipelineFor(bt, At.packed, pt);
      Ut && (Ut !== Lt && (tt.setPipeline(Ut), Lt = Ut, this.Dr && this.bindShaderPackInputs(tt, bt, this.Dr)), bt !== Rt && (tt.setBindGroup(2, bt.bindGroup), Rt = bt), ht += this.geometry.draw(tt, At, this.lighting))
    }
    return ht
  }
}

function Kk(tt, pt, ht, Lt) {
  return `${FR(tt)}|${tt.atlasLayers}|${tt.kht}|${pt}|${ht}|${Lt._colorFormat}|${Lt._depthStencilFormat}|${Lt._sampleCount}`
}

function ik(tt, pt) {
  return tt.LO - pt.LO
}

function qk(tt, pt) {
  return pt.LO - tt.LO
}
class Ik {
  constructor() {
    this.left = []
  }
  sort(tt, pt) {
    for (let ht = 0; ht < tt.length; ht++) {
      const pt = tt[ht].LO;
      if (pt - pt !== 0) return !1
    }
    return this.sortRange(tt, 0, tt.length, pt), !0
  }
  sortRange(tt, pt, ht, Lt) {
    if (ht - pt <= 16) {
      for (let Rt = pt + 1; Rt < ht; Rt++) {
        const ht = tt[Rt],
          At = Lt * ht.LO;
        let bt = Rt - 1;
        for (; bt >= pt && Lt * tt[bt].LO > At; bt--) tt[bt + 1] = tt[bt];
        tt[bt + 1] = ht
      }
      return
    }
    const Rt = pt + ht >>> 1;
    if (this.sortRange(tt, pt, Rt, Lt), this.sortRange(tt, Rt, ht, Lt), Lt * tt[Rt - 1].LO <= Lt * tt[Rt].LO) return;
    const {
      left: At
    } = this, bt = Rt - pt;
    for (let kt = 0; kt < bt; kt++) At[kt] = tt[pt + kt];
    let Ut = 0,
      Gt = Rt,
      et = pt;
    for (; Ut < bt && Gt < ht;) tt[et++] = Lt * tt[Gt].LO < Lt * At[Ut].LO ? tt[Gt++] : At[Ut++];
    for (; Ut < bt;) tt[et++] = At[Ut++]
  }
}
const Qk = Math.ceil(102);

function Yk(tt, pt, ht, Lt) {
  let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pt;
  const At = Math.min(pt, ht),
    bt = new Uint32Array(hL(Lt));
  for (let Ut = 0; Ut < Lt; Ut++) {
    const pt = Math.floor(Ut * At / Lt),
      ht = Math.max(pt + 1, Math.floor((Ut + 1) * At / Lt));
    for (let Gt = 0; Gt < Lt; Gt++) {
      const et = Math.floor(Gt * At / Lt),
        kt = Math.max(et + 1, Math.floor((Gt + 1) * At / Lt));
      let mt = 0;
      for (let Lt = pt; Lt < ht; Lt++)
        for (let pt = et; pt < kt; pt++) tt[Lt * Rt + pt] >= Qk && mt++;
      if (2 * mt >= (ht - pt) * (kt - et)) {
        const tt = Gt + Lt * Ut;
        bt[tt >>> 5] |= 1 << (31 & tt)
      }
    }
  }
  return bt
}

function Bk(tt) {
  return Math.max(1, Math.min(16, tt))
}
class Dk {
  constructor(tt, pt) {
    let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = tt, this.loadTexture = pt, this.warn = ht, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(tt, pt) {
    return (tt.K8 !== this.builtVersion || this.blockCaster.length !== pt) && (this.build(tt, pt), !0)
  }
  build(tt, pt) {
    this.builtVersion = tt.K8;
    const ht = new Uint16Array(pt),
      Lt = new Map;
    for (let Rt = 1; Rt < pt; Rt++) {
      const pt = this.classify(tt, Rt, Lt);
      if (null === pt || pt === Eh) {
        ht[Rt] = null === pt ? 0 : Eh;
        continue
      }
      let At = this.byKey.get(pt.key);
      void 0 === At && (At = this.allocate(pt), this.byKey.set(pt.key, At)), ht[Rt] = At
    }
    this.blockCaster = ht, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(tt, pt) {
    const ht = tt.Dht[pt];
    if ("function" !== typeof ht) return ht;
    try {
      return ht()
    } catch (Lt) {
      return this.warnOnce(`Sun shadows: no caster option for block ${pt}: ${Lt instanceof Error?Lt.message:String(Lt)}`), null
    }
  }
  classify(tt, pt, ht) {
    const Lt = this.option(tt, pt);
    if ("none" === Lt) return null;
    if (Lt && Lt.planes.length > 0) {
      const tt = Lt.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(tt)}`,
        planes: tt
      }
    }
    if (tt.gO[pt]) return null;
    const Rt = tt.FO[pt] ? tt.ptt(pt) : null;
    if (Rt && Rt.length >= 6) {
      const tt = function(tt) {
        const pt = new Uint32Array(16);
        for (let ht = 0; ht + 6 <= tt.length; ht += 6) {
          const Lt = [0, 1, 2].map((pt => Math.max(0, Math.ceil(8 * tt[ht + pt] - .5)))),
            Rt = [0, 1, 2].map((pt => Math.min(7, Math.floor(8 * tt[ht + pt + 3] - .5))));
          for (let tt = Lt[2]; tt <= Rt[2]; tt++)
            for (let ht = Lt[1]; ht <= Rt[1]; ht++)
              for (let At = Lt[0]; At <= Rt[0]; At++) {
                const Lt = At + 8 * (ht + 8 * tt);
                pt[Lt >>> 5] |= 1 << (31 & Lt)
              }
        }
        return pt
      }(Rt);
      return function(tt) {
        return tt.every((tt => 4294967295 === tt))
      }(tt) ? Eh : tt.every((tt => 0 === tt)) ? null : {
        kind: "shape",
        key: `shape:${tt.join(",")}`,
        mask: tt
      }
    }
    if (tt.Uy[pt] || !tt.qf[pt]) return null;
    const At = [0, 1, 2, 3, 4, 5].map((Lt => {
      const Rt = tt.Qf[6 * pt + Lt];
      let At = ht.get(Rt);
      return void 0 === At && (At = function(tt) {
        if (!tt || tt.df) return null;
        const {
          eht: pt,
          kht: ht,
          Ght: Lt
        } = tt;
        if (!pt || !ht || !(ht > 0) || void 0 === Lt || !(Lt >= 0)) return null;
        const Rt = pt[0],
          At = ht * ht * 4;
        if (!Rt || Rt.byteLength < At) return null;
        const bt = Math.floor(Rt.byteLength / At),
          Ut = pt[Math.floor(Lt / bt)];
        if (!Ut) return null;
        const Gt = new Uint8Array(Ut.buffer, Ut.byteOffset, Ut.byteLength),
          et = Lt % bt * At;
        if (et + At > Gt.length) return null;
        const kt = new Uint8Array(ht * ht);
        let mt = !1;
        for (let Tt = 0; Tt < kt.length; Tt++) kt[Tt] = Gt[et + 4 * Tt + 3], mt ||= kt[Tt] < Qk;
        return mt ? {
          alpha: kt,
          width: ht
        } : null
      }(tt.sf(Rt)), ht.set(Rt, At)), At
    }));
    if (At.every((tt => null === tt))) return Eh;
    const bt = Bk(Math.max(...At.map((tt => {
        var pt;
        return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.width) && void 0 !== pt ? pt : 1
      })))),
      Ut = new Uint32Array(hL(bt)).fill(4294967295),
      Gt = At.map((tt => null === tt ? Ut : Yk(tt.alpha, tt.width, tt.width, bt)));
    return {
      kind: "cutout",
      key: `cutout:${bt}:${Gt.map((tt=>tt.join(","))).join("|")}`,
      size: bt,
      faces: Gt
    }
  }
  allocate(tt) {
    if (this.nextCaster >= LL) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const pt = this.nextCaster++;
    if (this.writeCaster(pt, Sh, 0, 0, 0), "shape" === tt.kind) {
      const ht = this.allocateMask(tt.mask.length);
      ht >= 0 && (this.sink(ht, tt.mask), this.writeCaster(pt, Jh, ht, 0, 8))
    } else if ("cutout" === tt.kind) {
      const ht = hL(tt.size),
        Lt = this.allocateMask(6 * ht);
      if (Lt >= 0) {
        const Rt = new Uint32Array(6 * ht);
        tt.faces.forEach(((tt, pt) => {
          Rt.set(tt, pt * ht)
        })), this.sink(Lt, Rt), this.writeCaster(pt, pL, Lt, 0, tt.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(pt, tt.planes).finally((() => {
      this.planesLoading--
    })));
    return pt
  }
  async loadPlanes(tt, pt) {
    const ht = await Promise.all(pt.map((tt => this.texture(tt.texture))));
    if (ht.some((tt => null === tt))) return;
    const Lt = ht,
      Rt = Bk(Math.max(...Lt.map((tt => Math.min(tt.width, tt.height))))),
      At = hL(Rt),
      bt = this.allocateMask(pt.length * (4 + At));
    if (bt < 0) return;
    const Ut = new Uint32Array(pt.length * (4 + At)),
      Gt = 4 * pt.length;
    pt.forEach(((tt, pt) => {
      const ht = bt + Gt + pt * At;
      Ut.set(function(tt, pt) {
        const [ht, Lt] = tt.tangent, Rt = Math.hypot(ht, Lt) || 1, At = ht / Rt, bt = Lt / Rt, Ut = tt.centre[0] * bt - tt.centre[1] * At, Gt = new Uint32Array(4);
        return new Float32Array(Gt.buffer, 0, 3).set([At, bt, Ut]), Gt[3] = pt, Gt
      }(tt, ht), 4 * pt), Ut.set(Yk(Lt[pt].alpha, Lt[pt].width, Lt[pt].height, Rt), Gt + pt * At)
    })), this.sink(bt, Ut), this.writeCaster(tt, tL, bt, pt.length, Rt)
  }
  texture(tt) {
    let pt = this.textures.get(tt);
    return pt || (pt = this.loadTexture(tt).catch((pt => (this.warn(`Sun shadows: no mask for ${tt}: ${pt instanceof Error?pt.message:String(pt)}`), null))), this.textures.set(tt, pt)), pt
  }
  allocateMask(tt) {
    if (this.nextMaskWord + tt > RL) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const pt = 32768 + this.nextMaskWord;
    return this.nextMaskWord += tt, pt
  }
  writeCaster(tt, pt, ht, Lt, Rt) {
    this.sink(0 + 4 * tt, Uint32Array.of(pt, ht, Lt, Rt))
  }
  warnOnce(tt) {
    this.warned.has(tt) || (this.warned.add(tt), this.warn(tt))
  }
}
var Mk = ht(5275);

function Ck(tt) {
  return !tt.uf && !tt.YF && !tt.Uf
}

function jk() {
  return {
    bricks: new Uint32Array(Nh),
    cells: new Uint16Array(32768),
    special: new Uint8Array(Zh)
  }
}
class lk {
  constructor(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = tt, this.writeVoxels = pt, this.writePool = ht, this.warn = Lt, this.eyeChunk = null, this.slotChunk = new Array(uh).fill(null), this.slotVersion = new Float64Array(uh).fill(-1), this.slotPool = new Array(uh).fill(null), this.starved = new Uint8Array(uh), this.queue = [], this.queued = new Uint8Array(uh), this.queueSorted = !0, this.freePool = new Uint32Array(AL), this.freeCount = AL, this.casterTable = null, this.warnedPool = !1, this.scratch = jk(), this.victimScratch = jk(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * uh), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let Rt = 0; Rt < AL; Rt++) this.freePool[Rt] = 65535 - Rt
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return AL - this.freeCount
  }
  chunkAdded(tt) {
    if (null === this.eyeChunk || !this.inRadius(tt.i, tt.j, tt.k)) return;
    const pt = ch(tt.i, tt.j, tt.k);
    this.slotChunk[pt] = tt, this.slotVersion[pt] = -1, this.enqueue(pt)
  }
  update(tt, pt, ht) {
    const Lt = this.casters.blockCaster;
    if (Lt !== this.casterTable) {
      this.casterTable = Lt;
      for (let tt = 0; tt < uh; tt++) this.slotVersion[tt] = -1, this.slotChunk[tt] && this.enqueue(tt)
    }
    const Rt = Math.floor(tt[0] / 32),
      At = Math.floor(tt[1] / 32),
      bt = Math.floor(tt[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== Rt || this.eyeChunk[1] !== At || this.eyeChunk[2] !== bt) && (this.eyeChunk = [Rt, At, bt], this.follow(pt), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let Ut = 0; Ut < uh; Ut++) {
      const tt = this.slotChunk[Ut];
      tt && (tt.mF || tt.kf !== this.slotVersion[Ut]) && this.enqueue(Ut)
    }
    this.drain(ht), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(tt, pt) {
    this.records.set(pt, 4 * tt), this.windowTopStale = !0, this.writeVoxels(4 * tt, pt)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const tt = this.records;
    let pt = -1 / 0;
    for (let Lt = 0; Lt < tt.length; Lt += 4) {
      const ht = 255 & tt[Lt + 3];
      ht !== Fh && ht !== nh || !this.inRadius(tt[Lt], tt[Lt + 1], tt[Lt + 2]) || (pt = Math.max(pt, tt[Lt + 1] * sh + (tt[Lt + 3] >>> 8)))
    }
    const ht = pt === -1 / 0 ? 1 : pt + xh;
    ht !== this.windowTop[0] && (this.windowTop[0] = ht, this.writeVoxels(wh, this.windowTop))
  }
  follow(tt) {
    const pt = this.eyeChunk,
      [ht, Lt, Rt] = dh;
    for (let bt = -Rt; bt <= Rt; bt++)
      for (let Rt = -Lt; Rt <= Lt; Rt++)
        for (let Lt = -ht; Lt <= ht; Lt++) {
          var At;
          const ht = pt[0] + Lt,
            Ut = pt[1] + Rt,
            Gt = pt[2] + bt,
            et = ch(ht, Ut, Gt),
            kt = this.slotChunk[et];
          if (kt && !kt.mF && kt.i === ht && kt.j === Ut && kt.k === Gt) continue;
          const mt = null !== (At = tt(ht, Ut, Gt)) && void 0 !== At ? At : null;
          kt && (kt.i !== ht || kt.j !== Ut || kt.k !== Gt) && this.slotPool[et] && (this.release(et), this.record.fill(0), this.writeRecord(et, this.record)), this.slotChunk[et] = mt, this.slotVersion[et] = -1, (mt || kt) && this.enqueue(et)
        }
  }
  requeueStarved() {
    for (let tt = 0; tt < uh; tt++) this.starved[tt] && this.slotChunk[tt] && this.enqueue(tt)
  }
  enqueue(tt) {
    this.queued[tt] || (this.queued[tt] = 1, this.queue.push(tt), this.queueSorted = !1)
  }
  drain(tt) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const tt = new Map;
      for (const pt of this.queue) tt.set(pt, this.slotDistance(pt));
      this.queue.sort(((pt, ht) => tt.get(ht) - tt.get(pt))), this.queueSorted = !0
    }
    const pt = performance.now();
    let ht = 0;
    const Lt = [];
    for (; this.queue.length > 0 && (0 === ht || performance.now() - pt < tt);) {
      const tt = this.queue.pop(),
        pt = this.slotChunk[tt];
      !pt || pt.mF || Ck(pt) ? (this.queued[tt] = 0, this.encodeSlot(tt), ht++) : Lt.push(tt)
    }
    for (let Rt = Lt.length - 1; Rt >= 0; Rt--) this.queue.push(Lt[Rt])
  }
  slotDistance(tt) {
    const pt = this.slotChunk[tt],
      ht = this.eyeChunk;
    return pt ? Math.max(Math.abs(pt.i - ht[0]), Math.abs(pt.j - ht[1]), Math.abs(pt.k - ht[2])) : 0
  }
  inRadius(tt, pt, ht) {
    const Lt = this.eyeChunk,
      [Rt, At, bt] = dh;
    return Math.abs(tt - Lt[0]) <= Rt && Math.abs(pt - Lt[1]) <= At && Math.abs(ht - Lt[2]) <= bt
  }
  release(tt) {
    const pt = this.slotPool[tt];
    if (pt) {
      for (let tt = pt.length - 1; tt >= 0; tt--) this.freePool[this.freeCount++] = pt[tt];
      this.slotPool[tt] = null
    }
  }
  encodeSlot(tt) {
    var pt, ht, Lt, Rt, At;
    let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      Ut = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const Gt = null !== (pt = null === (ht = this.slotPool[tt]) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : 0;
    this.release(tt), this.starved[tt] = 0;
    const et = this.slotChunk[tt],
      kt = this.record;
    if (!et || et.mF || !et.bO) return this.slotChunk[tt] = null, this.slotVersion[tt] = -1, kt.fill(0), this.writeRecord(tt, kt), void(Gt > 0 && this.requeueStarved());
    this.slotVersion[tt] = et.kf;
    const mt = this.encodeBricks(et, tt, bt, Ut);
    kt[0] = et.i, kt[1] = et.j, kt[2] = et.k, kt[3] = mt, this.writeRecord(tt, kt), null === (Lt = this.encoded) || void 0 === Lt || Lt.call(this, et), Ut && (null !== (Rt = null === (At = this.slotPool[tt]) || void 0 === At ? void 0 : At.length) && void 0 !== Rt ? Rt : 0) < Gt && this.requeueStarved()
  }
  encodeBricks(tt, pt, ht, Lt) {
    if (tt.Xr) return gh;
    const Rt = this.casters.blockCaster,
      {
        data: At,
        stride: bt,
        offset: Ut
      } = tt.bO,
      [Gt, et, kt] = bt,
      mt = sh,
      {
        bricks: Tt,
        cells: Ot,
        special: rt
      } = ht;
    Tt.fill(0), rt.fill(0);
    let ft = 0,
      Kt = 0,
      it = 0;
    for (let qt = 0; qt < mt; qt++) {
      const pt = qt >> 2,
        ht = 3 & qt,
        Lt = tt.tr[qt],
        bt = Lt === Mk.g ? -1 : Lt < Rt.length ? Rt[Lt] : 0;
      if (0 !== bt)
        for (let tt = 0; tt < mt; tt++) {
          const Lt = tt >> 2,
            ot = 3 & tt;
          let It = Ut + tt * Gt + qt * et;
          for (let tt = 0; tt < mt; tt++, It += kt) {
            let Ut = bt;
            if (Ut < 0) {
              const tt = At[It];
              if (Ut = tt < Rt.length ? Rt[tt] : 0, 0 === Ut) continue
            }
            const Gt = zh(Lt, pt, tt >> 2),
              et = ah(ot, ht, 3 & tt);
            Tt[3 * Gt + (et >>> 5)] |= 1 << (31 & et), Ot[Gt * vh + et] = Ut, ft++, it = qt, Ut === Eh ? Kt++ : rt[Gt] = 1
          }
        }
    }
    return 0 === ft ? gh : 32768 === Kt ? Fh | it << 8 : (this.writePoolEntries(pt, ht, Lt), this.writeVoxels(yh + pt * Nh, Tt), nh | it << 8)
  }
  writePoolEntries(tt, pt, ht) {
    const {
      bricks: Lt,
      cells: Rt,
      special: At
    } = pt, bt = this.entry;
    let Ut = 0;
    for (let kt = 0; kt < Zh; kt++) Ut += At[kt];
    if (0 === Ut) return;
    ht && this.freeCount < Ut && this.evictBeyond(tt, Ut);
    const Gt = new Uint32Array(ht ? Math.min(Ut, this.freeCount) : 0);
    let et = 0;
    for (let kt = 0; kt < Zh; kt++) {
      if (!At[kt]) continue;
      const ht = 3 * kt;
      if (et === Gt.length) {
        this.dropSpecials(pt, kt), this.starved[tt] = 1;
        continue
      }
      const Ut = this.freePool[--this.freeCount];
      Gt[et++] = Ut;
      for (let tt = 0; tt < vh; tt++) {
        const pt = Lt[ht + (tt >>> 5)] >>> (31 & tt) & 1 ? Rt[kt * vh + tt] : 0;
        1 & tt ? bt[tt >> 1] |= pt << 16 : bt[tt >> 1] = pt
      }
      Lt[ht + 2] = Ut + 1, this.writePool(bL + 32 * Ut, bt)
    }
    Gt.length > 0 && (this.slotPool[tt] = Gt)
  }
  evictBeyond(tt, pt) {
    const ht = this.slotDistance(tt),
      Lt = [];
    for (let Rt = 0; Rt < uh; Rt++) Rt !== tt && this.slotPool[Rt] && this.slotDistance(Rt) > ht && Lt.push(Rt);
    Lt.sort(((tt, pt) => this.slotDistance(pt) - this.slotDistance(tt)));
    for (const Rt of Lt) {
      if (this.freeCount >= pt) return;
      const tt = this.slotChunk[Rt];
      tt && !tt.mF && tt.bO && (tt.kf === this.slotVersion[Rt] || Ck(tt)) && this.encodeSlot(Rt, this.victimScratch, !1)
    }
  }
  dropSpecials(tt, pt) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const ht = 3 * pt;
    for (let Lt = 0; Lt < vh; Lt++) tt.cells[pt * vh + Lt] !== Eh && (tt.bricks[ht + (Lt >>> 5)] &= ~(1 << (31 & Lt)))
  }
}
class Xk {
  constructor(tt) {
    this.device = tt, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new iL, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Zm = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = tt.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = tt.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(tt, pt, ht) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: Lt
    } = this;
    Lt.Mm(tt, pt), ht.forEachSunShadowCaster((tt => {
      this.add(tt)
    })), Lt.finish();
    const Rt = 0 === Lt.parts;
    if (Rt && this.uploadedEmpty) return;
    this.uploadedEmpty = Rt;
    const {
      queue: At
    } = this.device, {
      words: bt
    } = Lt;
    At.writeBuffer(this.frameBuffer, 0, bt, 0, 16385), Lt.refs > 0 && At.writeBuffer(this.frameBuffer, 65540, bt, kL, Lt.refs), Rt || At.writeBuffer(this.frameBuffer, 327684, bt, mL, Lt.parts * eL)
  }
  add(tt) {
    const pt = this.gridFor(tt);
    if (!pt) return;
    const {
      frame: ht
    } = this, {
      Zm: Lt,
      worldAt: Rt,
      instances: At,
      instanceCount: bt,
      thin: Ut
    } = tt;
    if (At)
      for (let Gt = 0; Gt < bt; Gt++) Ut ? (oL(At, 16 * Gt, Lt, Rt, this.Zm), ht.add(pt, this.Zm)) : ht.add(pt, At, 16 * Gt);
    else ht.add(pt, Lt, Rt)
  }
  gridFor(tt) {
    let {
      geometry: pt,
      indexed: ht,
      first: Lt,
      count: Rt,
      skip: At
    } = tt, bt = this.grids.get(pt);
    bt || (bt = new Map, this.grids.set(pt, bt));
    const Ut = `${ht?Lt:-1-Lt}:${Rt}:${null!==At&&void 0!==At?At:""}`;
    let Gt = bt.get(Ut);
    if (void 0 !== Gt || this.gridsFull) return Gt;
    const et = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = et + 2;
    else if (et > this.bakeDeadline) return;
    return Gt = this.bake(pt, ht, Lt, Rt, At), void 0 !== Gt && bt.set(Ut, Gt), Gt
  }
  bake(tt, pt, ht, Lt, Rt) {
    const At = tt.vertexAttributes.find((tt => "position" === tt.kind)),
      bt = At ? function(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const At = tt => pt ? pt[ht + tt] : ht + tt,
          bt = tt => null !== Rt && [0, 1, 2].some((pt => {
            const ht = At(tt + pt);
            return ht >= Rt[0] && ht < Rt[1]
          })),
          Ut = [1 / 0, 1 / 0, 1 / 0],
          Gt = [-1 / 0, -1 / 0, -1 / 0];
        for (let qt = 0; qt + 2 < Lt; qt += 3)
          if (!bt(qt))
            for (let pt = 0; pt < 3; pt++) {
              const ht = At(qt + pt);
              for (let pt = 0; pt < 3; pt++) Ut[pt] = Math.min(Ut[pt], tt[3 * ht + pt]), Gt[pt] = Math.max(Gt[pt], tt[3 * ht + pt])
            }
        const et = Math.max(Gt[0] - Ut[0], Gt[1] - Ut[1], Gt[2] - Ut[2]);
        if (!(et > 0)) return null;
        const kt = et / 64,
          mt = [0, 0, 0],
          Tt = [0, 0, 0],
          Ot = [0, 0, 0];
        for (let qt = 0; qt < 3; qt++) mt[qt] = Math.min(65, Math.ceil((Gt[qt] - Ut[qt]) / kt) + 1), Tt[qt] = Ut[qt] - kt / 2, Ot[qt] = Tt[qt] + mt[qt] * kt;
        const rt = new Uint32Array(Math.ceil(mt[0] * mt[1] * mt[2] / 32)),
          ft = new Float64Array(9),
          Kt = [0, 0, 0],
          it = [0, 0, 0];
        for (let qt = 0; qt + 2 < Lt; qt += 3)
          if (!bt(qt)) {
            for (let pt = 0; pt < 3; pt++) {
              const ht = At(qt + pt);
              for (let Lt = 0; Lt < 3; Lt++) ft[3 * pt + Lt] = tt[3 * ht + Lt]
            }
            for (let tt = 0; tt < 3; tt++) {
              const pt = Math.min(ft[tt], ft[3 + tt], ft[6 + tt]),
                ht = Math.max(ft[tt], ft[3 + tt], ft[6 + tt]);
              Kt[tt] = Math.max(0, Math.floor((pt - Tt[tt]) / kt - 1e-6)), it[tt] = Math.min(mt[tt] - 1, Math.floor((ht - Tt[tt]) / kt + 1e-6))
            }
            for (let tt = Kt[2]; tt <= it[2]; tt++)
              for (let pt = Kt[1]; pt <= it[1]; pt++)
                for (let ht = Kt[0]; ht <= it[0]; ht++)
                  if (IL(ft, Tt[0] + (ht + .5) * kt, Tt[1] + (pt + .5) * kt, Tt[2] + (tt + .5) * kt, kt / 2)) {
                    const Lt = ht + mt[0] * (pt + mt[1] * tt);
                    rt[Lt >>> 5] |= 1 << (31 & Lt)
                  }
          } return {
          words: rt,
          lo: Tt,
          hi: Ot,
          cell: kt,
          dims: mt
        }
      }((0, pU.j)(At, tt.vertexCount), pt ? tt.indexData : null, ht, Lt, Rt) : null;
    if (!bt) return null;
    const {
      words: Ut,
      ...Gt
    } = bt;
    if (this.gridTop + Ut.length > OL) return void(this.gridsFull = !0);
    const et = this.gridTop;
    return this.gridTop += Ut.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * et, Ut), {
      ...Gt,
      at: et
    }
  }
}
const sk = Math.cos(1 * Math.PI / 180);

function dk(tt, pt) {
  return tt[0] * pt[0] + tt[1] * pt[1] + tt[2] * pt[2] < sk
}
async function Wk(tt) {
  const {
    pixels: pt,
    width: ht,
    height: Lt
  } = await pp(tt), Rt = new Uint8Array(ht * Lt);
  for (let At = 0; At < Rt.length; At++) Rt[At] = pt[4 * At + 3];
  return {
    width: ht,
    height: Lt,
    alpha: Rt
  }
}
class uk {
  constructor(tt, pt) {
    this.device = tt, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(YL.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = tt.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = tt.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * Hh,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = tt.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [ht, Lt, Rt] = YL.o;
    this.volume = tt.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: ht,
        height: Lt,
        depthOrArrayLayers: Rt
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = tt.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = tt.createBuffer({
      label: "sun-shadow-volume-work",
      size: YL.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = pt ? new Xk(tt) : null, this.entityStandIn = pt ? null : tt.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var tt;
    null === (tt = this.stopWindow) || void 0 === tt || tt.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var tt, pt;
    const ht = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || ht.push("Lite sun shadow volume pipeline compiling");
    const Lt = null !== (tt = null === (pt = this.casters) || void 0 === pt ? void 0 : pt.planesLoading) && void 0 !== tt ? tt : 0;
    return Lt > 0 && ht.push(`${Lt} Lite sun shadow plane casters loading their textures`), ht
  }
  entries() {
    var tt, pt, ht, Lt;
    const Rt = gp.A;
    return [{
      binding: Rt.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: Rt.bO,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: Rt.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: Rt.volume,
      resource: this.volumeView
    }, {
      binding: Rt.sampler,
      resource: this.volumeSampler
    }, {
      binding: Rt.entities,
      resource: {
        buffer: null !== (tt = null === (pt = this.entities) || void 0 === pt ? void 0 : pt.frameBuffer) && void 0 !== tt ? tt : this.entityStandIn
      }
    }, {
      binding: Rt.entityGrids,
      resource: {
        buffer: null !== (ht = null === (Lt = this.entities) || void 0 === Lt ? void 0 : Lt.gridBuffer) && void 0 !== ht ? ht : this.entityStandIn
      }
    }]
  }
  prepare(tt, pt, ht) {
    var Lt;
    this.entitiesThisFrame = !1;
    const Rt = null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.sunShadowReach()) && void 0 !== Lt ? Lt : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!ht || !Rt.sunShadow && !Rt.airShadow) return void(this.volumeHolds = null);
    if (tt.Zm.Dm !== sh) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${tt.Zm.Dm}; everything is lit.`)));
    const At = this.start(tt);
    this.casters.update(tt.qm, tt.qm.FO.length);
    const bt = tt.tO;
    for (let Tt = 0; Tt < 3; Tt++) this.eye[Tt] = pt[Tt] + bt[Tt];
    const Ut = (0, YL.t)(this.eye);
    this.staleNear = Ut;
    const Gt = tt.Zm.gf;
    At.update(this.eye, ((tt, pt, ht) => Gt.Ff(tt, pt, ht)), 1);
    const et = (0, YL.p)(ht.sunDirection()),
      kt = At.eyeChunk,
      mt = this.uniformInts;
    for (let Tt = 0; Tt < 3; Tt++) mt[Tt] = kt[Tt], mt[4 + Tt] = Ut[Tt];
    this.entitiesThisFrame = null !== this.entities && Rt.sunShadow, this.entitiesThisFrame && KL(this.uniformFloats, 8, pt, et), null !== this.volumeHolds && (this.castersWritten || dk(et, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Ut, et, kt)
  }
  markStale(tt) {
    const pt = this.staleNear,
      ht = sh,
      Lt = [tt.i * ht, tt.j * ht, tt.k * ht];
    for (let At = 0; At < 3; At++)
      if (Lt[At] + ht <= pt[At] - ht || Lt[At] >= pt[At] + YL.o[At] + ht) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const Rt = this.stale;
    for (let At = 0; At < Rt.length; At += 4)
      if (Rt[At] === tt.i && Rt[At + 1] === tt.j && Rt[At + 2] === tt.k) return void(Rt[At + 3] = this.swept);
    if (16 === Rt.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    Rt.push(tt.i, tt.j, tt.k, this.swept)
  }
  writeStale() {
    const tt = this.swept,
      pt = this.stale;
    this.staleAll && tt - this.staleAllSwept >= YL.g && (this.staleAll = !1, pt.length = 0);
    let ht = 0;
    for (let Rt = 0; Rt < pt.length; Rt += 4)
      if (tt - pt[Rt + 3] < YL.g) {
        for (let tt = 0; tt < 4; tt++) pt[ht + tt] = pt[Rt + tt];
        ht += 4
      } pt.length = ht;
    const Lt = this.uniformInts;
    Lt[3] = this.staleAll ? 5 : ht / 4;
    for (let Rt = 0; Rt < 4; Rt++)
      for (let tt = 0; tt < 3; tt++) Lt[16 + 4 * Rt + tt] = 4 * Rt < ht ? pt[4 * Rt + tt] * sh : 0
  }
  writeUniform() {
    const tt = this.uniformInts;
    let pt = this.uniformWritten;
    if (pt) {
      let ht = !0;
      for (let Lt = 0; Lt < tt.length && ht; Lt++) ht = tt[Lt] === pt[Lt];
      if (ht) return
    }
    pt ??= this.uniformWritten = new Int32Array(tt.length), pt.set(tt), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(tt) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, tt)
  }
  computeVolume(tt, pt, ht) {
    const Lt = this.buildVolumePass();
    if (!Lt) return void(this.volumeHolds = null);
    const Rt = (0, YL.s)(this.volumeHolds, tt);
    this.volumeHolds = tt;
    const At = 1 === Rt.length && Rt[0].size.every(((tt, pt) => tt === YL.o[pt])),
      bt = this.sweptChunk,
      Ut = this.sweptLight,
      Gt = pt[0] !== Ut[0] || pt[1] !== Ut[1] || pt[2] !== Ut[2],
      et = ht[0] !== bt[0] || ht[1] !== bt[1] || ht[2] !== bt[2],
      kt = Gt && dk(pt, Ut);
    if ((At || this.written || et || kt) && (this.fastLeft = YL.g), At || this.written || Gt || et) {
      this.written = !1;
      for (let tt = 0; tt < 3; tt++) bt[tt] = ht[tt], Ut[tt] = pt[tt];
      this.sweepLeft = At ? 0 : YL.g
    }
    if (At ? this.swept += YL.g : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Rt.push(...(0, YL.u)(tt, this.slice)), this.slice = (this.slice + 1) % YL.g, this.swept++), 0 === Rt.length) return;
    const mt = (0, YL.w)(this.workData, pt, Rt);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const Tt = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      Ot = Tt.beginComputePass({
        label: "sun-shadow-volume"
      });
    Ot.setPipeline(Lt.pipeline), Ot.setBindGroup(ML.group, Lt.bindGroup), Ot.dispatchWorkgroups(Math.ceil(mt / YL.i)), Ot.end(), this.device.queue.submit([Tt.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const tt = ML,
      pt = GPUShaderStage.COMPUTE,
      ht = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: tt.uniform,
          visibility: pt,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: tt.bO,
          visibility: pt,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: tt.special,
          visibility: pt,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: tt.work,
          visibility: pt,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: tt.volume,
          visibility: pt,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      Lt = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: ht,
        entries: [{
          binding: tt.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: tt.bO,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: tt.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: tt.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: tt.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [ht]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: CL()
        }),
        entryPoint: "main"
      }
    }).then((tt => {
      this.volumePass = {
        pipeline: tt,
        bindGroup: Lt
      }
    }), (tt => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(tt)}`)
    })), null
  }
  start(tt) {
    if (this.window) return this.window;
    const pt = (tt, pt) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * tt, pt)
    };
    this.casters = new Dk(((tt, ht) => {
      this.castersWritten = !0, pt(tt, ht)
    }), Wk);
    const ht = new lk(this.casters, ((tt, pt) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * tt, pt)
    }), pt);
    ht.encoded = tt => {
      this.markStale(tt)
    };
    const Lt = tt => {
      ht.chunkAdded(tt)
    };
    return tt.Zm.on("chunkAdded", Lt), this.stopWindow = () => {
      tt.Zm.removeListener("chunkAdded", Lt)
    }, this.window = ht, ht
  }
}
var Pk = ht(42992),
  gk = ht(43e3);
const Fk = 0,
  nk = 3,
  vk = 4,
  Zk = 5;

function yk(tt, pt, ht, Lt) {
  tt.drawOffset(pt, Lt + Fk), pt[Lt + nk] = tt.drawTime(), ht[Lt + vk] = tt.ring.drawStart(), ht[Lt + Zk] = tt.ring.drawCount()
}
const Nk = `\n${BR}\n\nconst MAX_STOPS = ${gk.d}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${gk.d/4}>,\n\tcolor1: array<vec4f, ${gk.d}>,\n\tcolor2: array<vec4f, ${gk.d}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${gk.d}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${gk.d}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var wk = ht(57772);
class xk {
  constructor(tt, pt, ht, Lt) {
    this.device = tt, this.system = pt, this.frameIndex = ht, this.bindings = Lt, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, wk.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (tt, pt) => {
      this.device.queue.writeBuffer(this.ring, tt * gk.f * 4, this.system.ring.records, tt * gk.f, (pt - tt) * gk.f)
    };
    const {
      name: Rt
    } = pt;
    this.ring = tt.createBuffer({
      label: `particles-${Rt}`,
      size: pt.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = tt.createBuffer({
      label: `particles-uniforms-${Rt}`,
      size: 4 * gk.s,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(tt) {
    const pt = (0, wk.d)(this.system, this.uniformBits, tt);
    pt && (this.uniformBits = pt, this.device.queue.writeBuffer(this.uniforms, 0, pt))
  }
  bind() {
    const {
      system: tt
    } = this, pt = this.texture;
    (0, wk.m)(tt, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${tt.name}`,
      size: [gk.m, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * gk.m
    }, [gk.m, 1]));
    const ht = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === pt.view && this.boundSampler === pt.sampler && this.boundRamp === ht || (this.boundView = pt.view, this.boundSampler = pt.sampler, this.boundRamp = ht, this.bindGroup = this.device.createBindGroup({
      label: `particles-${tt.name}`,
      layout: this.bindings.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.uniforms
        }
      }, {
        binding: 1,
        resource: {
          buffer: this.ring
        }
      }, {
        binding: 2,
        resource: pt.sampler
      }, {
        binding: 3,
        resource: pt.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: ht
      }]
    }))
  }
  destroy() {
    var tt;
    this.ring.destroy(), this.uniforms.destroy(), null === (tt = this.ramp) || void 0 === tt || tt.destroy()
  }
}
class Hk {
  constructor(tt, pt) {
    this.device = tt, this.resources = pt, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Wp.c)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (tt, pt) => (this.bindTarget(pt), {
        renderable: this.renderable,
        pipeline: Xp(this.device, pt),
        draw: tt => pt === this.preparedTarget ? this.draw(tt) : 0
      })
    }
  }
  rebind(tt) {
    this.device = tt, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [pt, ht] of this.systems) {
      const Lt = new xk(tt, pt, ht.frameIndex, this.bindings),
        Rt = pt.ring.drawCount();
      Rt > 0 && Lt.upload(0, Rt), this.systems.set(pt, Lt)
    }
  }
  build() {
    const {
      device: tt
    } = this, pt = tt.createBindGroupLayout({
      label: "particles-system",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }, {
        binding: 2,
        visibility: GPUShaderStage.FRAGMENT,
        sampler: {
          type: "filtering"
        }
      }, {
        binding: 3,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: 4,
        visibility: GPUShaderStage.FRAGMENT,
        sampler: {
          type: "filtering"
        }
      }, {
        binding: 5,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "float"
        }
      }]
    });
    this.frameLayout = tt.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = tt.createPipelineLayout({
      bindGroupLayouts: [Dp(tt), pt, this.frameLayout]
    }), this.module = tt.createShaderModule({
      label: "particles",
      code: Nk
    });
    const ht = tt.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    tt.queue.writeTexture({
      texture: ht
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: pt,
      rampSampler: tt.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: ht.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get akt() {
    return this.systems.size
  }
  reset() {
    for (const tt of this.systems.keys()) tt.reset()
  }
  describePendingWork() {
    return (0, Pk.d)(this.systems.keys(), "Lite")
  }
  Z2(tt, pt) {
    const ht = new Pk.b(tt, pt, this);
    return this.systems.set(ht, new xk(this.device, ht, this.allocateFrameIndex(), this.bindings)), ht
  }
  DLt(tt, pt) {
    for (const ht of this.systems.keys()) ht.DLt(tt, pt)
  }
  canDraw(tt) {
    const pt = this.systems.get(tt),
      ht = tt.texture ? this.resources.boundTexture(tt.texture) : null;
    if (!pt || !ht || !this.targetPipelines) return !1;
    if (pt.texture = ht, pt.pipelines.length = 0, !Ap(tt.blendMode)) return this.warnOnce(`blend:${tt.blendMode}`, `particle blend mode ${tt.blendMode} is not drawn (${tt.name})`), !0;
    const Lt = (0, Ht.i)(tt.blendMode);
    for (const Rt of Lt) {
      const tt = this.pipelineFor(Rt);
      if (!1 === tt) return pt.pipelines.length = 0, !0;
      tt && pt.pipelines.push(tt)
    }
    return pt.pipelines.length === Lt.length
  }
  disposeStopped(tt) {
    tt.dispose()
  }
  remove(tt) {
    const pt = this.systems.get(tt);
    pt && (this.systems.delete(tt), pt.destroy(), this.freeFrameIndices.push(pt.frameIndex))
  }
  prepare(tt) {
    const pt = tt.animationRatio || 1;
    sp(this.renderable._worldCenter, tt, Cp), this.preparedTarget = this.target, this.draws.length = 0;
    let ht = 0;
    for (const Lt of this.systems.values()) {
      const tt = Lt.system;
      if (!tt.animateIfActive(pt)) continue;
      if (tt.ring.takeUploads(Lt.upload), !tt.hasLiveParticles() || 0 === Lt.pipelines.length) continue;
      Lt.writeUniforms(this.warnOnce), Lt.bind();
      const Rt = 64 * Lt.frameIndex;
      Lt.count = tt.ring.drawCount(), yk(tt, this.frameData, this.frameBits, Rt), ht = Math.max(ht, Rt + 64), this.draws.push(Lt)
    }
    ht > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, ht)
  }
  draw(tt) {
    let pt = 0,
      ht = null;
    for (const Lt of this.draws) {
      tt.setBindGroup(1, Lt.bindGroup), tt.setBindGroup(2, this.frameBindGroup, [256 * Lt.frameIndex]);
      for (const Rt of Lt.pipelines) Rt !== ht && (tt.setPipeline(Rt), ht = Rt), tt.draw(4, Lt.count), pt++
    }
    return pt
  }
  bindTarget(tt) {
    this.target = tt;
    const pt = `${tt._colorFormat}|${tt._depthStencilFormat}|${tt._depthCompare}|${tt._sampleCount}`;
    let ht = this.pipelines.get(pt);
    ht || (ht = new Map, this.pipelines.set(pt, ht)), this.targetPipelines = ht
  }
  pipelineFor(tt) {
    var pt;
    const ht = this.targetPipelines,
      Lt = ht.get(tt);
    if (void 0 !== Lt) return Lt;
    ht.set(tt, null);
    const Rt = this.target,
      At = tt === Ht.d,
      bt = null !== (pt = Rt._depthCompare) && void 0 !== pt ? pt : Mp,
      {
        device: Ut
      } = this;
    return Ut.createRenderPipelineAsync({
      label: `particles-${tt}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: op({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: At ? 1 : 0
        }
      }, Rt, bp((0, Ht.f)(tt))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: Rt._depthStencilFormat ? {
        format: Rt._depthStencilFormat,
        depthCompare: bt,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: Rt._sampleCount
      }
    }).then((pt => {
      ht.set(tt, pt)
    }), (pt => {
      ht.set(tt, !1), console.error("Lite particle pipeline failed", pt), mp(Ut, "particles", `blend-${tt}`, pt)
    })), null
  }
  allocateFrameIndex() {
    const tt = this.freeFrameIndices.pop();
    if (void 0 !== tt) return tt;
    const pt = this.nextFrameIndex++;
    if (64 * (pt + 1) > this.frameData.length) {
      const tt = new Float32Array(2 * this.frameData.length);
      tt.set(this.frameData), this.frameData = tt, this.frameBits = new Uint32Array(tt.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return pt
  }
  createFrameBuffer() {
    return this.device.createBuffer({
      label: "particles-frames",
      size: this.frameData.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  createFrameBindGroup() {
    return this.device.createBindGroup({
      label: "particles-frames",
      layout: this.frameLayout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.frameBuffer,
          size: 32
        }
      }]
    })
  }
}
class Vk {
  constructor(tt, pt, ht, Lt, Rt) {
    this.lite = tt, this.canvas = pt, this.info = ht, this.resources = Rt, this.RUt = !1, this.needPOTTextures = !1, this.lht = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = pt.width, this.renderHeight = pt.height, this.caps = {
      maxTextureSize: Lt.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: Lt.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(tt) {
    this.lite = tt, (0, Zt.q)(tt, this.renderWidth, this.renderHeight)
  }
  getRenderWidth() {
    return this.renderWidth
  }
  getRenderHeight() {
    return this.renderHeight
  }
  getHardwareScalingLevel() {
    return 1
  }
  setSize(tt, pt) {
    if (this.renderWidth === tt && this.renderHeight === pt) return !1;
    const ht = this.renderWidth,
      Lt = this.renderHeight;
    this.renderWidth = tt, this.renderHeight = pt;
    const Rt = this.lite;
    if (null === Rt) return !0;
    try {
      (0, Zt.q)(Rt, tt, pt)
    } catch (At) {
      if (At instanceof DOMException && "InvalidStateError" === At.name) {
        this.renderWidth = ht, this.renderHeight = Lt;
        try {
          (0, Zt.q)(Rt, ht, Lt)
        } catch {
          this.canvas.width = ht, this.canvas.height = Lt
        }
        return console.warn("WebGPU could not allocate render targets for resize", tt, pt, At.message), !1
      }
      throw At
    }
    return !0
  }
  resize() {}
  getRenderingCanvas() {
    return this.canvas
  }
  getInfo() {
    return this.info
  }
  gC() {
    const tt = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : tt - this.lastFrameTime, this.lastFrameTime = tt
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(tt, pt) {
    const ht = document.createElement("canvas");
    return ht.width = tt, ht.height = pt, ht
  }
  Wht(tt, pt) {
    var ht;
    return null !== (ht = this.resources.Wht.get(tt)) && void 0 !== ht ? ht : new Op(this.resources, tt, pt)
  }
  atlasArrays(tt) {
    return this.resources.atlasArrays(tt)
  }
}
class ck {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(tt) {
    this.fov = tt.fov, this.nearPlane = tt.near, this.farPlane = tt.far;
    const pt = tt.worldMatrix;
    for (let ht = 0; ht < 16; ht++)
      if (this.worldMatrix[ht] !== pt[ht]) return this.worldMatrix.set(pt), void this.worldMatrixVersion++
  }
}
class zk {
  constructor(tt, pt, ht, Lt) {
    this.canvas = pt, this.options = ht, this.rAt = void 0, this.backendName = "WebGPU (Lite)", this.Sht = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new ck, this.lastFrameTime = 0, this.engine = void 0, this.bK = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.Wm = null, this.firstTerrain = null, this.trialFrames = 0, this.install(tt);
    const {
      resources: Rt,
      meshes: At
    } = tt;
    this.resources = Rt, this.particles = tt.particles, this.rAt = new Vk(tt.engine, pt, Lt, tt.device.limits, Rt), (0, jt.A)({
      held: tt => {
        dt(tt) && Rt.textureSlot(tt)
      },
      loaded: tt => dt(tt) ? Rt.textureLoaded(tt) : null,
      canvasUpdated: (tt, pt, ht) => {
        dt(tt) && Rt.canvasUpdated(tt, pt, ht)
      }
    }), this.Sht = At.Sht, this.modelMeshes = At.modelMeshes
  }
  get gpuDevice() {
    return this.device
  }
  get deviceLost() {
    return this.refusals.deviceLost
  }
  get terrain() {
    return this.liteTerrain
  }
  install(tt) {
    this.engine = tt.engine, this.bK = tt.bK, this.sceneTask = tt.sceneTask, this.device = tt.device, this.liteTerrain = tt.terrain, this.meshes = tt.meshes, this.sunShadow = tt.sunShadow, this.shaderPackSky = tt.shaderPackSky;
    const pt = new wt(tt.device.lost);
    this.refusals = pt, pt.deviceLost.then((() => {
      var pt;
      pt = tt.device, ep.add(pt)
    })), tt.bK.camera = this.camera
  }
  async rebuild() {
    var tt, pt, ht, Lt, Rt;
    const At = await Jk();
    this.halted = !0, this.liteTerrain.retire(), null === (tt = this.sunShadow) || void 0 === tt || tt.dispose(), this.rAt.detach();
    try {
      (0, yt.e)(this.engine)
    } catch (kt) {
      console.warn("Lite: disposing the lost device's engine threw", kt)
    }
    const bt = {
        width: this.rAt.renderWidth,
        height: this.rAt.renderHeight
      },
      Ut = await tm(this.canvas, this.options, bt, At),
      Gt = Qp(Ut),
      et = pm(Gt);
    try {
      this.resources.rebind(Ut, Gt), this.particles.rebind(Gt), this.Sht.dropSteady();
      const tt = {
          resources: this.resources,
          particles: this.particles,
          Sht: this.Sht,
          modelMeshes: this.modelMeshes
        },
        pt = await hm(Ut, Gt, this.options, tt),
        ht = et();
      if (null !== ht) throw new Error(`WebGPU device lost while Lite was rebuilding (${ht.reason}): ${ht.message}`);
      const {
        r: Lt,
        g: Rt,
        b: At
      } = this.bK.clearColor;
      this.install(pt), this.setClearColour(Lt, Rt, At), this.rAt.rebind(Ut)
    } catch (kt) {
      throw Gt.destroy(), kt
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (pt = this.Wm) || void 0 === pt || pt.resize(), null === (ht = this.Wm) || void 0 === ht || null === (Lt = ht.FT) || void 0 === Lt || null === (Rt = Lt.nC) || void 0 === Rt || Rt.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((tt, pt) => {
      this.firstTerrain = {
        drawn: tt,
        failed: pt
      }
    }))
  }
  get castsEntitySunShadows() {
    var tt, pt;
    return null !== (tt = null === (pt = this.sunShadow) || void 0 === pt ? void 0 : pt.tracesEntities) && void 0 !== tt && tt
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(tt) {
    this.Wm = tt, this.modelMeshes.attach(tt.model, tt.sceneMirror);
    const pt = tt.bK;
    this.setClearColour(pt.clearColor.r, pt.clearColor.g, pt.clearColor.b), pt.draw = () => {
      this.drawFrame(tt, pt)
    }
  }
  get lm() {
    return !this.refusals.lost && !this.halted
  }
  render(tt) {
    if (this.lm) {
      try {
        this.rAt.gC(), tt.bK.render()
      } catch (pt) {
        throw this.refusals.frameFailed(pt), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(pt), this.firstTerrain = null), pt
      }
      this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
    }
  }
  lastFrameDrawCalls() {
    return this.engine.drawCallCount
  }
  skyProgramName() {
    return this.meshes.earthSkyDraws.skyProgramName()
  }
  describePendingWork() {
    var tt, pt, ht, Lt;
    const Rt = [...this.particles.describePendingWork(), ...null !== (tt = null === (pt = this.sunShadow) || void 0 === pt ? void 0 : pt.describePendingWork()) && void 0 !== tt ? tt : []],
      At = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (ht = this.terrain.sceneDepth) && void 0 !== ht && ht.compiling ? 1 : 0) + (null !== (Lt = this.terrain.shadowMask) && void 0 !== Lt && Lt.compiling ? 1 : 0);
    At > 0 && Rt.push(`${At} Lite pipelines compiling`);
    const bt = this.terrain.buffersAwaitingVerdict;
    bt > 0 && Rt.push(`${bt} Lite terrain buffers awaiting their out-of-memory verdict`);
    const Ut = this.resources.texturesLoading;
    return Ut > 0 && Rt.push(`${Ut} Lite textures loading`), Rt
  }
  prepareTexture(tt) {
    return null !== this.resources.boundTexture(tt) || this.resources.textureFailed(tt)
  }
  drawFrame(tt, pt) {
    var ht, Lt, Rt, At, bt, Ut, Gt;
    const et = ue(tt);
    this.camera.copyFromView(et), this.setClearColour(et.clearColour[0], et.clearColour[1], et.clearColour[2]), null === (ht = this.sunShadow) || void 0 === ht || ht.prepare(tt.FT, et.eye, null !== (Lt = tt.FT.Dr) && void 0 !== Lt ? Lt : null), this.shaderPackSky.prepare(et, tt.model.earthSky, tt.model.skyCube, null !== (Rt = tt.FT.Dr) && void 0 !== Rt ? Rt : null), this.terrain.prepare(tt, et), null === (At = this.terrain.sceneDepth) || void 0 === At || At.setPlanes(et.near, et.far), null === (bt = this.terrain.shadowMask) || void 0 === bt || bt.prepare(et), Ke(this.sceneTask), this.meshes.prepare(pt, et, tt.model.earthSky, null !== (Ut = tt.FT.Dr) && void 0 !== Ut ? Ut : null), this.particles.prepare(et);
    const kt = performance.now();
    this.resources.flushUploads(), null === (Gt = this.sunShadow) || void 0 === Gt || Gt.traceEntities(this.meshes);
    try {
      (0, Zt.p)(this.engine, this.lastFrameTime > 0 ? kt - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = kt, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(kt), this.firstTerrain = null)
  }
  setClearColour(tt, pt, ht) {
    const Lt = this.bK.clearColor;
    Lt.r = tt, Lt.g = pt, Lt.b = ht, Lt.a = 1
  }
}

function ak(tt) {
  const pt = {};
  for (const ht in tt.limits) {
    const Lt = tt.limits[ht];
    "number" === typeof Lt && (pt[ht] = Lt)
  }
  return pt
}
const Ek = "WebGPU device lost while Lite was starting";
async function Sk(tt, pt) {
  const ht = await Jk(),
    Lt = ht.info,
    Rt = {
      vendor: (null === Lt || void 0 === Lt ? void 0 : Lt.vendor) || "unknown vendor",
      renderer: (null === Lt || void 0 === Lt ? void 0 : Lt.architecture) || "unknown renderer",
      version: (null === Lt || void 0 === Lt ? void 0 : Lt.description) || "unknown version"
    };
  tt.style.background = "black";
  const At = await tm(tt, pt, pt.bufferSize, ht),
    bt = Qp(At),
    Ut = pm(bt);
  try {
    const ht = new zk(await hm(At, bt, pt, null), tt, pt, Rt),
      Lt = Ut();
    if (null !== Lt) {
      const {
        reason: tt,
        message: pt
      } = Lt;
      throw Object.assign(new Error(`${Ek} (${tt}): ${pt}`), {
        fallbackReason: Ek
      })
    }
    return ht
  } catch (Gt) {
    throw bt.destroy(), null === Ut() ? Gt : (0, fe.g)(Gt, "device")
  }
}
async function Jk() {
  const tt = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!tt) throw (0, fe.g)(new Error("No WebGPU adapter"), "no_adapter");
  return tt
}
async function tm(tt, pt, ht, Lt) {
  let Rt;
  try {
    Rt = await (0, Zt.h)(tt, {
      msaaSamples: pt.JV ? 4 : 1,
      requiredLimits: ak(Lt),
      alphaMode: "premultiplied"
    })
  } catch (bt) {
    throw (0, fe.g)(bt, "#47" === (null === (At = bt) || void 0 === At ? void 0 : At.message) ? "no_adapter" : "device")
  }
  var At;
  return null !== ht && (0, Zt.q)(Rt, ht.width, ht.height), Rt
}

function pm(tt) {
  let pt = null;
  return tt.lost.then((tt => {
    pt = tt, console.error(`WebGPU device lost (${tt.reason}): ${tt.message}`)
  })), () => pt
}
async function hm(tt, pt, ht, Lt) {
  var Rt, At;
  let {
    sceneDepth: bt,
    sunShadow: Ut
  } = ht;
  const Gt = (0, Nt.d)(tt),
    et = null !== (Rt = null === Lt || void 0 === Lt ? void 0 : Lt.resources) && void 0 !== Rt ? Rt : new Te(tt, pt),
    kt = new fk(pt),
    mt = new zG(pt, et, (tt => function(tt, pt) {
      for (const Lt of Yp(tt)) {
        var ht;
        if (Lt._targetSignature === pt) return null !== (ht = Lt._sceneBG) && void 0 !== ht ? ht : null
      }
      return null
    }(Gt, tt)), null === Lt || void 0 === Lt ? void 0 : Lt.Sht, null === Lt || void 0 === Lt ? void 0 : Lt.modelMeshes),
    Tt = null !== (At = null === Lt || void 0 === Lt ? void 0 : Lt.particles) && void 0 !== At ? At : new Hk(pt, et);
  for (const Kt of function(tt, pt, ht) {
      return [pt.opaqueRenderable, tt.opaqueRenderable, tt.skyLastRenderable, ht.renderable, pt.transparentRenderable, tt.transparentRenderable, tt.frontRenderable]
    }(mt, kt, Tt)) Ip(Gt, Kt);
  ! function(tt, pt) {
    tt._prePasses.push({
      execute: tt => (pt(tt), 0)
    })
  }(Gt, (tt => {
    mt.encodeEarthSkyLut(tt)
  }));
  const Ot = function(tt) {
    for (const pt of Yp(tt))
      if ("bK" === pt.name) return pt;
    throw new Error("Lite: the scene has no render task named scene")
  }(Gt);
  bt && kt.installSceneDepth(Ot, tt);
  const rt = Ut ? new uk(pt, Ut.entities) : null;
  kt.sunShadow = rt, rt && null !== Ut && void 0 !== Ut && Ut.entities && (kt.shadowMask = new ze(pt, Ot, tt, kt)), mt.sunShadow = rt;
  const ft = new oU(pt, et);
  return kt.shaderPackSky = ft, mt.shaderPackSky = ft, await (0, Nt.f)(Gt), {
    engine: tt,
    bK: Gt,
    sceneTask: Ot,
    device: pt,
    terrain: kt,
    meshes: mt,
    sunShadow: rt,
    shaderPackSky: ft,
    resources: et,
    particles: Tt
  }
}
}, 40143: (tt, pt, ht) => {
  ht.d(pt, {
    A: () => Ut,
    D: () => Gt,
    G: () => bt,
    J: () => ot,
    N: () => Kt,
    O: () => it,
    R: () => qt,
    b: () => Rt,
    d: () => Lt,
    h: () => ft,
    l: () => Ot,
    p: () => It,
    s: () => kt,
    t: () => mt,
    u: () => At,
    x: () => et
  });
  const Lt = 3,
    Rt = 0,
    At = 1,
    bt = 2,
    Ut = {
      uniform: 3,
      bO: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    Gt = 10,
    et = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    kt = {
      texture: 14,
      sampler: 15
    },
    mt = 256,
    Tt = "BloxdPackInputs",
    Ot = "bloxdPackInputs",
    rt = [{
      name: "seconds",
      type: "f32",
      offset: 0
    }, {
      name: "lit",
      type: "u32",
      offset: 4
    }, {
      name: "renderOffset",
      type: "vec3i",
      offset: 16
    }, {
      name: "sunDirection",
      type: "vec3f",
      offset: 32
    }, {
      name: "eyePosition",
      type: "vec3f",
      offset: 48
    }, {
      name: "shadowDirection",
      type: "vec3f",
      offset: 64
    }],
    ft = 80;

  function Kt() {
    const tt = rt.map((tt => {
        let {
          name: pt,
          type: ht
        } = tt;
        return `    ${pt}: ${ht},\n`
      })).join(""),
      pt = `@group(${Lt})`,
      ht = kt;
    return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function it() {
    const tt = new Uint8Array(mt * mt * 4);
    for (let pt = 0; pt < tt.length; pt++) {
      let ht = pt ^ pt >>> 16;
      ht = Math.imul(ht, 2146121005), ht ^= ht >>> 15, ht = Math.imul(ht, 2221713035), tt[pt] = (ht ^ ht >>> 16) >>> 24
    }
    return tt
  }

  function qt(tt, pt) {
    const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
      [Lt, Rt, At, bt, Ut, Gt] = rt;
    ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
    for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
  }

  function ot(tt) {
    const pt = new Uint32Array(Math.max(1, tt.length));
    return tt.forEach(((tt, ht) => {
      let {
        id: Lt,
        rotation: Rt
      } = tt;
      pt[ht] = 65535 & Lt | (3 & Rt) << 16
    })), pt
  }
  const It = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);