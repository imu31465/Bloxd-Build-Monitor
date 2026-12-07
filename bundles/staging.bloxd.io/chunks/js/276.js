export const id = 276;
export const ids = [276];
export const modules = {
  57036: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix,
      e: () => Fx,
      h: () => bx,
      i: () => zx
    });
    var Zx = gx(40777),
      Px = gx(42442),
      Ux = gx(42435);

    function bx(xx, px, gx, Zx) {
      const Px = Ux.t;
      px.fill(0), xx.gravity.toArray(px, Px.gravity), xx.colorDead.toArray(px, Px.colorDead), gx[Px.ramp] = xx.useRampGradients ? 1 : 0;
      const bx = xx.getColorGradients(),
        Fx = ax(xx, bx, "colour", Zx);
      gx[Px.colorCount] = Fx;
      for (let Ux = 0; Ux < Fx; Ux++) {
        var fx;
        const xx = bx[wx(bx, Ux)];
        px[Px.colorPositions + Ux] = xx.gradient, xx.color1.toArray(px, Px.color1 + 4 * Ux), (null !== (fx = xx.color2) && void 0 !== fx ? fx : xx.color1).toArray(px, Px.color2 + 4 * Ux)
      }
      const zx = xx.getVelocityGradients(),
        kx = ax(xx, zx, "TI", Zx);
      gx[Px.velocityCount] = kx;
      for (let Ux = 0; Ux < kx; Ux++) vx(px, Px.TI + 4 * Ux, zx[wx(zx, Ux)]);
      const sx = xx.useRampGradients ? xx.getColorRemapGradients() : null,
        Nx = ax(xx, sx, "colour remap", Zx);
      gx[Px.remapCount] = Nx;
      for (let Ux = 0; Ux < Nx; Ux++) vx(px, Px.remap + 4 * Ux, sx[wx(sx, Ux)])
    }

    function Fx() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ux.k)
      }
    }
    const fx = [];

    function zx(xx, px) {
      return kx(xx, fx), !cx(fx, px.key) && (px.key.length = 0, px.key.push(...fx), px.key.length > 0 && function(xx, px) {
        for (let gx = 0; gx < Ux.k; gx++) Px.i.GetCurrentGradient(gx / Ux.k, xx, ((xx, px, gx) => {
          Zx.Color3.LerpToRef(xx.color, px.color, gx, sx)
        })), px[4 * gx] = 255 * sx.r, px[4 * gx + 1] = 255 * sx.g, px[4 * gx + 2] = 255 * sx.b, px[4 * gx + 3] = 255
      }(xx.getRampGradients(), px.texels), !0)
    }

    function kx(xx, px) {
      px.length = 0;
      const gx = xx.useRampGradients ? xx.getRampGradients() : null;
      if (null !== gx && void 0 !== gx && gx.length) {
        px.push(gx.length);
        for (const xx of gx) px.push(xx.gradient, xx.color.r, xx.color.g, xx.color.b)
      }
    }
    const sx = new Zx.Color3;

    function ax(xx, px, gx, Zx) {
      return px ? px.length > Ux.c ? (Zx(`particleStops:${gx}`, `GPU particles use the first 2 and last ${Ux.c-2} of more than ${Ux.c} ${gx} gradient stops (${xx.name})`), Ux.c) : px.length : 0
    }

    function wx(xx, px) {
      return px < 2 || xx.length <= Ux.c ? px : xx.length - Ux.c + px
    }
    const Nx = new Float32Array(Ux.n),
      lx = new Uint32Array(Nx.buffer);

    function Ix(xx, px, gx) {
      return bx(xx, Nx, lx, gx), px && cx(lx, px) ? null : lx.slice()
    }

    function cx(xx, px) {
      if (xx.length !== px.length) return !1;
      for (let gx = 0; gx < xx.length; gx++)
        if (xx[gx] !== px[gx]) return !1;
      return !0
    }

    function vx(xx, px, gx) {
      var Zx;
      xx[px] = gx.gradient, xx[px + 1] = gx.factor1, xx[px + 2] = null !== (Zx = gx.factor2) && void 0 !== Zx ? Zx : gx.factor1
    }
  },
  45235: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      const Zx = px * px * 4,
        Px = xx[0].layers,
        Ux = Px * (xx.length - 1) + xx[xx.length - 1].layers,
        bx = new Uint8Array(Ux * Zx);
      xx.forEach(((px, gx) => {
        const Ux = gx + 1 < xx.length ? Math.min(px.layers, Px) : px.layers;
        bx.set(new Uint8Array(px.pixels.buffer, px.pixels.byteOffset, Ux * Zx), gx * Px * Zx)
      }));
      const Fx = Math.max(1, Math.min(Ux, gx || Ux));
      if (Fx === Ux) return [{
        pixels: bx,
        layers: Ux
      }];
      const fx = [];
      for (let zx = 0; zx < Ux; zx += Fx) {
        const xx = Math.min(Ux, zx + Fx);
        fx.push({
          pixels: bx.slice(zx * Zx, xx * Zx),
          layers: xx - zx
        })
      }
      return fx
    }
    gx.d(px, {
      e: () => Zx,
      f: () => Ux
    });
    const Px = new WeakMap;

    function Ux(xx, px, gx) {
      var Zx, Ux;
      const bx = null !== (Zx = Px.get(xx)) && void 0 !== Zx ? Zx : new Map;
      Px.set(xx, bx);
      const Fx = null !== (Ux = bx.get(px[0])) && void 0 !== Ux ? Ux : [];
      bx.set(px[0], Fx);
      const fx = Fx.find((xx => xx.urls.length === px.length && xx.urls.every(((xx, gx) => xx === px[gx]))));
      if (fx) return fx.built;
      const zx = {
        urls: [...px],
        built: gx()
      };
      return Fx.push(zx), zx.built.catch((() => {
        Fx.splice(Fx.indexOf(zx), 1)
      })), zx.built
    }
  },
  57027: (xx, px, gx) => {
    function Zx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const px = new Set;
      return (gx, Zx) => {
        px.has(gx) || (px.add(gx), console.warn(xx + Zx))
      }
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  57078: (xx, px, gx) => {
    gx.d(px, {
      createLiteRendererAsync: () => mk,
      liteBabylonBackend: () => tx,
      setPipelineFailureHook: () => Fp
    });
    var Zx = gx(40777),
      Px = gx(41127),
      Ux = gx(41532),
      bx = gx(40833),
      Fx = gx(41541);
    class fx extends Fx.b {
      constructor() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        super(...px), this.color = new Zx.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: px[0].pG().getUniqueId(),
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
          needAlphaBlendingForMesh: xx => xx.visibility < 1 || xx.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const zx = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      kx = xx => 1 << zx.indexOf(xx),
      sx = kx("VERTEXCOLOR"),
      ax = kx("INSTANCES"),
      wx = kx("THIN_INSTANCES"),
      Nx = kx("INSTANCESCOLOR"),
      lx = kx("FOG"),
      Ix = kx("LITE_FRONT_LAYER");

    function cx(xx, px, gx, Zx) {
      let Px = 0;
      return xx.isVerticesDataPresent("color") && (Px |= sx), "none" !== px && (Px |= ax), "thin" === px && (Px |= wx, xx.isVerticesDataPresent("instanceColor") && (Px |= Nx)), Zx.fogEnabled && xx.applyFog && 0 !== Zx.fogMode && (Px |= lx), gx >= 1 && (Px |= Ix), Px
    }

    function vx(xx, px) {
      xx.updateColor4("color", px.color, px.alpha)
    }
    var dx = gx(41460),
      Yx = gx(40926);
    var qx = gx(40844),
      hx = gx(40791),
      nx = gx(41442),
      ox = gx(41455),
      Lx = gx(40822),
      Tx = gx(40826),
      Cx = gx(40835);
    const Hx = hx.e.GLSL;
    class Bx {
      constructor(xx, px) {
        this.name = xx, this.Rl = px, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.sG = {
          addOnce: xx => {
            this.disposers.push(xx)
          }
        }, this.uniqueId = px.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      pG() {
        return this.Rl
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
      needAlphaBlendingForMesh(xx) {
        return (0, Lx.X)(this.model, xx.visibility, xx.hasVertexAlpha)
      }
      needAlphaTestingForMesh(xx) {
        return (0, Lx.Y)(this.model, xx.visibility, xx.hasVertexAlpha)
      }
      dispose() {
        (0, Yx.n)(this);
        for (const xx of this.disposers.splice(0)) xx()
      }
      get model() {
        return (0, Lx.db)(this)
      }
    }
    const ex = new WeakSet;

    function Xx(xx) {
      return ex.has(xx)
    }

    function yx(xx) {
      ex.add(xx)
    }
    const Dx = {
      create: (xx, px) => ((0, qx.p)(xx, new Bx(xx.name, px)), Tx.d.defines()),
      write: () => {},
      addFeature: (xx, px) => {
        const gx = xx.mirror;
        px.feature === ox.j && px.state.dirLightCount > 0 && (xx.disableLighting = !0, (0, Lx.$)(xx)), "BLOXD_LIGHTING" in px.defines && (0, Yx.k)(gx), px.feature === nx.g && ((0, dx.i)(px.state, Hx), function(xx, px) {
          const gx = xx.pG().uN();
          setTimeout((() => {
            gx.atlasArrays(px.sources).then((gx => {
              (0, dx.d)(xx, px, gx.map((xx => ({
                atlas: xx,
                layers: xx.layers
              }))), gx[0].layerWidth, Hx)
            })).catch((xx => {
              console.error("Failed to build the atlas's texture arrays", xx)
            }))
          }))
        }(gx, px.state))
      },
      texture: (xx, px, gx) => {
        let {
          data: Zx,
          sets: Px
        } = gx;
        var Ux;
        (yx(xx), Zx) && (xx.uvSet = null !== (Ux = null === Px || void 0 === Px ? void 0 : Px.coordinatesIndex) && void 0 !== Ux ? Ux : 0, (0, qx.V)(xx.matrix, null !== Px && void 0 !== Px ? Px : {}))
      },
      cube: yx,
      canvas: (xx, px, gx) => {
        let {
          width: Zx,
          height: Px,
          mipmaps: Ux,
          samplingMode: bx = Cx.h.trilinear,
          hasAlpha: Fx = !1,
          wrap: fx = Cx.e.clamp
        } = gx;
        const zx = function(xx) {
            return xx.getContext("2d", {
              willReadFrequently: !0
            }), xx
          }(xx.uN().createCanvas(Zx, Px)),
          kx = new Cx.i("2d", {
            kind: "canvas",
            width: Zx,
            height: Px,
            canvas: zx
          }, {
            samplingMode: bx,
            wrapU: fx,
            wrapV: fx,
            noMipmap: !Ux,
            invertY: !0
          });
        return kx.hasAlpha = Fx, yx(kx), kx
      }
    };
    var Jx = gx(40945),
      Qx = gx(40693);
    class Kx {
      constructor(xx, px, gx) {
        this.engine = xx, this.clearColor = px, this.ambientColor = gx, this.onBeforeRenderObservable = new Qx.d, this.onBeforeCameraRenderObservable = new Qx.d, this.onAfterRenderObservable = new Qx.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.jH = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      uN() {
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
      addPendingData(xx) {
        this.pending.push(xx)
      }
      removePendingData(xx) {
        const px = this.pending.indexOf(xx); - 1 !== px && this.pending.splice(px, 1)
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

    function Wx() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const tx = {
      YUx: Wx,
      ezx: (xx, px) => {
        const gx = new Kx(xx.engine, Zx.b.FromArray(px.clearColor), Zx.Color3.FromArray(px.ambientColor));
        (0, bx.d)(Dx, gx), xx.Rl = gx,
          function(xx, px) {
            const gx = Object.assign((0, Jx.k)(xx, "camera"), {
              layerMask: 268435455
            });
            xx.model.nodes.setWorldSource(gx.row, xx.model.view.worldMatrix), xx.camera = px.activeCamera = gx
          }(xx, gx), (0, Px.l)(xx, ((xx, px, gx) => (0, Ux.h)(xx, px, gx, Fx.b)))
      },
      Lzx: () => {},
      setBabylonFog: () => {},
      Dzx: Wx,
      Wzx: () => {},
      linesFromArrays: (xx, px, gx) => (0, Ux.h)(xx, px, gx, fx),
      Al: () => {},
      Kzx: Wx
    };
    var Ox = gx(57133),
      Vx = gx(57140),
      Mx = gx(57152);
    class Gx {
      constructor(xx) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const px = new Promise((xx => {
          this.refused = xx
        }));
        this.deviceLost = Promise.race([xx, px]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(xx) {
        (function(xx) {
          const {
            name: px,
            message: gx
          } = null !== xx && void 0 !== xx ? xx : {};
          return "InvalidStateError" === px && "string" === typeof gx && gx.startsWith("GPUDevice.")
        })(xx) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: xx.message,
          framesRefused: !0
        }))
      }
    }
    var Sx = gx(45235),
      ux = gx(42454);

    function ix(xx) {
      return Math.max(4, 4 * Math.ceil(xx / 4))
    }

    function rx(xx, px, gx, Zx) {
      const Px = xx.createBuffer({
        label: Zx,
        size: ix(px.byteLength),
        usage: gx,
        mappedAtCreation: !0
      });
      return new Uint8Array(Px.getMappedRange(), 0, px.byteLength).set(new Uint8Array(px.buffer, px.byteOffset, px.byteLength)), Px.unmap(), Px
    }

    function mx(xx, px) {
      return Math.floor(Math.log2(Math.max(xx, px))) + 1
    }

    function Ex(xx, px, gx, Zx, Px, Ux) {
      const bx = xx.createTexture({
          label: Ux,
          size: {
            width: gx,
            height: Zx,
            depthOrArrayLayers: Px
          },
          format: "rgba8unorm",
          mipLevelCount: mx(gx, Zx),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Fx = (px, gx, Zx, Ux) => {
          xx.queue.writeTexture({
            texture: bx,
            mipLevel: gx
          }, px, {
            bytesPerRow: 4 * Zx,
            rowsPerImage: Ux
          }, {
            width: Zx,
            height: Ux,
            depthOrArrayLayers: Px
          })
        };
      Fx(px, 0, gx, Zx);
      let fx = 1;
      for (const zx of function*(xx, px, gx, Zx) {
          let Px = xx,
            Ux = px,
            bx = gx;
          for (; Ux > 1 || bx > 1;) {
            const xx = Math.max(1, Ux >> 1),
              px = Math.max(1, bx >> 1),
              gx = new Uint8Array(xx * px * Zx * 4),
              Fx = 4 * Ux;
            let fx = 0;
            for (let zx = 0; zx < Zx; zx++) {
              const Zx = zx * Fx * bx;
              for (let zx = 0; zx < px; zx++) {
                const px = Zx + Math.min(2 * zx, bx - 1) * Fx,
                  kx = Zx + Math.min(2 * zx + 1, bx - 1) * Fx;
                for (let Zx = 0; Zx < xx; Zx++) {
                  const xx = 4 * Math.min(2 * Zx, Ux - 1),
                    bx = 4 * Math.min(2 * Zx + 1, Ux - 1);
                  for (let Zx = 0; Zx < 4; Zx++) gx[fx++] = Px[px + xx + Zx] + Px[px + bx + Zx] + Px[kx + xx + Zx] + Px[kx + bx + Zx] + 2 >> 2
                }
              }
            }
            yield {
              data: gx,
              width: xx,
              height: px
            }, Px = gx, Ux = xx, bx = px
          }
        }(px, gx, Zx, Px)) Fx(zx.data, fx++, zx.width, zx.height);
      return bx
    }
    const jx = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function Rx(xx) {
      if (xx.startsWith("data:")) {
        const px = xx.search(/[;,]/);
        return `data:${px>5?xx.slice(5,px):""} URL of ${xx.length} characters`
      }
      return xx.length > 80 ? `${xx.slice(0,80)}...` : xx
    }
    async function Ax(xx) {
      const px = await fetch(xx);
      if (!px.ok) throw new Error(`${Rx(xx)}: ${px.status} ${px.statusText}`);
      return createImageBitmap(await px.blob(), jx)
    }
    async function xp(xx) {
      const px = await Ax(xx),
        gx = new OffscreenCanvas(px.width, px.height),
        Zx = gx.getContext("2d", {
          willReadFrequently: !0
        });
      if (!Zx) throw new Error("No 2D context to decode an image");
      Zx.drawImage(px, 0, 0);
      const {
        data: Px
      } = Zx.getImageData(0, 0, px.width, px.height);
      return px.close(), {
        pixels: new Uint8Array(Px.buffer, Px.byteOffset, Px.byteLength),
        width: gx.width,
        height: gx.height
      }
    }

    function pp(xx, px) {
      return (0, Sx.f)(xx, px.urls, (async () => {
        const gx = await Promise.all(px.urls.map((async (xx, gx) => {
            var Zx, Px, Ux, bx, Fx;
            return null !== (bx = null !== (Px = null === (Ux = px.pixels) || void 0 === Ux ? void 0 : Ux[gx]) && void 0 !== Px ? Px : null, Fx = px.layerWidth, Zx = null !== bx && void 0 !== bx && bx.byteLength && Fx && bx.byteLength % (Fx * Fx * 4) === 0 ? {
              pixels: bx,
              layerWidth: Fx,
              layers: bx.byteLength / (Fx * Fx * 4)
            } : null) && void 0 !== Zx ? Zx : await async function(xx) {
              const {
                pixels: px,
                width: gx
              } = await xp(xx);
              return {
                pixels: px,
                layerWidth: gx,
                layers: px.byteLength / (gx * gx * 4)
              }
            }(xx)
          }))),
          Zx = gx[0].layerWidth;
        return (0, Sx.e)(gx, Zx, xx.limits.maxTextureArrayLayers).map(((gx, Px) => {
          let {
            pixels: Ux,
            layers: bx
          } = gx;
          return {
            texture: Ex(xx, Ux, Zx, Zx, bx, `atlas-${Px}-${Rx(px.urls[0])}`),
            layerWidth: Zx,
            layers: bx
          }
        }))
      }))
    }
    const gp = new Map([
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
      Zp = new Map([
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

    function Pp(xx) {
      for (const px of (0, ux.j)(xx))
        if (!Zp.has((0, ux.g)(px))) return !1;
      return !0
    }

    function Up(xx) {
      const px = Zp.get(xx);
      if (!px) return null;
      const [gx, Zx, Px] = px;
      return {
        srcFactor: gp.get(gx),
        dstFactor: gp.get(Zx),
        operation: Px
      }
    }
    let bp = null;

    function Fp(xx) {
      bp = xx
    }
    const fp = new WeakSet;

    function zp(xx) {
      return fp.has(xx)
    }

    function kp(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Ux;
      zp(xx) || (null === (Ux = bp) || void 0 === Ux || Ux(px, gx, Zx, Px))
    }
    class sp {
      constructor(xx) {
        this.resources = xx, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let px = 0; px < 4; px++) this.inputs[`world${px}`] = new Np(this.matrixKey, 16 * px, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(xx, px) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, xx, !0), px && this.resources.vertexBufferCreated(this.attributesKey, px, !0)
      }
    }
    class ap extends sp {
      constructor(xx, px, gx) {
        super(xx), this.mesh = px, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const Zx = this.inputs;
        let Px = 0;
        for (const {
            size: bx
          }
          of gx) Px += bx;
        for (const {
            name: bx,
            offset: Fx,
            size: fx,
            type: zx
          }
          of gx) Zx[bx] = new Np(this.attributesKey, 4 * Fx, 4 * Px, fx, !0, zx);
        this.rowStride = Px, xx.Zgx.set(px, this);
        const Ux = px.isVerticesDataPresent;
        px.isVerticesDataPresent = (xx, gx) => xx in Zx || Ux.call(px, xx, gx)
      }
      attach(xx, px) {
        this.matrices = xx, this.attributes = px, this.bind(xx, px), this.mirror(xx, xx.length, xx.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      Jgx(xx) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, xx ? 64 * xx : void 0)
      }
      Qgx() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(xx, px) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * xx, 16 * px)
      }
      attributeRows(xx, px) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, xx * this.rowStride, px * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(xx, px, gx) {
        const Zx = this.mesh._thinInstanceDataStorage;
        Zx.matrixData = xx, Zx.matrixBufferSize = px, Zx.worldMatrices = null, Zx.instancesCount = gx
      }
    }
    class wp extends sp {
      constructor(xx, px, gx) {
        var Zx, Px, Ux, bx;
        super(xx), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.interleavedKinds) && void 0 !== Zx ? Zx : null, this.offsets = null !== (Px = null === gx || void 0 === gx ? void 0 : gx.interleavedOffsets) && void 0 !== Px ? Px : [], this.rowStride = null !== (Ux = null === gx || void 0 === gx ? void 0 : gx.interleavedRowStride) && void 0 !== Ux ? Ux : 0, null === (bx = this.layout) || void 0 === bx || bx.forEach(((xx, px) => {
          this.inputs[xx] = new Np(this.attributesKey, 4 * this.offsets[px], 4 * this.rowStride, gx.strides[xx])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), xx.batchUploads.set(px, this), px.sG.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(xx) {
        const px = this.packedBatch;
        return px.renderSelf ? 0 === xx ? this.packedSource : px.instances[xx - 1] : px.instances[xx]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(xx, px, gx, Zx) {
        const Px = (px.renderSelf ? 1 : 0) + px.rows.length;
        if (this.frame = Zx, this.count = Px, this.packedSource = xx, this.packedBatch = px, 0 === Px) return;
        if (xx.getWorldMatrix(), 16 * Px > this.matrices.length) {
          let xx = this.matrices.length / 16;
          for (; xx < Px;) xx *= 2;
          this.matrices = new Float32Array(16 * xx), this.attributes &&= new Float32Array(xx * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Ux = 0;
        px.renderSelf && this.packRow(Ux++, xx, px.row, gx);
        for (let bx = 0; bx < px.rows.length; bx++) this.packRow(Ux++, px.instances[bx], px.rows[bx], gx);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * Px), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, Px * this.rowStride)
      }
      packRow(xx, px, gx, Zx) {
        const Px = this.matrices;
        if (gx < 0) Px.set(px.getWorldMatrix().m, 16 * xx);
        else
          for (let zx = 0; zx < 16; zx++) Px[16 * xx + zx] = Zx[16 * gx + zx];
        const Ux = this.attributes;
        if (!Ux) return;
        const bx = px.Qm,
          Fx = this.layout;
        for (let zx = 0; zx < Fx.length; zx++) {
          var fx;
          const px = null !== (fx = bx[Fx[zx]]) && void 0 !== fx ? fx : 0,
            gx = xx * this.rowStride + this.offsets[zx];
          px.toArray ? px.toArray(Ux, gx) : px.copyToArray ? px.copyToArray(Ux, gx) : Ux[gx] = px
        }
      }
    }
    class Np {
      constructor(xx, px, gx, Zx) {
        let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = xx, this.byteOffset = px, this.byteStride = gx, this.size = Zx, this.instanced = Px, this.type = Ux, this.normalized = bx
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
    const lp = "CANVAS_ALPHA_ONE",
      Ip = `override ${lp}: bool = false;`,
      cp = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function vp(xx, px, gx) {
      var Zx;
      let Px = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cp;
      const bx = null !== (Zx = px._colorFormat) && void 0 !== Zx ? Zx : "bgra8unorm",
        Fx = Px ? 15 : 0;
      return gx ? {
        ...xx,
        targets: [{
          format: bx,
          blend: {
            color: gx,
            alpha: Ux
          },
          writeMask: Fx
        }]
      } : {
        ...xx,
        constants: {
          ...xx.constants,
          [lp]: 1
        },
        targets: [{
          format: bx,
          writeMask: Fx
        }]
      }
    }

    function dp(xx, px) {
      xx._renderables.push(px)
    }

    function Yp(xx) {
      return xx._device
    }

    function qp(xx) {
      var px, gx;
      return null !== (px = null === (gx = xx._frameGraph) || void 0 === gx ? void 0 : gx._tasks) && void 0 !== px ? px : []
    }

    function hp(xx) {
      return xx._currentEncoder
    }

    function np(xx) {
      return xx.createBindGroupLayout({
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
    const op = "greater-equal",
      Lp = 2e5,
      Tp = 1e5,
      Cp = new WeakMap;

    function Hp(xx, px) {
      let gx = Cp.get(xx);
      if (!gx) {
        gx = {
          module: xx.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, Cp.set(xx, gx)
      }
      const Zx = `${px._colorFormat}|${px._depthStencilFormat}|${px._sampleCount}`;
      let Px = gx.pipelines.get(Zx);
      if (!Px) {
        var Ux;
        const {
          module: bx
        } = gx;
        Px = xx.createRenderPipeline({
          label: `placeholder ${Zx}`,
          layout: xx.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: bx,
            entryPoint: "v"
          },
          fragment: {
            module: bx,
            entryPoint: "f",
            targets: [{
              format: null !== (Ux = px._colorFormat) && void 0 !== Ux ? Ux : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: px._depthStencilFormat ? {
            format: px._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: px._sampleCount
          }
        }), gx.pipelines.set(Zx, Px)
      }
      return Px
    }

    function Bp(xx, px, gx) {
      const Zx = px.eye,
        Px = px.viewMatrix;
      xx[0] = Zx[0] + Px[2] * gx, xx[1] = Zx[1] + Px[6] * gx, xx[2] = Zx[2] + Px[10] * gx
    }
    var ep = gx(41587),
      Xp = gx(57027),
      yp = gx(40803),
      Dp = gx(39596),
      Jp = gx(42481);
    const Qp = Math.PI,
      Kp = Qp / 1.95,
      Wp = [5e-4 / 94, 125e-7, 5e-4 / 18],
      tp = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((xx => {
        let [px, gx] = xx;
        return .434 * Qp * Math.pow(2 * Qp / px, 2) * gx
      }));

    function Op(xx, px, gx) {
      const {
        up: Zx,
        mieDirectionalG: Px
      } = xx, Ux = 1 - Gp(1 - Math.exp(px[1] / 45e4), 0, 1), bx = xx.rayleigh - (1 - Ux), Fx = Math.hypot(px[0], px[1], px[2]), fx = Fx > 0 ? 1 / Fx : 0, zx = gx.sunDir;
      for (let wx = 0; wx < 3; wx++) zx[wx] = px[wx] * fx;
      const kx = zx[0] * Zx[0] + zx[1] * Zx[1] + zx[2] * Zx[2],
        sx = 1e3 * Math.max(0, 1 - Math.exp(-(Kp - Math.acos(Gp(kx, -1, 1))) / 1.5));
      gx.sunE = sx;
      const ax = .2 * xx.turbidity * 1e-17 * xx.mieCoefficient;
      for (let wx = 0; wx < 3; wx++) {
        const xx = Wp[wx] * bx,
          px = tp[wx] * ax,
          Zx = sx / (xx + px);
        gx.inScatterR[wx] = xx * Zx, gx.inScatterM[wx] = px * Zx, gx.extinctionBeta[wx] = 8400 * xx + 1250 * px
      }
      return gx.sunsetMix = Gp(Math.pow(1 - kx, 5), 0, 1), gx.sunDiscE = 19e3 * sx, gx.mieScale = (1 - Px * Px) / (4 * Qp), gx.mieBase = 1 + Px * Px, gx.mieSlope = 2 * Px, gx
    }
    const Vp = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const Mp = 1 / function(xx) {
      const {
        A: px,
        B: gx,
        C: Zx,
        D: Px,
        E: Ux,
        F: bx
      } = Vp;
      return (xx * (px * xx + Zx * gx) + Px * Ux) / (xx * (px * xx + gx) + Px * bx) - Ux / bx
    }(1e3);

    function Gp(xx, px, gx) {
      return Math.min(Math.max(xx, px), gx)
    }
    const Sp = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      ip = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${Sp};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      rp = ip.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function mp(xx, px) {
      return px ? `${px}${xx[0].toUpperCase()}${xx.slice(1)}` : xx
    }

    function Ep(xx) {
      return ip.replace(new RegExp(`\\b(${rp.join("|")})\\b`, "g"), (px => mp(px, xx)))
    }

    function jp(xx, px, gx) {
      return {
        position: px,
        exposure: `${xx}.exposure`,
        turbidity: `${xx}.turbidity`,
        rayleigh: `${xx}.rayleigh`,
        zenithOffset: `${xx}.zenithOffset`,
        tint: gx
      }
    }
    const Rp = [128, 64],
      Ap = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function xg(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !Zx;
      const Ux = xx => mp(xx, Zx),
        {
          position: bx,
          exposure: Fx,
          turbidity: fx,
          rayleigh: zx,
          zenithOffset: kx,
          tint: sx
        } = px,
        ax = `let radiance = ${Ux("earthSkyRadiance")}(${Ux("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${kx}), ${xx}.sun, ${xx}.up, ${fx}, ${zx}, ${xx}.mieStrength, ${xx}.mieFocus));`;
      if (!Px) return `\tlet toSky = ${bx} - ${xx}.viewFrom;\n\t${ax}\n\t${gx} = ${Ux("earthSkyColour")}(radiance, ${Fx}) * ${sx};\n`;
      const [wx, Nx] = Rp, {
        texture: lx,
        sampler: Ix
      } = !0 === Px ? Ap : Px;
      return `\tlet toSky = ${bx} - ${xx}.viewFrom;\n\tlet cosTheta = dot(toSky, ${xx}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${kx};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${xx}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${lx}, ${Ix}, (uv * vec2f(${wx-1}.0, ${Nx-1}.0) + 0.5) / vec2f(${wx}.0, ${Nx}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Ux("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${ax}\n\t\tlutColour = ${Ux("earthSkyColour")}(radiance, ${Fx});\n\t}\n\t${gx} = lutColour * ${sx};\n`
    }

    function pg(xx, px) {
      return `fn ${xx}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${px}.y;\n\tlet fogEnd = ${px}.z;\n\tlet fogDensity = ${px}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${px}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${px}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${px}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var gg = gx(8713);
    const Zg = new Map([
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

    function Pg(xx, px) {
      const gx = new Map;
      let Zx = 0;
      const Px = [],
        Ux = [],
        bx = [];
      for (const zx of px) {
        var Fx, fx;
        const px = null !== (Fx = zx.type.trim().split(/\s+/).pop()) && void 0 !== Fx ? Fx : zx.type,
          kx = Zg.get(px);
        if (!kx) throw new Error(`Lite: no uniform layout for ${zx.name}: ${zx.type}`);
        const sx = null !== (fx = zx.arraySize) && void 0 !== fx ? fx : 0,
          ax = sx ? 4 : kx.align;
        Zx = Math.ceil(Zx / ax) * ax;
        const wx = sx ? 4 * Math.ceil(kx.floats / 4) : kx.floats;
        if (gx.set(zx.name, {
            offset: Zx,
            floats: kx.floats,
            arraySize: sx,
            stride: wx
          }), sx && kx.floats <= 2) {
          const px = `${xx}_${bx.length}_strided`;
          Ux.push(`struct ${px} {\n\t@size(16) el: ${kx.wgsl},\n}`), bx.push(zx.name), Px.push(`\t@align(16) ${zx.name}: array<${px}, ${sx}>,`)
        } else sx ? Px.push(`\t@align(16) ${zx.name}: array<${kx.wgsl}, ${sx}>,`) : Px.push(`\t${zx.name}: ${kx.wgsl},`);
        Zx += sx ? wx * sx : kx.floats
      }
      return {
        slots: gx,
        floats: Math.max(4, 4 * Math.ceil(Zx / 4)),
        wgsl: `${Ux.join("\n")}\nstruct ${xx} {\n${Px.join("\n")}\n}\n`,
        stridedArrays: bx
      }
    }
    const Ug = [{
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
      bg = "BloxdSpSkyUniforms",
      Fg = [{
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
      }, ...Ug],
      fg = Pg(bg, [...Fg, {
        name: "sunDir",
        type: "vec3"
      }]),
      zg = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      kg = 0,
      sg = 1,
      ag = 2,
      wg = "bloxdSpSky",
      Ng = "bloxdSpScatter",
      lg = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function Ig(xx, px) {
      const gx = `${Dp.h}.lit != 0u`,
        Zx = {
          ...px,
          luminance: `${xx}.exposure`,
          turbidity: `${xx}.turbidity`,
          rayleigh: `${xx}.rayleigh`,
          yCameraOffset: `${xx}.zenithOffset.y`,
          fogColour: `${xx}.fogColour`,
          sunOpacity: `${xx}.sunOpacity`,
          moonOpacity: `${xx}.moonOpacity`,
          starOpacity: `${xx}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${xx}.skyLightColour, ${gx})`,
          ambientLightColour: `select(vec3f(1.0), ${xx}.ambientLightColour, ${gx})`
        };
      return `BloxdSkyIn(${lg.map((xx=>Zx[xx])).join(", ")})`
    }

    function cg(xx, px, gx) {
      const Zx = function(xx, px) {
          return {
            position: `${xx}.position`,
            exposure: `${xx}.luminance`,
            turbidity: `${xx}.turbidity`,
            rayleigh: `${xx}.rayleigh`,
            zenithOffset: `vec3f(${px}.zenithOffset.x, ${xx}.yCameraOffset, ${px}.zenithOffset.z)`,
            tint: `${xx}.tint`
          }
        }("bloxdSpIn", xx),
        Px = jp(xx, Zx.position, Zx.tint),
        Ux = Object.keys(Zx).filter((xx => Zx[xx] !== Px[xx])).map((xx => `all(vec3f(${Zx[xx]}) == vec3f(${Px[xx]}))`)),
        bx = xg(xx, Px, "let bloxdSpPlain", !0 === gx ? "" : px, gx);
      return `fn ${gg.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Ux.join(" && ")}) {\n${bx.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${xg(xx,Zx,"let bloxdSpColour",px)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const vg = "bloxdSpSkyPixel";

    function dg(xx, px) {
      return xx ? `\n\t${vg} = ${px};\n` : ""
    }
    const Yg = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${wg}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${wg}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${wg}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${wg}.cubeLevel;\n`;

    function qg(xx, px) {
      if (!xx) return "";
      const gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!px) return `fn ${gg.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${gg.g}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${gx}`;
      const Zx = Dp.d,
        Px = Dp.w,
        Ux = wg;
      return `${fg.wgsl}@group(${Zx}) @binding(${Px.lookup}) var ${zg.texture}: texture_2d<f32>;\n@group(${Zx}) @binding(${Px.lookupSampler}) var ${zg.sampler}: sampler;\n@group(${Zx}) @binding(${Px.uniform}) var<uniform> ${Ux}: ${bg};\n@group(${Zx}) @binding(${Px.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${Zx}) @binding(${Px.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${vg}: vec2f;\n${Ep(Ng)}${pg("bloxdSpSkyFog",`${Ux}.fogInfos`)}\n${cg(wg,Ng,zg)}${gx}fn ${gg.g}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Ux}.kind == ${sg}.0) {\n${function(xx){return`\t\tlet bloxdSpFrom = ${wg}.viewFrom - ${wg}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${wg}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${wg}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${Ig(wg,{position:`${wg}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:vg,tint:`${wg}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${xx}(bloxdSpIn).colour;\n`}(xx)}\t}\n\tif (${Ux}.kind == ${ag}.0) {\n${Yg}\t}\n\treturn ${Ux}.clear;\n}\n`
    }
    const hg = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function ng(xx, px) {
      const gx = new Map(px),
        Zx = [],
        Px = [],
        Ux = () => 0 === Px.length || Px[Px.length - 1].active;
      let bx = null;
      const Fx = () => {
        const xx = [...gx].filter((xx => {
            let [, px] = xx;
            return !0 !== px
          })),
          px = xx.map((xx => {
            let [px] = xx;
            return px
          })).join("|");
        bx = xx.length ? new RegExp(`\\b(${px})\\b`, "g") : null
      };
      Fx();
      for (const fx of xx.split("\n")) {
        const xx = hg.exec(fx);
        if (!xx) {
          Ux() && Zx.push(bx ? og(fx, bx, gx) : fx);
          continue
        }
        const px = xx[1],
          zx = xx[2].trim();
        if ("ifdef" === px || "ifndef" === px || "if" === px) {
          const xx = Ux(),
            Zx = "if" === px ? Lg(zx, gx) : gx.has(zx) === ("ifdef" === px);
          Px.push({
            active: xx && Zx,
            parentActive: xx,
            taken: Zx
          })
        } else if ("elif" === px || "else" === px) {
          const xx = Px[Px.length - 1];
          if (!xx) throw new Error(`#${px} without #if`);
          const Zx = !xx.taken && ("else" === px || Lg(zx, gx));
          xx.active = xx.parentActive && Zx, xx.taken = xx.taken || Zx
        } else if ("endif" === px) {
          if (!Px.pop()) throw new Error("#endif without #if")
        } else if (Ux()) {
          const [xx, ...Zx] = zx.split(/\s+/);
          "undef" === px ? gx.delete(xx) : gx.set(xx, !Zx.length || Zx.join(" ")), Fx()
        }
      }
      if (Px.length) throw new Error("Unterminated #if");
      return Zx.join("\n")
    }

    function og(xx, px, gx) {
      return xx.replace(px, (xx => {
        const px = gx.get(xx);
        return "string" === typeof px ? px : xx
      }))
    }

    function Lg(xx, px) {
      var gx;
      const Zx = null !== (gx = xx.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== gx ? gx : [];
      let Px = 0;
      const Ux = () => Zx[Px],
        bx = () => Zx[Px++],
        Fx = xx => {
          const gx = /^\d/.test(xx) ? xx : px.get(xx);
          return "string" === typeof gx ? parseInt(gx) : Number.NaN
        },
        fx = () => {
          const xx = bx();
          if ("!" === xx) return !fx();
          if ("(" === xx) {
            const xx = kx();
            return bx(), xx
          }
          if ("defined" === xx) {
            const xx = "(" === Ux();
            xx && bx();
            const gx = bx();
            return xx && bx(), px.has(gx)
          }
          const gx = Ux();
          if ("==" === gx || "!=" === gx || ">" === gx || "<" === gx || ">=" === gx || "<=" === gx) {
            bx();
            const px = Fx(xx),
              Zx = Fx(bx());
            if (Number.isNaN(px) || Number.isNaN(Zx)) return !1;
            switch (gx) {
              case "==":
                return px === Zx;
              case "!=":
                return px !== Zx;
              case ">":
                return px > Zx;
              case "<":
                return px < Zx;
              case ">=":
                return px >= Zx;
              default:
                return px <= Zx
            }
          }
          return px.has(xx)
        },
        zx = () => {
          let xx = fx();
          for (;
            "&&" === Ux();) {
            bx();
            const px = fx();
            xx = xx && px
          }
          return xx
        },
        kx = () => {
          let xx = zx();
          for (;
            "||" === Ux();) {
            bx();
            const px = zx();
            xx = xx || px
          }
          return xx
        },
        sx = kx();
      if (Px !== Zx.length) throw new Error(`Cannot evaluate #if ${xx}`);
      return sx
    }
    var Tg = gx(40908),
      Cg = gx(41032),
      Hg = gx(41040);
    const Bg = 32,
      eg = [10, 3, 10],
      Xg = [21, 7, 21],
      yg = Xg[0] * Xg[1] * Xg[2],
      Dg = 0,
      Jg = 1,
      Qg = 2,
      Kg = 3,
      Wg = 64,
      tg = 512,
      Og = 4 * yg,
      Vg = 1536,
      Mg = Og + yg * Vg,
      Gg = 1073741824,
      Sg = Mg + 1;

    function ug(xx, px) {
      const gx = xx % px;
      return gx < 0 ? gx + px : gx
    }

    function ig(xx, px, gx) {
      return Zx = ug(xx, Xg[0]), Px = ug(px, Xg[1]), Ux = ug(gx, Xg[2]), Zx + Xg[0] * (Px + Xg[1] * Ux);
      var Zx, Px, Ux
    }

    function rg(xx, px, gx) {
      return xx + 8 * (px + 8 * gx)
    }

    function mg(xx, px, gx) {
      return xx + 4 * (px + 4 * gx)
    }
    const Eg = 65535,
      jg = 0,
      Rg = 1,
      Ag = 2,
      xZ = 3;

    function pZ(xx) {
      return Math.ceil(xx * xx / 32)
    }
    const gZ = 8192,
      ZZ = 1 << 18,
      PZ = 65536,
      UZ = 294912,
      bZ = 128,
      FZ = 4096,
      fZ = 16,
      zZ = 16385,
      kZ = 81921,
      sZ = 147457,
      aZ = 4194304;
    const wZ = [0, 0, 0],
      NZ = [0, 0, 0];

    function lZ(xx, px, gx, Zx) {
      ! function(xx, px, gx) {
        const [Zx, Px, Ux] = [xx[0], xx[1], xx[2]];
        let bx, Fx, fx;
        Math.abs(Px) < .99 ? (bx = Ux, Fx = 0, fx = -Zx) : (bx = -Px, Fx = Zx, fx = 0);
        const zx = Math.hypot(bx, Fx, fx);
        px[0] = bx / zx, px[1] = Fx / zx, px[2] = fx / zx, gx[0] = Px * px[2] - Ux * px[1], gx[1] = Ux * px[0] - Zx * px[2], gx[2] = Zx * px[1] - Px * px[0]
      }(Zx, wZ, NZ);
      const Px = 1 / 32;
      for (const [Ux, bx] of [
          [0, wZ],
          [4, NZ]
        ]) {
        for (let gx = 0; gx < 3; gx++) xx[px + Ux + gx] = bx[gx] * Px;
        xx[px + Ux + 3] = -(bx[0] * gx[0] + bx[1] * gx[1] + bx[2] * gx[2]) * Px
      }
    }
    class IZ {
      constructor() {
        this.words = new Uint32Array(sZ), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      vs(xx, px) {
        this.parts = 0, this.refs = 0, this.view = xx, this.viewAt = px;
        const gx = xx[px + 1] * xx[px + 6] - xx[px + 2] * xx[px + 5],
          Zx = xx[px + 2] * xx[px + 4] - xx[px] * xx[px + 6],
          Px = xx[px] * xx[px + 5] - xx[px + 1] * xx[px + 4],
          Ux = Math.hypot(gx, Zx, Px) || 1;
        this.light[0] = gx / Ux, this.light[1] = Zx / Ux, this.light[2] = Px / Ux
      }
      add(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= FZ || ! function(xx, px, gx) {
            const Zx = xx[px],
              Px = xx[px + 1],
              Ux = xx[px + 2],
              bx = xx[px + 3],
              Fx = xx[px + 4],
              fx = xx[px + 5],
              zx = xx[px + 6],
              kx = xx[px + 7],
              sx = xx[px + 8],
              ax = xx[px + 9],
              wx = xx[px + 10],
              Nx = xx[px + 11],
              lx = xx[px + 12],
              Ix = xx[px + 13],
              cx = xx[px + 14],
              vx = xx[px + 15],
              dx = Zx * fx - Px * Fx,
              Yx = Zx * zx - Ux * Fx,
              qx = Zx * kx - bx * Fx,
              hx = Px * zx - Ux * fx,
              nx = Px * kx - bx * fx,
              ox = Ux * kx - bx * zx,
              Lx = sx * Ix - ax * lx,
              Tx = sx * cx - wx * lx,
              Cx = sx * vx - Nx * lx,
              Hx = ax * cx - wx * Ix,
              Bx = ax * vx - Nx * Ix,
              ex = wx * vx - Nx * cx,
              Xx = dx * ex - Yx * Bx + qx * Hx + hx * Cx - nx * Tx + ox * Lx;
            if (!(Math.abs(Xx) > 1e-12)) return !1;
            const yx = 1 / Xx;
            return gx[0] = (fx * ex - zx * Bx + kx * Hx) * yx, gx[1] = (Ux * Bx - Px * ex - bx * Hx) * yx, gx[2] = (Ix * ox - cx * nx + vx * hx) * yx, gx[3] = (wx * nx - ax * ox - Nx * hx) * yx, gx[4] = (zx * Cx - Fx * ex - kx * Tx) * yx, gx[5] = (Zx * ex - Ux * Cx + bx * Tx) * yx, gx[6] = (cx * qx - lx * ox - vx * Yx) * yx, gx[7] = (sx * ox - wx * qx + Nx * Yx) * yx, gx[8] = (Fx * Bx - fx * Cx + kx * Lx) * yx, gx[9] = (Px * Cx - Zx * Bx - bx * Lx) * yx, gx[10] = (lx * nx - Ix * qx + vx * dx) * yx, gx[11] = (ax * qx - sx * nx - Nx * dx) * yx, gx[12] = (fx * Tx - Fx * Hx - zx * Lx) * yx, gx[13] = (Zx * Hx - Px * Tx + Ux * Lx) * yx, gx[14] = (Ix * Yx - lx * hx - cx * dx) * yx, gx[15] = (sx * hx - ax * Yx + wx * dx) * yx, !0
          }(px, gx, this.inverse)) return;
        const {
          view: Zx,
          viewAt: Px
        } = this, Ux = gx;
        let bx = 1 / 0,
          Fx = 1 / 0,
          fx = -1 / 0,
          zx = -1 / 0,
          kx = -1 / 0;
        const [sx, ax, wx] = this.light;
        for (let qx = 0; qx < 8; qx++) {
          const gx = 1 & qx ? xx.hi[0] : xx.lo[0],
            Nx = 2 & qx ? xx.hi[1] : xx.lo[1],
            lx = 4 & qx ? xx.hi[2] : xx.lo[2],
            Ix = gx * px[Ux] + Nx * px[Ux + 4] + lx * px[Ux + 8] + px[Ux + 12],
            cx = gx * px[Ux + 1] + Nx * px[Ux + 5] + lx * px[Ux + 9] + px[Ux + 13],
            vx = gx * px[Ux + 2] + Nx * px[Ux + 6] + lx * px[Ux + 10] + px[Ux + 14],
            dx = Zx[Px] * Ix + Zx[Px + 1] * cx + Zx[Px + 2] * vx + Zx[Px + 3],
            Yx = Zx[Px + 4] * Ix + Zx[Px + 5] * cx + Zx[Px + 6] * vx + Zx[Px + 7];
          bx = Math.min(bx, dx), Fx = Math.min(Fx, Yx), fx = Math.max(fx, dx), zx = Math.max(zx, Yx), kx = Math.max(kx, sx * Ix + ax * cx + wx * vx)
        }
        if (fx < -1 || zx < -1 || bx >= 1 || Fx >= 1) return;
        const Nx = this.parts++,
          lx = this.rects;
        lx[4 * Nx] = cZ(bx), lx[4 * Nx + 1] = cZ(Fx), lx[4 * Nx + 2] = cZ(fx), lx[4 * Nx + 3] = cZ(zx);
        const Ix = this.inverse,
          {
            cell: cx,
            dims: vx,
            lo: dx
          } = xx,
          Yx = kZ + Nx * fZ;
        for (let qx = 0; qx < 3; qx++) this.floats[Yx + 4 * qx] = Ix[qx] / cx, this.floats[Yx + 4 * qx + 1] = Ix[4 + qx] / cx, this.floats[Yx + 4 * qx + 2] = Ix[8 + qx] / cx, this.floats[Yx + 4 * qx + 3] = (Ix[12 + qx] - dx[qx]) / cx;
        this.words[Yx + 12] = xx.at, this.floats[Yx + 13] = kx + .001 * (1 + Math.abs(kx)), this.words[Yx + 14] = vx[0] | vx[1] << 8 | vx[2] << 16
      }
      finish() {
        const xx = bZ,
          {
            counts: px,
            rects: gx,
            words: Zx
          } = this;
        px.fill(0);
        let Px = 0,
          Ux = 0;
        for (; Ux < this.parts; Ux++) {
          const Zx = 4 * Ux,
            bx = (gx[Zx + 2] - gx[Zx] + 1) * (gx[Zx + 3] - gx[Zx + 1] + 1);
          if (Px + bx > 65536) break;
          Px += bx;
          for (let Px = gx[Zx + 1]; Px <= gx[Zx + 3]; Px++)
            for (let Ux = gx[Zx]; Ux <= gx[Zx + 2]; Ux++) px[Px * xx + Ux]++
        }
        let bx = 0;
        for (let fx = 0; fx < 16384; fx++) Zx[fx] = bx, bx += px[fx], px[fx] = Zx[fx];
        Zx[16384] = bx;
        for (let fx = 0; fx < Ux; fx++) {
          const Px = 4 * fx;
          for (let Ux = gx[Px + 1]; Ux <= gx[Px + 3]; Ux++)
            for (let bx = gx[Px]; bx <= gx[Px + 2]; bx++) Zx[zZ + px[Ux * xx + bx]++] = fx
        }
        const Fx = this.floats;
        for (let fx = 0; fx < 16384; fx++) {
          const xx = zZ + Zx[fx],
            px = xx + Math.min(Zx[fx + 1] - Zx[fx], 64);
          for (let gx = xx + 1; gx < px; gx++) {
            const px = Zx[gx],
              Px = Fx[81934 + px * fZ];
            let Ux = gx - 1;
            for (; Ux >= xx && Fx[81934 + Zx[Ux] * fZ] < Px; Ux--) Zx[Ux + 1] = Zx[Ux];
            Zx[Ux + 1] = px
          }
        }
        this.refs = Px
      }
    }

    function cZ(xx) {
      return Math.min(127, Math.max(0, Math.floor((.5 * xx + .5) * bZ)))
    }

    function vZ(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < 4; Ux++)
        for (let bx = 0; bx < 4; bx++) Px[4 * Ux + bx] = xx[px + 4 * Ux] * gx[Zx + bx] + xx[px + 4 * Ux + 1] * gx[Zx + 4 + bx] + xx[px + 4 * Ux + 2] * gx[Zx + 8 + bx] + xx[px + 4 * Ux + 3] * gx[Zx + 12 + bx]
    }

    function dZ(xx, px, gx, Zx, Px) {
      const Ux = xx[0] - px,
        bx = xx[1] - gx,
        Fx = xx[2] - Zx,
        fx = xx[3] - px,
        zx = xx[4] - gx,
        kx = xx[5] - Zx,
        sx = xx[6] - px,
        ax = xx[7] - gx,
        wx = xx[8] - Zx;
      if (Math.min(Ux, fx, sx) > Px || Math.max(Ux, fx, sx) < -Px) return !1;
      if (Math.min(bx, zx, ax) > Px || Math.max(bx, zx, ax) < -Px) return !1;
      if (Math.min(Fx, kx, wx) > Px || Math.max(Fx, kx, wx) < -Px) return !1;
      const Nx = fx - Ux,
        lx = zx - bx,
        Ix = kx - Fx,
        cx = sx - fx,
        vx = ax - zx,
        dx = wx - kx,
        Yx = lx * dx - Ix * vx,
        qx = Ix * cx - Nx * dx,
        hx = Nx * vx - lx * cx;
      if (Math.abs(Yx * Ux + qx * bx + hx * Fx) > Px * (Math.abs(Yx) + Math.abs(qx) + Math.abs(hx))) return !1;
      const nx = [Nx, lx, Ix, cx, vx, dx, Ux - sx, bx - ax, Fx - wx];
      for (let ox = 0; ox < 3; ox++) {
        const xx = nx[3 * ox],
          px = nx[3 * ox + 1],
          gx = nx[3 * ox + 2];
        for (let Zx = 0; Zx < 3; Zx++) {
          const Nx = 0 === Zx ? 0 : 1 === Zx ? gx : -px,
            lx = 0 === Zx ? -gx : 1 === Zx ? 0 : xx,
            Ix = 0 === Zx ? px : 1 === Zx ? -xx : 0,
            cx = Nx * Ux + lx * bx + Ix * Fx,
            vx = Nx * fx + lx * zx + Ix * kx,
            dx = Nx * sx + lx * ax + Ix * wx,
            Yx = Px * (Math.abs(Nx) + Math.abs(lx) + Math.abs(Ix));
          if (Math.min(cx, vx, dx) > Yx || Math.max(cx, vx, dx) < -Yx) return !1
        }
      }
      return !0
    }
    const YZ = new Float32Array(1);
    new Uint32Array(YZ.buffer);
    var qZ = gx(42494);

    function hZ(xx) {
      const [px, gx, Zx] = qZ.r;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${xx.group}) @binding(${xx.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${px-1}, ${gx-1}, ${Zx-1});\n}\n`
    }

    function nZ(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Px, Ux, bx] = Xg, [Fx, fx, zx] = eg, kx = Math.log2(Bg), sx = Zx ? "var<private> bloxdSpCrossed: bool;\n" : "", ax = Zx ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${xx.group}) @binding(${xx.fw}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${xx.group}) @binding(${xx.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${gx?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${sx}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Rg}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${Ag}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${gx?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${xZ}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${Px}, ${Ux}, ${bx});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${Px} * (s.y + ${Ux} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Fx}, ${fx}, ${zx}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${kx}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Kg}u) {\n\t\treturn named && state == ${Qg}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Og}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Mg}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${px?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${px?`\t\tif (exits && step > 0 && step % ${TZ} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${kx}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Dg}u || kind == ${Jg}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Qg}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Og}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${ax}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const oZ = {
      group: 0,
      uniform: 0,
      fw: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function LZ() {
      const xx = oZ;
      return `${hZ(xx)}${nZ(xx,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${qZ.e}>,\n}\n@group(${xx.group}) @binding(${xx.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${xx.group}) @binding(${xx.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${qZ.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${qZ.e}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${qZ.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const TZ = 2;
    const CZ = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function HZ(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const Zx = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${px.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        Px = "trace" === gx || "lit" === gx,
        Ux = "maskEdge" === gx ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        bx = Px ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${px.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${px.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===gx?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Ux};\n`,
        Fx = xx.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Px?function(){const[xx,px,gx]=qZ.r;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${xx}.0, ${px}.0, ${gx}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${bx}}\n` : "",
        fx = xx.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${px.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${px.renderOffset});\n}\n${function(xx){const[px,gx,Zx]=qZ.r;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${px}.0, ${gx}.0, ${Zx}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${xx.eyePosition} - vec3f(bloxdSpLo - ${xx.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${xx.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(px)}` : "";
      return `${Zx}${Fx}${fx}`
    }
    const BZ = "bloxdSpOwnTexture";

    function eZ(xx) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${xx.texture}) - 1u)))`
    }
    const XZ = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((xx => {
        const px = (xx, px) => 0 === xx ? `-bloxdSpStep.${px}` : 1 === xx ? "0.0" : `bloxdSpStep.${px}`;
        return `vec2f(${px(xx%3,"x")}, ${px(Math.floor(xx/3),"y")})`
      })),
      yZ = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const DZ = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${ep.e.map((xx=>{let[px,gx]=xx;return`\tbloxdSpOut.${px} = (bloxdSpWord & ${gx}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function JZ(xx) {
      return `bloxdSpFlags(${xx})`
    }
    const QZ = `${Dp.h}.eyePosition`;

    function KZ(xx, px, gx, Zx, Px) {
      const Ux = xx.indexOf(px);
      if (Ux < 0 || xx.indexOf(px, Ux + 1) >= 0) throw new Error(`Lite's ${Px} program changed at the shader pack ${Zx} hook: ${Ux<0?"no":"more than one"} anchor (lite/${Px}ShaderPack.ts)`);
      return xx.slice(0, Ux) + gx + xx.slice(Ux + px.length)
    }

    function WZ(xx) {
      return xx.sunShadow || xx.airShadow
    }

    function tZ(xx, px) {
      return px && WZ(xx)
    }
    const OZ = {
      group: Dp.d,
      ...Dp.A
    };

    function VZ(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!WZ(xx)) return "";
      if (px) {
        const px = OZ,
          Px = "trace" === gx || "lit" === gx;
        let Ux = "";
        xx.sunShadow && (Ux = Px ? `${nZ(px,!0,"lit"===gx)}${Zx=px,`@group(${Zx.group}) @binding(${Zx.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${Zx.group}) @binding(${Zx.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(xx, px, gx) {
          const Zx = `@group(${xx}) @binding(${px}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return gx ? `${Zx}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${CZ}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((xx=>`\t{\n\t\tlet o = vec2i(${xx});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : Zx
        }(px.group, Dp.D, "maskEdge" === gx));
        const bx = {
          shadowDirection: `${Dp.h}.shadowDirection`,
          renderOffset: `${Dp.h}.renderOffset`,
          eyePosition: `${Dp.h}.eyePosition`
        };
        return `${hZ(px)}${Ux}${function(xx){const[px,gx,Zx]=qZ.r;return`@group(${xx.group}) @binding(${xx.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${xx.group}) @binding(${xx.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${px}.0, ${gx}.0, ${Zx}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(px)}${HZ(xx,bx,gx)}`
      }
      var Zx;
      return `${xx.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${xx.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function MZ(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!px) return "";
      const Ux = (bx = "fragmentInputs.vPositionW", Fx = xx.sunShadow ? {
        normal: gx,
        flags: Zx
      } : null, `\n\tbloxdSpShadowPosition = ${bx};\n${Fx?`\tbloxdSpShadowNormal = normalize(${Fx.normal});\n\tbloxdSpShadowEmissive = (${Fx.flags} & ${ep.d.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Fx.flags} & ${ep.f}u) != 0u;\n`:""}`);
      var bx, Fx;
      return xx.sunShadow && ("mask" === Px || "maskEdge" === Px) ? `${Ux}${fx="fragmentInputs.position",zx="maskEdge"===Px,`\n\tbloxdSpShadowPixel = vec2i(${fx}.xy);\n${zx?`\tbloxdSpShadowZ = ${fx}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${fx}.z), dpdy(${fx}.z));\n`:""}`}` : Ux;
      var fx, zx
    }
    const GZ = "bloxdSpTextureRotation",
      SZ = "bloxdSpTextureLayers",
      uZ = "bloxdSpOwnLayer",
      iZ = `@group(${Dp.d}) @binding(${Dp.G}) var<storage, read> ${SZ}: array<u32>;\n`;

    function rZ(xx) {
      const px = "vertexOutputs.vPackTexture";
      return `\t${px} = ${SZ}[min(u32(${xx}), arrayLength(&${SZ}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${px} |= select(0u, 0x80000000u, (${px} & 0xffffu) == u32(${xx}) + 1u);\n`:""}`
    }

    function mZ(xx) {
      return void 0 !== xx.uv
    }

    function EZ(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const gx = function(xx) {
        if (!xx) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (mZ(xx)) return function(xx) {
          const {
            texture: px,
            cells: gx,
            layers: Zx
          } = xx, Px = `textureDimensions(${px}, bloxdSpLevel)`, Ux = gx ? `max(vec2u(vec2f(${Px}) / ${gx}), vec2u(1u))` : Px, bx = gx ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ux};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${gx}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${gx}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${px}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${Px} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ux};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${px}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let Fx;
          if (gx)
            if (1 === Zx.length) Fx = `\treturn bloxdSpOwnTexel(${Zx[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const xx = Zx.length - 1;
              Fx = `\tvar bloxdSpColour = bloxdSpOwnTexel(${Zx[xx]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let px = xx - 1; px >= 0; px--) Fx += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${Zx[px]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              Fx += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else Fx = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${xx.id?`var<private> ${BZ}: u32;\n`:""}${bx}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${eZ(xx)};\n\treturn ${Ux};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${xx.id?BZ:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${eZ(xx)};\n${Fx}}\n`
        }(xx);
        const px = xx,
          gx = xx => {
            const gx = xx > 0 ? `bloxdSpLayer - ${px.layers*xx}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${xx}, ${px.sampler}, bloxdSpTurned, ${gx}, round(bloxdSpMipLevel));`
          };
        let Zx = "";
        for (let Ux = 0; Ux < px.count - 1; Ux++) Zx += `\tif (bloxdSpLayer < ${px.layers*(Ux+1)}u) {\n\t\t${gx(Ux)}\n\t}\n`;
        const Px = px.ownLayer ? `var<private> ${BZ}: u32;\nvar<private> ${uZ}: f32;\n` : "";
        return `var<private> ${GZ}: u32;\n${Px}${iZ}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${GZ} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${GZ} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${GZ} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${jZ(px)}${Zx}\t${gx(px.count-1)}\n}\n`
      }(xx);
      return px.includes("bloxdTexelNeighbourhood") ? `${gx}${xx&&!mZ(xx)?function(xx,px,gx){const Zx=XZ.map(((xx,px)=>`\tlet bloxdSpTurned${px} = bloxdSpTurn(bloxdSpUv + ${xx});\n`)),Px=(px,gx)=>{const Zx=px>0?`bloxdSpLayer - ${xx.layers*px}u`:"bloxdSpLayer",Px=XZ.map(((Px,Ux)=>`${gx}\ttextureSampleLevel(textureAtlas${px}, ${xx.sampler}, bloxdSpTurned${Ux}, ${Zx}, bloxdSpLevel),\n`));return`${gx}return array<vec4f, 9>(\n${Px.join("")}${gx});\n`};let Ux="";for(let bx=0;bx<xx.count-1;bx++)Ux+=`\
      tif(bloxdSpLayer < $ {
          xx.layers * (bx + 1)
        }
        u) {
        \
        n$ {
          Px(bx, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          gx
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        yZ
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        Zx.join("")
      }
      $ {
        px
      }
      $ {
        Ux
      }
      $ {
        Px(xx.count - 1, "\t")
      }
    }\
    n`}(xx,jZ(xx),GZ):function(){const xx=XZ.map((xx=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      xx
    }, bloxdSpMipLevel), \n`));return`
    $ {
      yZ
    }\
    treturn array < vec4f, 9 > (\n$ {
        xx.join("")
      }\
      t);\
    n
  }\
  n`}()}`: gx
}

function jZ(xx) {
  if (!xx.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const px = xx.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return xx.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${uZ}));\n\tif (bloxdSpTextureId != ${BZ}) {${px.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${px}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function RZ(xx, px, gx) {
  return !!xx.surface && "bloxdDefaultSurface" !== xx.surface && function(xx, px) {
    return "liquid" === px || !xx
  }(px, gx)
}

function AZ(xx, px) {
  return xx.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${px.vertexLocalPosition}, ${JZ(px.vertexFlags)});\n\t\tlet bloxdSpVertex = ${xx.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function xP(xx, px, gx, Zx, Px) {
  if (!xx.surface) return "";
  const Ux = (xx, px) => `\n\tlet bloxdSpTexelUV = ${xx};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${px}) - 1u));`;
  let bx = "",
    Fx = "0u, 0u, vec2f(0.0), 0.0";
  const fx = Zx && mZ(Zx) ? Zx : null,
    zx = Zx && !mZ(Zx) ? Zx : null;
  if (fx) {
    bx = `${fx.id?`\n\tlet bloxdSpTexture = ${fx.id};\n\t${BZ} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${fx.uv};${Ux(function(xx,px){var gx;return`${null!==(gx=xx.levelUv)&&void 0!==gx?gx:xx.cells?`${px} / ${xx.cells}`:px} * vec2f(textureDimensions(${xx.texture}))`}(fx,"bloxdSpUv"),fx.texture)}`, Fx = (fx.id ? `${BZ}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (zx) {
    bx = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${zx.ownLayer?`\n\t${GZ} = (bloxdSpTexture >> 16u) & 3u;\n\t${BZ} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${uZ} = ${zx.ownLayer};`:`\n\t${GZ} = bloxdSpTexture >> 16u;`}${Ux(`fragmentInputs.vMainUV1 * ${(0,Tg.Cb)(zx.width)}`,"textureAtlas0")}`, Fx = `bloxdSpTexture & 0xffffu, ${GZ}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const kx = Px.overlayColour,
    sx = kx ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    ax = "bloxdDefaultSurface" !== xx.surface || kx ? `\n\tbaseColor = vec4f(${sx}, baseColor.a);` : "",
    wx = RZ(xx, px, gx) ? `\n\t${Px.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${bx}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Px.alpha}, ${Px.enchantTier}, ${Px.enchantColour}, ${Px.enchantSpeed}, ${null!==kx&&void 0!==kx?kx:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Px.normal}, ${Px.localPosition}, ${JZ(Px.flags)}, ${Fx});\n\tlet bloxdSpSurface = ${xx.surface}(bloxdSpSurfaceIn);${ax}${wx}\n`
}
const pP = "bloxdSpLightIn";

function gP(xx, px, gx, Zx) {
  if (!xx.light) return "";
  const {
    lambert: Px,
    diffuse: Ux,
    emissive: bx,
    ambient: Fx,
    fogColour: fx,
    fogAlpha: zx,
    normal: kx,
    glow: sx
  } = Zx, ax = [`${Tg.m}.rgb`, `${Tg.m}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Tg.l], wx = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function Nx(xx, px) {
    return null === sx ? xx : `mix(${xx}, ${px}, ${sx})`
  }
  const lx = (px ? ax.map(((xx, px) => Nx(xx, wx[px]))) : wx).join(", "),
    Ix = gx ? Nx(Px, "0.0") : "0.0";
  return `\tvar ${pP} = BloxdLightIn(vec3f(0.0), ${Ix}, ${Ux}, ${Nx(bx,"vec3f(1.0)")}, ${Fx}, ${lx}, ${fx}, ${zx}, fragmentInputs.vPositionW, ${kx}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${pP}.litColour = bloxdLitColour(bloxdSpSurface, ${pP});\n`
}

function ZP(xx) {
  return xx.light ? `\n\t{\n\t\tlet bloxdSpLight = ${xx.light}(bloxdSpSurface, ${pP});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const PP = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  UP = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  bP = "\treturn color;\n}",
  FP = {
    vertexFlags: "vertexOutputs.vBlockFlags",
    vertexLocalPosition: "vec3f(0.0)",
    flags: "fragmentInputs.vBlockFlags",
    normal: "normalize(fragmentInputs.vNormalW)",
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
const fP = Object.freeze({});

function zP(xx) {
  var px;
  return !(null === (px = (0, Jp.e)(xx)) || void 0 === px || !px.sceneDepth)
}

function kP(xx) {
  const px = (0, Jp.e)(xx);
  return !!px && RZ(px.hooks, px.strict, px.program)
}

function sP(xx) {
  return xx.animated && aP(xx).texel
}

function aP(xx) {
  return (0, Jp.c)(xx.packVariant, xx.liquid ? "liquid" : "terrain")
}

function wP(xx, px, gx, Zx) {
  return KZ(xx, px, gx, Zx, "terrain")
}

function NP(xx, px, gx) {
  let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Ux = aP(xx),
    {
      hooks: bx
    } = Ux,
    Fx = tZ(Ux, Zx),
    fx = "edge" === Px ? "maskEdge" : "plain" === Px ? "mask" : "trace",
    zx = AZ(bx, FP);
  zx && (px = wP(px, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${zx}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const kx = "atlas" === xx.texture ? {
      count: xx.atlasCount,
      layers: xx.atlasLayers,
      width: xx.Dpx,
      sampler: "atlasSampler",
      frame: xx.animated ? gx : null,
      ownLayer: sP(xx) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    sx = `${dg(Ux.sky,"fragmentInputs.position.xy")}${Ux.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${MZ(Ux,Fx,FP.normal,FP.flags,fx)}${xP(bx,Ux.strict,Ux.program,kx,FP)}`;
  sx && (px = wP(px, PP, `${PP.slice(0,-1)}${sx}`, "surface"));
  const ax = ZP(bx);
  ax && (px = wP(px, UP, `${gP(bx,xx.lighting,xx.dirLightCount>0,FP)}${UP}`, "light input"), px = wP(px, bP, `${ax.slice(1)}${bP}`, "light"));
  const wx = `${Ux.sceneDepth?`@group(${Dp.d}) @binding(${Dp.s}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${QZ};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${VZ(Ux,Fx,fx)}${qg(Ux.sky,!0,Ux.stars)}${EZ(kx,Ux.code)}`;
  return `${(0,Dp.K)()}${wx}${DZ}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Ux.code}${px}`
}
const lP = hx.e.WGSL;

function IP(xx) {
  return void 0 !== xx.packVariant
}
const cP = {
    tzx: 0,
    Ozx: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  vP = cP.aoLevels + 4,
  dP = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  YP = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  qP = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  hP = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  nP = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  oP = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  LP = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  TP = 0,
  CP = 3,
  HP = 4,
  BP = 5,
  eP = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${Cg.d}, ${Cg.d}, corner == 0u || corner == 3u);\n\tlet dv = select(-${Cg.d}, ${Cg.d}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  XP = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((xx=>Hg.d>>xx&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const yP = {
  Hs: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: xx => `animDataPerTex[${xx}]`
};

function DP(xx, px) {
  let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yP;
  return `\n\tlet atlasIdxIn = ${xx};\n\tlet animTick = ${gx.Hs};\n\tlet animTickStride = ${gx.stride};\n\tlet numAnimTextures = ${gx.count};\n\t${(0,nx.f)(hx.e.WGSL,gx.perTexture)}\n\t${px}animLayer;\n`
}

function JP(xx) {
  const px = (px, gx) => {
    const Zx = px > 0 ? `fragmentInputs.texAtlasIndex - ${xx.atlasLayers.toFixed(1)} * ${px.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${gx?"textureSampleLevel":"textureSample"}(textureAtlas${px}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${Zx}))${gx?", atlasLod":""})`
  };
  if (1 === xx.atlasCount) return `baseColor = ${px(0,!1)};`;
  let gx = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Tg.Cb)(xx.Dpx)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let Zx = 0; Zx < xx.atlasCount; Zx++) {
    const Px = xx.atlasLayers * (Zx + 1) - .5;
    gx += `${Zx>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Tg.Cb)(Px)}) {\n\t\tbaseColor = ${px(Zx,!0)};\n\t}`
  }
  return gx
}

function QP(xx) {
  return `terrain-${xx.texture}${"atlas"===xx.texture?xx.atlasCount:""}${xx.animated?"-anim":""}${xx.alphaTest?"-test":""}${xx.lighting?"-lit":""}-dir${xx.dirLightCount}${xx.packed?"-packed":""}${IP(xx)?`-sp${xx.packVariant}`:""}${xx.liquid?"-liquid":""}${xx.resting?"-rest":""}`
}

function KP(xx) {
  let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const Zx = function(xx) {
    let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const gx = "none" !== xx.texture,
      Zx = "atlas" === xx.texture,
      Px = xx.dirLightCount > 0,
      Ux = IP(xx);
    if (xx.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${xx.dirLightCount}`);
    let bx = 1,
      Fx = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (Zx) {
      xx.animated && (Fx += `@group(2) @binding(${bx++}) var<storage, read> animDataPerTex: array<f32>;\n`), Fx += `@group(2) @binding(${bx++}) var atlasSampler: sampler;\n`;
      for (let px = 0; px < xx.atlasCount; px++) Fx += `@group(2) @binding(${bx++}) var textureAtlas${px}: texture_2d_array<f32>;\n`
    } else "single" === xx.texture && (Fx += `@group(2) @binding(${bx++}) var diffuseSamplerSampler: sampler;\n`, Fx += `@group(2) @binding(${bx++}) var diffuseSampler: texture_2d<f32>;\n`);
    const fx = function(xx) {
        const px = LP,
          gx = "none" !== xx.texture,
          Zx = "atlas" === xx.texture,
          Px = IP(xx),
          Ux = xx.dirLightCount > 0;
        return xx.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${gx?"uv: vec2f,":""}\n\t${Zx?"texAtlasIndices: f32,":""}\n\t${xx.lighting?"aPackedLightLevels: f32,":""}\n\t${Px?"blockFlagWords: vec2u,":""}\n}\n${eP}\n${XP}\n${"single"===xx.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${gx?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===xx.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${Zx?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${xx.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${Px?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Ux?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${px.position}) position: vec3f,\n\t@location(${px.normal}) normal: vec4f,\n\t@location(${px.color}) color: vec4f,\n\t${gx?`@location(${px.uv}) uv: vec2f,`:""}\n\t${xx.lighting?`@location(${px.packedLight}) aPackedLightLevels: f32,`:""}\n\t${Px?`@location(${px.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Ux ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(xx),
      zx = `\n${hP}\n${YP}\n${qP}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Fx}\n${Ip}\n${fx.declarations}\nstruct Varyings {\n\t${"none"===px?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${xx.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${Px?"@location(5) vTerrainLambert: f32,":""}\n\t${gx?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${Zx?"@location(7) texAtlasIndex: f32,":""}\n\t${xx.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Ux?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Ux&&Zx?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${xx.resting?"":(0,Tg.y)(lP)}\n${oP}\n\n@vertex\nfn mainVertex(${fx.parameter}) -> Varyings {\n\t${fx.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Ux?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${ep.d.placed}u;`:""}\n\t${Ux&&Zx?function(xx){return rZ("vertexInputs.texAtlasIndices",sP(xx)).trim()}(xx):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${xx.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${gx?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${Zx?function(xx){return xx?DP("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(xx.animated):""}\n\t${"single"===xx.texture&&xx.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Tg.jb)(lP)}\n\t${(0,Tg.V)(lP,xx.dirLightCount)}\n\t${Px?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${xx.resting?"":nP}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Zx?JP(xx):""}\n\t${"single"===xx.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${gx?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${xx.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${Px?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${lp}));\n\t${IP(xx)?(0,Tg.wb)(hx.e.WGSL):(0,Tg.db)(lP)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      kx = new Set;
    xx.lighting && kx.add("BLOXD_LIGHTING");
    Px && kx.add("BLOXD_TERRAIN_DIRECTIONAL");
    return ng(zx, new Map([...kx].map((xx => [xx, !0]))))
  }(xx, gx);
  if (!IP(xx)) return Zx;
  const Px = NP(xx, Zx, DP, px, gx);
  return "none" === gx ? Px : `${Px}${function(xx){const px="none"!==xx.texture&&xx.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${xx.resting?"":nP}\n\t${xx.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${px&&"atlas"===xx.texture?JP(xx):""}\n\t${px&&"single"===xx.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${px?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${ep.d.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(xx)}`
}
const WP = [{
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
  tP = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  OP = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function VP(xx, px) {
  return `#if defined(${xx}) && ${xx}DIRECTUV == 0\nvarying v${px}UV: vec2f;\n#endif`
}

function MP(xx, px, gx) {
  return `#if defined(${xx}) && ${xx}DIRECTUV == 0\nif (uniforms.v${px}Infos.x==0.)\n{vertexOutputs.v${px}UV= (uniforms.${gx}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${px}UV= (uniforms.${gx}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function GP(xx, px, gx) {
  return `#ifdef ${xx}\n#if ${xx}DIRECTUV == 1\n#define v${px}UV vMainUV1\n#elif ${xx}DIRECTUV == 2\n#define v${px}UV vMainUV2\n#else\nvarying v${px}UV: vec2f;\n#endif\nvar ${gx}SamplerSampler: sampler;\nvar ${gx}Sampler: texture_2d<f32>;\n#endif`
}
const SP = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  uP = 256,
  iP = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  rP = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  mP = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  EP = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  jP = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  RP = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  AP = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  xU = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${rP}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${VP("OPACITY","Opacity")}\n${VP("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${AP}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${mP}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${MP("OPACITY","Opacity","opacity")}\n${MP("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${EP}\n#define CUSTOM_VERTEX_MAIN_END\n${jP}\n}\n`;
const pU = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${GP("OPACITY","Opacity","opacity")}\n${GP("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${AP}\n${RP}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((xx,px)=>function(xx){const px=`
frame.lights[LITE_LIGHT$ {
    xx
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  xx
}\
nvar diffuse$ {
  xx
}: vec4f = $ {
  px
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  xx
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  px
}.vLightData, diffuse$ {
  xx
}.rgb, $ {
  px
}.vLightSpecular.rgb, diffuse$ {
  xx
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(px))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, gU = /^([gimus]+)!/, ZU = new Set;

function PU(xx) {
  ZU.has(xx) || (ZU.add(xx), console.warn(`Lite: no place for plugin code at ${xx} in the standard shader: it is left out`))
}

function UU(xx, px) {
  let gx = xx;
  const Zx = new Map;
  for (const [Ux, bx] of px) {
    var Px;
    Zx.set(Ux, `${null!==(Px=Zx.get(Ux))&&void 0!==Px?Px:""}${bx}\n`)
  }
  for (const [Ux, bx] of Zx) {
    if (!Ux.startsWith("!")) {
      const xx = `#define ${Ux}`;
      if (!gx.includes(xx)) {
        PU(Ux);
        continue
      }
      gx = gx.replace(xx, (() => `\n${bx}\n${xx}`));
      continue
    }
    let xx = Ux.substring(1),
      px = "g";
    if (xx.startsWith("!")) px = "", xx = xx.substring(1);
    else {
      const gx = gU.exec(xx);
      gx && (px = gx[1], xx = xx.substring(px.length + 1))
    }
    const Zx = new RegExp(xx, px.includes("g") ? px : `${px}g`);
    let Px = Zx.exec(gx);
    for (Px || PU(Ux); Px;) {
      const xx = Px,
        px = bx.replace(/\$(\d+)/g, ((px, gx) => Number(gx) < xx.length ? xx[Number(gx)] : ""));
      gx = gx.substring(0, xx.index) + px + gx.substring(xx.index + xx[0].length), Zx.lastIndex = xx.index + px.length, Px = Zx.exec(gx)
    }
  }
  return gx
}
const bU = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  FU = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  fU = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function zU(xx) {
  const px = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let gx = xx.replace(bU, ((xx, gx, Zx, Px, Ux, bx) => ("attribute" === gx ? px.attributes.push({
    name: Ux,
    type: bx
  }) : void 0 === gx ? px.varyings.push({
    name: Ux,
    type: bx,
    interpolation: sU(bx, Zx, Px)
  }) : px.uniforms.push({
    name: Ux,
    type: kU(bx)
  }), "")));
  return gx = gx.replace(FU, ((xx, gx) => (px.samplers.add(gx), ""))), gx = gx.replace(fU, ((xx, gx, Zx) => (px.textures.push({
    name: gx,
    type: Zx
  }), ""))), px.body = gx, px
}

function kU(xx) {
  const px = xx.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    gx = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(px);
  if (!gx) throw new Error(`Lite: unsupported uniform type ${xx}`);
  return gx
}

function sU(xx, px, gx) {
  return void 0 === px && void 0 === gx ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(xx.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === px ? "@interpolate(flat) " : `@interpolate(${null!==px&&void 0!==px?px:"perspective"}, ${null!==gx&&void 0!==gx?gx:"center"}) `
}

function aU(xx) {
  return IU({
    defines: xx.defines,
    vertex: UU(xU, xx.vertexCode),
    fragment: UU(pU, xx.fragmentCode),
    members: [...WP, ...xx.defines.has("OPACITY") ? tP : [], ...xx.defines.has("EMISSIVE") ? OP : [], ...xx.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function wU(xx) {
  const px = xx.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (px === xx) throw new Error("Lite: fragment main has no return");
  return px
}
const NU = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${rP}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${mP}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${EP}\n${jP}\n}\n`,
  lU = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${RP}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function IU(xx) {
  const px = xx.defines,
    gx = zU(ng(xx.vertex, px)),
    Zx = zU(ng(xx.fragment, px)),
    Px = new Map;
  for (const dx of [...gx.varyings, ...Zx.varyings]) Px.has(dx.name) || Px.set(dx.name, dx);
  const Ux = [...Px.values()].map(((xx, px) => `\t@location(${px}) ${xx.interpolation}${xx.name}: ${xx.type},`)),
    bx = [...xx.members];
  for (const dx of [...gx.uniforms, ...Zx.uniforms]) bx.some((xx => xx.name === dx.name)) || bx.push(dx);
  const Fx = Pg(xx.structName, bx),
    fx = [],
    zx = [];
  let kx = 1;
  const sx = new Set;
  for (const dx of [...gx.textures, ...Zx.textures]) {
    if (sx.has(dx.name)) continue;
    sx.add(dx.name);
    const xx = `${dx.name}Sampler`,
      px = kx++,
      gx = kx++,
      Zx = dx.type.startsWith("texture_2d_array") ? "2d-array" : dx.type.startsWith("texture_cube") ? "cube" : "2d";
    fx.push({
      name: dx.name,
      binding: px,
      samplerBinding: gx,
      dimension: Zx
    }), zx.push(`@group(2) @binding(${px}) var ${dx.name}: ${dx.type};`), zx.push(`@group(2) @binding(${gx}) var ${xx}: sampler;`)
  }
  for (const dx of [...gx.samplers, ...Zx.samplers])
    if (!sx.has(dx.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${dx} has no texture`);
  const ax = [hP, iP, Fx.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${xx.structName};`, ...zx].join("\n"),
    wx = gx.attributes,
    Nx = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...gx.attributes.map(((xx, px) => `\t@location(${px}) ${xx.name}: ${xx.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    lx = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Ux, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Ix = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Zx.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Ux, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", Ip, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${lp}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    cx = xx => {
      for (const px of Fx.stridedArrays) xx = xx.replace(new RegExp(`\\b${px}\\s*\\[(.*?)\\]`, "g"), `${px}[$1].el`);
      return xx
    };
  return {
    vertex: `${ax}\n${Nx}\n${lx}\n${cx(gx.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${ax}\n${Ix}\n${wU((vx=cx(Zx.body),vx.includes("fragmentInputs.position")?vx.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):vx))}`,
    attributes: wx,
    material: Fx,
    textures: fx
  };
  var vx
}
const cU = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  vU = xx => ({
    name: xx,
    type: "vec3"
  }),
  dU = xx => ({
    name: xx,
    type: "float"
  }),
  YU = [vU("viewFrom"), dU("exposureScale"), vU("zenithOffset"), dU("fogOn"), vU("up"), dU("ditherOn"), vU("sun"), dU("turbidity"), vU("tint"), dU("rayleigh"), vU("sunDir"), dU("mieStrength"), vU("inScatterR"), dU("mieFocus"), vU("inScatterM"), dU("sunE"), vU("extinctionBeta"), dU("sunsetMix"), dU("mieScale"), dU("mieBase"), dU("mieSlope"), dU("sunDiscE"), dU("exposure")],
  qU = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  hU = Pg("EarthSkyUniforms", [...YU, dU("stars")]),
  nU = Pg("EarthSkyUniforms", [...YU, ...Ug]),
  oU = "starsCovered",
  LU = "EARTH_SKY_GATE_OPEN",
  TU = Pg("EarthSkyUniforms", [...YU, dU(oU), ...Ug]),
  CU = "cone",
  HU = {
    name: CU,
    type: "vec4",
    arraySize: 2
  },
  BU = Pg("EarthSkyUniforms", [...YU, dU(oU), ...Ug, HU]),
  eU = Pg("EarthSkyUniforms", [...YU, dU("stars"), HU]),
  [XU, yU, DU, JU] = ["input.position.x", "input.position.y", `sky.${CU}[0]`, `sky.${CU}[1]`],
  QU = `dot(${JU}.yzw, vec3f(${XU}, ${yU}, 1.0))`,
  KU = `${QU} * abs(${QU}) > ${XU} * (${DU}.x * ${XU} + ${DU}.y * ${yU} + ${DU}.w) + ${yU} * (${DU}.z * ${yU} + ${JU}.x) + 1.0`;

function WU(xx) {
  return `${hP}\n${iP}\n${xx.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const tU = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${cU.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  OU = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  VU = Object.entries(Vp).map((xx => {
    let [px, gx] = xx;
    return `const TONE_${px}: f32 = ${gx};`
  })).join(" "),
  MU = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  GU = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  SU = `@group(2) @binding(${GU.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${GU.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function uU(xx, px) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${Sp};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${xx};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${px};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function iU() {
  const [xx, px] = Rp;
  return `${hU.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${OU}\n${VU}\n${MU}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${uU("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${xx-1}.0, ${px-1}.0))) * ${Mp}, 1.0);\n}\n`
}
const rU = `@group(2) @binding(${qU.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${qU.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  mU = `override ${LU}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function EU(xx, px) {
  let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${Ip}\n${px?rU:""}${OU}\n${SU}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${VU}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${MU}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${uU("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${Mp};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${pg("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${xx}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===px?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${lp}) { colour.a = ${gx}; }\n\treturn colour;\n}\n`
}

function jU(xx) {
  return `earthSky-sp${xx}`
}

function RU(xx) {
  let {
    stars: px = !0,
    cover: gx = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === xx) {
    const xx = WU(hU),
      gx = xg("sky", jp("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      Zx = [GU, qU];
    return {
      vertex: xx + tU,
      fragment: xx + EU(gx, px ? "add" : "read"),
      attributes: [],
      material: hU,
      textures: Zx
    }
  }
  const Zx = (0, Jp.c)(xx, "sky"),
    Px = gx ? BU : Zx.stars ? TU : nU,
    Ux = WU(Px),
    bx = Ig("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    Fx = `\tlet skyColour = ${Zx.hooks.light}(${bx}).colour;\n`,
    {
      scattering: fx,
      defaultLight: zx
    } = {
      scattering: Ep(Ng),
      defaultLight: cg("sky", Ng, !0)
    },
    kx = Zx.stars ? mU : "",
    sx = `${LU} && sky.${oU} != 0.0`,
    ax = gx ? `(${sx}) || ${KU}` : sx,
    wx = Zx.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${ax})` : "1.0";
  return {
    vertex: Ux + tU,
    fragment: `${(0,Dp.K)()}${fx}${zx}${kx}${Zx.code}${Ux}${EU(Fx,null,wx)}`,
    attributes: [],
    material: Px,
    textures: [GU]
  }
}

function AU() {
  let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const px = xx ? eU : hU,
    gx = WU(px);
  return {
    vertex: gx + tU,
    fragment: gx + `${rU}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${xx?`select(1.0, 0.0, ${KU})`:"1.0"});\n}\n`,
    attributes: [],
    material: px,
    textures: [qU]
  }
}
const xb = {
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
class pb {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(xx, px, gx, Zx, Px) {
    gx !== this.pipeline && (xx.setPipeline(gx), this.pipeline = gx), xx.setBindGroup(1, Zx, [Px]);
    const Ux = px.material.bindGroup;
    Ux !== this.materialGroup && (xx.setBindGroup(2, Ux), this.materialGroup = Ux);
    const bx = px.program.packGroup;
    bx && bx !== this.packGroup && (xx.setBindGroup(Dp.d, bx), this.packGroup = bx);
    const {
      vertexBuffers: Fx,
      vertexOffsets: fx
    } = this;
    for (let zx = 0; zx < px.vertexBuffers.length; zx++) Fx[zx] === px.vertexBuffers[zx] && fx[zx] === px.vertexOffsets[zx] || (xx.setVertexBuffer(zx, px.vertexBuffers[zx], px.vertexOffsets[zx]), Fx[zx] = px.vertexBuffers[zx], fx[zx] = px.vertexOffsets[zx]);
    px.indexBuffer && px.indexBuffer !== this.indexBuffer && (xx.setIndexBuffer(px.indexBuffer, px.indexFormat), this.indexBuffer = px.indexBuffer)
  }
}
class gb {
  constructor(xx, px, gx, Zx) {
    this.modelMeshes = xx, this.Ygx = px, this.maker = gx, this.warnOnce = Zx, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (xx, px) => {
      (px < -1 || px > 1) && this.warnOnce(`group:${px}`, `rendering group ${px} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(xx) {
    this.collectGroup(xx, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(xx, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(xx, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Ygx.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(Zb), this.transparentDraws.sort(Pb)
  }
  collectGroup(xx, px, gx, Zx, Px) {
    const Ux = this.modelMeshes.group(px),
      bx = this.Ygx.group(px),
      Fx = 0 === px ? null === bx || void 0 === bx ? void 0 : bx.opaque : void 0;
    this.collectList(xx, null === Ux || void 0 === Ux ? void 0 : Ux.opaque, Fx || null === bx || void 0 === bx ? void 0 : bx.opaque, px, !1, gx, Px), Fx && (this.Ygx.drawn += this.maker.bundleDraws(xx, Fx, px)), this.collectList(xx, null === Ux || void 0 === Ux ? void 0 : Ux.alphaTest, void 0, px, !1, gx, Px), this.collectList(xx, null === Ux || void 0 === Ux ? void 0 : Ux.transparent, null === bx || void 0 === bx ? void 0 : bx.transparent, px, !0, Zx, Px)
  }
  collectList(xx, px, gx, Zx, Px, Ux, bx) {
    var Fx;
    const fx = Ux.length;
    px && this.maker.pushDraws(xx, px.units, px.units.length, Zx, Px, Ux, px.rows), gx && (this.Ygx.drawn += this.maker.pushDraws(xx, gx, gx.length, Zx, Px, Ux));
    const zx = Px ? null === (Fx = this.modelMeshes.group(Zx)) || void 0 === Fx ? void 0 : Fx.text : void 0;
    zx && this.maker.pushDraws(xx, zx.units, zx.units.length, Zx, !0, Ux, zx.rows), bx && Ub(Ux, fx)
  }
}

function Zb(xx, px) {
  return xx.program.id - px.program.id || xx.material.owner.uniqueId - px.material.owner.uniqueId
}

function Pb(xx, px) {
  return xx.material.owner.uniqueId - px.material.owner.uniqueId
}

function Ub(xx, px) {
  for (let gx = px + 1; gx < xx.length; gx++) {
    const Zx = xx[gx];
    let Px = gx - 1;
    for (; Px >= px && Pb(xx[Px], Zx) > 0; Px--) xx[Px + 1] = xx[Px];
    xx[Px + 1] = Zx
  }
}
const bb = {};

function Fb(xx) {
  return xx.hasThinInstances ? "thin" : xx.Vzx || xx._userInstancedBuffersStorage ? "instanced" : "none"
}

function fb(xx, px, gx) {
  return xx ? (gx._needUVs = !0, xx.optimizeUVAllocation && (0, Cx.J)(xx.matrix) ? (gx[`${px}DIRECTUV`] = xx.uvSet + 1, gx[`MAINUV${xx.uvSet+1}`] = !0) : gx[`${px}DIRECTUV`] = 0, !0) : (gx[`${px}DIRECTUV`] = 0, !1)
}

function zb(xx) {
  const px = new Map;
  for (const gx in xx) {
    if (95 === gx.charCodeAt(0)) continue;
    const Zx = xx[gx],
      Px = typeof Zx;
    "number" === Px || "string" === Px ? px.set(gx, String(Zx)) : Zx && "function" !== Px && px.set(gx, !0)
  }
  return px
}

function kb(xx) {
  let px = "";
  for (const [gx, Zx] of xx) px += !0 === Zx ? `${gx};` : `${gx}=${Zx};`;
  return px
}

function sb(xx) {
  const px = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: gx
    }
    of xx.features)
    for (const xx in gx) px[xx] = gx[xx];
  return px
}

function ab(xx) {
  const px = xx.parts.geometry;
  return null !== px && void 0 !== px && px.live ? px : null
}

function wb(xx) {
  var px;
  return null !== (px = ab(xx)) && void 0 !== px ? px : bb
}
class Nb {
  constructor(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = xx, this.warnOnce = px, this.programWithModel = gx, this.packFailed = Zx, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(xx, px, gx, Zx, Px) {
    const Ux = px.owner;
    let bx = this.drawStates.get(px);
    if (!bx) {
      const xx = px.parts.materials[px.range];
      if (!xx) return this.warnOnce("model", `${gx.name} on ${Ux.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      bx = {
        defines: sb(xx),
        model: xx,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: Px,
        groupId: Zx,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(px, bx)
    }
    if (this.programCurrent(bx, px, Px, Zx)) return bx.program;
    const {
      model: Fx
    } = bx, fx = wb(px), zx = this.instanceLayout(Ux, Px), kx = this.definesBits(Ux);
    if (!this.prepareModelDefines(xx, Ux, Fx, bx.defines, Zx, Px)) return null;
    bx.instancing = Px, bx.groupId = Zx, bx.modelVersion = Fx.version, bx.geometry = fx, bx.instanceLayout = zx, bx.definesBits = kx;
    const sx = kb(zb(bx.defines));
    return sx === bx.definesKey && bx.packVariant === this.modelPackVariant && bx.program && !this.packFailed(bx.program) || (bx.definesKey = sx, bx.packVariant = this.modelPackVariant, bx.program = this.programWithModel(Fx, bx.defines, sx)), bx.program
  }
  programCurrent(xx, px, gx, Zx) {
    return null !== xx.program && !this.packFailed(xx.program) && xx.instancing === gx && xx.groupId === Zx && this.definesHold(xx, px, gx)
  }
  definesHold(xx, px, gx) {
    return xx.modelVersion === xx.model.version && xx.geometry === wb(px) && xx.instanceLayout === this.instanceLayout(px.owner, gx) && xx.definesBits === this.definesBits(px.owner) && xx.packVariant === this.modelPackVariant
  }
  modelPackKind(xx) {
    var px;
    return 0 === this.modelPackVariant ? null : null !== (px = (0, Lx.z)(xx, ox.j.name)) && void 0 !== px && px.active ? "placed" : xx.item ? "item" : xx.lifeform ? "lifeform" : xx.box ? "box" : null
  }
  instanceLayout(xx, px) {
    var gx, Zx, Px;
    return "thin" === px ? null !== (Px = this.resources.Zgx.get(xx)) && void 0 !== Px ? Px : null : "instanced" === px && null !== (gx = null === (Zx = xx._userInstancedBuffersStorage) || void 0 === Zx ? void 0 : Zx.interleavedKinds) && void 0 !== gx ? gx : null
  }
  definesBits(xx) {
    const px = this.view;
    return (xx.visibility < 1 ? 1 : 0) | (xx.hasVertexAlpha ? 2 : 0) | (xx.applyFog ? 4 : 0) | (xx.useVertexColors ? 8 : 0) | (xx.nonUniformScaling ? 16 : 0) | (px.fogEnabled && 0 !== px.fogMode ? 32 : 0) | (px.lightsEnabled ? 64 : 0) | px.lightCount << 7
  }
  prepareLightDefines(xx, px, gx) {
    let Zx = 0;
    if (this.view.lightsEnabled && !px) {
      const px = Math.min(gx, 4);
      for (; Zx < this.view.lightCount && (xx[`LIGHT${Zx}`] = !0, xx[`LITE_LIGHT${Zx}_SLOT`] = Zx, Zx++, xx._needNormals = !0, Zx !== px););
    }
    for (let Px = Zx; Px < 4; Px++) xx[`LIGHT${Px}`] = !1, xx[`LITE_LIGHT${Px}_SLOT`] = void 0
  }
  prepareModelDefines(xx, px, gx, Zx, Px, Ux) {
    const {
      features: bx
    } = gx;
    Zx._needNormals = !1, Zx._needUVs = !1;
    const Fx = this.view;
    this.prepareLightDefines(Zx, gx.disableLighting, gx.maxSimultaneousLights), Zx.MAINUV1 = !1, Zx.MAINUV2 = !1;
    const fx = gx.diffuseTexture;
    fx ? (Zx._needUVs = !0, Zx.DIFFUSE = !0, fx.optimizeUVAllocation && (0, Cx.J)(fx.matrix) ? (Zx.DIFFUSEDIRECTUV = fx.uvSet + 1, Zx[`MAINUV${fx.uvSet+1}`] = !0) : Zx.DIFFUSEDIRECTUV = 0, fx.uvSet > 1 && this.warnOnce(`uvset:${gx.name}`, `${gx.name} samples UV set ${fx.uvSet+1}, which is not supported`)) : (Zx.DIFFUSE = !1, Zx.DIFFUSEDIRECTUV = 0);
    const zx = gx.opacityTexture,
      kx = gx.emissiveTexture;
    Zx.OPACITY = fb(zx, "OPACITY", Zx), Zx.OPACITYRGB = null !== zx && zx.getAlphaFromRGB, Zx.EMISSIVE = fb(kx, "EMISSIVE", Zx), (zx && zx.uvSet > 1 || kx && kx.uvSet > 1) && this.warnOnce(`uvset:${gx.name}`, `${gx.name} samples a UV set past 2, which is not supported`);
    const sx = gx.reflectionTexture,
      ax = null !== sx;
    if (ax) {
      if (!this.resources.boundTexture(sx)) return !1;
      Zx._needNormals = !0
    }
    Zx.REFLECTION = ax, Zx.REFLECTIONMAP_3D = ax, Zx.REFLECTIONMAP_SKYBOX = ax, Zx.REFLECTIONMAP_OPPOSITEZ = ax && (xx.useRightHandedSystem ? !sx.invertZ : sx.invertZ), Zx.ROUGHNESS = ax && gx.roughness > 0, Zx.REFLECTIONOVERALPHA = ax && gx.useReflectionOverAlpha, Zx.LITE_REFLECTION_LUMINANCE = ax && "cube" === sx.source.kind && sx.source.luminance, (px.skeleton || px.morphTargetManager) && this.warnOnce(`skin:${px.name}`, `${px.name} has bones or morph targets, which are not supported`), Zx.FOG = gx.fogEnabled && px.applyFog && Fx.fogEnabled && 0 !== Fx.fogMode, Zx.NONUNIFORMSCALING = px.nonUniformScaling;
    const {
      visibility: wx,
      hasVertexAlpha: Nx
    } = px;
    Zx.ALPHATEST = (0, Lx.Y)(gx, wx, Nx), Zx.ALPHAFROMDIFFUSE = (0, Lx.ib)(gx), Zx.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== gx.transparencyMode, Zx.ALPHABLEND = null === gx.transparencyMode || (0, Lx.X)(gx, wx, Nx), Zx.PREMULTIPLYALPHA = 7 === gx.alphaMode || 8 === gx.alphaMode, Zx.EMISSIVEASILLUMINATION = gx.useEmissiveAsIllumination, Zx.LINKEMISSIVEWITHDIFFUSE = gx.linkEmissiveWithDiffuse, Zx.TWOSIDEDLIGHTING = !gx.backFaceCulling && gx.twoSidedLighting, Zx.INSTANCES = "none" !== Ux, Zx.THIN_INSTANCES = "thin" === Ux, Zx.LITE_FRONT_LAYER = Px >= 1;
    for (const {
        feature: nx,
        state: ox,
        active: Lx
      }
      of bx) {
      var lx, Ix;
      if (Lx) null === (lx = (Ix = (0, yp.h)(nx)).prepareDefinesBeforeAttributes) || void 0 === lx || lx.call(Ix, ox, Zx, xx, px)
    }
    this.modelPackKind(gx) && (Zx._needNormals = !0), Zx.NORMAL = Zx._needNormals && px.isVerticesDataPresent("normal"), Zx.UV1 = Zx._needUVs && px.isVerticesDataPresent("uv"), Zx.UV2 = Zx._needUVs && px.isVerticesDataPresent("uv2");
    const cx = px.useVertexColors && px.isVerticesDataPresent("color");
    Zx.VERTEXCOLOR = cx, Zx.VERTEXALPHA = px.hasVertexAlpha && cx, Zx.INSTANCESCOLOR = "none" !== Ux && px.isVerticesDataPresent("instanceColor");
    for (const {
        feature: nx,
        state: ox,
        active: Lx
      }
      of bx) {
      var vx, dx;
      if (Lx) null === (vx = (dx = (0, yp.h)(nx)).prepareDefines) || void 0 === vx || vx.call(dx, ox, Zx, xx, px, gx)
    }
    const Yx = xx.uN();
    for (const {
        feature: nx,
        state: ox,
        active: Lx
      }
      of bx) {
      var qx, hx;
      if (Lx && !1 === (null === (qx = (hx = (0, yp.h)(nx)).isReadyForSubMesh) || void 0 === qx ? void 0 : qx.call(hx, ox, Zx, xx, Yx))) return !1
    }
    return !0
  }
}

function lb(xx, px, gx) {
  return xx.codeVersion !== px.version && function(xx, px) {
    const gx = [],
      Zx = [];
    for (const {
        feature: ax,
        state: wx,
        active: Nx
      }
      of px.features) {
      var Px, Ux, bx, Fx;
      if (Nx) Ib(null === (Px = (Ux = (0, yp.h)(ax)).getCustomCode) || void 0 === Px ? void 0 : Px.call(Ux, wx, "vertex", hx.e.WGSL), gx), Ib(null === (bx = (Fx = (0, yp.h)(ax)).getCustomCode) || void 0 === bx ? void 0 : bx.call(Fx, wx, "fragment", hx.e.WGSL), Zx)
    }
    const fx = [];
    for (const {
        feature: ax,
        state: wx
      }
      of px.features) {
      var zx, kx;
      const xx = null === (zx = (kx = (0, yp.h)(ax)).getUniforms) || void 0 === zx ? void 0 : zx.call(kx, wx, hx.e.WGSL);
      for (const px of null !== (sx = null === xx || void 0 === xx ? void 0 : xx.ubo) && void 0 !== sx ? sx : []) {
        var sx;
        px.size && px.type && fx.push({
          name: px.name,
          type: px.type,
          arraySize: px.arraySize
        })
      }
    }
    xx.vertexCode = gx, xx.fragmentCode = Zx, xx.pluginUniforms = fx, xx.codeKey = JSON.stringify([gx, Zx, fx]), xx.codeVersion = px.version
  }(xx, px), `${gx}#${xx.codeKey}`
}

function Ib(xx, px) {
  if (xx)
    for (const gx in xx) xx[gx] && px.push([gx, xx[gx]])
}
const cb = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class vb {
  constructor(xx) {
    this.warnOnce = xx, this.states = new Map
  }
  renderState(xx, px, gx, Zx) {
    var Px;
    let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      bx = null !== (Px = xx.sideOrientation) && void 0 !== Px ? Px : px.sideOrientation;
    px._getWorldMatrixDeterminant() < 0 && (bx = 0 === bx ? 1 : 0);
    const Fx = "triangle-list" === Ux,
      fx = gx ? xx.alphaMode : 0,
      zx = (!gx || (0 === fx || xx.forceDepthWrite)) && !xx.disableDepthWrite,
      kx = Fx && xx.backFaceCulling ? xx.cullBackFaces ? "back" : "front" : "none",
      sx = Fx && 0 !== bx ? "ccw" : "cw",
      ax = xx.depthFunction,
      wx = Fx ? xx.zOffset : 0,
      Nx = Fx ? xx.zOffsetUnits : 0,
      lx = !xx.disableColorWrite;
    return Zx && Zx.alphaMode === fx && Zx.depthWrite === zx && Zx.depthFunction === ax && Zx.cullMode === kx && Zx.frontFace === sx && Zx.zOffset === wx && Zx.zOffsetUnits === Nx && Zx.colourWrite === lx && Zx.topology === Ux ? Zx : this.stateFor(fx, zx, ax, kx, sx, wx, Nx, lx, Ux)
  }
  stateFor(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
    const zx = `${xx}|${px}|${gx}|${Zx}|${Px}|${Ux}|${bx}|${Fx}|${fx}`;
    let kx = this.states.get(zx);
    if (!kx) {
      var sx;
      const ax = xx ? Up(xx) : null;
      xx && !ax && this.warnOnce(`alpha:${xx}`, `alpha mode ${xx} is not supported`), kx = {
        key: zx,
        alphaMode: xx,
        depthFunction: gx,
        zOffset: Ux,
        zOffsetUnits: bx,
        topology: fx,
        blend: ax,
        depthWrite: px,
        depthCompare: gx && null !== (sx = cb.get(gx)) && void 0 !== sx ? sx : null,
        cullMode: Zx,
        frontFace: Px,
        depthBias: -bx,
        depthBiasSlopeScale: -Ux,
        colourWrite: Fx
      }, this.states.set(zx, kx)
    }
    return kx
  }
}
var db = gx(40938);

function Yb(xx) {
  if (!xx.frozen) return -1;
  let px = xx.version;
  for (const {
      feature: gx,
      state: Zx,
      active: Px
    }
    of xx.features) {
    if (!Px || !gx.bind) continue;
    const xx = (0, yp.h)(gx).uniformsVersion;
    if (!xx) return -1;
    px += xx(Zx)
  }
  return px
}
class qb {
  constructor(xx, px, gx) {
    this.slots = xx, this.data = px, this.textures = gx, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(xx, px) {
    this.write4(xx, px, 0, 0, 0, 1)
  }
  updateFloat2(xx, px, gx) {
    this.write4(xx, px, gx, 0, 0, 2)
  }
  updateFloat3(xx, px, gx, Zx) {
    this.write4(xx, px, gx, Zx, 0, 3)
  }
  updateFloat4(xx, px, gx, Zx, Px) {
    this.write4(xx, px, gx, Zx, Px, 4)
  }
  updateVector3(xx, px) {
    this.write4(xx, px.x, px.y, px.z, 0, 3)
  }
  updateVector4(xx, px) {
    this.write4(xx, px.x, px.y, px.z, px.w, 4)
  }
  updateColor3(xx, px) {
    this.write4(xx, px.r, px.g, px.b, 0, 3)
  }
  updateColor4(xx, px, gx) {
    this.write4(xx, px.r, px.g, px.b, gx, 4)
  }
  updateFloatsFrom(xx, px, gx, Zx) {
    const Px = this.slots.get(xx);
    if (!Px) return;
    const Ux = this.data,
      bx = Px.offset;
    for (let Fx = 0; Fx < Zx; Fx++) Ux[bx + Fx] = px[gx + Fx]
  }
  updateFloat3TimesFloats(xx, px, gx, Zx) {
    const Px = this.slots.get(xx);
    if (!Px) return;
    const Ux = this.data,
      bx = Px.offset;
    Ux[bx] = px[gx] * Zx[0], Ux[bx + 1] = px[gx + 1] * Zx[1], Ux[bx + 2] = px[gx + 2] * Zx[2]
  }
  Dgx(xx, px) {
    const gx = this.slots.get(xx);
    gx && this.data.set(px.m, gx.offset)
  }
  updateMatrixFloats(xx, px) {
    const gx = this.slots.get(xx);
    gx && this.data.set(px, gx.offset)
  }
  updateFloatArray(xx, px) {
    const gx = this.slots.get(xx);
    if (!gx) return;
    if (!gx.arraySize || gx.stride === gx.floats) return void this.data.set(px, gx.offset);
    const Zx = Math.min(px.length, gx.floats * gx.arraySize);
    for (let Px = 0; Px < Zx; Px++) this.data[gx.offset + Math.floor(Px / gx.floats) * gx.stride + Px % gx.floats] = px[Px]
  }
  updateArray(xx, px) {
    this.updateFloatArray(xx, px)
  }
  setTexture(xx, px) {
    this.textures.set(xx, px), this.expected.delete(xx)
  }
  expectTexture(xx) {
    this.textures.set(xx, null), this.expected.add(xx)
  }
  write4(xx, px, gx, Zx, Px, Ux) {
    const bx = this.slots.get(xx);
    if (!bx) return;
    const Fx = this.data,
      fx = bx.offset;
    Fx[fx] = px, Ux > 1 && (Fx[fx + 1] = gx), Ux > 2 && (Fx[fx + 2] = Zx), Ux > 3 && (Fx[fx + 3] = Px)
  }
}

function hb(xx, px) {
  const gx = SP,
    Zx = db.j,
    Px = xx.lights,
    Ux = Math.min(xx.lightCount, 8);
  for (let bx = 0; bx < Ux; bx++) {
    const xx = gx.lights + bx * gx.lightStride,
      Ux = bx * db.e;
    px[xx] = Px[Ux + Zx.vector], px[xx + 1] = Px[Ux + Zx.vector + 1], px[xx + 2] = Px[Ux + Zx.vector + 2], px[xx + 3] = Px[Ux + Zx.kind] === db.f.directional ? 1 : 0, px[xx + 4] = Px[Ux + Zx.diffuse], px[xx + 5] = Px[Ux + Zx.diffuse + 1], px[xx + 6] = Px[Ux + Zx.diffuse + 2], px[xx + 7] = Px[Ux + Zx.range], px[xx + 8] = Px[Ux + Zx.specular], px[xx + 9] = Px[Ux + Zx.specular + 1], px[xx + 10] = Px[Ux + Zx.specular + 2], px[xx + 11] = Px[Ux + Zx.range]
  }
  px[gx.fogInfos] = xx.fogMode, px[gx.fogInfos + 1] = xx.fogStart, px[gx.fogInfos + 2] = xx.fogEnd, px[gx.fogInfos + 3] = xx.fogDensity, px[gx.fogColour] = xx.fogColour[0], px[gx.fogColour + 1] = xx.fogColour[1], px[gx.fogColour + 2] = xx.fogColour[2], px[gx.outputHeight] = xx.renderHeight, px[gx.animTick] = xx.animTick, px[gx.timeMs] = xx.timeMs
}
class nb {
  constructor(xx) {
    this.instancesOf = xx
  }
  refreshModelUniforms(xx, px, gx, Zx) {
    const Px = Yb(gx);
    if (Px >= 0 && Px === px.heldVersion && px.textures.get("diffuseSampler") === gx.diffuseTexture && px.textures.get("reflectionCubeSampler") === gx.reflectionTexture && px.textures.get("opacitySampler") === gx.opacityTexture && px.textures.get("emissiveSampler") === gx.emissiveTexture) return !0;
    if (Px < 0)
      for (const Ux of this.instancesOf(gx)) Ux.heldVersion = -1;
    return this.writeModelUniforms(xx, px, gx, Zx), px.heldVersion = Px, !1
  }
  writeModelUniforms(xx, px, gx, Zx) {
    const {
      ubo: Px
    } = px, Ux = gx.diffuseTexture, bx = gx.diffuseColor;
    Px.updateFloat4("vDiffuseColor", bx[0], bx[1], bx[2], gx.alpha), Ux && (Px.updateFloat2("vDiffuseInfos", Ux.uvSet, Ux.level), Px.updateMatrixFloats("diffuseMatrix", Ux.matrix)), Px.updateFloat("alphaCutOff", gx.alphaCutOff), Px.updateFloatsFrom("vEmissiveColor", gx.emissiveColor, 0, 3), Px.updateFloat3TimesFloats("vAmbientColor", Zx.ambientColour, 0, gx.ambientColor);
    const Fx = gx.specularColor;
    Px.updateFloat4("vSpecularColor", Fx[0], Fx[1], Fx[2], gx.specularPower), Px.setTexture("diffuseSampler", Ux);
    const fx = gx.opacityTexture;
    fx && (Px.updateFloat2("vOpacityInfos", fx.uvSet, fx.level), Px.updateMatrixFloats("opacityMatrix", fx.matrix)), Px.setTexture("opacitySampler", fx);
    const zx = gx.emissiveTexture;
    zx && (Px.updateFloat2("vEmissiveInfos", zx.uvSet, zx.level), Px.updateMatrixFloats("emissiveMatrix", zx.matrix)), Px.setTexture("emissiveSampler", zx);
    const kx = gx.reflectionTexture;
    kx && Px.updateMatrixFloats("reflectionMatrix", kx.matrix), Px.updateFloat2("vReflectionInfos", kx ? kx.level * xx.iblIntensity : 0, gx.roughness), Px.setTexture("reflectionCubeSampler", kx);
    const sx = xx.uN();
    for (const {
        feature: Nx,
        state: lx,
        active: Ix
      }
      of gx.features) {
      var ax, wx;
      if (Ix) null === (ax = (wx = (0, yp.h)(Nx)).bind) || void 0 === ax || ax.call(wx, lx, Px, xx, sx)
    }
  }
}

function ob(xx) {
  const px = xx.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(px) ? "u32" : /i32|^vec\di$/.test(px) ? "i32" : "f32"
}

function Lb(xx, px) {
  const gx = xx.getSize(),
    Zx = ob(px),
    Px = xx => 4 === gx ? `${xx}x4` : 2 === gx ? `${xx}x2` : null;
  if ("f32" === Zx) {
    if (5126 === xx.type) return 1 === gx ? "float32" : gx >= 2 && gx <= 4 ? `float32x${gx}` : null;
    if (!xx.normalized) return null;
    switch (xx.type) {
      case 5121:
        return Px("unorm8");
      case 5120:
        return Px("snorm8");
      case 5123:
        return Px("unorm16");
      case 5122:
        return Px("snorm16")
    }
    return null
  }
  const Ux = "u32" === Zx ? "uint" : "sint";
  switch (xx.type) {
    case 5125:
    case 5124:
      return 1 === gx ? `${Ux}32` : gx <= 4 ? `${Ux}32x${gx}` : null;
    case 5121:
    case 5120:
      return Px(`${Ux}8`);
    case 5123:
    case 5122:
      return Px(`${Ux}16`)
  }
  return null
}

function Tb(xx) {
  var px;
  const gx = /(8|16|32)(?:x(\d))?$/.exec(xx);
  return gx ? Number(gx[1]) / 8 * Number(null !== (px = gx[2]) && void 0 !== px ? px : 1) : 4
}
class Cb {
  constructor(xx, px, gx) {
    this.resources = xx, this.limits = px, this.warnOnce = gx, this.layouts = new Map
  }
  resolveInputs(xx, px, gx, Zx) {
    const Px = [],
      Ux = gx.program.attributes,
      bx = [];
    for (let kx = 0; kx < Ux.length; kx++) {
      const gx = Ux[kx],
        Fx = gx.optional ? null : this.resources.vertexInput(xx, gx.name, Zx);
      if (!Fx) {
        const xx = ob(gx.type),
          px = "u32" === xx ? "uint32x4" : "i32" === xx ? "sint32x4" : "float32x4";
        bx.push(null);
        const Zx = Px.find((xx => null === xx.data));
        Zx ? Zx.attributes.push({
          shaderLocation: kx,
          offset: 0,
          format: px
        }) : Px.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: kx,
            offset: 0,
            format: px
          }]
        });
        continue
      }
      const fx = Fx.getBuffer();
      bx.push(Fx);
      const zx = Lb(Fx, gx.type);
      if (!zx) return this.warnOnce(`format:${px}:${gx.name}`, `${px}'s ${gx.name} (type ${Fx.type}, size ${Fx.getSize()}) has no WebGPU vertex format`), null;
      const sx = Fx.getIsInstanced() ? "instance" : "vertex",
        ax = Fx.byteStride,
        wx = Tb(zx),
        Nx = Px.find((xx => xx.data === fx && xx.stride === ax && xx.step === sx && Fx.byteOffset >= xx.base && Fx.byteOffset - xx.base + wx <= ax));
      Nx ? Nx.attributes.push({
        shaderLocation: kx,
        offset: Fx.byteOffset - Nx.base,
        format: zx
      }) : Px.push({
        data: fx,
        base: Fx.byteOffset,
        stride: ax,
        step: sx,
        attributes: [{
          shaderLocation: kx,
          offset: 0,
          format: zx
        }]
      })
    }
    if (Px.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${px}`, `${px} needs ${Px.length} vertex buffers`), null;
    let Fx = "";
    for (const kx of Px) {
      Fx += `${kx.stride}${"instance"===kx.step?"i":"v"}`;
      for (const xx of kx.attributes) Fx += `,${xx.shaderLocation}:${xx.offset}:${xx.format}`;
      Fx += ";"
    }
    let fx = this.layouts.get(Fx);
    fx || (fx = {
      key: Fx,
      buffers: Px.map((xx => ({
        arrayStride: xx.stride,
        stepMode: xx.step,
        attributes: xx.attributes
      }))),
      instanceEnds: Px.map((xx => {
        let px = -1;
        if ("instance" === xx.step)
          for (const gx of xx.attributes) px = Math.max(px, gx.offset + Tb(gx.format));
        return px
      }))
    }, this.layouts.set(Fx, fx));
    const zx = Px.map((xx => xx.base));
    return {
      program: gx,
      sources: bx,
      layout: fx,
      slotData: Px.map((xx => xx.data)),
      UW: zx,
      buffers: [],
      offsets: zx,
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

function Hb(xx, px, gx, Zx) {
  const Px = px.program.program.attributes;
  for (let Ux = 0; Ux < Px.length; Ux++) {
    if ((Px[Ux].optional ? null : gx.vertexInput(xx, Px[Ux].name, Zx)) !== px.sources[Ux]) return !1
  }
  return !0
}
var Bb = gx(40660);
const eb = new Bb.rN,
  Xb = new Bb.rN,
  yb = new Bb.Quaternion,
  Db = new Float64Array(3),
  Jb = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  Qb = new WeakMap,
  Kb = new Float64Array(16);

function Wb(xx, px, gx) {
  var Zx;
  const Px = gx.worldMatrix;
  xx.updateFloat3("viewFrom", Px[12], Px[13], Px[14]), xx.updateFloatsFrom("zenithOffset", px.cameraOffset, 0, 3), xx.updateFloatsFrom("up", px.up, 0, 3), px.luminance > 0 && Qb.set(px, px.luminance);
  const Ux = null !== (Zx = Qb.get(px)) && void 0 !== Zx ? Zx : 0;
  var bx;
  xx.updateFloat("exposure", Ux), xx.updateFloat("exposureScale", Ux > 0 ? (bx = Ux, Math.log2(2 / Math.pow(bx, 4))) : 0), xx.updateFloat("turbidity", px.turbidity), xx.updateFloat("rayleigh", px.rayleigh), xx.updateFloat("mieStrength", px.mieCoefficient), xx.updateFloat("mieFocus", px.mieDirectionalG), xx.updateFloatsFrom("tint", px.tint, 0, 3), xx.updateFloat("fogOn", px.fog && gx.fogEnabled && 0 !== gx.fogMode ? 1 : 0), xx.updateFloat("ditherOn", px.dithering ? 1 : 0);
  const Fx = px.sunPosition;
  if (eb.set(Fx[0], Fx[1], Fx[2]), !px.useSunPosition) {
    const xx = Math.PI * (px.inclination - .5),
      gx = 2 * Math.PI * (px.azimuth - .5);
    eb.set(px.distance * Math.cos(gx) * Math.cos(xx), px.distance * Math.sin(-xx), px.distance * Math.sin(gx) * Math.cos(xx)), Bb.Quaternion.FromUnitVectorsToRef(Bb.rN.UpReadOnly, Xb.set(px.up[0], px.up[1], px.up[2]), yb), eb.rotateByQuaternionToRef(yb, eb)
  }
  xx.updateVector3("sun", eb), Db[0] = eb.x, Db[1] = eb.y, Db[2] = eb.z;
  const fx = Op(px, Db, Jb);
  xx.updateFloatsFrom("sunDir", fx.sunDir, 0, 3), xx.updateFloat("sunE", fx.sunE), xx.updateFloatsFrom("inScatterR", fx.inScatterR, 0, 3), xx.updateFloatsFrom("inScatterM", fx.inScatterM, 0, 3), xx.updateFloatsFrom("extinctionBeta", fx.extinctionBeta, 0, 3), xx.updateFloat("sunsetMix", fx.sunsetMix), xx.updateFloat("sunDiscE", fx.sunDiscE), xx.updateFloat("mieScale", fx.mieScale), xx.updateFloat("mieBase", fx.mieBase), xx.updateFloat("mieSlope", fx.mieSlope)
}

function tb(xx, px) {
  const gx = px.fogEnabled && 0 !== px.fogMode ? 1 : 0,
    Zx = px.fogColour;
  xx.updateFloat3("fogColour", Zx[0] * gx, Zx[1] * gx, Zx[2] * gx), xx.updateFloatsFrom("skyLightColour", px.skyLightColour, 0, 3), xx.updateFloatsFrom("ambientLightColour", px.ambientLightColour, 0, 3);
  const Px = px.xUx;
  xx.updateFloat("sunOpacity", Px[0]), xx.updateFloat("moonOpacity", Px[1]), xx.updateFloat("starOpacity", Px[2])
}

function Ob(xx, px) {
  const gx = Kb;
  gx[0] = px.far, gx[5] = px.far, gx[10] = px.far, gx[15] = 1;
  const Zx = xx.infiniteDistance;
  for (let Px = 0; Px < 3; Px++) gx[12 + Px] = xx.position[Px] + (Zx ? px.worldMatrix[12 + Px] : 0);
  return Kb
}
var Vb;
const Mb = "earth-sky-lut",
  Gb = new WeakMap;

function Sb(xx) {
  let px = Gb.get(xx);
  if (!px) {
    const gx = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    px = {
      view: xx.createTexture({
        label: Mb,
        size: [...Rp],
        format: "rgba16float",
        usage: gx
      }).createView(),
      sampler: xx.createSampler({
        label: Mb,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, Gb.set(xx, px)
  }
  return px
}

function ub() {
  const {
    lookup: xx,
    lookupSampler: px
  } = Dp.w, gx = GPUShaderStage.FRAGMENT;
  return [{
    binding: xx,
    visibility: gx,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: px,
    visibility: gx,
    sampler: {
      type: "filtering"
    }
  }]
}

function ib(xx) {
  const {
    view: px,
    sampler: gx
  } = Sb(xx), {
    lookup: Zx,
    lookupSampler: Px
  } = Dp.w;
  return [{
    binding: Zx,
    resource: px
  }, {
    binding: Px,
    resource: gx
  }]
}
const rb = [...new Set((null !== (Vb = iU().match(/\bsky\.\w+/g)) && void 0 !== Vb ? Vb : []).map((xx => xx.slice(4))))].map((xx => hU.slots.get(xx)));
class mb {
  constructor(xx, px) {
    this.device = xx, this.handle = {}, this.drawn = new Float32Array(hU.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const gx = Sb(xx);
    this.target = gx.view, px.bindEngineTexture(this.handle, gx), this.layout = xx.createBindGroupLayout({
      label: Mb,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(xx, px) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: gx
    } = this;
    if (rb.every((px => {
        let {
          offset: Zx,
          floats: Px
        } = px;
        for (let Ux = Zx; Ux < Zx + Px; Ux++)
          if (xx[Ux] !== gx[Ux]) return !1;
        return !0
      }))) return;
    let Zx = this.groups.get(px);
    Zx || (Zx = this.device.createBindGroup({
      label: Mb,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: px
        }
      }]
    }), this.groups.set(px, Zx)), this.pending = {
      data: xx,
      group: Zx
    }
  }
  encode(xx) {
    const {
      pending: px,
      pipeline: gx
    } = this;
    if (!px || !gx) return;
    this.pending = null, this.drawn.set(px.data.subarray(0, this.drawn.length));
    const Zx = xx.beginRenderPass({
      label: Mb,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    Zx.setPipeline(gx), Zx.setBindGroup(0, px.group), Zx.draw(3), Zx.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const xx = this.device.createShaderModule({
      label: Mb,
      code: iU()
    });
    this.device.createRenderPipelineAsync({
      label: Mb,
      layout: this.device.createPipelineLayout({
        label: Mb,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: xx,
        entryPoint: "vs"
      },
      fragment: {
        module: xx,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((xx => {
      this.pipeline = xx
    }), (xx => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", xx), kp(this.device, "mesh", Mb, xx)
    }))
  }
}
var Eb = gx(41129),
  jb = gx(40989);
const Rb = new Float64Array(9),
  Ab = new Float64Array(3),
  xF = new Float64Array(4);

function pF(xx, px) {
  return Rb[3 * xx] * Rb[3 * px] + Rb[3 * xx + 1] * Rb[3 * px + 1] + Rb[3 * xx + 2] * Rb[3 * px + 2]
}

function gF(xx, px, gx) {
  return Ab[xx] * Ab[px] - pF(xx, px) / gx
}

function ZF(xx, px, gx, Zx, Px) {
  const Ux = Math.sqrt(px * px - xx * gx),
    bx = Math.floor((px - Ux) / gx) - 2,
    Fx = Math.ceil((px + Ux) / gx) + 2,
    fx = gx > 0 && bx <= Fx;
  xF[Px] = fx ? Math.min(Math.max(bx, 0), Zx) : 0, xF[Px + 1] = fx ? Math.min(Math.max(Fx, 0), Zx) : Zx
}

function PF(xx, px, gx, Zx, Px, Ux) {
  xx[4 * px] = gx, xx[4 * px + 1] = Zx, xx[4 * px + 2] = Px, xx[4 * px + 3] = Ux
}

function UF(xx, px, gx, Zx, Px) {
  const Ux = px;
  if (Ux[1] || Ux[3] || Ux[4] || Ux[7] || Ux[12] || Ux[13] || Ux[15] || !(Ux[0] && Ux[5] && Ux[11] && Zx > 0 && Px > 0)) return !1;
  const bx = 1 / Ux[11],
    Fx = 2 / (Ux[0] * Zx),
    fx = -2 / (Ux[5] * Px),
    zx = -(1 + Ux[8] * bx) / Ux[0],
    kx = (1 - Ux[9] * bx) / Ux[5];
  for (let lx = 0; lx < 3; lx++) Rb[lx] = gx[lx] * Fx, Rb[3 + lx] = gx[4 + lx] * fx, Rb[6 + lx] = gx[lx] * zx + gx[4 + lx] * kx + gx[8 + lx] * bx;
  const sx = pF(2, 2),
    ax = Math.cos(xx.angle) * Math.sqrt(sx);
  if (!(ax > 0)) return !1;
  const wx = xx.uniform,
    Nx = xx.screen;
  Nx[0] = pF(0, 0) / sx, Nx[1] = 2 * pF(0, 1) / sx, Nx[2] = pF(1, 1) / sx, Nx[3] = 2 * pF(0, 2) / sx, Nx[4] = 2 * pF(1, 2) / sx;
  for (let lx = 0; lx < 3; lx++) Ab[lx] = (Rb[3 * lx] * wx[0] + Rb[3 * lx + 1] * wx[1] + Rb[3 * lx + 2] * wx[2]) / ax, Nx[5 + lx] = Ab[lx];
  return function(xx, px, gx, Zx) {
    const Px = gF(0, 0, xx),
      Ux = gF(0, 1, xx),
      bx = gF(1, 1, xx),
      Fx = gF(0, 2, xx),
      fx = gF(1, 2, xx),
      zx = gF(2, 2, xx),
      kx = Px * bx - Ux ** 2;
    ZF(bx * zx - fx ** 2, Ux * fx - Fx * bx, kx, px, 0), ZF(Px * zx - Fx ** 2, Ux * Fx - Px * fx, kx, gx, 2);
    const sx = xF[0],
      ax = xF[1],
      wx = xF[2],
      Nx = xF[3];
    PF(Zx, 0, 0, 0, px, wx), PF(Zx, 1, 0, Nx, px, gx - Nx), PF(Zx, 2, 0, wx, sx, Nx - wx), PF(Zx, 3, ax, wx, px - ax, Nx - wx), PF(Zx, 4, sx, wx, ax - sx, Nx - wx)
  }(sx, Zx, Px, xx.cut), xx.width = Zx, xx.height = Px, !0
}
class bF {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function FF(xx, px, gx, Zx, Px) {
  const Ux = xx[px + 12] - gx[0],
    bx = xx[px + 13] - gx[1],
    Fx = xx[px + 14] - gx[2],
    fx = Math.hypot(Ux, bx, Fx),
    zx = Math.hypot(xx[px], xx[px + 1], xx[px + 2]),
    kx = Math.hypot(xx[px + 4], xx[px + 5], xx[px + 6]);
  return fx > 0 && zx > 0 && kx > 0 && (Px.angle = Math.atan(Math.hypot(zx, kx) / (2 * fx)) + Zx, Px.pad = Zx, Px.ringTan = 1.6 * Math.min(zx, kx) / (2 * fx), Px.uniform[0] = Ux / fx, Px.uniform[1] = bx / fx, Px.uniform[2] = Fx / fx, Px.uniform[3] = Math.cos(Px.angle), !0)
}

function fF(xx, px, gx) {
  const Zx = Math.min(Math.abs(xx[0]) * px, Math.abs(xx[5]) * gx) / 2;
  return Zx > 0 ? Math.atan(1 / Zx) : Math.PI / 2
}

function zF(xx, px) {
  const gx = xx.angle + px;
  return px <= xx.pad && gx < Math.PI / 2 && Math.tan(gx) <= xx.ringTan
}

function kF(xx, px) {
  const gx = xx.uniform,
    Zx = -Math.sin(xx.angle);
  for (let Px = 8; Px < 24; Px += 4)
    if (px[Px] * gx[0] + px[Px + 1] * gx[1] + px[Px + 2] * gx[2] < Zx) return !1;
  return !0
}
const sF = (xx, px) => ({
    srcFactor: xx,
    dstFactor: px,
    operation: "add"
  }),
  aF = new WeakMap,
  wF = {
    color: xb.color,
    alpha: sF("one", "one-minus-src-alpha")
  };
class NF {
  constructor() {
    this.geometry = (0, jb.m)(function() {
      const xx = (0, Eb.k)({
          width: 1,
          height: 1
        }),
        {
          positions: px,
          normals: gx,
          uvs: Zx,
          indices: Px
        } = xx,
        Ux = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const bx of [1, 1.6])
        for (let Px = 0; Px < 4; Px++) px.push(xx.positions[3 * Px] * bx, xx.positions[3 * Px + 1] * bx, 0), gx.push(0, 0, -1), Zx.push((xx.uvs[2 * Px] - .5) * bx + .5, (xx.uvs[2 * Px + 1] - .5) * bx + .5), Ux.push(1, 1, 1, 0);
      for (let bx = 0; bx < 4; bx++) {
        const xx = (bx + 1) % 4;
        Px.push(4 + bx, 8 + bx, 8 + xx, 4 + bx, 8 + xx, 4 + xx)
      }
      return {
        positions: px,
        normals: gx,
        uvs: Zx,
        indices: Px,
        named: {
          color: Ux
        }
      }
    }()), this.cone = new bF, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new bF, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  Cw(xx, px, gx) {
    this.projection.set(gx.projectionMatrix);
    const Zx = fF(gx.projectionMatrix, gx.renderWidth, gx.renderHeight),
      Px = this.eye;
    for (let bx = 0; bx < 3; bx++) Px[bx] = gx.worldMatrix[12 + bx];
    this.width = gx.renderWidth, this.height = gx.renderHeight, this.sighted = null;
    let Ux = null;
    for (const bx of xx) {
      const xx = bx.material.model,
        Fx = bx.slotOffset / 4,
        fx = this.spare;
      if (null !== xx && void 0 !== xx && xx.skyBody && xx.alpha * px[Fx + 16] > 0 && (this.sighted ??= bx, FF(px, Fx, Px, Zx, fx) && kF(fx, gx.frustum) && zF(fx, Zx))) {
        if (Ux) return null;
        Ux = bx, this.spare = this.cone, this.cone = fx, this.opaque = xx.alpha * px[Fx + 16] >= 1
      }
    }
    return Ux && UF(this.cone, gx.projectionMatrix, gx.worldMatrix, gx.renderWidth, gx.renderHeight) ? Ux : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(xx, px, gx) {
    const Zx = this.madeOf;
    return Zx[0] === xx && Zx[1] === px && Zx[2] === gx.program && Zx[3] === gx.state || (Zx.splice(0, 4, xx, px, gx.program, gx.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(xx, px) {
    (this.building ? px && this.complete : this.warmOn.has(xx)) ? this.warmOn.add(xx): (this.warmOn.delete(xx), this.cold = !0)
  }
  secondKey(xx) {
    let px = this.secondKeys.get(xx);
    return px || (px = {}, this.secondKeys.set(xx, px)), px
  }
  warm(xx) {
    for (const px of xx) this.warmDraw(px)
  }
  warmDraw(xx) {
    let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    xx ? px.push(xx) : this.complete = !1
  }
  set(xx, px, gx, Zx, Px, Ux, bx) {
    for (const Fx of xx) Fx === Px ? this.list.push(Ux, bx) : this.list.push(Fx === xx[0] ? px : Fx === gx ? Zx : Fx);
    this.twins.set(px, xx[0]), this.needs.push(px, xx[0]), Zx && (this.twins.set(Zx, gx), this.needs.push(Zx, gx)), this.needs.push(Ux, bx)
  }
  setNight(xx, px, gx, Zx) {
    this.list.push(xx[0], Zx, px);
    for (const Px of xx) Px !== xx[0] && Px !== px && Px !== gx && this.list.push(Px);
    this.needs.push(xx[0], px, Zx)
  }
  draw(xx, px) {
    if (0 === this.twins.size) return px(this.list);
    const {
      cut: gx,
      width: Zx,
      height: Px
    } = this.cone, Ux = this.one;
    let bx = 0;
    for (const Fx of this.list) {
      const fx = this.twins.get(Fx);
      if (Ux[0] = Fx, fx) {
        for (let Zx = 0; Zx < gx.length; Zx += 4) gx[Zx + 2] > 0 && gx[Zx + 3] > 0 && (xx.setScissorRect(gx[Zx], gx[Zx + 1], gx[Zx + 2], gx[Zx + 3]), Ux[0] = Zx < 16 ? fx : Fx, bx += px(Ux));
        xx.setScissorRect(0, 0, Zx, Px)
      } else bx += px(Ux)
    }
    return bx
  }
  fits(xx) {
    const {
      targetWidth: px,
      targetHeight: gx
    } = xx;
    return px === this.cone.width && gx === this.cone.height && zF(this.cone, fF(this.projection, px, gx))
  }
  aheadOn(xx) {
    return this.ahead && xx.targetWidth === this.width && xx.targetHeight === this.height
  }
}
class lF {
  constructor(xx, px) {
    this.device = xx, this.resources = px, this.version = 0, this.data = new Float32Array(fg.floats), this.ubo = new qb(fg.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(xx, px, gx, Zx) {
    var Px;
    if (! function(xx) {
        return !!xx && gg.e.some((px => {
          var gx;
          return !(null === (gx = (0, Jp.e)(xx.defineFor(px))) || void 0 === gx || !gx.sky)
        }))
      }(Zx)) return;
    const Ux = this.ubo;
    let bx = kg;
    px && (Wb(Ux, px, xx), tb(Ux, xx), Ux.updateFloat4("fogInfos", xx.fogMode, xx.fogStart, xx.fogEnd, xx.fogDensity), Ux.updateFloatsFrom("boxCentre", Ob(px, xx), 12, 3), Ux.updateFloat("boxHalf", xx.far / 2), bx = sg);
    let Fx = null;
    !px && gx && (Fx = this.resources.boundTexture(gx), Fx && (Ux.updateMatrixFloats("cubeMatrix", gx.matrix), Ux.updateFloat("cubeLevel", gx.level), Ux.updateFloat("cubeOppositeZ", gx.invertZ ? 1 : 0), Ux.updateFloat("cubeLuminance", "cube" === gx.source.kind && gx.source.luminance ? 1 : 0), bx = ag)), Ux.updateFloatsFrom("clear", xx.clearColour, 0, 3), Ux.updateFloat("kind", bx), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (Px = Fx) && void 0 !== Px ? Px : this.standInCube())
  }
  entries() {
    var xx;
    const px = Dp.w,
      gx = null !== (xx = this.cube) && void 0 !== xx ? xx : this.standInCube();
    return [{
      binding: px.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: px.cube,
      resource: gx.view
    }, {
      binding: px.sampler,
      resource: gx.sampler
    }, ...ib(this.device)]
  }
  bindCube(xx) {
    var px;
    (null === (px = this.cube) || void 0 === px ? void 0 : px.view) === xx.view && this.cube.sampler === xx.sampler || (this.cube = xx, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * fg.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const xx = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: xx.createView({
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
var IF = gx(42490);
const cF = new WeakMap,
  vF = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  dF = new WeakMap;

function YF(xx) {
  let px = dF.get(xx);
  if (!px) {
    const gx = Dp.p,
      Zx = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      Px = xx.createTexture({
        label: "shader-pack-noise",
        size: [gx, gx],
        format: "rgba8unorm",
        usage: Zx
      });
    xx.queue.writeTexture({
      texture: Px
    }, (0, Dp.L)(), {
      bytesPerRow: 4 * gx
    }, [gx, gx]);
    const Ux = xx.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    px = {
      view: Px.createView(),
      sampler: Ux
    }, dF.set(xx, px)
  }
  return px
}
const qF = {
  tile: new WeakMap,
  reach: new WeakMap
};

function hF(xx, px) {
  let gx = qF[px].get(xx);
  if (!gx) {
    const Zx = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [Px, Ux] = "tile" === px ? ["sky-cells", "r32float"] : ["sky-cell-reach", IF.i.reach.format];
    gx = xx.createTexture({
      label: Px,
      size: [IF.i.size, IF.i.size],
      format: Ux,
      usage: Zx
    }).createView(), qF[px].set(xx, gx)
  }
  return gx
}

function nF(xx) {
  return hF(xx, "tile")
}

function oF(xx) {
  return hF(xx, "reach")
}

function LF(xx) {
  return `${xx.depth?"-depth":""}${xx.sunShadow?"-shadow":""}${xx.shadowMask?"-mask":""}${xx.sky?"-sky":""}${xx.noise?"-noise":""}${xx.cells?"-cells":""}${"reach"===xx.cells?"-reach":""}`
}

function TF(xx) {
  let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${xx.depth||px&&xx.shadowMask?"terrain-":""}shader-pack-inputs${LF(xx)}`
}

function CF(xx, px) {
  let gx = cF.get(xx);
  gx || (gx = new Map, cF.set(xx, gx));
  const Zx = LF(px);
  let Px = gx.get(Zx);
  if (!Px) {
    const Ux = [{
      binding: Dp.c,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: Dp.f
      }
    }, {
      binding: Dp.G,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (px.depth && Ux.push({
        binding: Dp.s,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), px.sunShadow && Ux.push(... function() {
        const xx = GPUShaderStage.FRAGMENT,
          px = Dp.A;
        return [{
          binding: px.uniform,
          visibility: xx,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: px.fw,
          visibility: xx,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: px.special,
          visibility: xx,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: px.volume,
          visibility: xx,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: px.sampler,
          visibility: xx,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: px.entities,
          visibility: xx,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: px.entityGrids,
          visibility: xx,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), px.shadowMask && Ux.push({
        binding: Dp.D,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), px.sky && Ux.push(... function() {
        const xx = GPUShaderStage.FRAGMENT,
          px = Dp.w;
        return [{
          binding: px.uniform,
          visibility: xx,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * fg.floats
          }
        }, {
          binding: px.cube,
          visibility: xx,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: px.sampler,
          visibility: xx,
          sampler: {
            type: "filtering"
          }
        }, ...ub()]
      }()), px.noise && Ux.push(... function() {
        const xx = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: Dp.n.texture,
          visibility: xx,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: Dp.n.sampler,
          visibility: xx,
          sampler: {
            type: "filtering"
          }
        }]
      }()), px.cells) {
      const xx = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Ux.push({
        binding: IF.i.texture,
        visibility: xx,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === px.cells && Ux.push({
        binding: IF.i.reach.texture,
        visibility: xx,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    Px = xx.createBindGroupLayout({
      label: TF(px),
      entries: Ux
    }), gx.set(Zx, Px)
  }
  return Px
}

function HF(xx) {
  return CF(xx, vF)
}

function BF(xx, px) {
  if (!px) return !1;
  const gx = (0, Jp.e)(xx);
  return !!gx && tZ(gx, px)
}

function eF(xx) {
  var px;
  return !(null === (px = (0, Jp.e)(xx)) || void 0 === px || !px.sky)
}

function XF(xx) {
  var px;
  return !(null === (px = (0, Jp.e)(xx)) || void 0 === px || !px.noise)
}

function yF(xx) {
  const px = (0, Jp.e)(xx);
  return null !== px && void 0 !== px && px.skyCellReach ? "reach" : !(null === px || void 0 === px || !px.skyCells) && "tile"
}

function DF(xx, px) {
  let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!IP(px)) return [];
  return [CF(xx, {
    depth: zP(px.packVariant),
    sunShadow: BF(px.packVariant, gx),
    shadowMask: Zx,
    sky: eF(px.packVariant),
    noise: XF(px.packVariant),
    cells: yF(px.packVariant)
  })]
}
class JF {
  constructor(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = xx, this.sunShadow = gx, this.sky = Zx, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(Dp.f), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = xx.createBuffer({
      label: "shader-pack-inputs",
      size: Dp.f,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Px = (0, Dp.J)(px);
    this.textures = xx.createBuffer({
      label: "shader-pack-textures",
      size: Px.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), xx.queue.writeBuffer(this.textures, 0, Px), this.bindGroup = xx.createBindGroup({
      label: "shader-pack-inputs",
      layout: HF(xx),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: Dp.c,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: Dp.G,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(xx, px, gx) {
    (0, Dp.M)(this.data, {
      seconds: xx.seconds(),
      lit: gx,
      renderOffset: xx.renderOffset(),
      sunDirection: xx.sunDirection(),
      eyePosition: px,
      shadowDirection: xx.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(xx, px) {
    var gx;
    let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const Fx = px ? this.sunShadow : null;
    if ((px || Zx) && !Fx) throw new Error("A shader pack program binds sun shadows on a page without them");
    const fx = Px ? this.sky : null;
    if (Px && !fx) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!xx && !Fx && !fx && !Ux && !bx) return this.bindGroup;
    xx && this.depthView !== xx && (this.depthView = xx, this.forgetGroups((xx => xx.depth))), Zx && this.maskView !== Zx && (this.maskView = Zx, this.forgetGroups((xx => !!xx.shadowMask))), fx && this.skyVersion !== fx.version && (this.skyVersion = fx.version, this.forgetGroups((xx => !!xx.sky)));
    const zx = (xx ? 1 : 0) | (Fx ? 2 : 0) | (Zx ? 4 : 0) | (fx ? 8 : 0) | (Ux ? 16 : 0) | (bx ? 32 : 0) | ("reach" === bx ? 64 : 0);
    let kx = null === (gx = this.partsBindGroups[zx]) || void 0 === gx ? void 0 : gx.group;
    if (!kx) {
      const px = {
          depth: !!xx,
          sunShadow: !!Fx,
          shadowMask: !!Zx,
          sky: Px,
          noise: Ux,
          cells: bx
        },
        gx = this.entries();
      if (xx && gx.push({
          binding: Dp.s,
          resource: xx
        }), Fx && gx.push(...Fx.entries()), Zx && gx.push({
          binding: Dp.D,
          resource: Zx
        }), fx && gx.push(...fx.entries()), Ux) {
        const {
          view: xx,
          sampler: px
        } = YF(this.device);
        gx.push({
          binding: Dp.n.texture,
          resource: xx
        }, {
          binding: Dp.n.sampler,
          resource: px
        })
      }
      bx && gx.push({
        binding: IF.i.texture,
        resource: nF(this.device)
      }), "reach" === bx && gx.push({
        binding: IF.i.reach.texture,
        resource: oF(this.device)
      }), kx = this.device.createBindGroup({
        label: TF(px, !0),
        layout: CF(this.device, px),
        entries: gx
      }), this.partsBindGroups[zx] = {
        parts: px,
        group: kx
      }
    }
    return kx
  }
  forgetGroups(xx) {
    for (const [px, gx] of this.partsBindGroups.entries()) gx && xx(gx.parts) && (this.partsBindGroups[px] = void 0)
  }
  bind(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    xx.setBindGroup(Dp.d, this.bindGroupFor(px, gx, Zx, Px, Ux, bx))
  }
}
const QF = {
  name: "earthSky",
  uniqueId: -1
};
class KF {
  constructor(xx, px, gx) {
    this.meshes = xx, this.device = px, this.resources = gx, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new NF, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const xx = this.skyPackVariant,
      px = jU(xx),
      gx = this.meshes.programOnce(px, px, {
        ...vF,
        noise: XF(xx),
        cells: yF(xx)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => RU(xx)));
    return gx && !gx.failed ? gx : this.plainEarthSky(!1)
  }
  plainEarthSky(xx) {
    return xx ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", RU(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", RU(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const xx = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(jU(this.skyPackVariant));
    return xx && !xx.failed ? xx.key : "earthSky"
  }
  pushEarthSky(xx, px) {
    this.earthSkyLut ??= new mb(this.device, this.resources);
    const gx = this.meshes.lists.skyDraws[0],
      Zx = gx && function(xx) {
        var px;
        const gx = xx.material.model,
          Zx = null === gx || void 0 === gx ? void 0 : gx.reflectionTexture,
          Px = null === (px = xx.unit) || void 0 === px ? void 0 : px.owner;
        if (null === gx || void 0 === gx || !gx.stars || !Zx || "cube" !== Zx.source.kind || !Zx.source.luminance || Zx.invertZ || !Px) return !1;
        return function(xx) {
          for (let px = 0; px < 16; px++)
            if (xx[px] !== (px % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(Zx.matrix) && Px.infiniteDistance && function(xx) {
          const px = xx[0];
          return px > 0 && xx[5] === px && xx[10] === px && 0 === xx[1] && 0 === xx[2] && 0 === xx[4] && 0 === xx[6] && 0 === xx[8] && 0 === xx[9]
        }(Px.getWorldMatrix().m) && !(gx.fogEnabled && Px.applyFog)
      }(gx) ? gx : null;
    let Px = null;
    if (Zx) {
      const xx = Zx.material.model.reflectionTexture;
      Px = this.starsAt ??= {
        cube: xx,
        brightness: 0
      }, Px.cube = xx, Px.brightness = function(xx, px) {
        var gx, Zx;
        const Px = xx.material.model;
        return Px.reflectionTexture.level * px * Px.alpha * (null !== (gx = null === (Zx = xx.unit) || void 0 === Zx ? void 0 : Zx.owner.visibility) && void 0 !== gx ? gx : 1)
      }(Zx, px)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(xx, Zx, Px);
    const Ux = !!Px && Px.brightness > 0,
      bx = this.earthSkyDraw(this.plainEarthSky(Ux), xx, Px);
    if (!bx) return;
    this.placeEarthSky(bx, xx);
    const Fx = this.meshes.compiling > 0 || !bx.inputs.pipeline;
    !Ux && Fx ? this.standIn(bx, this.plainEarthSky(!0), xx, Px) : Fx && this.earthSkyStarless && this.standIn(bx, this.earthSkyStarless, xx, null), Zx && this.meshes.lists.skyDraws.shift(), bx.warms = Zx, this.meshes.lists.skyDraws.unshift(bx)
  }
  pushPackSky(xx, px, gx) {
    const Zx = this.packSkyProgram(),
      Px = Zx.program.material.slots.has(oU),
      Ux = px && gx.brightness > 0 && Px ? this.starsProgram(!1) : null,
      bx = Ux && this.earthSkyDraw(Ux, xx, gx),
      Fx = this.earthSkyDraw(Zx, xx, null);
    if (!Fx) return;
    this.placeEarthSky(Fx, xx);
    const fx = bx && this.earthSkyDraw(Zx, xx, null, !0);
    fx && (fx.slotOffset = bx.slotOffset = Fx.slotOffset, fx.whileCompiling = Fx, fx.needs = bx, bx.whileCompiling = px, bx.needs = fx, this.meshes.lists.skyDraws[0] = bx), this.meshes.lists.skyDraws.unshift(fx || Fx), Px && this.pushSkyBodyCover(xx, Zx, fx ? bx : null, gx)
  }
  pushSkyBodyCover(xx, px, gx, Zx) {
    const Px = this.skyBodyCover,
      Ux = this.meshes.lists.skyDraws,
      bx = Px.Cw(Ux, this.meshes.meshSlots.data, this.meshes.view),
      Fx = Px.sighted;
    if (!Fx && !Zx) return;
    if (this.coverProgram(px), !bx) {
      if (Fx && (Px.ahead = !0, Px.warming("ahead", px, Fx))) {
        if (Px.warmDraw(this.bodyCoverDraw(Fx, Fx.program, 2)), this.ringedProgram(Fx)) {
          const Ux = this.coverDraws(xx, px, gx, Zx, Fx);
          Px.warm(gx ? Ux : [Ux[0], Ux[2], Ux[3]]), this.warmCoverGate(xx, px, gx)
        }
        gx || this.warmDusk(xx, px)
      }
      return
    }
    const fx = null !== gx && Px.opaque,
      zx = Px.warming(fx ? "once" : gx ? "pass" : "day", px, bx);
    if (fx) {
      const Fx = this.bodyCoverDraw(bx, bx.program, 2);
      return void(Fx && (Fx.count = 6, Px.setNight(Ux, gx, bx, Fx), zx && this.ringedProgram(bx) && (Px.warm(this.coverDraws(xx, px, gx, Zx, bx)), this.warmCoverGate(xx, px, gx))))
    }
    const kx = this.coverDraws(xx, px, gx, Zx, bx),
      sx = kx[0],
      ax = kx[1],
      wx = kx[2],
      Nx = kx[3];
    sx && wx && Nx && (ax || !gx) && (sx.slotOffset = Ux[0].slotOffset, ax && (ax.slotOffset = sx.slotOffset), Px.set(Ux, sx, gx, ax, bx, wx, Nx), zx && (Px.warmDraw(this.bodyCoverDraw(bx, bx.program, 2)), this.warmCoverGate(xx, px, gx))), zx && !gx && (Px.ahead ||= !this.ringedProgram(bx), this.warmDusk(xx, px))
  }
  warmCoverGate(xx, px, gx) {
    const Zx = this.coverProgram(px);
    this.skyBodyCover.warmDraw(Zx && this.earthSkyDraw(Zx, xx, null, null === gx, this.skyBodyCover.cone.screen))
  }
  warmDusk(xx, px) {
    const gx = this.skyBodyCover;
    gx.warmDraw(this.earthSkyDraw(this.starsProgram(!1), xx, null), gx.dusk), gx.warmDraw(this.earthSkyDraw(this.starsProgram(!0), xx, null, !1, gx.cone.screen), gx.dusk), gx.warmDraw(this.earthSkyDraw(px, xx, null, !0), gx.dusk)
  }
  coverDraws(xx, px, gx, Zx, Px) {
    const Ux = this.coverProgram(px),
      bx = this.skyBodyCover.cone.screen,
      Fx = this.coverMade;
    Fx[0] = Ux && this.earthSkyDraw(Ux, xx, null, null !== gx, bx), Fx[1] = gx && this.earthSkyDraw(this.starsProgram(!0), xx, Zx, !1, bx);
    const fx = this.ringedProgram(Px);
    return Fx[2] = fx && this.bodyCoverDraw(Px, fx, 0), Fx[3] = fx && Fx[2] && this.bodyCoverDraw(Px, fx, 1), Fx
  }
  coverProgram(xx) {
    var px;
    if ((null === (px = this.covered) || void 0 === px ? void 0 : px[0]) !== xx) {
      const px = this.meshes.programOnce(`${xx.key}-cover`, `${xx.key}-cover`, xx.packParts, "the sky's cover of the sun and moon", (() => RU(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [xx, px], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(xx) {
    return xx ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", AU(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", AU(), "earthSky")
  }
  ringedProgram(xx) {
    const px = this.ringedPrograms.get(xx.program);
    if (void 0 !== px) return px;
    const gx = this.meshes.drawDefines.drawStates.get(xx.unit);
    if (!gx) return null;
    const Zx = gx.defines,
      Px = {
        ...Zx,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Ux = Zx.ALPHABLEND && !(Zx.ALPHATEST || Zx.VERTEXCOLOR || Zx.INSTANCES || Zx.PREMULTIPLYALPHA) ? this.meshes.programWithModel(gx.model, Px, kb(zb(Px))) : null;
    return this.ringedPrograms.set(xx.program, Ux), Ux
  }
  bodyCoverDraw(xx, px, gx) {
    const Zx = this.skyBodyCover.geometry,
      Px = xx.material.model,
      Ux = this.meshes.modelInstance(Px, px),
      bx = Ux.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(xx.unit.owner.pG(), Ux, Px, this.meshes.view),
      Fx = 1 === gx ? this.skyBodyCover.secondKey(Ux) : Ux,
      fx = this.meshes.bindMaterial(Ux, bx) && this.meshes.vertexInputs(Fx, Zx, "skyBodyCover", px, Zx),
      zx = this.resources.modelIndex(Zx),
      kx = this.resources.gpuBuffer(zx);
    if (!fx || !kx) return null;
    const sx = this.meshes.makeDraw(px, fx, function(xx) {
      let px = aF.get(xx);
      if (!px) {
        const gx = sF("dst-alpha", "one-minus-dst-alpha");
        px = [{
          ...xx,
          key: `${xx.key}|cover-body1`,
          blend: sF("zero", "one"),
          blendAlpha: sF("zero", "src-alpha")
        }, {
          ...xx,
          key: `${xx.key}|cover-body2`,
          blend: gx,
          blendAlpha: sF("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...xx,
          key: `${xx.key}|cover-night`,
          blend: gx,
          blendAlpha: sF("zero", "zero"),
          canvasAlphaOne: !0
        }], aF.set(xx, px)
      }
      return px
    }(xx.state)[gx], Ux, 1);
    return sx.indexBuffer = kx, sx.indexFormat = this.resources.indexFormat(zx), sx.count = 30, sx.slotOffset = xx.slotOffset, sx
  }
  placeEarthSky(xx, px) {
    this.earthSkyLut.update(xx.material.data, xx.material.buffer);
    const gx = Ob(px, this.meshes.view);
    xx.slotOffset = this.meshes.writeMeshSlot(gx, 1), xx.whileCompiling = null, xx.warms = null
  }
  standIn(xx, px, gx, Zx) {
    const Px = px === xx.program ? null : this.earthSkyDraw(px, gx, Zx);
    Px && (Px.slotOffset = xx.slotOffset, Px.whileCompiling = Px.needs = Px.warms = null, xx.whileCompiling = Px)
  }
  earthSkyDraw(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Ux = Zx ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let bx = Ux.get(xx);
    bx || (bx = this.meshes.newMaterialInstance(QF, null, xx), bx.ubo.setTexture(GU.name, this.earthSkyLut.handle), Ux.set(xx, bx)), Wb(bx.ubo, px, this.meshes.view), Px && bx.ubo.updateFloatsFrom(CU, Px, 0, 8), "earthSky" === xx.kind ? (bx.ubo.updateFloat("stars", gx ? gx.brightness : 0), bx.ubo.setTexture(qU.name, gx ? gx.cube : this.noStarsCube())) : (tb(bx.ubo, this.meshes.view), bx.ubo.updateFloat(oU, Zx ? 1 : 0));
    const Fx = this.meshes.vertexInputs(bx, QF, "earthSky", xx, null);
    if (xx.failed || !Fx || !this.meshes.bindMaterial(bx, !1)) return null;
    let fx = Fx.state;
    if (!fx)
      if (fx = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), xx === this.earthSkyStarsOnly || xx === this.earthSkyStarsCover) {
        const {
          color: px,
          alpha: gx
        } = xx === this.earthSkyStarsOnly ? xb : wF;
        fx = {
          ...fx,
          key: `${fx.key}|stars`,
          blend: px,
          blendAlpha: gx
        }
      } else Zx && (fx = {
        ...fx,
        key: `${fx.key}|open`,
        gateOpen: !0
      });
    const zx = this.meshes.makeDraw(xx, Fx, fx, bx, 1);
    return zx.count = cU.length, zx
  }
  noStarsCube() {
    if (!this.noStars) {
      const xx = "earth-sky-no-stars",
        px = this.device.createTexture({
          label: xx,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: px.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: xx
        })
      })
    }
    return this.noStars
  }
}
const WF = "sky-cells",
  tF = new WeakMap;

function OF(xx, px) {
  return xx.createBindGroupLayout({
    label: WF,
    entries: px
  })
}
class VF {
  constructor(xx) {
    this.device = xx, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const px = GPUShaderStage.COMPUTE,
      {
        out: gx
      } = IF.i.bindings,
      Zx = OF(xx, [{
        binding: gx,
        visibility: px,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      Px = OF(xx, [{
        binding: Dp.c,
        visibility: px,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: Dp.n.texture,
        visibility: px,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: Dp.n.sampler,
        visibility: px,
        sampler: {
          type: "filtering"
        }
      }]),
      Ux = OF(xx, []);
    this.layout = xx.createPipelineLayout({
      label: WF,
      bindGroupLayouts: [Zx, Ux, Ux, Px]
    });
    const bx = xx.createBuffer({
        label: WF,
        size: Dp.f,
        usage: GPUBufferUsage.UNIFORM
      }),
      Fx = YF(xx);
    this.groups = {
      own: xx.createBindGroup({
        label: WF,
        layout: Zx,
        entries: [{
          binding: gx,
          resource: nF(xx)
        }]
      }),
      empty: xx.createBindGroup({
        label: WF,
        layout: Ux,
        entries: []
      }),
      pack: xx.createBindGroup({
        label: WF,
        layout: Px,
        entries: [{
          binding: Dp.c,
          resource: {
            buffer: bx
          }
        }, {
          binding: Dp.n.texture,
          resource: Fx.view
        }, {
          binding: Dp.n.sampler,
          resource: Fx.sampler
        }]
      })
    }
  }
  update(xx) {
    var px, gx;
    const Zx = null !== (px = null === xx || void 0 === xx ? void 0 : xx.skyCellsCodeId()) && void 0 !== px ? px : 0;
    this.readsReach = 0 !== Zx && !0 === (null === xx || void 0 === xx ? void 0 : xx.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), Zx !== this.codeId && (this.codeId = Zx, this.pipeline = null, this.failed = !1, 0 === Zx || this.baked || this.build(Zx));
    const Px = this.baked ? null : this.pipeline;
    (Px || (this.baked || this.failed) && this.reachDue && null !== (gx = this.reach) && void 0 !== gx && gx.pipeline) && this.submit(Px), tF.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var xx;
    return this.readsReach && this.reached !== this.tile && !(null !== (xx = this.reach) && void 0 !== xx && xx.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(xx) {
    var px;
    const {
      own: gx,
      empty: Zx,
      pack: Px
    } = this.groups, Ux = this.device.createCommandEncoder({
      label: WF
    }), bx = Ux.beginComputePass({
      label: WF
    });
    xx && (bx.setPipeline(xx), bx.setBindGroup(0, gx), bx.setBindGroup(1, Zx), bx.setBindGroup(2, Zx), bx.setBindGroup(Dp.d, Px), bx.dispatchWorkgroups(IF.i.workgroups, IF.i.workgroups), this.tile = this.codeId);
    const Fx = this.reachDue ? null === (px = this.reach) || void 0 === px ? void 0 : px.pipeline : null;
    Fx && (bx.setPipeline(Fx), bx.setBindGroup(0, this.reach.group), bx.dispatchWorkgroups(IF.i.reach.workgroups, IF.i.reach.workgroups), this.reached = this.tile), bx.end(), this.device.queue.submit([Ux.finish()])
  }
  build(xx) {
    const px = (0, Jp.e)(xx).code,
      gx = this.device.createShaderModule({
        label: WF,
        code: (0, Dp.K)() + px + IF.c
      }),
      Zx = IF.i.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${WF}-${Zx}`,
      layout: this.layout,
      compute: {
        module: gx,
        entryPoint: Zx
      }
    }).then((px => {
      this.codeId === xx && (this.pipeline = px)
    }), (px => {
      this.codeId === xx && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", px), kp(this.device, "mesh", WF, px))
    }))
  }
  buildReach() {
    const {
      bindings: xx,
      entry: px
    } = IF.i.reach, gx = GPUShaderStage.COMPUTE, Zx = OF(this.device, [{
      binding: xx.values,
      visibility: gx,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: xx.out,
      visibility: gx,
      storageTexture: {
        access: "write-only",
        format: IF.i.reach.format
      }
    }]), Px = [{
      binding: xx.values,
      resource: nF(this.device)
    }, {
      binding: xx.out,
      resource: oF(this.device)
    }], Ux = {
      group: this.device.createBindGroup({
        label: WF,
        layout: Zx,
        entries: Px
      }),
      pipeline: null,
      failed: !1
    }, bx = this.device.createShaderModule({
      label: `${WF}-reach`,
      code: IF.g
    }), Fx = this.device.createPipelineLayout({
      label: `${WF}-reach`,
      bindGroupLayouts: [Zx]
    });
    return this.device.createComputePipelineAsync({
      label: `${WF}-${px}`,
      layout: Fx,
      compute: {
        module: bx,
        entryPoint: px
      }
    }).then((xx => {
      Ux.pipeline = xx
    }), (xx => {
      Ux.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", xx), kp(this.device, "mesh", `${WF}-reach`, xx)
    })), Ux
  }
}
const MF = 64;
class GF {
  constructor(xx, px, gx, Zx) {
    this.device = xx, this.layout = px, this.frameBuffer = gx, this.label = Zx, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(xx) {
    if (xx * MF <= this.data.length) return !1;
    let px = 2 * this.data.length;
    for (; xx * MF > px;) px *= 2;
    const gx = new Float32Array(px);
    return gx.set(this.data), this.data = gx, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const Px = this.data,
      Ux = xx * MF;
    let bx = Px[Ux + 16] !== gx;
    for (let Fx = 0; Fx < 16 && !bx; Fx++) bx = Px[Ux + Fx] !== px[Zx + Fx];
    if (bx) {
      for (let xx = 0; xx < 16; xx++) Px[Ux + xx] = px[Zx + xx];
      Px[Ux + 16] = gx
    }
    return bx
  }
  upload(xx, px) {
    this.device.queue.writeBuffer(this.buffer, xx * uP, this.data, xx * MF, (px - xx) * MF)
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

function SF(xx) {
  return xx.gpu[Cx.f.lite] ??= xx.materials.map(((px, gx) => ({
    parts: xx,
    range: gx,
    owner: xx.owner
  })))
}

function uF(xx) {
  var px, gx, Zx;
  return null !== (px = null !== (gx = null === (Zx = xx.parts.materials[xx.range]) || void 0 === Zx ? void 0 : Zx.mirror) && void 0 !== gx ? gx : xx.owner.material) && void 0 !== px ? px : null
}
const iF = ["opaque", "alphaTest", "transparent", "text"];

function rF(xx) {
  for (const px of iF) xx[px].units.length = 0, xx[px].rows.length = 0
}
class mF {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Xp.b)("Lite: ")
  }
  attach(xx, px) {
    this.model = xx, this.mirror = px
  }
  get worlds() {
    return this.model.nodes.ys
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(xx) {
    return this.groups.get(xx)
  }
  forEachGroup(xx) {
    this.groups.forEach(xx)
  }
  forEachSelected(xx) {
    for (const [px, gx] of this.groups)
      for (const Zx of iF)
        for (const Px of gx[Zx].units) xx(Px.owner, "text" === Zx ? "transparent" : Zx, px)
  }
  select(xx, px) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(rF);
    const {
      model: gx,
      mirror: Zx
    } = this;
    if (!gx || !Zx || !xx) return;
    this.rows.length < gx.nodes.capacity && (this.rows = new Int32Array(gx.nodes.capacity));
    const Px = this.rows,
      Ux = gx.meshes;
    for (let Fx = 0; Fx < Ux.looseCount; Fx++) {
      const xx = Ux.loose[Fx],
        gx = Zx.nodes[xx];
      gx && !gx.isBlocked && gx.isEnabled() && !gx.os.hasAZeroComponent && Ux.selects(xx, px.frustum) && (this.activate(gx, xx), this.selectedCount++)
    }
    const bx = Ux.selectTextPlanes(px.frustum, Px);
    for (let Fx = 0; Fx < bx; Fx++) {
      const px = Px[Fx],
        Ux = Zx.nodes[px],
        bx = gx.meshes.parts[px];
      if (!Ux.isVisible || !(Ux.visibility > 0) || 0 === (Ux.layerMask & xx.layerMask) || !bx) continue;
      const fx = this.groupOf(gx.meshes.layer[px]).text;
      for (const xx of SF(bx)) fx.units.push(xx), fx.rows.push(px);
      this.selectedCount++
    }
  }
  instanceBatch(xx) {
    const px = this.batchOf(xx);
    return px.dispatched || (px.dispatched = px.renderSelf = !0, px.row = this.rowOf(xx)), px
  }
  rowOf(xx) {
    return xx.row
  }
  activate(xx, px) {
    if (!xx.wG) {
      const gx = xx;
      if (gx.Vzx) {
        const xx = this.batchOf(gx);
        xx.dispatched = !0, xx.renderSelf = !0, xx.row = px
      }
      return void this.dispatch(gx, px, px)
    }
    const gx = xx,
      Zx = gx.Mzx;
    if (Zx._getWorldMatrixDeterminant() >= 0 !== gx._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Zx.name}`, `A mirrored InstancedMesh of ${Zx.name} is not drawn yet`);
    const Px = this.batchOf(Zx);
    Px.instances.push(gx), Px.rows.push(px), Px.dispatched || (Px.dispatched = !0, this.dispatch(Zx, px, this.rowOf(Zx)))
  }
  batchOf(xx) {
    let px = this.batches.get(xx);
    return px || (px = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(xx, px)), px.frame !== this.frame && (px.frame = this.frame, px.dispatched = !1, px.renderSelf = !1, px.instances.length = 0, px.rows.length = 0), px
  }
  dispatch(xx, px, gx) {
    const {
      layer: Zx,
      parts: Px
    } = this.model.meshes;
    if (!Px[px]) return;
    const Ux = this.groupOf(Zx[px]),
      bx = xx;
    for (const Fx of SF(Px[px])) {
      const xx = uF(Fx);
      if (!xx) continue;
      const px = xx.needAlphaBlendingForMesh(bx) ? Ux.transparent : xx.needAlphaTestingForMesh(bx) ? Ux.alphaTest : Ux.opaque;
      px.units.push(Fx), px.rows.push(gx)
    }
  }
  groupOf(xx) {
    let px = this.groups.get(xx);
    return px || (px = {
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
    }, this.groups.set(xx, px)), px
  }
}

function EF(xx) {
  xx.opaque.length = 0, xx.transparent.length = 0
}
class jF {
  constructor() {
    this.vk = new Map, this.enabled = [], this.groups = new Map, this.gs = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(xx) {
    if (this.vk.has(xx)) return;
    const px = {
      mesh: xx,
      observer: xx.onEffectiveEnabledStateChangedObservable.add((xx => {
        this.pT(px, xx)
      })),
      index: -1,
      steady: null
    };
    this.vk.set(xx, px), this.pT(px, xx.isEnabled())
  }
  remove(xx) {
    const px = this.vk.get(xx);
    px && (px.observer.remove(!0), this.pT(px, !1), this.vk.delete(xx))
  }
  dropSteady() {
    for (const xx of this.vk.values()) xx.steady = null
  }
  base(xx) {
    return this.vk.get(xx)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      vk: this.vk.size
    }
  }
  forEachSelected(xx) {
    for (const [px, gx] of this.groups) {
      for (const Zx of gx.opaque) xx(Zx.owner, "opaque", px);
      for (const Zx of gx.transparent) xx(Zx.owner, "transparent", px)
    }
    for (const px of this.gs) xx(px.mesh, "opaque", 0)
  }
  group(xx) {
    return this.groups.get(xx)
  }
  forEachGroup(xx) {
    this.groups.forEach(xx)
  }
  select(xx, px) {
    if (this.drawn = 0, this.selected = 0, this.gs.length = 0, this.groups.forEach(EF), !xx) return;
    const gx = this.enabled;
    for (let Zx = 0; Zx < gx.length; Zx++) {
      const Px = gx[Zx];
      if (Px.steady && px(Px, xx)) {
        this.selected++, this.gs.push(Px);
        continue
      }
      const Ux = Px.mesh;
      if (Ux.isBlocked || Ux.os.hasAZeroComponent) continue;
      if (!Ux.isVisible || Ux.visibility <= 0 || 0 === (Ux.layerMask & xx.layerMask)) continue;
      if (Ux.Vzx) {
        this.warned.has(Ux.name) || (this.warned.add(Ux.name), console.warn(`Lite: thin instance base ${Ux.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: bx
      } = Ux;
      if (!bx) continue;
      Ux.computeWorldMatrix(), this.selected++;
      const Fx = this.listsFor(Ux.renderingGroupId);
      for (const xx of SF(bx)) {
        const px = uF(xx);
        px && (px.needAlphaBlendingForMesh(Ux) ? Fx.transparent.push(xx) : Fx.opaque.push(xx))
      }
    }
  }
  pT(xx, px) {
    if (px === xx.index >= 0) return;
    xx.steady = null;
    const gx = this.enabled;
    if (px) xx.index = gx.length, gx.push(xx);
    else {
      const px = gx.pop();
      px !== xx && (gx[xx.index] = px, px.index = xx.index), xx.index = -1
    }
  }
  listsFor(xx) {
    let px = this.groups.get(xx);
    return px || (px = {
      opaque: [],
      transparent: []
    }, this.groups.set(xx, px)), px
  }
}
var RF = gx(43536);
class AF {
  constructor() {
    this.bundle = null, this.stale = !0, this.vk = new Set
  }
}
class xf {
  constructor(xx, px, gx) {
    this.device = xx, this.slots = px, this.host = gx, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new AF, this.cW = new AF, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new pb, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = xx => {
      xx.seen !== this.frame && (xx.draw && (xx.draw = null, this.args[5 * xx.slot + 1] = 0, this.argsDirty = !0, this.cW.stale ||= xx.cW), this.frame - xx.seen > 120 && (this.records.delete(xx.unit), this.freeSlots.push(xx.slot), xx.recorded && (this.bundleOf(xx).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(xx) {
      var px, gx;
      let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (px = null === (gx = globalThis.navigator) || void 0 === gx ? void 0 : gx.userAgent) && void 0 !== px ? px : "";
      const Px = xx.adapterInfo;
      return "intel" === (null === Px || void 0 === Px ? void 0 : Px.vendor) && "gen-12lp" === Px.architecture && Zx.includes("Windows")
    }(xx), (0, RF.I)(this.direct)
  }
  IH() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, RF.I)(this.directThisFrame)
  }
  add(xx, px, gx, Zx) {
    let Px = this.records.get(xx);
    return Px || (Px = this.createRecord(xx), this.records.set(xx, Px)), Px.recorded && gf(Px, px) || (this.bundleOf(Px).stale = !0), this.place(Px, px, gx, Zx), Px
  }
  bundleOf(xx) {
    return xx.cW ? this.cW : this.main
  }
  addAgain(xx, px, gx, Zx) {
    xx.recorded || (this.bundleOf(xx).stale = !0), this.place(xx, px, gx, Zx)
  }
  place(xx, px, gx, Zx) {
    xx.seen = this.frame, xx.cW && null === xx.draw && (this.cW.stale = !0), xx.draw = px, this.drawn++, gx && this.slots.write(xx.slot, gx, Zx) && (this.slotsFrom = Math.min(this.slotsFrom, xx.slot), this.slotsTo = Math.max(this.slotsTo, xx.slot));
    const Px = this.args,
      Ux = 5 * xx.slot;
    Px[Ux] === px.count && Px[Ux + 1] === px.instances && Px[Ux + 2] === px.first || (Px[Ux] = px.count, Px[Ux + 1] = px.instances, Px[Ux + 2] = px.first, this.argsDirty = !0, this.cW.stale ||= xx.cW)
  }
  hs() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(xx) {
    for (const px of this.records.values()) px.draw && px.seen === this.frame && !px.cW && xx(px.draw, this.slots.data, px.slot * uP / 4)
  }
  resourceDestroyed(xx) {
    this.main.stale ||= this.main.vk.has(xx), this.cW.stale ||= this.cW.vk.has(xx)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.cW.stale = !0
  }
  execute(xx, px, gx) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(xx, px, gx, "direct"), this.drawn;
    const Zx = this.host.sceneGroup(px);
    if (!Zx) return this.main.bundle = null, this.cW.bundle = null, this.recordedSceneGroup = null, this.encode(xx, px, gx, "direct"), this.drawn;
    this.recordedTarget === gx && this.recordedSceneGroup === Zx || (this.recordedTarget = gx, this.recordedSceneGroup = Zx, this.main.stale = !0, this.cW.stale = !0);
    const Px = this.main,
      Ux = this.cW;
    let bx = !1;
    !Px.stale && Px.bundle || (Px.bundle = this.record(px, gx, Zx, "indirect"), bx = !0);
    const Fx = (0, RF.n)();
    return (Ux.stale || this.rangedEpoch !== Fx) && (this.rangedEpoch = Fx, Ux.bundle = this.drawsRanged() ? this.record(px, gx, Zx, "cW") : this.noRangedBundle(), bx = !0), bx && (this.bundles = Ux.bundle ? [Px.bundle, Ux.bundle] : [Px.bundle]), xx.executeBundles(this.bundles), xx.setBindGroup(0, Zx), this.drawn
  }
  record(xx, px, gx, Zx) {
    const Px = this.device.createRenderBundleEncoder({
      label: "cW" === Zx ? "thin-bases-ranged" : "thin-bases",
      colorFormats: xx._colorFormat ? [xx._colorFormat] : [],
      depthStencilFormat: xx._depthStencilFormat,
      sampleCount: xx._sampleCount
    });
    return Px.setBindGroup(0, gx), this.encode(Px, xx, px, Zx), Px.finish()
  }
  noRangedBundle() {
    for (const xx of this.records.values()) xx.cW && (xx.recorded = !1);
    return this.cW.vk.clear(), this.cW.stale = !1, null
  }
  drawsRanged() {
    for (const xx of this.records.values())
      if (xx.cW && xx.draw) return !0;
    return !1
  }
  encode(xx, px, gx, Zx) {
    const Px = [];
    for (const fx of this.records.values()) "direct" !== Zx && fx.cW !== ("cW" === Zx) || (fx.recorded = !1, fx.draw && Px.push(fx));
    Px.sort(Zf);
    const Ux = "direct" === Zx ? null : "cW" === Zx ? this.cW : this.main;
    null === Ux || void 0 === Ux || Ux.vk.clear(), this.binder.reset();
    let bx = !1;
    for (const fx of Px) {
      var Fx;
      const Px = fx.draw,
        zx = this.host.pipelineFor(Px, px, gx);
      if (!zx) {
        this.host.pipelineCompiling(Px, gx) ? bx = !0 : Ux && this.keep(fx, Px, Ux.vk);
        continue
      }
      let kx;
      if (fx.cW && "indirect" !== Zx) {
        const xx = fx.unit.owner;
        kx = "direct" === Zx && (0, RF.x)(xx) || (0, RF.o)(xx) || void 0
      }
      if (Ux && this.keep(fx, Px, Ux.vk), 0 === (null === (Fx = kx) || void 0 === Fx ? void 0 : Fx.count)) continue;
      this.binder.bind(xx, Px, zx, this.slots.bindGroup, fx.slot * uP);
      const sx = 5 * fx.slot;
      if ("indirect" === Zx) {
        Px.indexBuffer ? xx.drawIndexedIndirect(this.argsBuffer, 4 * sx) : xx.drawIndirect(this.argsBuffer, 4 * sx);
        continue
      }
      const ax = this.args;
      kx ? pf(xx, null !== Px.indexBuffer, ax, sx, kx) : Px.indexBuffer ? xx.drawIndexed(ax[sx], ax[sx + 1], ax[sx + 2], 0, 0) : xx.draw(ax[sx], ax[sx + 1], ax[sx + 2], 0)
    }
    Ux && (Ux.stale = bx)
  }
  keep(xx, px, gx) {
    xx.recorded = !0, xx.pipelineKey = px.pipelineKey, xx.materialGroup = px.material.bindGroup, xx.vertexBuffers.length = 0, xx.vertexBuffers.push(...px.vertexBuffers), xx.vertexOffsets = px.vertexOffsets, xx.indexBuffer = px.indexBuffer, xx.indexFormat = px.indexFormat;
    for (const Zx of px.vertexBuffers) gx.add(Zx);
    px.indexBuffer && gx.add(px.indexBuffer), gx.add(px.material.buffer);
    for (const Zx of px.material.bound) Zx && gx.add(Zx)
  }
  createRecord(xx) {
    let px = this.freeSlots.pop();
    return void 0 === px && (px = this.slotCount++, this.grow()), {
      unit: xx,
      slot: px,
      cW: void 0 !== (0, RF.o)(xx.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.cW.stale = !0), 5 * this.slotCount > this.args.length) {
      const xx = new Uint32Array(2 * this.args.length);
      xx.set(this.args), this.args = xx, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function pf(xx, px, gx, Zx, Px) {
  const Ux = gx[Zx + 1],
    bx = Px.data;
  for (let Fx = 0; Fx < Px.count; Fx++) {
    const Px = Math.min(bx[2 * Fx], Ux),
      fx = Math.min(bx[2 * Fx + 1], Ux - Px);
    0 !== fx && (px ? xx.drawIndexed(gx[Zx], fx, gx[Zx + 2], 0, Px) : xx.draw(gx[Zx], fx, gx[Zx + 2], Px))
  }
}

function gf(xx, px) {
  if (xx.pipelineKey !== px.pipelineKey || xx.materialGroup !== px.material.bindGroup || xx.indexBuffer !== px.indexBuffer || xx.indexFormat !== px.indexFormat || xx.vertexOffsets !== px.vertexOffsets || xx.vertexBuffers.length !== px.vertexBuffers.length) return !1;
  for (let gx = 0; gx < xx.vertexBuffers.length; gx++)
    if (xx.vertexBuffers[gx] !== px.vertexBuffers[gx]) return !1;
  return !0
}

function Zf(xx, px) {
  return Zb(xx.draw, px.draw)
}

function Pf(xx, px, gx) {
  if (xx.gpuVersion === px.gpuBuffersVersion) return !0;
  let Zx;
  do {
    if (Zx = px.gpuBuffersVersion, !Uf(xx, px, gx)) return !1
  } while (px.gpuBuffersVersion !== Zx);
  return xx.gpuVersion = Zx, xx.fitInstances = 0, !0
}

function Uf(xx, px, gx) {
  let Zx = null;
  for (let Ux = 0; Ux < xx.slotData.length; Ux++) {
    var Px;
    const bx = xx.slotData[Ux],
      Fx = bx ? px.gpuBuffer(bx) : gx;
    if (!Fx) return !1;
    bx && xx.layout.instanceEnds[Ux] < 0 && px.cover(bx, Number.POSITIVE_INFINITY), xx.buffers[Ux] = Fx;
    const fx = xx.UW[Ux] + (bx ? px.gpuOffset(bx) : 0);
    fx !== (null !== (Px = Zx) && void 0 !== Px ? Px : xx.offsets)[Ux] && (Zx ??= xx.offsets.slice(), Zx[Ux] = fx), xx.ends[Ux] = bx ? px.gpuEnd(bx) : Fx.size
  }
  return Zx && (xx.offsets = Zx), !0
}

function bf(xx, px, gx, Zx) {
  if (px <= xx.fitInstances) return null;
  const {
    layout: Px,
    ends: Ux,
    offsets: bx,
    slotData: Fx,
    UW: fx
  } = xx;
  let zx = !1;
  for (let kx = 0; kx < Px.buffers.length; kx++) {
    const xx = Px.instanceEnds[kx];
    if (xx < 0) continue;
    const Zx = (px - 1) * Px.buffers[kx].arrayStride + xx;
    if (Ux[kx] - bx[kx] < Zx) return {
      index: kx,
      needed: Zx
    };
    const sx = Fx[kx];
    sx && gx.cover(sx, fx[kx] + Zx) && (zx = !0)
  }
  return zx && Pf(xx, gx, Zx), xx.fitInstances = px, null
}
var Ff = gx(41434),
  ff = gx(41465);
const zf = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  kf = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  sf = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  af = "atlasIdxIn",
  wf = `((vertexInputs.aPackedLightLevels >> 16u) | ${ep.d.placed}u)`,
  Nf = "u32(vertexInputs.aShaderPackItem.x)",
  lf = `${ep.d.lifeform}u`;

function If(xx) {
  return "item" === xx.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const vf = "bloxdSpEnchant",
  df = "floor(finalWorld[3].xyz)";

function Yf(xx, px, gx) {
  return "placed" === px.kind && xx.reads[gx].includes("bloxdFragmentBlockPosition")
}

function qf(xx, px) {
  let [gx, Zx] = xx;
  return gx === px.point && Zx === px.code
}

function hf(xx, px) {
  var gx;
  return null === (gx = xx.find((xx => xx[px]))) || void 0 === gx ? void 0 : gx[px]
}

function nf(xx, px) {
  const gx = hf(xx, "texture"),
    Zx = hf(xx, "enchantTier"),
    Px = hf(xx, "glow"),
    Ux = hf(xx, "overlay"),
    bx = Ux ? px.filter((xx => qf(xx, Ux))).length : 0;
  return Ux && 1 === bx ? {
    texture: gx,
    overlay: Ux,
    enchantTier: Zx,
    glow: Px
  } : {
    texture: gx,
    enchantTier: Zx,
    glow: Px
  }
}

function of(xx) {
  if ("item" === xx.kind) {
    return {
      vertexFlags: `(${Nf} & 0xffffu)`,
      varying: "vPackItem",
      value: Nf,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return xx.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: wf,
    varying: "vPackFlags",
    value: wf,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Lf(xx) {
  return "lifeform" === xx.kind ? lf : "0u"
}

function Tf(xx) {
  return !!xx.BLOXD_PLUGIN_ENCHANTMENT
}

function Cf(xx, px) {
  const {
    enchantTier: gx
  } = px;
  return gx && Tf(px.defines) && "lifeform" === px.kind && Df(xx, "enchantTier") ? gx : null
}

function Hf(xx, px) {
  return Tf(px.defines) && Df(xx, "enchantSpeed")
}

function Bf(xx) {
  const {
    overlay: px,
    defines: gx
  } = xx;
  if (!px || !gx.DIFFUSE) return null;
  const Zx = gx.VERTEXCOLOR || gx.INSTANCESCOLOR && gx.INSTANCES;
  return `vec4f(${px.colour}.rgb * uniforms.vDiffuseInfos.y${Zx?" * fragmentInputs.vColor.rgb":""}, ${px.colour}.a)`
}
const ef = "fragmentInputs.vPackTexture";

function Xf(xx) {
  const {
    atlas: px,
    defines: gx,
    texture: Zx
  } = xx;
  if (px || !gx.DIFFUSE) return null;
  if (Zx) return {
    texture: "diffuseSampler",
    ...Zx
  };
  const Px = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===gx.DIFFUSEDIRECTUV?"vMainUV1":2===gx.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== xx.kind) return Px;
  if (!gx.BLOXD_PLUGIN_ANIMATED) return {
    ...Px,
    id: ef
  };
  const Ux = hx.e.WGSL,
    bx = (0, hx.Cb)(Ux, "uAnimStatesNum"),
    Fx = (0, hx.eb)(Ux, (0, Ff.e)(Ux), bx),
    fx = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${bx})`,
    layers: [Fx],
    uv: `vec2f(${fx}.x, ${fx}.y * ${bx} - ${Fx})`,
    levelUv: fx,
    id: ef
  }
}

function yf(xx, px) {
  return "box" === px.kind && !!xx.hooks.surface && null !== Xf(px)
}

function Df(xx, px) {
  return xx.reads.fragment.includes(px)
}

function Jf(xx) {
  return !!xx.BLOXD_LIGHTING && !xx.BLOXD_UNLIT
}

function Qf(xx, px, gx, Zx) {
  const Px = xx.filter((xx => {
    let [gx, Zx] = xx;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === gx && Zx === px
  }));
  if (1 !== Px.length) throw new Error(`A model program for shader packs has ${0===Px.length?"no":"more than one"} ${Zx} code before fog (lite/modelShaderPack.ts)`);
  return xx.map((xx => xx === Px[0] ? [xx[0], gx] : xx))
}

function Kf(xx, px, gx, Zx) {
  const {
    hooks: Px
  } = xx, {
    kind: Ux,
    defines: bx
  } = px, Fx = [...gx];
  var fx;
  px.atlas && Px.surface && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", rZ(af)]), "item" === Ux && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", (0, hx.i)(hx.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), yf(xx, px) && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", (0, hx.i)(hx.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (fx = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${SZ}[min(u32(${fx}) - 1u, arrayLength(&${SZ}) - 1u)], ${fx} > 0.5);\n`)]);
  const zx = of(px);
  zx && (Px.surface || Px.light) && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${zx.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${zx.varying} = ${zx.value};`]);
  let kx = Zx;
  if (Yf(xx, px, "fragment") && (Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${df});`]), kx = [...kx, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), Df(xx, "localPosition") && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${If(px)};`]), Tf(bx) && Px.surface) {
    Hf(xx, px) && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const gx = Cf(xx, px);
    gx && Fx.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${gx});`]);
    const Zx = (0, hx.qb)(hx.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    kx = [...Qf(kx, (0, ff.j)(hx.e.WGSL), Zx, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, ff.e)(vf)]]
  }
  const {
    overlay: sx
  } = px;
  sx && Bf(px) && Px.surface && (kx = kx.filter((xx => !qf(xx, sx))));
  const ax = Px.light ? function(xx) {
    return "placed" === xx.kind ? {
      name: "terrain",
      engine: (0, Tg.db)(hx.e.WGSL),
      pack: (0, Tg.wb)(hx.e.WGSL)
    } : xx.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Tg.Z)(hx.e.WGSL),
      pack: (0, Tg.rb)(hx.e.WGSL)
    } : null
  }(px) : null;
  if (ax && (kx = Qf(kx, ax.engine, ax.pack, `${ax.name} light`), "placed" !== Ux && Jf(bx))) {
    const xx = bx.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, hx.Cb)(hx.e.WGSL, "uEntityLightLevels") : (0, hx.Kb)(hx.e.WGSL, "aLightLevels");
    Fx.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Tg.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Tg.tb)(hx.e.WGSL, xx)])
  }
  return {
    vertexCode: Fx,
    fragmentCode: kx
  }
}

function Wf(xx, px, gx, Zx) {
  return KZ(xx, px, gx, Zx, "model")
}
const tf = "\t@builtin(position) position: vec4f,\n";

function Of(xx, px) {
  const gx = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(xx)[0];
  return `${gx}${px}${xx.slice(gx.length)}`
}

function Vf(xx, px, gx) {
  let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: Px
  } = px, Ux = tZ(px, Zx), {
    kind: bx,
    defines: Fx
  } = gx, fx = function(xx, px) {
    var gx, Zx, Px, Ux;
    const {
      defines: bx
    } = px, Fx = of(px), fx = !!bx.FOG, zx = Tf(bx), kx = null !== (gx = null === Fx || void 0 === Fx ? void 0 : Fx.enchantTier) && void 0 !== gx ? gx : Cf(xx, px) ? "fragmentInputs.vPackEnchantTier" : "0u", sx = "lifeform" === px.kind && !bx.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (Zx = null === Fx || void 0 === Fx ? void 0 : Fx.vertexFlags) && void 0 !== Zx ? Zx : Lf(px),
      vertexLocalPosition: If(px),
      flags: null !== (Px = null === Fx || void 0 === Fx ? void 0 : Fx.flags) && void 0 !== Px ? Px : Lf(px),
      normal: "normalW",
      alpha: sx ? "alpha * baseColor.a" : "alpha",
      alphaOut: sx ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: fx ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: fx ? "1.0 - fog" : "0.0",
      enchantTier: kx,
      enchantColour: zx ? `${vf}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: Hf(xx, px) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: Df(xx, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: Bf(px),
      glow: null !== (Ux = px.glow) && void 0 !== Ux ? Ux : null
    }
  }(px, gx), zx = xx.material.slots.has("uAnimDataPerTex"), kx = xx.textures.filter((xx => /^textureAtlas\d+$/.test(xx.name))).length, sx = gx.atlas && kx > 0 ? {
    count: kx,
    layers: gx.atlas.layers,
    width: gx.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: zx ? (px, gx) => DP(px, gx, function(xx) {
      const px = xx.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        Hs: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: xx => `uniforms.uAnimDataPerTex[${xx}]${px}`
      }
    }(xx)) : null,
    ownLayer: zx && px.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, ax = "placed" === bx ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", wx = null !== sx && void 0 !== sx ? sx : Xf(gx), Nx = function(xx, gx, Zx) {
    let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Ux = `${VZ(px,gx)}${qg(px.sky,Zx,px.stars)}${Px}${EZ(xx,px.code)}`;
    return `${(0,Dp.K)()}${Ux}${DZ}${ax}${px.code}`
  };
  let {
    vertex: lx,
    fragment: Ix
  } = xx;
  null !== sx && void 0 !== sx && sx.ownLayer && (lx = Wf(lx, rZ(af).trim(), rZ(af, !0).trim(), "texture word"));
  const cx = AZ(Px, fx);
  if (cx) {
    const xx = Yf(px, gx, "vertex") ? `\tbloxdSpCell = ${df};\n` : "";
    lx = Wf(lx, zf, `${xx}${cx.slice(1)}${zf}`, "vertex")
  }
  const vx = `${dg(px.sky,"input.position.xy")}${MZ(px,Ux,function(xx,px){return px.TWOSIDEDLIGHTING?xx:`select(-(${xx}), ${xx}, fragmentInputs.frontFacing)`}(fx.normal,Fx),fx.flags)}${xP(Px,px.strict,px.program,wx,fx)}`;
  vx && (Ix = Wf(Ix, kf, `${vx.slice(1)}${kf}`, "surface")), Ux && px.sunShadow && !Fx.TWOSIDEDLIGHTING && (Ix = Wf(Ix, tf, `${tf}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const dx = ZP(Px);
  if (dx) {
    const xx = gP(Px, Jf(Fx), !0, fx);
    Ix = Wf(Ix, sf, `${xx}${dx.slice(1)}${sf}`, "light")
  }
  const Yx = yf(px, gx) ? iZ : "";
  return {
    ...xx,
    vertex: Of(lx, Nx(sx, !1, !1, Yx)),
    fragment: Of(Ix, Nx(wx, Ux, !0))
  }
}
class Mf {
  constructor(xx, px) {
    this.resources = xx, this.epoch = px, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const xx of this.instances.values()) xx.released = !0, this.resources.destroyBuffer(xx.buffer);
    this.instances.clear()
  }
}

function Gf(xx) {
  return xx.failed && null !== xx.packGroup
}
class Sf {
  constructor(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new jF,
      Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new mF;
    this.device = xx, this.resources = px, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Ygx = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new pb, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new nb((xx => this.modelSlot(xx).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Xp.b)("Lite: "), this.renderStates = new vb(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (xx, px) => this.keepSteady(xx, px), this.lists = void 0, this.slotCount = 0, this.Ygx = Zx, this.modelMeshes = Px, this.lists = new gb(Px, Zx, this, this.warnOnce), this.earthSkyDraws = new KF(this, xx, px), this.drawDefines = new Nb(px, this.warnOnce, ((xx, px, gx) => this.programWithModel(xx, px, gx)), Gf), this.vertexLayouts = new Cb(px, xx.limits, this.warnOnce), this.sceneLayout = np(xx), this.frameLayout = xx.createBindGroupLayout({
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
    }), this.frameBuffer = xx.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new GF(xx, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = xx.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new xf(xx, new GF(xx, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (xx, px, gx) => this.pipelineFor(xx, px, gx),
      pipelineCompiling: (xx, px) => !xx.program.failed && !1 !== this.pipelines.get(`${xx.pipelineKey}|${px}`),
      sceneGroup: xx => {
        const px = gx(xx);
        return px || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), px
      }
    }), px.onDestroy = xx => {
      this.thinBundle.resourceDestroyed(xx)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Px = {
      order: xx,
      isTransparent: px,
      _direct: !px,
      bind: (xx, px) => this.createBinding(Px, px, gx, Zx)
    };
    return Px
  }
  get pipelinesCompiling() {
    var xx;
    return this.compiling + (null !== (xx = this.skyCells) && void 0 !== xx && xx.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(xx) {
    var px;
    null === (px = this.earthSkyDraws.earthSkyLut) || void 0 === px || px.encode(xx)
  }
  prepare(xx, px, gx) {
    var Zx, Px, Ux;
    let bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = px, this.drawDefines.view = px, this.thinBundle.IH(), this.writeFrameUniforms();
    const Fx = null !== (Zx = null === bx || void 0 === bx ? void 0 : bx.defineFor("model")) && void 0 !== Zx ? Zx : 0;
    this.drawDefines.modelPackVariant = Fx, this.earthSkyDraws.skyPackVariant = null !== (Px = null === bx || void 0 === bx ? void 0 : bx.defineFor("sky")) && void 0 !== Px ? Px : 0, !bx || 0 === Fx && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new JF(this.device, bx.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(bx, px.eye, bx.il()), this.refreshSkyPackGroups()), (0 !== (null !== (Ux = null === bx || void 0 === bx ? void 0 : bx.skyCellsCodeId()) && void 0 !== Ux ? Ux : 0) || this.skyCells) && (this.skyCells ??= new VF(this.device), this.skyCells.update(bx)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const fx = xx.activeCamera;
    this.Ygx.select(fx, this.keepSteadyBase), this.modelMeshes.select(fx, px), this.lists.collect(xx), gx && this.earthSkyDraws.pushEarthSky(gx, xx.iblIntensity), this.thinBundle.hs(), this.uploadMeshSlots()
  }
  pushDraws(xx, px, gx, Zx, Px, Ux) {
    let bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const Fx = Ux.length;
    for (let fx = 0; fx < gx; fx++) {
      const gx = px[fx];
      let Fx = this.retainedDraw(xx, gx, Zx, Px);
      if (void 0 === Fx && (Fx = this.drawFor(xx, gx, Zx, Px), this.retain(gx, Fx)), Fx) {
        const xx = gx.owner,
          px = bx ? bx[fx] : -1;
        Fx.slotOffset = px < 0 ? this.writeMeshSlot(xx.getWorldMatrix().m, xx.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[px], 16 * px), Ux.push(Fx)
      }
    }
    return Ux.length - Fx
  }
  bundleDraws(xx, px, gx) {
    let Zx = 0;
    for (const Px of px) {
      let px = this.retainedDraw(xx, Px, gx, !1);
      const Ux = void 0 !== px;
      if (void 0 === px && (px = this.drawFor(xx, Px, gx, !1), this.retain(Px, px)), px) {
        const xx = Px.owner,
          gx = this.thinBundle.add(Px, px, xx.getWorldMatrix().m, xx.visibility);
        Ux && this.steadyFrom(Px, px, gx), Zx++
      }
    }
    return Zx
  }
  steadyFrom(xx, px, gx) {
    const Zx = xx.owner,
      Px = this.Ygx.base(Zx),
      Ux = Zx.material,
      {
        drawState: bx,
        instance: Fx
      } = px.inputs.retained;
    if (!Px || !Ux || 1 !== xx.parts.materials.length || uF(xx) !== Ux) return;
    const fx = Px.steady ??= {
      unit: xx,
      material: Ux,
      visibility: 1,
      draw: px,
      record: gx,
      drawState: bx,
      instance: Fx,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    fx.unit = xx, fx.material = Ux, fx.visibility = Zx.visibility, fx.draw = px, fx.record = gx, fx.drawState = bx, fx.instance = Fx, fx.bindGroup = Fx.bindGroup, fx.gpuVersion = this.resources.gpuBuffersVersion, fx.fitInstances = px.inputs.fitInstances, fx.worldFlag = Zx.getWorldMatrix().updateFlag, fx.handedFrame = this.frame
  }
  keepSteady(xx, px) {
    const gx = xx.steady;
    if (gx.handedFrame !== this.frame - 1 || (this.frame + gx.phase) % 8 === 0) return !1;
    const Zx = xx.mesh,
      {
        unit: Px,
        draw: Ux,
        instance: bx,
        drawState: Fx
      } = gx,
      fx = Zx.forcedInstanceCount || Zx.Tgx;
    if (!Zx.isVisible || Zx.Vzx || Zx.visibility !== gx.visibility || 0 === (Zx.layerMask & px.layerMask) || Zx.material !== gx.material || 0 !== Zx.renderingGroupId || Zx.hasVertexAlpha || !this.drawDefines.definesHold(Fx, Px, Fx.instancing) || gx.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Ux.inputs, Px, Fx.instancing, Ux.program) || Ux.program.failed || bx.released || fx <= 0 || fx > gx.fitInstances) return !1;
    if (bx.frame !== this.frame && this.bindMaterial(bx, this.modelUniforms.refreshModelUniforms(Zx.pG(), bx, bx.model, this.view)), !bx.bindable || bx.bindGroup !== gx.bindGroup) return !1;
    const zx = Zx.computeWorldMatrix(),
      kx = zx.updateFlag !== gx.worldFlag;
    return gx.worldFlag = zx.updateFlag, Ux.instances = fx, this.thinBundle.addAgain(gx.record, Ux, kx ? zx.m : null, gx.visibility), gx.handedFrame = this.frame, this.Ygx.drawn++, !0
  }
  retainedDraw(xx, px, gx, Zx) {
    const Px = this.inputs.get(px),
      Ux = null === Px || void 0 === Px ? void 0 : Px.retained;
    if (!Px || !Ux) return;
    const {
      drawState: bx,
      program: Fx,
      instance: fx,
      instancing: zx
    } = Ux, kx = px.owner;
    if (Fb(kx) !== zx) return;
    const sx = this.instanceCount(kx, zx);
    if (sx <= 0) return null;
    if (fx.released || Fx.failed || bx.program !== Fx || !this.drawDefines.programCurrent(bx, px, zx, gx) || !this.inputsStamped(Px, px, zx, Fx) || kx.isUnIndexed !== Ux.unIndexed || this.indexKey(px) !== Ux.indexData) return;
    if (Ux.indexBuffer && Ux.gpuVersion !== this.resources.gpuBuffersVersion) {
      const xx = this.resources.gpuBuffer(Ux.indexData);
      if (!xx) return;
      Ux.indexBuffer = xx, Ux.gpuVersion = this.resources.gpuBuffersVersion
    }
    let ax = !1;
    if (fx.frame !== this.frame && (ax = this.modelUniforms.refreshModelUniforms(xx, fx, fx.model, this.view)), !this.bindMaterial(fx, ax) || !this.withGpuBuffers(Px) || !this.instanceBuffersFit(kx.name, Px, sx)) return null;
    const wx = this.makeDraw(Fx, Px, this.renderStates.renderState(bx.model, kx, Zx, Px.state), fx, sx);
    return this.setRange(wx, px, Ux.indexBuffer, Ux.indexData), wx
  }
  retain(xx, px) {
    const gx = this.drawDefines.drawStates.get(xx);
    if (!px || !gx || gx.program !== px.program) {
      const px = this.inputs.get(xx);
      return void(px && (px.retained = null))
    }
    const Zx = xx.owner,
      Px = gx.instancing,
      Ux = this.indexKey(xx),
      bx = px.inputs.retained;
    bx ? (bx.drawState = gx, bx.instancing = Px, bx.program = px.program, bx.instance = px.material, bx.indexData = Ux, bx.unIndexed = Zx.isUnIndexed, bx.indexBuffer = px.indexBuffer, bx.gpuVersion = this.resources.gpuBuffersVersion) : px.inputs.retained = {
      drawState: gx,
      instancing: Px,
      program: px.program,
      instance: px.material,
      indexData: Ux,
      unIndexed: Zx.isUnIndexed,
      indexBuffer: px.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(xx, px, gx, Zx) {
    const Px = px.owner,
      Ux = uF(px);
    if (!Ux) return null;
    const bx = Ux.getClassName();
    let Fx = null;
    if (function(xx) {
        return "LinesMesh" === xx.getClassName()
      }(Px)) {
      if (! function(xx) {
          return "ShaderMaterial" === xx.getClassName() && "color" === xx.shaderPath
        }(Ux)) return this.warnOnce(`lines:${bx}`, `A LinesMesh with a ${bx} is not drawn yet (${Ux.name})`), null;
      Fx = Px
    } else if ("StandardMaterial" !== bx && "LiteMaterial" !== bx) return this.warnOnce(`class:${bx}`, `${bx} is not drawn yet (${Ux.name})`), null;
    const fx = Fb(Px),
      zx = this.instanceCount(Px, fx);
    if (zx <= 0) return null;
    const kx = Fx ? this.lineProgramFor(Px, gx, fx) : this.drawDefines.programFor(xx, px, Ux, gx, fx);
    if (!kx || kx.failed) return null;
    const sx = Fx ? null : this.drawDefines.drawStates.get(px).model,
      ax = sx ? this.modelInstance(sx, kx) : this.materialInstance(Px, kx);
    let wx = !1;
    if (ax.frame !== this.frame && (Fx ? vx(ax.ubo, Fx) : wx = this.modelUniforms.refreshModelUniforms(xx, ax, ax.model, this.view)), !this.bindMaterial(ax, wx)) return null;
    const Nx = this.meshInputs(px, kx, fx);
    if (!Nx || !this.instanceBuffersFit(Px.name, Nx, zx)) return null;
    const lx = this.indexKey(px);
    let Ix = null;
    if (lx && !Px.isUnIndexed && (Ix = this.resources.gpuBuffer(lx), !Ix)) return null;
    const cx = this.renderStates.renderState(null !== sx && void 0 !== sx ? sx : Ux, Px, Zx, Nx.state, Fx ? "line-list" : "triangle-list"),
      dx = this.makeDraw(kx, Nx, cx, ax, zx);
    return this.setRange(dx, px, Ix, lx), dx
  }
  indexKey(xx) {
    const px = ab(xx);
    return px ? this.resources.modelIndex(px) : null
  }
  setRange(xx, px, gx, Zx) {
    gx && (xx.indexBuffer = gx, xx.indexFormat = this.resources.indexFormat(Zx));
    const Px = 4 * px.range + (gx ? 0 : 2);
    xx.unit = px, xx.first = px.parts.hI[Px], xx.count = px.parts.hI[Px + 1]
  }
  makeDraw(xx, px, gx, Zx, Px) {
    px.state !== gx && (px.state = gx, px.pipelineKey = `${xx.id}|${px.layout.key}|${gx.key}`, px.pipeline = null);
    const Ux = px.draw ??= {
      program: xx,
      inputs: px,
      pipelineKey: "",
      layout: px.layout,
      state: gx,
      material: Zx,
      slotOffset: 0,
      vertexBuffers: px.buffers,
      vertexOffsets: px.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: Px,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Ux.program = xx, Ux.pipelineKey = px.pipelineKey, Ux.state = gx, Ux.material = Zx, Ux.vertexOffsets = px.offsets, Ux.indexBuffer = null, Ux.instances = Px, Ux
  }
  instanceCount(xx, px) {
    switch (px) {
      case "thin":
        return xx.forcedInstanceCount || xx.Tgx;
      case "instanced":
        return this.prepareInstances(xx);
      case "none":
        return 1
    }
  }
  prepareInstances(xx) {
    const px = function(xx, px) {
      const gx = px._userInstancedBuffersStorage,
        Zx = xx.batchUploads.get(px);
      if (Zx) {
        var Px;
        if (Zx.layout === (null !== (Px = null === gx || void 0 === gx ? void 0 : gx.interleavedKinds) && void 0 !== Px ? Px : null)) return Zx;
        Zx.release()
      }
      return new wp(xx, px, gx)
    }(this.resources, xx);
    return px.frame !== this.frame && px.pack(xx, this.modelMeshes.instanceBatch(xx), this.modelMeshes.worlds, this.frame), px.count
  }
  programWithModel(xx, px, gx) {
    const Zx = this.modelSlot(xx),
      Px = lb(Zx, xx, gx),
      Ux = this.drawDefines.modelPackKind(xx),
      bx = Ux ? function(xx, px, gx, Zx) {
        const Px = (0, Lx.z)(xx, nx.g.name),
          Ux = [];
        for (const {
            feature: fx,
            state: zx,
            active: kx
          }
          of xx.features) {
          var bx, Fx;
          const xx = kx ? null === (bx = (Fx = (0, yp.h)(fx)).LN) || void 0 === bx ? void 0 : bx.call(Fx, zx) : void 0;
          xx && Ux.push(xx)
        }
        return {
          kind: px,
          atlas: null !== Px && void 0 !== Px && Px.active ? (0, nx.c)(Px.state) : null,
          defines: gx,
          ...nf(Ux, Zx)
        }
      }(xx, Ux, px, Zx.fragmentCode) : null;
    if (bx && function(xx) {
        const px = xx.defines;
        return (null === xx.atlas || !!px.DIFFUSE && 1 === px.DIFFUSEDIRECTUV) && !!px.NORMAL && !px.REFLECTION && !px.EMISSIVEASILLUMINATION && !px.LINKEMISSIVEWITHDIFFUSE
      }(bx)) {
      const gx = this.modelPackProgram(xx, px, `${Px}#${Ux}#sp${this.drawDefines.modelPackVariant}`, Zx, bx);
      if (gx && !gx.failed) return gx
    }
    return this.programOnce(Px, "standard", null, `a program for ${xx.name}`, (() => aU({
      defines: zb(px),
      vertexCode: Zx.vertexCode,
      fragmentCode: Zx.fragmentCode,
      pluginUniforms: Zx.pluginUniforms
    })))
  }
  programOnce(xx, px, gx, Zx, Px) {
    const Ux = this.programs.get(xx);
    if (Ux || this.unbuildable.has(xx)) return null !== Ux && void 0 !== Ux ? Ux : null;
    let bx;
    try {
      bx = Px()
    } catch (Fx) {
      return this.unbuildable.add(xx), this.warnOnce(`build:${xx}`, `could not build ${Zx}: ${String(Fx)}`), null
    }
    return this.createProgram(xx, bx, px, gx)
  }
  refreshSkyPackGroups() {
    const xx = this.shaderPackSky;
    if (!xx || xx.version === this.packSkyVersion) return;
    this.packSkyVersion = xx.version;
    let px = !1;
    for (const gx of this.programs.values()) {
      const xx = gx.packParts;
      null !== xx && void 0 !== xx && xx.sky && (gx.packGroup = this.packInputs.bindGroupFor(null, xx.sunShadow, null, xx.sky, xx.noise, xx.cells), px = !0)
    }
    px && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(xx, px, gx, Zx, Px) {
    const Ux = this.drawDefines.modelPackVariant,
      bx = {
        depth: !1,
        sunShadow: BF(Ux, !!this.sunShadow),
        sky: eF(Ux),
        noise: XF(Ux),
        cells: yF(Ux)
      };
    return this.programOnce(gx, `standard-sp${Ux}`, bx, `a shader pack program for ${xx.name}, which draws without the pack`, (() => {
      const xx = function(xx) {
          return (0, Jp.c)(xx, "model")
        }(Ux),
        gx = Kf(xx, Px, Zx.vertexCode, Zx.fragmentCode);
      return Vf(aU({
        defines: zb(px),
        ...gx,
        pluginUniforms: Zx.pluginUniforms
      }), xx, Px, !!this.sunShadow)
    }))
  }
  lineProgramFor(xx, px, gx) {
    const Zx = cx(xx, gx, px, this.view);
    let Px = this.linePrograms.get(Zx);
    var Ux;
    return Px || (Px = this.createProgram(`lines#${Zx}`, (Ux = function(xx) {
      const px = new Map;
      for (let gx = 0; gx < zx.length; gx++) xx & 1 << gx && px.set(zx[gx], !0);
      return px
    }(Zx), IU({
      defines: Ux,
      vertex: NU,
      fragment: lU,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(Zx, Px)), Px
  }
  createProgram(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Px = this.nextProgramId++,
      Ux = `${gx}-${Px}`,
      bx = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      Fx = [{
        binding: 0,
        visibility: bx,
        buffer: {
          type: "uniform"
        }
      }];
    for (const kx of px.textures) Fx.push({
      binding: kx.binding,
      visibility: bx,
      texture: {
        viewDimension: kx.dimension
      }
    }), Fx.push({
      binding: kx.samplerBinding,
      visibility: bx,
      sampler: {}
    });
    const fx = this.device.createBindGroupLayout({
        label: Ux,
        entries: Fx
      }),
      zx = {
        key: xx,
        id: Px,
        kind: gx,
        program: px,
        vertex: this.device.createShaderModule({
          label: `${Ux}-vertex`,
          code: px.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Ux}-fragment`,
          code: px.fragment
        }),
        materialLayout: fx,
        pipelineLayout: this.device.createPipelineLayout({
          label: Ux,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, fx, ...Zx ? [CF(this.device, Zx)] : []]
        }),
        packGroup: Zx ? this.packInputs.bindGroupFor(null, Zx.sunShadow, null, Zx.sky, Zx.noise, Zx.cells) : null,
        packParts: Zx,
        failed: !1
      };
    return this.programs.set(xx, zx), zx
  }
  writeFrameUniforms() {
    const xx = this.frameUniforms;
    hb(this.view, xx), this.device.queue.writeBuffer(this.frameBuffer, 0, xx)
  }
  materialInstance(xx, px) {
    let gx = this.materials.get(xx);
    if (!gx) {
      const px = new Map;
      this.materials.set(xx, px);
      const {
        resources: Zx,
        materials: Px
      } = this;
      xx.sG.addOnce((() => {
        for (const xx of px.values()) xx.released = !0, Zx.destroyBuffer(xx.buffer);
        Px.delete(xx)
      })), gx = px
    }
    let Zx = gx.get(px.key);
    return Zx || (Zx = this.newMaterialInstance(xx, null, px), gx.set(px.key, Zx)), Zx
  }
  modelInstance(xx, px) {
    const gx = this.modelSlot(xx);
    let Zx = gx.instances.get(px.key);
    return Zx || (Zx = this.newMaterialInstance(xx, xx, px), gx.instances.set(px.key, Zx)), Zx
  }
  modelSlot(xx) {
    var px;
    let gx = xx.gpu[Cx.f.lite];
    return (null === (px = gx) || void 0 === px ? void 0 : px.epoch) !== this.resources.epoch && (gx = new Mf(this.resources, this.resources.epoch), xx.gpu[Cx.f.lite] = gx), gx
  }
  newMaterialInstance(xx, px, gx) {
    const Zx = gx.program.material.floats,
      Px = new Float32Array(Zx),
      Ux = new Map;
    return {
      owner: xx,
      model: px,
      program: gx,
      data: Px,
      uploaded: new Float32Array(Zx).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${xx.name}-uniforms`,
        size: Math.max(16, 4 * Zx),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Ux,
      ubo: new qb(gx.program.material.slots, Px, Ux),
      bindGroup: null,
      bound: new Array(2 * gx.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(xx) {
    const {
      data: px,
      uploaded: gx
    } = xx;
    for (let Zx = 0; Zx < px.length; Zx++)
      if (px[Zx] !== gx[Zx]) return gx.set(px), void this.device.queue.writeBuffer(xx.buffer, 0, px)
  }
  bindMaterial(xx, px) {
    return xx.frame !== this.frame && (xx.frame = this.frame, px || this.uploadIfChanged(xx), xx.bindable = this.bindTextures(xx)), xx.bindable
  }
  bindTextures(xx) {
    const {
      program: px,
      bound: gx
    } = xx, Zx = px.program.textures;
    let Px = !xx.bindGroup,
      Ux = !0;
    for (let bx = 0; bx < Zx.length; bx++) {
      const px = xx.textures.get(Zx[bx].name),
        Fx = px ? this.resources.boundTexture(px) : null;
      Fx ? gx[2 * bx] === Fx.view && gx[2 * bx + 1] === Fx.sampler || (gx[2 * bx] = Fx.view, gx[2 * bx + 1] = Fx.sampler, Px = !0) : (px || xx.ubo.expected.has(Zx[bx].name) || this.warnOnce(`texture:${xx.owner.name}:${Zx[bx].name}`, `${xx.owner.name} has no ${Zx[bx].name}`), Ux = !1)
    }
    if (!Ux) return Px && (xx.bindGroup = null), !1;
    if (Px) {
      const Px = [{
        binding: 0,
        resource: {
          buffer: xx.buffer
        }
      }];
      for (let xx = 0; xx < Zx.length; xx++) Px.push({
        binding: Zx[xx].binding,
        resource: gx[2 * xx]
      }), Px.push({
        binding: Zx[xx].samplerBinding,
        resource: gx[2 * xx + 1]
      });
      xx.bindGroup = this.device.createBindGroup({
        label: `${xx.owner.name}-material`,
        layout: px.materialLayout,
        entries: Px
      })
    }
    return !0
  }
  writeMeshSlot(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, xx, px, gx), this.slotCount++ * uP
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(xx, px, gx, Zx, Px) {
    let Ux = this.inputs.get(xx);
    if (!Ux || Ux.program !== Zx || !Hb(px, Ux, this.resources, Px)) {
      var bx;
      if (Ux = null !== (bx = this.vertexLayouts.resolveInputs(px, gx, Zx, Px)) && void 0 !== bx ? bx : void 0, !Ux) return null;
      this.inputs.set(xx, Ux)
    }
    return this.withGpuBuffers(Ux)
  }
  meshInputs(xx, px, gx) {
    const Zx = this.inputs.get(xx);
    if (Zx && this.inputsStamped(Zx, xx, gx, px)) return this.withGpuBuffers(Zx);
    const Px = xx.owner,
      Ux = ab(xx),
      bx = this.vertexInputs(xx, Px, Px.name, px, Ux);
    return bx && (bx.geometry = wb(xx), bx.instanceLayout = this.drawDefines.instanceLayout(Px, gx)), bx
  }
  inputsStamped(xx, px, gx, Zx) {
    return function(xx, px, gx, Zx) {
      return xx.program === gx && xx.geometry === wb(px) && xx.instanceLayout === Zx
    }(xx, px, Zx, this.drawDefines.instanceLayout(px.owner, gx))
  }
  withGpuBuffers(xx) {
    return Pf(xx, this.resources, this.zeroBuffer) ? xx : null
  }
  instanceBuffersFit(xx, px, gx) {
    const Zx = bf(px, gx, this.resources, this.zeroBuffer);
    if (Zx) {
      const Px = px.ends[Zx.index] - px.offsets[Zx.index] + px.UW[Zx.index];
      return this.warnOnce(`overrun:${xx}`, `${xx} draws ${gx} instances from a ${Px}-byte buffer (${Zx.needed} needed)`), !1
    }
    return !0
  }
  createBinding(xx, px, gx, Zx) {
    const Px = `${px._colorFormat}|${px._depthStencilFormat}|${px._depthCompare}|${px._sampleCount}`,
      Ux = Hp(this.device, px);
    if (xx === this.skyLastRenderable) {
      let gx = null;
      return {
        renderable: xx,
        pipeline: Ux,
        draw: xx => gx ? this.drawSky(xx, px, Px, gx) : 0,
        update: xx => {
          gx = xx
        }
      }
    }
    return {
      renderable: xx,
      pipeline: Ux,
      draw: xx => (Zx ? Zx.execute(xx, px, Px) : 0) + this.drawList(xx, px, Px, gx)
    }
  }
  drawSky(xx, px, gx, Zx) {
    const Px = this.skyCovered(px, gx, Zx),
      Ux = Px ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      bx = Ux.length > 0;
    if (bx) {
      var Fx;
      const gx = (null !== (Fx = px._depthCompare) && void 0 !== Fx ? Fx : op).startsWith("greater") ? 0 : 1;
      xx.setViewport(0, 0, Zx.targetWidth, Zx.targetHeight, gx, gx)
    }
    const fx = Px ? this.earthSkyDraws.skyBodyCover.draw(xx, (Zx => this.drawList(xx, px, gx, Zx))) : this.drawList(xx, px, gx, Ux);
    return bx && xx.setViewport(0, 0, Zx.targetWidth, Zx.targetHeight, 0, 1), fx
  }
  skyCovered(xx, px, gx) {
    const Zx = this.earthSkyDraws.skyBodyCover,
      Px = Zx.needs.length > 0 && Zx.fits(gx);
    if (!Px && !Zx.aheadOn(gx)) return !1;
    for (const Fx of this.lists.skyDraws) this.readyDraw(Fx, xx, px);
    let Ux = Px;
    for (const Fx of Zx.needs) Ux = null !== this.pipelineFor(Fx, xx, px) && Ux;
    let bx = !0;
    for (const Fx of Zx.warms) bx = this.settledOn(Fx, xx, px) && bx;
    for (const Fx of Zx.dusk) bx = this.settledOn(Fx, xx, px) && bx;
    return Zx.warmedOn(px, bx), Ux
  }
  settledOn(xx, px, gx) {
    return null !== this.pipelineFor(xx, px, gx) || xx.program.failed || !1 === this.pipelines.get(`${xx.pipelineKey}|${gx}`)
  }
  drawList(xx, px, gx, Zx) {
    let Px = 0;
    const Ux = this.binder;
    Ux.reset();
    for (const bx of Zx) {
      const Zx = this.readyDraw(bx, px, gx);
      Zx && (Ux.bind(xx, Zx, Zx.inputs.pipeline, this.meshSlots.bindGroup, Zx.slotOffset), Zx.indexBuffer ? xx.drawIndexed(Zx.count, Zx.instances, Zx.first, 0, 0) : xx.draw(Zx.count, Zx.instances, Zx.first, 0), Px++)
    }
    return Px
  }
  awaitsCells(xx) {
    var px;
    return !(null === (px = xx.packParts) || void 0 === px || !px.cells) && ! function(xx) {
      var px;
      return null !== (px = tF.get(xx)) && void 0 !== px && px
    }(this.device)
  }
  readyDraw(xx, px, gx) {
    const Zx = xx.whileCompiling && this.readyDraw(xx.whileCompiling, px, gx),
      Px = !!this.pipelineFor(xx, px, gx) && (!xx.needs || !!this.pipelineFor(xx.needs, px, gx));
    return xx.warms && this.pipelineFor(xx.warms, px, gx), Px ? xx : Zx
  }
  pipelineFor(xx, px, gx) {
    var Zx, Px;
    if (xx.program.failed) return null;
    const Ux = this.awaitsCells(xx.program),
      bx = xx.inputs;
    if (bx.pipeline && bx.pipelineTarget === gx) return Ux ? null : bx.pipeline;
    const Fx = `${xx.pipelineKey}|${gx}`,
      fx = this.pipelines.get(Fx);
    if (void 0 !== fx) return fx && (bx.pipeline = fx, bx.pipelineTarget = gx), Ux ? null : fx || null;
    this.pipelines.set(Fx, null);
    const {
      program: zx,
      layout: kx,
      state: sx
    } = xx;
    let ax;
    sx.canvasAlphaOne && (ax = {
      [lp]: 1
    }), sx.gateOpen && (ax = {
      ...ax,
      [LU]: 1
    });
    const wx = {
      label: `standard-${zx.id}`,
      layout: zx.pipelineLayout,
      vertex: {
        module: zx.vertex,
        entryPoint: "main",
        buffers: kx.buffers
      },
      fragment: vp({
        module: zx.fragment,
        entryPoint: "main",
        constants: ax
      }, px, sx.blend, sx.colourWrite, sx.blendAlpha),
      depthStencil: px._depthStencilFormat ? {
        format: px._depthStencilFormat,
        depthCompare: null !== (Zx = null !== (Px = sx.depthCompare) && void 0 !== Px ? Px : px._depthCompare) && void 0 !== Zx ? Zx : op,
        depthWriteEnabled: sx.depthWrite,
        depthBias: sx.depthBias,
        depthBiasSlopeScale: sx.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: px._sampleCount
      },
      primitive: {
        topology: sx.topology,
        frontFace: sx.frontFace,
        cullMode: sx.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(wx).then((xx => {
      this.compiling--, this.pipelines.set(Fx, xx)
    }), (xx => {
      this.compiling--, this.reportFailure(zx, Fx, xx)
    })), null
  }
  forEachSunShadowCaster(xx) {
    const px = this.caster,
      gx = (gx, Zx, Px) => {
        const Ux = gx.unit && function(xx) {
          const px = xx.material.model;
          return null !== px && (px.lifeform || px.item) && px.castsSunShadow && "triangle-list" === xx.state.topology
        }(gx) ? ab(gx.unit) : null;
        if (!Ux) return;
        const bx = gx.unit.owner;
        switch (px.geometry = Ux, px.skip = bx.noSunShadowVertices, px.indexed = null !== gx.indexBuffer, px.first = gx.first, px.count = gx.count, px.ys = Zx, px.worldAt = Px, px.instances = null, px.instanceCount = 1, px.thin = !1, Fb(bx)) {
          case "thin": {
            const xx = bx._thinInstanceDataStorage.matrixData;
            if (!xx) return;
            px.instances = xx, px.instanceCount = Math.min(gx.instances, xx.length / 16), px.thin = !0;
            break
          }
          case "instanced": {
            const xx = this.resources.batchUploads.get(bx);
            if (!xx || xx.frame !== this.frame || !this.writeBatchCasters(xx)) return;
            break
          }
        }
        xx(px)
      };
    for (const Zx of this.lists.opaqueDraws) gx(Zx, this.meshSlots.data, Zx.slotOffset / 4);
    this.thinBundle.forEachDrawn(gx)
  }
  writeBatchCasters(xx) {
    const {
      caster: px
    } = this, gx = xx.packedMatrices, Zx = xx.count;
    px.instances = gx, px.instanceCount = Zx;
    let Px = -1;
    for (let Ux = 0; Ux < Zx; Ux++) {
      const px = uf(xx.packedRowMesh(Ux));
      px && Px < 0 ? (this.casterWorlds.length < 16 * Zx && (this.casterWorlds = new Float32Array(gx.length)), this.casterWorlds.set(gx.subarray(0, 16 * Ux)), Px = Ux) : !px && Px >= 0 && (this.casterWorlds.set(gx.subarray(16 * Ux, 16 * Ux + 16), 16 * Px), Px++)
    }
    return Px >= 0 && (px.instances = this.casterWorlds, px.instanceCount = Px), px.instanceCount > 0
  }
  async reportFailure(xx, px, gx) {
    const Zx = [];
    let Px = !0;
    for (const [Ux, bx] of [
        ["vertex", xx.vertex],
        ["fragment", xx.fragment]
      ]) {
      const xx = await bx.getCompilationInfo();
      for (const px of xx.messages) Px &&= "error" !== px.type, Zx.push(`${Ux}:${px.lineNum}:${px.linePos} ${px.type}: ${px.message}`)
    }
    if (Px && !xx.packGroup) return this.pipelines.set(px, !1), console.error(`Lite: pipeline ${px} failed`, gx), void kp(this.device, "mesh", xx.kind, gx);
    xx.failed || (xx.failed = !0, console.error(`Lite: program ${xx.id} failed`, gx, Zx.join("\n"), {
      program: xx.program,
      key: xx.key
    }), kp(this.device, "mesh", xx.kind, gx, Px ? null : Zx[0]))
  }
}

function uf(xx) {
  var px, gx;
  const Zx = null === (px = xx.Qm) || void 0 === px || null === (gx = px.aShaderPackItem) || void 0 === gx ? void 0 : gx.x;
  return void 0 !== Zx && 0 !== (Zx & ep.f)
}
var rf = gx(57117),
  mf = gx(57120),
  Ef = gx(57125),
  jf = gx(57080);
const Rf = [0, 3, 1, 4, 2, 5];

function Af(xx, px, gx, Zx, Px) {
  const Ux = gx[0].width;
  try {
    return Px ? function(xx, px, gx) {
      const Zx = (0, jf.b)(xx, gx, gx, 6);
      for (let Px = 0; Px < 6; Px++)(0, jf.d)(xx, Zx, Px, px[Rf[Px]], {
        invertY: !1
      });
      return Zx.texture
    }(xx, gx, Ux) : function(xx, px, gx, Zx) {
      const Px = xx.createTexture({
        label: "sink-cube",
        size: {
          width: gx,
          height: gx,
          depthOrArrayLayers: 6
        },
        format: Zx,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Ux = 0; Ux < 6; Ux++) xx.queue.copyExternalImageToTexture({
        source: px[Rf[Ux]]
      }, {
        texture: Px,
        origin: {
          x: 0,
          y: 0,
          z: Ux
        }
      }, {
        width: gx,
        height: gx
      });
      return Px
    }(px, gx, Ux, 1 === Zx ? "r8unorm" : "rgba8unorm")
  } finally {
    xz(gx)
  }
}

function xz(xx) {
  for (const px of null !== xx && void 0 !== xx ? xx : []) null === px || void 0 === px || px.close()
}
async function pz(xx) {
  const px = [],
    gx = [];
  if (await Promise.all(xx.map(((xx, Zx) => (px[Zx] = null, xx.then((xx => {
      px[Zx] = xx
    }), (xx => {
      gx.push(xx)
    })))))), gx.length > 0) throw xz(px), gx[0];
  return px
}
class gz {
  constructor(xx) {
    this.capacity = xx, this.starts = [], this.lengths = [], this.used = 0, xx > 0 && (this.starts.push(0), this.lengths.push(xx))
  }
  allocate(xx) {
    let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: gx,
      lengths: Zx
    } = this;
    for (let Px = 0; Px < gx.length && gx[Px] + xx <= px; Px++) {
      if (Zx[Px] < xx) continue;
      const px = gx[Px];
      return Zx[Px] === xx ? (gx.splice(Px, 1), Zx.splice(Px, 1)) : (gx[Px] += xx, Zx[Px] -= xx), this.used += xx, px
    }
    return -1
  }
  free(xx, px) {
    this.used -= px;
    const gx = Math.min(xx + px, this.capacity);
    gx > xx && this.release(xx, gx - xx)
  }
  take(xx, px) {
    const {
      starts: gx,
      lengths: Zx
    } = this;
    let Px = gx.length - 1;
    for (; Px >= 0 && gx[Px] > xx;) Px--;
    if (Px < 0 || xx + px > gx[Px] + Zx[Px]) throw new Error(`RangeAllocator: [${xx}, ${xx+px}) is not free`);
    const Ux = gx[Px] + Zx[Px];
    gx[Px] === xx ? Ux === xx + px ? (gx.splice(Px, 1), Zx.splice(Px, 1)) : (gx[Px] = xx + px, Zx[Px] = Ux - xx - px) : (Zx[Px] = xx - gx[Px], Ux > xx + px && (gx.splice(Px + 1, 0, xx + px), Zx.splice(Px + 1, 0, Ux - xx - px))), this.used += px
  }
  grow(xx) {
    const px = this.capacity;
    this.capacity = xx, this.release(px, xx - px)
  }
  truncate(xx) {
    const {
      starts: px,
      lengths: gx
    } = this;
    for (let Zx = px.length - 1; Zx >= 0 && px[Zx] + gx[Zx] > xx; Zx--) px[Zx] >= xx ? (px.splice(Zx, 1), gx.splice(Zx, 1)) : gx[Zx] = xx - px[Zx];
    this.capacity = xx
  }
  release(xx, px) {
    const {
      starts: gx,
      lengths: Zx
    } = this;
    let Px = 0,
      Ux = gx.length;
    for (; Px < Ux;) {
      const px = Px + Ux >> 1;
      gx[px] < xx ? Px = px + 1 : Ux = px
    }
    const bx = Px,
      Fx = bx > 0 && gx[bx - 1] + Zx[bx - 1] === xx,
      fx = bx < gx.length && xx + px === gx[bx];
    Fx && fx ? (Zx[bx - 1] += px + Zx[bx], gx.splice(bx, 1), Zx.splice(bx, 1)) : Fx ? Zx[bx - 1] += px : fx ? (gx[bx] = xx, Zx[bx] += px) : (gx.splice(bx, 0, xx), Zx.splice(bx, 0, px))
  }
}
const Zz = 256;
class Pz {
  constructor(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = xx, this.onReplaced = px, this.mergeGap = gx, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.hI = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const Px = Math.max(Zz, Math.ceil(Zx / Zz) * Zz);
    this.bytes = new Uint8Array(Px), this.words = new Uint32Array(this.bytes.buffer), this.hI = new gz(Px / Zz)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(xx) {
    return Math.max(1, Math.ceil(xx / Zz)) * Zz
  }
  allocate(xx) {
    let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx;
    const Zx = Pz.slotBytes(xx),
      Px = Zx / Zz;
    let Ux = this.hI.allocate(Px);
    Ux < 0 && (this.grow(this.hI.capacity + Px), Ux = this.hI.allocate(Px));
    const bx = Ux * Zz;
    return this.growTo(bx + Math.max(gx, Zx)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, bx, bx + Zx), px && this.bytes.set(new Uint8Array(px.buffer, px.byteOffset, Math.min(px.byteLength, Zx)), bx), this.markDirty(bx, bx + Zx), bx
  }
  growTo(xx) {
    const px = Math.ceil(xx / Zz);
    px > this.hI.capacity && this.grow(px)
  }
  free(xx, px) {
    this.freed.push(xx, px)
  }
  write(xx, px, gx, Zx) {
    let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (Zx <= 0) return;
    Zx <= 1024 && 0 === (3 & (xx | gx | Zx)) ? this.copyWords(xx >> 2, px.buffer, gx >> 2, Zx >> 2) : this.bytes.set(new Uint8Array(px.buffer, gx, Zx), xx);
    let Ux = xx + Zx;
    if (Px) {
      const px = xx + 4 * Math.ceil(Zx / 4);
      this.bytes.fill(0, Ux, px), Ux = px
    }
    this.markDirty(xx, Ux)
  }
  copyWords(xx, px, gx, Zx) {
    let Px = this.sourceWords.get(px);
    Px || (Px = new Uint32Array(px, 0, px.byteLength >> 2), this.sourceWords.set(px, Px));
    const Ux = this.words;
    for (let bx = 0; bx < Zx; bx++) Ux[xx + bx] = Px[gx + bx]
  }
  move(xx, px, gx) {
    this.bytes.copyWithin(px, xx, xx + gx), this.markDirty(px, px + gx)
  }
  flush() {
    for (const px of this.retired) this.onReplaced(px), px.destroy();
    this.retired.length = 0;
    const xx = this.dirtyStarts.length;
    if (xx > 0) {
      const {
        dirtyStarts: px,
        dirtyEnds: gx,
        order: Zx
      } = this;
      Zx.length = xx;
      for (let Fx = 0; Fx < xx; Fx++) Zx[Fx] = Fx;
      xx > 1 && Zx.sort(((xx, gx) => px[xx] - px[gx]));
      const Px = this.mergeGap;
      let Ux = px[Zx[0]],
        bx = gx[Zx[0]];
      for (let Fx = 1; Fx < xx; Fx++) {
        const xx = Zx[Fx];
        px[xx] - bx <= Px ? bx = Math.max(bx, gx[xx]) : (this.send(Ux, bx), Ux = px[xx], bx = gx[xx])
      }
      this.send(Ux, bx), px.length = 0, gx.length = 0
    }
    this.holding = !1
  }
  hs() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const xx = this.freed;
    for (let px = 0; px < xx.length; px += 2) this.hI.free(xx[px] / Zz, xx[px + 1] / Zz);
    xx.length = 0
  }
  send(xx, px) {
    this.device.queue.writeBuffer(this.gpu, xx, this.bytes.buffer, xx, px - xx);
    for (const gx of this.replaced) {
      const Zx = Math.min(px, gx.size);
      Zx > xx && this.device.queue.writeBuffer(gx, xx, this.bytes.buffer, xx, Zx - xx)
    }
  }
  markDirty(xx, px) {
    xx &= -4, px = px + 3 & -4, this.holding ? (this.dirtyStarts.push(xx), this.dirtyEnds.push(px)) : this.send(xx, px)
  }
  grow(xx) {
    const px = this.hI.capacity,
      gx = Math.max(2 * px, xx),
      Zx = new Uint8Array(gx * Zz);
    Zx.set(this.bytes);
    const Px = this.gpu;
    this.gpu = this.createGpu(Zx.byteLength), this.bytes = Zx, this.words = new Uint32Array(Zx.buffer), this.hI.grow(gx), Px && (this.replaced.push(Px), this.onReplaced(Px)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, px * Zz)
  }
  createGpu(xx) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: xx,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Uz(xx) {
  return Array.isArray(xx) ? new Float32Array(xx) : xx
}

function bz(xx, px, gx, Zx, Px) {
  const Ux = ix(Px),
    bx = Math.min(Px, Zx.byteLength);
  if (Ux === bx && Zx.byteOffset % 4 === 0) return void xx.queue.writeBuffer(px, gx, Zx.buffer, Zx.byteOffset, Ux);
  const Fx = new Uint8Array(Ux);
  Fx.set(new Uint8Array(Zx.buffer, Zx.byteOffset, bx)), xx.queue.writeBuffer(px, gx, Fx)
}

function Fz(xx, px, gx) {
  const Zx = "linear",
    Px = "nearest";
  let Ux = Px,
    bx = Px,
    Fx = "nearest",
    fx = !px;
  switch (xx) {
    case 11:
      Ux = Zx, bx = Zx;
      break;
    case 3:
      Ux = Zx, bx = Zx, Fx = px ? "linear" : "nearest";
      break;
    case 8:
      Fx = px ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      bx = Zx;
      break;
    case 6:
      bx = Zx, Fx = px ? "linear" : "nearest";
      break;
    case 7:
      bx = Zx, fx = !0;
      break;
    case 9:
      Ux = Zx;
      break;
    case 10:
      Ux = Zx, Fx = px ? "linear" : "nearest";
      break;
    case 2:
      Ux = Zx, bx = Zx, gx > 1 ? (Fx = "linear", fx = !1) : fx = !0;
      break;
    case 12:
      Ux = Zx, fx = !0;
      break;
    default:
      fx = !0
  }
  return gx > 1 && !fx ? {
    magFilter: Zx,
    minFilter: Zx,
    mipmapFilter: "linear",
    maxAnisotropy: gx
  } : {
    magFilter: Ux,
    minFilter: bx,
    mipmapFilter: Fx,
    ...fx ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function fz(xx) {
  return 0 === xx ? "clamp-to-edge" : 2 === xx ? "mirror-repeat" : "repeat"
}
class zz {
  constructor(xx, px) {
    let {
      vertexArena: gx = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = xx, this.device = px, this.buffers = new WeakMap, this.Zgx = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = gx ? this.createArena() : null
  }
  createArena() {
    return new Pz(this.device, (xx => {
      var px;
      null === (px = this.onDestroy) || void 0 === px || px.call(this, xx), this.gpuBuffersVersion++
    }))
  }
  rebind(xx, px) {
    this.engine = xx, this.device = px, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const gx of this.liveUploads) gx.rebind();
    for (const gx of this.rebindWaiters.splice(0)) gx()
  }
  flushUploads() {
    var xx;
    null === (xx = this.arena) || void 0 === xx || xx.flush()
  }
  endUploadFrame() {
    var xx;
    null === (xx = this.arena) || void 0 === xx || xx.hs()
  }
  vertexBufferCreated(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gx ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(xx);
    const Px = Uz(px);
    xx.capacity = Px.byteLength, this.buffers.set(xx, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: gx && null !== this.arena,
      pending: Px,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Zx
    })
  }
  vertexBufferUpdated(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      Zx = arguments.length > 3 ? arguments[3] : void 0;
    const Px = this.buffers.get(xx);
    if (!Px) return;
    const Ux = Uz(px),
      bx = void 0 === Zx ? Ux.byteLength : Math.min(Zx, Ux.byteLength);
    this.update(Px, Ux, gx, bx)
  }
  vertexBufferFloatsUpdated(xx, px, gx, Zx) {
    const Px = this.buffers.get(xx);
    if (!Px) return;
    const Ux = gx * Float32Array.BYTES_PER_ELEMENT,
      bx = (Zx - gx) * Float32Array.BYTES_PER_ELEMENT;
    Px.slot >= 0 && bx > 0 && Ux + bx <= Px.size ? this.writeSlot(Px, Ux, px, px.byteOffset + Ux, bx, !1) : Px.gpu && bx > 0 && Ux + bx <= Px.gpu.size ? this.device.queue.writeBuffer(Px.gpu, Ux, px.buffer, px.byteOffset + Ux, bx) : this.update(Px, px.subarray(gx, Zx), Ux, bx)
  }
  indexBufferCreated(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(xx);
    const Zx = function(xx) {
      if (xx instanceof Uint16Array || xx instanceof Uint32Array) return xx;
      for (let px = 0; px < xx.length; px++)
        if (xx[px] >= 65535) return new Uint32Array(xx);
      return new Uint16Array(xx)
    }(px);
    xx.is32Bits = 4 === Zx.BYTES_PER_ELEMENT, xx.capacity = Zx.byteLength, this.buffers.set(xx, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: Zx,
      ownsPending: Zx !== px,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: gx
    })
  }
  bufferDeleted(xx) {
    const px = this.buffers.get(xx);
    null !== px && void 0 !== px && px.gpu ? (this.destroyBuffer(px.gpu), this.gpuBuffersVersion++) : px && px.slot >= 0 && (this.arena.free(px.slot, px.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(xx)
  }
  update(xx, px, gx, Zx) {
    if (xx.slot >= 0) this.updateSlot(xx, px, gx, Zx);
    else if (xx.gpu) {
      if (gx + ix(Zx) > xx.gpu.size) {
        const px = this.device.createBuffer({
            label: xx.label,
            size: ix(Math.max(2 * xx.gpu.size, gx + Zx)),
            usage: xx.usage | GPUBufferUsage.COPY_SRC
          }),
          Px = this.device.createCommandEncoder();
        Px.copyBufferToBuffer(xx.gpu, 0, px, 0, xx.gpu.size), this.device.queue.submit([Px.finish()]), this.destroyBuffer(xx.gpu), this.gpuBuffersVersion++, xx.gpu = px
      }
      bz(this.device, xx.gpu, gx, px, Zx)
    } else {
      const Ux = new Uint8Array(px.buffer, px.byteOffset, Zx),
        bx = xx.pending;
      if (bx && xx.ownsPending && gx + Zx <= bx.byteLength) new Uint8Array(bx.buffer, bx.byteOffset, bx.byteLength).set(Ux, gx);
      else if (bx && 0 === gx && Zx === bx.byteLength && px.byteLength === Zx) xx.pending = px, xx.ownsPending = !1;
      else {
        var Px;
        const px = new Uint8Array(Math.max(null !== (Px = null === bx || void 0 === bx ? void 0 : bx.byteLength) && void 0 !== Px ? Px : 0, gx + Zx));
        bx && px.set(new Uint8Array(bx.buffer, bx.byteOffset, bx.byteLength)), px.set(Ux, gx), xx.pending = px, xx.ownsPending = !0
      }
    }
  }
  updateSlot(xx, px, gx, Zx) {
    const Px = this.arena;
    gx + ix(Zx) > xx.size && (xx.size = ix(Math.max(2 * xx.size, gx + Zx)), Px.growTo(xx.slot + xx.size), this.gpuBuffersVersion++), 0 === Zx ? this.writeSlot(xx, gx, sz, 0, 4, !1) : this.writeSlot(xx, gx, px, px.byteOffset, Zx, !0)
  }
  writeSlot(xx, px, gx, Zx, Px, Ux) {
    const bx = px + (Ux ? ix(Px) : Px);
    bx > xx.slotBytes && this.moveSlot(xx, bx), this.arena.write(xx.slot + px, gx, Zx, Px, Ux)
  }
  moveSlot(xx, px) {
    const gx = this.arena,
      Zx = Pz.slotBytes(Math.max(px, Math.min(2 * xx.slotBytes, xx.size))),
      Px = gx.allocate(Zx, null, xx.size);
    gx.move(xx.slot, Px, xx.slotBytes), gx.free(xx.slot, xx.slotBytes), xx.slot = Px, xx.slotBytes = Zx, this.gpuBuffersVersion++
  }
  cover(xx, px) {
    const gx = this.buffers.get(xx);
    if (!gx || gx.slot < 0) return !1;
    const Zx = Math.min(px, gx.size);
    return !(Zx <= gx.slotBytes) && (this.moveSlot(gx, Zx), !0)
  }
  destroyBuffer(xx) {
    var px;
    null === (px = this.onDestroy) || void 0 === px || px.call(this, xx), xx.destroy()
  }
  gpuBuffer(xx) {
    const px = this.buffers.get(xx);
    if (!px) return null;
    if (px.slot >= 0) return this.arena.buffer;
    if (px.arena && px.pending) {
      const xx = px.pending,
        gx = this.arena;
      return px.size = ix(xx.byteLength), px.slotBytes = Pz.slotBytes(function(xx) {
        const px = new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength);
        let gx = px.length;
        if (xx.byteOffset % 4 === 0) {
          for (; gx % 4 !== 0 && 0 === px[gx - 1];) gx--;
          if (gx % 4 === 0) {
            const px = new Uint32Array(xx.buffer, xx.byteOffset, gx / 4);
            let Zx = px.length;
            for (; Zx > 0 && 0 === px[Zx - 1];) Zx--;
            gx = 4 * Zx
          }
        }
        for (; gx > 0 && 0 === px[gx - 1];) gx--;
        return gx
      }(xx)), px.slot = gx.allocate(px.slotBytes, xx, px.size), px.pending = null, gx.buffer
    }
    if (!px.gpu && px.pending) {
      const xx = px.pending;
      px.gpu = this.device.createBuffer({
        label: px.label,
        size: ix(xx.byteLength),
        usage: px.usage
      }), bz(this.device, px.gpu, 0, xx, xx.byteLength), px.pending = null
    }
    return px.gpu
  }
  gpuOffset(xx) {
    var px, gx;
    const Zx = null !== (px = null === (gx = this.buffers.get(xx)) || void 0 === gx ? void 0 : gx.slot) && void 0 !== px ? px : -1;
    return Zx < 0 ? 0 : Zx
  }
  gpuEnd(xx) {
    var px, gx;
    const Zx = this.buffers.get(xx);
    return Zx ? Zx.slot >= 0 ? Zx.slot + Zx.size : null !== (px = null === (gx = Zx.gpu) || void 0 === gx ? void 0 : gx.size) && void 0 !== px ? px : 0 : 0
  }
  vertexInput(xx, px, gx) {
    var Zx, Px, Ux, bx;
    return null !== (Zx = null !== (Px = gx && this.modelInput(gx, px)) && void 0 !== Px ? Px : null === (Ux = null !== (bx = this.Zgx.get(xx)) && void 0 !== bx ? bx : this.batchUploads.get(xx)) || void 0 === Ux ? void 0 : Ux.inputs[px]) && void 0 !== Zx ? Zx : null
  }
  modelInput(xx, px) {
    const gx = this.geometrySlot(xx);
    let Zx = gx.inputs.get(px);
    if (void 0 === Zx) {
      const Px = xx.vertexAttributes.find((xx => xx.kind === px));
      Zx = Px ? new Np(this.modelKey(gx, Px.data, !1), Px.offset, Px.stride, Px.components, !1, Px.glType, Px.isNormalized) : null, gx.inputs.set(px, Zx)
    }
    return Zx
  }
  modelIndex(xx) {
    return xx.indexData && this.modelKey(this.geometrySlot(xx), xx.indexData, !0)
  }
  geometrySlot(xx) {
    var px;
    let gx = xx.gpu[Cx.f.lite];
    if ((null === (px = gx) || void 0 === px ? void 0 : px.epoch) !== this.epoch) {
      const px = new Map,
        Zx = () => {
          for (const xx of px.values()) this.bufferDeleted(xx)
        },
        Px = xx => {
          const gx = px.get(xx);
          gx && this.vertexBufferUpdated(gx, xx)
        };
      gx = {
        keys: px,
        inputs: new Map,
        release: Zx,
        updated: Px,
        epoch: this.epoch
      }, xx.gpu[Cx.f.lite] = gx
    }
    return gx
  }
  modelKey(xx, px, gx) {
    let Zx = xx.keys.get(px);
    if (!Zx) {
      if (gx) {
        const xx = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(xx, px, "model-indices"), Zx = xx
      } else Zx = {
        capacity: 0
      }, this.vertexBufferCreated(Zx, px, !1, "model-vertices");
      xx.keys.set(px, Zx)
    }
    return Zx
  }
  indexFormat(xx) {
    return xx.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(xx, px) {
    --xx.refs > 0 || (this.releaseTexture(xx), xz(xx.images), null !== px && this.textures.delete(px))
  }
  load(xx, px) {
    const {
      epoch: gx
    } = this, Zx = px.decoded = async function(xx) {
      if ("cube" === xx.kind) return async function(xx) {
        if (6 !== xx.length) throw new Error(`${xx.length} files where six faces were expected`);
        const px = await pz(xx.map((xx => Ax(xx)))),
          gx = px[0].width;
        return pz(px.map((async xx => {
          if (xx.width === gx && xx.height === gx) return xx;
          try {
            return await createImageBitmap(xx, {
              ...jx,
              resizeWidth: gx,
              resizeHeight: gx
            })
          } finally {
            xx.close()
          }
        })))
      }(xx.files);
      if ("data" === xx.kind && xx.data) return [await createImageBitmap(new Blob([xx.data]), jx)];
      return [await Ax(kz(xx))]
    }(xx.source).then((xx => {
      0 === px.refs || gx !== this.epoch ? xz(xx) : px.images = xx
    }));
    this.track(px, kz(xx.source), Zx, (() => {
      px.wanted && !px.failed && px.refs > 0 && this.upload(xx, px)
    }))
  }
  canvasUpdated(xx, px, gx) {
    const {
      state: Zx
    } = this.textureSlot(xx);
    Zx.dynamicSource = {
      invertY: px,
      premultiplied: gx
    }, Zx.dynamic && this.pushDynamic(xx.source, Zx)
  }
  bindEngineTexture(xx, px) {
    this.handleBindings.set(xx, px)
  }
  async atlasArrays(xx) {
    const {
      device: px,
      epoch: gx
    } = this;
    let Zx;
    try {
      Zx = await pp(px, xx)
    } catch (Ux) {
      if (gx === this.epoch) {
        if (!zp(px)) throw Ux;
        await new Promise((xx => {
          this.rebindWaiters.push(xx)
        }))
      }
      return this.atlasArrays(xx)
    }
    if (Zx.forEach(((px, gx) => {
        this.atlasSources.has(px) || this.atlasSources.set(px, {
          sources: xx,
          index: gx,
          stride: Zx[0].layers
        })
      })), gx !== this.epoch) return Zx;
    const Px = (0, rf.b)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const bx of Zx) this.handleBindings.has(bx) || this.handleBindings.set(bx, {
      view: bx.texture.createView({
        dimension: "2d-array"
      }),
      sampler: Px
    });
    return Zx
  }
  boundTexture(xx) {
    const px = this.handleBindings.get(xx);
    if (px) return px;
    const gx = this.atlasSources.get(xx);
    if (gx) return this.rebuildAtlas(xx, gx), null;
    const Zx = xx;
    if (Zx.released) return null;
    const Px = this.textureSlot(Zx, !0),
      {
        state: Ux
      } = Px;
    if (!Ux.view && (Ux.wanted = !0, Ux.loading || Ux.failed || this.upload(Zx, Ux), !Ux.view)) return null;
    const bx = this.chosenSampler(Zx, Px),
      Fx = Px.bound;
    return Fx && Fx.view === Ux.view && Fx.sampler === bx ? Fx : (Px.bound = {
      view: Ux.view,
      sampler: bx
    }, Px.bound)
  }
  rebuildAtlas(xx, px) {
    let {
      sources: gx,
      index: Zx,
      stride: Px
    } = px;
    if (this.atlasRebuilds.has(xx)) return;
    this.atlasRebuilds.add(xx);
    const {
      epoch: Ux
    } = this;
    this.atlasArrays(gx).then((px => {
      px[0].layers === Px && px[Zx] ? Ux === this.epoch && this.handleBindings.set(xx, this.handleBindings.get(px[Zx])) : console.error(`Lite: the new device splits the atlas ${Rx(gx.urls[0])} into other arrays than its materials read`)
    }), (xx => {
      console.error(`Lite: could not build the atlas ${Rx(gx.urls[0])} again on a new device`, xx)
    }))
  }
  textureLoaded(xx) {
    var px, gx;
    return null !== (px = null === (gx = this.heldSlot(xx)) || void 0 === gx ? void 0 : gx.state.decoded) && void 0 !== px ? px : null
  }
  textureFailed(xx) {
    var px;
    return !0 === (null === (px = this.heldSlot(xx)) || void 0 === px ? void 0 : px.state.failed)
  }
  heldSlot(xx) {
    const px = xx.gpu[Cx.f.lite];
    return (null === px || void 0 === px ? void 0 : px.epoch) === this.epoch ? px : void 0
  }
  chosenSampler(xx, px) {
    const {
      samplingMode: gx,
      wrapU: Zx,
      wrapV: Px
    } = xx.sampler, Ux = px.state.hasMips, bx = function(xx, px) {
      const {
        bilinear: gx,
        trilinear: Zx
      } = Cx.h;
      return !px && xx !== gx || 11 !== xx && xx !== Zx && xx !== gx ? 1 : 4
    }(gx, Ux), Fx = px.sampler;
    if (Fx && Fx.samplingMode === gx && Fx.hasMips === Ux && Fx.anisotropy === bx && Fx.wrapU === Zx && Fx.wrapV === Px) return Fx.sampler;
    const fx = this.samplerFor(gx, Ux, bx, Zx, Px);
    return px.sampler = {
      samplingMode: gx,
      hasMips: Ux,
      anisotropy: bx,
      wrapU: Zx,
      wrapV: Px,
      sampler: fx
    }, fx
  }
  releaseTexture(xx) {
    var px, gx;
    xx.view && (null === (gx = this.onDestroy) || void 0 === gx || gx.call(this, xx.view));
    null === (px = xx.destroy) || void 0 === px || px.call(xx)
  }
  textureSlot(xx) {
    let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const gx = xx.gpu[Cx.f.lite];
    if ((null === gx || void 0 === gx ? void 0 : gx.epoch) === this.epoch) return gx;
    const Zx = function(xx) {
      let {
        source: px,
        sampler: gx
      } = xx;
      return "canvas" === px.kind ? null : `${px.kind}|${kz(px)}|${gx.noMipmap}|${gx.samplingMode}|${gx.invertY}`
    }(xx);
    let Px = null === Zx ? void 0 : this.textures.get(Zx);
    var Ux;
    Px || (Px = {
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
      dynamicSource: null !== (Ux = null === gx || void 0 === gx ? void 0 : gx.state.dynamicSource) && void 0 !== Ux ? Ux : null
    }, null !== Zx && (this.textures.set(Zx, Px), this.load(xx, Px), px && !gx && this.firstBindDecodes++));
    Px.refs++;
    const bx = Px,
      {
        epoch: Fx
      } = this,
      fx = {
        state: Px,
        bound: null,
        sampler: null,
        release: () => {
          Fx === this.epoch && this.releaseSlot(bx, Zx)
        },
        epoch: Fx
      };
    return xx.gpu[Cx.f.lite] = fx, fx
  }
  samplerFor(xx, px, gx, Zx, Px) {
    const Ux = `${xx}|${px}|${gx}|${Zx}|${Px}`;
    let bx = this.samplers.get(Ux);
    if (!bx) {
      const Fx = {
        ...Fz(xx, px, gx),
        addressModeU: fz(Zx),
        addressModeV: fz(Px)
      };
      bx = (0, rf.b)(this.engine, Fx), this.samplers.set(Ux, bx)
    }
    return bx
  }
  upload(xx, px) {
    const {
      source: gx,
      sampler: Zx
    } = xx;
    px.hasMips = !Zx.noMipmap, "canvas" === gx.kind ? this.createDynamic(gx, px) : "cube" === gx.kind ? this.uploadCube(px, gx.luminance) : this.uploadImage(px, !0 === Zx.invertY, gx.url)
  }
  uploadImage(xx, px, gx) {
    const [Zx] = xx.images;
    xx.images = null;
    const {
      epoch: Px
    } = this, Ux = (0, mf.e)(this.engine, Zx, {
      mipMaps: xx.hasMips,
      invertY: px,
      srgb: !1
    }).then((px => {
      Zx.close(), 0 !== xx.refs && Px === this.epoch ? (xx.view = px.view, xx.destroy = px.texture.destroy.bind(px.texture)) : px.texture.destroy()
    }));
    this.track(xx, gx, Ux)
  }
  track(xx, px, gx, Zx) {
    const {
      epoch: Px
    } = this;
    xx.loading = !0, this.pending++, gx.catch((gx => {
      Px === this.epoch && (xx.failed = !0, console.warn(`Lite: could not load texture ${Rx(px)}`, gx), (0, Cx.Y)(px, gx))
    })).finally((() => {
      Px === this.epoch && (xx.loading = !1, this.pending--, null === Zx || void 0 === Zx || Zx())
    }))
  }
  uploadCube(xx, px) {
    const gx = xx.images;
    xx.images = null;
    const Zx = Af(this.engine, this.device, gx, (0, Cx.w)(px), xx.hasMips);
    xx.view = Zx.createView({
      dimension: "cube"
    }), xx.destroy = () => {
      Zx.destroy()
    }
  }
  createDynamic(xx, px) {
    const {
      canvas: gx
    } = xx, Zx = (0, Ef.c)(this.engine, Math.max(1, gx.width), Math.max(1, gx.height), {
      mipMaps: px.hasMips,
      srgb: !1
    });
    px.dynamic = Zx, px.view = Zx.view, px.destroy = () => {
      Zx.texture.destroy()
    }, this.pushDynamic(xx, px)
  }
  pushDynamic(xx, px) {
    const gx = px.dynamicSource,
      Zx = px.dynamic,
      {
        canvas: Px
      } = xx;
    if (gx && Zx && 0 !== Px.width && 0 !== Px.height) return Px.width !== Zx.width || Px.height !== Zx.height ? (this.releaseTexture(px), px.dynamic = null, px.view = null, void this.createDynamic(xx, px)) : void(0, Ef.d)(this.engine, Zx, Px, {
      invertY: gx.invertY,
      premultiplyAlpha: gx.premultiplied
    })
  }
}

function kz(xx) {
  return "cube" === xx.kind ? xx.rootUrl : "canvas" === xx.kind ? "canvas" : xx.url
}
const sz = new Uint8Array(4);
var az = gx(42478);

function wz(xx) {
  const px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  xx._colorAttachment.storeOp = xx._targetSignature._sampleCount > 1 ? px : "store";
  const gx = xx._renderPassDescriptor.depthStencilAttachment;
  gx && (gx.depthStoreOp = px, gx.stencilStoreOp && (gx.stencilStoreOp = px))
}
var Nz = gx(41376),
  lz = gx(40884),
  Iz = gx(40933),
  cz = gx(40976),
  vz = gx(43541);
const dz = new Float64Array([1, 1, 1]),
  Yz = new Float64Array([0, 1, 0]),
  qz = new Float64Array(4),
  hz = new Float32Array(16),
  nz = new Float64Array(3),
  oz = new Float64Array(4);

function Lz(xx, px, gx) {
  xx.fov = px.fov, xx.near = px.near, xx.far = px.far, xx.renderWidth = gx.renderWidth, xx.renderHeight = gx.renderHeight, (0, cz.x)(px.holderRotation, 0, qz, 0), (0, cz.e)(dz, 0, qz, 0, px.holderPosition, 0, hz);
  const Zx = px.fpx;
  nz[0] = Zx[0], nz[1] = Zx[1], nz[2] = Zx[2] + 1;
  const Px = xx.viewMatrix;
  (0, cz.o)(Zx, nz, Yz, Px), (0, cz.m)(Px, 0, Px), (0, cz.s)(Px, hz, 0, Px), (0, cz.m)(Px, 0, Px);
  const Ux = xx.worldMatrix;
  (0, cz.m)(Px, 0, Ux), xx.eye[0] = Ux[12], xx.eye[1] = Ux[13], xx.eye[2] = Ux[14], oz[0] = xx.fov, oz[1] = xx.renderWidth / xx.renderHeight, oz[2] = xx.near, oz[3] = xx.far, (0, cz.u)(oz, xx.projectionMatrix), (0, cz.s)(Px, xx.projectionMatrix, 0, xx.viewProjectionMatrix), (0, vz.e)(xx.viewProjectionMatrix, xx.frustum)
}

function Tz(xx, px) {
  let gx = xx.frustumPlanes;
  gx || (gx = xx.frustumPlanes = Array.from({
    length: 6
  }, (() => new Nz.d(0, 0, 0, 0))));
  for (let Zx = 0; Zx < 6; Zx++) {
    const xx = gx[Zx].normal;
    xx._x = px[4 * Zx], xx._y = px[4 * Zx + 1], xx._z = px[4 * Zx + 2], xx._isDirty = !0, gx[Zx].d = px[4 * Zx + 3]
  }
}

function Cz(xx, px) {
  const gx = px.clearColor;
  xx.clearColour[0] = gx.r, xx.clearColour[1] = gx.g, xx.clearColour[2] = gx.b, xx.clearColour[3] = gx.a;
  const Zx = px.ambientColor;
  xx.ambientColour[0] = Zx.r, xx.ambientColour[1] = Zx.g, xx.ambientColour[2] = Zx.b, xx.animationRatio = px.animationRatio, xx.frameId = px.frameId, xx.version++
}

function Hz(xx, px) {
  (0, Iz.K)(px, xx.skyLightColour, 0, xx.ambientLightColour, 0), xx.xUx.set(px.xUx)
}

function Bz(xx) {
  const px = xx.model.view;
  return px.animTick = (0, lz.g)(), px.timeMs = performance.now(), Cz(px, xx.Rl), xx.Va.LN && Hz(px, xx), xx.model.update(px.frameId), px
}

function ez(xx) {
  const px = xx.Rl,
    {
      view: gx,
      Fpx: Zx
    } = xx.model;
  return Lz(gx, Zx, px.uN()), px.onBeforeRenderObservable.notifyObservers(px), Tz(px, gx.frustum), px.onBeforeCameraRenderObservable.notifyObservers(px.activeCamera), Bz(xx)
}
var Xz = gx(41053),
  yz = gx(41428);

function Dz(xx) {
  var px, gx;
  const Zx = (0, Lx.db)(xx);
  if (!Zx || Zx.diffuseTexture && (0, yz.g)(xx)) return null;
  const Px = null === (px = (0, Lx.z)(Zx, nx.g.name)) || void 0 === px ? void 0 : px.state,
    Ux = null === (gx = (0, Lx.z)(Zx, Ff.d.name)) || void 0 === gx ? void 0 : gx.state,
    bx = new Float32Array(16);
  return function(xx, px, gx, Zx, Px) {
    var Ux, bx;
    const Fx = dP;
    Px.set(xx.diffuseColor, Fx.diffuse), Px[Fx.diffuse + 3] = xx.alpha, Px.set(xx.ambientColor, Fx.ambientAndCutoff), Px[Fx.ambientAndCutoff + 3] = xx.alphaCutOff, Px.set(xx.emissiveColor, Fx.emissiveAndLevel), Px[Fx.emissiveAndLevel + 3] = null !== (Ux = null === (bx = xx.diffuseTexture) || void 0 === bx ? void 0 : bx.level) && void 0 !== Ux ? Ux : 1, Px[Fx.anim + 3] = Zx ? 1 : 0, null !== px && void 0 !== px && px.animDataPerTex ? (Px[Fx.anim + 1] = lz.d, Px[Fx.anim + 2] = px.animDataPerTex.length / 3 - 1) : gx && (Px[Fx.anim + 1] = gx.numAnimStates, Px[Fx.anim + 2] = gx.ticksPerAnimState)
  }(Zx, Px, Ux, (0, yz.k)(xx), bx), {
    model: Zx,
    atlas: Px,
    texture: Px ? "atlas" : Zx.diffuseTexture ? "single" : "none",
    animated: Px ? !!Px.animDataPerTex : !!Ux,
    liquid: (0, yz.i)(xx),
    customRenderMat: (0, yz.g)(xx),
    uniformData: bx
  }
}
var Jz = gx(4984);
class Qz {
  constructor(xx) {
    this.units = xx, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var xx;
    this.buffer.destroy(), null === (xx = this.twin) || void 0 === xx || xx.destroy()
  }
}
class Kz {
  constructor(xx, px) {
    this.arena = xx, this.hI = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.hI = new gz(px);
    const gx = new Qz(px);
    gx.buffer = this.createBuffer(gx, !1), this.backings.push(gx), this.refresh()
  }
  get capacity() {
    return this.hI.capacity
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
    let xx = 0;
    for (const px of this.backings) xx += px.units * (this.arena.unitBytes + (px.twin ? this.arena.twinUnitBytes : 0));
    return xx
  }
  holds(xx) {
    return xx.start + xx.length <= this.usable
  }
  bindable(xx) {
    return !xx || !!this.twin
  }
  draws(xx, px) {
    return this.holds(xx) && this.bindable(px)
  }
  lost(xx) {
    return this.dropped || xx.start + xx.length > this.capacity
  }
  write(xx, px) {
    const {
      device: gx,
      unitBytes: Zx
    } = this.arena;
    for (const Px of this.backings) {
      const Ux = (Px.units - xx.start) * Zx;
      Ux > 0 && gx.queue.writeBuffer(Px.buffer, xx.start * Zx, px, 0, Math.min(px.byteLength, Ux))
    }
  }
  writeLight(xx, px) {
    const {
      device: gx,
      twinUnitBytes: Zx,
      verticesPerUnit: Px
    } = this.arena, {
      light: Ux,
      count: bx
    } = this.arena.twinLight(px, Math.min(px.length, xx.length * Px));
    for (const Fx of this.backings) {
      Fx.twin || (Fx.twin = this.createBuffer(Fx, !0));
      const px = (Fx.units - xx.start) * Px;
      px > 0 && gx.queue.writeBuffer(Fx.twin, xx.start * Zx, Ux, 0, Math.min(bx, px))
    }
  }
  grow(xx) {
    this.arena.assertNotDrawing();
    const {
      device: px,
      unitBytes: gx,
      label: Zx
    } = this.arena, Px = this.backings[this.backings.length - 1], Ux = new Qz(xx), bx = px.createCommandEncoder({
      label: `${Zx}-grow`
    });
    Ux.buffer = this.createBuffer(Ux, !1), bx.copyBufferToBuffer(Px.buffer, 0, Ux.buffer, 0, Px.units * gx), Px.twin && (Ux.twin = this.createBuffer(Ux, !0), bx.copyBufferToBuffer(Px.twin, 0, Ux.twin, 0, Px.units * this.arena.twinUnitBytes)), px.queue.submit([bx.finish()]), this.backings.push(Ux), this.hI.grow(xx)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const xx of this.backings) xx.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(xx, px) {
    const {
      device: gx,
      unitBytes: Zx,
      twinUnitBytes: Px,
      usage: Ux,
      label: bx
    } = this.arena;
    gx.pushErrorScope("out-of-memory");
    const Fx = gx.createBuffer({
      label: px ? `${bx}-light` : bx,
      size: xx.units * (px ? Px : Zx),
      usage: (px ? this.arena.twinUsage : Ux) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, gx.popErrorScope().then((gx => {
      this.arena.awaitingVerdict--, this.settle(xx, px, !gx, !0)
    }), (gx => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${bx} buffer, taken as failed: ${String(gx)}`), this.settle(xx, px, !1, !1)
    })), Fx
  }
  settle(xx, px, gx, Zx) {
    const Px = this.backings.indexOf(xx);
    if (!(this.dropped || Px < 0)) {
      if (!gx) {
        if (Zx && this.arena.ranOutOfMemory(xx.units, xx.units * (px ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === Px) return void this.drop();
        for (const xx of this.backings.splice(Px)) xx.destroy();
        return this.hI.truncate(this.backings[Px - 1].units), this.growable = !1, void this.promote()
      }
      px ? xx.twinReady = !0 : (xx.bufferReady = !0, this.arena.allocatedBuffer(xx.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: xx
    } = this;
    let px = 0;
    for (; px + 1 < xx.length && xx[px].ready && xx[px + 1].ready;) px++;
    for (const gx of xx.splice(0, px)) gx.destroy();
    this.refresh()
  }
  refresh() {
    const xx = this.backings[0];
    this.buffer = xx.buffer, this.twin = xx.twinReady ? xx.twin : null, this.usable = !this.dropped && xx.bufferReady ? xx.units : 0
  }
}
class Wz {
  constructor(xx, px, gx, Zx) {
    let {
      verticesPerUnit: Px = 1,
      twinUsage: Ux = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = xx, this.unitBytes = px, this.usage = gx, this.label = Zx, this.pages = [], this.qs = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Xp.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), px % 4 !== 0) throw new Error(`${Zx}: ${px}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = Px, this.twinUsage = Ux, this.twinValueBytes = Px > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * Px
  }
  twinLight(xx, px) {
    if (4 === this.twinValueBytes) return this.widened.length < px && (this.widened = new Float32Array(Math.max(px, 2 * this.widened.length))), this.widened.set(xx.subarray(0, px)), {
      light: this.widened,
      count: px
    };
    const gx = px % this.verticesPerUnit;
    if (0 === gx) return {
      light: xx,
      count: px
    };
    const Zx = px - gx + this.verticesPerUnit;
    return this.padded.length < Zx && (this.padded = new Uint16Array(Math.max(Zx, 2 * this.padded.length))), this.padded.set(xx.subarray(0, px)), this.padded.fill(0, px, Zx), {
      light: this.padded,
      count: Zx
    }
  }
  allocate(xx) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), xx > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const Px of this.pages) {
      const px = Px.hI.allocate(xx);
      if (px >= 0) return {
        page: Px,
        start: px,
        length: xx
      }
    }
    const px = this.pages[this.pages.length - 1];
    if (null !== px && void 0 !== px && px.canGrow) {
      const gx = Math.min(this.ceiling, Math.max(2 * px.capacity, px.capacity + xx));
      if (gx - px.capacity >= xx) return px.grow(gx), {
        page: px,
        start: px.hI.allocate(xx),
        length: xx
      }
    }
    px && px !== this.pages[0] && 0 === px.hI.used && px.drop();
    const gx = Math.floor(1048576 / this.unitBytes),
      Zx = new Kz(this, Math.max(xx, Math.min(this.ceiling, gx)));
    return this.pages.push(Zx), {
      page: Zx,
      start: Zx.hI.allocate(xx),
      length: xx
    }
  }
  free(xx) {
    this.assertNotDrawing(), xx.page.hI.free(xx.start, xx.length), this.dropIfEmpty(xx.page)
  }
  reallocate(xx, px, gx) {
    if (this.assertNotDrawing(), !xx.page.draws(xx, gx)) {
      this.free(xx);
      const gx = this.allocate(px);
      return gx && {
        range: gx,
        gs: !1
      }
    }
    if (xx.page.hI.free(xx.start, xx.length), px <= this.limit)
      for (const Px of this.pages) {
        const Zx = Px.bindable(gx) ? Px.hI.allocate(px, Px.usable) : -1;
        if (Zx >= 0) return this.dropIfEmpty(xx.page), {
          range: {
            page: Px,
            start: Zx,
            length: px
          },
          gs: !1
        }
      }
    xx.page.hI.take(xx.start, xx.length);
    const Zx = this.allocate(px);
    return !Zx || Zx.page.draws(Zx, gx) ? (this.free(xx), Zx && {
      range: Zx,
      gs: !1
    }) : {
      range: Zx,
      gs: !0
    }
  }
  dropIfEmpty(xx) {
    0 === xx.hI.used && xx !== this.pages[0] && xx !== this.pages[this.pages.length - 1] && xx.drop()
  }
  retire() {
    for (const xx of this.pages) xx.retire()
  }
  remove(xx) {
    const px = this.pages.indexOf(xx);
    px >= 0 && this.pages.splice(px, 1)
  }
  ranOutOfMemory(xx, px) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${px}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, xx), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, xx) / 2));
    const gx = performance.now();
    gx >= this.shortageUntil && (this.forgetFailedAt = gx + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = gx + 1e3)
  }
  allocatedBuffer(xx) {
    xx >= this.failed && (this.failed = 1 / 0);
    const px = Math.min(2 * xx, Math.floor((xx + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, px))
  }
  stats() {
    let xx = 0,
      px = 0,
      gx = 0,
      Zx = 0;
    for (const Px of this.pages) xx += Px.capacity, px += Px.hI.used, gx += Px.hasTwin ? Px.capacity * this.twinUnitBytes : 0, Zx += Px.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: xx * this.unitBytes,
      usedBytes: px * this.unitBytes,
      twinBytes: gx,
      allocatedBytes: Zx
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: xx,
      maxStorageBufferBindingSize: px
    } = this.device.limits;
    let gx = Math.floor(Math.min(67108864, xx) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (gx = Math.min(gx, Math.floor(px / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (gx = Math.min(gx, Math.floor(px / this.twinUnitBytes))), gx
  }
}
const tz = 16383;

function Oz(xx, px, gx, Zx, Px) {
  let Ux = 0;
  for (let bx = gx; bx < Zx; bx += tz) xx.drawIndexed(6 * Math.min(tz, Zx - bx), 1, 0, px + 4 * bx, Px), Ux++;
  return Ux
}
class Vz {
  constructor(xx, px) {
    this.recordsGroup = px, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const gx = Cg.g.strideWithoutAtlas;
    this.vertexArena = new Wz(xx, gx, GPUBufferUsage.VERTEX, `terrain-vertices-${gx}`), this.quadArena = new Wz(xx, Xz.b, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const Zx = (0, Hg.e)(new Uint16Array(98298), tz);
    this.quadPattern = xx.createBuffer({
      label: "terrain-quad-pattern",
      size: Zx.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), xx.queue.writeBuffer(this.quadPattern, 0, Zx)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(xx, px, gx, Zx, Px) {
    const Ux = px.packedVertices,
      bx = Ux ? this.quadArena : this.vertexArena,
      Fx = Ux ? gx : Zx,
      fx = xx.vertices;
    let zx;
    if (fx && fx.page.arena === bx) zx = bx.reallocate(fx, Fx, Px);
    else {
      const xx = bx.allocate(Fx),
        px = !!xx && !!fx && fx.page.draws(fx, Px) && !xx.page.draws(xx, Px);
      !px && fx && fx.page.arena.free(fx), zx = xx && {
        range: xx,
        gs: px
      }
    }
    if (!zx) return xx.vertices = null, xx.lit = !1, "tooBig";
    const {
      range: kx
    } = zx, sx = Ux ? new Uint8Array(Ux.buffer, Ux.byteOffset, Ux.byteLength) : new Uint8Array(px.vertices);
    return kx.page.write(kx, sx), zx.gs ? kx : (xx.vertices = kx, xx.lit = !1, "placed")
  }
  setLight(xx, px) {
    const {
      vertices: gx
    } = xx;
    gx && 0 !== px.length && gx.page.live && (px.length < xx.vertexCount ? gx.page.arena.warnOnce("shortLight", `a part's ${px.length} light values are fewer than its ${xx.vertexCount} vertices, so its light is left as it was`) : (gx.page.writeLight(gx, px), xx.lit = !0))
  }
  lightFullSky(xx, px) {
    this.fullSky.length < px && (this.fullSky = new Uint16Array(Math.max(px, 4096)).fill(Jz.h));
    for (const gx of xx) {
      const xx = gx.vertices;
      xx.page.live && (xx.page.writeLight(xx, this.fullSky), gx.lit = !0)
    }
  }
  backed(xx) {
    const {
      vertices: px
    } = xx;
    return !!px && px.page.holds(px)
  }
  lost(xx) {
    const {
      vertices: px
    } = xx;
    return !!px && px.page.lost(px)
  }
  release(xx) {
    xx.vertices && xx.vertices.page.arena.free(xx.vertices), xx.vertices = null, xx.lit = !1
  }
  setDrawing(xx) {
    this.forgetBound()
  }
  draw(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : px.faceCount;
    const Ux = px.vertices,
      bx = Ux.page,
      Fx = gx ? bx.twin : null;
    if (!bx.holds(Ux) || gx && !Fx) return 0;
    const {
      verticesPerUnit: fx
    } = bx.arena;
    let zx = Ux.start * fx;
    this.boundPattern || (xx.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const kx = Zx + Px;
    if (fx > 1) return bx.buffer === this.boundRecords && Fx === this.boundRecordsLight || (xx.setBindGroup(1, this.recordsGroup(bx.buffer, Fx)), this.boundRecords = bx.buffer, this.boundRecordsLight = Fx), Oz(xx, zx, Zx, kx, px.slot);
    bx.buffer !== this.boundVertices && (xx.setVertexBuffer(0, bx.buffer), this.boundVertices = bx.buffer), Fx && Fx !== this.boundLight && (xx.setVertexBuffer(1, Fx), this.boundLight = Fx);
    const sx = px.faceCount;
    return kx <= sx ? Oz(xx, zx, Zx, kx, px.slot) : Oz(xx, zx, Zx, sx, px.slot) + Oz(xx, zx, Math.max(Zx, sx) - sx, kx - sx, px.slot)
  }
  get buffersAwaitingVerdict() {
    let xx = 0;
    for (const px of this.arenas()) xx += px.awaitingVerdict;
    return xx
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Mz {
  constructor(xx, px, gx, Zx) {
    this.device = xx, this.splitBefore = px, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = xx.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Px = xx.createShaderModule({
      label: "scene-depth-copy",
      code: (Ux = gx._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Ux?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Ux;
    xx.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: Px,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: Px,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((xx => {
      this.pipeline = xx, this.building = !1
    }), (xx => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", xx)
    })), gx._executeWithTransmission = () => this.execute(gx, Zx)
  }
  get compiling() {
    return this.building
  }
  setWanted(xx) {
    this.wanted = xx
  }
  setPlanes(xx, px) {
    xx === this.near && px === this.far || (this.near = xx, this.far = px, this.unproject[0] = xx / (px - xx), this.unproject[1] = px * xx / (px - xx), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var xx, px;
    return null !== (xx = null === (px = this.copy) || void 0 === px ? void 0 : px.view) && void 0 !== xx ? xx : null
  }
  execute(xx, px) {
    var gx;
    null === (gx = this.retired) || void 0 === gx || gx.destroy(), this.retired = null;
    const Zx = hp(px),
      Px = xx._transparentBindings,
      Ux = this.wanted && this.pipeline ? this.splitIndex(Px) : -1,
      bx = xx._colorAttachment,
      Fx = bx.resolveTarget;
    Ux >= 0 && (bx.resolveTarget = void 0, wz(xx, !0));
    let fx = Zx.beginRenderPass(xx._renderPassDescriptor);
    fx.setBindGroup(0, xx._sceneBG);
    let zx = this.drawList(fx, px, xx._opaqueBindings, 0, xx._opaqueBindings.length);
    if (zx += this.drawList(fx, px, xx._directBindings, 0, xx._directBindings.length), zx += this.drawList(fx, px, Px, 0, Ux >= 0 ? Ux : Px.length), fx.end(), Ux < 0) return zx;
    wz(xx);
    const kx = xx._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: sx,
        stencilLoadOp: ax
      } = kx,
      wx = bx.loadOp;
    bx.resolveTarget = Fx;
    try {
      this.copyDepth(Zx, xx), bx.loadOp = "load", kx.depthLoadOp = "load", ax && (kx.stencilLoadOp = "load"), fx = Zx.beginRenderPass(xx._renderPassDescriptor), fx.setBindGroup(0, xx._sceneBG), zx += this.drawList(fx, px, Px, Ux, Px.length), fx.end()
    } finally {
      bx.loadOp = wx, kx.depthLoadOp = sx, kx.stencilLoadOp = ax
    }
    return zx
  }
  splitIndex(xx) {
    for (let px = 0; px < xx.length; px++)
      if (xx[px].renderable === this.splitBefore) return px;
    return -1
  }
  drawList(xx, px, gx, Zx, Px) {
    let Ux = null,
      bx = 0;
    for (let Fx = Zx; Fx < Px; Fx++) {
      const Zx = gx[Fx],
        Px = Zx.renderable.mesh;
      Px && !1 === Px.visible || (Zx.pipeline !== Ux && (xx.setPipeline(Zx.pipeline), Ux = Zx.pipeline), bx += Zx.draw(xx, px))
    }
    return bx
  }
  copyDepth(xx, px) {
    var gx, Zx;
    const Px = (null !== (gx = px._config.depth) && void 0 !== gx ? gx : px._config.rt)._depthTexture,
      Ux = (null === (Zx = this.copy) || void 0 === Zx ? void 0 : Zx.source) === Px ? this.copy : this.remakeCopy(Px),
      bx = xx.beginRenderPass(Ux.pass);
    bx.setPipeline(this.pipeline), bx.setBindGroup(0, Ux.bindGroup), bx.draw(3), bx.end()
  }
  remakeCopy(xx) {
    var px, gx;
    this.retired = null !== (px = null === (gx = this.copy) || void 0 === gx ? void 0 : gx.texture) && void 0 !== px ? px : null;
    const Zx = this.device.createTexture({
        label: "scene-depth",
        size: [xx.width, xx.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Px = Zx.createView(),
      Ux = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: xx.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      bx = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: Px,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: xx,
      texture: Zx,
      view: Px,
      bindGroup: Ux,
      pass: bx
    }, this.copy
  }
}
const Gz = "rgba8unorm";

function Sz(xx) {
  return xx ? 15 : 1
}
class uz {
  constructor(xx, px, gx, Zx) {
    this.device = xx, this.terrain = Zx, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = px._targetSignature._sampleCount > 1, this.cameraBuffer = xx.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = xx.createBindGroupLayout({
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
    const Px = xx.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = xx.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: Px,
      entries: []
    });
    const Ux = xx.createShaderModule({
      label: "sun-shadow-mask",
      code: (bx = this.edge, `${(0,Dp.K)()}${VZ({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${bx?CZ:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${Sz(bx)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${bx?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var bx;
    xx.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: xx.createPipelineLayout({
        bindGroupLayouts: [this.layout, Px, Px, CF(xx, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Ux,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Ux,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((xx => {
      this.pipeline = xx, this.building = !1
    }), (xx => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", xx)
    }));
    const Fx = px._executeWithTransmission;
    px._executeWithTransmission = xx => this.execute(px, gx, (() => Fx ? Fx(xx) : function(xx, px) {
      const gx = hp(px).beginRenderPass(xx._renderPassDescriptor);
      gx.setBindGroup(0, xx._sceneBG);
      let Zx = iz(gx, px, xx._opaqueBindings);
      return Zx += iz(gx, px, xx._directBindings), Zx += iz(gx, px, xx._transparentBindings), gx.end(), Zx
    }(px, gx)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var xx, px;
    return null !== (xx = null === (px = this.targets) || void 0 === px ? void 0 : px.maskView) && void 0 !== xx ? xx : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(xx) {
    ! function(xx, px) {
      const gx = xx.worldMatrix,
        Zx = xx.projectionMatrix,
        Px = 1 / Zx[0],
        Ux = 1 / Zx[5],
        bx = xx.far * xx.near / (xx.far - xx.near);
      px[0] = xx.eye[0], px[1] = xx.eye[1], px[2] = xx.eye[2], px[3] = 2 ** -23 / bx, px[4] = gx[0] * Px, px[5] = gx[1] * Px, px[6] = gx[2] * Px, px[7] = bx, px[8] = gx[4] * Ux, px[9] = gx[5] * Ux, px[10] = gx[6] * Ux, px[11] = xx.near / (xx.far - xx.near), px[12] = gx[8], px[13] = gx[9], px[14] = gx[10], px[15] = 0
    }(xx, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(xx, px, gx) {
    if (this.retire(), !this.terrain.readsMask) return gx();
    const Zx = this.targetsFor(xx),
      Px = hp(px),
      Ux = xx._renderPassDescriptor.depthStencilAttachment;
    this.edge || (Zx.prepass.depthStencilAttachment.view = Ux.view);
    const bx = this.terrain.drawPrepass(Px, Zx.prepass, xx._sceneBG);
    if (0 === bx) return gx();
    if (this.trace(Px, Zx), this.edge) return bx + 1 + gx();
    const {
      depthLoadOp: Fx,
      stencilLoadOp: fx
    } = Ux;
    Ux.depthLoadOp = "load", fx && (Ux.stencilLoadOp = "load");
    try {
      return bx + 1 + gx()
    } finally {
      Ux.depthLoadOp = Fx, Ux.stencilLoadOp = fx
    }
  }
  trace(xx, px) {
    const gx = this.terrain.sunShadowGroup(),
      Zx = xx.beginRenderPass(px.trace);
    this.pipeline && gx && (Zx.setPipeline(this.pipeline), Zx.setBindGroup(0, px.bindGroup), Zx.setBindGroup(1, this.empty), Zx.setBindGroup(2, this.empty), Zx.setBindGroup(3, gx), Zx.draw(3)), Zx.end()
  }
  retire() {
    const xx = this.retired;
    var px;
    xx && (xx.mask.destroy(), xx.normals.destroy(), null === (px = xx.depth) || void 0 === px || px.destroy(), this.retired = null)
  }
  targetsFor(xx) {
    var px, gx;
    const Zx = (null !== (px = xx._config.depth) && void 0 !== px ? px : xx._config.rt)._depthTexture;
    return (null === (gx = this.targets) || void 0 === gx ? void 0 : gx.source) === Zx ? this.targets : this.remake(xx, Zx)
  }
  remake(xx, px) {
    var gx;
    this.retired = this.targets;
    const Zx = [px.width, px.height],
      Px = this.device.createTexture({
        label: "sun-shadow-mask",
        size: Zx,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Ux = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: Zx,
        format: Gz,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      bx = null !== (gx = xx._targetSignature._depthStencilFormat) && void 0 !== gx ? gx : px.format,
      Fx = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: Zx,
        format: bx,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      fx = xx._renderPassDescriptor.depthStencilAttachment,
      zx = bx.includes("stencil"),
      kx = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Ux.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: Fx ? Fx.createView() : fx.view,
          depthClearValue: fx.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...zx ? {
            stencilClearValue: fx.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      sx = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== Fx && void 0 !== Fx ? Fx : px).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Ux.createView()
        }]
      }),
      ax = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: Px.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [Sz(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: px,
      mask: Px,
      maskView: Px.createView(),
      normals: Ux,
      depth: Fx,
      bindGroup: sx,
      prepass: kx,
      trace: ax
    }, this.targets
  }
}

function iz(xx, px, gx) {
  let Zx = null,
    Px = 0;
  for (const Ux of gx) {
    const gx = Ux.renderable.mesh;
    gx && !1 === gx.visible || (Ux.pipeline !== Zx && (xx.setPipeline(Ux.pipeline), Zx = Ux.pipeline), Px += Ux.draw(xx, px))
  }
  return Px
}
const rz = 6e4,
  mz = {
    status: "ok"
  },
  Ez = {
    status: "skipped"
  };
async function jz(xx, px) {
  const {
    isCancelled: gx
  } = xx;
  if (gx()) return {
    status: "Fx"
  };
  const {
    target: Zx
  } = px;
  if (!Zx) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const Px = [],
    Ux = Promise.all(Array.from(new Set(xx.materials), (async gx => {
      Px.push(await async function(xx, px, gx, Zx) {
        const Px = {
          lighting: xx.lighting,
          dirLightCount: Math.min(xx.dirLightCount, 4),
          LN: xx.runtime
        };
        try {
          const Ux = px.material(Zx);
          return Ux && IP(px.programKey(Ux, !1, Px)) ? (await Ux.ready, xx.isCancelled() ? mz : Ux.bindGroupLayout ? await async function(xx, px, gx, Zx) {
            const {
              device: Px
            } = xx;
            let Ux, bx;
            Px.pushErrorScope("validation");
            try {
              Ux = xx.pipelineBuild(px, gx, Zx)
            } finally {
              bx = Px.popErrorScope().catch((() => null))
            }
            const [Fx, fx] = await Promise.all([bx, Ux.built.then((() => null), (xx => null !== xx && void 0 !== xx ? xx : new Error("pipeline failed")))]);
            if (!Fx && !fx) return mz;
            const zx = await Rz(Ux.module),
              kx = zx.length > 0 ? zx.map((xx => `${Ux.name} ${xx.lineNum}:${xx.linePos}: ${xx.message}`)).join("\n") : `${Ux.name}: ${Az(null!==fx&&void 0!==fx?fx:Fx)}`;
            return {
              status: "failed",
              material: px.model.name,
              message: kx
            }
          }(px, Ux, px.programKey(Ux, "none" !== Ux.texture, Px), gx): (console.warn(`Shader pack: skipped the compile check for "${Zx.name}", whose textures failed to load`), Ez)) : mz
        } catch (Ux) {
          return {
            status: "failed",
            material: Zx.name,
            message: Az(Ux)
          }
        }
      }(xx, px, Zx, gx))
    }))),
    bx = function(xx, px) {
      let gx, Zx, Px = !1;
      const Ux = new Promise((Ux => {
        var bx;
        gx = setTimeout((() => {
          Ux("timeout")
        }), null !== (bx = px.timeoutMs) && void 0 !== bx ? bx : rz), Zx = setInterval((() => {
          px.isCancelled() && Ux("Fx")
        }), 50), xx.lost.then((() => {
          Px = !0, Ux("lost")
        }))
      }));
      return {
        signal: Ux,
        lost: () => Px,
        dispose: () => {
          clearTimeout(gx), clearInterval(Zx)
        }
      }
    }(px.device, xx);
  let Fx;
  try {
    Fx = await Promise.race([Ux.then((() => "done")), bx.signal])
  } finally {
    bx.dispose()
  }
  if ("Fx" === Fx || gx()) return {
    status: "Fx"
  };
  const fx = Px.find((xx => "failed" === xx.status));
  return fx && "lost" !== Fx && !bx.lost() && await new Promise((xx => {
    setTimeout(xx, 0)
  })), "lost" === Fx || bx.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : fx ? {
    status: "failed",
    failure: {
      material: fx.material,
      message: fx.message
    }
  } : "timeout" === Fx ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(zx=xx.timeoutMs)&&void 0!==zx?zx:rz)/1e3} s`), {
    status: "skipped"
  }) : Px.some((xx => "skipped" === xx.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var zx
}
async function Rz(xx) {
  if (!xx) return [];
  try {
    return (await xx.getCompilationInfo()).messages.filter((xx => "error" === xx.type))
  } catch {
    return []
  }
}

function Az(xx) {
  var px;
  return null !== (px = null === xx || void 0 === xx ? void 0 : xx.message) && void 0 !== px ? px : String(xx)
}

function xk(xx, px, gx, Zx, Px) {
  IP(px) ? Rz(Zx).then((px => {
    const [Zx] = px;
    kp(xx, "terrain", gx, Px, Zx ? `${Zx.lineNum}:${Zx.linePos} error: ${Zx.message}` : null)
  })) : kp(xx, "terrain", gx, Px)
}
var pk = gx(41060),
  gk = gx(41076),
  Zk = gx(41083),
  Pk = gx(4980);

function Uk(xx, px, gx, Zx, Px) {
  const Ux = Math.hypot(gx[0], gx[1], gx[2]);
  if (!(Ux > 0)) return;
  const bx = [gx[0] / Ux, gx[1] / Ux, gx[2] / Ux],
    Fx = [Math.floor(px[0]), Math.floor(px[1]), Math.floor(px[2])],
    fx = [0, 0, 0],
    zx = [1 / 0, 1 / 0, 1 / 0],
    kx = [1 / 0, 1 / 0, 1 / 0];
  for (let wx = 0; wx < 3; wx++) bx[wx] > 0 ? (fx[wx] = 1, zx[wx] = (Fx[wx] + 1 - px[wx]) / bx[wx], kx[wx] = 1 / bx[wx]) : bx[wx] < 0 && (fx[wx] = -1, zx[wx] = (Fx[wx] - px[wx]) / bx[wx], kx[wx] = -1 / bx[wx]);
  const {
    Is: sx
  } = xx;
  let ax = xx.Zxx(Fx[0], Fx[1], Fx[2]);
  for (;;) {
    const px = zx[0] < zx[1] ? zx[0] < zx[2] ? 0 : 2 : zx[1] < zx[2] ? 1 : 2;
    if (zx[px] > Zx) return;
    const gx = fx[px] > 0 ? Fx[px] + 1 : Fx[px];
    Fx[px] += fx[px], zx[px] += kx[px];
    const Ux = xx.Zxx(Fx[0], Fx[1], Fx[2]),
      bx = Ux !== ax && !(xx.opaque[ax] && xx.opaque[Ux]);
    if (bx) {
      const Zx = [Fx[0], Fx[1], Fx[2]];
      Zx[px] = gx;
      const Ux = Math.floor(Zx[0] / sx),
        bx = Math.floor(Zx[1] / sx),
        fx = Math.floor(Zx[2] / sx);
      !xx.isDrawn(Ux, bx, fx) && xx.hasParts(Ux, bx, fx) && Px.add(`${Ux},${bx},${fx}`)
    }
    if (bx && xx.occluders[Ux]) return;
    ax = Ux
  }
}

function bk(xx, px) {
  return xx.group - px.group || xx.nearest - px.nearest
}
class Fk {
  constructor(xx, px) {
    this.device = xx, this.wq = px, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var xx;
    const px = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.next++;
    if (8 * px >= this.data.length) {
      const xx = new Float32Array(2 * this.data.length);
      xx.set(this.data), this.data = xx, this.words = new Uint32Array(xx.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.wq()
    }
    return px
  }
  release(xx) {
    this.free.push(xx)
  }
  set(xx, px, gx, Zx, Px) {
    const Ux = 8 * xx + TP;
    this.data[Ux] = px, this.data[Ux + 1] = gx, this.data[Ux + 2] = Zx, this.setVisibility(xx, Px)
  }
  setVisibility(xx, px) {
    this.data[8 * xx + CP] = px, this.markDirty(xx, xx)
  }
  setFaces(xx, px, gx) {
    const Zx = 8 * xx;
    this.words[Zx + HP] = px, this.words[Zx + BP] = gx, this.markDirty(xx, xx)
  }
  markDirty(xx, px) {
    this.dirtyMin = Math.min(this.dirtyMin, xx), this.dirtyMax = Math.max(this.dirtyMax, px)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const fk = LP,
  zk = !0;
const kk = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: fk.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  sk = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class ak {
  constructor(xx) {
    this.device = xx, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(vP), this.dirLightUniforms = this.frameUniforms.subarray(cP.dirLights, cP.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Xp.b)(), this.faceGroups = !0, this.visibilityGraph = zk, this.visCull = zk, this.visCheck = !1, this.visCullMinDistance = Zk.e, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Ik, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.LN = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Vz(xx, ((xx, px) => this.recordsGroup(xx, px))), this.slots = new Fk(xx, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = np(xx), this.frameLayout = xx.createBindGroupLayout({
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
    }), this.frameBuffer = xx.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = xx.createSampler({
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
      bind: (xx, px) => this.createBinding(this.opaqueRenderable, px, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (xx, px) => this.createBinding(this.transparentRenderable, px, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(xx, px) {
    this.sceneDepth = new Mz(this.device, this.transparentRenderable, xx, px)
  }
  createFrameBindGroup() {
    let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== xx && void 0 !== xx ? xx : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== px && void 0 !== px ? px : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(xx, px) {
    const gx = null !== px && void 0 !== px ? px : xx;
    let Zx = this.recordsGroups.get(gx);
    return Zx || (Zx = this.createFrameBindGroup(xx, px), this.recordsGroups.set(gx, Zx)), Zx
  }
  setChunkMesh(xx, px, gx) {
    var Zx;
    let Px = this.chunks.get(xx);
    Px ? (this.dropPending(Px), this.remeshOwed.delete(Px)) : (Px = {
      mesh: xx,
      slot: this.slots.allocate(),
      origin: [gx[0], gx[1], gx[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: xx.visibility,
      distance: 0,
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
    }, this.chunks.set(xx, Px), this.writeSlot(Px));
    const Ux = (0, Xz.d)(px),
      bx = {
        material: xx.material ? this.materialFor(xx.material) : null,
        packed: !!px.packedVertices,
        vertexCount: Ux,
        faceCount: Ux / 4,
        faceGroups: null !== (Zx = px.faceGroups) && void 0 !== Zx ? Zx : null
      };
    if (0 === bx.faceCount) return this.geometry.release(Px), void this.setShape(Px, bx);
    const Fx = this.geometry.replace(Px, px, bx.faceCount, Ux, this.lighting);
    if ("tooBig" === Fx) return this.setShape(Px, bx), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Px.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === Fx ? (Px.pendingLosses = 0, this.setShape(Px, bx), this.setFaces(Px)) : this.pending.set(Px, {
      ...bx,
      slot: Px.slot,
      vertices: Fx,
      lit: !1
    }), px.HN && this.setChunkMeshLight(xx, px.HN)
  }
  setChunkMeshLight(xx, px) {
    const gx = this.chunks.get(xx);
    var Zx;
    gx && this.geometry.setLight(null !== (Zx = this.pending.get(gx)) && void 0 !== Zx ? Zx : gx, px)
  }
  setShape(xx, px) {
    xx.material = px.material, xx.packed = px.packed, xx.vertexCount = px.vertexCount, xx.faceCount = px.faceCount;
    const {
      faceGroups: gx
    } = px;
    if (xx.faceGroups = gx, gx) {
      const px = pk.n;
      xx.planePX = gx[px], xx.planeNX = gx[px + 1], xx.planePY = gx[px + 2], xx.planeNY = gx[px + 3], xx.planePZ = gx[px + 4], xx.planeNZ = gx[px + 5]
    }
    this.drawWhole(xx)
  }
  setFaces(xx) {
    xx.packed && this.slots.setFaces(xx.slot, xx.vertices.start + xx.faceCount, xx.faceCount)
  }
  dropPending(xx) {
    const px = this.pending.get(xx);
    px && (this.geometry.release(px), this.pending.delete(xx))
  }
  settlePending(xx, px) {
    const gx = px.vertices,
      {
        page: Zx
      } = gx;
    Zx.lost(gx) ? (this.dropPending(xx), this.remeshOwed.add(xx)) : Zx.draws(gx, this.lighting) ? (xx.pendingLosses = 0, this.geometry.release(xx), this.pending.delete(xx), this.setShape(xx, px), xx.vertices = gx, xx.lit = px.lit, this.setFaces(xx)) : this.lighting && !px.lit && this.geometry.lightFullSky([px], px.vertexCount)
  }
  drawStats() {
    let xx = this.transparent.length;
    for (const px of this.opaqueBatches) xx += px.meshes.length;
    return {
      drawn: xx,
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
  removeChunkMesh(xx) {
    const px = this.chunks.get(xx);
    px && (this.dropPending(px), this.remeshOwed.delete(px), this.geometry.release(px), this.slots.release(px.slot), this.chunks.delete(xx))
  }
  remeshLost(xx, px) {
    this.geometry.release(px), this.remesh(xx, px, px.lostRemeshes++)
  }
  remesh(xx, px, gx) {
    px.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** gx);
    const Zx = xx.ys,
      [Px, Ux, bx] = Zx.jUx(px.origin[0], px.origin[1], px.origin[2]),
      Fx = Zx.Bl.el(Px, Ux, bx);
    Fx && (Fx.Cl = !0, Fx.yl = !0, Zx.Hl(Fx, !1))
  }
  chooseFaceRanges(xx, px, gx) {
    const Zx = this.faceRanges;
    xx.faceMask = gx, xx.rangeCount = (0, gk.p)(px, gx, Zx), xx.first0 = Zx[0], xx.count0 = Zx[1], xx.first1 = Zx[2], xx.count1 = Zx[3]
  }
  drawWhole(xx) {
    xx.faceMask = -1, xx.faceEpoch = -1, xx.rangeCount = 1, xx.first0 = 0, xx.count0 = xx.faceCount
  }
  writeSlot(xx) {
    const [px, gx, Zx] = this.originOffset;
    this.slots.set(xx.slot, xx.origin[0] - px, xx.origin[1] - gx, xx.origin[2] - Zx, xx.visibility)
  }
  materialFor(xx) {
    const px = this.materials.get(xx);
    if (px) return px;
    const gx = Dz(xx);
    if (!gx) return this.warnOnce(`material:${xx.name}`, `Lite terrain cannot draw material "${xx.name}"; its chunks are skipped.`), null;
    const {
      model: Zx,
      atlas: Px,
      texture: Ux,
      animated: bx,
      uniformData: Fx
    } = gx, fx = {
      id: this.materials.size,
      model: Zx,
      texture: Ux,
      animated: bx,
      uniformData: Fx,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${xx.name}`,
        size: Fx.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: gx.liquid,
      customRenderMat: gx.customRenderMat,
      atlasCount: 0,
      Dpx: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(xx, fx), this.device.queue.writeBuffer(fx.uniformBuffer, 0, Fx), fx.ready = this.createMaterialBindGroup(fx, Px).catch((px => {
      console.error(`Lite terrain failed to load the textures of material "${xx.name}"`, px)
    })), fx
  }
  materialLayout(xx) {
    const px = function(xx) {
        const px = ["uniforms"];
        if ("atlas" === xx.texture) {
          xx.animated && px.push("animData"), px.push("sampler");
          for (let gx = 0; gx < xx.atlasCount; gx++) px.push("textureArray")
        } else "single" === xx.texture && px.push("sampler", "texture");
        return px
      }(xx),
      gx = px.join(",");
    let Zx = this.materialLayouts.get(gx);
    if (!Zx) {
      const xx = GPUShaderStage.FRAGMENT;
      Zx = this.device.createBindGroupLayout({
        label: `terrain-material-${gx}`,
        entries: px.map(((px, gx) => {
          switch (px) {
            case "uniforms":
              return {
                binding: gx, visibility: GPUShaderStage.VERTEX | xx, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: gx, visibility: GPUShaderStage.VERTEX | xx, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: gx, visibility: xx, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: gx, visibility: xx, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: gx, visibility: xx, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(gx, Zx)
    }
    return Zx
  }
  async createMaterialBindGroup(xx, px) {
    const gx = [{
      buffer: xx.uniformBuffer
    }];
    if (px) {
      const Zx = await pp(this.device, px.sources);
      xx.atlasCount = Zx.length, xx.Dpx = Zx[0].layerWidth, xx.atlasLayers = Zx[0].layers, px.animDataPerTex && gx.push({
        buffer: rx(this.device, Float32Array.from(px.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), gx.push(this.sampler);
      for (const xx of Zx) gx.push(xx.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === xx.texture) {
      const {
        url: px
      } = xx.model.diffuseTexture.source, {
        pixels: Zx,
        width: Px,
        height: Ux
      } = await xp(px);
      gx.push(this.sampler), gx.push(Ex(this.device, Zx, Px, Ux, 1, `terrain-${px}`).createView({
        dimension: "2d"
      }))
    }
    const Zx = this.materialLayout(this.programKey(xx, !1));
    xx.bindGroupLayout = Zx, xx.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${xx.model.name}`,
      layout: Zx,
      entries: gx.map(((xx, px) => ({
        binding: px,
        resource: xx
      })))
    })
  }
  programKey(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const Zx = gx ? gx.lighting : this.lighting,
      Px = gx ? gx.LN : this.LN,
      Ux = {
        texture: xx.texture,
        atlasCount: xx.atlasCount,
        Dpx: xx.Dpx,
        atlasLayers: xx.atlasLayers,
        animated: xx.animated,
        alphaTest: xx.model.transparencyMode === Lx.r.alphaTest,
        lighting: Zx,
        dirLightCount: gx ? gx.dirLightCount : this.dirLightCount,
        packed: px
      };
    if (!Px) return Ux;
    const bx = this.shaderPackFields(xx, Px),
      Fx = "atlas" === xx.texture && xx.model.transparencyMode === Lx.r.opaque && kP(bx.packVariant);
    return {
      ...Ux,
      ...bx,
      alphaTest: Ux.alphaTest || Fx
    }
  }
  shaderPackFields(xx, px) {
    const gx = this.packVariant(xx, px);
    return void 0 === gx ? fP : {
      packVariant: gx,
      liquid: xx.liquid
    }
  }
  packVariant(xx, px) {
    return xx.customRenderMat ? void 0 : function(xx, px) {
      const gx = xx ? xx.defineFor(px ? "liquid" : "terrain") : 0;
      return 0 === gx ? void 0 : gx
    }(px, xx.liquid)
  }
  isBlended(xx) {
    return xx.model.transparencyMode === Lx.r.alphaBlend
  }
  shaderModule(xx, px) {
    let gx = this.modules.get(xx);
    return gx || (gx = this.device.createShaderModule({
      label: px,
      code: xx
    }), this.modules.set(xx, gx)), gx
  }
  pipelineFor(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!xx.bindGroupLayout) return null;
    if (!Zx) return this.pipelineOf(xx, px, gx);
    const Px = this.pipelineIdNow(xx, px, !0, gx),
      Ux = this.pipelines.get(Px);
    if (Ux) return Ux;
    const bx = this.pipelineOf(xx, px, gx);
    return bx && void 0 === Ux && this.startPipeline(Px, xx, {
      ...this.programKey(xx, px),
      resting: Zx
    }, gx), bx
  }
  pipelineOf(xx, px, gx) {
    const Zx = this.pipelineIdNow(xx, px, !1, gx),
      Px = this.pipelines.get(Zx);
    return void 0 !== Px ? Px : (this.startPipeline(Zx, xx, this.programKey(xx, px), gx), null)
  }
  pipelineIdNow(xx, px, gx, Zx) {
    const {
      lighting: Px,
      dirLightCount: Ux
    } = this, {
      transparencyMode: bx,
      backFaceCulling: Fx
    } = xx.model, fx = this.packVariant(xx, this.LN), zx = (px ? 2 : 0) + (gx ? 1 : 0), kx = xx.pipelineIds[zx];
    if (null !== kx && kx.lighting === Px && kx.dirLightCount === Ux && kx.packVariant === fx && kx.transparencyMode === bx && kx.cull === Fx && kx.atlasCount === xx.atlasCount && kx.Dpx === xx.Dpx && kx.atlasLayers === xx.atlasLayers && kx.colorFormat === Zx._colorFormat && kx.depthStencilFormat === Zx._depthStencilFormat && kx.sampleCount === Zx._sampleCount) return kx.id;
    const sx = this.programKey(xx, px),
      ax = this.pipelineId(xx, gx ? {
        ...sx,
        resting: gx
      } : sx, Zx);
    return xx.pipelineIds[zx] = {
      id: ax,
      lighting: Px,
      dirLightCount: Ux,
      packVariant: fx,
      transparencyMode: bx,
      cull: Fx,
      atlasCount: xx.atlasCount,
      Dpx: xx.Dpx,
      atlasLayers: xx.atlasLayers,
      colorFormat: Zx._colorFormat,
      depthStencilFormat: Zx._depthStencilFormat,
      sampleCount: Zx._sampleCount
    }, ax
  }
  pipelineId(xx, px, gx) {
    return wk(px, this.isBlended(xx), xx.model.backFaceCulling, gx)
  }
  pipelineBuild(xx, px, gx) {
    var Zx;
    const Px = this.pipelineId(xx, px, gx);
    return null !== (Zx = this.builds.get(Px)) && void 0 !== Zx ? Zx : this.startPipeline(Px, xx, px, gx)
  }
  startPipeline(xx, px, gx, Zx) {
    var Px;
    this.pipelines.set(xx, null);
    const Ux = QP(gx),
      bx = this.isBlended(px),
      Fx = this.shadowMask && Zx._depthStencilFormat ? function(xx, px, gx, Zx) {
        if (void 0 === xx.packVariant || xx.liquid || px) return "none";
        const Px = (0, Jp.e)(xx.packVariant);
        return null === Px || void 0 === Px || !Px.sunShadow || !tZ(Px, gx) || Px.discards || xx.alphaTest && kP(xx.packVariant) ? "none" : Zx ? "edge" : "plain"
      }(gx, bx, !!this.sunShadow, Zx._sampleCount > 1) : "none";
    let fx;
    try {
      fx = KP(gx, !!this.sunShadow, Fx)
    } catch (Ix) {
      if (!IP(gx)) throw Ix;
      return this.failedPackBuild(xx, gx, Ux, Ix)
    }
    const zx = this.shaderModule(fx, Ux),
      kx = [];
    gx.packed || (kx.push(function(xx, px) {
      const gx = [{
        shaderLocation: fk.position,
        offset: Cg.g.Gp,
        format: "float32x3"
      }, {
        shaderLocation: fk.normal,
        offset: Cg.g.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: fk.color,
        offset: Cg.g.colorOffset,
        format: "unorm8x4"
      }];
      return xx && gx.push({
        shaderLocation: fk.uv,
        offset: Cg.g.uvOffset,
        format: "float32x2"
      }), px && gx.push({
        shaderLocation: fk.blockFlagWords,
        offset: Cg.g.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: Cg.g.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: gx
      }
    }("none" !== gx.texture, IP(gx))), gx.lighting && kx.push(kk));
    const sx = px.model.backFaceCulling,
      ax = {
        label: Ux,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, px.bindGroupLayout, ...DF(this.device, gx, !!this.sunShadow, "none" !== Fx)]
        }),
        vertex: {
          module: zx,
          entryPoint: "mainVertex",
          buffers: kx
        },
        fragment: vp({
          module: zx,
          entryPoint: "mainFragment"
        }, Zx, bx ? sk : null),
        depthStencil: Zx._depthStencilFormat ? {
          format: Zx._depthStencilFormat,
          depthCompare: null !== (Px = Zx._depthCompare) && void 0 !== Px ? Px : op,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: Zx._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: sx ? "back" : "none"
        }
      },
      wx = gx.resting ? 0 : 1;
    this.compiling += wx;
    const Nx = "none" === Fx ? this.device.createRenderPipelineAsync(ax) : this.startMaskPipelines(zx, ax, "edge" === Fx);
    Nx.then((px => {
      this.compiling -= wx, this.pipelines.set(xx, px)
    }), (xx => {
      this.compiling -= wx, console.error(`Lite terrain pipeline ${Ux} failed`, xx), xk(this.device, gx, Ux, zx, xx)
    }));
    const lx = {
      name: Ux,
      module: zx,
      built: Nx
    };
    return this.builds.set(xx, lx), lx
  }
  startMaskPipelines(xx, px, gx) {
    const Zx = px.depthStencil,
      Px = this.device.createRenderPipelineAsync(gx ? px : {
        ...px,
        depthStencil: {
          ...Zx,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Ux = this.device.createRenderPipelineAsync({
        ...px,
        label: `${px.label}-prepass`,
        fragment: {
          module: xx,
          entryPoint: "prepassFragment",
          targets: [{
            format: Gz
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([Px, Ux]).then((xx => {
      let [px, gx] = xx;
      return this.prepassOf.set(px, gx), this.maskPipelines++, px
    }))
  }
  failedPackBuild(xx, px, gx, Zx) {
    console.error(`Lite terrain pipeline ${gx} failed`, Zx), xk(this.device, px, gx, null, Zx);
    const Px = Promise.reject(Zx);
    Px.catch((() => {}));
    const Ux = {
      name: gx,
      module: null,
      built: Px
    };
    return this.builds.set(xx, Ux), Ux
  }
  checkShaderPack(xx) {
    return jz(xx, {
      device: this.device,
      target: this.target,
      material: xx => this.materialFor(xx),
      programKey: (xx, px, gx) => this.programKey(xx, px, gx),
      pipelineBuild: (xx, px, gx) => this.pipelineBuild(xx, px, gx)
    })
  }
  createBinding(xx, px, gx) {
    return this.target = px, {
      renderable: xx,
      pipeline: Hp(this.device, px),
      draw: xx => {
        this.geometry.setDrawing(!0);
        try {
          return gx ? this.drawTransparent(xx, px) : this.drawOpaque(xx, px)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(xx, px) {
    var gx, Zx, Px, Ux;
    const {
      Va: bx
    } = xx;
    this.lighting = xx.il;
    const Fx = (0, Iz.G)(px);
    this.dirLightCount = Math.min(Fx, 4), this.LN = null !== (gx = bx.LN) && void 0 !== gx ? gx : null, Fx > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(xx, px), this.animateMaterials(px.animTick);
    const fx = bx.Pw,
      zx = fx[0] !== this.originOffset[0] || fx[1] !== this.originOffset[1] || fx[2] !== this.originOffset[2];
    zx && (this.originOffset[0] = fx[0], this.originOffset[1] = fx[1], this.originOffset[2] = fx[2]);
    const kx = px.eye;
    this.eye[0] = kx[0], this.eye[1] = kx[1], this.eye[2] = kx[2], this.writeShaderPackInputs();
    const sx = px.projectionMatrix,
      ax = 0 === sx[15];
    let wx = 0;
    (zx || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: Nx
    } = this;
    Bp(this.transparentRenderable._worldCenter, px, Tp), this.resetBatches(ax), this.transparent.length = 0, this.unlit.length = 0;
    const lx = bx.ys.cs,
      Ix = lx / 2 * Math.sqrt(3);
    let cx = 0;
    const vx = !!this.LN && zP(this.LN.defineFor("liquid"));
    let dx = !1;
    const Yx = null !== (Zx = null === (Px = bx.YH) || void 0 === Px ? void 0 : Px.visibility) && void 0 !== Zx ? Zx : null,
      qx = this.visCull && ax && 0 === this.compiling && null !== Yx && bx.ys.gzx[0] >= this.visCullMinDistance ? this.target : null,
      hx = this.visPassable,
      nx = this.visCandidates,
      ox = this.visCandidateBatches;
    hx.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let Lx = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let Tx = 0;
    const Cx = (xx, gx) => {
      if (!gx) return this.transparent.push(xx), void(Tx += 2 * xx.faceCount);
      if (null !== xx.faceGroups && gx.faceCull) {
        if (0 === wx && (wx = (0, gk.b)(sx, px.renderWidth, px.renderHeight), wx !== this.faceFocalPx && (this.faceFocalPx = wx, Nx = ++this.faceEpoch)), xx.faceEpoch !== Nx) {
          xx.faceEpoch = Nx;
          const px = Math.sqrt(xx.distance) + Ix,
            gx = (0, gk.i)(xx.planePX, xx.planeNX, xx.planePY, xx.planeNY, xx.planePZ, xx.planeNZ, this.eye[0] - (xx.origin[0] - this.originOffset[0]), this.eye[1] - (xx.origin[1] - this.originOffset[1]), this.eye[2] - (xx.origin[2] - this.originOffset[2]), (0, gk.f)(px, wx));
          gx !== xx.faceMask && this.chooseFaceRanges(xx, xx.faceGroups, gx)
        }
        if (0 === xx.rangeCount) return
      } else - 1 !== xx.faceMask && this.drawWhole(xx);
      gx.meshes.push(xx), Tx += 2 * ((xx.rangeCount > 0 ? xx.count0 : 0) + (xx.rangeCount > 1 ? xx.count1 : 0))
    };
    for (const [Bx, ex] of this.pending) this.settlePending(Bx, ex);
    for (const Bx of this.remeshOwed) performance.now() >= Bx.lostRetryAt && (this.remeshOwed.delete(Bx), this.remesh(bx, Bx, Bx.pendingLosses++));
    for (const Bx of this.chunks.values()) {
      zx && this.writeSlot(Bx);
      const xx = Bx.mesh.visibility;
      xx !== Bx.visibility && (Bx.visibility = xx, this.slots.setVisibility(Bx.slot, xx));
      const {
        material: gx
      } = Bx;
      this.geometry.lost(Bx) && performance.now() >= Bx.lostRetryAt && this.remeshLost(bx, Bx);
      const Zx = !(null === gx || void 0 === gx || !gx.bindGroup) && this.geometry.backed(Bx),
        Px = Zx && this.lighting && !Bx.vertices.page.twin;
      if (qx && (Number.isNaN(Bx.key) && (Bx.ci = Math.floor(Bx.origin[0] / lx), Bx.cj = Math.floor(Bx.origin[1] / lx), Bx.ck = Math.floor(Bx.origin[2] / lx), Bx.key = (0, Pk.m)(Bx.ci, Bx.cj, Bx.ck)), (!Zx || xx < 1 || Px || !this.batchDraws(gx, Bx.packed, qx)) && this.visSeeThrough(Bx, qx) && hx.add(Bx.key)), !Zx) continue;
      Px || (Bx.lostRemeshes = 0);
      const Ux = Bx.origin[0] - this.originOffset[0],
        Fx = Bx.origin[1] - this.originOffset[1],
        fx = Bx.origin[2] - this.originOffset[2];
      if (!(0, vz.d)(px.frustum, Ux, Fx, fx, lx)) continue;
      const kx = Ux + lx / 2 - this.eye[0],
        sx = Fx + lx / 2 - this.eye[1],
        wx = fx + lx / 2 - this.eye[2];
      if (Bx.distance = kx * kx + sx * sx + wx * wx, this.lighting && !Bx.lit && (cx = Math.max(cx, Bx.vertexCount), this.unlit.push(Bx)), Px) continue;
      const Nx = this.isBlended(gx) ? null : this.batchFor(gx, Bx.packed, Bx.vertices.page, 1 === xx, ax);
      qx ? (nx[Lx] = Bx, ox[Lx++] = Nx) : Cx(Bx, Nx)
    }
    const Hx = qx ? this.sweepVisibility(xx, px, Yx) : null;
    null === (Ux = (0, RF.A)(bx)) || void 0 === Ux || Ux.update(px.frustum, this.originOffset, lx, Hx);
    for (let Bx = 0; Bx < Lx; Bx++) {
      const xx = nx[Bx];
      !Hx || Hx.isDrawn(xx.ci, xx.cj, xx.ck) ? Cx(xx, ox[Bx]) : (this.visCulledParts++, this.visCulledTriangles += 2 * xx.faceCount)
    }
    for (const Bx of this.transparent) dx ||= vx && Bx.material.liquid && !Bx.material.customRenderMat;
    this.submittedTriangles = Tx, Hx && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(xx, px, Hx)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(dx) : dx && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && cx > 0 && this.geometry.lightFullSky(this.unlit, cx);
    for (const Bx of this.opaqueBatches) this.chunkSorter.sort(Bx.meshes, 1) || Bx.meshes.sort(Nk);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(lk)
  }
  sweepVisibility(xx, px, gx) {
    const {
      ys: Zx
    } = xx.Va, Px = Zx.cs, Ux = this.visPassable, bx = this.eye[0] + this.originOffset[0], Fx = this.eye[1] + this.originOffset[1], fx = this.eye[2] + this.originOffset[2];
    if (!gx.eyeClear(bx, Fx, fx, px.near, px.projectionMatrix, Zx)) return null;
    const [zx, kx] = Zx.gzx, sx = gx.update(bx, Fx, fx, Px, zx, kx, Ux);
    return this.visSweeps = gx.sweeps, sx ? gx : null
  }
  visSeeThrough(xx, px) {
    const {
      material: gx
    } = xx;
    return (!gx || !this.isBlended(gx)) && (xx.mesh.visibility < 1 || !(null !== gx && void 0 !== gx && gx.bindGroup) || xx.faceCount > 0 && (!this.geometry.backed(xx) || this.lighting && !xx.vertices.page.twin) || !this.batchDraws(gx, xx.packed, px))
  }
  batchDraws(xx, px, gx) {
    var Zx;
    const Px = px ? 2 : 0;
    if (xx === this.visDrawsMaterial && function(xx, px) {
        return 0 !== (xx & 1 << px)
      }(this.visDrawsBits, Px)) return 0 !== (this.visDrawsBits & 2 << Px);
    let Ux = null !== (Zx = this.visBatchDraws.get(xx)) && void 0 !== Zx ? Zx : 0;
    if (!(Ux & 1 << Px)) {
      Ux |= 1 << Px | (!!xx.bindGroupLayout && this.canDraw(xx, px) && !!this.pipelines.get(this.pipelineIdNow(xx, px, !1, gx)) ? 2 << Px : 0), this.visBatchDraws.set(xx, Ux)
    }
    return this.visDrawsMaterial = xx, this.visDrawsBits = Ux, 0 !== (Ux & 2 << Px)
  }
  runVisCheck(xx, px, gx) {
    const {
      Va: Zx
    } = xx, {
      ys: Px
    } = Zx, Ux = Px.cs, bx = new Set;
    for (const wx of this.chunks.values()) bx.add(wx.key);
    const Fx = Bb.Matrix.FromArray(px.viewProjectionMatrix).invert(),
      [fx, zx, kx] = this.originOffset,
      sx = new Bb.rN,
      ax = function(xx, px, gx, Zx) {
        const Px = new Set;
        for (let Ux = 0; Ux < 27; Ux++)
          for (let bx = 0; bx < 48; bx++) {
            const Fx = gx((bx + .5) / 48 * 2 - 1, (Ux + .5) / 27 * 2 - 1);
            Uk(xx, px, [Fx[0] - px[0], Fx[1] - px[1], Fx[2] - px[2]], Zx, Px)
          }
        return Px
      }({
        Zxx: (xx, px, gx) => Px.Zxx(xx, px, gx),
        occluders: gx.occluders,
        opaque: gx.opaque,
        Is: Ux,
        isDrawn: (xx, px, Zx) => gx.isDrawn(xx, px, Zx),
        hasParts: (xx, px, gx) => bx.has((0, Pk.m)(xx, px, gx))
      }, [this.eye[0] + fx, this.eye[1] + zx, this.eye[2] + kx], ((xx, px) => (Bb.rN.TransformCoordinatesFromFloatsToRef(xx, px, .5, Fx, sx), [sx.x + fx, sx.y + zx, sx.z + kx])), (Px.gzx[0] + 1) * Ux);
    this.visViolations = ax.size;
    for (const wx of ax) this.warnOnce(`vis:${wx}`, `Lite terrain cave culling skipped chunk ${wx}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const xx = this.LN;
    !xx || 0 === xx.defineFor("terrain") && 0 === xx.defineFor("liquid") || (this.shaderPackInputs ??= new JF(this.device, xx.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(xx, this.eye, this.lighting))
  }
  bindShaderPackInputs(xx, px, gx) {
    var Zx, Px, Ux, bx;
    let Fx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const fx = this.packVariant(px, gx);
    if (void 0 === fx) return;
    this.shaderPackInputs || (this.shaderPackInputs = new JF(this.device, gx.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(gx, this.eye, this.lighting));
    const zx = zP(fx) ? null !== (Zx = null === (Px = this.sceneDepth) || void 0 === Px ? void 0 : Px.view) && void 0 !== Zx ? Zx : this.standIn() : null,
      kx = Fx ? null !== (Ux = null === (bx = this.shadowMask) || void 0 === bx ? void 0 : bx.view) && void 0 !== Ux ? Ux : this.standIn() : null;
    this.shaderPackInputs.bind(xx, zx, BF(fx, !!this.sunShadow), kx, eF(fx), XF(fx), yF(fx))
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
    var xx, px;
    return null !== (xx = null === (px = this.shaderPackInputs) || void 0 === px ? void 0 : px.bindGroupFor(null, !0)) && void 0 !== xx ? xx : null
  }
  resetBatches(xx) {
    const px = this.opaqueBatches;
    let gx = 0;
    for (const Zx of px) Zx.meshes.length > 0 && (Zx.meshes.length = 0, Zx.faceCull = this.batchFaceCull(Zx.material, xx), px[gx++] = Zx);
    px.length = gx
  }
  orderBatches() {
    const xx = this.opaqueBatches;
    for (let px = 0; px < xx.length; px++) {
      const gx = xx[px];
      gx.group = px;
      for (let Zx = 0; Zx < px; Zx++) {
        const px = xx[Zx];
        if (px.material === gx.material && px.packed === gx.packed) {
          gx.group = px.group;
          break
        }
      }
      gx.nearest = gx.meshes.length > 0 ? gx.meshes[0].distance : 1 / 0
    }
    xx.sort(bk)
  }
  batchFor(xx, px, gx, Zx, Px) {
    for (const bx of this.opaqueBatches)
      if (bx.material === xx && bx.packed === px && bx.page === gx && bx.resting === Zx) return bx;
    const Ux = {
      material: xx,
      packed: px,
      page: gx,
      resting: Zx,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(xx, Px)
    };
    return this.opaqueBatches.push(Ux), Ux
  }
  batchFaceCull(xx, px) {
    return !(!px || !(0, pk.s)(xx.model)) && (!this.LN || ! function(xx) {
      var px;
      return !(null === (px = (0, Jp.e)(xx)) || void 0 === px || !px.movesVertices)
    }(this.packVariant(xx, this.LN)))
  }
  writeFrameUniforms(xx, px) {
    const gx = this.frameUniforms,
      Zx = cP;
    if ((0, Iz.H)(xx, gx), gx[Zx.fogInfos] = px.fogEnabled ? px.fogMode : 0, gx[Zx.fogInfos + 1] = px.fogStart, gx[Zx.fogInfos + 2] = px.fogEnd, gx[Zx.fogInfos + 3] = px.fogDensity, gx.set(px.fogColour, Zx.fogColour), gx[Zx.outputHeight] = px.renderHeight, gx.set(px.ambientColour, Zx.sceneAmbient), (0, Iz.B)(px, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const px = (0, Xz.e)(xx.wl, xx.VN, xx.MN);
      for (let xx = 0; xx < 4; xx++) gx[Zx.aoLevels + xx] = px[xx] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, gx)
  }
  animateMaterials(xx) {
    const px = dP.anim;
    for (const gx of this.materials.values()) gx.animated && (gx.uniformData[px] = xx, this.device.queue.writeBuffer(gx.uniformBuffer, 4 * px, gx.uniformData, px, 1))
  }
  canDraw(xx, px) {
    return !("atlas" === xx.texture && !px) || (this.warnOnce(`stride:${xx.id}`, `Lite terrain: material "${xx.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(xx, px) {
    let gx = 0;
    xx.setBindGroup(1, this.frameBindGroup);
    for (const Zx of this.opaqueBatches) {
      if (!Zx.meshes.length || !this.canDraw(Zx.material, Zx.packed)) continue;
      const Px = this.pipelineFor(Zx.material, Zx.packed, px, Zx.resting);
      Px && (xx.setPipeline(Px), xx.setBindGroup(2, Zx.material.bindGroup), this.LN && this.bindShaderPackInputs(xx, Zx.material, this.LN, this.prepassOf.has(Px)), gx += this.drawBatch(xx, Zx))
    }
    return gx
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(xx, px, gx) {
    const Zx = this.target,
      Px = this.LN;
    if (!Zx || !Px || 0 === this.maskPipelines) return 0;
    let Ux = 0,
      bx = null;
    this.geometry.setDrawing(!0);
    try {
      for (const Fx of this.opaqueBatches) {
        if (!Fx.meshes.length || !this.canDraw(Fx.material, Fx.packed)) continue;
        const fx = this.pipelineFor(Fx.material, Fx.packed, Zx, Fx.resting),
          zx = fx && this.prepassOf.get(fx);
        zx && (bx || (bx = xx.beginRenderPass(px), bx.setBindGroup(0, gx), bx.setBindGroup(1, this.frameBindGroup)), bx.setPipeline(zx), bx.setBindGroup(2, Fx.material.bindGroup), this.bindShaderPackInputs(bx, Fx.material, Px, !0), Ux += this.drawBatch(bx, Fx))
      }
    } finally {
      var Fx;
      null === (Fx = bx) || void 0 === Fx || Fx.end(), this.geometry.setDrawing(!1)
    }
    return Ux
  }
  drawBatch(xx, px) {
    let gx = 0;
    for (const Zx of px.meshes) {
      const {
        rangeCount: px
      } = Zx;
      px > 0 && (gx += this.geometry.draw(xx, Zx, this.lighting, Zx.first0, Zx.count0), px > 1 && (gx += this.geometry.draw(xx, Zx, this.lighting, Zx.first1, Zx.count1)))
    }
    return gx
  }
  drawTransparent(xx, px) {
    let gx = 0,
      Zx = null,
      Px = null;
    xx.setBindGroup(1, this.frameBindGroup);
    for (const Ux of this.transparent) {
      const bx = Ux.material;
      if (!this.canDraw(bx, Ux.packed)) continue;
      const Fx = this.pipelineFor(bx, Ux.packed, px);
      Fx && (Fx !== Zx && (xx.setPipeline(Fx), Zx = Fx, this.LN && this.bindShaderPackInputs(xx, bx, this.LN)), bx !== Px && (xx.setBindGroup(2, bx.bindGroup), Px = bx), gx += this.geometry.draw(xx, Ux, this.lighting))
    }
    return gx
  }
}

function wk(xx, px, gx, Zx) {
  return `${QP(xx)}|${xx.atlasLayers}|${xx.Dpx}|${px}|${gx}|${Zx._colorFormat}|${Zx._depthStencilFormat}|${Zx._sampleCount}`
}

function Nk(xx, px) {
  return xx.distance - px.distance
}

function lk(xx, px) {
  return px.distance - xx.distance
}
class Ik {
  constructor() {
    this.left = []
  }
  sort(xx, px) {
    for (let gx = 0; gx < xx.length; gx++) {
      const px = xx[gx].distance;
      if (px - px !== 0) return !1
    }
    return this.sortRange(xx, 0, xx.length, px), !0
  }
  sortRange(xx, px, gx, Zx) {
    if (gx - px <= 16) {
      for (let Px = px + 1; Px < gx; Px++) {
        const gx = xx[Px],
          Ux = Zx * gx.distance;
        let bx = Px - 1;
        for (; bx >= px && Zx * xx[bx].distance > Ux; bx--) xx[bx + 1] = xx[bx];
        xx[bx + 1] = gx
      }
      return
    }
    const Px = px + gx >>> 1;
    if (this.sortRange(xx, px, Px, Zx), this.sortRange(xx, Px, gx, Zx), Zx * xx[Px - 1].distance <= Zx * xx[Px].distance) return;
    const {
      left: Ux
    } = this, bx = Px - px;
    for (let kx = 0; kx < bx; kx++) Ux[kx] = xx[px + kx];
    let Fx = 0,
      fx = Px,
      zx = px;
    for (; Fx < bx && fx < gx;) xx[zx++] = Zx * xx[fx].distance < Zx * Ux[Fx].distance ? xx[fx++] : Ux[Fx++];
    for (; Fx < bx;) xx[zx++] = Ux[Fx++]
  }
}
const ck = Math.ceil(102);

function vk(xx, px, gx, Zx) {
  let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : px;
  const Ux = Math.min(px, gx),
    bx = new Uint32Array(pZ(Zx));
  for (let Fx = 0; Fx < Zx; Fx++) {
    const px = Math.floor(Fx * Ux / Zx),
      gx = Math.max(px + 1, Math.floor((Fx + 1) * Ux / Zx));
    for (let fx = 0; fx < Zx; fx++) {
      const zx = Math.floor(fx * Ux / Zx),
        kx = Math.max(zx + 1, Math.floor((fx + 1) * Ux / Zx));
      let sx = 0;
      for (let Zx = px; Zx < gx; Zx++)
        for (let px = zx; px < kx; px++) xx[Zx * Px + px] >= ck && sx++;
      if (2 * sx >= (gx - px) * (kx - zx)) {
        const xx = fx + Zx * Fx;
        bx[xx >>> 5] |= 1 << (31 & xx)
      }
    }
  }
  return bx
}

function dk(xx) {
  return Math.max(1, Math.min(16, xx))
}
class Yk {
  constructor(xx, px) {
    let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = xx, this.loadTexture = px, this.warn = gx, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(xx, px) {
    return (xx.x_ !== this.builtVersion || this.blockCaster.length !== px) && (this.build(xx, px), !0)
  }
  build(xx, px) {
    this.builtVersion = xx.x_;
    const gx = new Uint16Array(px),
      Zx = new Map;
    for (let Px = 1; Px < px; Px++) {
      const px = this.classify(xx, Px, Zx);
      if (null === px || px === Eg) {
        gx[Px] = null === px ? 0 : Eg;
        continue
      }
      let Ux = this.byKey.get(px.key);
      void 0 === Ux && (Ux = this.allocate(px), this.byKey.set(px.key, Ux)), gx[Px] = Ux
    }
    this.blockCaster = gx, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(xx, px) {
    const gx = xx.Epx[px];
    if ("function" !== typeof gx) return gx;
    try {
      return gx()
    } catch (Zx) {
      return this.warnOnce(`Sun shadows: no caster option for block ${px}: ${Zx instanceof Error?Zx.message:String(Zx)}`), null
    }
  }
  classify(xx, px, gx) {
    const Zx = this.option(xx, px);
    if ("none" === Zx) return null;
    if (Zx && Zx.planes.length > 0) {
      const xx = Zx.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(xx)}`,
        planes: xx
      }
    }
    if (xx.Ow[px]) return null;
    const Px = xx.Vw[px] ? xx.U_(px) : null;
    if (Px && Px.length >= 6) {
      const xx = function(xx) {
        const px = new Uint32Array(16);
        for (let gx = 0; gx + 6 <= xx.length; gx += 6) {
          const Zx = [0, 1, 2].map((px => Math.max(0, Math.ceil(8 * xx[gx + px] - .5)))),
            Px = [0, 1, 2].map((px => Math.min(7, Math.floor(8 * xx[gx + px + 3] - .5))));
          for (let xx = Zx[2]; xx <= Px[2]; xx++)
            for (let gx = Zx[1]; gx <= Px[1]; gx++)
              for (let Ux = Zx[0]; Ux <= Px[0]; Ux++) {
                const Zx = Ux + 8 * (gx + 8 * xx);
                px[Zx >>> 5] |= 1 << (31 & Zx)
              }
        }
        return px
      }(Px);
      return function(xx) {
        return xx.every((xx => 4294967295 === xx))
      }(xx) ? Eg : xx.every((xx => 0 === xx)) ? null : {
        kind: "shape",
        key: `shape:${xx.join(",")}`,
        mask: xx
      }
    }
    if (xx.lD[px] || !xx.Nl[px]) return null;
    const Ux = [0, 1, 2, 3, 4, 5].map((Zx => {
      const Px = xx.ll[6 * px + Zx];
      let Ux = gx.get(Px);
      return void 0 === Ux && (Ux = function(xx) {
        if (!xx || xx.Ll) return null;
        const {
          Xpx: px,
          Dpx: gx,
          epx: Zx
        } = xx;
        if (!px || !gx || !(gx > 0) || void 0 === Zx || !(Zx >= 0)) return null;
        const Px = px[0],
          Ux = gx * gx * 4;
        if (!Px || Px.byteLength < Ux) return null;
        const bx = Math.floor(Px.byteLength / Ux),
          Fx = px[Math.floor(Zx / bx)];
        if (!Fx) return null;
        const fx = new Uint8Array(Fx.buffer, Fx.byteOffset, Fx.byteLength),
          zx = Zx % bx * Ux;
        if (zx + Ux > fx.length) return null;
        const kx = new Uint8Array(gx * gx);
        let sx = !1;
        for (let ax = 0; ax < kx.length; ax++) kx[ax] = fx[zx + 4 * ax + 3], sx ||= kx[ax] < ck;
        return sx ? {
          alpha: kx,
          width: gx
        } : null
      }(xx.ol(Px)), gx.set(Px, Ux)), Ux
    }));
    if (Ux.every((xx => null === xx))) return Eg;
    const bx = dk(Math.max(...Ux.map((xx => {
        var px;
        return null !== (px = null === xx || void 0 === xx ? void 0 : xx.width) && void 0 !== px ? px : 1
      })))),
      Fx = new Uint32Array(pZ(bx)).fill(4294967295),
      fx = Ux.map((xx => null === xx ? Fx : vk(xx.alpha, xx.width, xx.width, bx)));
    return {
      kind: "cutout",
      key: `cutout:${bx}:${fx.map((xx=>xx.join(","))).join("|")}`,
      size: bx,
      faces: fx
    }
  }
  allocate(xx) {
    if (this.nextCaster >= gZ) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const px = this.nextCaster++;
    if (this.writeCaster(px, jg, 0, 0, 0), "shape" === xx.kind) {
      const gx = this.allocateMask(xx.mask.length);
      gx >= 0 && (this.sink(gx, xx.mask), this.writeCaster(px, Rg, gx, 0, 8))
    } else if ("cutout" === xx.kind) {
      const gx = pZ(xx.size),
        Zx = this.allocateMask(6 * gx);
      if (Zx >= 0) {
        const Px = new Uint32Array(6 * gx);
        xx.faces.forEach(((xx, px) => {
          Px.set(xx, px * gx)
        })), this.sink(Zx, Px), this.writeCaster(px, xZ, Zx, 0, xx.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(px, xx.planes).finally((() => {
      this.planesLoading--
    })));
    return px
  }
  async loadPlanes(xx, px) {
    const gx = await Promise.all(px.map((xx => this.texture(xx.texture))));
    if (gx.some((xx => null === xx))) return;
    const Zx = gx,
      Px = dk(Math.max(...Zx.map((xx => Math.min(xx.width, xx.height))))),
      Ux = pZ(Px),
      bx = this.allocateMask(px.length * (4 + Ux));
    if (bx < 0) return;
    const Fx = new Uint32Array(px.length * (4 + Ux)),
      fx = 4 * px.length;
    px.forEach(((xx, px) => {
      const gx = bx + fx + px * Ux;
      Fx.set(function(xx, px) {
        const [gx, Zx] = xx.tangent, Px = Math.hypot(gx, Zx) || 1, Ux = gx / Px, bx = Zx / Px, Fx = xx.centre[0] * bx - xx.centre[1] * Ux, fx = new Uint32Array(4);
        return new Float32Array(fx.buffer, 0, 3).set([Ux, bx, Fx]), fx[3] = px, fx
      }(xx, gx), 4 * px), Fx.set(vk(Zx[px].alpha, Zx[px].width, Zx[px].height, Px), fx + px * Ux)
    })), this.sink(bx, Fx), this.writeCaster(xx, Ag, bx, px.length, Px)
  }
  texture(xx) {
    let px = this.textures.get(xx);
    return px || (px = this.loadTexture(xx).catch((px => (this.warn(`Sun shadows: no mask for ${xx}: ${px instanceof Error?px.message:String(px)}`), null))), this.textures.set(xx, px)), px
  }
  allocateMask(xx) {
    if (this.nextMaskWord + xx > ZZ) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const px = 32768 + this.nextMaskWord;
    return this.nextMaskWord += xx, px
  }
  writeCaster(xx, px, gx, Zx, Px) {
    this.sink(0 + 4 * xx, Uint32Array.of(px, gx, Zx, Px))
  }
  warnOnce(xx) {
    this.warned.has(xx) || (this.warned.add(xx), this.warn(xx))
  }
}
var qk = gx(4959);

function hk(xx) {
  return !xx.Cl && !xx.vy && !xx.Ul
}

function nk() {
  return {
    bricks: new Uint32Array(Vg),
    cells: new Uint16Array(32768),
    special: new Uint8Array(tg)
  }
}
class Lk {
  constructor(xx, px, gx) {
    let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = xx, this.writeVoxels = px, this.writePool = gx, this.warn = Zx, this.eyeChunk = null, this.slotChunk = new Array(yg).fill(null), this.slotVersion = new Float64Array(yg).fill(-1), this.slotPool = new Array(yg).fill(null), this.starved = new Uint8Array(yg), this.queue = [], this.queued = new Uint8Array(yg), this.queueSorted = !0, this.freePool = new Uint32Array(PZ), this.freeCount = PZ, this.casterTable = null, this.warnedPool = !1, this.scratch = nk(), this.victimScratch = nk(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * yg), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let Px = 0; Px < PZ; Px++) this.freePool[Px] = 65535 - Px
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return PZ - this.freeCount
  }
  chunkAdded(xx) {
    if (null === this.eyeChunk || !this.inRadius(xx.i, xx.j, xx.k)) return;
    const px = ig(xx.i, xx.j, xx.k);
    this.slotChunk[px] = xx, this.slotVersion[px] = -1, this.enqueue(px)
  }
  update(xx, px, gx) {
    const Zx = this.casters.blockCaster;
    if (Zx !== this.casterTable) {
      this.casterTable = Zx;
      for (let xx = 0; xx < yg; xx++) this.slotVersion[xx] = -1, this.slotChunk[xx] && this.enqueue(xx)
    }
    const Px = Math.floor(xx[0] / 32),
      Ux = Math.floor(xx[1] / 32),
      bx = Math.floor(xx[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== Px || this.eyeChunk[1] !== Ux || this.eyeChunk[2] !== bx) && (this.eyeChunk = [Px, Ux, bx], this.follow(px), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let Fx = 0; Fx < yg; Fx++) {
      const xx = this.slotChunk[Fx];
      xx && (xx.Iy || xx.fl !== this.slotVersion[Fx]) && this.enqueue(Fx)
    }
    this.drain(gx), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(xx, px) {
    this.records.set(px, 4 * xx), this.windowTopStale = !0, this.writeVoxels(4 * xx, px)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const xx = this.records;
    let px = -1 / 0;
    for (let Zx = 0; Zx < xx.length; Zx += 4) {
      const gx = 255 & xx[Zx + 3];
      gx !== Qg && gx !== Kg || !this.inRadius(xx[Zx], xx[Zx + 1], xx[Zx + 2]) || (px = Math.max(px, xx[Zx + 1] * Bg + (xx[Zx + 3] >>> 8)))
    }
    const gx = px === -1 / 0 ? 1 : px + Gg;
    gx !== this.windowTop[0] && (this.windowTop[0] = gx, this.writeVoxels(Mg, this.windowTop))
  }
  follow(xx) {
    const px = this.eyeChunk,
      [gx, Zx, Px] = eg;
    for (let bx = -Px; bx <= Px; bx++)
      for (let Px = -Zx; Px <= Zx; Px++)
        for (let Zx = -gx; Zx <= gx; Zx++) {
          var Ux;
          const gx = px[0] + Zx,
            Fx = px[1] + Px,
            fx = px[2] + bx,
            zx = ig(gx, Fx, fx),
            kx = this.slotChunk[zx];
          if (kx && !kx.Iy && kx.i === gx && kx.j === Fx && kx.k === fx) continue;
          const sx = null !== (Ux = xx(gx, Fx, fx)) && void 0 !== Ux ? Ux : null;
          kx && (kx.i !== gx || kx.j !== Fx || kx.k !== fx) && this.slotPool[zx] && (this.release(zx), this.record.fill(0), this.writeRecord(zx, this.record)), this.slotChunk[zx] = sx, this.slotVersion[zx] = -1, (sx || kx) && this.enqueue(zx)
        }
  }
  requeueStarved() {
    for (let xx = 0; xx < yg; xx++) this.starved[xx] && this.slotChunk[xx] && this.enqueue(xx)
  }
  enqueue(xx) {
    this.queued[xx] || (this.queued[xx] = 1, this.queue.push(xx), this.queueSorted = !1)
  }
  drain(xx) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const xx = new Map;
      for (const px of this.queue) xx.set(px, this.slotDistance(px));
      this.queue.sort(((px, gx) => xx.get(gx) - xx.get(px))), this.queueSorted = !0
    }
    const px = performance.now();
    let gx = 0;
    const Zx = [];
    for (; this.queue.length > 0 && (0 === gx || performance.now() - px < xx);) {
      const xx = this.queue.pop(),
        px = this.slotChunk[xx];
      !px || px.Iy || hk(px) ? (this.queued[xx] = 0, this.encodeSlot(xx), gx++) : Zx.push(xx)
    }
    for (let Px = Zx.length - 1; Px >= 0; Px--) this.queue.push(Zx[Px])
  }
  slotDistance(xx) {
    const px = this.slotChunk[xx],
      gx = this.eyeChunk;
    return px ? Math.max(Math.abs(px.i - gx[0]), Math.abs(px.j - gx[1]), Math.abs(px.k - gx[2])) : 0
  }
  inRadius(xx, px, gx) {
    const Zx = this.eyeChunk,
      [Px, Ux, bx] = eg;
    return Math.abs(xx - Zx[0]) <= Px && Math.abs(px - Zx[1]) <= Ux && Math.abs(gx - Zx[2]) <= bx
  }
  release(xx) {
    const px = this.slotPool[xx];
    if (px) {
      for (let xx = px.length - 1; xx >= 0; xx--) this.freePool[this.freeCount++] = px[xx];
      this.slotPool[xx] = null
    }
  }
  encodeSlot(xx) {
    var px, gx, Zx, Px, Ux;
    let bx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      Fx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const fx = null !== (px = null === (gx = this.slotPool[xx]) || void 0 === gx ? void 0 : gx.length) && void 0 !== px ? px : 0;
    this.release(xx), this.starved[xx] = 0;
    const zx = this.slotChunk[xx],
      kx = this.record;
    if (!zx || zx.Iy || !zx.fw) return this.slotChunk[xx] = null, this.slotVersion[xx] = -1, kx.fill(0), this.writeRecord(xx, kx), void(fx > 0 && this.requeueStarved());
    this.slotVersion[xx] = zx.fl;
    const sx = this.encodeBricks(zx, xx, bx, Fx);
    kx[0] = zx.i, kx[1] = zx.j, kx[2] = zx.k, kx[3] = sx, this.writeRecord(xx, kx), null === (Zx = this.encoded) || void 0 === Zx || Zx.call(this, zx), Fx && (null !== (Px = null === (Ux = this.slotPool[xx]) || void 0 === Ux ? void 0 : Ux.length) && void 0 !== Px ? Px : 0) < fx && this.requeueStarved()
  }
  encodeBricks(xx, px, gx, Zx) {
    if (xx.eN) return Jg;
    const Px = this.casters.blockCaster,
      {
        data: Ux,
        stride: bx,
        offset: Fx
      } = xx.fw,
      [fx, zx, kx] = bx,
      sx = Bg,
      {
        bricks: ax,
        cells: wx,
        special: Nx
      } = gx;
    ax.fill(0), Nx.fill(0);
    let lx = 0,
      Ix = 0,
      cx = 0;
    for (let vx = 0; vx < sx; vx++) {
      const px = vx >> 2,
        gx = 3 & vx,
        Zx = xx.PN[vx],
        bx = Zx === qk.c ? -1 : Zx < Px.length ? Px[Zx] : 0;
      if (0 !== bx)
        for (let xx = 0; xx < sx; xx++) {
          const Zx = xx >> 2,
            dx = 3 & xx;
          let Yx = Fx + xx * fx + vx * zx;
          for (let xx = 0; xx < sx; xx++, Yx += kx) {
            let Fx = bx;
            if (Fx < 0) {
              const xx = Ux[Yx];
              if (Fx = xx < Px.length ? Px[xx] : 0, 0 === Fx) continue
            }
            const fx = rg(Zx, px, xx >> 2),
              zx = mg(dx, gx, 3 & xx);
            ax[3 * fx + (zx >>> 5)] |= 1 << (31 & zx), wx[fx * Wg + zx] = Fx, lx++, cx = vx, Fx === Eg ? Ix++ : Nx[fx] = 1
          }
        }
    }
    return 0 === lx ? Jg : 32768 === Ix ? Qg | cx << 8 : (this.writePoolEntries(px, gx, Zx), this.writeVoxels(Og + px * Vg, ax), Kg | cx << 8)
  }
  writePoolEntries(xx, px, gx) {
    const {
      bricks: Zx,
      cells: Px,
      special: Ux
    } = px, bx = this.entry;
    let Fx = 0;
    for (let kx = 0; kx < tg; kx++) Fx += Ux[kx];
    if (0 === Fx) return;
    gx && this.freeCount < Fx && this.evictBeyond(xx, Fx);
    const fx = new Uint32Array(gx ? Math.min(Fx, this.freeCount) : 0);
    let zx = 0;
    for (let kx = 0; kx < tg; kx++) {
      if (!Ux[kx]) continue;
      const gx = 3 * kx;
      if (zx === fx.length) {
        this.dropSpecials(px, kx), this.starved[xx] = 1;
        continue
      }
      const Fx = this.freePool[--this.freeCount];
      fx[zx++] = Fx;
      for (let xx = 0; xx < Wg; xx++) {
        const px = Zx[gx + (xx >>> 5)] >>> (31 & xx) & 1 ? Px[kx * Wg + xx] : 0;
        1 & xx ? bx[xx >> 1] |= px << 16 : bx[xx >> 1] = px
      }
      Zx[gx + 2] = Fx + 1, this.writePool(UZ + 32 * Fx, bx)
    }
    fx.length > 0 && (this.slotPool[xx] = fx)
  }
  evictBeyond(xx, px) {
    const gx = this.slotDistance(xx),
      Zx = [];
    for (let Px = 0; Px < yg; Px++) Px !== xx && this.slotPool[Px] && this.slotDistance(Px) > gx && Zx.push(Px);
    Zx.sort(((xx, px) => this.slotDistance(px) - this.slotDistance(xx)));
    for (const Px of Zx) {
      if (this.freeCount >= px) return;
      const xx = this.slotChunk[Px];
      xx && !xx.Iy && xx.fw && (xx.fl === this.slotVersion[Px] || hk(xx)) && this.encodeSlot(Px, this.victimScratch, !1)
    }
  }
  dropSpecials(xx, px) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const gx = 3 * px;
    for (let Zx = 0; Zx < Wg; Zx++) xx.cells[px * Wg + Zx] !== Eg && (xx.bricks[gx + (Zx >>> 5)] &= ~(1 << (31 & Zx)))
  }
}
class Tk {
  constructor(xx) {
    this.device = xx, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new IZ, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.ys = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = xx.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = xx.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(xx, px, gx) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: Zx
    } = this;
    Zx.vs(xx, px), gx.forEachSunShadowCaster((xx => {
      this.add(xx)
    })), Zx.finish();
    const Px = 0 === Zx.parts;
    if (Px && this.uploadedEmpty) return;
    this.uploadedEmpty = Px;
    const {
      queue: Ux
    } = this.device, {
      words: bx
    } = Zx;
    Ux.writeBuffer(this.frameBuffer, 0, bx, 0, 16385), Zx.refs > 0 && Ux.writeBuffer(this.frameBuffer, 65540, bx, zZ, Zx.refs), Px || Ux.writeBuffer(this.frameBuffer, 327684, bx, kZ, Zx.parts * fZ)
  }
  add(xx) {
    const px = this.gridFor(xx);
    if (!px) return;
    const {
      frame: gx
    } = this, {
      ys: Zx,
      worldAt: Px,
      instances: Ux,
      instanceCount: bx,
      thin: Fx
    } = xx;
    if (Ux)
      for (let fx = 0; fx < bx; fx++) Fx ? (vZ(Ux, 16 * fx, Zx, Px, this.ys), gx.add(px, this.ys)) : gx.add(px, Ux, 16 * fx);
    else gx.add(px, Zx, Px)
  }
  gridFor(xx) {
    let {
      geometry: px,
      indexed: gx,
      first: Zx,
      count: Px,
      skip: Ux
    } = xx, bx = this.grids.get(px);
    bx || (bx = new Map, this.grids.set(px, bx));
    const Fx = `${gx?Zx:-1-Zx}:${Px}:${null!==Ux&&void 0!==Ux?Ux:""}`;
    let fx = bx.get(Fx);
    if (void 0 !== fx || this.gridsFull) return fx;
    const zx = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = zx + 2;
    else if (zx > this.bakeDeadline) return;
    return fx = this.bake(px, gx, Zx, Px, Ux), void 0 !== fx && bx.set(Fx, fx), fx
  }
  bake(xx, px, gx, Zx, Px) {
    const Ux = xx.vertexAttributes.find((xx => "position" === xx.kind)),
      bx = Ux ? function(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ux = xx => px ? px[gx + xx] : gx + xx,
          bx = xx => null !== Px && [0, 1, 2].some((px => {
            const gx = Ux(xx + px);
            return gx >= Px[0] && gx < Px[1]
          })),
          Fx = [1 / 0, 1 / 0, 1 / 0],
          fx = [-1 / 0, -1 / 0, -1 / 0];
        for (let vx = 0; vx + 2 < Zx; vx += 3)
          if (!bx(vx))
            for (let px = 0; px < 3; px++) {
              const gx = Ux(vx + px);
              for (let px = 0; px < 3; px++) Fx[px] = Math.min(Fx[px], xx[3 * gx + px]), fx[px] = Math.max(fx[px], xx[3 * gx + px])
            }
        const zx = Math.max(fx[0] - Fx[0], fx[1] - Fx[1], fx[2] - Fx[2]);
        if (!(zx > 0)) return null;
        const kx = zx / 64,
          sx = [0, 0, 0],
          ax = [0, 0, 0],
          wx = [0, 0, 0];
        for (let vx = 0; vx < 3; vx++) sx[vx] = Math.min(65, Math.ceil((fx[vx] - Fx[vx]) / kx) + 1), ax[vx] = Fx[vx] - kx / 2, wx[vx] = ax[vx] + sx[vx] * kx;
        const Nx = new Uint32Array(Math.ceil(sx[0] * sx[1] * sx[2] / 32)),
          lx = new Float64Array(9),
          Ix = [0, 0, 0],
          cx = [0, 0, 0];
        for (let vx = 0; vx + 2 < Zx; vx += 3)
          if (!bx(vx)) {
            for (let px = 0; px < 3; px++) {
              const gx = Ux(vx + px);
              for (let Zx = 0; Zx < 3; Zx++) lx[3 * px + Zx] = xx[3 * gx + Zx]
            }
            for (let xx = 0; xx < 3; xx++) {
              const px = Math.min(lx[xx], lx[3 + xx], lx[6 + xx]),
                gx = Math.max(lx[xx], lx[3 + xx], lx[6 + xx]);
              Ix[xx] = Math.max(0, Math.floor((px - ax[xx]) / kx - 1e-6)), cx[xx] = Math.min(sx[xx] - 1, Math.floor((gx - ax[xx]) / kx + 1e-6))
            }
            for (let xx = Ix[2]; xx <= cx[2]; xx++)
              for (let px = Ix[1]; px <= cx[1]; px++)
                for (let gx = Ix[0]; gx <= cx[0]; gx++)
                  if (dZ(lx, ax[0] + (gx + .5) * kx, ax[1] + (px + .5) * kx, ax[2] + (xx + .5) * kx, kx / 2)) {
                    const Zx = gx + sx[0] * (px + sx[1] * xx);
                    Nx[Zx >>> 5] |= 1 << (31 & Zx)
                  }
          } return {
          words: Nx,
          lo: ax,
          hi: wx,
          cell: kx,
          dims: sx
        }
      }((0, jb.l)(Ux, xx.vertexCount), px ? xx.indexData : null, gx, Zx, Px) : null;
    if (!bx) return null;
    const {
      words: Fx,
      ...fx
    } = bx;
    if (this.gridTop + Fx.length > aZ) return void(this.gridsFull = !0);
    const zx = this.gridTop;
    return this.gridTop += Fx.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * zx, Fx), {
      ...fx,
      at: zx
    }
  }
}
const Ck = Math.cos(1 * Math.PI / 180);

function Hk(xx, px) {
  return xx[0] * px[0] + xx[1] * px[1] + xx[2] * px[2] < Ck
}
async function Bk(xx) {
  const {
    pixels: px,
    width: gx,
    height: Zx
  } = await xp(xx), Px = new Uint8Array(gx * Zx);
  for (let Ux = 0; Ux < Px.length; Ux++) Px[Ux] = px[4 * Ux + 3];
  return {
    width: gx,
    height: Zx,
    alpha: Px
  }
}
class ek {
  constructor(xx, px) {
    this.device = xx, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(qZ.o), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = xx.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = xx.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * Sg,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = xx.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [gx, Zx, Px] = qZ.r;
    this.volume = xx.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: gx,
        height: Zx,
        depthOrArrayLayers: Px
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = xx.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = xx.createBuffer({
      label: "sun-shadow-volume-work",
      size: qZ.o,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = px ? new Tk(xx) : null, this.entityStandIn = px ? null : xx.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var xx;
    null === (xx = this.stopWindow) || void 0 === xx || xx.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var xx, px;
    const gx = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || gx.push("Lite sun shadow volume pipeline compiling");
    const Zx = null !== (xx = null === (px = this.casters) || void 0 === px ? void 0 : px.planesLoading) && void 0 !== xx ? xx : 0;
    return Zx > 0 && gx.push(`${Zx} Lite sun shadow plane casters loading their textures`), gx
  }
  entries() {
    var xx, px, gx, Zx;
    const Px = Dp.A;
    return [{
      binding: Px.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: Px.fw,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: Px.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: Px.volume,
      resource: this.volumeView
    }, {
      binding: Px.sampler,
      resource: this.volumeSampler
    }, {
      binding: Px.entities,
      resource: {
        buffer: null !== (xx = null === (px = this.entities) || void 0 === px ? void 0 : px.frameBuffer) && void 0 !== xx ? xx : this.entityStandIn
      }
    }, {
      binding: Px.entityGrids,
      resource: {
        buffer: null !== (gx = null === (Zx = this.entities) || void 0 === Zx ? void 0 : Zx.gridBuffer) && void 0 !== gx ? gx : this.entityStandIn
      }
    }]
  }
  prepare(xx, px, gx) {
    var Zx;
    this.entitiesThisFrame = !1;
    const Px = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.sunShadowReach()) && void 0 !== Zx ? Zx : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!gx || !Px.sunShadow && !Px.airShadow) return void(this.volumeHolds = null);
    if (xx.ys.cs !== Bg) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${xx.ys.cs}; everything is lit.`)));
    const Ux = this.start(xx);
    this.casters.update(xx.ks, xx.ks.Vw.length);
    const bx = xx.Pw;
    for (let ax = 0; ax < 3; ax++) this.eye[ax] = px[ax] + bx[ax];
    const Fx = (0, qZ.z)(this.eye);
    this.staleNear = Fx;
    const fx = xx.ys.Bl;
    Ux.update(this.eye, ((xx, px, gx) => fx.el(xx, px, gx)), 1);
    const zx = (0, qZ.u)(gx.sunDirection()),
      kx = Ux.eyeChunk,
      sx = this.uniformInts;
    for (let ax = 0; ax < 3; ax++) sx[ax] = kx[ax], sx[4 + ax] = Fx[ax];
    this.entitiesThisFrame = null !== this.entities && Px.sunShadow, this.entitiesThisFrame && lZ(this.uniformFloats, 8, px, zx), null !== this.volumeHolds && (this.castersWritten || Hk(zx, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Fx, zx, kx)
  }
  markStale(xx) {
    const px = this.staleNear,
      gx = Bg,
      Zx = [xx.i * gx, xx.j * gx, xx.k * gx];
    for (let Ux = 0; Ux < 3; Ux++)
      if (Zx[Ux] + gx <= px[Ux] - gx || Zx[Ux] >= px[Ux] + qZ.r[Ux] + gx) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const Px = this.stale;
    for (let Ux = 0; Ux < Px.length; Ux += 4)
      if (Px[Ux] === xx.i && Px[Ux + 1] === xx.j && Px[Ux + 2] === xx.k) return void(Px[Ux + 3] = this.swept);
    if (16 === Px.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    Px.push(xx.i, xx.j, xx.k, this.swept)
  }
  writeStale() {
    const xx = this.swept,
      px = this.stale;
    this.staleAll && xx - this.staleAllSwept >= qZ.h && (this.staleAll = !1, px.length = 0);
    let gx = 0;
    for (let Px = 0; Px < px.length; Px += 4)
      if (xx - px[Px + 3] < qZ.h) {
        for (let xx = 0; xx < 4; xx++) px[gx + xx] = px[Px + xx];
        gx += 4
      } px.length = gx;
    const Zx = this.uniformInts;
    Zx[3] = this.staleAll ? 5 : gx / 4;
    for (let Px = 0; Px < 4; Px++)
      for (let xx = 0; xx < 3; xx++) Zx[16 + 4 * Px + xx] = 4 * Px < gx ? px[4 * Px + xx] * Bg : 0
  }
  writeUniform() {
    const xx = this.uniformInts;
    let px = this.uniformWritten;
    if (px) {
      let gx = !0;
      for (let Zx = 0; Zx < xx.length && gx; Zx++) gx = xx[Zx] === px[Zx];
      if (gx) return
    }
    px ??= this.uniformWritten = new Int32Array(xx.length), px.set(xx), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(xx) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, xx)
  }
  computeVolume(xx, px, gx) {
    const Zx = this.buildVolumePass();
    if (!Zx) return void(this.volumeHolds = null);
    const Px = (0, qZ.y)(this.volumeHolds, xx);
    this.volumeHolds = xx;
    const Ux = 1 === Px.length && Px[0].size.every(((xx, px) => xx === qZ.r[px])),
      bx = this.sweptChunk,
      Fx = this.sweptLight,
      fx = px[0] !== Fx[0] || px[1] !== Fx[1] || px[2] !== Fx[2],
      zx = gx[0] !== bx[0] || gx[1] !== bx[1] || gx[2] !== bx[2],
      kx = fx && Hk(px, Fx);
    if ((Ux || this.written || zx || kx) && (this.fastLeft = qZ.h), Ux || this.written || fx || zx) {
      this.written = !1;
      for (let xx = 0; xx < 3; xx++) bx[xx] = gx[xx], Fx[xx] = px[xx];
      this.sweepLeft = Ux ? 0 : qZ.h
    }
    if (Ux ? this.swept += qZ.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Px.push(...(0, qZ.D)(xx, this.slice)), this.slice = (this.slice + 1) % qZ.h, this.swept++), 0 === Px.length) return;
    const sx = (0, qZ.H)(this.workData, px, Px);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const ax = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      wx = ax.beginComputePass({
        label: "sun-shadow-volume"
      });
    wx.setPipeline(Zx.pipeline), wx.setBindGroup(oZ.group, Zx.bindGroup), wx.dispatchWorkgroups(Math.ceil(sx / qZ.k)), wx.end(), this.device.queue.submit([ax.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const xx = oZ,
      px = GPUShaderStage.COMPUTE,
      gx = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: xx.uniform,
          visibility: px,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: xx.fw,
          visibility: px,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: xx.special,
          visibility: px,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: xx.work,
          visibility: px,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: xx.volume,
          visibility: px,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      Zx = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: gx,
        entries: [{
          binding: xx.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: xx.fw,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: xx.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: xx.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: xx.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [gx]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: LZ()
        }),
        entryPoint: "main"
      }
    }).then((xx => {
      this.volumePass = {
        pipeline: xx,
        bindGroup: Zx
      }
    }), (xx => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(xx)}`)
    })), null
  }
  start(xx) {
    if (this.window) return this.window;
    const px = (xx, px) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * xx, px)
    };
    this.casters = new Yk(((xx, gx) => {
      this.castersWritten = !0, px(xx, gx)
    }), Bk);
    const gx = new Lk(this.casters, ((xx, px) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * xx, px)
    }), px);
    gx.encoded = xx => {
      this.markStale(xx)
    };
    const Zx = xx => {
      gx.chunkAdded(xx)
    };
    return xx.ys.on("chunkAdded", Zx), this.stopWindow = () => {
      xx.ys.removeListener("chunkAdded", Zx)
    }, this.window = gx, gx
  }
}
var Xk = gx(42432),
  yk = gx(42435);
const Dk = 0,
  Jk = 3,
  Qk = 4,
  Kk = 5;

function Wk(xx, px, gx, Zx) {
  xx.drawOffset(px, Zx + Dk), px[Zx + Jk] = xx.drawTime(), gx[Zx + Qk] = xx.ring.drawStart(), gx[Zx + Kk] = xx.ring.drawCount()
}
const tk = `\n${hP}\n\nconst MAX_STOPS = ${yk.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${yk.c/4}>,\n\tcolor1: array<vec4f, ${yk.c}>,\n\tcolor2: array<vec4f, ${yk.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${yk.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${yk.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var Ok = gx(57036);
class Vk {
  constructor(xx, px, gx, Zx) {
    this.device = xx, this.system = px, this.frameIndex = gx, this.bindings = Zx, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Ok.e)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (xx, px) => {
      this.device.queue.writeBuffer(this.ring, xx * yk.g * 4, this.system.ring.records, xx * yk.g, (px - xx) * yk.g)
    };
    const {
      name: Px
    } = px;
    this.ring = xx.createBuffer({
      label: `particles-${Px}`,
      size: px.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = xx.createBuffer({
      label: `particles-uniforms-${Px}`,
      size: 4 * yk.n,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(xx) {
    const px = (0, Ok.d)(this.system, this.uniformBits, xx);
    px && (this.uniformBits = px, this.device.queue.writeBuffer(this.uniforms, 0, px))
  }
  bind() {
    const {
      system: xx
    } = this, px = this.texture;
    (0, Ok.i)(xx, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${xx.name}`,
      size: [yk.k, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * yk.k
    }, [yk.k, 1]));
    const gx = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === px.view && this.boundSampler === px.sampler && this.boundRamp === gx || (this.boundView = px.view, this.boundSampler = px.sampler, this.boundRamp = gx, this.bindGroup = this.device.createBindGroup({
      label: `particles-${xx.name}`,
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
        resource: px.sampler
      }, {
        binding: 3,
        resource: px.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: gx
      }]
    }))
  }
  destroy() {
    var xx;
    this.ring.destroy(), this.uniforms.destroy(), null === (xx = this.ramp) || void 0 === xx || xx.destroy()
  }
}
class Mk {
  constructor(xx, px) {
    this.device = xx, this.resources = px, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Xp.b)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (xx, px) => (this.bindTarget(px), {
        renderable: this.renderable,
        pipeline: Hp(this.device, px),
        draw: xx => px === this.preparedTarget ? this.draw(xx) : 0
      })
    }
  }
  rebind(xx) {
    this.device = xx, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [px, gx] of this.systems) {
      const Zx = new Vk(xx, px, gx.frameIndex, this.bindings),
        Px = px.ring.drawCount();
      Px > 0 && Zx.upload(0, Px), this.systems.set(px, Zx)
    }
  }
  build() {
    const {
      device: xx
    } = this, px = xx.createBindGroupLayout({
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
    this.frameLayout = xx.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = xx.createPipelineLayout({
      bindGroupLayouts: [np(xx), px, this.frameLayout]
    }), this.module = xx.createShaderModule({
      label: "particles",
      code: tk
    });
    const gx = xx.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    xx.queue.writeTexture({
      texture: gx
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: px,
      rampSampler: xx.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: gx.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get Szx() {
    return this.systems.size
  }
  reset() {
    for (const xx of this.systems.keys()) xx.reset()
  }
  describePendingWork() {
    return (0, Xk.h)(this.systems.keys(), "Lite")
  }
  kS(xx, px) {
    const gx = new Xk.e(xx, px, this);
    return this.systems.set(gx, new Vk(this.device, gx, this.allocateFrameIndex(), this.bindings)), gx
  }
  mgx(xx, px) {
    for (const gx of this.systems.keys()) gx.mgx(xx, px)
  }
  canDraw(xx) {
    const px = this.systems.get(xx),
      gx = xx.texture ? this.resources.boundTexture(xx.texture) : null;
    if (!px || !gx || !this.targetPipelines) return !1;
    if (px.texture = gx, px.pipelines.length = 0, !Pp(xx.blendMode)) return this.warnOnce(`blend:${xx.blendMode}`, `particle blend mode ${xx.blendMode} is not drawn (${xx.name})`), !0;
    const Zx = (0, ux.j)(xx.blendMode);
    for (const Px of Zx) {
      const xx = this.pipelineFor(Px);
      if (!1 === xx) return px.pipelines.length = 0, !0;
      xx && px.pipelines.push(xx)
    }
    return px.pipelines.length === Zx.length
  }
  disposeStopped(xx) {
    xx.dispose()
  }
  remove(xx) {
    const px = this.systems.get(xx);
    px && (this.systems.delete(xx), px.destroy(), this.freeFrameIndices.push(px.frameIndex))
  }
  prepare(xx) {
    const px = xx.animationRatio || 1;
    Bp(this.renderable._worldCenter, xx, Lp), this.preparedTarget = this.target, this.draws.length = 0;
    let gx = 0;
    for (const Zx of this.systems.values()) {
      const xx = Zx.system;
      if (!xx.animateIfActive(px)) continue;
      if (xx.ring.takeUploads(Zx.upload), !xx.hasLiveParticles() || 0 === Zx.pipelines.length) continue;
      Zx.writeUniforms(this.warnOnce), Zx.bind();
      const Px = 64 * Zx.frameIndex;
      Zx.count = xx.ring.drawCount(), Wk(xx, this.frameData, this.frameBits, Px), gx = Math.max(gx, Px + 64), this.draws.push(Zx)
    }
    gx > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, gx)
  }
  draw(xx) {
    let px = 0,
      gx = null;
    for (const Zx of this.draws) {
      xx.setBindGroup(1, Zx.bindGroup), xx.setBindGroup(2, this.frameBindGroup, [256 * Zx.frameIndex]);
      for (const Px of Zx.pipelines) Px !== gx && (xx.setPipeline(Px), gx = Px), xx.draw(4, Zx.count), px++
    }
    return px
  }
  bindTarget(xx) {
    this.target = xx;
    const px = `${xx._colorFormat}|${xx._depthStencilFormat}|${xx._depthCompare}|${xx._sampleCount}`;
    let gx = this.pipelines.get(px);
    gx || (gx = new Map, this.pipelines.set(px, gx)), this.targetPipelines = gx
  }
  pipelineFor(xx) {
    var px;
    const gx = this.targetPipelines,
      Zx = gx.get(xx);
    if (void 0 !== Zx) return Zx;
    gx.set(xx, null);
    const Px = this.target,
      Ux = xx === ux.c,
      bx = null !== (px = Px._depthCompare) && void 0 !== px ? px : op,
      {
        device: Fx
      } = this;
    return Fx.createRenderPipelineAsync({
      label: `particles-${xx}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: vp({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Ux ? 1 : 0
        }
      }, Px, Up((0, ux.g)(xx))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: Px._depthStencilFormat ? {
        format: Px._depthStencilFormat,
        depthCompare: bx,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: Px._sampleCount
      }
    }).then((px => {
      gx.set(xx, px)
    }), (px => {
      gx.set(xx, !1), console.error("Lite particle pipeline failed", px), kp(Fx, "particles", `blend-${xx}`, px)
    })), null
  }
  allocateFrameIndex() {
    const xx = this.freeFrameIndices.pop();
    if (void 0 !== xx) return xx;
    const px = this.nextFrameIndex++;
    if (64 * (px + 1) > this.frameData.length) {
      const xx = new Float32Array(2 * this.frameData.length);
      xx.set(this.frameData), this.frameData = xx, this.frameBits = new Uint32Array(xx.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return px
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
class Gk {
  constructor(xx, px, gx, Zx, Px) {
    this.lite = xx, this.canvas = px, this.info = gx, this.resources = Px, this.cbx = !1, this.needPOTTextures = !1, this.xgx = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = px.width, this.renderHeight = px.height, this.caps = {
      maxTextureSize: Zx.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: Zx.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(xx) {
    this.lite = xx, (0, Ox.p)(xx, this.renderWidth, this.renderHeight)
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
  setSize(xx, px) {
    if (this.renderWidth === xx && this.renderHeight === px) return !1;
    const gx = this.renderWidth,
      Zx = this.renderHeight;
    this.renderWidth = xx, this.renderHeight = px;
    const Px = this.lite;
    if (null === Px) return !0;
    try {
      (0, Ox.p)(Px, xx, px)
    } catch (Ux) {
      if (Ux instanceof DOMException && "InvalidStateError" === Ux.name) {
        this.renderWidth = gx, this.renderHeight = Zx;
        try {
          (0, Ox.p)(Px, gx, Zx)
        } catch {
          this.canvas.width = gx, this.canvas.height = Zx
        }
        return console.warn("WebGPU could not allocate render targets for resize", xx, px, Ux.message), !1
      }
      throw Ux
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
  IH() {
    const xx = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : xx - this.lastFrameTime, this.lastFrameTime = xx
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(xx, px) {
    const gx = document.createElement("canvas");
    return gx.width = xx, gx.height = px, gx
  }
  Zgx(xx, px) {
    var gx;
    return null !== (gx = this.resources.Zgx.get(xx)) && void 0 !== gx ? gx : new ap(this.resources, xx, px)
  }
  atlasArrays(xx) {
    return this.resources.atlasArrays(xx)
  }
}
class Sk {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(xx) {
    this.fov = xx.fov, this.nearPlane = xx.near, this.farPlane = xx.far;
    const px = xx.worldMatrix;
    for (let gx = 0; gx < 16; gx++)
      if (this.worldMatrix[gx] !== px[gx]) return this.worldMatrix.set(px), void this.worldMatrixVersion++
  }
}
class uk {
  constructor(xx, px, gx, Zx) {
    this.canvas = px, this.options = gx, this.tPx = void 0, this.backendName = "WebGPU (Lite)", this.Ygx = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new Sk, this.lastFrameTime = 0, this.engine = void 0, this.Rl = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.Ts = null, this.firstTerrain = null, this.trialFrames = 0, this.install(xx);
    const {
      resources: Px,
      meshes: Ux
    } = xx;
    this.resources = Px, this.particles = xx.particles, this.tPx = new Gk(xx.engine, px, Zx, xx.device.limits, Px), (0, Cx.F)({
      vk: xx => {
        Xx(xx) && Px.textureSlot(xx)
      },
      loaded: xx => Xx(xx) ? Px.textureLoaded(xx) : null,
      canvasUpdated: (xx, px, gx) => {
        Xx(xx) && Px.canvasUpdated(xx, px, gx)
      }
    }), this.Ygx = Ux.Ygx, this.modelMeshes = Ux.modelMeshes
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
  install(xx) {
    this.engine = xx.engine, this.Rl = xx.Rl, this.sceneTask = xx.sceneTask, this.device = xx.device, this.liteTerrain = xx.terrain, this.meshes = xx.meshes, this.sunShadow = xx.sunShadow, this.shaderPackSky = xx.shaderPackSky;
    const px = new Gx(xx.device.lost);
    this.refusals = px, px.deviceLost.then((() => {
      var px;
      px = xx.device, fp.add(px)
    })), xx.Rl.camera = this.camera
  }
  async rebuild() {
    var xx, px, gx, Zx, Px;
    const Ux = await Ek();
    this.halted = !0, this.liteTerrain.retire(), null === (xx = this.sunShadow) || void 0 === xx || xx.dispose(), this.tPx.detach();
    try {
      (0, Vx.e)(this.engine)
    } catch (kx) {
      console.warn("Lite: disposing the lost device's engine threw", kx)
    }
    const bx = {
        width: this.tPx.renderWidth,
        height: this.tPx.renderHeight
      },
      Fx = await jk(this.canvas, this.options, bx, Ux),
      fx = Yp(Fx),
      zx = Rk(fx);
    try {
      this.resources.rebind(Fx, fx), this.particles.rebind(fx), this.Ygx.dropSteady();
      const xx = {
          resources: this.resources,
          particles: this.particles,
          Ygx: this.Ygx,
          modelMeshes: this.modelMeshes
        },
        px = await Ak(Fx, fx, this.options, xx),
        gx = zx();
      if (null !== gx) throw new Error(`WebGPU device lost while Lite was rebuilding (${gx.reason}): ${gx.message}`);
      const {
        r: Zx,
        g: Px,
        b: Ux
      } = this.Rl.clearColor;
      this.install(px), this.setClearColour(Zx, Px, Ux), this.tPx.rebind(Fx)
    } catch (kx) {
      throw fx.destroy(), kx
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (px = this.Ts) || void 0 === px || px.resize(), null === (gx = this.Ts) || void 0 === gx || null === (Zx = gx.Va) || void 0 === Zx || null === (Px = Zx.YH) || void 0 === Px || Px.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((xx, px) => {
      this.firstTerrain = {
        drawn: xx,
        failed: px
      }
    }))
  }
  get castsEntitySunShadows() {
    var xx, px;
    return null !== (xx = null === (px = this.sunShadow) || void 0 === px ? void 0 : px.tracesEntities) && void 0 !== xx && xx
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(xx) {
    this.Ts = xx, this.modelMeshes.attach(xx.model, xx.sceneMirror);
    const px = xx.Rl;
    this.setClearColour(px.clearColor.r, px.clearColor.g, px.clearColor.b), px.draw = () => {
      this.drawFrame(xx, px)
    }
  }
  get qs() {
    return !this.refusals.lost && !this.halted
  }
  render(xx) {
    if (this.qs) {
      try {
        this.tPx.IH(), xx.Rl.render()
      } catch (px) {
        throw this.refusals.frameFailed(px), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(px), this.firstTerrain = null), px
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
    var xx, px, gx, Zx;
    const Px = [...this.particles.describePendingWork(), ...null !== (xx = null === (px = this.sunShadow) || void 0 === px ? void 0 : px.describePendingWork()) && void 0 !== xx ? xx : []],
      Ux = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (gx = this.terrain.sceneDepth) && void 0 !== gx && gx.compiling ? 1 : 0) + (null !== (Zx = this.terrain.shadowMask) && void 0 !== Zx && Zx.compiling ? 1 : 0);
    Ux > 0 && Px.push(`${Ux} Lite pipelines compiling`);
    const bx = this.terrain.buffersAwaitingVerdict;
    bx > 0 && Px.push(`${bx} Lite terrain buffers awaiting their out-of-memory verdict`);
    const Fx = this.resources.texturesLoading;
    return Fx > 0 && Px.push(`${Fx} Lite textures loading`), Px
  }
  prepareTexture(xx) {
    return null !== this.resources.boundTexture(xx) || this.resources.textureFailed(xx)
  }
  drawFrame(xx, px) {
    var gx, Zx, Px, Ux, bx, Fx, fx;
    const zx = ez(xx);
    this.camera.copyFromView(zx), this.setClearColour(zx.clearColour[0], zx.clearColour[1], zx.clearColour[2]), null === (gx = this.sunShadow) || void 0 === gx || gx.prepare(xx.Va, zx.eye, null !== (Zx = xx.Va.LN) && void 0 !== Zx ? Zx : null), this.shaderPackSky.prepare(zx, xx.model.earthSky, xx.model.skyCube, null !== (Px = xx.Va.LN) && void 0 !== Px ? Px : null), this.terrain.prepare(xx, zx), null === (Ux = this.terrain.sceneDepth) || void 0 === Ux || Ux.setPlanes(zx.near, zx.far), null === (bx = this.terrain.shadowMask) || void 0 === bx || bx.prepare(zx), wz(this.sceneTask), this.meshes.prepare(px, zx, xx.model.earthSky, null !== (Fx = xx.Va.LN) && void 0 !== Fx ? Fx : null), this.particles.prepare(zx);
    const kx = performance.now();
    this.resources.flushUploads(), null === (fx = this.sunShadow) || void 0 === fx || fx.traceEntities(this.meshes);
    try {
      (0, Ox.o)(this.engine, this.lastFrameTime > 0 ? kx - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = kx, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(kx), this.firstTerrain = null)
  }
  setClearColour(xx, px, gx) {
    const Zx = this.Rl.clearColor;
    Zx.r = xx, Zx.g = px, Zx.b = gx, Zx.a = 1
  }
}

function ik(xx) {
  const px = {};
  for (const gx in xx.limits) {
    const Zx = xx.limits[gx];
    "number" === typeof Zx && (px[gx] = Zx)
  }
  return px
}
const rk = "WebGPU device lost while Lite was starting";
async function mk(xx, px) {
  const gx = await Ek(),
    Zx = gx.info,
    Px = {
      vendor: (null === Zx || void 0 === Zx ? void 0 : Zx.vendor) || "unknown vendor",
      renderer: (null === Zx || void 0 === Zx ? void 0 : Zx.architecture) || "unknown renderer",
      version: (null === Zx || void 0 === Zx ? void 0 : Zx.description) || "unknown version"
    };
  xx.style.background = "black";
  const Ux = await jk(xx, px, px.bufferSize, gx),
    bx = Yp(Ux),
    Fx = Rk(bx);
  try {
    const gx = new uk(await Ak(Ux, bx, px, null), xx, px, Px),
      Zx = Fx();
    if (null !== Zx) {
      const {
        reason: xx,
        message: px
      } = Zx;
      throw Object.assign(new Error(`${rk} (${xx}): ${px}`), {
        fallbackReason: rk
      })
    }
    return gx
  } catch (fx) {
    throw bx.destroy(), null === Fx() ? fx : (0, az.f)(fx, "device")
  }
}
async function Ek() {
  const xx = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!xx) throw (0, az.f)(new Error("No WebGPU adapter"), "no_adapter");
  return xx
}
async function jk(xx, px, gx, Zx) {
  let Px;
  try {
    Px = await (0, Ox.f)(xx, {
      msaaSamples: px.yV ? 4 : 1,
      requiredLimits: ik(Zx),
      alphaMode: "premultiplied"
    })
  } catch (bx) {
    throw (0, az.f)(bx, "#47" === (null === (Ux = bx) || void 0 === Ux ? void 0 : Ux.message) ? "no_adapter" : "device")
  }
  var Ux;
  return null !== gx && (0, Ox.p)(Px, gx.width, gx.height), Px
}

function Rk(xx) {
  let px = null;
  return xx.lost.then((xx => {
    px = xx, console.error(`WebGPU device lost (${xx.reason}): ${xx.message}`)
  })), () => px
}
async function Ak(xx, px, gx, Zx) {
  var Px, Ux;
  let {
    sceneDepth: bx,
    sunShadow: Fx
  } = gx;
  const fx = (0, Mx.d)(xx),
    zx = null !== (Px = null === Zx || void 0 === Zx ? void 0 : Zx.resources) && void 0 !== Px ? Px : new zz(xx, px),
    kx = new ak(px),
    sx = new Sf(px, zx, (xx => function(xx, px) {
      for (const Zx of qp(xx)) {
        var gx;
        if (Zx._targetSignature === px) return null !== (gx = Zx._sceneBG) && void 0 !== gx ? gx : null
      }
      return null
    }(fx, xx)), null === Zx || void 0 === Zx ? void 0 : Zx.Ygx, null === Zx || void 0 === Zx ? void 0 : Zx.modelMeshes),
    ax = null !== (Ux = null === Zx || void 0 === Zx ? void 0 : Zx.particles) && void 0 !== Ux ? Ux : new Mk(px, zx);
  for (const Ix of function(xx, px, gx) {
      return [px.opaqueRenderable, xx.opaqueRenderable, xx.skyLastRenderable, gx.renderable, px.transparentRenderable, xx.transparentRenderable, xx.frontRenderable]
    }(sx, kx, ax)) dp(fx, Ix);
  ! function(xx, px) {
    xx._prePasses.push({
      execute: xx => (px(xx), 0)
    })
  }(fx, (xx => {
    sx.encodeEarthSkyLut(xx)
  }));
  const wx = function(xx) {
    for (const px of qp(xx))
      if ("Rl" === px.name) return px;
    throw new Error("Lite: the scene has no render task named scene")
  }(fx);
  bx && kx.installSceneDepth(wx, xx);
  const Nx = Fx ? new ek(px, Fx.entities) : null;
  kx.sunShadow = Nx, Nx && null !== Fx && void 0 !== Fx && Fx.entities && (kx.shadowMask = new uz(px, wx, xx, kx)), sx.sunShadow = Nx;
  const lx = new lF(px, zx);
  return kx.shaderPackSky = lx, sx.shaderPackSky = lx, await (0, Mx.g)(fx), {
    engine: xx,
    Rl: fx,
    sceneTask: wx,
    device: px,
    terrain: kx,
    meshes: sx,
    sunShadow: Nx,
    shaderPackSky: lx,
    resources: zx,
    particles: ax
  }
}
}, 39596: (xx, px, gx) => {
  gx.d(px, {
    A: () => Fx,
    D: () => fx,
    G: () => bx,
    J: () => dx,
    K: () => Ix,
    L: () => cx,
    M: () => vx,
    c: () => Px,
    d: () => Zx,
    f: () => lx,
    h: () => wx,
    k: () => Yx,
    n: () => kx,
    p: () => sx,
    s: () => Ux,
    w: () => zx
  });
  const Zx = 3,
    Px = 0,
    Ux = 1,
    bx = 2,
    Fx = {
      uniform: 3,
      fw: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    fx = 10,
    zx = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    kx = {
      texture: 14,
      sampler: 15
    },
    sx = 256,
    ax = "BloxdPackInputs",
    wx = "bloxdPackInputs",
    Nx = [{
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
    lx = 80;

  function Ix() {
    const xx = Nx.map((xx => {
        let {
          name: px,
          type: gx
        } = xx;
        return `    ${px}: ${gx},\n`
      })).join(""),
      px = `@group(${Zx})`,
      gx = kx;
    return `struct ${ax} {\n${xx}}\n${px} @binding(${Px}) var<uniform> ${wx}: ${ax};\n${px} @binding(${gx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${px} @binding(${gx.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function cx() {
    const xx = new Uint8Array(sx * sx * 4);
    for (let px = 0; px < xx.length; px++) {
      let gx = px ^ px >>> 16;
      gx = Math.imul(gx, 2146121005), gx ^= gx >>> 15, gx = Math.imul(gx, 2221713035), xx[px] = (gx ^ gx >>> 16) >>> 24
    }
    return xx
  }

  function vx(xx, px) {
    const gx = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, lx),
      [Zx, Px, Ux, bx, Fx, fx] = Nx;
    gx.setFloat32(Zx.offset, px.seconds, !0), gx.setUint32(Px.offset, px.lit ? 1 : 0, !0);
    for (let zx = 0; zx < 3; zx++) gx.setInt32(Ux.offset + 4 * zx, px.renderOffset[zx], !0), gx.setFloat32(bx.offset + 4 * zx, px.sunDirection[zx], !0), gx.setFloat32(Fx.offset + 4 * zx, px.eyePosition[zx], !0), gx.setFloat32(fx.offset + 4 * zx, px.shadowDirection[zx], !0)
  }

  function dx(xx) {
    const px = new Uint32Array(Math.max(1, xx.length));
    return xx.forEach(((xx, gx) => {
      let {
        id: Zx,
        rotation: Px
      } = xx;
      px[gx] = 65535 & Zx | (3 & Px) << 16
    })), px
  }
  const Yx = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);