export const id = 261;
export const ids = [261];
export const modules = {
  54894: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => er,
      d: () => br,
      f: () => Cr,
      g: () => Sr
    });
    var pr = tr(39402),
      sr = tr(41056),
      Kr = tr(41048);

    function Cr(rr, Lr, tr, pr) {
      const sr = Kr.A;
      Lr.fill(0), rr.gravity.toArray(Lr, sr.gravity), rr.colorDead.toArray(Lr, sr.colorDead), tr[sr.ramp] = rr.useRampGradients ? 1 : 0;
      const Cr = rr.getColorGradients(),
        br = yr(rr, Cr, "colour", pr);
      tr[sr.colorCount] = br;
      for (let Kr = 0; Kr < br; Kr++) {
        var kr;
        const rr = Cr[qr(Cr, Kr)];
        Lr[sr.colorPositions + Kr] = rr.gradient, rr.color1.toArray(Lr, sr.color1 + 4 * Kr), (null !== (kr = rr.color2) && void 0 !== kr ? kr : rr.color1).toArray(Lr, sr.color2 + 4 * Kr)
      }
      const Sr = rr.getVelocityGradients(),
        Rr = yr(rr, Sr, "De", pr);
      tr[sr.velocityCount] = Rr;
      for (let Kr = 0; Kr < Rr; Kr++) vr(Lr, sr.De + 4 * Kr, Sr[qr(Sr, Kr)]);
      const Nr = rr.useRampGradients ? rr.getColorRemapGradients() : null,
        Br = yr(rr, Nr, "colour remap", pr);
      tr[sr.remapCount] = Br;
      for (let Kr = 0; Kr < Br; Kr++) vr(Lr, sr.remap + 4 * Kr, Nr[qr(Nr, Kr)])
    }

    function br() {
      return {
        key: [],
        texels: new Uint8Array(4 * Kr.p)
      }
    }
    const kr = [];

    function Sr(rr, Lr) {
      return Rr(rr, kr), !Zr(kr, Lr.key) && (Lr.key.length = 0, Lr.key.push(...kr), Lr.key.length > 0 && function(rr, Lr) {
        for (let tr = 0; tr < Kr.p; tr++) sr.g.GetCurrentGradient(tr / Kr.p, rr, ((rr, Lr, tr) => {
          pr.Color3.LerpToRef(rr.color, Lr.color, tr, Nr)
        })), Lr[4 * tr] = 255 * Nr.r, Lr[4 * tr + 1] = 255 * Nr.g, Lr[4 * tr + 2] = 255 * Nr.b, Lr[4 * tr + 3] = 255
      }(rr.getRampGradients(), Lr.texels), !0)
    }

    function Rr(rr, Lr) {
      Lr.length = 0;
      const tr = rr.useRampGradients ? rr.getRampGradients() : null;
      if (null !== tr && void 0 !== tr && tr.length) {
        Lr.push(tr.length);
        for (const rr of tr) Lr.push(rr.gradient, rr.color.r, rr.color.g, rr.color.b)
      }
    }
    const Nr = new pr.Color3;

    function yr(rr, Lr, tr, pr) {
      return Lr ? Lr.length > Kr.e ? (pr(`particleStops:${tr}`, `GPU particles use the first 2 and last ${Kr.e-2} of more than ${Kr.e} ${tr} gradient stops (${rr.name})`), Kr.e) : Lr.length : 0
    }

    function qr(rr, Lr) {
      return Lr < 2 || rr.length <= Kr.e ? Lr : rr.length - Kr.e + Lr
    }
    const Br = new Float32Array(Kr.u),
      ar = new Uint32Array(Br.buffer);

    function er(rr, Lr, tr) {
      return Cr(rr, Br, ar, tr), Lr && Zr(ar, Lr) ? null : ar.slice()
    }

    function Zr(rr, Lr) {
      if (rr.length !== Lr.length) return !1;
      for (let tr = 0; tr < rr.length; tr++)
        if (rr[tr] !== Lr[tr]) return !1;
      return !0
    }

    function vr(rr, Lr, tr) {
      var pr;
      rr[Lr] = tr.gradient, rr[Lr + 1] = tr.factor1, rr[Lr + 2] = null !== (pr = tr.factor2) && void 0 !== pr ? pr : tr.factor1
    }
  },
  43759: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      const pr = Lr * Lr * 4,
        sr = rr[0].layers,
        Kr = sr * (rr.length - 1) + rr[rr.length - 1].layers,
        Cr = new Uint8Array(Kr * pr);
      rr.forEach(((Lr, tr) => {
        const Kr = tr + 1 < rr.length ? Math.min(Lr.layers, sr) : Lr.layers;
        Cr.set(new Uint8Array(Lr.pixels.buffer, Lr.pixels.byteOffset, Kr * pr), tr * sr * pr)
      }));
      const br = Math.max(1, Math.min(Kr, tr || Kr));
      if (br === Kr) return [{
        pixels: Cr,
        layers: Kr
      }];
      const kr = [];
      for (let Sr = 0; Sr < Kr; Sr += br) {
        const rr = Math.min(Kr, Sr + br);
        kr.push({
          pixels: Cr.slice(Sr * pr, rr * pr),
          layers: rr - Sr
        })
      }
      return kr
    }
    tr.d(Lr, {
      e: () => pr,
      i: () => Kr
    });
    const sr = new WeakMap;

    function Kr(rr, Lr, tr) {
      var pr, Kr;
      const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
      sr.set(rr, Cr);
      const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
      Cr.set(Lr[0], br);
      const kr = br.find((rr => rr.urls.length === Lr.length && rr.urls.every(((rr, tr) => rr === Lr[tr]))));
      if (kr) return kr.built;
      const Sr = {
        urls: [...Lr],
        built: tr()
      };
      return br.push(Sr), Sr.built.catch((() => {
        br.splice(br.indexOf(Sr), 1)
      })), Sr.built
    }
  },
  54890: (rr, Lr, tr) => {
    function pr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Lr = new Set;
      return (tr, pr) => {
        Lr.has(tr) || (Lr.add(tr), console.warn(rr + pr))
      }
    }
    tr.d(Lr, {
      b: () => pr
    })
  },
  54936: (rr, Lr, tr) => {
    tr.d(Lr, {
      createLiteRendererAsync: () => QR,
      liteBabylonBackend: () => or,
      setPipelineFailureHook: () => bL
    });
    var pr = tr(39402),
      sr = tr(39749),
      Kr = tr(40142),
      Cr = tr(39474),
      br = tr(40152);
    class kr extends br.d {
      constructor() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        super(...Lr), this.color = new pr.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Lr[0].rM().getUniqueId(),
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
          needAlphaBlendingForMesh: rr => rr.visibility < 1 || rr.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const Sr = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Rr = rr => 1 << Sr.indexOf(rr),
      Nr = Rr("VERTEXCOLOR"),
      yr = Rr("INSTANCES"),
      qr = Rr("THIN_INSTANCES"),
      Br = Rr("INSTANCESCOLOR"),
      ar = Rr("FOG"),
      er = Rr("LITE_FRONT_LAYER");

    function Zr(rr, Lr, tr, pr) {
      let sr = 0;
      return rr.isVerticesDataPresent("color") && (sr |= Nr), "none" !== Lr && (sr |= yr), "thin" === Lr && (sr |= qr, rr.isVerticesDataPresent("instanceColor") && (sr |= Br)), pr.fogEnabled && rr.applyFog && 0 !== pr.fogMode && (sr |= ar), tr >= 1 && (sr |= er), sr
    }

    function vr(rr, Lr) {
      rr.updateColor4("color", Lr.color, Lr.alpha)
    }
    var wr = tr(40080),
      xr = tr(39559);
    var jr = tr(39492),
      gr = tr(39423),
      cr = tr(40065),
      lr = tr(40075),
      fr = tr(39457),
      ur = tr(39466),
      Hr = tr(39483);
    const Er = gr.d.GLSL;
    class Yr {
      constructor(rr, Lr) {
        this.name = rr, this.Se = Lr, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.pM = {
          addOnce: rr => {
            this.disposers.push(rr)
          }
        }, this.uniqueId = Lr.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      rM() {
        return this.Se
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
      needAlphaBlendingForMesh(rr) {
        return (0, fr.W)(this.model, rr.visibility, rr.hasVertexAlpha)
      }
      needAlphaTestingForMesh(rr) {
        return (0, fr.Z)(this.model, rr.visibility, rr.hasVertexAlpha)
      }
      dispose() {
        (0, xr.l)(this);
        for (const rr of this.disposers.splice(0)) rr()
      }
      get model() {
        return (0, fr.db)(this)
      }
    }
    const Fr = new WeakSet;

    function ir(rr) {
      return Fr.has(rr)
    }

    function nr(rr) {
      Fr.add(rr)
    }
    const Dr = {
      create: (rr, Lr) => ((0, jr.l)(rr, new Yr(rr.name, Lr)), ur.c.defines()),
      write: () => {},
      addFeature: (rr, Lr) => {
        const tr = rr.mirror;
        Lr.feature === lr.k && Lr.state.dirLightCount > 0 && (rr.disableLighting = !0, (0, fr.bb)(rr)), "BLOXD_LIGHTING" in Lr.defines && (0, xr.i)(tr), Lr.feature === cr.i && ((0, wr.h)(Lr.state, Er), function(rr, Lr) {
          const tr = rr.rM().zB();
          setTimeout((() => {
            tr.atlasArrays(Lr.sources).then((tr => {
              (0, wr.d)(rr, Lr, tr.map((rr => ({
                atlas: rr,
                layers: rr.layers
              }))), tr[0].layerWidth, Er)
            })).catch((rr => {
              console.error("Failed to build the atlas's texture arrays", rr)
            }))
          }))
        }(tr, Lr.state))
      },
      texture: (rr, Lr, tr) => {
        let {
          data: pr,
          sets: sr
        } = tr;
        var Kr;
        (nr(rr), pr) && (rr.uvSet = null !== (Kr = null === sr || void 0 === sr ? void 0 : sr.coordinatesIndex) && void 0 !== Kr ? Kr : 0, (0, jr.Y)(rr.matrix, null !== sr && void 0 !== sr ? sr : {}))
      },
      cube: nr,
      canvas: (rr, Lr, tr) => {
        let {
          width: pr,
          height: sr,
          mipmaps: Kr,
          samplingMode: Cr = Hr.h.trilinear,
          hasAlpha: br = !1,
          wrap: kr = Hr.b.clamp
        } = tr;
        const Sr = function(rr) {
            return rr.getContext("2d", {
              willReadFrequently: !0
            }), rr
          }(rr.zB().createCanvas(pr, sr)),
          Rr = new Hr.k("2d", {
            kind: "canvas",
            width: pr,
            height: sr,
            canvas: Sr
          }, {
            samplingMode: Cr,
            wrapU: kr,
            wrapV: kr,
            noMipmap: !Kr,
            invertY: !0
          });
        return Rr.hasAlpha = br, nr(Rr), Rr
      }
    };
    var Tr = tr(39572),
      Jr = tr(39312);
    class Wr {
      constructor(rr, Lr, tr) {
        this.engine = rr, this.clearColor = Lr, this.ambientColor = tr, this.onBeforeRenderObservable = new Jr.c, this.onBeforeCameraRenderObservable = new Jr.c, this.onAfterRenderObservable = new Jr.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.mY = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      zB() {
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
      addPendingData(rr) {
        this.pending.push(rr)
      }
      removePendingData(rr) {
        const Lr = this.pending.indexOf(rr); - 1 !== Lr && this.pending.splice(Lr, 1)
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

    function Pr() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const or = {
      sKr: Pr,
      aSr: (rr, Lr) => {
        const tr = new Wr(rr.engine, pr.d.FromArray(Lr.clearColor), pr.Color3.FromArray(Lr.ambientColor));
        (0, Cr.e)(Dr, tr), rr.Se = tr,
          function(rr, Lr) {
            const tr = Object.assign((0, Tr.i)(rr, "camera"), {
              layerMask: 268435455
            });
            rr.model.nodes.setWorldSource(tr.row, rr.model.view.worldMatrix), rr.camera = Lr.activeCamera = tr
          }(rr, tr), (0, sr.h)(rr, ((rr, Lr, tr) => (0, Kr.h)(rr, Lr, tr, br.d)))
      },
      NSr: () => {},
      setBabylonFog: () => {},
      ZSr: Pr,
      jSr: () => {},
      linesFromArrays: (rr, Lr, tr) => (0, Kr.h)(rr, Lr, tr, kr),
      Ne: () => {},
      xSr: Pr
    };
    var Or = tr(54981),
      Ar = tr(54994),
      dr = tr(55007);
    class Ir {
      constructor(rr) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Lr = new Promise((rr => {
          this.refused = rr
        }));
        this.deviceLost = Promise.race([rr, Lr]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(rr) {
        (function(rr) {
          const {
            name: Lr,
            message: tr
          } = null !== rr && void 0 !== rr ? rr : {};
          return "InvalidStateError" === Lr && "string" === typeof tr && tr.startsWith("GPUDevice.")
        })(rr) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: rr.message,
          framesRefused: !0
        }))
      }
    }
    var Xr = tr(43759),
      Mr = tr(41070);

    function hr(rr) {
      return Math.max(4, 4 * Math.ceil(rr / 4))
    }

    function mr(rr, Lr, tr, pr) {
      const sr = rr.createBuffer({
        label: pr,
        size: hr(Lr.byteLength),
        usage: tr,
        mappedAtCreation: !0
      });
      return new Uint8Array(sr.getMappedRange(), 0, Lr.byteLength).set(new Uint8Array(Lr.buffer, Lr.byteOffset, Lr.byteLength)), sr.unmap(), sr
    }

    function Gr(rr, Lr) {
      return Math.floor(Math.log2(Math.max(rr, Lr))) + 1
    }

    function Qr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.createTexture({
          label: Kr,
          size: {
            width: tr,
            height: pr,
            depthOrArrayLayers: sr
          },
          format: "rgba8unorm",
          mipLevelCount: Gr(tr, pr),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        br = (Lr, tr, pr, Kr) => {
          rr.queue.writeTexture({
            texture: Cr,
            mipLevel: tr
          }, Lr, {
            bytesPerRow: 4 * pr,
            rowsPerImage: Kr
          }, {
            width: pr,
            height: Kr,
            depthOrArrayLayers: sr
          })
        };
      br(Lr, 0, tr, pr);
      let kr = 1;
      for (const Sr of function*(rr, Lr, tr, pr) {
          let sr = rr,
            Kr = Lr,
            Cr = tr;
          for (; Kr > 1 || Cr > 1;) {
            const rr = Math.max(1, Kr >> 1),
              Lr = Math.max(1, Cr >> 1),
              tr = new Uint8Array(rr * Lr * pr * 4),
              br = 4 * Kr;
            let kr = 0;
            for (let Sr = 0; Sr < pr; Sr++) {
              const pr = Sr * br * Cr;
              for (let Sr = 0; Sr < Lr; Sr++) {
                const Lr = pr + Math.min(2 * Sr, Cr - 1) * br,
                  Rr = pr + Math.min(2 * Sr + 1, Cr - 1) * br;
                for (let pr = 0; pr < rr; pr++) {
                  const rr = 4 * Math.min(2 * pr, Kr - 1),
                    Cr = 4 * Math.min(2 * pr + 1, Kr - 1);
                  for (let pr = 0; pr < 4; pr++) tr[kr++] = sr[Lr + rr + pr] + sr[Lr + Cr + pr] + sr[Rr + rr + pr] + sr[Rr + Cr + pr] + 2 >> 2
                }
              }
            }
            yield {
              data: tr,
              width: rr,
              height: Lr
            }, sr = tr, Kr = rr, Cr = Lr
          }
        }(Lr, tr, pr, sr)) br(Sr.data, kr++, Sr.width, Sr.height);
      return Cr
    }
    const Vr = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function zr(rr) {
      if (rr.startsWith("data:")) {
        const Lr = rr.search(/[;,]/);
        return `data:${Lr>5?rr.slice(5,Lr):""} URL of ${rr.length} characters`
      }
      return rr.length > 80 ? `${rr.slice(0,80)}...` : rr
    }
    async function Ur(rr) {
      const Lr = await fetch(rr);
      if (!Lr.ok) throw new Error(`${zr(rr)}: ${Lr.status} ${Lr.statusText}`);
      return createImageBitmap(await Lr.blob(), Vr)
    }
    async function rL(rr) {
      const Lr = await Ur(rr),
        tr = new OffscreenCanvas(Lr.width, Lr.height),
        pr = tr.getContext("2d", {
          willReadFrequently: !0
        });
      if (!pr) throw new Error("No 2D context to decode an image");
      pr.drawImage(Lr, 0, 0);
      const {
        data: sr
      } = pr.getImageData(0, 0, Lr.width, Lr.height);
      return Lr.close(), {
        pixels: new Uint8Array(sr.buffer, sr.byteOffset, sr.byteLength),
        width: tr.width,
        height: tr.height
      }
    }

    function LL(rr, Lr) {
      return (0, Xr.i)(rr, Lr.urls, (async () => {
        const tr = await Promise.all(Lr.urls.map((async (rr, tr) => {
            var pr, sr, Kr, Cr, br;
            return null !== (Cr = null !== (sr = null === (Kr = Lr.pixels) || void 0 === Kr ? void 0 : Kr[tr]) && void 0 !== sr ? sr : null, br = Lr.layerWidth, pr = null !== Cr && void 0 !== Cr && Cr.byteLength && br && Cr.byteLength % (br * br * 4) === 0 ? {
              pixels: Cr,
              layerWidth: br,
              layers: Cr.byteLength / (br * br * 4)
            } : null) && void 0 !== pr ? pr : await async function(rr) {
              const {
                pixels: Lr,
                width: tr
              } = await rL(rr);
              return {
                pixels: Lr,
                layerWidth: tr,
                layers: Lr.byteLength / (tr * tr * 4)
              }
            }(rr)
          }))),
          pr = tr[0].layerWidth;
        return (0, Xr.e)(tr, pr, rr.limits.maxTextureArrayLayers).map(((tr, sr) => {
          let {
            pixels: Kr,
            layers: Cr
          } = tr;
          return {
            texture: Qr(rr, Kr, pr, pr, Cr, `atlas-${sr}-${zr(Lr.urls[0])}`),
            layerWidth: pr,
            layers: Cr
          }
        }))
      }))
    }
    const tL = new Map([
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
      pL = new Map([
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

    function sL(rr) {
      for (const Lr of (0, Mr.k)(rr))
        if (!pL.has((0, Mr.h)(Lr))) return !1;
      return !0
    }

    function KL(rr) {
      const Lr = pL.get(rr);
      if (!Lr) return null;
      const [tr, pr, sr] = Lr;
      return {
        srcFactor: tL.get(tr),
        dstFactor: tL.get(pr),
        operation: sr
      }
    }
    let CL = null;

    function bL(rr) {
      CL = rr
    }
    const kL = new WeakSet;

    function SL(rr) {
      return kL.has(rr)
    }

    function RL(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Kr;
      SL(rr) || (null === (Kr = CL) || void 0 === Kr || Kr(Lr, tr, pr, sr))
    }
    class NL {
      constructor(rr) {
        this.resources = rr, this.matrixKey = {
          Ky: 0
        }, this.attributesKey = {
          Ky: 0
        }, this.inputs = Object.create(null);
        for (let Lr = 0; Lr < 4; Lr++) this.inputs[`world${Lr}`] = new BL(this.matrixKey, 16 * Lr, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(rr, Lr) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, rr, !0), Lr && this.resources.vertexBufferCreated(this.attributesKey, Lr, !0)
      }
    }
    class yL extends NL {
      constructor(rr, Lr, tr) {
        super(rr), this.mesh = Lr, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const pr = this.inputs;
        let sr = 0;
        for (const {
            size: Cr
          }
          of tr) sr += Cr;
        for (const {
            name: Cr,
            offset: br,
            size: kr,
            type: Sr
          }
          of tr) pr[Cr] = new BL(this.attributesKey, 4 * br, 4 * sr, kr, !0, Sr);
        this.rowStride = sr, rr.uLr.set(Lr, this);
        const Kr = Lr.isVerticesDataPresent;
        Lr.isVerticesDataPresent = (rr, tr) => rr in pr || Kr.call(Lr, rr, tr)
      }
      attach(rr, Lr) {
        this.matrices = rr, this.attributes = Lr, this.bind(rr, Lr), this.mirror(rr, rr.length, rr.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      ktr(rr) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, rr ? 64 * rr : void 0)
      }
      Str() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(rr, Lr) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * rr, 16 * Lr)
      }
      attributeRows(rr, Lr) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, rr * this.rowStride, Lr * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(rr, Lr, tr) {
        const pr = this.mesh._thinInstanceDataStorage;
        pr.matrixData = rr, pr.matrixBufferSize = Lr, pr.worldMatrices = null, pr.instancesCount = tr
      }
    }
    class qL extends NL {
      constructor(rr, Lr, tr) {
        var pr, sr, Kr, Cr;
        super(rr), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (pr = null === tr || void 0 === tr ? void 0 : tr.interleavedKinds) && void 0 !== pr ? pr : null, this.offsets = null !== (sr = null === tr || void 0 === tr ? void 0 : tr.interleavedOffsets) && void 0 !== sr ? sr : [], this.rowStride = null !== (Kr = null === tr || void 0 === tr ? void 0 : tr.interleavedRowStride) && void 0 !== Kr ? Kr : 0, null === (Cr = this.layout) || void 0 === Cr || Cr.forEach(((rr, Lr) => {
          this.inputs[rr] = new BL(this.attributesKey, 4 * this.offsets[Lr], 4 * this.rowStride, tr.strides[rr])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), rr.batchUploads.set(Lr, this), Lr.pM.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(rr) {
        const Lr = this.packedBatch;
        return Lr.renderSelf ? 0 === rr ? this.packedSource : Lr.instances[rr - 1] : Lr.instances[rr]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(rr, Lr, tr, pr) {
        const sr = (Lr.renderSelf ? 1 : 0) + Lr.rows.length;
        if (this.frame = pr, this.count = sr, this.packedSource = rr, this.packedBatch = Lr, 0 === sr) return;
        if (rr.getWorldMatrix(), 16 * sr > this.matrices.length) {
          let rr = this.matrices.length / 16;
          for (; rr < sr;) rr *= 2;
          this.matrices = new Float32Array(16 * rr), this.attributes &&= new Float32Array(rr * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Kr = 0;
        Lr.renderSelf && this.packRow(Kr++, rr, Lr.row, tr);
        for (let Cr = 0; Cr < Lr.rows.length; Cr++) this.packRow(Kr++, Lr.instances[Cr], Lr.rows[Cr], tr);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * sr), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, sr * this.rowStride)
      }
      packRow(rr, Lr, tr, pr) {
        const sr = this.matrices;
        if (tr < 0) sr.set(Lr.getWorldMatrix().m, 16 * rr);
        else
          for (let Sr = 0; Sr < 16; Sr++) sr[16 * rr + Sr] = pr[16 * tr + Sr];
        const Kr = this.attributes;
        if (!Kr) return;
        const Cr = Lr.xG,
          br = this.layout;
        for (let Sr = 0; Sr < br.length; Sr++) {
          var kr;
          const Lr = null !== (kr = Cr[br[Sr]]) && void 0 !== kr ? kr : 0,
            tr = rr * this.rowStride + this.offsets[Sr];
          Lr.toArray ? Lr.toArray(Kr, tr) : Lr.copyToArray ? Lr.copyToArray(Kr, tr) : Kr[tr] = Lr
        }
      }
    }
    class BL {
      constructor(rr, Lr, tr, pr) {
        let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = rr, this.byteOffset = Lr, this.byteStride = tr, this.size = pr, this.instanced = sr, this.type = Kr, this.normalized = Cr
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
    const aL = "CANVAS_ALPHA_ONE",
      eL = `override ${aL}: bool = false;`,
      ZL = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function vL(rr, Lr, tr) {
      var pr;
      let sr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZL;
      const Cr = null !== (pr = Lr._colorFormat) && void 0 !== pr ? pr : "bgra8unorm",
        br = sr ? 15 : 0;
      return tr ? {
        ...rr,
        targets: [{
          format: Cr,
          blend: {
            color: tr,
            alpha: Kr
          },
          writeMask: br
        }]
      } : {
        ...rr,
        constants: {
          ...rr.constants,
          [aL]: 1
        },
        targets: [{
          format: Cr,
          writeMask: br
        }]
      }
    }

    function wL(rr, Lr) {
      rr._renderables.push(Lr)
    }

    function xL(rr) {
      return rr._device
    }

    function jL(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = rr._frameGraph) || void 0 === tr ? void 0 : tr._tasks) && void 0 !== Lr ? Lr : []
    }

    function gL(rr) {
      return rr._currentEncoder
    }

    function cL(rr) {
      return rr.createBindGroupLayout({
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
    const lL = "greater-equal",
      fL = 2e5,
      uL = 1e5,
      HL = new WeakMap;

    function EL(rr, Lr) {
      let tr = HL.get(rr);
      if (!tr) {
        tr = {
          module: rr.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, HL.set(rr, tr)
      }
      const pr = `${Lr._colorFormat}|${Lr._depthStencilFormat}|${Lr._sampleCount}`;
      let sr = tr.pipelines.get(pr);
      if (!sr) {
        var Kr;
        const {
          module: Cr
        } = tr;
        sr = rr.createRenderPipeline({
          label: `placeholder ${pr}`,
          layout: rr.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Cr,
            entryPoint: "v"
          },
          fragment: {
            module: Cr,
            entryPoint: "f",
            targets: [{
              format: null !== (Kr = Lr._colorFormat) && void 0 !== Kr ? Kr : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Lr._depthStencilFormat ? {
            format: Lr._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Lr._sampleCount
          }
        }), tr.pipelines.set(pr, sr)
      }
      return sr
    }

    function YL(rr, Lr, tr) {
      const pr = Lr.eye,
        sr = Lr.viewMatrix;
      rr[0] = pr[0] + sr[2] * tr, rr[1] = pr[1] + sr[6] * tr, rr[2] = pr[2] + sr[10] * tr
    }
    var FL = tr(40197),
      iL = tr(54890),
      nL = tr(39439),
      DL = tr(38449),
      TL = tr(41107);
    const JL = Math.PI,
      WL = JL / 1.95,
      PL = [5e-4 / 94, 125e-7, 5e-4 / 18],
      oL = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((rr => {
        let [Lr, tr] = rr;
        return .434 * JL * Math.pow(2 * JL / Lr, 2) * tr
      }));

    function OL(rr, Lr, tr) {
      const {
        up: pr,
        mieDirectionalG: sr
      } = rr, Kr = 1 - IL(1 - Math.exp(Lr[1] / 45e4), 0, 1), Cr = rr.rayleigh - (1 - Kr), br = Math.hypot(Lr[0], Lr[1], Lr[2]), kr = br > 0 ? 1 / br : 0, Sr = tr.sunDir;
      for (let qr = 0; qr < 3; qr++) Sr[qr] = Lr[qr] * kr;
      const Rr = Sr[0] * pr[0] + Sr[1] * pr[1] + Sr[2] * pr[2],
        Nr = 1e3 * Math.max(0, 1 - Math.exp(-(WL - Math.acos(IL(Rr, -1, 1))) / 1.5));
      tr.sunE = Nr;
      const yr = .2 * rr.turbidity * 1e-17 * rr.mieCoefficient;
      for (let qr = 0; qr < 3; qr++) {
        const rr = PL[qr] * Cr,
          Lr = oL[qr] * yr,
          pr = Nr / (rr + Lr);
        tr.inScatterR[qr] = rr * pr, tr.inScatterM[qr] = Lr * pr, tr.extinctionBeta[qr] = 8400 * rr + 1250 * Lr
      }
      return tr.sunsetMix = IL(Math.pow(1 - Rr, 5), 0, 1), tr.sunDiscE = 19e3 * Nr, tr.mieScale = (1 - sr * sr) / (4 * JL), tr.mieBase = 1 + sr * sr, tr.mieSlope = 2 * sr, tr
    }
    const AL = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const dL = 1 / function(rr) {
      const {
        A: Lr,
        B: tr,
        C: pr,
        D: sr,
        E: Kr,
        F: Cr
      } = AL;
      return (rr * (Lr * rr + pr * tr) + sr * Kr) / (rr * (Lr * rr + tr) + sr * Cr) - Kr / Cr
    }(1e3);

    function IL(rr, Lr, tr) {
      return Math.min(Math.max(rr, Lr), tr)
    }
    const XL = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      ML = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${XL};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      hL = ML.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function mL(rr, Lr) {
      return Lr ? `${Lr}${rr[0].toUpperCase()}${rr.slice(1)}` : rr
    }

    function GL(rr) {
      return ML.replace(new RegExp(`\\b(${hL.join("|")})\\b`, "g"), (Lr => mL(Lr, rr)))
    }

    function QL(rr, Lr, tr) {
      return {
        position: Lr,
        exposure: `${rr}.exposure`,
        turbidity: `${rr}.turbidity`,
        rayleigh: `${rr}.rayleigh`,
        zenithOffset: `${rr}.zenithOffset`,
        tint: tr
      }
    }
    const VL = [128, 64],
      zL = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function UL(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !pr;
      const Kr = rr => mL(rr, pr),
        {
          position: Cr,
          exposure: br,
          turbidity: kr,
          rayleigh: Sr,
          zenithOffset: Rr,
          tint: Nr
        } = Lr,
        yr = `let radiance = ${Kr("earthSkyRadiance")}(${Kr("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${Rr}), ${rr}.sun, ${rr}.up, ${kr}, ${Sr}, ${rr}.mieStrength, ${rr}.mieFocus));`;
      if (!sr) return `\tlet toSky = ${Cr} - ${rr}.viewFrom;\n\t${yr}\n\t${tr} = ${Kr("earthSkyColour")}(radiance, ${br}) * ${Nr};\n`;
      const [qr, Br] = VL, {
        texture: ar,
        sampler: er
      } = !0 === sr ? zL : sr;
      return `\tlet toSky = ${Cr} - ${rr}.viewFrom;\n\tlet cosTheta = dot(toSky, ${rr}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${Rr};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${rr}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${ar}, ${er}, (uv * vec2f(${qr-1}.0, ${Br-1}.0) + 0.5) / vec2f(${qr}.0, ${Br}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Kr("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${yr}\n\t\tlutColour = ${Kr("earthSkyColour")}(radiance, ${br});\n\t}\n\t${tr} = lutColour * ${Nr};\n`
    }

    function rt(rr, Lr) {
      return `fn ${rr}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Lr}.y;\n\tlet fogEnd = ${Lr}.z;\n\tlet fogDensity = ${Lr}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Lr}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${Lr}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${Lr}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var Lt = tr(7927);
    const tt = new Map([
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

    function pt(rr, Lr) {
      const tr = new Map;
      let pr = 0;
      const sr = [],
        Kr = [],
        Cr = [];
      for (const Sr of Lr) {
        var br, kr;
        const Lr = null !== (br = Sr.type.trim().split(/\s+/).pop()) && void 0 !== br ? br : Sr.type,
          Rr = tt.get(Lr);
        if (!Rr) throw new Error(`Lite: no uniform layout for ${Sr.name}: ${Sr.type}`);
        const Nr = null !== (kr = Sr.arraySize) && void 0 !== kr ? kr : 0,
          yr = Nr ? 4 : Rr.align;
        pr = Math.ceil(pr / yr) * yr;
        const qr = Nr ? 4 * Math.ceil(Rr.floats / 4) : Rr.floats;
        if (tr.set(Sr.name, {
            offset: pr,
            floats: Rr.floats,
            arraySize: Nr,
            stride: qr
          }), Nr && Rr.floats <= 2) {
          const Lr = `${rr}_${Cr.length}_strided`;
          Kr.push(`struct ${Lr} {\n\t@size(16) el: ${Rr.wgsl},\n}`), Cr.push(Sr.name), sr.push(`\t@align(16) ${Sr.name}: array<${Lr}, ${Nr}>,`)
        } else Nr ? sr.push(`\t@align(16) ${Sr.name}: array<${Rr.wgsl}, ${Nr}>,`) : sr.push(`\t${Sr.name}: ${Rr.wgsl},`);
        pr += Nr ? qr * Nr : Rr.floats
      }
      return {
        slots: tr,
        floats: Math.max(4, 4 * Math.ceil(pr / 4)),
        wgsl: `${Kr.join("\n")}\nstruct ${rr} {\n${sr.join("\n")}\n}\n`,
        stridedArrays: Cr
      }
    }
    const st = [{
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
      Kt = "BloxdSpSkyUniforms",
      Ct = [{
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
      }, ...st],
      bt = pt(Kt, [...Ct, {
        name: "sunDir",
        type: "vec3"
      }]),
      kt = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      St = 0,
      Rt = 1,
      Nt = 2,
      yt = "bloxdSpSky",
      qt = "bloxdSpScatter",
      Bt = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function et(rr, Lr) {
      const tr = `${DL.k}.lit != 0u`,
        pr = {
          ...Lr,
          luminance: `${rr}.exposure`,
          turbidity: `${rr}.turbidity`,
          rayleigh: `${rr}.rayleigh`,
          yCameraOffset: `${rr}.zenithOffset.y`,
          fogColour: `${rr}.fogColour`,
          sunOpacity: `${rr}.sunOpacity`,
          moonOpacity: `${rr}.moonOpacity`,
          starOpacity: `${rr}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${rr}.skyLightColour, ${tr})`,
          ambientLightColour: `select(vec3f(1.0), ${rr}.ambientLightColour, ${tr})`
        };
      return `BloxdSkyIn(${Bt.map((rr=>pr[rr])).join(", ")})`
    }

    function Zt(rr, Lr, tr) {
      const pr = function(rr, Lr) {
          return {
            position: `${rr}.position`,
            exposure: `${rr}.luminance`,
            turbidity: `${rr}.turbidity`,
            rayleigh: `${rr}.rayleigh`,
            zenithOffset: `vec3f(${Lr}.zenithOffset.x, ${rr}.yCameraOffset, ${Lr}.zenithOffset.z)`,
            tint: `${rr}.tint`
          }
        }("bloxdSpIn", rr),
        sr = QL(rr, pr.position, pr.tint),
        Kr = Object.keys(pr).filter((rr => pr[rr] !== sr[rr])).map((rr => `all(vec3f(${pr[rr]}) == vec3f(${sr[rr]}))`)),
        Cr = UL(rr, sr, "let bloxdSpPlain", !0 === tr ? "" : Lr, tr);
      return `fn ${Lt.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Kr.join(" && ")}) {\n${Cr.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${UL(rr,pr,"let bloxdSpColour",Lr)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const vt = "bloxdSpSkyPixel";

    function wt(rr, Lr) {
      return rr ? `\n\t${vt} = ${Lr};\n` : ""
    }
    const xt = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${yt}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${yt}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${yt}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${yt}.cubeLevel;\n`;

    function jt(rr, Lr) {
      if (!rr) return "";
      const tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!Lr) return `fn ${Lt.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Lt.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${tr}`;
      const pr = DL.f,
        sr = DL.s,
        Kr = yt;
      return `${bt.wgsl}@group(${pr}) @binding(${sr.lookup}) var ${kt.texture}: texture_2d<f32>;\n@group(${pr}) @binding(${sr.lookupSampler}) var ${kt.sampler}: sampler;\n@group(${pr}) @binding(${sr.uniform}) var<uniform> ${Kr}: ${Kt};\n@group(${pr}) @binding(${sr.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${pr}) @binding(${sr.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${vt}: vec2f;\n${GL(qt)}${rt("bloxdSpSkyFog",`${Kr}.fogInfos`)}\n${Zt(yt,qt,kt)}${tr}fn ${Lt.e}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Kr}.kind == ${Rt}.0) {\n${function(rr){return`\t\tlet bloxdSpFrom = ${yt}.viewFrom - ${yt}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${yt}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${yt}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${et(yt,{position:`${yt}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:vt,tint:`${yt}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${rr}(bloxdSpIn).colour;\n`}(rr)}\t}\n\tif (${Kr}.kind == ${Nt}.0) {\n${xt}\t}\n\treturn ${Kr}.clear;\n}\n`
    }
    const gt = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function ct(rr, Lr) {
      const tr = new Map(Lr),
        pr = [],
        sr = [],
        Kr = () => 0 === sr.length || sr[sr.length - 1].active;
      let Cr = null;
      const br = () => {
        const rr = [...tr].filter((rr => {
            let [, Lr] = rr;
            return !0 !== Lr
          })),
          Lr = rr.map((rr => {
            let [Lr] = rr;
            return Lr
          })).join("|");
        Cr = rr.length ? new RegExp(`\\b(${Lr})\\b`, "g") : null
      };
      br();
      for (const kr of rr.split("\n")) {
        const rr = gt.exec(kr);
        if (!rr) {
          Kr() && pr.push(Cr ? lt(kr, Cr, tr) : kr);
          continue
        }
        const Lr = rr[1],
          Sr = rr[2].trim();
        if ("ifdef" === Lr || "ifndef" === Lr || "if" === Lr) {
          const rr = Kr(),
            pr = "if" === Lr ? ft(Sr, tr) : tr.has(Sr) === ("ifdef" === Lr);
          sr.push({
            active: rr && pr,
            parentActive: rr,
            taken: pr
          })
        } else if ("elif" === Lr || "else" === Lr) {
          const rr = sr[sr.length - 1];
          if (!rr) throw new Error(`#${Lr} without #if`);
          const pr = !rr.taken && ("else" === Lr || ft(Sr, tr));
          rr.active = rr.parentActive && pr, rr.taken = rr.taken || pr
        } else if ("endif" === Lr) {
          if (!sr.pop()) throw new Error("#endif without #if")
        } else if (Kr()) {
          const [rr, ...pr] = Sr.split(/\s+/);
          "undef" === Lr ? tr.delete(rr) : tr.set(rr, !pr.length || pr.join(" ")), br()
        }
      }
      if (sr.length) throw new Error("Unterminated #if");
      return pr.join("\n")
    }

    function lt(rr, Lr, tr) {
      return rr.replace(Lr, (rr => {
        const Lr = tr.get(rr);
        return "string" === typeof Lr ? Lr : rr
      }))
    }

    function ft(rr, Lr) {
      var tr;
      const pr = null !== (tr = rr.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== tr ? tr : [];
      let sr = 0;
      const Kr = () => pr[sr],
        Cr = () => pr[sr++],
        br = rr => {
          const tr = /^\d/.test(rr) ? rr : Lr.get(rr);
          return "string" === typeof tr ? parseInt(tr) : Number.NaN
        },
        kr = () => {
          const rr = Cr();
          if ("!" === rr) return !kr();
          if ("(" === rr) {
            const rr = Rr();
            return Cr(), rr
          }
          if ("defined" === rr) {
            const rr = "(" === Kr();
            rr && Cr();
            const tr = Cr();
            return rr && Cr(), Lr.has(tr)
          }
          const tr = Kr();
          if ("==" === tr || "!=" === tr || ">" === tr || "<" === tr || ">=" === tr || "<=" === tr) {
            Cr();
            const Lr = br(rr),
              pr = br(Cr());
            if (Number.isNaN(Lr) || Number.isNaN(pr)) return !1;
            switch (tr) {
              case "==":
                return Lr === pr;
              case "!=":
                return Lr !== pr;
              case ">":
                return Lr > pr;
              case "<":
                return Lr < pr;
              case ">=":
                return Lr >= pr;
              default:
                return Lr <= pr
            }
          }
          return Lr.has(rr)
        },
        Sr = () => {
          let rr = kr();
          for (;
            "&&" === Kr();) {
            Cr();
            const Lr = kr();
            rr = rr && Lr
          }
          return rr
        },
        Rr = () => {
          let rr = Sr();
          for (;
            "||" === Kr();) {
            Cr();
            const Lr = Sr();
            rr = rr || Lr
          }
          return rr
        },
        Nr = Rr();
      if (sr !== pr.length) throw new Error(`Cannot evaluate #if ${rr}`);
      return Nr
    }
    var ut = tr(39542),
      Ht = tr(39656),
      Et = tr(39661);
    const Yt = 32,
      Ft = [10, 3, 10],
      it = [21, 7, 21],
      nt = it[0] * it[1] * it[2],
      Dt = 0,
      Tt = 1,
      Jt = 2,
      Wt = 3,
      Pt = 64,
      ot = 512,
      Ot = 4 * nt,
      At = 1536,
      dt = Ot + nt * At,
      It = 1073741824,
      Xt = dt + 1;

    function Mt(rr, Lr) {
      const tr = rr % Lr;
      return tr < 0 ? tr + Lr : tr
    }

    function ht(rr, Lr, tr) {
      return pr = Mt(rr, it[0]), sr = Mt(Lr, it[1]), Kr = Mt(tr, it[2]), pr + it[0] * (sr + it[1] * Kr);
      var pr, sr, Kr
    }

    function mt(rr, Lr, tr) {
      return rr + 8 * (Lr + 8 * tr)
    }

    function Gt(rr, Lr, tr) {
      return rr + 4 * (Lr + 4 * tr)
    }
    const Qt = 65535,
      Vt = 0,
      zt = 1,
      Ut = 2,
      rp = 3;

    function Lp(rr) {
      return Math.ceil(rr * rr / 32)
    }
    const tp = 8192,
      pp = 1 << 18,
      sp = 65536,
      Kp = 294912,
      Cp = 128,
      bp = 4096,
      kp = 16,
      Sp = 16385,
      Rp = 81921,
      Np = 147457,
      yp = 4194304;
    const qp = [0, 0, 0],
      Bp = [0, 0, 0];

    function ap(rr, Lr, tr, pr) {
      ! function(rr, Lr, tr) {
        const [pr, sr, Kr] = [rr[0], rr[1], rr[2]];
        let Cr, br, kr;
        Math.abs(sr) < .99 ? (Cr = Kr, br = 0, kr = -pr) : (Cr = -sr, br = pr, kr = 0);
        const Sr = Math.hypot(Cr, br, kr);
        Lr[0] = Cr / Sr, Lr[1] = br / Sr, Lr[2] = kr / Sr, tr[0] = sr * Lr[2] - Kr * Lr[1], tr[1] = Kr * Lr[0] - pr * Lr[2], tr[2] = pr * Lr[1] - sr * Lr[0]
      }(pr, qp, Bp);
      const sr = 1 / 32;
      for (const [Kr, Cr] of [
          [0, qp],
          [4, Bp]
        ]) {
        for (let tr = 0; tr < 3; tr++) rr[Lr + Kr + tr] = Cr[tr] * sr;
        rr[Lr + Kr + 3] = -(Cr[0] * tr[0] + Cr[1] * tr[1] + Cr[2] * tr[2]) * sr
      }
    }
    class ep {
      constructor() {
        this.words = new Uint32Array(Np), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      FN(rr, Lr) {
        this.parts = 0, this.refs = 0, this.view = rr, this.viewAt = Lr;
        const tr = rr[Lr + 1] * rr[Lr + 6] - rr[Lr + 2] * rr[Lr + 5],
          pr = rr[Lr + 2] * rr[Lr + 4] - rr[Lr] * rr[Lr + 6],
          sr = rr[Lr] * rr[Lr + 5] - rr[Lr + 1] * rr[Lr + 4],
          Kr = Math.hypot(tr, pr, sr) || 1;
        this.light[0] = tr / Kr, this.light[1] = pr / Kr, this.light[2] = sr / Kr
      }
      add(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= bp || ! function(rr, Lr, tr) {
            const pr = rr[Lr],
              sr = rr[Lr + 1],
              Kr = rr[Lr + 2],
              Cr = rr[Lr + 3],
              br = rr[Lr + 4],
              kr = rr[Lr + 5],
              Sr = rr[Lr + 6],
              Rr = rr[Lr + 7],
              Nr = rr[Lr + 8],
              yr = rr[Lr + 9],
              qr = rr[Lr + 10],
              Br = rr[Lr + 11],
              ar = rr[Lr + 12],
              er = rr[Lr + 13],
              Zr = rr[Lr + 14],
              vr = rr[Lr + 15],
              wr = pr * kr - sr * br,
              xr = pr * Sr - Kr * br,
              jr = pr * Rr - Cr * br,
              gr = sr * Sr - Kr * kr,
              cr = sr * Rr - Cr * kr,
              lr = Kr * Rr - Cr * Sr,
              fr = Nr * er - yr * ar,
              ur = Nr * Zr - qr * ar,
              Hr = Nr * vr - Br * ar,
              Er = yr * Zr - qr * er,
              Yr = yr * vr - Br * er,
              Fr = qr * vr - Br * Zr,
              ir = wr * Fr - xr * Yr + jr * Er + gr * Hr - cr * ur + lr * fr;
            if (!(Math.abs(ir) > 1e-12)) return !1;
            const nr = 1 / ir;
            return tr[0] = (kr * Fr - Sr * Yr + Rr * Er) * nr, tr[1] = (Kr * Yr - sr * Fr - Cr * Er) * nr, tr[2] = (er * lr - Zr * cr + vr * gr) * nr, tr[3] = (qr * cr - yr * lr - Br * gr) * nr, tr[4] = (Sr * Hr - br * Fr - Rr * ur) * nr, tr[5] = (pr * Fr - Kr * Hr + Cr * ur) * nr, tr[6] = (Zr * jr - ar * lr - vr * xr) * nr, tr[7] = (Nr * lr - qr * jr + Br * xr) * nr, tr[8] = (br * Yr - kr * Hr + Rr * fr) * nr, tr[9] = (sr * Hr - pr * Yr - Cr * fr) * nr, tr[10] = (ar * cr - er * jr + vr * wr) * nr, tr[11] = (yr * jr - Nr * cr - Br * wr) * nr, tr[12] = (kr * ur - br * Er - Sr * fr) * nr, tr[13] = (pr * Er - sr * ur + Kr * fr) * nr, tr[14] = (er * xr - ar * gr - Zr * wr) * nr, tr[15] = (Nr * gr - yr * xr + qr * wr) * nr, !0
          }(Lr, tr, this.inverse)) return;
        const {
          view: pr,
          viewAt: sr
        } = this, Kr = tr;
        let Cr = 1 / 0,
          br = 1 / 0,
          kr = -1 / 0,
          Sr = -1 / 0,
          Rr = -1 / 0;
        const [Nr, yr, qr] = this.light;
        for (let jr = 0; jr < 8; jr++) {
          const tr = 1 & jr ? rr.hi[0] : rr.lo[0],
            Br = 2 & jr ? rr.hi[1] : rr.lo[1],
            ar = 4 & jr ? rr.hi[2] : rr.lo[2],
            er = tr * Lr[Kr] + Br * Lr[Kr + 4] + ar * Lr[Kr + 8] + Lr[Kr + 12],
            Zr = tr * Lr[Kr + 1] + Br * Lr[Kr + 5] + ar * Lr[Kr + 9] + Lr[Kr + 13],
            vr = tr * Lr[Kr + 2] + Br * Lr[Kr + 6] + ar * Lr[Kr + 10] + Lr[Kr + 14],
            wr = pr[sr] * er + pr[sr + 1] * Zr + pr[sr + 2] * vr + pr[sr + 3],
            xr = pr[sr + 4] * er + pr[sr + 5] * Zr + pr[sr + 6] * vr + pr[sr + 7];
          Cr = Math.min(Cr, wr), br = Math.min(br, xr), kr = Math.max(kr, wr), Sr = Math.max(Sr, xr), Rr = Math.max(Rr, Nr * er + yr * Zr + qr * vr)
        }
        if (kr < -1 || Sr < -1 || Cr >= 1 || br >= 1) return;
        const Br = this.parts++,
          ar = this.rects;
        ar[4 * Br] = Zp(Cr), ar[4 * Br + 1] = Zp(br), ar[4 * Br + 2] = Zp(kr), ar[4 * Br + 3] = Zp(Sr);
        const er = this.inverse,
          {
            cell: Zr,
            dims: vr,
            lo: wr
          } = rr,
          xr = Rp + Br * kp;
        for (let jr = 0; jr < 3; jr++) this.floats[xr + 4 * jr] = er[jr] / Zr, this.floats[xr + 4 * jr + 1] = er[4 + jr] / Zr, this.floats[xr + 4 * jr + 2] = er[8 + jr] / Zr, this.floats[xr + 4 * jr + 3] = (er[12 + jr] - wr[jr]) / Zr;
        this.words[xr + 12] = rr.at, this.floats[xr + 13] = Rr + .001 * (1 + Math.abs(Rr)), this.words[xr + 14] = vr[0] | vr[1] << 8 | vr[2] << 16
      }
      finish() {
        const rr = Cp,
          {
            counts: Lr,
            rects: tr,
            words: pr
          } = this;
        Lr.fill(0);
        let sr = 0,
          Kr = 0;
        for (; Kr < this.parts; Kr++) {
          const pr = 4 * Kr,
            Cr = (tr[pr + 2] - tr[pr] + 1) * (tr[pr + 3] - tr[pr + 1] + 1);
          if (sr + Cr > 65536) break;
          sr += Cr;
          for (let sr = tr[pr + 1]; sr <= tr[pr + 3]; sr++)
            for (let Kr = tr[pr]; Kr <= tr[pr + 2]; Kr++) Lr[sr * rr + Kr]++
        }
        let Cr = 0;
        for (let kr = 0; kr < 16384; kr++) pr[kr] = Cr, Cr += Lr[kr], Lr[kr] = pr[kr];
        pr[16384] = Cr;
        for (let kr = 0; kr < Kr; kr++) {
          const sr = 4 * kr;
          for (let Kr = tr[sr + 1]; Kr <= tr[sr + 3]; Kr++)
            for (let Cr = tr[sr]; Cr <= tr[sr + 2]; Cr++) pr[Sp + Lr[Kr * rr + Cr]++] = kr
        }
        const br = this.floats;
        for (let kr = 0; kr < 16384; kr++) {
          const rr = Sp + pr[kr],
            Lr = rr + Math.min(pr[kr + 1] - pr[kr], 64);
          for (let tr = rr + 1; tr < Lr; tr++) {
            const Lr = pr[tr],
              sr = br[81934 + Lr * kp];
            let Kr = tr - 1;
            for (; Kr >= rr && br[81934 + pr[Kr] * kp] < sr; Kr--) pr[Kr + 1] = pr[Kr];
            pr[Kr + 1] = Lr
          }
        }
        this.refs = sr
      }
    }

    function Zp(rr) {
      return Math.min(127, Math.max(0, Math.floor((.5 * rr + .5) * Cp)))
    }

    function vp(rr, Lr, tr, pr, sr) {
      for (let Kr = 0; Kr < 4; Kr++)
        for (let Cr = 0; Cr < 4; Cr++) sr[4 * Kr + Cr] = rr[Lr + 4 * Kr] * tr[pr + Cr] + rr[Lr + 4 * Kr + 1] * tr[pr + 4 + Cr] + rr[Lr + 4 * Kr + 2] * tr[pr + 8 + Cr] + rr[Lr + 4 * Kr + 3] * tr[pr + 12 + Cr]
    }

    function wp(rr, Lr, tr, pr, sr) {
      const Kr = rr[0] - Lr,
        Cr = rr[1] - tr,
        br = rr[2] - pr,
        kr = rr[3] - Lr,
        Sr = rr[4] - tr,
        Rr = rr[5] - pr,
        Nr = rr[6] - Lr,
        yr = rr[7] - tr,
        qr = rr[8] - pr;
      if (Math.min(Kr, kr, Nr) > sr || Math.max(Kr, kr, Nr) < -sr) return !1;
      if (Math.min(Cr, Sr, yr) > sr || Math.max(Cr, Sr, yr) < -sr) return !1;
      if (Math.min(br, Rr, qr) > sr || Math.max(br, Rr, qr) < -sr) return !1;
      const Br = kr - Kr,
        ar = Sr - Cr,
        er = Rr - br,
        Zr = Nr - kr,
        vr = yr - Sr,
        wr = qr - Rr,
        xr = ar * wr - er * vr,
        jr = er * Zr - Br * wr,
        gr = Br * vr - ar * Zr;
      if (Math.abs(xr * Kr + jr * Cr + gr * br) > sr * (Math.abs(xr) + Math.abs(jr) + Math.abs(gr))) return !1;
      const cr = [Br, ar, er, Zr, vr, wr, Kr - Nr, Cr - yr, br - qr];
      for (let lr = 0; lr < 3; lr++) {
        const rr = cr[3 * lr],
          Lr = cr[3 * lr + 1],
          tr = cr[3 * lr + 2];
        for (let pr = 0; pr < 3; pr++) {
          const Br = 0 === pr ? 0 : 1 === pr ? tr : -Lr,
            ar = 0 === pr ? -tr : 1 === pr ? 0 : rr,
            er = 0 === pr ? Lr : 1 === pr ? -rr : 0,
            Zr = Br * Kr + ar * Cr + er * br,
            vr = Br * kr + ar * Sr + er * Rr,
            wr = Br * Nr + ar * yr + er * qr,
            xr = sr * (Math.abs(Br) + Math.abs(ar) + Math.abs(er));
          if (Math.min(Zr, vr, wr) > xr || Math.max(Zr, vr, wr) < -xr) return !1
        }
      }
      return !0
    }
    const xp = new Float32Array(1);
    new Uint32Array(xp.buffer);
    var jp = tr(41120);

    function gp(rr) {
      const [Lr, tr, pr] = jp.q;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${rr.group}) @binding(${rr.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Lr-1}, ${tr-1}, ${pr-1});\n}\n`
    }

    function cp(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [sr, Kr, Cr] = it, [br, kr, Sr] = Ft, Rr = Math.log2(Yt), Nr = pr ? "var<private> bloxdSpCrossed: bool;\n" : "", yr = pr ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${rr.group}) @binding(${rr.qq}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${rr.group}) @binding(${rr.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${tr?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Nr}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${zt}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${Ut}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${tr?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${rp}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${sr}, ${Kr}, ${Cr});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${sr} * (s.y + ${Kr} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${br}, ${kr}, ${Sr}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Rr}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Wt}u) {\n\t\treturn named && state == ${Jt}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Ot}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${dt}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Lr?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Lr?`\t\tif (exits && step > 0 && step % ${Hp} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Rr}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Dt}u || kind == ${Tt}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Jt}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Ot}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${yr}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const lp = {
      group: 0,
      uniform: 0,
      qq: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function fp() {
      const rr = lp;
      return `${gp(rr)}${cp(rr,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${jp.e}>,\n}\n@group(${rr.group}) @binding(${rr.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${rr.group}) @binding(${rr.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${jp.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${jp.e}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${jp.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const Hp = 2;
    const Ep = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function Yp(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const pr = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Lr.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        sr = "trace" === tr || "lit" === tr,
        Kr = "maskEdge" === tr ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Cr = sr ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Lr.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Lr.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===tr?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Kr};\n`,
        br = rr.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${sr?function(){const[rr,Lr,tr]=jp.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${rr}.0, ${Lr}.0, ${tr}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Cr}}\n` : "",
        kr = rr.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Lr.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Lr.renderOffset});\n}\n${function(rr){const[Lr,tr,pr]=jp.q;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${Lr}.0, ${tr}.0, ${pr}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${rr.eyePosition} - vec3f(bloxdSpLo - ${rr.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${rr.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(Lr)}` : "";
      return `${pr}${br}${kr}`
    }
    const Fp = "bloxdSpOwnTexture";

    function ip(rr) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${rr.texture}) - 1u)))`
    }
    const np = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((rr => {
        const Lr = (rr, Lr) => 0 === rr ? `-bloxdSpStep.${Lr}` : 1 === rr ? "0.0" : `bloxdSpStep.${Lr}`;
        return `vec2f(${Lr(rr%3,"x")}, ${Lr(Math.floor(rr/3),"y")})`
      })),
      Dp = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const Tp = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${FL.f.map((rr=>{let[Lr,tr]=rr;return`\tbloxdSpOut.${Lr} = (bloxdSpWord & ${tr}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Jp(rr) {
      return `bloxdSpFlags(${rr})`
    }
    const Wp = `${DL.k}.eyePosition`;

    function Pp(rr, Lr, tr, pr, sr) {
      const Kr = rr.indexOf(Lr);
      if (Kr < 0 || rr.indexOf(Lr, Kr + 1) >= 0) throw new Error(`Lite's ${sr} program changed at the shader pack ${pr} hook: ${Kr<0?"no":"more than one"} anchor (lite/${sr}ShaderPack.ts)`);
      return rr.slice(0, Kr) + tr + rr.slice(Kr + Lr.length)
    }

    function op(rr) {
      return rr.sunShadow || rr.airShadow
    }

    function Op(rr, Lr) {
      return Lr && op(rr)
    }
    const Ap = {
      group: DL.f,
      ...DL.w
    };

    function dp(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!op(rr)) return "";
      if (Lr) {
        const Lr = Ap,
          sr = "trace" === tr || "lit" === tr;
        let Kr = "";
        rr.sunShadow && (Kr = sr ? `${cp(Lr,!0,"lit"===tr)}${pr=Lr,`@group(${pr.group}) @binding(${pr.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${pr.group}) @binding(${pr.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(rr, Lr, tr) {
          const pr = `@group(${rr}) @binding(${Lr}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return tr ? `${pr}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Ep}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((rr=>`\t{\n\t\tlet o = vec2i(${rr});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : pr
        }(Lr.group, DL.A, "maskEdge" === tr));
        const Cr = {
          shadowDirection: `${DL.k}.shadowDirection`,
          renderOffset: `${DL.k}.renderOffset`,
          eyePosition: `${DL.k}.eyePosition`
        };
        return `${gp(Lr)}${Kr}${function(rr){const[Lr,tr,pr]=jp.q;return`@group(${rr.group}) @binding(${rr.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${rr.group}) @binding(${rr.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Lr}.0, ${tr}.0, ${pr}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Lr)}${Yp(rr,Cr,tr)}`
      }
      var pr;
      return `${rr.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${rr.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function Ip(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Lr) return "";
      const Kr = (Cr = "fragmentInputs.vPositionW", br = rr.sunShadow ? {
        normal: tr,
        flags: pr
      } : null, `\n\tbloxdSpShadowPosition = ${Cr};\n${br?`\tbloxdSpShadowNormal = normalize(${br.normal});\n\tbloxdSpShadowEmissive = (${br.flags} & ${FL.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${br.flags} & ${FL.h}u) != 0u;\n`:""}`);
      var Cr, br;
      return rr.sunShadow && ("mask" === sr || "maskEdge" === sr) ? `${Kr}${kr="fragmentInputs.position",Sr="maskEdge"===sr,`\n\tbloxdSpShadowPixel = vec2i(${kr}.xy);\n${Sr?`\tbloxdSpShadowZ = ${kr}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${kr}.z), dpdy(${kr}.z));\n`:""}`}` : Kr;
      var kr, Sr
    }
    const Xp = "bloxdSpTextureRotation",
      Mp = "bloxdSpTextureLayers",
      hp = "bloxdSpOwnLayer",
      mp = `@group(${DL.f}) @binding(${DL.E}) var<storage, read> ${Mp}: array<u32>;\n`;

    function Gp(rr) {
      const Lr = "vertexOutputs.vPackTexture";
      return `\t${Lr} = ${Mp}[min(u32(${rr}), arrayLength(&${Mp}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Lr} |= select(0u, 0x80000000u, (${Lr} & 0xffffu) == u32(${rr}) + 1u);\n`:""}`
    }

    function Qp(rr) {
      return void 0 !== rr.uv
    }

    function Vp(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const tr = function(rr) {
        if (!rr) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (Qp(rr)) return function(rr) {
          const {
            texture: Lr,
            cells: tr,
            layers: pr
          } = rr, sr = `textureDimensions(${Lr}, bloxdSpLevel)`, Kr = tr ? `max(vec2u(vec2f(${sr}) / ${tr}), vec2u(1u))` : sr, Cr = tr ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Kr};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${tr}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${tr}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Lr}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${sr} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Kr};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Lr}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let br;
          if (tr)
            if (1 === pr.length) br = `\treturn bloxdSpOwnTexel(${pr[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const rr = pr.length - 1;
              br = `\tvar bloxdSpColour = bloxdSpOwnTexel(${pr[rr]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let Lr = rr - 1; Lr >= 0; Lr--) br += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${pr[Lr]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              br += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else br = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${rr.id?`var<private> ${Fp}: u32;\n`:""}${Cr}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${ip(rr)};\n\treturn ${Kr};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${rr.id?Fp:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${ip(rr)};\n${br}}\n`
        }(rr);
        const Lr = rr,
          tr = rr => {
            const tr = rr > 0 ? `bloxdSpLayer - ${Lr.layers*rr}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${rr}, ${Lr.sampler}, bloxdSpTurned, ${tr}, round(bloxdSpMipLevel));`
          };
        let pr = "";
        for (let Kr = 0; Kr < Lr.count - 1; Kr++) pr += `\tif (bloxdSpLayer < ${Lr.layers*(Kr+1)}u) {\n\t\t${tr(Kr)}\n\t}\n`;
        const sr = Lr.ownLayer ? `var<private> ${Fp}: u32;\nvar<private> ${hp}: f32;\n` : "";
        return `var<private> ${Xp}: u32;\n${sr}${mp}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Xp} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Xp} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Xp} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${zp(Lr)}${pr}\t${tr(Lr.count-1)}\n}\n`
      }(rr);
      return Lr.includes("bloxdTexelNeighbourhood") ? `${tr}${rr&&!Qp(rr)?function(rr,Lr,tr){const pr=np.map(((rr,Lr)=>`\tlet bloxdSpTurned${Lr} = bloxdSpTurn(bloxdSpUv + ${rr});\n`)),sr=(Lr,tr)=>{const pr=Lr>0?`bloxdSpLayer - ${rr.layers*Lr}u`:"bloxdSpLayer",sr=np.map(((sr,Kr)=>`${tr}\ttextureSampleLevel(textureAtlas${Lr}, ${rr.sampler}, bloxdSpTurned${Kr}, ${pr}, bloxdSpLevel),\n`));return`${tr}return array<vec4f, 9>(\n${sr.join("")}${tr});\n`};let Kr="";for(let Cr=0;Cr<rr.count-1;Cr++)Kr+=`\
      tif(bloxdSpLayer < $ {
          rr.layers * (Cr + 1)
        }
        u) {
        \
        n$ {
          sr(Cr, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          tr
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Dp
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        pr.join("")
      }
      $ {
        Lr
      }
      $ {
        Kr
      }
      $ {
        sr(rr.count - 1, "\t")
      }
    }\
    n`}(rr,zp(rr),Xp):function(){const rr=np.map((rr=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      rr
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Dp
    }\
    treturn array < vec4f, 9 > (\n$ {
        rr.join("")
      }\
      t);\
    n
  }\
  n`}()}`: tr
}

function zp(rr) {
  if (!rr.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const Lr = rr.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return rr.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${hp}));\n\tif (bloxdSpTextureId != ${Fp}) {${Lr.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Lr}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function Up(rr, Lr, tr) {
  return !!rr.surface && "bloxdDefaultSurface" !== rr.surface && function(rr, Lr) {
    return "liquid" === Lr || !rr
  }(Lr, tr)
}

function rs(rr, Lr) {
  return rr.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Lr.vertexLocalPosition}, ${Jp(Lr.vertexFlags)});\n\t\tlet bloxdSpVertex = ${rr.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Ls(rr, Lr, tr, pr, sr) {
  if (!rr.surface) return "";
  const Kr = (rr, Lr) => `\n\tlet bloxdSpTexelUV = ${rr};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Lr}) - 1u));`;
  let Cr = "",
    br = "0u, 0u, vec2f(0.0), 0.0";
  const kr = pr && Qp(pr) ? pr : null,
    Sr = pr && !Qp(pr) ? pr : null;
  if (kr) {
    Cr = `${kr.id?`\n\tlet bloxdSpTexture = ${kr.id};\n\t${Fp} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${kr.uv};${Kr(function(rr,Lr){var tr;return`${null!==(tr=rr.levelUv)&&void 0!==tr?tr:rr.cells?`${Lr} / ${rr.cells}`:Lr} * vec2f(textureDimensions(${rr.texture}))`}(kr,"bloxdSpUv"),kr.texture)}`, br = (kr.id ? `${Fp}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (Sr) {
    Cr = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${Sr.ownLayer?`\n\t${Xp} = (bloxdSpTexture >> 16u) & 3u;\n\t${Fp} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${hp} = ${Sr.ownLayer};`:`\n\t${Xp} = bloxdSpTexture >> 16u;`}${Kr(`fragmentInputs.vMainUV1 * ${(0,ut.tb)(Sr.width)}`,"textureAtlas0")}`, br = `bloxdSpTexture & 0xffffu, ${Xp}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const Rr = sr.overlayColour,
    Nr = Rr ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    yr = "bloxdDefaultSurface" !== rr.surface || Rr ? `\n\tbaseColor = vec4f(${Nr}, baseColor.a);` : "",
    qr = Up(rr, Lr, tr) ? `\n\t${sr.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Cr}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${sr.alpha}, ${sr.enchantTier}, ${sr.enchantColour}, ${sr.enchantSpeed}, ${null!==Rr&&void 0!==Rr?Rr:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${sr.normal}, ${sr.localPosition}, ${Jp(sr.flags)}, ${br});\n\tlet bloxdSpSurface = ${rr.surface}(bloxdSpSurfaceIn);${yr}${qr}\n`
}
const ts = "bloxdSpLightIn";

function ps(rr, Lr, tr, pr) {
  if (!rr.light) return "";
  const {
    lambert: sr,
    diffuse: Kr,
    emissive: Cr,
    ambient: br,
    fogColour: kr,
    fogAlpha: Sr,
    normal: Rr,
    glow: Nr
  } = pr, yr = [`${ut.j}.rgb`, `${ut.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", ut.f], qr = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function Br(rr, Lr) {
    return null === Nr ? rr : `mix(${rr}, ${Lr}, ${Nr})`
  }
  const ar = (Lr ? yr.map(((rr, Lr) => Br(rr, qr[Lr]))) : qr).join(", "),
    er = tr ? Br(sr, "0.0") : "0.0";
  return `\tvar ${ts} = BloxdLightIn(vec3f(0.0), ${er}, ${Kr}, ${Br(Cr,"vec3f(1.0)")}, ${br}, ${ar}, ${kr}, ${Sr}, fragmentInputs.vPositionW, ${Rr}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${ts}.litColour = bloxdLitColour(bloxdSpSurface, ${ts});\n`
}

function ss(rr) {
  return rr.light ? `\n\t{\n\t\tlet bloxdSpLight = ${rr.light}(bloxdSpSurface, ${ts});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Ks = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  Cs = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  bs = "\treturn color;\n}",
  ks = {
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
const Ss = Object.freeze({});

function Rs(rr) {
  var Lr;
  return !(null === (Lr = (0, TL.c)(rr)) || void 0 === Lr || !Lr.sceneDepth)
}

function Ns(rr) {
  const Lr = (0, TL.c)(rr);
  return !!Lr && Up(Lr.hooks, Lr.strict, Lr.program)
}

function ys(rr) {
  return rr.animated && qs(rr).texel
}

function qs(rr) {
  return (0, TL.b)(rr.packVariant, rr.liquid ? "liquid" : "terrain")
}

function Bs(rr, Lr, tr, pr) {
  return Pp(rr, Lr, tr, pr, "terrain")
}

function as(rr, Lr, tr) {
  let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Kr = qs(rr),
    {
      hooks: Cr
    } = Kr,
    br = Op(Kr, pr),
    kr = "edge" === sr ? "maskEdge" : "plain" === sr ? "mask" : "trace",
    Sr = rs(Cr, ks);
  Sr && (Lr = Bs(Lr, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${Sr}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const Rr = "atlas" === rr.texture ? {
      count: rr.atlasCount,
      layers: rr.atlasLayers,
      width: rr.sLr,
      sampler: "atlasSampler",
      frame: rr.animated ? tr : null,
      ownLayer: ys(rr) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Nr = `${wt(Kr.sky,"fragmentInputs.position.xy")}${Kr.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${Ip(Kr,br,ks.normal,ks.flags,kr)}${Ls(Cr,Kr.strict,Kr.program,Rr,ks)}`;
  Nr && (Lr = Bs(Lr, Ks, `${Ks.slice(0,-1)}${Nr}`, "surface"));
  const yr = ss(Cr);
  yr && (Lr = Bs(Lr, Cs, `${ps(Cr,rr.lighting,rr.dirLightCount>0,ks)}${Cs}`, "light input"), Lr = Bs(Lr, bs, `${yr.slice(1)}${bs}`, "light"));
  const qr = `${Kr.sceneDepth?`@group(${DL.f}) @binding(${DL.r}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${Wp};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${dp(Kr,br,kr)}${jt(Kr.sky,!0,Kr.stars)}${Vp(Rr,Kr.code)}`;
  return `${(0,DL.H)()}${qr}${Tp}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Kr.code}${Lr}`
}
const es = gr.d.WGSL;

function Zs(rr) {
  return void 0 !== rr.packVariant
}
const vs = {
    gSr: 0,
    cSr: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  ws = vs.aoLevels + 4,
  xs = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  gs = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  cs = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  ls = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  fs = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  us = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  Hs = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  Es = 0,
  Ys = 3,
  Fs = 4,
  is = 5,
  ns = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${Ht.e}, ${Ht.e}, corner == 0u || corner == 3u);\n\tlet dv = select(-${Ht.e}, ${Ht.e}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  Ds = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((rr=>Et.b>>rr&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Ts = {
  ON: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: rr => `animDataPerTex[${rr}]`
};

function Ws(rr, Lr) {
  let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ts;
  return `\n\tlet atlasIdxIn = ${rr};\n\tlet animTick = ${tr.ON};\n\tlet animTickStride = ${tr.stride};\n\tlet numAnimTextures = ${tr.count};\n\t${(0,cr.e)(gr.d.WGSL,tr.perTexture)}\n\t${Lr}animLayer;\n`
}

function Ps(rr) {
  const Lr = (Lr, tr) => {
    const pr = Lr > 0 ? `fragmentInputs.texAtlasIndex - ${rr.atlasLayers.toFixed(1)} * ${Lr.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${tr?"textureSampleLevel":"textureSample"}(textureAtlas${Lr}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${pr}))${tr?", atlasLod":""})`
  };
  if (1 === rr.atlasCount) return `baseColor = ${Lr(0,!1)};`;
  let tr = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,ut.tb)(rr.sLr)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let pr = 0; pr < rr.atlasCount; pr++) {
    const sr = rr.atlasLayers * (pr + 1) - .5;
    tr += `${pr>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,ut.tb)(sr)}) {\n\t\tbaseColor = ${Lr(pr,!0)};\n\t}`
  }
  return tr
}

function os(rr) {
  return `terrain-${rr.texture}${"atlas"===rr.texture?rr.atlasCount:""}${rr.animated?"-anim":""}${rr.alphaTest?"-test":""}${rr.lighting?"-lit":""}-dir${rr.dirLightCount}${rr.packed?"-packed":""}${Zs(rr)?`-sp${rr.packVariant}`:""}${rr.liquid?"-liquid":""}${rr.resting?"-rest":""}`
}

function Os(rr) {
  let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const pr = function(rr) {
    let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const tr = "none" !== rr.texture,
      pr = "atlas" === rr.texture,
      sr = rr.dirLightCount > 0,
      Kr = Zs(rr);
    if (rr.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${rr.dirLightCount}`);
    let Cr = 1,
      br = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (pr) {
      rr.animated && (br += `@group(2) @binding(${Cr++}) var<storage, read> animDataPerTex: array<f32>;\n`), br += `@group(2) @binding(${Cr++}) var atlasSampler: sampler;\n`;
      for (let Lr = 0; Lr < rr.atlasCount; Lr++) br += `@group(2) @binding(${Cr++}) var textureAtlas${Lr}: texture_2d_array<f32>;\n`
    } else "single" === rr.texture && (br += `@group(2) @binding(${Cr++}) var diffuseSamplerSampler: sampler;\n`, br += `@group(2) @binding(${Cr++}) var diffuseSampler: texture_2d<f32>;\n`);
    const kr = function(rr) {
        const Lr = Hs,
          tr = "none" !== rr.texture,
          pr = "atlas" === rr.texture,
          sr = Zs(rr),
          Kr = rr.dirLightCount > 0;
        return rr.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${tr?"uv: vec2f,":""}\n\t${pr?"texAtlasIndices: f32,":""}\n\t${rr.lighting?"aPackedLightLevels: f32,":""}\n\t${sr?"blockFlagWords: vec2u,":""}\n}\n${ns}\n${Ds}\n${"single"===rr.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${tr?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===rr.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${pr?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${rr.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${sr?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Kr?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Lr.position}) position: vec3f,\n\t@location(${Lr.normal}) normal: vec4f,\n\t@location(${Lr.color}) color: vec4f,\n\t${tr?`@location(${Lr.uv}) uv: vec2f,`:""}\n\t${rr.lighting?`@location(${Lr.packedLight}) aPackedLightLevels: f32,`:""}\n\t${sr?`@location(${Lr.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Kr ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(rr),
      Sr = `\n${ls}\n${gs}\n${cs}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${br}\n${eL}\n${kr.declarations}\nstruct Varyings {\n\t${"none"===Lr?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${rr.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${sr?"@location(5) vTerrainLambert: f32,":""}\n\t${tr?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${pr?"@location(7) texAtlasIndex: f32,":""}\n\t${rr.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Kr?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Kr&&pr?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${rr.resting?"":(0,ut.u)(es)}\n${us}\n\n@vertex\nfn mainVertex(${kr.parameter}) -> Varyings {\n\t${kr.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Kr?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${FL.b.placed}u;`:""}\n\t${Kr&&pr?function(rr){return Gp("vertexInputs.texAtlasIndices",ys(rr)).trim()}(rr):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${rr.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${tr?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${pr?function(rr){return rr?Ws("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(rr.animated):""}\n\t${"single"===rr.texture&&rr.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,ut.cb)(es)}\n\t${(0,ut.L)(es,rr.dirLightCount)}\n\t${sr?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${rr.resting?"":fs}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${pr?Ps(rr):""}\n\t${"single"===rr.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${tr?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${rr.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${sr?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${aL}));\n\t${Zs(rr)?(0,ut.mb)(gr.d.WGSL):(0,ut.R)(es)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      Rr = new Set;
    rr.lighting && Rr.add("BLOXD_LIGHTING");
    sr && Rr.add("BLOXD_TERRAIN_DIRECTIONAL");
    return ct(Sr, new Map([...Rr].map((rr => [rr, !0]))))
  }(rr, tr);
  if (!Zs(rr)) return pr;
  const sr = as(rr, pr, Ws, Lr, tr);
  return "none" === tr ? sr : `${sr}${function(rr){const Lr="none"!==rr.texture&&rr.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${rr.resting?"":fs}\n\t${rr.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Lr&&"atlas"===rr.texture?Ps(rr):""}\n\t${Lr&&"single"===rr.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Lr?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${FL.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(rr)}`
}
const As = [{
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
  ds = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Is = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Xs(rr, Lr) {
  return `#if defined(${rr}) && ${rr}DIRECTUV == 0\nvarying v${Lr}UV: vec2f;\n#endif`
}

function Ms(rr, Lr, tr) {
  return `#if defined(${rr}) && ${rr}DIRECTUV == 0\nif (uniforms.v${Lr}Infos.x==0.)\n{vertexOutputs.v${Lr}UV= (uniforms.${tr}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Lr}UV= (uniforms.${tr}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function hs(rr, Lr, tr) {
  return `#ifdef ${rr}\n#if ${rr}DIRECTUV == 1\n#define v${Lr}UV vMainUV1\n#elif ${rr}DIRECTUV == 2\n#define v${Lr}UV vMainUV2\n#else\nvarying v${Lr}UV: vec2f;\n#endif\nvar ${tr}SamplerSampler: sampler;\nvar ${tr}Sampler: texture_2d<f32>;\n#endif`
}
const ms = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Gs = 256,
  Qs = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  Vs = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  zs = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  Us = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  rK = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  LK = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  tK = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  pK = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Vs}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Xs("OPACITY","Opacity")}\n${Xs("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${tK}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${zs}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Ms("OPACITY","Opacity","opacity")}\n${Ms("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Us}\n#define CUSTOM_VERTEX_MAIN_END\n${rK}\n}\n`;
const sK = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${hs("OPACITY","Opacity","opacity")}\n${hs("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${tK}\n${LK}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((rr,Lr)=>function(rr){const Lr=`
frame.lights[LITE_LIGHT$ {
    rr
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  rr
}\
nvar diffuse$ {
  rr
}: vec4f = $ {
  Lr
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  rr
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  Lr
}.vLightData, diffuse$ {
  rr
}.rgb, $ {
  Lr
}.vLightSpecular.rgb, diffuse$ {
  rr
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(Lr))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, KK = /^([gimus]+)!/, CK = new Set;

function bK(rr) {
  CK.has(rr) || (CK.add(rr), console.warn(`Lite: no place for plugin code at ${rr} in the standard shader: it is left out`))
}

function kK(rr, Lr) {
  let tr = rr;
  const pr = new Map;
  for (const [Kr, Cr] of Lr) {
    var sr;
    pr.set(Kr, `${null!==(sr=pr.get(Kr))&&void 0!==sr?sr:""}${Cr}\n`)
  }
  for (const [Kr, Cr] of pr) {
    if (!Kr.startsWith("!")) {
      const rr = `#define ${Kr}`;
      if (!tr.includes(rr)) {
        bK(Kr);
        continue
      }
      tr = tr.replace(rr, (() => `\n${Cr}\n${rr}`));
      continue
    }
    let rr = Kr.substring(1),
      Lr = "g";
    if (rr.startsWith("!")) Lr = "", rr = rr.substring(1);
    else {
      const tr = KK.exec(rr);
      tr && (Lr = tr[1], rr = rr.substring(Lr.length + 1))
    }
    const pr = new RegExp(rr, Lr.includes("g") ? Lr : `${Lr}g`);
    let sr = pr.exec(tr);
    for (sr || bK(Kr); sr;) {
      const rr = sr,
        Lr = Cr.replace(/\$(\d+)/g, ((Lr, tr) => Number(tr) < rr.length ? rr[Number(tr)] : ""));
      tr = tr.substring(0, rr.index) + Lr + tr.substring(rr.index + rr[0].length), pr.lastIndex = rr.index + Lr.length, sr = pr.exec(tr)
    }
  }
  return tr
}
const SK = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  RK = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  NK = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function yK(rr) {
  const Lr = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let tr = rr.replace(SK, ((rr, tr, pr, sr, Kr, Cr) => ("attribute" === tr ? Lr.attributes.push({
    name: Kr,
    type: Cr
  }) : void 0 === tr ? Lr.varyings.push({
    name: Kr,
    type: Cr,
    interpolation: BK(Cr, pr, sr)
  }) : Lr.uniforms.push({
    name: Kr,
    type: qK(Cr)
  }), "")));
  return tr = tr.replace(RK, ((rr, tr) => (Lr.samplers.add(tr), ""))), tr = tr.replace(NK, ((rr, tr, pr) => (Lr.textures.push({
    name: tr,
    type: pr
  }), ""))), Lr.body = tr, Lr
}

function qK(rr) {
  const Lr = rr.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    tr = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(Lr);
  if (!tr) throw new Error(`Lite: unsupported uniform type ${rr}`);
  return tr
}

function BK(rr, Lr, tr) {
  return void 0 === Lr && void 0 === tr ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(rr.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Lr ? "@interpolate(flat) " : `@interpolate(${null!==Lr&&void 0!==Lr?Lr:"perspective"}, ${null!==tr&&void 0!==tr?tr:"center"}) `
}

function aK(rr) {
  return wK({
    defines: rr.defines,
    vertex: kK(pK, rr.vertexCode),
    fragment: kK(sK, rr.fragmentCode),
    members: [...As, ...rr.defines.has("OPACITY") ? ds : [], ...rr.defines.has("EMISSIVE") ? Is : [], ...rr.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function eK(rr) {
  const Lr = rr.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (Lr === rr) throw new Error("Lite: fragment main has no return");
  return Lr
}
const ZK = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Vs}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${zs}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Us}\n${rK}\n}\n`,
  vK = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${LK}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function wK(rr) {
  const Lr = rr.defines,
    tr = yK(ct(rr.vertex, Lr)),
    pr = yK(ct(rr.fragment, Lr)),
    sr = new Map;
  for (const wr of [...tr.varyings, ...pr.varyings]) sr.has(wr.name) || sr.set(wr.name, wr);
  const Kr = [...sr.values()].map(((rr, Lr) => `\t@location(${Lr}) ${rr.interpolation}${rr.name}: ${rr.type},`)),
    Cr = [...rr.members];
  for (const wr of [...tr.uniforms, ...pr.uniforms]) Cr.some((rr => rr.name === wr.name)) || Cr.push(wr);
  const br = pt(rr.structName, Cr),
    kr = [],
    Sr = [];
  let Rr = 1;
  const Nr = new Set;
  for (const wr of [...tr.textures, ...pr.textures]) {
    if (Nr.has(wr.name)) continue;
    Nr.add(wr.name);
    const rr = `${wr.name}Sampler`,
      Lr = Rr++,
      tr = Rr++,
      pr = wr.type.startsWith("texture_2d_array") ? "2d-array" : wr.type.startsWith("texture_cube") ? "cube" : "2d";
    kr.push({
      name: wr.name,
      binding: Lr,
      samplerBinding: tr,
      dimension: pr
    }), Sr.push(`@group(2) @binding(${Lr}) var ${wr.name}: ${wr.type};`), Sr.push(`@group(2) @binding(${tr}) var ${rr}: sampler;`)
  }
  for (const wr of [...tr.samplers, ...pr.samplers])
    if (!Nr.has(wr.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${wr} has no texture`);
  const yr = [ls, Qs, br.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${rr.structName};`, ...Sr].join("\n"),
    qr = tr.attributes,
    Br = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...tr.attributes.map(((rr, Lr) => `\t@location(${Lr}) ${rr.name}: ${rr.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    ar = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Kr, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    er = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...pr.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Kr, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", eL, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${aL}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    Zr = rr => {
      for (const Lr of br.stridedArrays) rr = rr.replace(new RegExp(`\\b${Lr}\\s*\\[(.*?)\\]`, "g"), `${Lr}[$1].el`);
      return rr
    };
  return {
    vertex: `${yr}\n${Br}\n${ar}\n${Zr(tr.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${yr}\n${er}\n${eK((vr=Zr(pr.body),vr.includes("fragmentInputs.position")?vr.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):vr))}`,
    attributes: qr,
    material: br,
    textures: kr
  };
  var vr
}
const xK = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  jK = rr => ({
    name: rr,
    type: "vec3"
  }),
  gK = rr => ({
    name: rr,
    type: "float"
  }),
  cK = [jK("viewFrom"), gK("exposureScale"), jK("zenithOffset"), gK("fogOn"), jK("up"), gK("ditherOn"), jK("sun"), gK("turbidity"), jK("tint"), gK("rayleigh"), jK("sunDir"), gK("mieStrength"), jK("inScatterR"), gK("mieFocus"), jK("inScatterM"), gK("sunE"), jK("extinctionBeta"), gK("sunsetMix"), gK("mieScale"), gK("mieBase"), gK("mieSlope"), gK("sunDiscE"), gK("exposure")],
  lK = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  fK = pt("EarthSkyUniforms", [...cK, gK("stars")]),
  uK = pt("EarthSkyUniforms", [...cK, ...st]),
  HK = "starsCovered",
  EK = "EARTH_SKY_GATE_OPEN",
  YK = pt("EarthSkyUniforms", [...cK, gK(HK), ...st]),
  FK = "cone",
  iK = {
    name: FK,
    type: "vec4",
    arraySize: 2
  },
  nK = pt("EarthSkyUniforms", [...cK, gK(HK), ...st, iK]),
  DK = pt("EarthSkyUniforms", [...cK, gK("stars"), iK]),
  [TK, JK, WK, PK] = ["input.position.x", "input.position.y", `sky.${FK}[0]`, `sky.${FK}[1]`],
  oK = `dot(${PK}.yzw, vec3f(${TK}, ${JK}, 1.0))`,
  OK = `${oK} * abs(${oK}) > ${TK} * (${WK}.x * ${TK} + ${WK}.y * ${JK} + ${WK}.w) + ${JK} * (${WK}.z * ${JK} + ${PK}.x) + 1.0`;

function AK(rr) {
  return `${ls}\n${Qs}\n${rr.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const dK = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${xK.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  IK = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  XK = Object.entries(AL).map((rr => {
    let [Lr, tr] = rr;
    return `const TONE_${Lr}: f32 = ${tr};`
  })).join(" "),
  MK = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  hK = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  mK = `@group(2) @binding(${hK.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${hK.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function GK(rr, Lr) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${XL};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${rr};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${Lr};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function QK() {
  const [rr, Lr] = VL;
  return `${fK.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${IK}\n${XK}\n${MK}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${GK("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${rr-1}.0, ${Lr-1}.0))) * ${dL}, 1.0);\n}\n`
}
const VK = `@group(2) @binding(${lK.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${lK.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  zK = `override ${EK}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function UK(rr, Lr) {
  let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${eL}\n${Lr?VK:""}${IK}\n${mK}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${XK}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${MK}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${GK("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${dL};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${rt("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${rr}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===Lr?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${aL}) { colour.a = ${tr}; }\n\treturn colour;\n}\n`
}

function rC(rr) {
  return `earthSky-sp${rr}`
}

function LC(rr) {
  let {
    stars: Lr = !0,
    cover: tr = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === rr) {
    const rr = AK(fK),
      tr = UL("sky", QL("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      pr = [hK, lK];
    return {
      vertex: rr + dK,
      fragment: rr + UK(tr, Lr ? "add" : "read"),
      attributes: [],
      material: fK,
      textures: pr
    }
  }
  const pr = (0, TL.b)(rr, "sky"),
    sr = tr ? nK : pr.stars ? YK : uK,
    Kr = AK(sr),
    Cr = et("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    br = `\tlet skyColour = ${pr.hooks.light}(${Cr}).colour;\n`,
    {
      scattering: kr,
      defaultLight: Sr
    } = {
      scattering: GL(qt),
      defaultLight: Zt("sky", qt, !0)
    },
    Rr = pr.stars ? zK : "",
    Nr = `${EK} && sky.${HK} != 0.0`,
    yr = tr ? `(${Nr}) || ${OK}` : Nr,
    qr = pr.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${yr})` : "1.0";
  return {
    vertex: Kr + dK,
    fragment: `${(0,DL.H)()}${kr}${Sr}${Rr}${pr.code}${Kr}${UK(br,null,qr)}`,
    attributes: [],
    material: sr,
    textures: [hK]
  }
}

function tC() {
  let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const Lr = rr ? DK : fK,
    tr = AK(Lr);
  return {
    vertex: tr + dK,
    fragment: tr + `${VK}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${rr?`select(1.0, 0.0, ${OK})`:"1.0"});\n}\n`,
    attributes: [],
    material: Lr,
    textures: [lK]
  }
}
const pC = {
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
class sC {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(rr, Lr, tr, pr, sr) {
    tr !== this.pipeline && (rr.setPipeline(tr), this.pipeline = tr), rr.setBindGroup(1, pr, [sr]);
    const Kr = Lr.material.bindGroup;
    Kr !== this.materialGroup && (rr.setBindGroup(2, Kr), this.materialGroup = Kr);
    const Cr = Lr.program.packGroup;
    Cr && Cr !== this.packGroup && (rr.setBindGroup(DL.f, Cr), this.packGroup = Cr);
    const {
      vertexBuffers: br,
      vertexOffsets: kr
    } = this;
    for (let Sr = 0; Sr < Lr.vertexBuffers.length; Sr++) br[Sr] === Lr.vertexBuffers[Sr] && kr[Sr] === Lr.vertexOffsets[Sr] || (rr.setVertexBuffer(Sr, Lr.vertexBuffers[Sr], Lr.vertexOffsets[Sr]), br[Sr] = Lr.vertexBuffers[Sr], kr[Sr] = Lr.vertexOffsets[Sr]);
    Lr.indexBuffer && Lr.indexBuffer !== this.indexBuffer && (rr.setIndexBuffer(Lr.indexBuffer, Lr.indexFormat), this.indexBuffer = Lr.indexBuffer)
  }
}
class KC {
  constructor(rr, Lr, tr, pr) {
    this.modelMeshes = rr, this.XLr = Lr, this.maker = tr, this.warnOnce = pr, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (rr, Lr) => {
      (Lr < -1 || Lr > 1) && this.warnOnce(`group:${Lr}`, `rendering group ${Lr} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(rr) {
    this.collectGroup(rr, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(rr, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(rr, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.XLr.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(CC), this.transparentDraws.sort(bC)
  }
  collectGroup(rr, Lr, tr, pr, sr) {
    const Kr = this.modelMeshes.group(Lr),
      Cr = this.XLr.group(Lr),
      br = 0 === Lr ? null === Cr || void 0 === Cr ? void 0 : Cr.opaque : void 0;
    this.collectList(rr, null === Kr || void 0 === Kr ? void 0 : Kr.opaque, br || null === Cr || void 0 === Cr ? void 0 : Cr.opaque, Lr, !1, tr, sr), br && (this.XLr.drawn += this.maker.bundleDraws(rr, br, Lr)), this.collectList(rr, null === Kr || void 0 === Kr ? void 0 : Kr.alphaTest, void 0, Lr, !1, tr, sr), this.collectList(rr, null === Kr || void 0 === Kr ? void 0 : Kr.transparent, null === Cr || void 0 === Cr ? void 0 : Cr.transparent, Lr, !0, pr, sr)
  }
  collectList(rr, Lr, tr, pr, sr, Kr, Cr) {
    var br;
    const kr = Kr.length;
    Lr && this.maker.pushDraws(rr, Lr.units, Lr.units.length, pr, sr, Kr, Lr.rows), tr && (this.XLr.drawn += this.maker.pushDraws(rr, tr, tr.length, pr, sr, Kr));
    const Sr = sr ? null === (br = this.modelMeshes.group(pr)) || void 0 === br ? void 0 : br.text : void 0;
    Sr && this.maker.pushDraws(rr, Sr.units, Sr.units.length, pr, !0, Kr, Sr.rows), Cr && kC(Kr, kr)
  }
}

function CC(rr, Lr) {
  return rr.program.id - Lr.program.id || rr.material.owner.uniqueId - Lr.material.owner.uniqueId
}

function bC(rr, Lr) {
  return rr.material.owner.uniqueId - Lr.material.owner.uniqueId
}

function kC(rr, Lr) {
  for (let tr = Lr + 1; tr < rr.length; tr++) {
    const pr = rr[tr];
    let sr = tr - 1;
    for (; sr >= Lr && bC(rr[sr], pr) > 0; sr--) rr[sr + 1] = rr[sr];
    rr[sr + 1] = pr
  }
}
const SC = {};

function RC(rr) {
  return rr.hasThinInstances ? "thin" : rr.lSr || rr._userInstancedBuffersStorage ? "instanced" : "none"
}

function NC(rr, Lr, tr) {
  return rr ? (tr._needUVs = !0, rr.optimizeUVAllocation && (0, Hr.F)(rr.matrix) ? (tr[`${Lr}DIRECTUV`] = rr.uvSet + 1, tr[`MAINUV${rr.uvSet+1}`] = !0) : tr[`${Lr}DIRECTUV`] = 0, !0) : (tr[`${Lr}DIRECTUV`] = 0, !1)
}

function yC(rr) {
  const Lr = new Map;
  for (const tr in rr) {
    if (95 === tr.charCodeAt(0)) continue;
    const pr = rr[tr],
      sr = typeof pr;
    "number" === sr || "string" === sr ? Lr.set(tr, String(pr)) : pr && "function" !== sr && Lr.set(tr, !0)
  }
  return Lr
}

function qC(rr) {
  let Lr = "";
  for (const [tr, pr] of rr) Lr += !0 === pr ? `${tr};` : `${tr}=${pr};`;
  return Lr
}

function BC(rr) {
  const Lr = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: tr
    }
    of rr.features)
    for (const rr in tr) Lr[rr] = tr[rr];
  return Lr
}

function aC(rr) {
  const Lr = rr.parts.geometry;
  return null !== Lr && void 0 !== Lr && Lr.live ? Lr : null
}

function eC(rr) {
  var Lr;
  return null !== (Lr = aC(rr)) && void 0 !== Lr ? Lr : SC
}
class ZC {
  constructor(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = rr, this.warnOnce = Lr, this.programWithModel = tr, this.packFailed = pr, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(rr, Lr, tr, pr, sr) {
    const Kr = Lr.owner;
    let Cr = this.drawStates.get(Lr);
    if (!Cr) {
      const rr = Lr.parts.materials[Lr.range];
      if (!rr) return this.warnOnce("model", `${tr.name} on ${Kr.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Cr = {
        defines: BC(rr),
        model: rr,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: sr,
        groupId: pr,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(Lr, Cr)
    }
    if (this.programCurrent(Cr, Lr, sr, pr)) return Cr.program;
    const {
      model: br
    } = Cr, kr = eC(Lr), Sr = this.instanceLayout(Kr, sr), Rr = this.definesBits(Kr);
    if (!this.prepareModelDefines(rr, Kr, br, Cr.defines, pr, sr)) return null;
    Cr.instancing = sr, Cr.groupId = pr, Cr.modelVersion = br.version, Cr.geometry = kr, Cr.instanceLayout = Sr, Cr.definesBits = Rr;
    const Nr = qC(yC(Cr.defines));
    return Nr === Cr.definesKey && Cr.packVariant === this.modelPackVariant && Cr.program && !this.packFailed(Cr.program) || (Cr.definesKey = Nr, Cr.packVariant = this.modelPackVariant, Cr.program = this.programWithModel(br, Cr.defines, Nr)), Cr.program
  }
  programCurrent(rr, Lr, tr, pr) {
    return null !== rr.program && !this.packFailed(rr.program) && rr.instancing === tr && rr.groupId === pr && this.definesHold(rr, Lr, tr)
  }
  definesHold(rr, Lr, tr) {
    return rr.modelVersion === rr.model.version && rr.geometry === eC(Lr) && rr.instanceLayout === this.instanceLayout(Lr.owner, tr) && rr.definesBits === this.definesBits(Lr.owner) && rr.packVariant === this.modelPackVariant
  }
  modelPackKind(rr) {
    var Lr;
    return 0 === this.modelPackVariant ? null : null !== (Lr = (0, fr.B)(rr, lr.k.name)) && void 0 !== Lr && Lr.active ? "placed" : rr.item ? "item" : rr.lifeform ? "lifeform" : rr.box ? "box" : null
  }
  instanceLayout(rr, Lr) {
    var tr, pr, sr;
    return "thin" === Lr ? null !== (sr = this.resources.uLr.get(rr)) && void 0 !== sr ? sr : null : "instanced" === Lr && null !== (tr = null === (pr = rr._userInstancedBuffersStorage) || void 0 === pr ? void 0 : pr.interleavedKinds) && void 0 !== tr ? tr : null
  }
  definesBits(rr) {
    const Lr = this.view;
    return (rr.visibility < 1 ? 1 : 0) | (rr.hasVertexAlpha ? 2 : 0) | (rr.applyFog ? 4 : 0) | (rr.useVertexColors ? 8 : 0) | (rr.nonUniformScaling ? 16 : 0) | (Lr.fogEnabled && 0 !== Lr.fogMode ? 32 : 0) | (Lr.lightsEnabled ? 64 : 0) | Lr.lightCount << 7
  }
  prepareLightDefines(rr, Lr, tr) {
    let pr = 0;
    if (this.view.lightsEnabled && !Lr) {
      const Lr = Math.min(tr, 4);
      for (; pr < this.view.lightCount && (rr[`LIGHT${pr}`] = !0, rr[`LITE_LIGHT${pr}_SLOT`] = pr, pr++, rr._needNormals = !0, pr !== Lr););
    }
    for (let sr = pr; sr < 4; sr++) rr[`LIGHT${sr}`] = !1, rr[`LITE_LIGHT${sr}_SLOT`] = void 0
  }
  prepareModelDefines(rr, Lr, tr, pr, sr, Kr) {
    const {
      features: Cr
    } = tr;
    pr._needNormals = !1, pr._needUVs = !1;
    const br = this.view;
    this.prepareLightDefines(pr, tr.disableLighting, tr.maxSimultaneousLights), pr.MAINUV1 = !1, pr.MAINUV2 = !1;
    const kr = tr.diffuseTexture;
    kr ? (pr._needUVs = !0, pr.DIFFUSE = !0, kr.optimizeUVAllocation && (0, Hr.F)(kr.matrix) ? (pr.DIFFUSEDIRECTUV = kr.uvSet + 1, pr[`MAINUV${kr.uvSet+1}`] = !0) : pr.DIFFUSEDIRECTUV = 0, kr.uvSet > 1 && this.warnOnce(`uvset:${tr.name}`, `${tr.name} samples UV set ${kr.uvSet+1}, which is not supported`)) : (pr.DIFFUSE = !1, pr.DIFFUSEDIRECTUV = 0);
    const Sr = tr.opacityTexture,
      Rr = tr.emissiveTexture;
    pr.OPACITY = NC(Sr, "OPACITY", pr), pr.OPACITYRGB = null !== Sr && Sr.getAlphaFromRGB, pr.EMISSIVE = NC(Rr, "EMISSIVE", pr), (Sr && Sr.uvSet > 1 || Rr && Rr.uvSet > 1) && this.warnOnce(`uvset:${tr.name}`, `${tr.name} samples a UV set past 2, which is not supported`);
    const Nr = tr.reflectionTexture,
      yr = null !== Nr;
    if (yr) {
      if (!this.resources.boundTexture(Nr)) return !1;
      pr._needNormals = !0
    }
    pr.REFLECTION = yr, pr.REFLECTIONMAP_3D = yr, pr.REFLECTIONMAP_SKYBOX = yr, pr.REFLECTIONMAP_OPPOSITEZ = yr && (rr.useRightHandedSystem ? !Nr.invertZ : Nr.invertZ), pr.ROUGHNESS = yr && tr.roughness > 0, pr.REFLECTIONOVERALPHA = yr && tr.useReflectionOverAlpha, pr.LITE_REFLECTION_LUMINANCE = yr && "cube" === Nr.source.kind && Nr.source.luminance, (Lr.skeleton || Lr.morphTargetManager) && this.warnOnce(`skin:${Lr.name}`, `${Lr.name} has bones or morph targets, which are not supported`), pr.FOG = tr.fogEnabled && Lr.applyFog && br.fogEnabled && 0 !== br.fogMode, pr.NONUNIFORMSCALING = Lr.nonUniformScaling;
    const {
      visibility: qr,
      hasVertexAlpha: Br
    } = Lr;
    pr.ALPHATEST = (0, fr.Z)(tr, qr, Br), pr.ALPHAFROMDIFFUSE = (0, fr.ib)(tr), pr.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== tr.transparencyMode, pr.ALPHABLEND = null === tr.transparencyMode || (0, fr.W)(tr, qr, Br), pr.PREMULTIPLYALPHA = 7 === tr.alphaMode || 8 === tr.alphaMode, pr.EMISSIVEASILLUMINATION = tr.useEmissiveAsIllumination, pr.LINKEMISSIVEWITHDIFFUSE = tr.linkEmissiveWithDiffuse, pr.TWOSIDEDLIGHTING = !tr.backFaceCulling && tr.twoSidedLighting, pr.INSTANCES = "none" !== Kr, pr.THIN_INSTANCES = "thin" === Kr, pr.LITE_FRONT_LAYER = sr >= 1;
    for (const {
        feature: cr,
        state: lr,
        active: fr
      }
      of Cr) {
      var ar, er;
      if (fr) null === (ar = (er = (0, nL.i)(cr)).prepareDefinesBeforeAttributes) || void 0 === ar || ar.call(er, lr, pr, rr, Lr)
    }
    this.modelPackKind(tr) && (pr._needNormals = !0), pr.NORMAL = pr._needNormals && Lr.isVerticesDataPresent("normal"), pr.UV1 = pr._needUVs && Lr.isVerticesDataPresent("uv"), pr.UV2 = pr._needUVs && Lr.isVerticesDataPresent("uv2");
    const Zr = Lr.useVertexColors && Lr.isVerticesDataPresent("color");
    pr.VERTEXCOLOR = Zr, pr.VERTEXALPHA = Lr.hasVertexAlpha && Zr, pr.INSTANCESCOLOR = "none" !== Kr && Lr.isVerticesDataPresent("instanceColor");
    for (const {
        feature: cr,
        state: lr,
        active: fr
      }
      of Cr) {
      var vr, wr;
      if (fr) null === (vr = (wr = (0, nL.i)(cr)).prepareDefines) || void 0 === vr || vr.call(wr, lr, pr, rr, Lr, tr)
    }
    const xr = rr.zB();
    for (const {
        feature: cr,
        state: lr,
        active: fr
      }
      of Cr) {
      var jr, gr;
      if (fr && !1 === (null === (jr = (gr = (0, nL.i)(cr)).isReadyForSubMesh) || void 0 === jr ? void 0 : jr.call(gr, lr, pr, rr, xr))) return !1
    }
    return !0
  }
}

function vC(rr, Lr, tr) {
  return rr.codeVersion !== Lr.version && function(rr, Lr) {
    const tr = [],
      pr = [];
    for (const {
        feature: yr,
        state: qr,
        active: Br
      }
      of Lr.features) {
      var sr, Kr, Cr, br;
      if (Br) wC(null === (sr = (Kr = (0, nL.i)(yr)).getCustomCode) || void 0 === sr ? void 0 : sr.call(Kr, qr, "vertex", gr.d.WGSL), tr), wC(null === (Cr = (br = (0, nL.i)(yr)).getCustomCode) || void 0 === Cr ? void 0 : Cr.call(br, qr, "fragment", gr.d.WGSL), pr)
    }
    const kr = [];
    for (const {
        feature: yr,
        state: qr
      }
      of Lr.features) {
      var Sr, Rr;
      const rr = null === (Sr = (Rr = (0, nL.i)(yr)).getUniforms) || void 0 === Sr ? void 0 : Sr.call(Rr, qr, gr.d.WGSL);
      for (const Lr of null !== (Nr = null === rr || void 0 === rr ? void 0 : rr.ubo) && void 0 !== Nr ? Nr : []) {
        var Nr;
        Lr.size && Lr.type && kr.push({
          name: Lr.name,
          type: Lr.type,
          arraySize: Lr.arraySize
        })
      }
    }
    rr.vertexCode = tr, rr.fragmentCode = pr, rr.pluginUniforms = kr, rr.codeKey = JSON.stringify([tr, pr, kr]), rr.codeVersion = Lr.version
  }(rr, Lr), `${tr}#${rr.codeKey}`
}

function wC(rr, Lr) {
  if (rr)
    for (const tr in rr) rr[tr] && Lr.push([tr, rr[tr]])
}
const xC = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class jC {
  constructor(rr) {
    this.warnOnce = rr, this.states = new Map
  }
  renderState(rr, Lr, tr, pr) {
    var sr;
    let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Cr = null !== (sr = rr.sideOrientation) && void 0 !== sr ? sr : Lr.sideOrientation;
    Lr._getWorldMatrixDeterminant() < 0 && (Cr = 0 === Cr ? 1 : 0);
    const br = "triangle-list" === Kr,
      kr = tr ? rr.alphaMode : 0,
      Sr = (!tr || (0 === kr || rr.forceDepthWrite)) && !rr.disableDepthWrite,
      Rr = br && rr.backFaceCulling ? rr.cullBackFaces ? "back" : "front" : "none",
      Nr = br && 0 !== Cr ? "ccw" : "cw",
      yr = rr.depthFunction,
      qr = br ? rr.zOffset : 0,
      Br = br ? rr.zOffsetUnits : 0,
      ar = !rr.disableColorWrite;
    return pr && pr.alphaMode === kr && pr.depthWrite === Sr && pr.depthFunction === yr && pr.cullMode === Rr && pr.frontFace === Nr && pr.zOffset === qr && pr.zOffsetUnits === Br && pr.colourWrite === ar && pr.topology === Kr ? pr : this.stateFor(kr, Sr, yr, Rr, Nr, qr, Br, ar, Kr)
  }
  stateFor(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
    const Sr = `${rr}|${Lr}|${tr}|${pr}|${sr}|${Kr}|${Cr}|${br}|${kr}`;
    let Rr = this.states.get(Sr);
    if (!Rr) {
      var Nr;
      const yr = rr ? KL(rr) : null;
      rr && !yr && this.warnOnce(`alpha:${rr}`, `alpha mode ${rr} is not supported`), Rr = {
        key: Sr,
        alphaMode: rr,
        depthFunction: tr,
        zOffset: Kr,
        zOffsetUnits: Cr,
        topology: kr,
        blend: yr,
        depthWrite: Lr,
        depthCompare: tr && null !== (Nr = xC.get(tr)) && void 0 !== Nr ? Nr : null,
        cullMode: pr,
        frontFace: sr,
        depthBias: -Cr,
        depthBiasSlopeScale: -Kr,
        colourWrite: br
      }, this.states.set(Sr, Rr)
    }
    return Rr
  }
}
var gC = tr(39567);

function cC(rr) {
  if (!rr.frozen) return -1;
  let Lr = rr.version;
  for (const {
      feature: tr,
      state: pr,
      active: sr
    }
    of rr.features) {
    if (!sr || !tr.bind) continue;
    const rr = (0, nL.i)(tr).uniformsVersion;
    if (!rr) return -1;
    Lr += rr(pr)
  }
  return Lr
}
class lC {
  constructor(rr, Lr, tr) {
    this.slots = rr, this.data = Lr, this.textures = tr, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(rr, Lr) {
    this.write4(rr, Lr, 0, 0, 0, 1)
  }
  updateFloat2(rr, Lr, tr) {
    this.write4(rr, Lr, tr, 0, 0, 2)
  }
  updateFloat3(rr, Lr, tr, pr) {
    this.write4(rr, Lr, tr, pr, 0, 3)
  }
  updateFloat4(rr, Lr, tr, pr, sr) {
    this.write4(rr, Lr, tr, pr, sr, 4)
  }
  updateVector3(rr, Lr) {
    this.write4(rr, Lr.x, Lr.y, Lr.z, 0, 3)
  }
  updateVector4(rr, Lr) {
    this.write4(rr, Lr.x, Lr.y, Lr.z, Lr.w, 4)
  }
  updateColor3(rr, Lr) {
    this.write4(rr, Lr.r, Lr.g, Lr.b, 0, 3)
  }
  updateColor4(rr, Lr, tr) {
    this.write4(rr, Lr.r, Lr.g, Lr.b, tr, 4)
  }
  updateFloatsFrom(rr, Lr, tr, pr) {
    const sr = this.slots.get(rr);
    if (!sr) return;
    const Kr = this.data,
      Cr = sr.offset;
    for (let br = 0; br < pr; br++) Kr[Cr + br] = Lr[tr + br]
  }
  updateFloat3TimesFloats(rr, Lr, tr, pr) {
    const sr = this.slots.get(rr);
    if (!sr) return;
    const Kr = this.data,
      Cr = sr.offset;
    Kr[Cr] = Lr[tr] * pr[0], Kr[Cr + 1] = Lr[tr + 1] * pr[1], Kr[Cr + 2] = Lr[tr + 2] * pr[2]
  }
  Ctr(rr, Lr) {
    const tr = this.slots.get(rr);
    tr && this.data.set(Lr.m, tr.offset)
  }
  updateMatrixFloats(rr, Lr) {
    const tr = this.slots.get(rr);
    tr && this.data.set(Lr, tr.offset)
  }
  updateFloatArray(rr, Lr) {
    const tr = this.slots.get(rr);
    if (!tr) return;
    if (!tr.arraySize || tr.stride === tr.floats) return void this.data.set(Lr, tr.offset);
    const pr = Math.min(Lr.length, tr.floats * tr.arraySize);
    for (let sr = 0; sr < pr; sr++) this.data[tr.offset + Math.floor(sr / tr.floats) * tr.stride + sr % tr.floats] = Lr[sr]
  }
  updateArray(rr, Lr) {
    this.updateFloatArray(rr, Lr)
  }
  setTexture(rr, Lr) {
    this.textures.set(rr, Lr), this.expected.delete(rr)
  }
  expectTexture(rr) {
    this.textures.set(rr, null), this.expected.add(rr)
  }
  write4(rr, Lr, tr, pr, sr, Kr) {
    const Cr = this.slots.get(rr);
    if (!Cr) return;
    const br = this.data,
      kr = Cr.offset;
    br[kr] = Lr, Kr > 1 && (br[kr + 1] = tr), Kr > 2 && (br[kr + 2] = pr), Kr > 3 && (br[kr + 3] = sr)
  }
}

function fC(rr, Lr) {
  const tr = ms,
    pr = gC.f,
    sr = rr.lights,
    Kr = Math.min(rr.lightCount, 8);
  for (let Cr = 0; Cr < Kr; Cr++) {
    const rr = tr.lights + Cr * tr.lightStride,
      Kr = Cr * gC.d;
    Lr[rr] = sr[Kr + pr.vector], Lr[rr + 1] = sr[Kr + pr.vector + 1], Lr[rr + 2] = sr[Kr + pr.vector + 2], Lr[rr + 3] = sr[Kr + pr.kind] === gC.e.directional ? 1 : 0, Lr[rr + 4] = sr[Kr + pr.diffuse], Lr[rr + 5] = sr[Kr + pr.diffuse + 1], Lr[rr + 6] = sr[Kr + pr.diffuse + 2], Lr[rr + 7] = sr[Kr + pr.range], Lr[rr + 8] = sr[Kr + pr.specular], Lr[rr + 9] = sr[Kr + pr.specular + 1], Lr[rr + 10] = sr[Kr + pr.specular + 2], Lr[rr + 11] = sr[Kr + pr.range]
  }
  Lr[tr.fogInfos] = rr.fogMode, Lr[tr.fogInfos + 1] = rr.fogStart, Lr[tr.fogInfos + 2] = rr.fogEnd, Lr[tr.fogInfos + 3] = rr.fogDensity, Lr[tr.fogColour] = rr.fogColour[0], Lr[tr.fogColour + 1] = rr.fogColour[1], Lr[tr.fogColour + 2] = rr.fogColour[2], Lr[tr.outputHeight] = rr.renderHeight, Lr[tr.animTick] = rr.animTick, Lr[tr.timeMs] = rr.timeMs
}
class uC {
  constructor(rr) {
    this.instancesOf = rr
  }
  refreshModelUniforms(rr, Lr, tr, pr) {
    const sr = cC(tr);
    if (sr >= 0 && sr === Lr.heldVersion && Lr.textures.get("diffuseSampler") === tr.diffuseTexture && Lr.textures.get("reflectionCubeSampler") === tr.reflectionTexture && Lr.textures.get("opacitySampler") === tr.opacityTexture && Lr.textures.get("emissiveSampler") === tr.emissiveTexture) return !0;
    if (sr < 0)
      for (const Kr of this.instancesOf(tr)) Kr.heldVersion = -1;
    return this.writeModelUniforms(rr, Lr, tr, pr), Lr.heldVersion = sr, !1
  }
  writeModelUniforms(rr, Lr, tr, pr) {
    const {
      ubo: sr
    } = Lr, Kr = tr.diffuseTexture, Cr = tr.diffuseColor;
    sr.updateFloat4("vDiffuseColor", Cr[0], Cr[1], Cr[2], tr.alpha), Kr && (sr.updateFloat2("vDiffuseInfos", Kr.uvSet, Kr.level), sr.updateMatrixFloats("diffuseMatrix", Kr.matrix)), sr.updateFloat("alphaCutOff", tr.alphaCutOff), sr.updateFloatsFrom("vEmissiveColor", tr.emissiveColor, 0, 3), sr.updateFloat3TimesFloats("vAmbientColor", pr.ambientColour, 0, tr.ambientColor);
    const br = tr.specularColor;
    sr.updateFloat4("vSpecularColor", br[0], br[1], br[2], tr.specularPower), sr.setTexture("diffuseSampler", Kr);
    const kr = tr.opacityTexture;
    kr && (sr.updateFloat2("vOpacityInfos", kr.uvSet, kr.level), sr.updateMatrixFloats("opacityMatrix", kr.matrix)), sr.setTexture("opacitySampler", kr);
    const Sr = tr.emissiveTexture;
    Sr && (sr.updateFloat2("vEmissiveInfos", Sr.uvSet, Sr.level), sr.updateMatrixFloats("emissiveMatrix", Sr.matrix)), sr.setTexture("emissiveSampler", Sr);
    const Rr = tr.reflectionTexture;
    Rr && sr.updateMatrixFloats("reflectionMatrix", Rr.matrix), sr.updateFloat2("vReflectionInfos", Rr ? Rr.level * rr.iblIntensity : 0, tr.roughness), sr.setTexture("reflectionCubeSampler", Rr);
    const Nr = rr.zB();
    for (const {
        feature: Br,
        state: ar,
        active: er
      }
      of tr.features) {
      var yr, qr;
      if (er) null === (yr = (qr = (0, nL.i)(Br)).bind) || void 0 === yr || yr.call(qr, ar, sr, rr, Nr)
    }
  }
}

function HC(rr) {
  const Lr = rr.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(Lr) ? "u32" : /i32|^vec\di$/.test(Lr) ? "i32" : "f32"
}

function EC(rr, Lr) {
  const tr = rr.getSize(),
    pr = HC(Lr),
    sr = rr => 4 === tr ? `${rr}x4` : 2 === tr ? `${rr}x2` : null;
  if ("f32" === pr) {
    if (5126 === rr.type) return 1 === tr ? "float32" : tr >= 2 && tr <= 4 ? `float32x${tr}` : null;
    if (!rr.normalized) return null;
    switch (rr.type) {
      case 5121:
        return sr("unorm8");
      case 5120:
        return sr("snorm8");
      case 5123:
        return sr("unorm16");
      case 5122:
        return sr("snorm16")
    }
    return null
  }
  const Kr = "u32" === pr ? "uint" : "sint";
  switch (rr.type) {
    case 5125:
    case 5124:
      return 1 === tr ? `${Kr}32` : tr <= 4 ? `${Kr}32x${tr}` : null;
    case 5121:
    case 5120:
      return sr(`${Kr}8`);
    case 5123:
    case 5122:
      return sr(`${Kr}16`)
  }
  return null
}

function YC(rr) {
  var Lr;
  const tr = /(8|16|32)(?:x(\d))?$/.exec(rr);
  return tr ? Number(tr[1]) / 8 * Number(null !== (Lr = tr[2]) && void 0 !== Lr ? Lr : 1) : 4
}
class FC {
  constructor(rr, Lr, tr) {
    this.resources = rr, this.limits = Lr, this.warnOnce = tr, this.layouts = new Map
  }
  resolveInputs(rr, Lr, tr, pr) {
    const sr = [],
      Kr = tr.program.attributes,
      Cr = [];
    for (let Rr = 0; Rr < Kr.length; Rr++) {
      const tr = Kr[Rr],
        br = tr.optional ? null : this.resources.vertexInput(rr, tr.name, pr);
      if (!br) {
        const rr = HC(tr.type),
          Lr = "u32" === rr ? "uint32x4" : "i32" === rr ? "sint32x4" : "float32x4";
        Cr.push(null);
        const pr = sr.find((rr => null === rr.data));
        pr ? pr.attributes.push({
          shaderLocation: Rr,
          offset: 0,
          format: Lr
        }) : sr.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: Rr,
            offset: 0,
            format: Lr
          }]
        });
        continue
      }
      const kr = br.getBuffer();
      Cr.push(br);
      const Sr = EC(br, tr.type);
      if (!Sr) return this.warnOnce(`format:${Lr}:${tr.name}`, `${Lr}'s ${tr.name} (type ${br.type}, size ${br.getSize()}) has no WebGPU vertex format`), null;
      const Nr = br.getIsInstanced() ? "instance" : "vertex",
        yr = br.byteStride,
        qr = YC(Sr),
        Br = sr.find((rr => rr.data === kr && rr.stride === yr && rr.step === Nr && br.byteOffset >= rr.base && br.byteOffset - rr.base + qr <= yr));
      Br ? Br.attributes.push({
        shaderLocation: Rr,
        offset: br.byteOffset - Br.base,
        format: Sr
      }) : sr.push({
        data: kr,
        base: br.byteOffset,
        stride: yr,
        step: Nr,
        attributes: [{
          shaderLocation: Rr,
          offset: 0,
          format: Sr
        }]
      })
    }
    if (sr.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Lr}`, `${Lr} needs ${sr.length} vertex buffers`), null;
    let br = "";
    for (const Rr of sr) {
      br += `${Rr.stride}${"instance"===Rr.step?"i":"v"}`;
      for (const rr of Rr.attributes) br += `,${rr.shaderLocation}:${rr.offset}:${rr.format}`;
      br += ";"
    }
    let kr = this.layouts.get(br);
    kr || (kr = {
      key: br,
      buffers: sr.map((rr => ({
        arrayStride: rr.stride,
        stepMode: rr.step,
        attributes: rr.attributes
      }))),
      instanceEnds: sr.map((rr => {
        let Lr = -1;
        if ("instance" === rr.step)
          for (const tr of rr.attributes) Lr = Math.max(Lr, tr.offset + YC(tr.format));
        return Lr
      }))
    }, this.layouts.set(br, kr));
    const Sr = sr.map((rr => rr.base));
    return {
      program: tr,
      sources: Cr,
      layout: kr,
      slotData: sr.map((rr => rr.data)),
      mLr: Sr,
      buffers: [],
      offsets: Sr,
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

function iC(rr, Lr, tr, pr) {
  const sr = Lr.program.program.attributes;
  for (let Kr = 0; Kr < sr.length; Kr++) {
    if ((sr[Kr].optional ? null : tr.vertexInput(rr, sr[Kr].name, pr)) !== Lr.sources[Kr]) return !1
  }
  return !0
}
var nC = tr(39277);
const DC = new nC.ra,
  TC = new nC.ra,
  JC = new nC.Quaternion,
  WC = new Float64Array(3),
  PC = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  oC = new WeakMap,
  OC = new Float64Array(16);

function AC(rr, Lr, tr) {
  var pr;
  const sr = tr.worldMatrix;
  rr.updateFloat3("viewFrom", sr[12], sr[13], sr[14]), rr.updateFloatsFrom("zenithOffset", Lr.cameraOffset, 0, 3), rr.updateFloatsFrom("up", Lr.up, 0, 3), Lr.luminance > 0 && oC.set(Lr, Lr.luminance);
  const Kr = null !== (pr = oC.get(Lr)) && void 0 !== pr ? pr : 0;
  var Cr;
  rr.updateFloat("exposure", Kr), rr.updateFloat("exposureScale", Kr > 0 ? (Cr = Kr, Math.log2(2 / Math.pow(Cr, 4))) : 0), rr.updateFloat("turbidity", Lr.turbidity), rr.updateFloat("rayleigh", Lr.rayleigh), rr.updateFloat("mieStrength", Lr.mieCoefficient), rr.updateFloat("mieFocus", Lr.mieDirectionalG), rr.updateFloatsFrom("tint", Lr.tint, 0, 3), rr.updateFloat("fogOn", Lr.fog && tr.fogEnabled && 0 !== tr.fogMode ? 1 : 0), rr.updateFloat("ditherOn", Lr.dithering ? 1 : 0);
  const br = Lr.sunPosition;
  if (DC.set(br[0], br[1], br[2]), !Lr.useSunPosition) {
    const rr = Math.PI * (Lr.inclination - .5),
      tr = 2 * Math.PI * (Lr.azimuth - .5);
    DC.set(Lr.distance * Math.cos(tr) * Math.cos(rr), Lr.distance * Math.sin(-rr), Lr.distance * Math.sin(tr) * Math.cos(rr)), nC.Quaternion.FromUnitVectorsToRef(nC.ra.UpReadOnly, TC.set(Lr.up[0], Lr.up[1], Lr.up[2]), JC), DC.rotateByQuaternionToRef(JC, DC)
  }
  rr.updateVector3("sun", DC), WC[0] = DC.x, WC[1] = DC.y, WC[2] = DC.z;
  const kr = OL(Lr, WC, PC);
  rr.updateFloatsFrom("sunDir", kr.sunDir, 0, 3), rr.updateFloat("sunE", kr.sunE), rr.updateFloatsFrom("inScatterR", kr.inScatterR, 0, 3), rr.updateFloatsFrom("inScatterM", kr.inScatterM, 0, 3), rr.updateFloatsFrom("extinctionBeta", kr.extinctionBeta, 0, 3), rr.updateFloat("sunsetMix", kr.sunsetMix), rr.updateFloat("sunDiscE", kr.sunDiscE), rr.updateFloat("mieScale", kr.mieScale), rr.updateFloat("mieBase", kr.mieBase), rr.updateFloat("mieSlope", kr.mieSlope)
}

function dC(rr, Lr) {
  const tr = Lr.fogEnabled && 0 !== Lr.fogMode ? 1 : 0,
    pr = Lr.fogColour;
  rr.updateFloat3("fogColour", pr[0] * tr, pr[1] * tr, pr[2] * tr), rr.updateFloatsFrom("skyLightColour", Lr.skyLightColour, 0, 3), rr.updateFloatsFrom("ambientLightColour", Lr.ambientLightColour, 0, 3);
  const sr = Lr.Jsr;
  rr.updateFloat("sunOpacity", sr[0]), rr.updateFloat("moonOpacity", sr[1]), rr.updateFloat("starOpacity", sr[2])
}

function IC(rr, Lr) {
  const tr = OC;
  tr[0] = Lr.far, tr[5] = Lr.far, tr[10] = Lr.far, tr[15] = 1;
  const pr = rr.infiniteDistance;
  for (let sr = 0; sr < 3; sr++) tr[12 + sr] = rr.position[sr] + (pr ? Lr.worldMatrix[12 + sr] : 0);
  return OC
}
var XC;
const MC = "earth-sky-lut",
  hC = new WeakMap;

function mC(rr) {
  let Lr = hC.get(rr);
  if (!Lr) {
    const tr = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    Lr = {
      view: rr.createTexture({
        label: MC,
        size: [...VL],
        format: "rgba16float",
        usage: tr
      }).createView(),
      sampler: rr.createSampler({
        label: MC,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, hC.set(rr, Lr)
  }
  return Lr
}

function GC() {
  const {
    lookup: rr,
    lookupSampler: Lr
  } = DL.s, tr = GPUShaderStage.FRAGMENT;
  return [{
    binding: rr,
    visibility: tr,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: Lr,
    visibility: tr,
    sampler: {
      type: "filtering"
    }
  }]
}

function QC(rr) {
  const {
    view: Lr,
    sampler: tr
  } = mC(rr), {
    lookup: pr,
    lookupSampler: sr
  } = DL.s;
  return [{
    binding: pr,
    resource: Lr
  }, {
    binding: sr,
    resource: tr
  }]
}
const VC = [...new Set((null !== (XC = QK().match(/\bsky\.\w+/g)) && void 0 !== XC ? XC : []).map((rr => rr.slice(4))))].map((rr => fK.slots.get(rr)));
class zC {
  constructor(rr, Lr) {
    this.device = rr, this.handle = {}, this.drawn = new Float32Array(fK.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const tr = mC(rr);
    this.target = tr.view, Lr.bindEngineTexture(this.handle, tr), this.layout = rr.createBindGroupLayout({
      label: MC,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(rr, Lr) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: tr
    } = this;
    if (VC.every((Lr => {
        let {
          offset: pr,
          floats: sr
        } = Lr;
        for (let Kr = pr; Kr < pr + sr; Kr++)
          if (rr[Kr] !== tr[Kr]) return !1;
        return !0
      }))) return;
    let pr = this.groups.get(Lr);
    pr || (pr = this.device.createBindGroup({
      label: MC,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: Lr
        }
      }]
    }), this.groups.set(Lr, pr)), this.pending = {
      data: rr,
      group: pr
    }
  }
  encode(rr) {
    const {
      pending: Lr,
      pipeline: tr
    } = this;
    if (!Lr || !tr) return;
    this.pending = null, this.drawn.set(Lr.data.subarray(0, this.drawn.length));
    const pr = rr.beginRenderPass({
      label: MC,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    pr.setPipeline(tr), pr.setBindGroup(0, Lr.group), pr.draw(3), pr.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const rr = this.device.createShaderModule({
      label: MC,
      code: QK()
    });
    this.device.createRenderPipelineAsync({
      label: MC,
      layout: this.device.createPipelineLayout({
        label: MC,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: rr,
        entryPoint: "vs"
      },
      fragment: {
        module: rr,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((rr => {
      this.pipeline = rr
    }), (rr => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", rr), RL(this.device, "mesh", MC, rr)
    }))
  }
}
var UC = tr(39751),
  rb = tr(39610);
const Lb = new Float64Array(9),
  tb = new Float64Array(3),
  pb = new Float64Array(4);

function sb(rr, Lr) {
  return Lb[3 * rr] * Lb[3 * Lr] + Lb[3 * rr + 1] * Lb[3 * Lr + 1] + Lb[3 * rr + 2] * Lb[3 * Lr + 2]
}

function Kb(rr, Lr, tr) {
  return tb[rr] * tb[Lr] - sb(rr, Lr) / tr
}

function Cb(rr, Lr, tr, pr, sr) {
  const Kr = Math.sqrt(Lr * Lr - rr * tr),
    Cr = Math.floor((Lr - Kr) / tr) - 2,
    br = Math.ceil((Lr + Kr) / tr) + 2,
    kr = tr > 0 && Cr <= br;
  pb[sr] = kr ? Math.min(Math.max(Cr, 0), pr) : 0, pb[sr + 1] = kr ? Math.min(Math.max(br, 0), pr) : pr
}

function bb(rr, Lr, tr, pr, sr, Kr) {
  rr[4 * Lr] = tr, rr[4 * Lr + 1] = pr, rr[4 * Lr + 2] = sr, rr[4 * Lr + 3] = Kr
}

function kb(rr, Lr, tr, pr, sr) {
  const Kr = Lr;
  if (Kr[1] || Kr[3] || Kr[4] || Kr[7] || Kr[12] || Kr[13] || Kr[15] || !(Kr[0] && Kr[5] && Kr[11] && pr > 0 && sr > 0)) return !1;
  const Cr = 1 / Kr[11],
    br = 2 / (Kr[0] * pr),
    kr = -2 / (Kr[5] * sr),
    Sr = -(1 + Kr[8] * Cr) / Kr[0],
    Rr = (1 - Kr[9] * Cr) / Kr[5];
  for (let ar = 0; ar < 3; ar++) Lb[ar] = tr[ar] * br, Lb[3 + ar] = tr[4 + ar] * kr, Lb[6 + ar] = tr[ar] * Sr + tr[4 + ar] * Rr + tr[8 + ar] * Cr;
  const Nr = sb(2, 2),
    yr = Math.cos(rr.angle) * Math.sqrt(Nr);
  if (!(yr > 0)) return !1;
  const qr = rr.uniform,
    Br = rr.screen;
  Br[0] = sb(0, 0) / Nr, Br[1] = 2 * sb(0, 1) / Nr, Br[2] = sb(1, 1) / Nr, Br[3] = 2 * sb(0, 2) / Nr, Br[4] = 2 * sb(1, 2) / Nr;
  for (let ar = 0; ar < 3; ar++) tb[ar] = (Lb[3 * ar] * qr[0] + Lb[3 * ar + 1] * qr[1] + Lb[3 * ar + 2] * qr[2]) / yr, Br[5 + ar] = tb[ar];
  return function(rr, Lr, tr, pr) {
    const sr = Kb(0, 0, rr),
      Kr = Kb(0, 1, rr),
      Cr = Kb(1, 1, rr),
      br = Kb(0, 2, rr),
      kr = Kb(1, 2, rr),
      Sr = Kb(2, 2, rr),
      Rr = sr * Cr - Kr ** 2;
    Cb(Cr * Sr - kr ** 2, Kr * kr - br * Cr, Rr, Lr, 0), Cb(sr * Sr - br ** 2, Kr * br - sr * kr, Rr, tr, 2);
    const Nr = pb[0],
      yr = pb[1],
      qr = pb[2],
      Br = pb[3];
    bb(pr, 0, 0, 0, Lr, qr), bb(pr, 1, 0, Br, Lr, tr - Br), bb(pr, 2, 0, qr, Nr, Br - qr), bb(pr, 3, yr, qr, Lr - yr, Br - qr), bb(pr, 4, Nr, qr, yr - Nr, Br - qr)
  }(Nr, pr, sr, rr.cut), rr.width = pr, rr.height = sr, !0
}
class Sb {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function Rb(rr, Lr, tr, pr, sr) {
  const Kr = rr[Lr + 12] - tr[0],
    Cr = rr[Lr + 13] - tr[1],
    br = rr[Lr + 14] - tr[2],
    kr = Math.hypot(Kr, Cr, br),
    Sr = Math.hypot(rr[Lr], rr[Lr + 1], rr[Lr + 2]),
    Rr = Math.hypot(rr[Lr + 4], rr[Lr + 5], rr[Lr + 6]);
  return kr > 0 && Sr > 0 && Rr > 0 && (sr.angle = Math.atan(Math.hypot(Sr, Rr) / (2 * kr)) + pr, sr.pad = pr, sr.ringTan = 1.6 * Math.min(Sr, Rr) / (2 * kr), sr.uniform[0] = Kr / kr, sr.uniform[1] = Cr / kr, sr.uniform[2] = br / kr, sr.uniform[3] = Math.cos(sr.angle), !0)
}

function Nb(rr, Lr, tr) {
  const pr = Math.min(Math.abs(rr[0]) * Lr, Math.abs(rr[5]) * tr) / 2;
  return pr > 0 ? Math.atan(1 / pr) : Math.PI / 2
}

function yb(rr, Lr) {
  const tr = rr.angle + Lr;
  return Lr <= rr.pad && tr < Math.PI / 2 && Math.tan(tr) <= rr.ringTan
}

function qb(rr, Lr) {
  const tr = rr.uniform,
    pr = -Math.sin(rr.angle);
  for (let sr = 8; sr < 24; sr += 4)
    if (Lr[sr] * tr[0] + Lr[sr + 1] * tr[1] + Lr[sr + 2] * tr[2] < pr) return !1;
  return !0
}
const Bb = (rr, Lr) => ({
    srcFactor: rr,
    dstFactor: Lr,
    operation: "add"
  }),
  ab = new WeakMap,
  eb = {
    color: pC.color,
    alpha: Bb("one", "one-minus-src-alpha")
  };
class Zb {
  constructor() {
    this.geometry = (0, rb.n)(function() {
      const rr = (0, UC.e)({
          width: 1,
          height: 1
        }),
        {
          positions: Lr,
          normals: tr,
          uvs: pr,
          indices: sr
        } = rr,
        Kr = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Cr of [1, 1.6])
        for (let sr = 0; sr < 4; sr++) Lr.push(rr.positions[3 * sr] * Cr, rr.positions[3 * sr + 1] * Cr, 0), tr.push(0, 0, -1), pr.push((rr.uvs[2 * sr] - .5) * Cr + .5, (rr.uvs[2 * sr + 1] - .5) * Cr + .5), Kr.push(1, 1, 1, 0);
      for (let Cr = 0; Cr < 4; Cr++) {
        const rr = (Cr + 1) % 4;
        sr.push(4 + Cr, 8 + Cr, 8 + rr, 4 + Cr, 8 + rr, 4 + rr)
      }
      return {
        positions: Lr,
        normals: tr,
        uvs: pr,
        indices: sr,
        named: {
          color: Kr
        }
      }
    }()), this.cone = new Sb, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new Sb, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  iq(rr, Lr, tr) {
    this.projection.set(tr.projectionMatrix);
    const pr = Nb(tr.projectionMatrix, tr.renderWidth, tr.renderHeight),
      sr = this.eye;
    for (let Cr = 0; Cr < 3; Cr++) sr[Cr] = tr.worldMatrix[12 + Cr];
    this.width = tr.renderWidth, this.height = tr.renderHeight, this.sighted = null;
    let Kr = null;
    for (const Cr of rr) {
      const rr = Cr.material.model,
        br = Cr.slotOffset / 4,
        kr = this.spare;
      if (null !== rr && void 0 !== rr && rr.skyBody && rr.alpha * Lr[br + 16] > 0 && (this.sighted ??= Cr, Rb(Lr, br, sr, pr, kr) && qb(kr, tr.frustum) && yb(kr, pr))) {
        if (Kr) return null;
        Kr = Cr, this.spare = this.cone, this.cone = kr, this.opaque = rr.alpha * Lr[br + 16] >= 1
      }
    }
    return Kr && kb(this.cone, tr.projectionMatrix, tr.worldMatrix, tr.renderWidth, tr.renderHeight) ? Kr : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(rr, Lr, tr) {
    const pr = this.madeOf;
    return pr[0] === rr && pr[1] === Lr && pr[2] === tr.program && pr[3] === tr.state || (pr.splice(0, 4, rr, Lr, tr.program, tr.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(rr, Lr) {
    (this.building ? Lr && this.complete : this.warmOn.has(rr)) ? this.warmOn.add(rr): (this.warmOn.delete(rr), this.cold = !0)
  }
  secondKey(rr) {
    let Lr = this.secondKeys.get(rr);
    return Lr || (Lr = {}, this.secondKeys.set(rr, Lr)), Lr
  }
  warm(rr) {
    for (const Lr of rr) this.warmDraw(Lr)
  }
  warmDraw(rr) {
    let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    rr ? Lr.push(rr) : this.complete = !1
  }
  set(rr, Lr, tr, pr, sr, Kr, Cr) {
    for (const br of rr) br === sr ? this.list.push(Kr, Cr) : this.list.push(br === rr[0] ? Lr : br === tr ? pr : br);
    this.twins.set(Lr, rr[0]), this.needs.push(Lr, rr[0]), pr && (this.twins.set(pr, tr), this.needs.push(pr, tr)), this.needs.push(Kr, Cr)
  }
  setNight(rr, Lr, tr, pr) {
    this.list.push(rr[0], pr, Lr);
    for (const sr of rr) sr !== rr[0] && sr !== Lr && sr !== tr && this.list.push(sr);
    this.needs.push(rr[0], Lr, pr)
  }
  draw(rr, Lr) {
    if (0 === this.twins.size) return Lr(this.list);
    const {
      cut: tr,
      width: pr,
      height: sr
    } = this.cone, Kr = this.one;
    let Cr = 0;
    for (const br of this.list) {
      const kr = this.twins.get(br);
      if (Kr[0] = br, kr) {
        for (let pr = 0; pr < tr.length; pr += 4) tr[pr + 2] > 0 && tr[pr + 3] > 0 && (rr.setScissorRect(tr[pr], tr[pr + 1], tr[pr + 2], tr[pr + 3]), Kr[0] = pr < 16 ? kr : br, Cr += Lr(Kr));
        rr.setScissorRect(0, 0, pr, sr)
      } else Cr += Lr(Kr)
    }
    return Cr
  }
  fits(rr) {
    const {
      targetWidth: Lr,
      targetHeight: tr
    } = rr;
    return Lr === this.cone.width && tr === this.cone.height && yb(this.cone, Nb(this.projection, Lr, tr))
  }
  aheadOn(rr) {
    return this.ahead && rr.targetWidth === this.width && rr.targetHeight === this.height
  }
}
class vb {
  constructor(rr, Lr) {
    this.device = rr, this.resources = Lr, this.version = 0, this.data = new Float32Array(bt.floats), this.ubo = new lC(bt.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(rr, Lr, tr, pr) {
    var sr;
    if (! function(rr) {
        return !!rr && Lt.c.some((Lr => {
          var tr;
          return !(null === (tr = (0, TL.c)(rr.defineFor(Lr))) || void 0 === tr || !tr.sky)
        }))
      }(pr)) return;
    const Kr = this.ubo;
    let Cr = St;
    Lr && (AC(Kr, Lr, rr), dC(Kr, rr), Kr.updateFloat4("fogInfos", rr.fogMode, rr.fogStart, rr.fogEnd, rr.fogDensity), Kr.updateFloatsFrom("boxCentre", IC(Lr, rr), 12, 3), Kr.updateFloat("boxHalf", rr.far / 2), Cr = Rt);
    let br = null;
    !Lr && tr && (br = this.resources.boundTexture(tr), br && (Kr.updateMatrixFloats("cubeMatrix", tr.matrix), Kr.updateFloat("cubeLevel", tr.level), Kr.updateFloat("cubeOppositeZ", tr.invertZ ? 1 : 0), Kr.updateFloat("cubeLuminance", "cube" === tr.source.kind && tr.source.luminance ? 1 : 0), Cr = Nt)), Kr.updateFloatsFrom("clear", rr.clearColour, 0, 3), Kr.updateFloat("kind", Cr), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (sr = br) && void 0 !== sr ? sr : this.standInCube())
  }
  entries() {
    var rr;
    const Lr = DL.s,
      tr = null !== (rr = this.cube) && void 0 !== rr ? rr : this.standInCube();
    return [{
      binding: Lr.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: Lr.cube,
      resource: tr.view
    }, {
      binding: Lr.sampler,
      resource: tr.sampler
    }, ...QC(this.device)]
  }
  bindCube(rr) {
    var Lr;
    (null === (Lr = this.cube) || void 0 === Lr ? void 0 : Lr.view) === rr.view && this.cube.sampler === rr.sampler || (this.cube = rr, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * bt.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const rr = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: rr.createView({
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
var wb = tr(41112);
const xb = new WeakMap,
  jb = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  gb = new WeakMap;

function cb(rr) {
  let Lr = gb.get(rr);
  if (!Lr) {
    const tr = DL.p,
      pr = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      sr = rr.createTexture({
        label: "shader-pack-noise",
        size: [tr, tr],
        format: "rgba8unorm",
        usage: pr
      });
    rr.queue.writeTexture({
      texture: sr
    }, (0, DL.J)(), {
      bytesPerRow: 4 * tr
    }, [tr, tr]);
    const Kr = rr.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    Lr = {
      view: sr.createView(),
      sampler: Kr
    }, gb.set(rr, Lr)
  }
  return Lr
}
const lb = {
  tile: new WeakMap,
  reach: new WeakMap
};

function fb(rr, Lr) {
  let tr = lb[Lr].get(rr);
  if (!tr) {
    const pr = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [sr, Kr] = "tile" === Lr ? ["sky-cells", "r32float"] : ["sky-cell-reach", wb.i.reach.format];
    tr = rr.createTexture({
      label: sr,
      size: [wb.i.size, wb.i.size],
      format: Kr,
      usage: pr
    }).createView(), lb[Lr].set(rr, tr)
  }
  return tr
}

function ub(rr) {
  return fb(rr, "tile")
}

function Hb(rr) {
  return fb(rr, "reach")
}

function Eb(rr) {
  return `${rr.depth?"-depth":""}${rr.sunShadow?"-shadow":""}${rr.shadowMask?"-mask":""}${rr.sky?"-sky":""}${rr.noise?"-noise":""}${rr.cells?"-cells":""}${"reach"===rr.cells?"-reach":""}`
}

function Yb(rr) {
  let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${rr.depth||Lr&&rr.shadowMask?"terrain-":""}shader-pack-inputs${Eb(rr)}`
}

function Fb(rr, Lr) {
  let tr = xb.get(rr);
  tr || (tr = new Map, xb.set(rr, tr));
  const pr = Eb(Lr);
  let sr = tr.get(pr);
  if (!sr) {
    const Kr = [{
      binding: DL.c,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: DL.h
      }
    }, {
      binding: DL.E,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (Lr.depth && Kr.push({
        binding: DL.r,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Lr.sunShadow && Kr.push(... function() {
        const rr = GPUShaderStage.FRAGMENT,
          Lr = DL.w;
        return [{
          binding: Lr.uniform,
          visibility: rr,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: Lr.qq,
          visibility: rr,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Lr.special,
          visibility: rr,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Lr.volume,
          visibility: rr,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: Lr.sampler,
          visibility: rr,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: Lr.entities,
          visibility: rr,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Lr.entityGrids,
          visibility: rr,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), Lr.shadowMask && Kr.push({
        binding: DL.A,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Lr.sky && Kr.push(... function() {
        const rr = GPUShaderStage.FRAGMENT,
          Lr = DL.s;
        return [{
          binding: Lr.uniform,
          visibility: rr,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * bt.floats
          }
        }, {
          binding: Lr.cube,
          visibility: rr,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: Lr.sampler,
          visibility: rr,
          sampler: {
            type: "filtering"
          }
        }, ...GC()]
      }()), Lr.noise && Kr.push(... function() {
        const rr = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: DL.o.texture,
          visibility: rr,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: DL.o.sampler,
          visibility: rr,
          sampler: {
            type: "filtering"
          }
        }]
      }()), Lr.cells) {
      const rr = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Kr.push({
        binding: wb.i.texture,
        visibility: rr,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === Lr.cells && Kr.push({
        binding: wb.i.reach.texture,
        visibility: rr,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    sr = rr.createBindGroupLayout({
      label: Yb(Lr),
      entries: Kr
    }), tr.set(pr, sr)
  }
  return sr
}

function ib(rr) {
  return Fb(rr, jb)
}

function nb(rr, Lr) {
  if (!Lr) return !1;
  const tr = (0, TL.c)(rr);
  return !!tr && Op(tr, Lr)
}

function Db(rr) {
  var Lr;
  return !(null === (Lr = (0, TL.c)(rr)) || void 0 === Lr || !Lr.sky)
}

function Tb(rr) {
  var Lr;
  return !(null === (Lr = (0, TL.c)(rr)) || void 0 === Lr || !Lr.noise)
}

function Jb(rr) {
  const Lr = (0, TL.c)(rr);
  return null !== Lr && void 0 !== Lr && Lr.skyCellReach ? "reach" : !(null === Lr || void 0 === Lr || !Lr.skyCells) && "tile"
}

function Wb(rr, Lr) {
  let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!Zs(Lr)) return [];
  return [Fb(rr, {
    depth: Rs(Lr.packVariant),
    sunShadow: nb(Lr.packVariant, tr),
    shadowMask: pr,
    sky: Db(Lr.packVariant),
    noise: Tb(Lr.packVariant),
    cells: Jb(Lr.packVariant)
  })]
}
class Pb {
  constructor(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = rr, this.sunShadow = tr, this.sky = pr, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(DL.h), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = rr.createBuffer({
      label: "shader-pack-inputs",
      size: DL.h,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const sr = (0, DL.G)(Lr);
    this.textures = rr.createBuffer({
      label: "shader-pack-textures",
      size: sr.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), rr.queue.writeBuffer(this.textures, 0, sr), this.bindGroup = rr.createBindGroup({
      label: "shader-pack-inputs",
      layout: ib(rr),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: DL.c,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: DL.E,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(rr, Lr, tr) {
    (0, DL.L)(this.data, {
      seconds: rr.seconds(),
      lit: tr,
      renderOffset: rr.renderOffset(),
      sunDirection: rr.sunDirection(),
      eyePosition: Lr,
      shadowDirection: rr.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(rr, Lr) {
    var tr;
    let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const br = Lr ? this.sunShadow : null;
    if ((Lr || pr) && !br) throw new Error("A shader pack program binds sun shadows on a page without them");
    const kr = sr ? this.sky : null;
    if (sr && !kr) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!rr && !br && !kr && !Kr && !Cr) return this.bindGroup;
    rr && this.depthView !== rr && (this.depthView = rr, this.forgetGroups((rr => rr.depth))), pr && this.maskView !== pr && (this.maskView = pr, this.forgetGroups((rr => !!rr.shadowMask))), kr && this.skyVersion !== kr.version && (this.skyVersion = kr.version, this.forgetGroups((rr => !!rr.sky)));
    const Sr = (rr ? 1 : 0) | (br ? 2 : 0) | (pr ? 4 : 0) | (kr ? 8 : 0) | (Kr ? 16 : 0) | (Cr ? 32 : 0) | ("reach" === Cr ? 64 : 0);
    let Rr = null === (tr = this.partsBindGroups[Sr]) || void 0 === tr ? void 0 : tr.group;
    if (!Rr) {
      const Lr = {
          depth: !!rr,
          sunShadow: !!br,
          shadowMask: !!pr,
          sky: sr,
          noise: Kr,
          cells: Cr
        },
        tr = this.entries();
      if (rr && tr.push({
          binding: DL.r,
          resource: rr
        }), br && tr.push(...br.entries()), pr && tr.push({
          binding: DL.A,
          resource: pr
        }), kr && tr.push(...kr.entries()), Kr) {
        const {
          view: rr,
          sampler: Lr
        } = cb(this.device);
        tr.push({
          binding: DL.o.texture,
          resource: rr
        }, {
          binding: DL.o.sampler,
          resource: Lr
        })
      }
      Cr && tr.push({
        binding: wb.i.texture,
        resource: ub(this.device)
      }), "reach" === Cr && tr.push({
        binding: wb.i.reach.texture,
        resource: Hb(this.device)
      }), Rr = this.device.createBindGroup({
        label: Yb(Lr, !0),
        layout: Fb(this.device, Lr),
        entries: tr
      }), this.partsBindGroups[Sr] = {
        parts: Lr,
        group: Rr
      }
    }
    return Rr
  }
  forgetGroups(rr) {
    for (const [Lr, tr] of this.partsBindGroups.entries()) tr && rr(tr.parts) && (this.partsBindGroups[Lr] = void 0)
  }
  bind(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    rr.setBindGroup(DL.f, this.bindGroupFor(Lr, tr, pr, sr, Kr, Cr))
  }
}
const ob = {
  name: "earthSky",
  uniqueId: -1
};
class Ob {
  constructor(rr, Lr, tr) {
    this.meshes = rr, this.device = Lr, this.resources = tr, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new Zb, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  earthSkyProgramFor(rr) {
    const Lr = this.plainEarthSky(rr);
    if (0 === this.skyPackVariant) return Lr;
    const tr = this.skyPackVariant,
      pr = rC(tr),
      sr = this.meshes.programOnce(pr, pr, {
        ...jb,
        noise: Tb(tr),
        cells: Jb(tr)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => LC(tr)));
    return sr && !sr.failed ? sr : Lr
  }
  plainEarthSky(rr) {
    return rr ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", LC(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", LC(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const rr = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(rC(this.skyPackVariant));
    return rr && !rr.failed ? rr.key : "earthSky"
  }
  pushEarthSky(rr, Lr) {
    this.earthSkyLut ??= new zC(this.device, this.resources);
    const tr = this.meshes.lists.skyDraws[0],
      pr = tr && function(rr) {
        var Lr;
        const tr = rr.material.model,
          pr = null === tr || void 0 === tr ? void 0 : tr.reflectionTexture,
          sr = null === (Lr = rr.unit) || void 0 === Lr ? void 0 : Lr.owner;
        if (null === tr || void 0 === tr || !tr.stars || !pr || "cube" !== pr.source.kind || !pr.source.luminance || pr.invertZ || !sr) return !1;
        return function(rr) {
          for (let Lr = 0; Lr < 16; Lr++)
            if (rr[Lr] !== (Lr % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(pr.matrix) && sr.infiniteDistance && function(rr) {
          const Lr = rr[0];
          return Lr > 0 && rr[5] === Lr && rr[10] === Lr && 0 === rr[1] && 0 === rr[2] && 0 === rr[4] && 0 === rr[6] && 0 === rr[8] && 0 === rr[9]
        }(sr.getWorldMatrix().m) && !(tr.fogEnabled && sr.applyFog)
      }(tr) ? tr : null;
    let sr = null;
    if (pr) {
      const rr = pr.material.model.reflectionTexture;
      sr = this.starsAt ??= {
        cube: rr,
        brightness: 0
      }, sr.cube = rr, sr.brightness = function(rr, Lr) {
        var tr, pr;
        const sr = rr.material.model;
        return sr.reflectionTexture.level * Lr * sr.alpha * (null !== (tr = null === (pr = rr.unit) || void 0 === pr ? void 0 : pr.owner.visibility) && void 0 !== tr ? tr : 1)
      }(pr, Lr)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(rr, pr, sr);
    const Kr = !!sr && sr.brightness > 0,
      Cr = this.earthSkyDraw(this.earthSkyProgramFor(Kr), rr, sr);
    if (!Cr) return;
    this.placeEarthSky(Cr, rr);
    const br = this.meshes.compiling > 0 || !Cr.inputs.pipeline;
    !Kr && br ? this.standIn(Cr, this.plainEarthSky(!0), rr, sr) : br && this.earthSkyStarless && this.standIn(Cr, this.earthSkyStarless, rr, null), pr && this.meshes.lists.skyDraws.shift(), Cr.warms = pr, this.meshes.lists.skyDraws.unshift(Cr)
  }
  pushPackSky(rr, Lr, tr) {
    const pr = this.earthSkyProgramFor(!1),
      sr = pr.program.material.slots.has(HK),
      Kr = Lr && tr.brightness > 0 && sr ? this.starsProgram(!1) : null,
      Cr = Kr && this.earthSkyDraw(Kr, rr, tr),
      br = this.earthSkyDraw(pr, rr, null);
    if (!br) return;
    const kr = this.plainEarthSky(!1),
      Sr = pr !== kr && (this.meshes.compiling > 0 || !br.inputs.pipeline || this.meshes.awaitsCells(pr));
    if (this.placeEarthSky(br, rr), Sr) {
      this.standIn(br, kr, rr, null);
      const tr = Lr ? this.plainEarthSky(!0) : this.earthSkyProgram;
      br.whileCompiling && tr && this.standIn(br.whileCompiling, tr, rr, null)
    }
    const Rr = Cr && this.earthSkyDraw(pr, rr, null, !0);
    Rr && (Rr.slotOffset = Cr.slotOffset = br.slotOffset, Rr.whileCompiling = br, Rr.needs = Cr, Cr.whileCompiling = Lr, Cr.needs = Rr, this.meshes.lists.skyDraws[0] = Cr), this.meshes.lists.skyDraws.unshift(Rr || br), sr && this.pushSkyBodyCover(rr, pr, Rr ? Cr : null, tr)
  }
  pushSkyBodyCover(rr, Lr, tr, pr) {
    const sr = this.skyBodyCover,
      Kr = this.meshes.lists.skyDraws,
      Cr = sr.iq(Kr, this.meshes.meshSlots.data, this.meshes.view),
      br = sr.sighted;
    if (!br && !pr) return;
    if (this.coverProgram(Lr), !Cr) {
      if (br && (sr.ahead = !0, sr.warming("ahead", Lr, br))) {
        if (sr.warmDraw(this.bodyCoverDraw(br, br.program, 2)), this.ringedProgram(br)) {
          const Kr = this.coverDraws(rr, Lr, tr, pr, br);
          sr.warm(tr ? Kr : [Kr[0], Kr[2], Kr[3]]), this.warmCoverGate(rr, Lr, tr)
        }
        tr || this.warmDusk(rr, Lr)
      }
      return
    }
    const kr = null !== tr && sr.opaque,
      Sr = sr.warming(kr ? "once" : tr ? "pass" : "day", Lr, Cr);
    if (kr) {
      const br = this.bodyCoverDraw(Cr, Cr.program, 2);
      return void(br && (br.count = 6, sr.setNight(Kr, tr, Cr, br), Sr && this.ringedProgram(Cr) && (sr.warm(this.coverDraws(rr, Lr, tr, pr, Cr)), this.warmCoverGate(rr, Lr, tr))))
    }
    const Rr = this.coverDraws(rr, Lr, tr, pr, Cr),
      Nr = Rr[0],
      yr = Rr[1],
      qr = Rr[2],
      Br = Rr[3];
    Nr && qr && Br && (yr || !tr) && (Nr.slotOffset = Kr[0].slotOffset, yr && (yr.slotOffset = Nr.slotOffset), sr.set(Kr, Nr, tr, yr, Cr, qr, Br), Sr && (sr.warmDraw(this.bodyCoverDraw(Cr, Cr.program, 2)), this.warmCoverGate(rr, Lr, tr))), Sr && !tr && (sr.ahead ||= !this.ringedProgram(Cr), this.warmDusk(rr, Lr))
  }
  warmCoverGate(rr, Lr, tr) {
    const pr = this.coverProgram(Lr);
    this.skyBodyCover.warmDraw(pr && this.earthSkyDraw(pr, rr, null, null === tr, this.skyBodyCover.cone.screen))
  }
  warmDusk(rr, Lr) {
    const tr = this.skyBodyCover;
    tr.warmDraw(this.earthSkyDraw(this.starsProgram(!1), rr, null), tr.dusk), tr.warmDraw(this.earthSkyDraw(this.starsProgram(!0), rr, null, !1, tr.cone.screen), tr.dusk), tr.warmDraw(this.earthSkyDraw(Lr, rr, null, !0), tr.dusk)
  }
  coverDraws(rr, Lr, tr, pr, sr) {
    const Kr = this.coverProgram(Lr),
      Cr = this.skyBodyCover.cone.screen,
      br = this.coverMade;
    br[0] = Kr && this.earthSkyDraw(Kr, rr, null, null !== tr, Cr), br[1] = tr && this.earthSkyDraw(this.starsProgram(!0), rr, pr, !1, Cr);
    const kr = this.ringedProgram(sr);
    return br[2] = kr && this.bodyCoverDraw(sr, kr, 0), br[3] = kr && br[2] && this.bodyCoverDraw(sr, kr, 1), br
  }
  coverProgram(rr) {
    var Lr;
    if ((null === (Lr = this.covered) || void 0 === Lr ? void 0 : Lr[0]) !== rr) {
      const Lr = this.meshes.programOnce(`${rr.key}-cover`, `${rr.key}-cover`, rr.packParts, "the sky's cover of the sun and moon", (() => LC(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [rr, Lr], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(rr) {
    return rr ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", tC(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", tC(), "earthSky")
  }
  ringedProgram(rr) {
    const Lr = this.ringedPrograms.get(rr.program);
    if (void 0 !== Lr) return Lr;
    const tr = this.meshes.drawDefines.drawStates.get(rr.unit);
    if (!tr) return null;
    const pr = tr.defines,
      sr = {
        ...pr,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Kr = pr.ALPHABLEND && !(pr.ALPHATEST || pr.VERTEXCOLOR || pr.INSTANCES || pr.PREMULTIPLYALPHA) ? this.meshes.programWithModel(tr.model, sr, qC(yC(sr))) : null;
    return this.ringedPrograms.set(rr.program, Kr), Kr
  }
  bodyCoverDraw(rr, Lr, tr) {
    const pr = this.skyBodyCover.geometry,
      sr = rr.material.model,
      Kr = this.meshes.modelInstance(sr, Lr),
      Cr = Kr.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(rr.unit.owner.rM(), Kr, sr, this.meshes.view),
      br = 1 === tr ? this.skyBodyCover.secondKey(Kr) : Kr,
      kr = this.meshes.bindMaterial(Kr, Cr) && this.meshes.vertexInputs(br, pr, "skyBodyCover", Lr, pr),
      Sr = this.resources.modelIndex(pr),
      Rr = this.resources.gpuBuffer(Sr);
    if (!kr || !Rr) return null;
    const Nr = this.meshes.makeDraw(Lr, kr, function(rr) {
      let Lr = ab.get(rr);
      if (!Lr) {
        const tr = Bb("dst-alpha", "one-minus-dst-alpha");
        Lr = [{
          ...rr,
          key: `${rr.key}|cover-body1`,
          blend: Bb("zero", "one"),
          blendAlpha: Bb("zero", "src-alpha")
        }, {
          ...rr,
          key: `${rr.key}|cover-body2`,
          blend: tr,
          blendAlpha: Bb("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...rr,
          key: `${rr.key}|cover-night`,
          blend: tr,
          blendAlpha: Bb("zero", "zero"),
          canvasAlphaOne: !0
        }], ab.set(rr, Lr)
      }
      return Lr
    }(rr.state)[tr], Kr, 1);
    return Nr.indexBuffer = Rr, Nr.indexFormat = this.resources.indexFormat(Sr), Nr.count = 30, Nr.slotOffset = rr.slotOffset, Nr
  }
  placeEarthSky(rr, Lr) {
    this.earthSkyLut.update(rr.material.data, rr.material.buffer);
    const tr = IC(Lr, this.meshes.view);
    rr.slotOffset = this.meshes.writeMeshSlot(tr, 1), rr.whileCompiling = null, rr.warms = null
  }
  standIn(rr, Lr, tr, pr) {
    const sr = Lr === rr.program ? null : this.earthSkyDraw(Lr, tr, pr);
    sr && (sr.slotOffset = rr.slotOffset, sr.whileCompiling = sr.needs = sr.warms = null, rr.whileCompiling = sr)
  }
  earthSkyDraw(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Kr = pr ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Cr = Kr.get(rr);
    Cr || (Cr = this.meshes.newMaterialInstance(ob, null, rr), Cr.ubo.setTexture(hK.name, this.earthSkyLut.handle), Kr.set(rr, Cr)), AC(Cr.ubo, Lr, this.meshes.view), sr && Cr.ubo.updateFloatsFrom(FK, sr, 0, 8), "earthSky" === rr.kind ? (Cr.ubo.updateFloat("stars", tr ? tr.brightness : 0), Cr.ubo.setTexture(lK.name, tr ? tr.cube : this.noStarsCube())) : (dC(Cr.ubo, this.meshes.view), Cr.ubo.updateFloat(HK, pr ? 1 : 0));
    const br = this.meshes.vertexInputs(Cr, ob, "earthSky", rr, null);
    if (rr.failed || !br || !this.meshes.bindMaterial(Cr, !1)) return null;
    let kr = br.state;
    if (!kr)
      if (kr = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), rr === this.earthSkyStarsOnly || rr === this.earthSkyStarsCover) {
        const {
          color: Lr,
          alpha: tr
        } = rr === this.earthSkyStarsOnly ? pC : eb;
        kr = {
          ...kr,
          key: `${kr.key}|stars`,
          blend: Lr,
          blendAlpha: tr
        }
      } else pr && (kr = {
        ...kr,
        key: `${kr.key}|open`,
        gateOpen: !0
      });
    const Sr = this.meshes.makeDraw(rr, br, kr, Cr, 1);
    return Sr.count = xK.length, Sr
  }
  noStarsCube() {
    if (!this.noStars) {
      const rr = "earth-sky-no-stars",
        Lr = this.device.createTexture({
          label: rr,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: Lr.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: rr
        })
      })
    }
    return this.noStars
  }
}
const Ab = "sky-cells",
  db = new WeakMap;

function Ib(rr, Lr) {
  return rr.createBindGroupLayout({
    label: Ab,
    entries: Lr
  })
}
class Xb {
  constructor(rr) {
    this.device = rr, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const Lr = GPUShaderStage.COMPUTE,
      {
        out: tr
      } = wb.i.bindings,
      pr = Ib(rr, [{
        binding: tr,
        visibility: Lr,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      sr = Ib(rr, [{
        binding: DL.c,
        visibility: Lr,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: DL.o.texture,
        visibility: Lr,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: DL.o.sampler,
        visibility: Lr,
        sampler: {
          type: "filtering"
        }
      }]),
      Kr = Ib(rr, []);
    this.layout = rr.createPipelineLayout({
      label: Ab,
      bindGroupLayouts: [pr, Kr, Kr, sr]
    });
    const Cr = rr.createBuffer({
        label: Ab,
        size: DL.h,
        usage: GPUBufferUsage.UNIFORM
      }),
      br = cb(rr);
    this.groups = {
      own: rr.createBindGroup({
        label: Ab,
        layout: pr,
        entries: [{
          binding: tr,
          resource: ub(rr)
        }]
      }),
      empty: rr.createBindGroup({
        label: Ab,
        layout: Kr,
        entries: []
      }),
      pack: rr.createBindGroup({
        label: Ab,
        layout: sr,
        entries: [{
          binding: DL.c,
          resource: {
            buffer: Cr
          }
        }, {
          binding: DL.o.texture,
          resource: br.view
        }, {
          binding: DL.o.sampler,
          resource: br.sampler
        }]
      })
    }
  }
  update(rr) {
    var Lr, tr;
    const pr = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.skyCellsCodeId()) && void 0 !== Lr ? Lr : 0;
    this.readsReach = 0 !== pr && !0 === (null === rr || void 0 === rr ? void 0 : rr.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), pr !== this.codeId && (this.codeId = pr, this.pipeline = null, this.failed = !1, 0 === pr || this.baked || this.build(pr));
    const sr = this.baked ? null : this.pipeline;
    (sr || (this.baked || this.failed) && this.reachDue && null !== (tr = this.reach) && void 0 !== tr && tr.pipeline) && this.submit(sr), db.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var rr;
    return this.readsReach && this.reached !== this.tile && !(null !== (rr = this.reach) && void 0 !== rr && rr.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(rr) {
    var Lr;
    const {
      own: tr,
      empty: pr,
      pack: sr
    } = this.groups, Kr = this.device.createCommandEncoder({
      label: Ab
    }), Cr = Kr.beginComputePass({
      label: Ab
    });
    rr && (Cr.setPipeline(rr), Cr.setBindGroup(0, tr), Cr.setBindGroup(1, pr), Cr.setBindGroup(2, pr), Cr.setBindGroup(DL.f, sr), Cr.dispatchWorkgroups(wb.i.workgroups, wb.i.workgroups), this.tile = this.codeId);
    const br = this.reachDue ? null === (Lr = this.reach) || void 0 === Lr ? void 0 : Lr.pipeline : null;
    br && (Cr.setPipeline(br), Cr.setBindGroup(0, this.reach.group), Cr.dispatchWorkgroups(wb.i.reach.workgroups, wb.i.reach.workgroups), this.reached = this.tile), Cr.end(), this.device.queue.submit([Kr.finish()])
  }
  build(rr) {
    const Lr = (0, TL.c)(rr).code,
      tr = this.device.createShaderModule({
        label: Ab,
        code: (0, DL.H)() + Lr + wb.b
      }),
      pr = wb.i.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Ab}-${pr}`,
      layout: this.layout,
      compute: {
        module: tr,
        entryPoint: pr
      }
    }).then((Lr => {
      this.codeId === rr && (this.pipeline = Lr)
    }), (Lr => {
      this.codeId === rr && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", Lr), RL(this.device, "mesh", Ab, Lr))
    }))
  }
  buildReach() {
    const {
      bindings: rr,
      entry: Lr
    } = wb.i.reach, tr = GPUShaderStage.COMPUTE, pr = Ib(this.device, [{
      binding: rr.values,
      visibility: tr,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: rr.out,
      visibility: tr,
      storageTexture: {
        access: "write-only",
        format: wb.i.reach.format
      }
    }]), sr = [{
      binding: rr.values,
      resource: ub(this.device)
    }, {
      binding: rr.out,
      resource: Hb(this.device)
    }], Kr = {
      group: this.device.createBindGroup({
        label: Ab,
        layout: pr,
        entries: sr
      }),
      pipeline: null,
      failed: !1
    }, Cr = this.device.createShaderModule({
      label: `${Ab}-reach`,
      code: wb.f
    }), br = this.device.createPipelineLayout({
      label: `${Ab}-reach`,
      bindGroupLayouts: [pr]
    });
    return this.device.createComputePipelineAsync({
      label: `${Ab}-${Lr}`,
      layout: br,
      compute: {
        module: Cr,
        entryPoint: Lr
      }
    }).then((rr => {
      Kr.pipeline = rr
    }), (rr => {
      Kr.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", rr), RL(this.device, "mesh", `${Ab}-reach`, rr)
    })), Kr
  }
}
const Mb = 64;
class hb {
  constructor(rr, Lr, tr, pr) {
    this.device = rr, this.layout = Lr, this.frameBuffer = tr, this.label = pr, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(rr) {
    if (rr * Mb <= this.data.length) return !1;
    let Lr = 2 * this.data.length;
    for (; rr * Mb > Lr;) Lr *= 2;
    const tr = new Float32Array(Lr);
    return tr.set(this.data), this.data = tr, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const sr = this.data,
      Kr = rr * Mb;
    let Cr = sr[Kr + 16] !== tr;
    for (let br = 0; br < 16 && !Cr; br++) Cr = sr[Kr + br] !== Lr[pr + br];
    if (Cr) {
      for (let rr = 0; rr < 16; rr++) sr[Kr + rr] = Lr[pr + rr];
      sr[Kr + 16] = tr
    }
    return Cr
  }
  upload(rr, Lr) {
    this.device.queue.writeBuffer(this.buffer, rr * Gs, this.data, rr * Mb, (Lr - rr) * Mb)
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

function mb(rr) {
  return rr.gpu[Hr.e.lite] ??= rr.materials.map(((Lr, tr) => ({
    parts: rr,
    range: tr,
    owner: rr.owner
  })))
}

function Gb(rr) {
  var Lr, tr, pr;
  return null !== (Lr = null !== (tr = null === (pr = rr.parts.materials[rr.range]) || void 0 === pr ? void 0 : pr.mirror) && void 0 !== tr ? tr : rr.owner.material) && void 0 !== Lr ? Lr : null
}
const Qb = ["opaque", "alphaTest", "transparent", "text"];

function Vb(rr) {
  for (const Lr of Qb) rr[Lr].units.length = 0, rr[Lr].rows.length = 0
}
class zb {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, iL.b)("Lite: ")
  }
  attach(rr, Lr) {
    this.model = rr, this.mirror = Lr
  }
  get worlds() {
    return this.model.nodes.hN
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(rr) {
    return this.groups.get(rr)
  }
  forEachGroup(rr) {
    this.groups.forEach(rr)
  }
  forEachSelected(rr) {
    for (const [Lr, tr] of this.groups)
      for (const pr of Qb)
        for (const sr of tr[pr].units) rr(sr.owner, "text" === pr ? "transparent" : pr, Lr)
  }
  select(rr, Lr) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(Vb);
    const {
      model: tr,
      mirror: pr
    } = this;
    if (!tr || !pr || !rr) return;
    this.rows.length < tr.nodes.Ky && (this.rows = new Int32Array(tr.nodes.Ky));
    const sr = this.rows,
      Kr = tr.meshes;
    for (let br = 0; br < Kr.looseCount; br++) {
      const rr = Kr.loose[br],
        tr = pr.nodes[rr];
      tr && !tr.isBlocked && tr.isEnabled() && !tr.JN.hasAZeroComponent && Kr.selects(rr, Lr.frustum) && (this.activate(tr, rr), this.selectedCount++)
    }
    const Cr = Kr.selectTextPlanes(Lr.frustum, sr);
    for (let br = 0; br < Cr; br++) {
      const Lr = sr[br],
        Kr = pr.nodes[Lr],
        Cr = tr.meshes.parts[Lr];
      if (!Kr.isVisible || !(Kr.visibility > 0) || 0 === (Kr.layerMask & rr.layerMask) || !Cr) continue;
      const kr = this.groupOf(tr.meshes.layer[Lr]).text;
      for (const rr of mb(Cr)) kr.units.push(rr), kr.rows.push(Lr);
      this.selectedCount++
    }
  }
  instanceBatch(rr) {
    const Lr = this.batchOf(rr);
    return Lr.dispatched || (Lr.dispatched = Lr.renderSelf = !0, Lr.row = this.rowOf(rr)), Lr
  }
  rowOf(rr) {
    return rr.row
  }
  activate(rr, Lr) {
    if (!rr.bM) {
      const tr = rr;
      if (tr.lSr) {
        const rr = this.batchOf(tr);
        rr.dispatched = !0, rr.renderSelf = !0, rr.row = Lr
      }
      return void this.dispatch(tr, Lr, Lr)
    }
    const tr = rr,
      pr = tr.fSr;
    if (pr._getWorldMatrixDeterminant() >= 0 !== tr._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${pr.name}`, `A mirrored InstancedMesh of ${pr.name} is not drawn yet`);
    const sr = this.batchOf(pr);
    sr.instances.push(tr), sr.rows.push(Lr), sr.dispatched || (sr.dispatched = !0, this.dispatch(pr, Lr, this.rowOf(pr)))
  }
  batchOf(rr) {
    let Lr = this.batches.get(rr);
    return Lr || (Lr = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(rr, Lr)), Lr.frame !== this.frame && (Lr.frame = this.frame, Lr.dispatched = !1, Lr.renderSelf = !1, Lr.instances.length = 0, Lr.rows.length = 0), Lr
  }
  dispatch(rr, Lr, tr) {
    const {
      layer: pr,
      parts: sr
    } = this.model.meshes;
    if (!sr[Lr]) return;
    const Kr = this.groupOf(pr[Lr]),
      Cr = rr;
    for (const br of mb(sr[Lr])) {
      const rr = Gb(br);
      if (!rr) continue;
      const Lr = rr.needAlphaBlendingForMesh(Cr) ? Kr.transparent : rr.needAlphaTestingForMesh(Cr) ? Kr.alphaTest : Kr.opaque;
      Lr.units.push(br), Lr.rows.push(tr)
    }
  }
  groupOf(rr) {
    let Lr = this.groups.get(rr);
    return Lr || (Lr = {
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
    }, this.groups.set(rr, Lr)), Lr
  }
}

function Ub(rr) {
  rr.opaque.length = 0, rr.transparent.length = 0
}
class rk {
  constructor() {
    this.QS = new Map, this.enabled = [], this.groups = new Map, this.eN = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(rr) {
    if (this.QS.has(rr)) return;
    const Lr = {
      mesh: rr,
      observer: rr.onEffectiveEnabledStateChangedObservable.add((rr => {
        this.UH(Lr, rr)
      })),
      index: -1,
      steady: null
    };
    this.QS.set(rr, Lr), this.UH(Lr, rr.isEnabled())
  }
  remove(rr) {
    const Lr = this.QS.get(rr);
    Lr && (Lr.observer.remove(!0), this.UH(Lr, !1), this.QS.delete(rr))
  }
  dropSteady() {
    for (const rr of this.QS.values()) rr.steady = null
  }
  base(rr) {
    return this.QS.get(rr)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      QS: this.QS.size
    }
  }
  forEachSelected(rr) {
    for (const [Lr, tr] of this.groups) {
      for (const pr of tr.opaque) rr(pr.owner, "opaque", Lr);
      for (const pr of tr.transparent) rr(pr.owner, "transparent", Lr)
    }
    for (const Lr of this.eN) rr(Lr.mesh, "opaque", 0)
  }
  group(rr) {
    return this.groups.get(rr)
  }
  forEachGroup(rr) {
    this.groups.forEach(rr)
  }
  select(rr, Lr) {
    if (this.drawn = 0, this.selected = 0, this.eN.length = 0, this.groups.forEach(Ub), !rr) return;
    const tr = this.enabled;
    for (let pr = 0; pr < tr.length; pr++) {
      const sr = tr[pr];
      if (sr.steady && Lr(sr, rr)) {
        this.selected++, this.eN.push(sr);
        continue
      }
      const Kr = sr.mesh;
      if (Kr.isBlocked || Kr.JN.hasAZeroComponent) continue;
      if (!Kr.isVisible || Kr.visibility <= 0 || 0 === (Kr.layerMask & rr.layerMask)) continue;
      if (Kr.lSr) {
        this.warned.has(Kr.name) || (this.warned.add(Kr.name), console.warn(`Lite: thin instance base ${Kr.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Cr
      } = Kr;
      if (!Cr) continue;
      Kr.computeWorldMatrix(), this.selected++;
      const br = this.listsFor(Kr.renderingGroupId);
      for (const rr of mb(Cr)) {
        const Lr = Gb(rr);
        Lr && (Lr.needAlphaBlendingForMesh(Kr) ? br.transparent.push(rr) : br.opaque.push(rr))
      }
    }
  }
  UH(rr, Lr) {
    if (Lr === rr.index >= 0) return;
    rr.steady = null;
    const tr = this.enabled;
    if (Lr) rr.index = tr.length, tr.push(rr);
    else {
      const Lr = tr.pop();
      Lr !== rr && (tr[rr.index] = Lr, Lr.index = rr.index), rr.index = -1
    }
  }
  listsFor(rr) {
    let Lr = this.groups.get(rr);
    return Lr || (Lr = {
      opaque: [],
      transparent: []
    }, this.groups.set(rr, Lr)), Lr
  }
}
var Lk = tr(42170);
class tk {
  constructor() {
    this.bundle = null, this.stale = !0, this.QS = new Set
  }
}
class pk {
  constructor(rr, Lr, tr) {
    this.device = rr, this.slots = Lr, this.host = tr, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new tk, this.iW = new tk, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new sC, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = rr => {
      rr.seen !== this.frame && (rr.draw && (rr.draw = null, this.args[5 * rr.slot + 1] = 0, this.argsDirty = !0, this.iW.stale ||= rr.iW), this.frame - rr.seen > 120 && (this.records.delete(rr.unit), this.freeSlots.push(rr.slot), rr.recorded && (this.bundleOf(rr).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(rr) {
      var Lr, tr;
      let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Lr = null === (tr = globalThis.navigator) || void 0 === tr ? void 0 : tr.userAgent) && void 0 !== Lr ? Lr : "";
      const sr = rr.adapterInfo;
      return "intel" === (null === sr || void 0 === sr ? void 0 : sr.vendor) && "gen-12lp" === sr.architecture && pr.includes("Windows")
    }(rr), (0, Lk.J)(this.direct)
  }
  EY() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, Lk.J)(this.directThisFrame)
  }
  add(rr, Lr, tr, pr) {
    let sr = this.records.get(rr);
    return sr || (sr = this.createRecord(rr), this.records.set(rr, sr)), sr.recorded && Kk(sr, Lr) || (this.bundleOf(sr).stale = !0), this.place(sr, Lr, tr, pr), sr
  }
  bundleOf(rr) {
    return rr.iW ? this.iW : this.main
  }
  addAgain(rr, Lr, tr, pr) {
    rr.recorded || (this.bundleOf(rr).stale = !0), this.place(rr, Lr, tr, pr)
  }
  place(rr, Lr, tr, pr) {
    rr.seen = this.frame, rr.iW && null === rr.draw && (this.iW.stale = !0), rr.draw = Lr, this.drawn++, tr && this.slots.write(rr.slot, tr, pr) && (this.slotsFrom = Math.min(this.slotsFrom, rr.slot), this.slotsTo = Math.max(this.slotsTo, rr.slot));
    const sr = this.args,
      Kr = 5 * rr.slot;
    sr[Kr] === Lr.count && sr[Kr + 1] === Lr.instances && sr[Kr + 2] === Lr.first || (sr[Kr] = Lr.count, sr[Kr + 1] = Lr.instances, sr[Kr + 2] = Lr.first, this.argsDirty = !0, this.iW.stale ||= rr.iW)
  }
  TN() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(rr) {
    for (const Lr of this.records.values()) Lr.draw && Lr.seen === this.frame && !Lr.iW && rr(Lr.draw, this.slots.data, Lr.slot * Gs / 4)
  }
  resourceDestroyed(rr) {
    this.main.stale ||= this.main.QS.has(rr), this.iW.stale ||= this.iW.QS.has(rr)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.iW.stale = !0
  }
  execute(rr, Lr, tr) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(rr, Lr, tr, "direct"), this.drawn;
    const pr = this.host.sceneGroup(Lr);
    if (!pr) return this.main.bundle = null, this.iW.bundle = null, this.recordedSceneGroup = null, this.encode(rr, Lr, tr, "direct"), this.drawn;
    this.recordedTarget === tr && this.recordedSceneGroup === pr || (this.recordedTarget = tr, this.recordedSceneGroup = pr, this.main.stale = !0, this.iW.stale = !0);
    const sr = this.main,
      Kr = this.iW;
    let Cr = !1;
    !sr.stale && sr.bundle || (sr.bundle = this.record(Lr, tr, pr, "indirect"), Cr = !0);
    const br = (0, Lk.n)();
    return (Kr.stale || this.rangedEpoch !== br) && (this.rangedEpoch = br, Kr.bundle = this.drawsRanged() ? this.record(Lr, tr, pr, "iW") : this.noRangedBundle(), Cr = !0), Cr && (this.bundles = Kr.bundle ? [sr.bundle, Kr.bundle] : [sr.bundle]), rr.executeBundles(this.bundles), rr.setBindGroup(0, pr), this.drawn
  }
  record(rr, Lr, tr, pr) {
    const sr = this.device.createRenderBundleEncoder({
      label: "iW" === pr ? "thin-bases-ranged" : "thin-bases",
      colorFormats: rr._colorFormat ? [rr._colorFormat] : [],
      depthStencilFormat: rr._depthStencilFormat,
      sampleCount: rr._sampleCount
    });
    return sr.setBindGroup(0, tr), this.encode(sr, rr, Lr, pr), sr.finish()
  }
  noRangedBundle() {
    for (const rr of this.records.values()) rr.iW && (rr.recorded = !1);
    return this.iW.QS.clear(), this.iW.stale = !1, null
  }
  drawsRanged() {
    for (const rr of this.records.values())
      if (rr.iW && rr.draw) return !0;
    return !1
  }
  encode(rr, Lr, tr, pr) {
    const sr = [];
    for (const kr of this.records.values()) "direct" !== pr && kr.iW !== ("iW" === pr) || (kr.recorded = !1, kr.draw && sr.push(kr));
    sr.sort(Ck);
    const Kr = "direct" === pr ? null : "iW" === pr ? this.iW : this.main;
    null === Kr || void 0 === Kr || Kr.QS.clear(), this.binder.reset();
    let Cr = !1;
    for (const kr of sr) {
      var br;
      const sr = kr.draw,
        Sr = this.host.pipelineFor(sr, Lr, tr);
      if (!Sr) {
        this.host.pipelineCompiling(sr, tr) ? Cr = !0 : Kr && this.keep(kr, sr, Kr.QS);
        continue
      }
      let Rr;
      if (kr.iW && "indirect" !== pr) {
        const rr = kr.unit.owner;
        Rr = "direct" === pr && (0, Lk.A)(rr) || (0, Lk.o)(rr) || void 0
      }
      if (Kr && this.keep(kr, sr, Kr.QS), 0 === (null === (br = Rr) || void 0 === br ? void 0 : br.count)) continue;
      this.binder.bind(rr, sr, Sr, this.slots.bindGroup, kr.slot * Gs);
      const Nr = 5 * kr.slot;
      if ("indirect" === pr) {
        sr.indexBuffer ? rr.drawIndexedIndirect(this.argsBuffer, 4 * Nr) : rr.drawIndirect(this.argsBuffer, 4 * Nr);
        continue
      }
      const yr = this.args;
      Rr ? sk(rr, null !== sr.indexBuffer, yr, Nr, Rr) : sr.indexBuffer ? rr.drawIndexed(yr[Nr], yr[Nr + 1], yr[Nr + 2], 0, 0) : rr.draw(yr[Nr], yr[Nr + 1], yr[Nr + 2], 0)
    }
    Kr && (Kr.stale = Cr)
  }
  keep(rr, Lr, tr) {
    rr.recorded = !0, rr.pipelineKey = Lr.pipelineKey, rr.materialGroup = Lr.material.bindGroup, rr.vertexBuffers.length = 0, rr.vertexBuffers.push(...Lr.vertexBuffers), rr.vertexOffsets = Lr.vertexOffsets, rr.indexBuffer = Lr.indexBuffer, rr.indexFormat = Lr.indexFormat;
    for (const pr of Lr.vertexBuffers) tr.add(pr);
    Lr.indexBuffer && tr.add(Lr.indexBuffer), tr.add(Lr.material.buffer);
    for (const pr of Lr.material.bound) pr && tr.add(pr)
  }
  createRecord(rr) {
    let Lr = this.freeSlots.pop();
    return void 0 === Lr && (Lr = this.slotCount++, this.grow()), {
      unit: rr,
      slot: Lr,
      iW: void 0 !== (0, Lk.o)(rr.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.iW.stale = !0), 5 * this.slotCount > this.args.length) {
      const rr = new Uint32Array(2 * this.args.length);
      rr.set(this.args), this.args = rr, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function sk(rr, Lr, tr, pr, sr) {
  const Kr = tr[pr + 1],
    Cr = sr.data;
  for (let br = 0; br < sr.count; br++) {
    const sr = Math.min(Cr[2 * br], Kr),
      kr = Math.min(Cr[2 * br + 1], Kr - sr);
    0 !== kr && (Lr ? rr.drawIndexed(tr[pr], kr, tr[pr + 2], 0, sr) : rr.draw(tr[pr], kr, tr[pr + 2], sr))
  }
}

function Kk(rr, Lr) {
  if (rr.pipelineKey !== Lr.pipelineKey || rr.materialGroup !== Lr.material.bindGroup || rr.indexBuffer !== Lr.indexBuffer || rr.indexFormat !== Lr.indexFormat || rr.vertexOffsets !== Lr.vertexOffsets || rr.vertexBuffers.length !== Lr.vertexBuffers.length) return !1;
  for (let tr = 0; tr < rr.vertexBuffers.length; tr++)
    if (rr.vertexBuffers[tr] !== Lr.vertexBuffers[tr]) return !1;
  return !0
}

function Ck(rr, Lr) {
  return CC(rr.draw, Lr.draw)
}

function bk(rr, Lr, tr) {
  if (rr.gpuVersion === Lr.gpuBuffersVersion) return !0;
  let pr;
  do {
    if (pr = Lr.gpuBuffersVersion, !kk(rr, Lr, tr)) return !1
  } while (Lr.gpuBuffersVersion !== pr);
  return rr.gpuVersion = pr, rr.fitInstances = 0, !0
}

function kk(rr, Lr, tr) {
  let pr = null;
  for (let Kr = 0; Kr < rr.slotData.length; Kr++) {
    var sr;
    const Cr = rr.slotData[Kr],
      br = Cr ? Lr.gpuBuffer(Cr) : tr;
    if (!br) return !1;
    Cr && rr.layout.instanceEnds[Kr] < 0 && Lr.cover(Cr, Number.POSITIVE_INFINITY), rr.buffers[Kr] = br;
    const kr = rr.mLr[Kr] + (Cr ? Lr.gpuOffset(Cr) : 0);
    kr !== (null !== (sr = pr) && void 0 !== sr ? sr : rr.offsets)[Kr] && (pr ??= rr.offsets.slice(), pr[Kr] = kr), rr.ends[Kr] = Cr ? Lr.gpuEnd(Cr) : br.size
  }
  return pr && (rr.offsets = pr), !0
}

function Sk(rr, Lr, tr, pr) {
  if (Lr <= rr.fitInstances) return null;
  const {
    layout: sr,
    ends: Kr,
    offsets: Cr,
    slotData: br,
    mLr: kr
  } = rr;
  let Sr = !1;
  for (let Rr = 0; Rr < sr.buffers.length; Rr++) {
    const rr = sr.instanceEnds[Rr];
    if (rr < 0) continue;
    const pr = (Lr - 1) * sr.buffers[Rr].arrayStride + rr;
    if (Kr[Rr] - Cr[Rr] < pr) return {
      index: Rr,
      needed: pr
    };
    const Nr = br[Rr];
    Nr && tr.cover(Nr, kr[Rr] + pr) && (Sr = !0)
  }
  return Sr && bk(rr, tr, pr), rr.fitInstances = Lr, null
}
var Rk = tr(40057),
  Nk = tr(40086);
const yk = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  qk = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  Bk = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  ak = "atlasIdxIn",
  ek = `((vertexInputs.aPackedLightLevels >> 16u) | ${FL.b.placed}u)`,
  Zk = "u32(vertexInputs.aShaderPackItem.x)",
  vk = `${FL.b.lifeform}u`;

function wk(rr) {
  return "item" === rr.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const xk = "bloxdSpEnchant",
  jk = "floor(finalWorld[3].xyz)";

function gk(rr, Lr, tr) {
  return "placed" === Lr.kind && rr.reads[tr].includes("bloxdFragmentBlockPosition")
}

function ck(rr, Lr) {
  let [tr, pr] = rr;
  return tr === Lr.point && pr === Lr.code
}

function lk(rr, Lr) {
  var tr;
  return null === (tr = rr.find((rr => rr[Lr]))) || void 0 === tr ? void 0 : tr[Lr]
}

function fk(rr, Lr) {
  const tr = lk(rr, "texture"),
    pr = lk(rr, "enchantTier"),
    sr = lk(rr, "glow"),
    Kr = lk(rr, "overlay"),
    Cr = Kr ? Lr.filter((rr => ck(rr, Kr))).length : 0;
  return Kr && 1 === Cr ? {
    texture: tr,
    overlay: Kr,
    enchantTier: pr,
    glow: sr
  } : {
    texture: tr,
    enchantTier: pr,
    glow: sr
  }
}

function uk(rr) {
  if ("item" === rr.kind) {
    return {
      vertexFlags: `(${Zk} & 0xffffu)`,
      varying: "vPackItem",
      value: Zk,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return rr.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: ek,
    varying: "vPackFlags",
    value: ek,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Hk(rr) {
  return "lifeform" === rr.kind ? vk : "0u"
}

function Ek(rr) {
  return !!rr.BLOXD_PLUGIN_ENCHANTMENT
}

function Yk(rr, Lr) {
  const {
    enchantTier: tr
  } = Lr;
  return tr && Ek(Lr.defines) && "lifeform" === Lr.kind && Jk(rr, "enchantTier") ? tr : null
}

function Fk(rr, Lr) {
  return Ek(Lr.defines) && Jk(rr, "enchantSpeed")
}

function ik(rr) {
  const {
    overlay: Lr,
    defines: tr
  } = rr;
  if (!Lr || !tr.DIFFUSE) return null;
  const pr = tr.VERTEXCOLOR || tr.INSTANCESCOLOR && tr.INSTANCES;
  return `vec4f(${Lr.colour}.rgb * uniforms.vDiffuseInfos.y${pr?" * fragmentInputs.vColor.rgb":""}, ${Lr.colour}.a)`
}
const nk = "fragmentInputs.vPackTexture";

function Dk(rr) {
  const {
    atlas: Lr,
    defines: tr,
    texture: pr
  } = rr;
  if (Lr || !tr.DIFFUSE) return null;
  if (pr) return {
    texture: "diffuseSampler",
    ...pr
  };
  const sr = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===tr.DIFFUSEDIRECTUV?"vMainUV1":2===tr.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== rr.kind) return sr;
  if (!tr.BLOXD_PLUGIN_ANIMATED) return {
    ...sr,
    id: nk
  };
  const Kr = gr.d.WGSL,
    Cr = (0, gr.Bb)(Kr, "uAnimStatesNum"),
    br = (0, gr.bb)(Kr, (0, Rk.d)(Kr), Cr),
    kr = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Cr})`,
    layers: [br],
    uv: `vec2f(${kr}.x, ${kr}.y * ${Cr} - ${br})`,
    levelUv: kr,
    id: nk
  }
}

function Tk(rr, Lr) {
  return "box" === Lr.kind && !!rr.hooks.surface && null !== Dk(Lr)
}

function Jk(rr, Lr) {
  return rr.reads.fragment.includes(Lr)
}

function Wk(rr) {
  return !!rr.BLOXD_LIGHTING && !rr.BLOXD_UNLIT
}

function Pk(rr, Lr, tr, pr) {
  const sr = rr.filter((rr => {
    let [tr, pr] = rr;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === tr && pr === Lr
  }));
  if (1 !== sr.length) throw new Error(`A model program for shader packs has ${0===sr.length?"no":"more than one"} ${pr} code before fog (lite/modelShaderPack.ts)`);
  return rr.map((rr => rr === sr[0] ? [rr[0], tr] : rr))
}

function Ok(rr, Lr, tr, pr) {
  const {
    hooks: sr
  } = rr, {
    kind: Kr,
    defines: Cr
  } = Lr, br = [...tr];
  var kr;
  Lr.atlas && sr.surface && br.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Gp(ak)]), "item" === Kr && br.push(["CUSTOM_VERTEX_DEFINITIONS", (0, gr.h)(gr.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), Tk(rr, Lr) && br.push(["CUSTOM_VERTEX_DEFINITIONS", (0, gr.h)(gr.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (kr = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Mp}[min(u32(${kr}) - 1u, arrayLength(&${Mp}) - 1u)], ${kr} > 0.5);\n`)]);
  const Sr = uk(Lr);
  Sr && (sr.surface || sr.light) && br.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Sr.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${Sr.varying} = ${Sr.value};`]);
  let Rr = pr;
  if (gk(rr, Lr, "fragment") && (br.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${jk});`]), Rr = [...Rr, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), Jk(rr, "localPosition") && br.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${wk(Lr)};`]), Ek(Cr) && sr.surface) {
    Fk(rr, Lr) && br.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const tr = Yk(rr, Lr);
    tr && br.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${tr});`]);
    const pr = (0, gr.pb)(gr.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    Rr = [...Pk(Rr, (0, Nk.i)(gr.d.WGSL), pr, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, Nk.e)(xk)]]
  }
  const {
    overlay: Nr
  } = Lr;
  Nr && ik(Lr) && sr.surface && (Rr = Rr.filter((rr => !ck(rr, Nr))));
  const yr = sr.light ? function(rr) {
    return "placed" === rr.kind ? {
      name: "terrain",
      engine: (0, ut.R)(gr.d.WGSL),
      pack: (0, ut.mb)(gr.d.WGSL)
    } : rr.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, ut.M)(gr.d.WGSL),
      pack: (0, ut.hb)(gr.d.WGSL)
    } : null
  }(Lr) : null;
  if (yr && (Rr = Pk(Rr, yr.engine, yr.pack, `${yr.name} light`), "placed" !== Kr && Wk(Cr))) {
    const rr = Cr.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, gr.Bb)(gr.d.WGSL, "uEntityLightLevels") : (0, gr.Jb)(gr.d.WGSL, "aLightLevels");
    br.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${ut.b}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, ut.kb)(gr.d.WGSL, rr)])
  }
  return {
    vertexCode: br,
    fragmentCode: Rr
  }
}

function Ak(rr, Lr, tr, pr) {
  return Pp(rr, Lr, tr, pr, "model")
}
const dk = "\t@builtin(position) position: vec4f,\n";

function Ik(rr, Lr) {
  const tr = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(rr)[0];
  return `${tr}${Lr}${rr.slice(tr.length)}`
}

function Xk(rr, Lr, tr) {
  let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: sr
  } = Lr, Kr = Op(Lr, pr), {
    kind: Cr,
    defines: br
  } = tr, kr = function(rr, Lr) {
    var tr, pr, sr, Kr;
    const {
      defines: Cr
    } = Lr, br = uk(Lr), kr = !!Cr.FOG, Sr = Ek(Cr), Rr = null !== (tr = null === br || void 0 === br ? void 0 : br.enchantTier) && void 0 !== tr ? tr : Yk(rr, Lr) ? "fragmentInputs.vPackEnchantTier" : "0u", Nr = "lifeform" === Lr.kind && !Cr.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (pr = null === br || void 0 === br ? void 0 : br.vertexFlags) && void 0 !== pr ? pr : Hk(Lr),
      vertexLocalPosition: wk(Lr),
      flags: null !== (sr = null === br || void 0 === br ? void 0 : br.flags) && void 0 !== sr ? sr : Hk(Lr),
      normal: "normalW",
      alpha: Nr ? "alpha * baseColor.a" : "alpha",
      alphaOut: Nr ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: kr ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: kr ? "1.0 - fog" : "0.0",
      enchantTier: Rr,
      enchantColour: Sr ? `${xk}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: Fk(rr, Lr) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: Jk(rr, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: ik(Lr),
      glow: null !== (Kr = Lr.glow) && void 0 !== Kr ? Kr : null
    }
  }(Lr, tr), Sr = rr.material.slots.has("uAnimDataPerTex"), Rr = rr.textures.filter((rr => /^textureAtlas\d+$/.test(rr.name))).length, Nr = tr.atlas && Rr > 0 ? {
    count: Rr,
    layers: tr.atlas.layers,
    width: tr.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: Sr ? (Lr, tr) => Ws(Lr, tr, function(rr) {
      const Lr = rr.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        ON: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: rr => `uniforms.uAnimDataPerTex[${rr}]${Lr}`
      }
    }(rr)) : null,
    ownLayer: Sr && Lr.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, yr = "placed" === Cr ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", qr = null !== Nr && void 0 !== Nr ? Nr : Dk(tr), Br = function(rr, tr, pr) {
    let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Kr = `${dp(Lr,tr)}${jt(Lr.sky,pr,Lr.stars)}${sr}${Vp(rr,Lr.code)}`;
    return `${(0,DL.H)()}${Kr}${Tp}${yr}${Lr.code}`
  };
  let {
    vertex: ar,
    fragment: er
  } = rr;
  null !== Nr && void 0 !== Nr && Nr.ownLayer && (ar = Ak(ar, Gp(ak).trim(), Gp(ak, !0).trim(), "texture word"));
  const Zr = rs(sr, kr);
  if (Zr) {
    const rr = gk(Lr, tr, "vertex") ? `\tbloxdSpCell = ${jk};\n` : "";
    ar = Ak(ar, yk, `${rr}${Zr.slice(1)}${yk}`, "vertex")
  }
  const vr = `${wt(Lr.sky,"input.position.xy")}${Ip(Lr,Kr,function(rr,Lr){return Lr.TWOSIDEDLIGHTING?rr:`select(-(${rr}), ${rr}, fragmentInputs.frontFacing)`}(kr.normal,br),kr.flags)}${Ls(sr,Lr.strict,Lr.program,qr,kr)}`;
  vr && (er = Ak(er, qk, `${vr.slice(1)}${qk}`, "surface")), Kr && Lr.sunShadow && !br.TWOSIDEDLIGHTING && (er = Ak(er, dk, `${dk}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const wr = ss(sr);
  if (wr) {
    const rr = ps(sr, Wk(br), !0, kr);
    er = Ak(er, Bk, `${rr}${wr.slice(1)}${Bk}`, "light")
  }
  const xr = Tk(Lr, tr) ? mp : "";
  return {
    ...rr,
    vertex: Ik(ar, Br(Nr, !1, !1, xr)),
    fragment: Ik(er, Br(qr, Kr, !0))
  }
}
class Mk {
  constructor(rr, Lr) {
    this.resources = rr, this.epoch = Lr, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const rr of this.instances.values()) rr.released = !0, this.resources.destroyBuffer(rr.buffer);
    this.instances.clear()
  }
}

function hk(rr) {
  return rr.failed && null !== rr.packGroup
}
class mk {
  constructor(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rk,
      sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zb;
    this.device = rr, this.resources = Lr, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.XLr = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new sC, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new uC((rr => this.modelSlot(rr).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, iL.b)("Lite: "), this.renderStates = new jC(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (rr, Lr) => this.keepSteady(rr, Lr), this.lists = void 0, this.slotCount = 0, this.XLr = pr, this.modelMeshes = sr, this.lists = new KC(sr, pr, this, this.warnOnce), this.earthSkyDraws = new Ob(this, rr, Lr), this.drawDefines = new ZC(Lr, this.warnOnce, ((rr, Lr, tr) => this.programWithModel(rr, Lr, tr)), hk), this.vertexLayouts = new FC(Lr, rr.limits, this.warnOnce), this.sceneLayout = cL(rr), this.frameLayout = rr.createBindGroupLayout({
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
    }), this.frameBuffer = rr.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new hb(rr, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = rr.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new pk(rr, new hb(rr, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (rr, Lr, tr) => this.pipelineFor(rr, Lr, tr),
      pipelineCompiling: (rr, Lr) => !rr.program.failed && !1 !== this.pipelines.get(`${rr.pipelineKey}|${Lr}`),
      sceneGroup: rr => {
        const Lr = tr(rr);
        return Lr || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Lr
      }
    }), Lr.onDestroy = rr => {
      this.thinBundle.resourceDestroyed(rr)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const sr = {
      order: rr,
      isTransparent: Lr,
      _direct: !Lr,
      bind: (rr, Lr) => this.createBinding(sr, Lr, tr, pr)
    };
    return sr
  }
  get pipelinesCompiling() {
    var rr;
    return this.compiling + (null !== (rr = this.skyCells) && void 0 !== rr && rr.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(rr) {
    var Lr;
    null === (Lr = this.earthSkyDraws.earthSkyLut) || void 0 === Lr || Lr.encode(rr)
  }
  prepare(rr, Lr, tr) {
    var pr, sr, Kr;
    let Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = Lr, this.drawDefines.view = Lr, this.thinBundle.EY(), this.writeFrameUniforms();
    const br = null !== (pr = null === Cr || void 0 === Cr ? void 0 : Cr.defineFor("model")) && void 0 !== pr ? pr : 0;
    this.drawDefines.modelPackVariant = br, this.earthSkyDraws.skyPackVariant = null !== (sr = null === Cr || void 0 === Cr ? void 0 : Cr.defineFor("sky")) && void 0 !== sr ? sr : 0, !Cr || 0 === br && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new Pb(this.device, Cr.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Cr, Lr.eye, Cr.pe()), this.refreshSkyPackGroups()), (0 !== (null !== (Kr = null === Cr || void 0 === Cr ? void 0 : Cr.skyCellsCodeId()) && void 0 !== Kr ? Kr : 0) || this.skyCells) && (this.skyCells ??= new Xb(this.device), this.skyCells.update(Cr)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const kr = rr.activeCamera;
    this.XLr.select(kr, this.keepSteadyBase), this.modelMeshes.select(kr, Lr), this.lists.collect(rr), tr && this.earthSkyDraws.pushEarthSky(tr, rr.iblIntensity), this.thinBundle.TN(), this.uploadMeshSlots()
  }
  pushDraws(rr, Lr, tr, pr, sr, Kr) {
    let Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const br = Kr.length;
    for (let kr = 0; kr < tr; kr++) {
      const tr = Lr[kr];
      let br = this.retainedDraw(rr, tr, pr, sr);
      if (void 0 === br && (br = this.drawFor(rr, tr, pr, sr), this.retain(tr, br)), br) {
        const rr = tr.owner,
          Lr = Cr ? Cr[kr] : -1;
        br.slotOffset = Lr < 0 ? this.writeMeshSlot(rr.getWorldMatrix().m, rr.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Lr], 16 * Lr), Kr.push(br)
      }
    }
    return Kr.length - br
  }
  bundleDraws(rr, Lr, tr) {
    let pr = 0;
    for (const sr of Lr) {
      let Lr = this.retainedDraw(rr, sr, tr, !1);
      const Kr = void 0 !== Lr;
      if (void 0 === Lr && (Lr = this.drawFor(rr, sr, tr, !1), this.retain(sr, Lr)), Lr) {
        const rr = sr.owner,
          tr = this.thinBundle.add(sr, Lr, rr.getWorldMatrix().m, rr.visibility);
        Kr && this.steadyFrom(sr, Lr, tr), pr++
      }
    }
    return pr
  }
  steadyFrom(rr, Lr, tr) {
    const pr = rr.owner,
      sr = this.XLr.base(pr),
      Kr = pr.material,
      {
        drawState: Cr,
        instance: br
      } = Lr.inputs.retained;
    if (!sr || !Kr || 1 !== rr.parts.materials.length || Gb(rr) !== Kr) return;
    const kr = sr.steady ??= {
      unit: rr,
      material: Kr,
      visibility: 1,
      draw: Lr,
      record: tr,
      drawState: Cr,
      instance: br,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    kr.unit = rr, kr.material = Kr, kr.visibility = pr.visibility, kr.draw = Lr, kr.record = tr, kr.drawState = Cr, kr.instance = br, kr.bindGroup = br.bindGroup, kr.gpuVersion = this.resources.gpuBuffersVersion, kr.fitInstances = Lr.inputs.fitInstances, kr.worldFlag = pr.getWorldMatrix().updateFlag, kr.handedFrame = this.frame
  }
  keepSteady(rr, Lr) {
    const tr = rr.steady;
    if (tr.handedFrame !== this.frame - 1 || (this.frame + tr.phase) % 8 === 0) return !1;
    const pr = rr.mesh,
      {
        unit: sr,
        draw: Kr,
        instance: Cr,
        drawState: br
      } = tr,
      kr = pr.forcedInstanceCount || pr.VLr;
    if (!pr.isVisible || pr.lSr || pr.visibility !== tr.visibility || 0 === (pr.layerMask & Lr.layerMask) || pr.material !== tr.material || 0 !== pr.renderingGroupId || pr.hasVertexAlpha || !this.drawDefines.definesHold(br, sr, br.instancing) || tr.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Kr.inputs, sr, br.instancing, Kr.program) || Kr.program.failed || Cr.released || kr <= 0 || kr > tr.fitInstances) return !1;
    if (Cr.frame !== this.frame && this.bindMaterial(Cr, this.modelUniforms.refreshModelUniforms(pr.rM(), Cr, Cr.model, this.view)), !Cr.bindable || Cr.bindGroup !== tr.bindGroup) return !1;
    const Sr = pr.computeWorldMatrix(),
      Rr = Sr.updateFlag !== tr.worldFlag;
    return tr.worldFlag = Sr.updateFlag, Kr.instances = kr, this.thinBundle.addAgain(tr.record, Kr, Rr ? Sr.m : null, tr.visibility), tr.handedFrame = this.frame, this.XLr.drawn++, !0
  }
  retainedDraw(rr, Lr, tr, pr) {
    const sr = this.inputs.get(Lr),
      Kr = null === sr || void 0 === sr ? void 0 : sr.retained;
    if (!sr || !Kr) return;
    const {
      drawState: Cr,
      program: br,
      instance: kr,
      instancing: Sr
    } = Kr, Rr = Lr.owner;
    if (RC(Rr) !== Sr) return;
    const Nr = this.instanceCount(Rr, Sr);
    if (Nr <= 0) return null;
    if (kr.released || br.failed || Cr.program !== br || !this.drawDefines.programCurrent(Cr, Lr, Sr, tr) || !this.inputsStamped(sr, Lr, Sr, br) || Rr.isUnIndexed !== Kr.unIndexed || this.indexKey(Lr) !== Kr.indexData) return;
    if (Kr.indexBuffer && Kr.gpuVersion !== this.resources.gpuBuffersVersion) {
      const rr = this.resources.gpuBuffer(Kr.indexData);
      if (!rr) return;
      Kr.indexBuffer = rr, Kr.gpuVersion = this.resources.gpuBuffersVersion
    }
    let yr = !1;
    if (kr.frame !== this.frame && (yr = this.modelUniforms.refreshModelUniforms(rr, kr, kr.model, this.view)), !this.bindMaterial(kr, yr) || !this.withGpuBuffers(sr) || !this.instanceBuffersFit(Rr.name, sr, Nr)) return null;
    const qr = this.makeDraw(br, sr, this.renderStates.renderState(Cr.model, Rr, pr, sr.state), kr, Nr);
    return this.setRange(qr, Lr, Kr.indexBuffer, Kr.indexData), qr
  }
  retain(rr, Lr) {
    const tr = this.drawDefines.drawStates.get(rr);
    if (!Lr || !tr || tr.program !== Lr.program) {
      const Lr = this.inputs.get(rr);
      return void(Lr && (Lr.retained = null))
    }
    const pr = rr.owner,
      sr = tr.instancing,
      Kr = this.indexKey(rr),
      Cr = Lr.inputs.retained;
    Cr ? (Cr.drawState = tr, Cr.instancing = sr, Cr.program = Lr.program, Cr.instance = Lr.material, Cr.indexData = Kr, Cr.unIndexed = pr.isUnIndexed, Cr.indexBuffer = Lr.indexBuffer, Cr.gpuVersion = this.resources.gpuBuffersVersion) : Lr.inputs.retained = {
      drawState: tr,
      instancing: sr,
      program: Lr.program,
      instance: Lr.material,
      indexData: Kr,
      unIndexed: pr.isUnIndexed,
      indexBuffer: Lr.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(rr, Lr, tr, pr) {
    const sr = Lr.owner,
      Kr = Gb(Lr);
    if (!Kr) return null;
    const Cr = Kr.getClassName();
    let br = null;
    if (function(rr) {
        return "LinesMesh" === rr.getClassName()
      }(sr)) {
      if (! function(rr) {
          return "ShaderMaterial" === rr.getClassName() && "color" === rr.shaderPath
        }(Kr)) return this.warnOnce(`lines:${Cr}`, `A LinesMesh with a ${Cr} is not drawn yet (${Kr.name})`), null;
      br = sr
    } else if ("StandardMaterial" !== Cr && "LiteMaterial" !== Cr) return this.warnOnce(`class:${Cr}`, `${Cr} is not drawn yet (${Kr.name})`), null;
    const kr = RC(sr),
      Sr = this.instanceCount(sr, kr);
    if (Sr <= 0) return null;
    const Rr = br ? this.lineProgramFor(sr, tr, kr) : this.drawDefines.programFor(rr, Lr, Kr, tr, kr);
    if (!Rr || Rr.failed) return null;
    const Nr = br ? null : this.drawDefines.drawStates.get(Lr).model,
      yr = Nr ? this.modelInstance(Nr, Rr) : this.materialInstance(sr, Rr);
    let qr = !1;
    if (yr.frame !== this.frame && (br ? vr(yr.ubo, br) : qr = this.modelUniforms.refreshModelUniforms(rr, yr, yr.model, this.view)), !this.bindMaterial(yr, qr)) return null;
    const Br = this.meshInputs(Lr, Rr, kr);
    if (!Br || !this.instanceBuffersFit(sr.name, Br, Sr)) return null;
    const ar = this.indexKey(Lr);
    let er = null;
    if (ar && !sr.isUnIndexed && (er = this.resources.gpuBuffer(ar), !er)) return null;
    const Zr = this.renderStates.renderState(null !== Nr && void 0 !== Nr ? Nr : Kr, sr, pr, Br.state, br ? "line-list" : "triangle-list"),
      wr = this.makeDraw(Rr, Br, Zr, yr, Sr);
    return this.setRange(wr, Lr, er, ar), wr
  }
  indexKey(rr) {
    const Lr = aC(rr);
    return Lr ? this.resources.modelIndex(Lr) : null
  }
  setRange(rr, Lr, tr, pr) {
    tr && (rr.indexBuffer = tr, rr.indexFormat = this.resources.indexFormat(pr));
    const sr = 4 * Lr.range + (tr ? 0 : 2);
    rr.unit = Lr, rr.first = Lr.parts.Ye[sr], rr.count = Lr.parts.Ye[sr + 1]
  }
  makeDraw(rr, Lr, tr, pr, sr) {
    Lr.state !== tr && (Lr.state = tr, Lr.pipelineKey = `${rr.id}|${Lr.layout.key}|${tr.key}`, Lr.pipeline = null);
    const Kr = Lr.draw ??= {
      program: rr,
      inputs: Lr,
      pipelineKey: "",
      layout: Lr.layout,
      state: tr,
      material: pr,
      slotOffset: 0,
      vertexBuffers: Lr.buffers,
      vertexOffsets: Lr.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: sr,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Kr.program = rr, Kr.pipelineKey = Lr.pipelineKey, Kr.state = tr, Kr.material = pr, Kr.vertexOffsets = Lr.offsets, Kr.indexBuffer = null, Kr.instances = sr, Kr
  }
  instanceCount(rr, Lr) {
    switch (Lr) {
      case "thin":
        return rr.forcedInstanceCount || rr.VLr;
      case "instanced":
        return this.prepareInstances(rr);
      case "none":
        return 1
    }
  }
  prepareInstances(rr) {
    const Lr = function(rr, Lr) {
      const tr = Lr._userInstancedBuffersStorage,
        pr = rr.batchUploads.get(Lr);
      if (pr) {
        var sr;
        if (pr.layout === (null !== (sr = null === tr || void 0 === tr ? void 0 : tr.interleavedKinds) && void 0 !== sr ? sr : null)) return pr;
        pr.release()
      }
      return new qL(rr, Lr, tr)
    }(this.resources, rr);
    return Lr.frame !== this.frame && Lr.pack(rr, this.modelMeshes.instanceBatch(rr), this.modelMeshes.worlds, this.frame), Lr.count
  }
  programWithModel(rr, Lr, tr) {
    const pr = this.modelSlot(rr),
      sr = vC(pr, rr, tr),
      Kr = this.drawDefines.modelPackKind(rr),
      Cr = Kr ? function(rr, Lr, tr, pr) {
        const sr = (0, fr.B)(rr, cr.i.name),
          Kr = [];
        for (const {
            feature: kr,
            state: Sr,
            active: Rr
          }
          of rr.features) {
          var Cr, br;
          const rr = Rr ? null === (Cr = (br = (0, nL.i)(kr)).FB) || void 0 === Cr ? void 0 : Cr.call(br, Sr) : void 0;
          rr && Kr.push(rr)
        }
        return {
          kind: Lr,
          atlas: null !== sr && void 0 !== sr && sr.active ? (0, cr.d)(sr.state) : null,
          defines: tr,
          ...fk(Kr, pr)
        }
      }(rr, Kr, Lr, pr.fragmentCode) : null;
    if (Cr && function(rr) {
        const Lr = rr.defines;
        return (null === rr.atlas || !!Lr.DIFFUSE && 1 === Lr.DIFFUSEDIRECTUV) && !!Lr.NORMAL && !Lr.REFLECTION && !Lr.EMISSIVEASILLUMINATION && !Lr.LINKEMISSIVEWITHDIFFUSE
      }(Cr)) {
      const tr = this.modelPackProgram(rr, Lr, `${sr}#${Kr}#sp${this.drawDefines.modelPackVariant}`, pr, Cr);
      if (tr && !tr.failed) return tr
    }
    return this.programOnce(sr, "standard", null, `a program for ${rr.name}`, (() => aK({
      defines: yC(Lr),
      vertexCode: pr.vertexCode,
      fragmentCode: pr.fragmentCode,
      pluginUniforms: pr.pluginUniforms
    })))
  }
  programOnce(rr, Lr, tr, pr, sr) {
    const Kr = this.programs.get(rr);
    if (Kr || this.unbuildable.has(rr)) return null !== Kr && void 0 !== Kr ? Kr : null;
    let Cr;
    try {
      Cr = sr()
    } catch (br) {
      return this.unbuildable.add(rr), this.warnOnce(`build:${rr}`, `could not build ${pr}: ${String(br)}`), null
    }
    return this.createProgram(rr, Cr, Lr, tr)
  }
  refreshSkyPackGroups() {
    const rr = this.shaderPackSky;
    if (!rr || rr.version === this.packSkyVersion) return;
    this.packSkyVersion = rr.version;
    let Lr = !1;
    for (const tr of this.programs.values()) {
      const rr = tr.packParts;
      null !== rr && void 0 !== rr && rr.sky && (tr.packGroup = this.packInputs.bindGroupFor(null, rr.sunShadow, null, rr.sky, rr.noise, rr.cells), Lr = !0)
    }
    Lr && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(rr, Lr, tr, pr, sr) {
    const Kr = this.drawDefines.modelPackVariant,
      Cr = {
        depth: !1,
        sunShadow: nb(Kr, !!this.sunShadow),
        sky: Db(Kr),
        noise: Tb(Kr),
        cells: Jb(Kr)
      };
    return this.programOnce(tr, `standard-sp${Kr}`, Cr, `a shader pack program for ${rr.name}, which draws without the pack`, (() => {
      const rr = function(rr) {
          return (0, TL.b)(rr, "model")
        }(Kr),
        tr = Ok(rr, sr, pr.vertexCode, pr.fragmentCode);
      return Xk(aK({
        defines: yC(Lr),
        ...tr,
        pluginUniforms: pr.pluginUniforms
      }), rr, sr, !!this.sunShadow)
    }))
  }
  lineProgramFor(rr, Lr, tr) {
    const pr = Zr(rr, tr, Lr, this.view);
    let sr = this.linePrograms.get(pr);
    var Kr;
    return sr || (sr = this.createProgram(`lines#${pr}`, (Kr = function(rr) {
      const Lr = new Map;
      for (let tr = 0; tr < Sr.length; tr++) rr & 1 << tr && Lr.set(Sr[tr], !0);
      return Lr
    }(pr), wK({
      defines: Kr,
      vertex: ZK,
      fragment: vK,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(pr, sr)), sr
  }
  createProgram(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const sr = this.nextProgramId++,
      Kr = `${tr}-${sr}`,
      Cr = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      br = [{
        binding: 0,
        visibility: Cr,
        buffer: {
          type: "uniform"
        }
      }];
    for (const Rr of Lr.textures) br.push({
      binding: Rr.binding,
      visibility: Cr,
      texture: {
        viewDimension: Rr.dimension
      }
    }), br.push({
      binding: Rr.samplerBinding,
      visibility: Cr,
      sampler: {}
    });
    const kr = this.device.createBindGroupLayout({
        label: Kr,
        entries: br
      }),
      Sr = {
        key: rr,
        id: sr,
        kind: tr,
        program: Lr,
        vertex: this.device.createShaderModule({
          label: `${Kr}-vertex`,
          code: Lr.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Kr}-fragment`,
          code: Lr.fragment
        }),
        materialLayout: kr,
        pipelineLayout: this.device.createPipelineLayout({
          label: Kr,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, kr, ...pr ? [Fb(this.device, pr)] : []]
        }),
        packGroup: pr ? this.packInputs.bindGroupFor(null, pr.sunShadow, null, pr.sky, pr.noise, pr.cells) : null,
        packParts: pr,
        failed: !1
      };
    return this.programs.set(rr, Sr), Sr
  }
  writeFrameUniforms() {
    const rr = this.frameUniforms;
    fC(this.view, rr), this.device.queue.writeBuffer(this.frameBuffer, 0, rr)
  }
  materialInstance(rr, Lr) {
    let tr = this.materials.get(rr);
    if (!tr) {
      const Lr = new Map;
      this.materials.set(rr, Lr);
      const {
        resources: pr,
        materials: sr
      } = this;
      rr.pM.addOnce((() => {
        for (const rr of Lr.values()) rr.released = !0, pr.destroyBuffer(rr.buffer);
        sr.delete(rr)
      })), tr = Lr
    }
    let pr = tr.get(Lr.key);
    return pr || (pr = this.newMaterialInstance(rr, null, Lr), tr.set(Lr.key, pr)), pr
  }
  modelInstance(rr, Lr) {
    const tr = this.modelSlot(rr);
    let pr = tr.instances.get(Lr.key);
    return pr || (pr = this.newMaterialInstance(rr, rr, Lr), tr.instances.set(Lr.key, pr)), pr
  }
  modelSlot(rr) {
    var Lr;
    let tr = rr.gpu[Hr.e.lite];
    return (null === (Lr = tr) || void 0 === Lr ? void 0 : Lr.epoch) !== this.resources.epoch && (tr = new Mk(this.resources, this.resources.epoch), rr.gpu[Hr.e.lite] = tr), tr
  }
  newMaterialInstance(rr, Lr, tr) {
    const pr = tr.program.material.floats,
      sr = new Float32Array(pr),
      Kr = new Map;
    return {
      owner: rr,
      model: Lr,
      program: tr,
      data: sr,
      uploaded: new Float32Array(pr).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${rr.name}-uniforms`,
        size: Math.max(16, 4 * pr),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Kr,
      ubo: new lC(tr.program.material.slots, sr, Kr),
      bindGroup: null,
      bound: new Array(2 * tr.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(rr) {
    const {
      data: Lr,
      uploaded: tr
    } = rr;
    for (let pr = 0; pr < Lr.length; pr++)
      if (Lr[pr] !== tr[pr]) return tr.set(Lr), void this.device.queue.writeBuffer(rr.buffer, 0, Lr)
  }
  bindMaterial(rr, Lr) {
    return rr.frame !== this.frame && (rr.frame = this.frame, Lr || this.uploadIfChanged(rr), rr.bindable = this.bindTextures(rr)), rr.bindable
  }
  bindTextures(rr) {
    const {
      program: Lr,
      bound: tr
    } = rr, pr = Lr.program.textures;
    let sr = !rr.bindGroup,
      Kr = !0;
    for (let Cr = 0; Cr < pr.length; Cr++) {
      const Lr = rr.textures.get(pr[Cr].name),
        br = Lr ? this.resources.boundTexture(Lr) : null;
      br ? tr[2 * Cr] === br.view && tr[2 * Cr + 1] === br.sampler || (tr[2 * Cr] = br.view, tr[2 * Cr + 1] = br.sampler, sr = !0) : (Lr || rr.ubo.expected.has(pr[Cr].name) || this.warnOnce(`texture:${rr.owner.name}:${pr[Cr].name}`, `${rr.owner.name} has no ${pr[Cr].name}`), Kr = !1)
    }
    if (!Kr) return sr && (rr.bindGroup = null), !1;
    if (sr) {
      const sr = [{
        binding: 0,
        resource: {
          buffer: rr.buffer
        }
      }];
      for (let rr = 0; rr < pr.length; rr++) sr.push({
        binding: pr[rr].binding,
        resource: tr[2 * rr]
      }), sr.push({
        binding: pr[rr].samplerBinding,
        resource: tr[2 * rr + 1]
      });
      rr.bindGroup = this.device.createBindGroup({
        label: `${rr.owner.name}-material`,
        layout: Lr.materialLayout,
        entries: sr
      })
    }
    return !0
  }
  writeMeshSlot(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, rr, Lr, tr), this.slotCount++ * Gs
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(rr, Lr, tr, pr, sr) {
    let Kr = this.inputs.get(rr);
    if (!Kr || Kr.program !== pr || !iC(Lr, Kr, this.resources, sr)) {
      var Cr;
      if (Kr = null !== (Cr = this.vertexLayouts.resolveInputs(Lr, tr, pr, sr)) && void 0 !== Cr ? Cr : void 0, !Kr) return null;
      this.inputs.set(rr, Kr)
    }
    return this.withGpuBuffers(Kr)
  }
  meshInputs(rr, Lr, tr) {
    const pr = this.inputs.get(rr);
    if (pr && this.inputsStamped(pr, rr, tr, Lr)) return this.withGpuBuffers(pr);
    const sr = rr.owner,
      Kr = aC(rr),
      Cr = this.vertexInputs(rr, sr, sr.name, Lr, Kr);
    return Cr && (Cr.geometry = eC(rr), Cr.instanceLayout = this.drawDefines.instanceLayout(sr, tr)), Cr
  }
  inputsStamped(rr, Lr, tr, pr) {
    return function(rr, Lr, tr, pr) {
      return rr.program === tr && rr.geometry === eC(Lr) && rr.instanceLayout === pr
    }(rr, Lr, pr, this.drawDefines.instanceLayout(Lr.owner, tr))
  }
  withGpuBuffers(rr) {
    return bk(rr, this.resources, this.zeroBuffer) ? rr : null
  }
  instanceBuffersFit(rr, Lr, tr) {
    const pr = Sk(Lr, tr, this.resources, this.zeroBuffer);
    if (pr) {
      const sr = Lr.ends[pr.index] - Lr.offsets[pr.index] + Lr.mLr[pr.index];
      return this.warnOnce(`overrun:${rr}`, `${rr} draws ${tr} instances from a ${sr}-byte buffer (${pr.needed} needed)`), !1
    }
    return !0
  }
  createBinding(rr, Lr, tr, pr) {
    const sr = `${Lr._colorFormat}|${Lr._depthStencilFormat}|${Lr._depthCompare}|${Lr._sampleCount}`,
      Kr = EL(this.device, Lr);
    if (rr === this.skyLastRenderable) {
      let tr = null;
      return {
        renderable: rr,
        pipeline: Kr,
        draw: rr => tr ? this.drawSky(rr, Lr, sr, tr) : 0,
        update: rr => {
          tr = rr
        }
      }
    }
    return {
      renderable: rr,
      pipeline: Kr,
      draw: rr => (pr ? pr.execute(rr, Lr, sr) : 0) + this.drawList(rr, Lr, sr, tr)
    }
  }
  drawSky(rr, Lr, tr, pr) {
    const sr = this.skyCovered(Lr, tr, pr),
      Kr = sr ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Cr = Kr.length > 0;
    if (Cr) {
      var br;
      const tr = (null !== (br = Lr._depthCompare) && void 0 !== br ? br : lL).startsWith("greater") ? 0 : 1;
      rr.setViewport(0, 0, pr.targetWidth, pr.targetHeight, tr, tr)
    }
    const kr = sr ? this.earthSkyDraws.skyBodyCover.draw(rr, (pr => this.drawList(rr, Lr, tr, pr))) : this.drawList(rr, Lr, tr, Kr);
    return Cr && rr.setViewport(0, 0, pr.targetWidth, pr.targetHeight, 0, 1), kr
  }
  skyCovered(rr, Lr, tr) {
    const pr = this.earthSkyDraws.skyBodyCover,
      sr = pr.needs.length > 0 && pr.fits(tr);
    if (!sr && !pr.aheadOn(tr)) return !1;
    for (const br of this.lists.skyDraws) this.readyDraw(br, rr, Lr);
    let Kr = sr;
    for (const br of pr.needs) Kr = null !== this.pipelineFor(br, rr, Lr) && Kr;
    let Cr = !0;
    for (const br of pr.warms) Cr = this.settledOn(br, rr, Lr) && Cr;
    for (const br of pr.dusk) Cr = this.settledOn(br, rr, Lr) && Cr;
    return pr.warmedOn(Lr, Cr), Kr
  }
  settledOn(rr, Lr, tr) {
    return null !== this.pipelineFor(rr, Lr, tr) || rr.program.failed || !1 === this.pipelines.get(`${rr.pipelineKey}|${tr}`)
  }
  drawList(rr, Lr, tr, pr) {
    let sr = 0;
    const Kr = this.binder;
    Kr.reset();
    for (const Cr of pr) {
      const pr = this.readyDraw(Cr, Lr, tr);
      pr && (Kr.bind(rr, pr, pr.inputs.pipeline, this.meshSlots.bindGroup, pr.slotOffset), pr.indexBuffer ? rr.drawIndexed(pr.count, pr.instances, pr.first, 0, 0) : rr.draw(pr.count, pr.instances, pr.first, 0), sr++)
    }
    return sr
  }
  awaitsCells(rr) {
    var Lr;
    return !(null === (Lr = rr.packParts) || void 0 === Lr || !Lr.cells) && ! function(rr) {
      var Lr;
      return null !== (Lr = db.get(rr)) && void 0 !== Lr && Lr
    }(this.device)
  }
  readyDraw(rr, Lr, tr) {
    const pr = rr.whileCompiling && this.readyDraw(rr.whileCompiling, Lr, tr),
      sr = !!this.pipelineFor(rr, Lr, tr) && (!rr.needs || !!this.pipelineFor(rr.needs, Lr, tr));
    return rr.warms && this.pipelineFor(rr.warms, Lr, tr), sr ? rr : pr
  }
  pipelineFor(rr, Lr, tr) {
    var pr, sr;
    if (rr.program.failed) return null;
    const Kr = this.awaitsCells(rr.program),
      Cr = rr.inputs;
    if (Cr.pipeline && Cr.pipelineTarget === tr) return Kr ? null : Cr.pipeline;
    const br = `${rr.pipelineKey}|${tr}`,
      kr = this.pipelines.get(br);
    if (void 0 !== kr) return kr && (Cr.pipeline = kr, Cr.pipelineTarget = tr), Kr ? null : kr || null;
    this.pipelines.set(br, null);
    const {
      program: Sr,
      layout: Rr,
      state: Nr
    } = rr;
    let yr;
    Nr.canvasAlphaOne && (yr = {
      [aL]: 1
    }), Nr.gateOpen && (yr = {
      ...yr,
      [EK]: 1
    });
    const qr = {
      label: `standard-${Sr.id}`,
      layout: Sr.pipelineLayout,
      vertex: {
        module: Sr.vertex,
        entryPoint: "main",
        buffers: Rr.buffers
      },
      fragment: vL({
        module: Sr.fragment,
        entryPoint: "main",
        constants: yr
      }, Lr, Nr.blend, Nr.colourWrite, Nr.blendAlpha),
      depthStencil: Lr._depthStencilFormat ? {
        format: Lr._depthStencilFormat,
        depthCompare: null !== (pr = null !== (sr = Nr.depthCompare) && void 0 !== sr ? sr : Lr._depthCompare) && void 0 !== pr ? pr : lL,
        depthWriteEnabled: Nr.depthWrite,
        depthBias: Nr.depthBias,
        depthBiasSlopeScale: Nr.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: Lr._sampleCount
      },
      primitive: {
        topology: Nr.topology,
        frontFace: Nr.frontFace,
        cullMode: Nr.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(qr).then((rr => {
      this.compiling--, this.pipelines.set(br, rr)
    }), (rr => {
      this.compiling--, this.reportFailure(Sr, br, rr)
    })), null
  }
  forEachSunShadowCaster(rr) {
    const Lr = this.caster,
      tr = (tr, pr, sr) => {
        const Kr = tr.unit && function(rr) {
          const Lr = rr.material.model;
          return null !== Lr && (Lr.lifeform || Lr.item) && Lr.castsSunShadow && "triangle-list" === rr.state.topology
        }(tr) ? aC(tr.unit) : null;
        if (!Kr) return;
        const Cr = tr.unit.owner;
        switch (Lr.geometry = Kr, Lr.skip = Cr.noSunShadowVertices, Lr.indexed = null !== tr.indexBuffer, Lr.first = tr.first, Lr.count = tr.count, Lr.hN = pr, Lr.worldAt = sr, Lr.instances = null, Lr.instanceCount = 1, Lr.thin = !1, RC(Cr)) {
          case "thin": {
            const rr = Cr._thinInstanceDataStorage.matrixData;
            if (!rr) return;
            Lr.instances = rr, Lr.instanceCount = Math.min(tr.instances, rr.length / 16), Lr.thin = !0;
            break
          }
          case "instanced": {
            const rr = this.resources.batchUploads.get(Cr);
            if (!rr || rr.frame !== this.frame || !this.writeBatchCasters(rr)) return;
            break
          }
        }
        rr(Lr)
      };
    for (const pr of this.lists.opaqueDraws) tr(pr, this.meshSlots.data, pr.slotOffset / 4);
    this.thinBundle.forEachDrawn(tr)
  }
  writeBatchCasters(rr) {
    const {
      caster: Lr
    } = this, tr = rr.packedMatrices, pr = rr.count;
    Lr.instances = tr, Lr.instanceCount = pr;
    let sr = -1;
    for (let Kr = 0; Kr < pr; Kr++) {
      const Lr = Gk(rr.packedRowMesh(Kr));
      Lr && sr < 0 ? (this.casterWorlds.length < 16 * pr && (this.casterWorlds = new Float32Array(tr.length)), this.casterWorlds.set(tr.subarray(0, 16 * Kr)), sr = Kr) : !Lr && sr >= 0 && (this.casterWorlds.set(tr.subarray(16 * Kr, 16 * Kr + 16), 16 * sr), sr++)
    }
    return sr >= 0 && (Lr.instances = this.casterWorlds, Lr.instanceCount = sr), Lr.instanceCount > 0
  }
  async reportFailure(rr, Lr, tr) {
    const pr = [];
    let sr = !0;
    for (const [Kr, Cr] of [
        ["vertex", rr.vertex],
        ["fragment", rr.fragment]
      ]) {
      const rr = await Cr.getCompilationInfo();
      for (const Lr of rr.messages) sr &&= "error" !== Lr.type, pr.push(`${Kr}:${Lr.lineNum}:${Lr.linePos} ${Lr.type}: ${Lr.message}`)
    }
    if (sr && !rr.packGroup) return this.pipelines.set(Lr, !1), console.error(`Lite: pipeline ${Lr} failed`, tr), void RL(this.device, "mesh", rr.kind, tr);
    rr.failed || (rr.failed = !0, console.error(`Lite: program ${rr.id} failed`, tr, pr.join("\n"), {
      program: rr.program,
      key: rr.key
    }), RL(this.device, "mesh", rr.kind, tr, sr ? null : pr[0]))
  }
}

function Gk(rr) {
  var Lr, tr;
  const pr = null === (Lr = rr.xG) || void 0 === Lr || null === (tr = Lr.aShaderPackItem) || void 0 === tr ? void 0 : tr.x;
  return void 0 !== pr && 0 !== (pr & FL.h)
}
var Qk = tr(54969),
  Vk = tr(54973),
  zk = tr(54977),
  Uk = tr(54940);
const rS = [0, 3, 1, 4, 2, 5];

function LS(rr, Lr, tr, pr, sr) {
  const Kr = tr[0].width;
  try {
    return sr ? function(rr, Lr, tr) {
      const pr = (0, Uk.e)(rr, tr, tr, 6);
      for (let sr = 0; sr < 6; sr++)(0, Uk.h)(rr, pr, sr, Lr[rS[sr]], {
        invertY: !1
      });
      return pr.texture
    }(rr, tr, Kr) : function(rr, Lr, tr, pr) {
      const sr = rr.createTexture({
        label: "sink-cube",
        size: {
          width: tr,
          height: tr,
          depthOrArrayLayers: 6
        },
        format: pr,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Kr = 0; Kr < 6; Kr++) rr.queue.copyExternalImageToTexture({
        source: Lr[rS[Kr]]
      }, {
        texture: sr,
        origin: {
          x: 0,
          y: 0,
          z: Kr
        }
      }, {
        width: tr,
        height: tr
      });
      return sr
    }(Lr, tr, Kr, 1 === pr ? "r8unorm" : "rgba8unorm")
  } finally {
    tS(tr)
  }
}

function tS(rr) {
  for (const Lr of null !== rr && void 0 !== rr ? rr : []) null === Lr || void 0 === Lr || Lr.close()
}
async function pS(rr) {
  const Lr = [],
    tr = [];
  if (await Promise.all(rr.map(((rr, pr) => (Lr[pr] = null, rr.then((rr => {
      Lr[pr] = rr
    }), (rr => {
      tr.push(rr)
    })))))), tr.length > 0) throw tS(Lr), tr[0];
  return Lr
}
class sS {
  constructor(rr) {
    this.Ky = rr, this.starts = [], this.lengths = [], this.used = 0, rr > 0 && (this.starts.push(0), this.lengths.push(rr))
  }
  allocate(rr) {
    const {
      starts: Lr,
      lengths: tr
    } = this;
    for (let pr = 0; pr < Lr.length; pr++) {
      if (tr[pr] < rr) continue;
      const sr = Lr[pr];
      return tr[pr] === rr ? (Lr.splice(pr, 1), tr.splice(pr, 1)) : (Lr[pr] += rr, tr[pr] -= rr), this.used += rr, sr
    }
    return -1
  }
  free(rr, Lr) {
    this.used -= Lr;
    const tr = Math.min(rr + Lr, this.Ky);
    tr > rr && this.release(rr, tr - rr)
  }
  grow(rr) {
    const Lr = this.Ky;
    this.Ky = rr, this.release(Lr, rr - Lr)
  }
  truncate(rr) {
    const {
      starts: Lr,
      lengths: tr
    } = this;
    for (let pr = Lr.length - 1; pr >= 0 && Lr[pr] + tr[pr] > rr; pr--) Lr[pr] >= rr ? (Lr.splice(pr, 1), tr.splice(pr, 1)) : tr[pr] = rr - Lr[pr];
    this.Ky = rr
  }
  release(rr, Lr) {
    const {
      starts: tr,
      lengths: pr
    } = this;
    let sr = 0,
      Kr = tr.length;
    for (; sr < Kr;) {
      const Lr = sr + Kr >> 1;
      tr[Lr] < rr ? sr = Lr + 1 : Kr = Lr
    }
    const Cr = sr,
      br = Cr > 0 && tr[Cr - 1] + pr[Cr - 1] === rr,
      kr = Cr < tr.length && rr + Lr === tr[Cr];
    br && kr ? (pr[Cr - 1] += Lr + pr[Cr], tr.splice(Cr, 1), pr.splice(Cr, 1)) : br ? pr[Cr - 1] += Lr : kr ? (tr[Cr] = rr, pr[Cr] += Lr) : (tr.splice(Cr, 0, rr), pr.splice(Cr, 0, Lr))
  }
}
const KS = 256;
class CS {
  constructor(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = rr, this.onReplaced = Lr, this.mergeGap = tr, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Ye = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const sr = Math.max(KS, Math.ceil(pr / KS) * KS);
    this.bytes = new Uint8Array(sr), this.words = new Uint32Array(this.bytes.buffer), this.Ye = new sS(sr / KS)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(rr) {
    return Math.max(1, Math.ceil(rr / KS)) * KS
  }
  allocate(rr) {
    let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr;
    const pr = CS.slotBytes(rr),
      sr = pr / KS;
    let Kr = this.Ye.allocate(sr);
    Kr < 0 && (this.grow(this.Ye.Ky + sr), Kr = this.Ye.allocate(sr));
    const Cr = Kr * KS;
    return this.growTo(Cr + Math.max(tr, pr)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Cr, Cr + pr), Lr && this.bytes.set(new Uint8Array(Lr.buffer, Lr.byteOffset, Math.min(Lr.byteLength, pr)), Cr), this.markDirty(Cr, Cr + pr), Cr
  }
  growTo(rr) {
    const Lr = Math.ceil(rr / KS);
    Lr > this.Ye.Ky && this.grow(Lr)
  }
  free(rr, Lr) {
    this.freed.push(rr, Lr)
  }
  write(rr, Lr, tr, pr) {
    let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (pr <= 0) return;
    pr <= 1024 && 0 === (3 & (rr | tr | pr)) ? this.copyWords(rr >> 2, Lr.buffer, tr >> 2, pr >> 2) : this.bytes.set(new Uint8Array(Lr.buffer, tr, pr), rr);
    let Kr = rr + pr;
    if (sr) {
      const Lr = rr + 4 * Math.ceil(pr / 4);
      this.bytes.fill(0, Kr, Lr), Kr = Lr
    }
    this.markDirty(rr, Kr)
  }
  copyWords(rr, Lr, tr, pr) {
    let sr = this.sourceWords.get(Lr);
    sr || (sr = new Uint32Array(Lr, 0, Lr.byteLength >> 2), this.sourceWords.set(Lr, sr));
    const Kr = this.words;
    for (let Cr = 0; Cr < pr; Cr++) Kr[rr + Cr] = sr[tr + Cr]
  }
  move(rr, Lr, tr) {
    this.bytes.copyWithin(Lr, rr, rr + tr), this.markDirty(Lr, Lr + tr)
  }
  flush() {
    for (const Lr of this.retired) this.onReplaced(Lr), Lr.destroy();
    this.retired.length = 0;
    const rr = this.dirtyStarts.length;
    if (rr > 0) {
      const {
        dirtyStarts: Lr,
        dirtyEnds: tr,
        order: pr
      } = this;
      pr.length = rr;
      for (let br = 0; br < rr; br++) pr[br] = br;
      rr > 1 && pr.sort(((rr, tr) => Lr[rr] - Lr[tr]));
      const sr = this.mergeGap;
      let Kr = Lr[pr[0]],
        Cr = tr[pr[0]];
      for (let br = 1; br < rr; br++) {
        const rr = pr[br];
        Lr[rr] - Cr <= sr ? Cr = Math.max(Cr, tr[rr]) : (this.send(Kr, Cr), Kr = Lr[rr], Cr = tr[rr])
      }
      this.send(Kr, Cr), Lr.length = 0, tr.length = 0
    }
    this.holding = !1
  }
  TN() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const rr = this.freed;
    for (let Lr = 0; Lr < rr.length; Lr += 2) this.Ye.free(rr[Lr] / KS, rr[Lr + 1] / KS);
    rr.length = 0
  }
  send(rr, Lr) {
    this.device.queue.writeBuffer(this.gpu, rr, this.bytes.buffer, rr, Lr - rr);
    for (const tr of this.replaced) {
      const pr = Math.min(Lr, tr.size);
      pr > rr && this.device.queue.writeBuffer(tr, rr, this.bytes.buffer, rr, pr - rr)
    }
  }
  markDirty(rr, Lr) {
    rr &= -4, Lr = Lr + 3 & -4, this.holding ? (this.dirtyStarts.push(rr), this.dirtyEnds.push(Lr)) : this.send(rr, Lr)
  }
  grow(rr) {
    const Lr = this.Ye.Ky,
      tr = Math.max(2 * Lr, rr),
      pr = new Uint8Array(tr * KS);
    pr.set(this.bytes);
    const sr = this.gpu;
    this.gpu = this.createGpu(pr.byteLength), this.bytes = pr, this.words = new Uint32Array(pr.buffer), this.Ye.grow(tr), sr && (this.replaced.push(sr), this.onReplaced(sr)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Lr * KS)
  }
  createGpu(rr) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: rr,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function bS(rr) {
  return Array.isArray(rr) ? new Float32Array(rr) : rr
}

function kS(rr, Lr, tr, pr, sr) {
  const Kr = hr(sr),
    Cr = Math.min(sr, pr.byteLength);
  if (Kr === Cr && pr.byteOffset % 4 === 0) return void rr.queue.writeBuffer(Lr, tr, pr.buffer, pr.byteOffset, Kr);
  const br = new Uint8Array(Kr);
  br.set(new Uint8Array(pr.buffer, pr.byteOffset, Cr)), rr.queue.writeBuffer(Lr, tr, br)
}

function SS(rr, Lr, tr) {
  const pr = "linear",
    sr = "nearest";
  let Kr = sr,
    Cr = sr,
    br = "nearest",
    kr = !Lr;
  switch (rr) {
    case 11:
      Kr = pr, Cr = pr;
      break;
    case 3:
      Kr = pr, Cr = pr, br = Lr ? "linear" : "nearest";
      break;
    case 8:
      br = Lr ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Cr = pr;
      break;
    case 6:
      Cr = pr, br = Lr ? "linear" : "nearest";
      break;
    case 7:
      Cr = pr, kr = !0;
      break;
    case 9:
      Kr = pr;
      break;
    case 10:
      Kr = pr, br = Lr ? "linear" : "nearest";
      break;
    case 2:
      Kr = pr, Cr = pr, tr > 1 ? (br = "linear", kr = !1) : kr = !0;
      break;
    case 12:
      Kr = pr, kr = !0;
      break;
    default:
      kr = !0
  }
  return tr > 1 && !kr ? {
    magFilter: pr,
    minFilter: pr,
    mipmapFilter: "linear",
    maxAnisotropy: tr
  } : {
    magFilter: Kr,
    minFilter: Cr,
    mipmapFilter: br,
    ...kr ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function RS(rr) {
  return 0 === rr ? "clamp-to-edge" : 2 === rr ? "mirror-repeat" : "repeat"
}
class NS {
  constructor(rr, Lr) {
    let {
      vertexArena: tr = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = rr, this.device = Lr, this.buffers = new WeakMap, this.uLr = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = tr ? this.createArena() : null
  }
  createArena() {
    return new CS(this.device, (rr => {
      var Lr;
      null === (Lr = this.onDestroy) || void 0 === Lr || Lr.call(this, rr), this.gpuBuffersVersion++
    }))
  }
  rebind(rr, Lr) {
    this.engine = rr, this.device = Lr, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const tr of this.liveUploads) tr.rebind();
    for (const tr of this.rebindWaiters.splice(0)) tr()
  }
  flushUploads() {
    var rr;
    null === (rr = this.arena) || void 0 === rr || rr.flush()
  }
  endUploadFrame() {
    var rr;
    null === (rr = this.arena) || void 0 === rr || rr.TN()
  }
  vertexBufferCreated(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tr ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(rr);
    const sr = bS(Lr);
    rr.Ky = sr.byteLength, this.buffers.set(rr, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: tr && null !== this.arena,
      pending: sr,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: pr
    })
  }
  vertexBufferUpdated(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      pr = arguments.length > 3 ? arguments[3] : void 0;
    const sr = this.buffers.get(rr);
    if (!sr) return;
    const Kr = bS(Lr),
      Cr = void 0 === pr ? Kr.byteLength : Math.min(pr, Kr.byteLength);
    this.update(sr, Kr, tr, Cr)
  }
  vertexBufferFloatsUpdated(rr, Lr, tr, pr) {
    const sr = this.buffers.get(rr);
    if (!sr) return;
    const Kr = tr * Float32Array.BYTES_PER_ELEMENT,
      Cr = (pr - tr) * Float32Array.BYTES_PER_ELEMENT;
    sr.slot >= 0 && Cr > 0 && Kr + Cr <= sr.size ? this.writeSlot(sr, Kr, Lr, Lr.byteOffset + Kr, Cr, !1) : sr.gpu && Cr > 0 && Kr + Cr <= sr.gpu.size ? this.device.queue.writeBuffer(sr.gpu, Kr, Lr.buffer, Lr.byteOffset + Kr, Cr) : this.update(sr, Lr.subarray(tr, pr), Kr, Cr)
  }
  indexBufferCreated(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(rr);
    const pr = function(rr) {
      if (rr instanceof Uint16Array || rr instanceof Uint32Array) return rr;
      for (let Lr = 0; Lr < rr.length; Lr++)
        if (rr[Lr] >= 65535) return new Uint32Array(rr);
      return new Uint16Array(rr)
    }(Lr);
    rr.is32Bits = 4 === pr.BYTES_PER_ELEMENT, rr.Ky = pr.byteLength, this.buffers.set(rr, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: pr,
      ownsPending: pr !== Lr,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: tr
    })
  }
  bufferDeleted(rr) {
    const Lr = this.buffers.get(rr);
    null !== Lr && void 0 !== Lr && Lr.gpu ? (this.destroyBuffer(Lr.gpu), this.gpuBuffersVersion++) : Lr && Lr.slot >= 0 && (this.arena.free(Lr.slot, Lr.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(rr)
  }
  update(rr, Lr, tr, pr) {
    if (rr.slot >= 0) this.updateSlot(rr, Lr, tr, pr);
    else if (rr.gpu) {
      if (tr + hr(pr) > rr.gpu.size) {
        const Lr = this.device.createBuffer({
            label: rr.label,
            size: hr(Math.max(2 * rr.gpu.size, tr + pr)),
            usage: rr.usage | GPUBufferUsage.COPY_SRC
          }),
          sr = this.device.createCommandEncoder();
        sr.copyBufferToBuffer(rr.gpu, 0, Lr, 0, rr.gpu.size), this.device.queue.submit([sr.finish()]), this.destroyBuffer(rr.gpu), this.gpuBuffersVersion++, rr.gpu = Lr
      }
      kS(this.device, rr.gpu, tr, Lr, pr)
    } else {
      const Kr = new Uint8Array(Lr.buffer, Lr.byteOffset, pr),
        Cr = rr.pending;
      if (Cr && rr.ownsPending && tr + pr <= Cr.byteLength) new Uint8Array(Cr.buffer, Cr.byteOffset, Cr.byteLength).set(Kr, tr);
      else if (Cr && 0 === tr && pr === Cr.byteLength && Lr.byteLength === pr) rr.pending = Lr, rr.ownsPending = !1;
      else {
        var sr;
        const Lr = new Uint8Array(Math.max(null !== (sr = null === Cr || void 0 === Cr ? void 0 : Cr.byteLength) && void 0 !== sr ? sr : 0, tr + pr));
        Cr && Lr.set(new Uint8Array(Cr.buffer, Cr.byteOffset, Cr.byteLength)), Lr.set(Kr, tr), rr.pending = Lr, rr.ownsPending = !0
      }
    }
  }
  updateSlot(rr, Lr, tr, pr) {
    const sr = this.arena;
    tr + hr(pr) > rr.size && (rr.size = hr(Math.max(2 * rr.size, tr + pr)), sr.growTo(rr.slot + rr.size), this.gpuBuffersVersion++), 0 === pr ? this.writeSlot(rr, tr, qS, 0, 4, !1) : this.writeSlot(rr, tr, Lr, Lr.byteOffset, pr, !0)
  }
  writeSlot(rr, Lr, tr, pr, sr, Kr) {
    const Cr = Lr + (Kr ? hr(sr) : sr);
    Cr > rr.slotBytes && this.moveSlot(rr, Cr), this.arena.write(rr.slot + Lr, tr, pr, sr, Kr)
  }
  moveSlot(rr, Lr) {
    const tr = this.arena,
      pr = CS.slotBytes(Math.max(Lr, Math.min(2 * rr.slotBytes, rr.size))),
      sr = tr.allocate(pr, null, rr.size);
    tr.move(rr.slot, sr, rr.slotBytes), tr.free(rr.slot, rr.slotBytes), rr.slot = sr, rr.slotBytes = pr, this.gpuBuffersVersion++
  }
  cover(rr, Lr) {
    const tr = this.buffers.get(rr);
    if (!tr || tr.slot < 0) return !1;
    const pr = Math.min(Lr, tr.size);
    return !(pr <= tr.slotBytes) && (this.moveSlot(tr, pr), !0)
  }
  destroyBuffer(rr) {
    var Lr;
    null === (Lr = this.onDestroy) || void 0 === Lr || Lr.call(this, rr), rr.destroy()
  }
  gpuBuffer(rr) {
    const Lr = this.buffers.get(rr);
    if (!Lr) return null;
    if (Lr.slot >= 0) return this.arena.buffer;
    if (Lr.arena && Lr.pending) {
      const rr = Lr.pending,
        tr = this.arena;
      return Lr.size = hr(rr.byteLength), Lr.slotBytes = CS.slotBytes(function(rr) {
        const Lr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength);
        let tr = Lr.length;
        if (rr.byteOffset % 4 === 0) {
          for (; tr % 4 !== 0 && 0 === Lr[tr - 1];) tr--;
          if (tr % 4 === 0) {
            const Lr = new Uint32Array(rr.buffer, rr.byteOffset, tr / 4);
            let pr = Lr.length;
            for (; pr > 0 && 0 === Lr[pr - 1];) pr--;
            tr = 4 * pr
          }
        }
        for (; tr > 0 && 0 === Lr[tr - 1];) tr--;
        return tr
      }(rr)), Lr.slot = tr.allocate(Lr.slotBytes, rr, Lr.size), Lr.pending = null, tr.buffer
    }
    if (!Lr.gpu && Lr.pending) {
      const rr = Lr.pending;
      Lr.gpu = this.device.createBuffer({
        label: Lr.label,
        size: hr(rr.byteLength),
        usage: Lr.usage
      }), kS(this.device, Lr.gpu, 0, rr, rr.byteLength), Lr.pending = null
    }
    return Lr.gpu
  }
  gpuOffset(rr) {
    var Lr, tr;
    const pr = null !== (Lr = null === (tr = this.buffers.get(rr)) || void 0 === tr ? void 0 : tr.slot) && void 0 !== Lr ? Lr : -1;
    return pr < 0 ? 0 : pr
  }
  gpuEnd(rr) {
    var Lr, tr;
    const pr = this.buffers.get(rr);
    return pr ? pr.slot >= 0 ? pr.slot + pr.size : null !== (Lr = null === (tr = pr.gpu) || void 0 === tr ? void 0 : tr.size) && void 0 !== Lr ? Lr : 0 : 0
  }
  vertexInput(rr, Lr, tr) {
    var pr, sr, Kr, Cr;
    return null !== (pr = null !== (sr = tr && this.modelInput(tr, Lr)) && void 0 !== sr ? sr : null === (Kr = null !== (Cr = this.uLr.get(rr)) && void 0 !== Cr ? Cr : this.batchUploads.get(rr)) || void 0 === Kr ? void 0 : Kr.inputs[Lr]) && void 0 !== pr ? pr : null
  }
  modelInput(rr, Lr) {
    const tr = this.geometrySlot(rr);
    let pr = tr.inputs.get(Lr);
    if (void 0 === pr) {
      const sr = rr.vertexAttributes.find((rr => rr.kind === Lr));
      pr = sr ? new BL(this.modelKey(tr, sr.data, !1), sr.offset, sr.stride, sr.components, !1, sr.glType, sr.isNormalized) : null, tr.inputs.set(Lr, pr)
    }
    return pr
  }
  modelIndex(rr) {
    return rr.indexData && this.modelKey(this.geometrySlot(rr), rr.indexData, !0)
  }
  geometrySlot(rr) {
    var Lr;
    let tr = rr.gpu[Hr.e.lite];
    if ((null === (Lr = tr) || void 0 === Lr ? void 0 : Lr.epoch) !== this.epoch) {
      const Lr = new Map,
        pr = () => {
          for (const rr of Lr.values()) this.bufferDeleted(rr)
        },
        sr = rr => {
          const tr = Lr.get(rr);
          tr && this.vertexBufferUpdated(tr, rr)
        };
      tr = {
        keys: Lr,
        inputs: new Map,
        release: pr,
        updated: sr,
        epoch: this.epoch
      }, rr.gpu[Hr.e.lite] = tr
    }
    return tr
  }
  modelKey(rr, Lr, tr) {
    let pr = rr.keys.get(Lr);
    if (!pr) {
      if (tr) {
        const rr = {
          Ky: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(rr, Lr, "model-indices"), pr = rr
      } else pr = {
        Ky: 0
      }, this.vertexBufferCreated(pr, Lr, !1, "model-vertices");
      rr.keys.set(Lr, pr)
    }
    return pr
  }
  indexFormat(rr) {
    return rr.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(rr, Lr) {
    --rr.refs > 0 || (this.releaseTexture(rr), tS(rr.images), null !== Lr && this.textures.delete(Lr))
  }
  load(rr, Lr) {
    const {
      epoch: tr
    } = this, pr = Lr.decoded = async function(rr) {
      if ("cube" === rr.kind) return async function(rr) {
        if (6 !== rr.length) throw new Error(`${rr.length} files where six faces were expected`);
        const Lr = await pS(rr.map((rr => Ur(rr)))),
          tr = Lr[0].width;
        return pS(Lr.map((async rr => {
          if (rr.width === tr && rr.height === tr) return rr;
          try {
            return await createImageBitmap(rr, {
              ...Vr,
              resizeWidth: tr,
              resizeHeight: tr
            })
          } finally {
            rr.close()
          }
        })))
      }(rr.files);
      if ("data" === rr.kind && rr.data) return [await createImageBitmap(new Blob([rr.data]), Vr)];
      return [await Ur(yS(rr))]
    }(rr.source).then((rr => {
      0 === Lr.refs || tr !== this.epoch ? tS(rr) : Lr.images = rr
    }));
    this.track(Lr, yS(rr.source), pr, (() => {
      Lr.wanted && !Lr.failed && Lr.refs > 0 && this.upload(rr, Lr)
    }))
  }
  canvasUpdated(rr, Lr, tr) {
    const {
      state: pr
    } = this.textureSlot(rr);
    pr.dynamicSource = {
      invertY: Lr,
      premultiplied: tr
    }, pr.dynamic && this.pushDynamic(rr.source, pr)
  }
  bindEngineTexture(rr, Lr) {
    this.handleBindings.set(rr, Lr)
  }
  async atlasArrays(rr) {
    const {
      device: Lr,
      epoch: tr
    } = this;
    let pr;
    try {
      pr = await LL(Lr, rr)
    } catch (Kr) {
      if (tr === this.epoch) {
        if (!SL(Lr)) throw Kr;
        await new Promise((rr => {
          this.rebindWaiters.push(rr)
        }))
      }
      return this.atlasArrays(rr)
    }
    if (pr.forEach(((Lr, tr) => {
        this.atlasSources.has(Lr) || this.atlasSources.set(Lr, {
          sources: rr,
          index: tr,
          stride: pr[0].layers
        })
      })), tr !== this.epoch) return pr;
    const sr = (0, Qk.e)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Cr of pr) this.handleBindings.has(Cr) || this.handleBindings.set(Cr, {
      view: Cr.texture.createView({
        dimension: "2d-array"
      }),
      sampler: sr
    });
    return pr
  }
  boundTexture(rr) {
    const Lr = this.handleBindings.get(rr);
    if (Lr) return Lr;
    const tr = this.atlasSources.get(rr);
    if (tr) return this.rebuildAtlas(rr, tr), null;
    const pr = rr;
    if (pr.released) return null;
    const sr = this.textureSlot(pr, !0),
      {
        state: Kr
      } = sr;
    if (!Kr.view && (Kr.wanted = !0, Kr.loading || Kr.failed || this.upload(pr, Kr), !Kr.view)) return null;
    const Cr = this.chosenSampler(pr, sr),
      br = sr.bound;
    return br && br.view === Kr.view && br.sampler === Cr ? br : (sr.bound = {
      view: Kr.view,
      sampler: Cr
    }, sr.bound)
  }
  rebuildAtlas(rr, Lr) {
    let {
      sources: tr,
      index: pr,
      stride: sr
    } = Lr;
    if (this.atlasRebuilds.has(rr)) return;
    this.atlasRebuilds.add(rr);
    const {
      epoch: Kr
    } = this;
    this.atlasArrays(tr).then((Lr => {
      Lr[0].layers === sr && Lr[pr] ? Kr === this.epoch && this.handleBindings.set(rr, this.handleBindings.get(Lr[pr])) : console.error(`Lite: the new device splits the atlas ${zr(tr.urls[0])} into other arrays than its materials read`)
    }), (rr => {
      console.error(`Lite: could not build the atlas ${zr(tr.urls[0])} again on a new device`, rr)
    }))
  }
  textureLoaded(rr) {
    var Lr, tr;
    return null !== (Lr = null === (tr = this.heldSlot(rr)) || void 0 === tr ? void 0 : tr.state.decoded) && void 0 !== Lr ? Lr : null
  }
  textureFailed(rr) {
    var Lr;
    return !0 === (null === (Lr = this.heldSlot(rr)) || void 0 === Lr ? void 0 : Lr.state.failed)
  }
  heldSlot(rr) {
    const Lr = rr.gpu[Hr.e.lite];
    return (null === Lr || void 0 === Lr ? void 0 : Lr.epoch) === this.epoch ? Lr : void 0
  }
  chosenSampler(rr, Lr) {
    const {
      samplingMode: tr,
      wrapU: pr,
      wrapV: sr
    } = rr.sampler, Kr = Lr.state.hasMips, Cr = function(rr, Lr) {
      const {
        bilinear: tr,
        trilinear: pr
      } = Hr.h;
      return !Lr && rr !== tr || 11 !== rr && rr !== pr && rr !== tr ? 1 : 4
    }(tr, Kr), br = Lr.sampler;
    if (br && br.samplingMode === tr && br.hasMips === Kr && br.anisotropy === Cr && br.wrapU === pr && br.wrapV === sr) return br.sampler;
    const kr = this.samplerFor(tr, Kr, Cr, pr, sr);
    return Lr.sampler = {
      samplingMode: tr,
      hasMips: Kr,
      anisotropy: Cr,
      wrapU: pr,
      wrapV: sr,
      sampler: kr
    }, kr
  }
  releaseTexture(rr) {
    var Lr, tr;
    rr.view && (null === (tr = this.onDestroy) || void 0 === tr || tr.call(this, rr.view));
    null === (Lr = rr.destroy) || void 0 === Lr || Lr.call(rr)
  }
  textureSlot(rr) {
    let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const tr = rr.gpu[Hr.e.lite];
    if ((null === tr || void 0 === tr ? void 0 : tr.epoch) === this.epoch) return tr;
    const pr = function(rr) {
      let {
        source: Lr,
        sampler: tr
      } = rr;
      return "canvas" === Lr.kind ? null : `${Lr.kind}|${yS(Lr)}|${tr.noMipmap}|${tr.samplingMode}|${tr.invertY}`
    }(rr);
    let sr = null === pr ? void 0 : this.textures.get(pr);
    var Kr;
    sr || (sr = {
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
      dynamicSource: null !== (Kr = null === tr || void 0 === tr ? void 0 : tr.state.dynamicSource) && void 0 !== Kr ? Kr : null
    }, null !== pr && (this.textures.set(pr, sr), this.load(rr, sr), Lr && !tr && this.firstBindDecodes++));
    sr.refs++;
    const Cr = sr,
      {
        epoch: br
      } = this,
      kr = {
        state: sr,
        bound: null,
        sampler: null,
        release: () => {
          br === this.epoch && this.releaseSlot(Cr, pr)
        },
        epoch: br
      };
    return rr.gpu[Hr.e.lite] = kr, kr
  }
  samplerFor(rr, Lr, tr, pr, sr) {
    const Kr = `${rr}|${Lr}|${tr}|${pr}|${sr}`;
    let Cr = this.samplers.get(Kr);
    if (!Cr) {
      const br = {
        ...SS(rr, Lr, tr),
        addressModeU: RS(pr),
        addressModeV: RS(sr)
      };
      Cr = (0, Qk.e)(this.engine, br), this.samplers.set(Kr, Cr)
    }
    return Cr
  }
  upload(rr, Lr) {
    const {
      source: tr,
      sampler: pr
    } = rr;
    Lr.hasMips = !pr.noMipmap, "canvas" === tr.kind ? this.createDynamic(tr, Lr) : "cube" === tr.kind ? this.uploadCube(Lr, tr.luminance) : this.uploadImage(Lr, !0 === pr.invertY, tr.url)
  }
  uploadImage(rr, Lr, tr) {
    const [pr] = rr.images;
    rr.images = null;
    const {
      epoch: sr
    } = this, Kr = (0, Vk.e)(this.engine, pr, {
      mipMaps: rr.hasMips,
      invertY: Lr,
      srgb: !1
    }).then((Lr => {
      pr.close(), 0 !== rr.refs && sr === this.epoch ? (rr.view = Lr.view, rr.destroy = Lr.texture.destroy.bind(Lr.texture)) : Lr.texture.destroy()
    }));
    this.track(rr, tr, Kr)
  }
  track(rr, Lr, tr, pr) {
    const {
      epoch: sr
    } = this;
    rr.loading = !0, this.pending++, tr.catch((tr => {
      sr === this.epoch && (rr.failed = !0, console.warn(`Lite: could not load texture ${zr(Lr)}`, tr))
    })).finally((() => {
      sr === this.epoch && (rr.loading = !1, this.pending--, null === pr || void 0 === pr || pr())
    }))
  }
  uploadCube(rr, Lr) {
    const tr = rr.images;
    rr.images = null;
    const pr = LS(this.engine, this.device, tr, (0, Hr.s)(Lr), rr.hasMips);
    rr.view = pr.createView({
      dimension: "cube"
    }), rr.destroy = () => {
      pr.destroy()
    }
  }
  createDynamic(rr, Lr) {
    const {
      canvas: tr
    } = rr, pr = (0, zk.b)(this.engine, Math.max(1, tr.width), Math.max(1, tr.height), {
      mipMaps: Lr.hasMips,
      srgb: !1
    });
    Lr.dynamic = pr, Lr.view = pr.view, Lr.destroy = () => {
      pr.texture.destroy()
    }, this.pushDynamic(rr, Lr)
  }
  pushDynamic(rr, Lr) {
    const tr = Lr.dynamicSource,
      pr = Lr.dynamic,
      {
        canvas: sr
      } = rr;
    if (tr && pr && 0 !== sr.width && 0 !== sr.height) return sr.width !== pr.width || sr.height !== pr.height ? (this.releaseTexture(Lr), Lr.dynamic = null, Lr.view = null, void this.createDynamic(rr, Lr)) : void(0, zk.d)(this.engine, pr, sr, {
      invertY: tr.invertY,
      premultiplyAlpha: tr.premultiplied
    })
  }
}

function yS(rr) {
  return "cube" === rr.kind ? rr.rootUrl : "canvas" === rr.kind ? "canvas" : rr.url
}
const qS = new Uint8Array(4);
var BS = tr(41099);

function aS(rr) {
  const Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  rr._colorAttachment.storeOp = rr._targetSignature._sampleCount > 1 ? Lr : "store";
  const tr = rr._renderPassDescriptor.depthStencilAttachment;
  tr && (tr.depthStoreOp = Lr, tr.stencilStoreOp && (tr.stencilStoreOp = Lr))
}
var eS = tr(39997),
  ZS = tr(39525),
  vS = tr(39563),
  wS = tr(39596),
  xS = tr(42174);
const jS = new Float64Array([1, 1, 1]),
  gS = new Float64Array([0, 1, 0]),
  cS = new Float64Array(4),
  lS = new Float32Array(16),
  fS = new Float64Array(3),
  uS = new Float64Array(4);

function HS(rr, Lr, tr) {
  rr.fov = Lr.fov, rr.near = Lr.near, rr.far = Lr.far, rr.renderWidth = tr.renderWidth, rr.renderHeight = tr.renderHeight, (0, wS.r)(Lr.holderRotation, 0, cS, 0), (0, wS.c)(jS, 0, cS, 0, Lr.holderPosition, 0, lS);
  const pr = Lr.Drr;
  fS[0] = pr[0], fS[1] = pr[1], fS[2] = pr[2] + 1;
  const sr = rr.viewMatrix;
  (0, wS.k)(pr, fS, gS, sr), (0, wS.i)(sr, 0, sr), (0, wS.l)(sr, lS, 0, sr), (0, wS.i)(sr, 0, sr);
  const Kr = rr.worldMatrix;
  (0, wS.i)(sr, 0, Kr), rr.eye[0] = Kr[12], rr.eye[1] = Kr[13], rr.eye[2] = Kr[14], uS[0] = rr.fov, uS[1] = rr.renderWidth / rr.renderHeight, uS[2] = rr.near, uS[3] = rr.far, (0, wS.p)(uS, rr.projectionMatrix), (0, wS.l)(sr, rr.projectionMatrix, 0, rr.viewProjectionMatrix), (0, xS.f)(rr.viewProjectionMatrix, rr.frustum)
}

function ES(rr, Lr) {
  let tr = rr.frustumPlanes;
  tr || (tr = rr.frustumPlanes = Array.from({
    length: 6
  }, (() => new eS.e(0, 0, 0, 0))));
  for (let pr = 0; pr < 6; pr++) {
    const rr = tr[pr].normal;
    rr._x = Lr[4 * pr], rr._y = Lr[4 * pr + 1], rr._z = Lr[4 * pr + 2], rr._isDirty = !0, tr[pr].d = Lr[4 * pr + 3]
  }
}

function YS(rr, Lr) {
  const tr = Lr.clearColor;
  rr.clearColour[0] = tr.r, rr.clearColour[1] = tr.g, rr.clearColour[2] = tr.b, rr.clearColour[3] = tr.a;
  const pr = Lr.ambientColor;
  rr.ambientColour[0] = pr.r, rr.ambientColour[1] = pr.g, rr.ambientColour[2] = pr.b, rr.animationRatio = Lr.animationRatio, rr.frameId = Lr.frameId, rr.version++
}

function FS(rr, Lr) {
  (0, vS.D)(Lr, rr.skyLightColour, 0, rr.ambientLightColour, 0), rr.Jsr.set(Lr.Jsr)
}

function iS(rr) {
  const Lr = rr.model.view;
  return Lr.animTick = (0, ZS.h)(), Lr.timeMs = performance.now(), YS(Lr, rr.Se), rr.My.FB && FS(Lr, rr), rr.model.update(Lr.frameId), Lr
}

function nS(rr) {
  const Lr = rr.Se,
    {
      view: tr,
      nrr: pr
    } = rr.model;
  return HS(tr, pr, Lr.zB()), Lr.onBeforeRenderObservable.notifyObservers(Lr), ES(Lr, tr.frustum), Lr.onBeforeCameraRenderObservable.notifyObservers(Lr.activeCamera), iS(rr)
}
var DS = tr(39684),
  TS = tr(40051);

function JS(rr) {
  var Lr, tr;
  const pr = (0, fr.db)(rr);
  if (!pr || pr.diffuseTexture && (0, TS.h)(rr)) return null;
  const sr = null === (Lr = (0, fr.B)(pr, cr.i.name)) || void 0 === Lr ? void 0 : Lr.state,
    Kr = null === (tr = (0, fr.B)(pr, Rk.c.name)) || void 0 === tr ? void 0 : tr.state,
    Cr = new Float32Array(16);
  return function(rr, Lr, tr, pr, sr) {
    var Kr, Cr;
    const br = xs;
    sr.set(rr.diffuseColor, br.diffuse), sr[br.diffuse + 3] = rr.alpha, sr.set(rr.ambientColor, br.ambientAndCutoff), sr[br.ambientAndCutoff + 3] = rr.alphaCutOff, sr.set(rr.emissiveColor, br.emissiveAndLevel), sr[br.emissiveAndLevel + 3] = null !== (Kr = null === (Cr = rr.diffuseTexture) || void 0 === Cr ? void 0 : Cr.level) && void 0 !== Kr ? Kr : 1, sr[br.anim + 3] = pr ? 1 : 0, null !== Lr && void 0 !== Lr && Lr.animDataPerTex ? (sr[br.anim + 1] = ZS.e, sr[br.anim + 2] = Lr.animDataPerTex.length / 3 - 1) : tr && (sr[br.anim + 1] = tr.numAnimStates, sr[br.anim + 2] = tr.ticksPerAnimState)
  }(pr, sr, Kr, (0, TS.o)(rr), Cr), {
    model: pr,
    atlas: sr,
    texture: sr ? "atlas" : pr.diffuseTexture ? "single" : "none",
    animated: sr ? !!sr.animDataPerTex : !!Kr,
    liquid: (0, TS.l)(rr),
    customRenderMat: (0, TS.h)(rr),
    uniformData: Cr
  }
}
var WS = tr(4273);
class PS {
  constructor(rr) {
    this.units = rr, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var rr;
    this.buffer.destroy(), null === (rr = this.twin) || void 0 === rr || rr.destroy()
  }
}
class oS {
  constructor(rr, Lr) {
    this.arena = rr, this.Ye = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Ye = new sS(Lr);
    const tr = new PS(Lr);
    tr.buffer = this.createBuffer(tr, !1), this.backings.push(tr), this.refresh()
  }
  get Ky() {
    return this.Ye.Ky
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
    let rr = 0;
    for (const Lr of this.backings) rr += Lr.units * (this.arena.unitBytes + (Lr.twin ? this.arena.twinUnitBytes : 0));
    return rr
  }
  holds(rr) {
    return rr.start + rr.length <= this.usable
  }
  lost(rr) {
    return this.dropped || rr.start + rr.length > this.Ky
  }
  write(rr, Lr) {
    const {
      device: tr,
      unitBytes: pr
    } = this.arena;
    for (const sr of this.backings) {
      const Kr = (sr.units - rr.start) * pr;
      Kr > 0 && tr.queue.writeBuffer(sr.buffer, rr.start * pr, Lr, 0, Math.min(Lr.byteLength, Kr))
    }
  }
  writeLight(rr, Lr) {
    const {
      device: tr,
      twinUnitBytes: pr,
      verticesPerUnit: sr
    } = this.arena, {
      light: Kr,
      count: Cr
    } = this.arena.twinLight(Lr, Math.min(Lr.length, rr.length * sr));
    for (const br of this.backings) {
      br.twin || (br.twin = this.createBuffer(br, !0));
      const Lr = (br.units - rr.start) * sr;
      Lr > 0 && tr.queue.writeBuffer(br.twin, rr.start * pr, Kr, 0, Math.min(Cr, Lr))
    }
  }
  grow(rr) {
    this.arena.assertNotDrawing();
    const {
      device: Lr,
      unitBytes: tr,
      label: pr
    } = this.arena, sr = this.backings[this.backings.length - 1], Kr = new PS(rr), Cr = Lr.createCommandEncoder({
      label: `${pr}-grow`
    });
    Kr.buffer = this.createBuffer(Kr, !1), Cr.copyBufferToBuffer(sr.buffer, 0, Kr.buffer, 0, sr.units * tr), sr.twin && (Kr.twin = this.createBuffer(Kr, !0), Cr.copyBufferToBuffer(sr.twin, 0, Kr.twin, 0, sr.units * this.arena.twinUnitBytes)), Lr.queue.submit([Cr.finish()]), this.backings.push(Kr), this.Ye.grow(rr)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const rr of this.backings) rr.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(rr, Lr) {
    const {
      device: tr,
      unitBytes: pr,
      twinUnitBytes: sr,
      usage: Kr,
      label: Cr
    } = this.arena;
    tr.pushErrorScope("out-of-memory");
    const br = tr.createBuffer({
      label: Lr ? `${Cr}-light` : Cr,
      size: rr.units * (Lr ? sr : pr),
      usage: (Lr ? this.arena.twinUsage : Kr) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, tr.popErrorScope().then((tr => {
      this.arena.awaitingVerdict--, this.settle(rr, Lr, !tr, !0)
    }), (tr => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Cr} buffer, taken as failed: ${String(tr)}`), this.settle(rr, Lr, !1, !1)
    })), br
  }
  settle(rr, Lr, tr, pr) {
    const sr = this.backings.indexOf(rr);
    if (!(this.dropped || sr < 0)) {
      if (!tr) {
        if (pr && this.arena.ranOutOfMemory(rr.units, rr.units * (Lr ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === sr) return void this.drop();
        for (const rr of this.backings.splice(sr)) rr.destroy();
        return this.Ye.truncate(this.backings[sr - 1].units), this.growable = !1, void this.promote()
      }
      Lr ? rr.twinReady = !0 : (rr.bufferReady = !0, this.arena.allocatedBuffer(rr.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: rr
    } = this;
    let Lr = 0;
    for (; Lr + 1 < rr.length && rr[Lr].ready && rr[Lr + 1].ready;) Lr++;
    for (const tr of rr.splice(0, Lr)) tr.destroy();
    this.refresh()
  }
  refresh() {
    const rr = this.backings[0];
    this.buffer = rr.buffer, this.twin = rr.twinReady ? rr.twin : null, this.usable = !this.dropped && rr.bufferReady ? rr.units : 0
  }
}
class OS {
  constructor(rr, Lr, tr, pr) {
    let {
      verticesPerUnit: sr = 1,
      twinUsage: Kr = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = rr, this.unitBytes = Lr, this.usage = tr, this.label = pr, this.pages = [], this.DN = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, iL.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Lr % 4 !== 0) throw new Error(`${pr}: ${Lr}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = sr, this.twinUsage = Kr, this.twinValueBytes = sr > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * sr
  }
  twinLight(rr, Lr) {
    if (4 === this.twinValueBytes) return this.widened.length < Lr && (this.widened = new Float32Array(Math.max(Lr, 2 * this.widened.length))), this.widened.set(rr.subarray(0, Lr)), {
      light: this.widened,
      count: Lr
    };
    const tr = Lr % this.verticesPerUnit;
    if (0 === tr) return {
      light: rr,
      count: Lr
    };
    const pr = Lr - tr + this.verticesPerUnit;
    return this.padded.length < pr && (this.padded = new Uint16Array(Math.max(pr, 2 * this.padded.length))), this.padded.set(rr.subarray(0, Lr)), this.padded.fill(0, Lr, pr), {
      light: this.padded,
      count: pr
    }
  }
  allocate(rr) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), rr > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const sr of this.pages) {
      const Lr = sr.Ye.allocate(rr);
      if (Lr >= 0) return {
        page: sr,
        start: Lr,
        length: rr
      }
    }
    const Lr = this.pages[this.pages.length - 1];
    if (null !== Lr && void 0 !== Lr && Lr.canGrow) {
      const tr = Math.min(this.ceiling, Math.max(2 * Lr.Ky, Lr.Ky + rr));
      if (tr - Lr.Ky >= rr) return Lr.grow(tr), {
        page: Lr,
        start: Lr.Ye.allocate(rr),
        length: rr
      }
    }
    Lr && Lr !== this.pages[0] && 0 === Lr.Ye.used && Lr.drop();
    const tr = Math.floor(1048576 / this.unitBytes),
      pr = new oS(this, Math.max(rr, Math.min(this.ceiling, tr)));
    return this.pages.push(pr), {
      page: pr,
      start: pr.Ye.allocate(rr),
      length: rr
    }
  }
  free(rr) {
    this.assertNotDrawing();
    const {
      page: Lr
    } = rr;
    Lr.Ye.free(rr.start, rr.length), 0 === Lr.Ye.used && Lr !== this.pages[0] && Lr !== this.pages[this.pages.length - 1] && Lr.drop()
  }
  retire() {
    for (const rr of this.pages) rr.retire()
  }
  remove(rr) {
    const Lr = this.pages.indexOf(rr);
    Lr >= 0 && this.pages.splice(Lr, 1)
  }
  ranOutOfMemory(rr, Lr) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${Lr}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, rr), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, rr) / 2));
    const tr = performance.now();
    tr >= this.shortageUntil && (this.forgetFailedAt = tr + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = tr + 1e3)
  }
  allocatedBuffer(rr) {
    rr >= this.failed && (this.failed = 1 / 0);
    const Lr = Math.min(2 * rr, Math.floor((rr + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Lr))
  }
  stats() {
    let rr = 0,
      Lr = 0,
      tr = 0,
      pr = 0;
    for (const sr of this.pages) rr += sr.Ky, Lr += sr.Ye.used, tr += sr.hasTwin ? sr.Ky * this.twinUnitBytes : 0, pr += sr.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: rr * this.unitBytes,
      usedBytes: Lr * this.unitBytes,
      twinBytes: tr,
      allocatedBytes: pr
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: rr,
      maxStorageBufferBindingSize: Lr
    } = this.device.limits;
    let tr = Math.floor(Math.min(67108864, rr) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (tr = Math.min(tr, Math.floor(Lr / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (tr = Math.min(tr, Math.floor(Lr / this.twinUnitBytes))), tr
  }
}
const AS = 16383;

function dS(rr, Lr, tr, pr, sr) {
  let Kr = 0;
  for (let Cr = tr; Cr < pr; Cr += AS) rr.drawIndexed(6 * Math.min(AS, pr - Cr), 1, 0, Lr + 4 * Cr, sr), Kr++;
  return Kr
}
class IS {
  constructor(rr, Lr) {
    this.recordsGroup = Lr, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const tr = Ht.h.strideWithoutAtlas;
    this.vertexArena = new OS(rr, tr, GPUBufferUsage.VERTEX, `terrain-vertices-${tr}`), this.quadArena = new OS(rr, DS.b, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const pr = (0, Et.d)(new Uint16Array(98298), AS);
    this.quadPattern = rr.createBuffer({
      label: "terrain-quad-pattern",
      size: pr.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), rr.queue.writeBuffer(this.quadPattern, 0, pr)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  set(rr, Lr) {
    const tr = Lr.packedVertices,
      pr = tr ? this.quadArena.allocate(rr.faceCount) : this.vertexArena.allocate(rr.vertexCount);
    if (!pr) return !1;
    rr.vertices = pr;
    const sr = tr ? new Uint8Array(tr.buffer, tr.byteOffset, tr.byteLength) : new Uint8Array(Lr.vertices);
    return pr.page.write(pr, sr), !0
  }
  setLight(rr, Lr) {
    const {
      vertices: tr
    } = rr;
    tr && 0 !== Lr.length && tr.page.live && (Lr.length < rr.vertexCount ? tr.page.arena.warnOnce("shortLight", `a part's ${Lr.length} light values are fewer than its ${rr.vertexCount} vertices, so its light is left as it was`) : (tr.page.writeLight(tr, Lr), rr.lit = !0))
  }
  lightFullSky(rr, Lr) {
    this.fullSky.length < Lr && (this.fullSky = new Uint16Array(Math.max(Lr, 4096)).fill(WS.j));
    for (const tr of rr) {
      const rr = tr.vertices;
      rr.page.live && (rr.page.writeLight(rr, this.fullSky), tr.lit = !0)
    }
  }
  backed(rr) {
    const {
      vertices: Lr
    } = rr;
    return !!Lr && Lr.page.holds(Lr)
  }
  lost(rr) {
    const {
      vertices: Lr
    } = rr;
    return !!Lr && Lr.page.lost(Lr)
  }
  release(rr) {
    rr.vertices && rr.vertices.page.arena.free(rr.vertices), rr.vertices = null, rr.lit = !1
  }
  setDrawing(rr) {
    this.forgetBound()
  }
  draw(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lr.faceCount;
    const Kr = Lr.vertices,
      Cr = Kr.page,
      br = tr ? Cr.twin : null;
    if (!Cr.holds(Kr) || tr && !br) return 0;
    const {
      verticesPerUnit: kr
    } = Cr.arena;
    let Sr = Kr.start * kr;
    this.boundPattern || (rr.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const Rr = pr + sr;
    if (kr > 1) return Cr.buffer === this.boundRecords && br === this.boundRecordsLight || (rr.setBindGroup(1, this.recordsGroup(Cr.buffer, br)), this.boundRecords = Cr.buffer, this.boundRecordsLight = br), dS(rr, Sr, pr, Rr, Lr.slot);
    Cr.buffer !== this.boundVertices && (rr.setVertexBuffer(0, Cr.buffer), this.boundVertices = Cr.buffer), br && br !== this.boundLight && (rr.setVertexBuffer(1, br), this.boundLight = br);
    const Nr = Lr.faceCount;
    return Rr <= Nr ? dS(rr, Sr, pr, Rr, Lr.slot) : dS(rr, Sr, pr, Nr, Lr.slot) + dS(rr, Sr, Math.max(pr, Nr) - Nr, Rr - Nr, Lr.slot)
  }
  get buffersAwaitingVerdict() {
    let rr = 0;
    for (const Lr of this.arenas()) rr += Lr.awaitingVerdict;
    return rr
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class XS {
  constructor(rr, Lr, tr, pr) {
    this.device = rr, this.splitBefore = Lr, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = rr.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const sr = rr.createShaderModule({
      label: "scene-depth-copy",
      code: (Kr = tr._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Kr?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Kr;
    rr.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: sr,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: sr,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((rr => {
      this.pipeline = rr, this.building = !1
    }), (rr => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", rr)
    })), tr._executeWithTransmission = () => this.execute(tr, pr)
  }
  get compiling() {
    return this.building
  }
  setWanted(rr) {
    this.wanted = rr
  }
  setPlanes(rr, Lr) {
    rr === this.near && Lr === this.far || (this.near = rr, this.far = Lr, this.unproject[0] = rr / (Lr - rr), this.unproject[1] = Lr * rr / (Lr - rr), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var rr, Lr;
    return null !== (rr = null === (Lr = this.copy) || void 0 === Lr ? void 0 : Lr.view) && void 0 !== rr ? rr : null
  }
  execute(rr, Lr) {
    var tr;
    null === (tr = this.retired) || void 0 === tr || tr.destroy(), this.retired = null;
    const pr = gL(Lr),
      sr = rr._transparentBindings,
      Kr = this.wanted && this.pipeline ? this.splitIndex(sr) : -1,
      Cr = rr._colorAttachment,
      br = Cr.resolveTarget;
    Kr >= 0 && (Cr.resolveTarget = void 0, aS(rr, !0));
    let kr = pr.beginRenderPass(rr._renderPassDescriptor);
    kr.setBindGroup(0, rr._sceneBG);
    let Sr = this.drawList(kr, Lr, rr._opaqueBindings, 0, rr._opaqueBindings.length);
    if (Sr += this.drawList(kr, Lr, rr._directBindings, 0, rr._directBindings.length), Sr += this.drawList(kr, Lr, sr, 0, Kr >= 0 ? Kr : sr.length), kr.end(), Kr < 0) return Sr;
    aS(rr);
    const Rr = rr._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Nr,
        stencilLoadOp: yr
      } = Rr,
      qr = Cr.loadOp;
    Cr.resolveTarget = br;
    try {
      this.copyDepth(pr, rr), Cr.loadOp = "load", Rr.depthLoadOp = "load", yr && (Rr.stencilLoadOp = "load"), kr = pr.beginRenderPass(rr._renderPassDescriptor), kr.setBindGroup(0, rr._sceneBG), Sr += this.drawList(kr, Lr, sr, Kr, sr.length), kr.end()
    } finally {
      Cr.loadOp = qr, Rr.depthLoadOp = Nr, Rr.stencilLoadOp = yr
    }
    return Sr
  }
  splitIndex(rr) {
    for (let Lr = 0; Lr < rr.length; Lr++)
      if (rr[Lr].renderable === this.splitBefore) return Lr;
    return -1
  }
  drawList(rr, Lr, tr, pr, sr) {
    let Kr = null,
      Cr = 0;
    for (let br = pr; br < sr; br++) {
      const pr = tr[br],
        sr = pr.renderable.mesh;
      sr && !1 === sr.visible || (pr.pipeline !== Kr && (rr.setPipeline(pr.pipeline), Kr = pr.pipeline), Cr += pr.draw(rr, Lr))
    }
    return Cr
  }
  copyDepth(rr, Lr) {
    var tr, pr;
    const sr = (null !== (tr = Lr._config.depth) && void 0 !== tr ? tr : Lr._config.rt)._depthTexture,
      Kr = (null === (pr = this.copy) || void 0 === pr ? void 0 : pr.source) === sr ? this.copy : this.remakeCopy(sr),
      Cr = rr.beginRenderPass(Kr.pass);
    Cr.setPipeline(this.pipeline), Cr.setBindGroup(0, Kr.bindGroup), Cr.draw(3), Cr.end()
  }
  remakeCopy(rr) {
    var Lr, tr;
    this.retired = null !== (Lr = null === (tr = this.copy) || void 0 === tr ? void 0 : tr.texture) && void 0 !== Lr ? Lr : null;
    const pr = this.device.createTexture({
        label: "scene-depth",
        size: [rr.width, rr.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      sr = pr.createView(),
      Kr = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: rr.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      Cr = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: sr,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: rr,
      texture: pr,
      view: sr,
      bindGroup: Kr,
      pass: Cr
    }, this.copy
  }
}
const MS = "rgba8unorm";

function hS(rr) {
  return rr ? 15 : 1
}
class mS {
  constructor(rr, Lr, tr, pr) {
    this.device = rr, this.terrain = pr, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Lr._targetSignature._sampleCount > 1, this.cameraBuffer = rr.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = rr.createBindGroupLayout({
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
    const sr = rr.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = rr.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: sr,
      entries: []
    });
    const Kr = rr.createShaderModule({
      label: "sun-shadow-mask",
      code: (Cr = this.edge, `${(0,DL.H)()}${dp({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Cr?Ep:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${hS(Cr)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Cr?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Cr;
    rr.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: rr.createPipelineLayout({
        bindGroupLayouts: [this.layout, sr, sr, Fb(rr, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Kr,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Kr,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((rr => {
      this.pipeline = rr, this.building = !1
    }), (rr => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", rr)
    }));
    const br = Lr._executeWithTransmission;
    Lr._executeWithTransmission = rr => this.execute(Lr, tr, (() => br ? br(rr) : function(rr, Lr) {
      const tr = gL(Lr).beginRenderPass(rr._renderPassDescriptor);
      tr.setBindGroup(0, rr._sceneBG);
      let pr = GS(tr, Lr, rr._opaqueBindings);
      return pr += GS(tr, Lr, rr._directBindings), pr += GS(tr, Lr, rr._transparentBindings), tr.end(), pr
    }(Lr, tr)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var rr, Lr;
    return null !== (rr = null === (Lr = this.targets) || void 0 === Lr ? void 0 : Lr.maskView) && void 0 !== rr ? rr : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(rr) {
    ! function(rr, Lr) {
      const tr = rr.worldMatrix,
        pr = rr.projectionMatrix,
        sr = 1 / pr[0],
        Kr = 1 / pr[5],
        Cr = rr.far * rr.near / (rr.far - rr.near);
      Lr[0] = rr.eye[0], Lr[1] = rr.eye[1], Lr[2] = rr.eye[2], Lr[3] = 2 ** -23 / Cr, Lr[4] = tr[0] * sr, Lr[5] = tr[1] * sr, Lr[6] = tr[2] * sr, Lr[7] = Cr, Lr[8] = tr[4] * Kr, Lr[9] = tr[5] * Kr, Lr[10] = tr[6] * Kr, Lr[11] = rr.near / (rr.far - rr.near), Lr[12] = tr[8], Lr[13] = tr[9], Lr[14] = tr[10], Lr[15] = 0
    }(rr, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(rr, Lr, tr) {
    if (this.retire(), !this.terrain.readsMask) return tr();
    const pr = this.targetsFor(rr),
      sr = gL(Lr),
      Kr = rr._renderPassDescriptor.depthStencilAttachment;
    this.edge || (pr.prepass.depthStencilAttachment.view = Kr.view);
    const Cr = this.terrain.drawPrepass(sr, pr.prepass, rr._sceneBG);
    if (0 === Cr) return tr();
    if (this.trace(sr, pr), this.edge) return Cr + 1 + tr();
    const {
      depthLoadOp: br,
      stencilLoadOp: kr
    } = Kr;
    Kr.depthLoadOp = "load", kr && (Kr.stencilLoadOp = "load");
    try {
      return Cr + 1 + tr()
    } finally {
      Kr.depthLoadOp = br, Kr.stencilLoadOp = kr
    }
  }
  trace(rr, Lr) {
    const tr = this.terrain.sunShadowGroup(),
      pr = rr.beginRenderPass(Lr.trace);
    this.pipeline && tr && (pr.setPipeline(this.pipeline), pr.setBindGroup(0, Lr.bindGroup), pr.setBindGroup(1, this.empty), pr.setBindGroup(2, this.empty), pr.setBindGroup(3, tr), pr.draw(3)), pr.end()
  }
  retire() {
    const rr = this.retired;
    var Lr;
    rr && (rr.mask.destroy(), rr.normals.destroy(), null === (Lr = rr.depth) || void 0 === Lr || Lr.destroy(), this.retired = null)
  }
  targetsFor(rr) {
    var Lr, tr;
    const pr = (null !== (Lr = rr._config.depth) && void 0 !== Lr ? Lr : rr._config.rt)._depthTexture;
    return (null === (tr = this.targets) || void 0 === tr ? void 0 : tr.source) === pr ? this.targets : this.remake(rr, pr)
  }
  remake(rr, Lr) {
    var tr;
    this.retired = this.targets;
    const pr = [Lr.width, Lr.height],
      sr = this.device.createTexture({
        label: "sun-shadow-mask",
        size: pr,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Kr = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: pr,
        format: MS,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Cr = null !== (tr = rr._targetSignature._depthStencilFormat) && void 0 !== tr ? tr : Lr.format,
      br = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: pr,
        format: Cr,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      kr = rr._renderPassDescriptor.depthStencilAttachment,
      Sr = Cr.includes("stencil"),
      Rr = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Kr.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: br ? br.createView() : kr.view,
          depthClearValue: kr.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...Sr ? {
            stencilClearValue: kr.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      Nr = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== br && void 0 !== br ? br : Lr).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Kr.createView()
        }]
      }),
      yr = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: sr.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [hS(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: Lr,
      mask: sr,
      maskView: sr.createView(),
      normals: Kr,
      depth: br,
      bindGroup: Nr,
      prepass: Rr,
      trace: yr
    }, this.targets
  }
}

function GS(rr, Lr, tr) {
  let pr = null,
    sr = 0;
  for (const Kr of tr) {
    const tr = Kr.renderable.mesh;
    tr && !1 === tr.visible || (Kr.pipeline !== pr && (rr.setPipeline(Kr.pipeline), pr = Kr.pipeline), sr += Kr.draw(rr, Lr))
  }
  return sr
}
const QS = 6e4,
  VS = {
    status: "ok"
  },
  zS = {
    status: "skipped"
  };
async function US(rr, Lr) {
  const {
    isCancelled: tr
  } = rr;
  if (tr()) return {
    status: "Dr"
  };
  const {
    target: pr
  } = Lr;
  if (!pr) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const sr = [],
    Kr = Promise.all(Array.from(new Set(rr.materials), (async tr => {
      sr.push(await async function(rr, Lr, tr, pr) {
        const sr = {
          lighting: rr.lighting,
          dirLightCount: Math.min(rr.dirLightCount, 4),
          FB: rr.runtime
        };
        try {
          const Kr = Lr.material(pr);
          return Kr && Zs(Lr.programKey(Kr, !1, sr)) ? (await Kr.ready, rr.isCancelled() ? VS : Kr.bindGroupLayout ? await async function(rr, Lr, tr, pr) {
            const {
              device: sr
            } = rr;
            let Kr, Cr;
            sr.pushErrorScope("validation");
            try {
              Kr = rr.pipelineBuild(Lr, tr, pr)
            } finally {
              Cr = sr.popErrorScope().catch((() => null))
            }
            const [br, kr] = await Promise.all([Cr, Kr.built.then((() => null), (rr => null !== rr && void 0 !== rr ? rr : new Error("pipeline failed")))]);
            if (!br && !kr) return VS;
            const Sr = await rR(Kr.module),
              Rr = Sr.length > 0 ? Sr.map((rr => `${Kr.name} ${rr.lineNum}:${rr.linePos}: ${rr.message}`)).join("\n") : `${Kr.name}: ${LR(null!==kr&&void 0!==kr?kr:br)}`;
            return {
              status: "failed",
              material: Lr.model.name,
              message: Rr
            }
          }(Lr, Kr, Lr.programKey(Kr, "none" !== Kr.texture, sr), tr): (console.warn(`Shader pack: skipped the compile check for "${pr.name}", whose textures failed to load`), zS)) : VS
        } catch (Kr) {
          return {
            status: "failed",
            material: pr.name,
            message: LR(Kr)
          }
        }
      }(rr, Lr, pr, tr))
    }))),
    Cr = function(rr, Lr) {
      let tr, pr, sr = !1;
      const Kr = new Promise((Kr => {
        var Cr;
        tr = setTimeout((() => {
          Kr("timeout")
        }), null !== (Cr = Lr.timeoutMs) && void 0 !== Cr ? Cr : QS), pr = setInterval((() => {
          Lr.isCancelled() && Kr("Dr")
        }), 50), rr.lost.then((() => {
          sr = !0, Kr("lost")
        }))
      }));
      return {
        signal: Kr,
        lost: () => sr,
        dispose: () => {
          clearTimeout(tr), clearInterval(pr)
        }
      }
    }(Lr.device, rr);
  let br;
  try {
    br = await Promise.race([Kr.then((() => "done")), Cr.signal])
  } finally {
    Cr.dispose()
  }
  if ("Dr" === br || tr()) return {
    status: "Dr"
  };
  const kr = sr.find((rr => "failed" === rr.status));
  return kr && "lost" !== br && !Cr.lost() && await new Promise((rr => {
    setTimeout(rr, 0)
  })), "lost" === br || Cr.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : kr ? {
    status: "failed",
    failure: {
      material: kr.material,
      message: kr.message
    }
  } : "timeout" === br ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(Sr=rr.timeoutMs)&&void 0!==Sr?Sr:QS)/1e3} s`), {
    status: "skipped"
  }) : sr.some((rr => "skipped" === rr.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var Sr
}
async function rR(rr) {
  if (!rr) return [];
  try {
    return (await rr.getCompilationInfo()).messages.filter((rr => "error" === rr.type))
  } catch {
    return []
  }
}

function LR(rr) {
  var Lr;
  return null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.message) && void 0 !== Lr ? Lr : String(rr)
}

function tR(rr, Lr, tr, pr, sr) {
  Zs(Lr) ? rR(pr).then((Lr => {
    const [pr] = Lr;
    RL(rr, "terrain", tr, sr, pr ? `${pr.lineNum}:${pr.linePos} error: ${pr.message}` : null)
  })) : RL(rr, "terrain", tr, sr)
}
var pR = tr(39691),
  sR = tr(39696),
  KR = tr(39708),
  CR = tr(4265);

function bR(rr, Lr, tr, pr, sr) {
  const Kr = Math.hypot(tr[0], tr[1], tr[2]);
  if (!(Kr > 0)) return;
  const Cr = [tr[0] / Kr, tr[1] / Kr, tr[2] / Kr],
    br = [Math.floor(Lr[0]), Math.floor(Lr[1]), Math.floor(Lr[2])],
    kr = [0, 0, 0],
    Sr = [1 / 0, 1 / 0, 1 / 0],
    Rr = [1 / 0, 1 / 0, 1 / 0];
  for (let qr = 0; qr < 3; qr++) Cr[qr] > 0 ? (kr[qr] = 1, Sr[qr] = (br[qr] + 1 - Lr[qr]) / Cr[qr], Rr[qr] = 1 / Cr[qr]) : Cr[qr] < 0 && (kr[qr] = -1, Sr[qr] = (br[qr] - Lr[qr]) / Cr[qr], Rr[qr] = -1 / Cr[qr]);
  const {
    EN: Nr
  } = rr;
  let yr = rr.N9(br[0], br[1], br[2]);
  for (;;) {
    const Lr = Sr[0] < Sr[1] ? Sr[0] < Sr[2] ? 0 : 2 : Sr[1] < Sr[2] ? 1 : 2;
    if (Sr[Lr] > pr) return;
    const tr = kr[Lr] > 0 ? br[Lr] + 1 : br[Lr];
    br[Lr] += kr[Lr], Sr[Lr] += Rr[Lr];
    const Kr = rr.N9(br[0], br[1], br[2]),
      Cr = Kr !== yr && !(rr.opaque[yr] && rr.opaque[Kr]);
    if (Cr) {
      const pr = [br[0], br[1], br[2]];
      pr[Lr] = tr;
      const Kr = Math.floor(pr[0] / Nr),
        Cr = Math.floor(pr[1] / Nr),
        kr = Math.floor(pr[2] / Nr);
      !rr.isDrawn(Kr, Cr, kr) && rr.hasParts(Kr, Cr, kr) && sr.add(`${Kr},${Cr},${kr}`)
    }
    if (Cr && rr.occluders[Kr]) return;
    yr = Kr
  }
}

function kR(rr, Lr) {
  return rr.group - Lr.group || rr.nearest - Lr.nearest
}
class SR {
  constructor(rr, Lr) {
    this.device = rr, this.vx = Lr, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var rr;
    const Lr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.next++;
    if (8 * Lr >= this.data.length) {
      const rr = new Float32Array(2 * this.data.length);
      rr.set(this.data), this.data = rr, this.words = new Uint32Array(rr.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.vx()
    }
    return Lr
  }
  release(rr) {
    this.free.push(rr)
  }
  set(rr, Lr, tr, pr, sr) {
    const Kr = 8 * rr + Es;
    this.data[Kr] = Lr, this.data[Kr + 1] = tr, this.data[Kr + 2] = pr, this.setVisibility(rr, sr)
  }
  setVisibility(rr, Lr) {
    this.data[8 * rr + Ys] = Lr, this.markDirty(rr, rr)
  }
  setFaces(rr, Lr, tr) {
    const pr = 8 * rr;
    this.words[pr + Fs] = Lr, this.words[pr + is] = tr, this.markDirty(rr, rr)
  }
  markDirty(rr, Lr) {
    this.dirtyMin = Math.min(this.dirtyMin, rr), this.dirtyMax = Math.max(this.dirtyMax, Lr)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const RR = Hs,
  NR = !0;
const yR = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: RR.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  qR = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class BR {
  constructor(rr) {
    this.device = rr, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(ws), this.dirLightUniforms = this.frameUniforms.subarray(vs.dirLights, vs.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, iL.b)(), this.faceGroups = !0, this.visibilityGraph = NR, this.visCull = NR, this.visCheck = !1, this.visCullMinDistance = KR.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new vR, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.FB = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new IS(rr, ((rr, Lr) => this.recordsGroup(rr, Lr))), this.slots = new SR(rr, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = cL(rr), this.frameLayout = rr.createBindGroupLayout({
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
    }), this.frameBuffer = rr.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = rr.createSampler({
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
      bind: (rr, Lr) => this.createBinding(this.opaqueRenderable, Lr, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (rr, Lr) => this.createBinding(this.transparentRenderable, Lr, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(rr, Lr) {
    this.sceneDepth = new XS(this.device, this.transparentRenderable, rr, Lr)
  }
  createFrameBindGroup() {
    let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== rr && void 0 !== rr ? rr : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== Lr && void 0 !== Lr ? Lr : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(rr, Lr) {
    const tr = null !== Lr && void 0 !== Lr ? Lr : rr;
    let pr = this.recordsGroups.get(tr);
    return pr || (pr = this.createFrameBindGroup(rr, Lr), this.recordsGroups.set(tr, pr)), pr
  }
  setChunkMesh(rr, Lr, tr) {
    var pr;
    let sr = this.chunks.get(rr);
    sr ? this.geometry.release(sr) : (sr = {
      mesh: rr,
      slot: this.slots.allocate(),
      origin: [tr[0], tr[1], tr[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      lostRetryAt: 0,
      visibility: rr.visibility,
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
    }, this.chunks.set(rr, sr), this.writeSlot(sr)), sr.material = rr.material ? this.materialFor(rr.material) : null, sr.packed = !!Lr.packedVertices, sr.vertexCount = (0, DS.d)(Lr), sr.faceCount = sr.vertexCount / 4;
    const Kr = null !== (pr = Lr.faceGroups) && void 0 !== pr ? pr : null;
    if (sr.faceGroups = Kr, Kr) {
      const rr = pR.n;
      sr.planePX = Kr[rr], sr.planeNX = Kr[rr + 1], sr.planePY = Kr[rr + 2], sr.planeNY = Kr[rr + 3], sr.planePZ = Kr[rr + 4], sr.planeNZ = Kr[rr + 5]
    }
    this.drawWhole(sr), 0 !== sr.faceCount && (this.geometry.set(sr, Lr) ? (sr.packed && this.slots.setFaces(sr.slot, sr.vertices.start + sr.faceCount, sr.faceCount), Lr.DB && this.setChunkMeshLight(rr, Lr.DB)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${sr.vertexCount} vertices is more than a buffer may hold, and is left out.`))
  }
  setChunkMeshLight(rr, Lr) {
    const tr = this.chunks.get(rr);
    tr && this.geometry.setLight(tr, Lr)
  }
  drawStats() {
    let rr = this.transparent.length;
    for (const Lr of this.opaqueBatches) rr += Lr.meshes.length;
    return {
      drawn: rr,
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
  removeChunkMesh(rr) {
    const Lr = this.chunks.get(rr);
    Lr && (this.geometry.release(Lr), this.slots.release(Lr.slot), this.chunks.delete(rr))
  }
  remeshLost(rr, Lr) {
    this.geometry.release(Lr), Lr.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** Lr.lostRemeshes++);
    const tr = rr.hN,
      [pr, sr, Kr] = tr.YKr(Lr.origin[0], Lr.origin[1], Lr.origin[2]),
      Cr = tr.oa.Oa(pr, sr, Kr);
    Cr && (Cr.Wa = !0, Cr.da = !0, tr.Pa(Cr, !1))
  }
  chooseFaceRanges(rr, Lr, tr) {
    const pr = this.faceRanges;
    rr.faceMask = tr, rr.rangeCount = (0, sR.q)(Lr, tr, pr), rr.first0 = pr[0], rr.count0 = pr[1], rr.first1 = pr[2], rr.count1 = pr[3]
  }
  drawWhole(rr) {
    rr.faceMask = -1, rr.faceEpoch = -1, rr.rangeCount = 1, rr.first0 = 0, rr.count0 = rr.faceCount
  }
  writeSlot(rr) {
    const [Lr, tr, pr] = this.originOffset;
    this.slots.set(rr.slot, rr.origin[0] - Lr, rr.origin[1] - tr, rr.origin[2] - pr, rr.visibility)
  }
  materialFor(rr) {
    const Lr = this.materials.get(rr);
    if (Lr) return Lr;
    const tr = JS(rr);
    if (!tr) return this.warnOnce(`material:${rr.name}`, `Lite terrain cannot draw material "${rr.name}"; its chunks are skipped.`), null;
    const {
      model: pr,
      atlas: sr,
      texture: Kr,
      animated: Cr,
      uniformData: br
    } = tr, kr = {
      id: this.materials.size,
      model: pr,
      texture: Kr,
      animated: Cr,
      uniformData: br,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${rr.name}`,
        size: br.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: tr.liquid,
      customRenderMat: tr.customRenderMat,
      atlasCount: 0,
      sLr: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(rr, kr), this.device.queue.writeBuffer(kr.uniformBuffer, 0, br), kr.ready = this.createMaterialBindGroup(kr, sr).catch((Lr => {
      console.error(`Lite terrain failed to load the textures of material "${rr.name}"`, Lr)
    })), kr
  }
  materialLayout(rr) {
    const Lr = function(rr) {
        const Lr = ["uniforms"];
        if ("atlas" === rr.texture) {
          rr.animated && Lr.push("animData"), Lr.push("sampler");
          for (let tr = 0; tr < rr.atlasCount; tr++) Lr.push("textureArray")
        } else "single" === rr.texture && Lr.push("sampler", "texture");
        return Lr
      }(rr),
      tr = Lr.join(",");
    let pr = this.materialLayouts.get(tr);
    if (!pr) {
      const rr = GPUShaderStage.FRAGMENT;
      pr = this.device.createBindGroupLayout({
        label: `terrain-material-${tr}`,
        entries: Lr.map(((Lr, tr) => {
          switch (Lr) {
            case "uniforms":
              return {
                binding: tr, visibility: GPUShaderStage.VERTEX | rr, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: tr, visibility: GPUShaderStage.VERTEX | rr, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: tr, visibility: rr, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: tr, visibility: rr, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: tr, visibility: rr, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(tr, pr)
    }
    return pr
  }
  async createMaterialBindGroup(rr, Lr) {
    const tr = [{
      buffer: rr.uniformBuffer
    }];
    if (Lr) {
      const pr = await LL(this.device, Lr.sources);
      rr.atlasCount = pr.length, rr.sLr = pr[0].layerWidth, rr.atlasLayers = pr[0].layers, Lr.animDataPerTex && tr.push({
        buffer: mr(this.device, Float32Array.from(Lr.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), tr.push(this.sampler);
      for (const rr of pr) tr.push(rr.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === rr.texture) {
      const {
        url: Lr
      } = rr.model.diffuseTexture.source, {
        pixels: pr,
        width: sr,
        height: Kr
      } = await rL(Lr);
      tr.push(this.sampler), tr.push(Qr(this.device, pr, sr, Kr, 1, `terrain-${Lr}`).createView({
        dimension: "2d"
      }))
    }
    const pr = this.materialLayout(this.programKey(rr, !1));
    rr.bindGroupLayout = pr, rr.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${rr.model.name}`,
      layout: pr,
      entries: tr.map(((rr, Lr) => ({
        binding: Lr,
        resource: rr
      })))
    })
  }
  programKey(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const pr = tr ? tr.lighting : this.lighting,
      sr = tr ? tr.FB : this.FB,
      Kr = {
        texture: rr.texture,
        atlasCount: rr.atlasCount,
        sLr: rr.sLr,
        atlasLayers: rr.atlasLayers,
        animated: rr.animated,
        alphaTest: rr.model.transparencyMode === fr.t.alphaTest,
        lighting: pr,
        dirLightCount: tr ? tr.dirLightCount : this.dirLightCount,
        packed: Lr
      };
    if (!sr) return Kr;
    const Cr = this.shaderPackFields(rr, sr),
      br = "atlas" === rr.texture && rr.model.transparencyMode === fr.t.opaque && Ns(Cr.packVariant);
    return {
      ...Kr,
      ...Cr,
      alphaTest: Kr.alphaTest || br
    }
  }
  shaderPackFields(rr, Lr) {
    const tr = this.packVariant(rr, Lr);
    return void 0 === tr ? Ss : {
      packVariant: tr,
      liquid: rr.liquid
    }
  }
  packVariant(rr, Lr) {
    return rr.customRenderMat ? void 0 : function(rr, Lr) {
      const tr = rr ? rr.defineFor(Lr ? "liquid" : "terrain") : 0;
      return 0 === tr ? void 0 : tr
    }(Lr, rr.liquid)
  }
  isBlended(rr) {
    return rr.model.transparencyMode === fr.t.alphaBlend
  }
  shaderModule(rr, Lr) {
    let tr = this.modules.get(rr);
    return tr || (tr = this.device.createShaderModule({
      label: Lr,
      code: rr
    }), this.modules.set(rr, tr)), tr
  }
  pipelineFor(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!rr.bindGroupLayout) return null;
    if (!pr) return this.pipelineOf(rr, Lr, tr);
    const sr = this.pipelineIdNow(rr, Lr, !0, tr),
      Kr = this.pipelines.get(sr);
    if (Kr) return Kr;
    const Cr = this.pipelineOf(rr, Lr, tr);
    return Cr && void 0 === Kr && this.startPipeline(sr, rr, {
      ...this.programKey(rr, Lr),
      resting: pr
    }, tr), Cr
  }
  pipelineOf(rr, Lr, tr) {
    const pr = this.pipelineIdNow(rr, Lr, !1, tr),
      sr = this.pipelines.get(pr);
    return void 0 !== sr ? sr : (this.startPipeline(pr, rr, this.programKey(rr, Lr), tr), null)
  }
  pipelineIdNow(rr, Lr, tr, pr) {
    const {
      lighting: sr,
      dirLightCount: Kr
    } = this, {
      transparencyMode: Cr,
      backFaceCulling: br
    } = rr.model, kr = this.packVariant(rr, this.FB), Sr = (Lr ? 2 : 0) + (tr ? 1 : 0), Rr = rr.pipelineIds[Sr];
    if (null !== Rr && Rr.lighting === sr && Rr.dirLightCount === Kr && Rr.packVariant === kr && Rr.transparencyMode === Cr && Rr.cull === br && Rr.atlasCount === rr.atlasCount && Rr.sLr === rr.sLr && Rr.atlasLayers === rr.atlasLayers && Rr.colorFormat === pr._colorFormat && Rr.depthStencilFormat === pr._depthStencilFormat && Rr.sampleCount === pr._sampleCount) return Rr.id;
    const Nr = this.programKey(rr, Lr),
      yr = this.pipelineId(rr, tr ? {
        ...Nr,
        resting: tr
      } : Nr, pr);
    return rr.pipelineIds[Sr] = {
      id: yr,
      lighting: sr,
      dirLightCount: Kr,
      packVariant: kr,
      transparencyMode: Cr,
      cull: br,
      atlasCount: rr.atlasCount,
      sLr: rr.sLr,
      atlasLayers: rr.atlasLayers,
      colorFormat: pr._colorFormat,
      depthStencilFormat: pr._depthStencilFormat,
      sampleCount: pr._sampleCount
    }, yr
  }
  pipelineId(rr, Lr, tr) {
    return aR(Lr, this.isBlended(rr), rr.model.backFaceCulling, tr)
  }
  pipelineBuild(rr, Lr, tr) {
    var pr;
    const sr = this.pipelineId(rr, Lr, tr);
    return null !== (pr = this.builds.get(sr)) && void 0 !== pr ? pr : this.startPipeline(sr, rr, Lr, tr)
  }
  startPipeline(rr, Lr, tr, pr) {
    var sr;
    this.pipelines.set(rr, null);
    const Kr = os(tr),
      Cr = this.isBlended(Lr),
      br = this.shadowMask && pr._depthStencilFormat ? function(rr, Lr, tr, pr) {
        if (void 0 === rr.packVariant || rr.liquid || Lr) return "none";
        const sr = (0, TL.c)(rr.packVariant);
        return null === sr || void 0 === sr || !sr.sunShadow || !Op(sr, tr) || sr.discards || rr.alphaTest && Ns(rr.packVariant) ? "none" : pr ? "edge" : "plain"
      }(tr, Cr, !!this.sunShadow, pr._sampleCount > 1) : "none";
    let kr;
    try {
      kr = Os(tr, !!this.sunShadow, br)
    } catch (er) {
      if (!Zs(tr)) throw er;
      return this.failedPackBuild(rr, tr, Kr, er)
    }
    const Sr = this.shaderModule(kr, Kr),
      Rr = [];
    tr.packed || (Rr.push(function(rr, Lr) {
      const tr = [{
        shaderLocation: RR.position,
        offset: Ht.h.br,
        format: "float32x3"
      }, {
        shaderLocation: RR.normal,
        offset: Ht.h.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: RR.color,
        offset: Ht.h.colorOffset,
        format: "unorm8x4"
      }];
      return rr && tr.push({
        shaderLocation: RR.uv,
        offset: Ht.h.uvOffset,
        format: "float32x2"
      }), Lr && tr.push({
        shaderLocation: RR.blockFlagWords,
        offset: Ht.h.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: Ht.h.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: tr
      }
    }("none" !== tr.texture, Zs(tr))), tr.lighting && Rr.push(yR));
    const Nr = Lr.model.backFaceCulling,
      yr = {
        label: Kr,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Lr.bindGroupLayout, ...Wb(this.device, tr, !!this.sunShadow, "none" !== br)]
        }),
        vertex: {
          module: Sr,
          entryPoint: "mainVertex",
          buffers: Rr
        },
        fragment: vL({
          module: Sr,
          entryPoint: "mainFragment"
        }, pr, Cr ? qR : null),
        depthStencil: pr._depthStencilFormat ? {
          format: pr._depthStencilFormat,
          depthCompare: null !== (sr = pr._depthCompare) && void 0 !== sr ? sr : lL,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: pr._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Nr ? "back" : "none"
        }
      },
      qr = tr.resting ? 0 : 1;
    this.compiling += qr;
    const Br = "none" === br ? this.device.createRenderPipelineAsync(yr) : this.startMaskPipelines(Sr, yr, "edge" === br);
    Br.then((Lr => {
      this.compiling -= qr, this.pipelines.set(rr, Lr)
    }), (rr => {
      this.compiling -= qr, console.error(`Lite terrain pipeline ${Kr} failed`, rr), tR(this.device, tr, Kr, Sr, rr)
    }));
    const ar = {
      name: Kr,
      module: Sr,
      built: Br
    };
    return this.builds.set(rr, ar), ar
  }
  startMaskPipelines(rr, Lr, tr) {
    const pr = Lr.depthStencil,
      sr = this.device.createRenderPipelineAsync(tr ? Lr : {
        ...Lr,
        depthStencil: {
          ...pr,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Kr = this.device.createRenderPipelineAsync({
        ...Lr,
        label: `${Lr.label}-prepass`,
        fragment: {
          module: rr,
          entryPoint: "prepassFragment",
          targets: [{
            format: MS
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([sr, Kr]).then((rr => {
      let [Lr, tr] = rr;
      return this.prepassOf.set(Lr, tr), this.maskPipelines++, Lr
    }))
  }
  failedPackBuild(rr, Lr, tr, pr) {
    console.error(`Lite terrain pipeline ${tr} failed`, pr), tR(this.device, Lr, tr, null, pr);
    const sr = Promise.reject(pr);
    sr.catch((() => {}));
    const Kr = {
      name: tr,
      module: null,
      built: sr
    };
    return this.builds.set(rr, Kr), Kr
  }
  checkShaderPack(rr) {
    return US(rr, {
      device: this.device,
      target: this.target,
      material: rr => this.materialFor(rr),
      programKey: (rr, Lr, tr) => this.programKey(rr, Lr, tr),
      pipelineBuild: (rr, Lr, tr) => this.pipelineBuild(rr, Lr, tr)
    })
  }
  createBinding(rr, Lr, tr) {
    return this.target = Lr, {
      renderable: rr,
      pipeline: EL(this.device, Lr),
      draw: rr => {
        this.geometry.setDrawing(!0);
        try {
          return tr ? this.drawTransparent(rr, Lr) : this.drawOpaque(rr, Lr)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(rr, Lr) {
    var tr, pr, sr, Kr;
    const {
      My: Cr
    } = rr;
    this.lighting = rr.pe;
    const br = (0, vS.y)(Lr);
    this.dirLightCount = Math.min(br, 4), this.FB = null !== (tr = Cr.FB) && void 0 !== tr ? tr : null, br > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(rr, Lr), this.animateMaterials(Lr.animTick);
    const kr = Cr.Sq,
      Sr = kr[0] !== this.originOffset[0] || kr[1] !== this.originOffset[1] || kr[2] !== this.originOffset[2];
    Sr && (this.originOffset[0] = kr[0], this.originOffset[1] = kr[1], this.originOffset[2] = kr[2]);
    const Rr = Lr.eye;
    this.eye[0] = Rr[0], this.eye[1] = Rr[1], this.eye[2] = Rr[2], this.writeShaderPackInputs();
    const Nr = Lr.projectionMatrix,
      yr = 0 === Nr[15];
    let qr = 0;
    (Sr || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: Br
    } = this;
    YL(this.transparentRenderable._worldCenter, Lr, uL), this.resetBatches(yr), this.transparent.length = 0, this.unlit.length = 0;
    const ar = Cr.hN.YN,
      er = ar / 2 * Math.sqrt(3);
    let Zr = 0;
    const vr = !!this.FB && Rs(this.FB.defineFor("liquid"));
    let wr = !1;
    const xr = null !== (pr = null === (sr = Cr.FY) || void 0 === sr ? void 0 : sr.visibility) && void 0 !== pr ? pr : null,
      jr = this.visCull && yr && 0 === this.compiling && null !== xr && Cr.hN.dkr[0] >= this.visCullMinDistance ? this.target : null,
      gr = this.visPassable,
      cr = this.visCandidates,
      lr = this.visCandidateBatches;
    gr.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let fr = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let ur = 0;
    const Hr = (rr, tr) => {
      if (!tr) return this.transparent.push(rr), void(ur += 2 * rr.faceCount);
      if (null !== rr.faceGroups && tr.faceCull) {
        if (0 === qr && (qr = (0, sR.d)(Nr, Lr.renderWidth, Lr.renderHeight), qr !== this.faceFocalPx && (this.faceFocalPx = qr, Br = ++this.faceEpoch)), rr.faceEpoch !== Br) {
          rr.faceEpoch = Br;
          const Lr = Math.sqrt(rr.distance) + er,
            tr = (0, sR.i)(rr.planePX, rr.planeNX, rr.planePY, rr.planeNY, rr.planePZ, rr.planeNZ, this.eye[0] - (rr.origin[0] - this.originOffset[0]), this.eye[1] - (rr.origin[1] - this.originOffset[1]), this.eye[2] - (rr.origin[2] - this.originOffset[2]), (0, sR.h)(Lr, qr));
          tr !== rr.faceMask && this.chooseFaceRanges(rr, rr.faceGroups, tr)
        }
        if (0 === rr.rangeCount) return
      } else - 1 !== rr.faceMask && this.drawWhole(rr);
      tr.meshes.push(rr), ur += 2 * ((rr.rangeCount > 0 ? rr.count0 : 0) + (rr.rangeCount > 1 ? rr.count1 : 0))
    };
    for (const Yr of this.chunks.values()) {
      Sr && this.writeSlot(Yr);
      const rr = Yr.mesh.visibility;
      rr !== Yr.visibility && (Yr.visibility = rr, this.slots.setVisibility(Yr.slot, rr));
      const {
        material: tr
      } = Yr;
      this.geometry.lost(Yr) && performance.now() >= Yr.lostRetryAt && this.remeshLost(Cr, Yr);
      const pr = !(null === tr || void 0 === tr || !tr.bindGroup) && this.geometry.backed(Yr),
        sr = pr && this.lighting && !Yr.vertices.page.twin;
      if (jr && (Number.isNaN(Yr.key) && (Yr.ci = Math.floor(Yr.origin[0] / ar), Yr.cj = Math.floor(Yr.origin[1] / ar), Yr.ck = Math.floor(Yr.origin[2] / ar), Yr.key = (0, CR.g)(Yr.ci, Yr.cj, Yr.ck)), (!pr || rr < 1 || sr || !this.batchDraws(tr, Yr.packed, jr)) && this.visSeeThrough(Yr, jr) && gr.add(Yr.key)), !pr) continue;
      sr || (Yr.lostRemeshes = 0);
      const Kr = Yr.origin[0] - this.originOffset[0],
        br = Yr.origin[1] - this.originOffset[1],
        kr = Yr.origin[2] - this.originOffset[2];
      if (!(0, xS.b)(Lr.frustum, Kr, br, kr, ar)) continue;
      const Rr = Kr + ar / 2 - this.eye[0],
        Nr = br + ar / 2 - this.eye[1],
        qr = kr + ar / 2 - this.eye[2];
      if (Yr.distance = Rr * Rr + Nr * Nr + qr * qr, this.lighting && !Yr.lit && (Zr = Math.max(Zr, Yr.vertexCount), this.unlit.push(Yr)), sr) continue;
      const Br = this.isBlended(tr) ? null : this.batchFor(tr, Yr.packed, Yr.vertices.page, 1 === rr, yr);
      jr ? (cr[fr] = Yr, lr[fr++] = Br) : Hr(Yr, Br)
    }
    const Er = jr ? this.sweepVisibility(rr, Lr, xr) : null;
    null === (Kr = (0, Lk.B)(Cr)) || void 0 === Kr || Kr.update(Lr.frustum, this.originOffset, ar, Er);
    for (let Yr = 0; Yr < fr; Yr++) {
      const rr = cr[Yr];
      !Er || Er.isDrawn(rr.ci, rr.cj, rr.ck) ? Hr(rr, lr[Yr]) : (this.visCulledParts++, this.visCulledTriangles += 2 * rr.faceCount)
    }
    for (const Yr of this.transparent) wr ||= vr && Yr.material.liquid && !Yr.material.customRenderMat;
    this.submittedTriangles = ur, Er && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(rr, Lr, Er)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(wr) : wr && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Zr > 0 && this.geometry.lightFullSky(this.unlit, Zr);
    for (const Yr of this.opaqueBatches) this.chunkSorter.sort(Yr.meshes, 1) || Yr.meshes.sort(eR);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(ZR)
  }
  sweepVisibility(rr, Lr, tr) {
    const {
      hN: pr
    } = rr.My, sr = pr.YN, Kr = this.visPassable, Cr = this.eye[0] + this.originOffset[0], br = this.eye[1] + this.originOffset[1], kr = this.eye[2] + this.originOffset[2];
    if (!tr.eyeClear(Cr, br, kr, Lr.near, Lr.projectionMatrix, pr)) return null;
    const [Sr, Rr] = pr.dkr, Nr = tr.update(Cr, br, kr, sr, Sr, Rr, Kr);
    return this.visSweeps = tr.sweeps, Nr ? tr : null
  }
  visSeeThrough(rr, Lr) {
    const {
      material: tr
    } = rr;
    return (!tr || !this.isBlended(tr)) && (rr.mesh.visibility < 1 || !(null !== tr && void 0 !== tr && tr.bindGroup) || rr.faceCount > 0 && (!this.geometry.backed(rr) || this.lighting && !rr.vertices.page.twin) || !this.batchDraws(tr, rr.packed, Lr))
  }
  batchDraws(rr, Lr, tr) {
    var pr;
    const sr = Lr ? 2 : 0;
    if (rr === this.visDrawsMaterial && function(rr, Lr) {
        return 0 !== (rr & 1 << Lr)
      }(this.visDrawsBits, sr)) return 0 !== (this.visDrawsBits & 2 << sr);
    let Kr = null !== (pr = this.visBatchDraws.get(rr)) && void 0 !== pr ? pr : 0;
    if (!(Kr & 1 << sr)) {
      Kr |= 1 << sr | (!!rr.bindGroupLayout && this.canDraw(rr, Lr) && !!this.pipelines.get(this.pipelineIdNow(rr, Lr, !1, tr)) ? 2 << sr : 0), this.visBatchDraws.set(rr, Kr)
    }
    return this.visDrawsMaterial = rr, this.visDrawsBits = Kr, 0 !== (Kr & 2 << sr)
  }
  runVisCheck(rr, Lr, tr) {
    const {
      My: pr
    } = rr, {
      hN: sr
    } = pr, Kr = sr.YN, Cr = new Set;
    for (const qr of this.chunks.values()) Cr.add(qr.key);
    const br = nC.Matrix.FromArray(Lr.viewProjectionMatrix).invert(),
      [kr, Sr, Rr] = this.originOffset,
      Nr = new nC.ra,
      yr = function(rr, Lr, tr, pr) {
        const sr = new Set;
        for (let Kr = 0; Kr < 27; Kr++)
          for (let Cr = 0; Cr < 48; Cr++) {
            const br = tr((Cr + .5) / 48 * 2 - 1, (Kr + .5) / 27 * 2 - 1);
            bR(rr, Lr, [br[0] - Lr[0], br[1] - Lr[1], br[2] - Lr[2]], pr, sr)
          }
        return sr
      }({
        N9: (rr, Lr, tr) => sr.N9(rr, Lr, tr),
        occluders: tr.occluders,
        opaque: tr.opaque,
        EN: Kr,
        isDrawn: (rr, Lr, pr) => tr.isDrawn(rr, Lr, pr),
        hasParts: (rr, Lr, tr) => Cr.has((0, CR.g)(rr, Lr, tr))
      }, [this.eye[0] + kr, this.eye[1] + Sr, this.eye[2] + Rr], ((rr, Lr) => (nC.ra.TransformCoordinatesFromFloatsToRef(rr, Lr, .5, br, Nr), [Nr.x + kr, Nr.y + Sr, Nr.z + Rr])), (sr.dkr[0] + 1) * Kr);
    this.visViolations = yr.size;
    for (const qr of yr) this.warnOnce(`vis:${qr}`, `Lite terrain cave culling skipped chunk ${qr}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const rr = this.FB;
    !rr || 0 === rr.defineFor("terrain") && 0 === rr.defineFor("liquid") || (this.shaderPackInputs ??= new Pb(this.device, rr.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(rr, this.eye, this.lighting))
  }
  bindShaderPackInputs(rr, Lr, tr) {
    var pr, sr, Kr, Cr;
    let br = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const kr = this.packVariant(Lr, tr);
    if (void 0 === kr) return;
    this.shaderPackInputs || (this.shaderPackInputs = new Pb(this.device, tr.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(tr, this.eye, this.lighting));
    const Sr = Rs(kr) ? null !== (pr = null === (sr = this.sceneDepth) || void 0 === sr ? void 0 : sr.view) && void 0 !== pr ? pr : this.standIn() : null,
      Rr = br ? null !== (Kr = null === (Cr = this.shadowMask) || void 0 === Cr ? void 0 : Cr.view) && void 0 !== Kr ? Kr : this.standIn() : null;
    this.shaderPackInputs.bind(rr, Sr, nb(kr, !!this.sunShadow), Rr, Db(kr), Tb(kr), Jb(kr))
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
    var rr, Lr;
    return null !== (rr = null === (Lr = this.shaderPackInputs) || void 0 === Lr ? void 0 : Lr.bindGroupFor(null, !0)) && void 0 !== rr ? rr : null
  }
  resetBatches(rr) {
    const Lr = this.opaqueBatches;
    let tr = 0;
    for (const pr of Lr) pr.meshes.length > 0 && (pr.meshes.length = 0, pr.faceCull = this.batchFaceCull(pr.material, rr), Lr[tr++] = pr);
    Lr.length = tr
  }
  orderBatches() {
    const rr = this.opaqueBatches;
    for (let Lr = 0; Lr < rr.length; Lr++) {
      const tr = rr[Lr];
      tr.group = Lr;
      for (let pr = 0; pr < Lr; pr++) {
        const Lr = rr[pr];
        if (Lr.material === tr.material && Lr.packed === tr.packed) {
          tr.group = Lr.group;
          break
        }
      }
      tr.nearest = tr.meshes.length > 0 ? tr.meshes[0].distance : 1 / 0
    }
    rr.sort(kR)
  }
  batchFor(rr, Lr, tr, pr, sr) {
    for (const Cr of this.opaqueBatches)
      if (Cr.material === rr && Cr.packed === Lr && Cr.page === tr && Cr.resting === pr) return Cr;
    const Kr = {
      material: rr,
      packed: Lr,
      page: tr,
      resting: pr,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(rr, sr)
    };
    return this.opaqueBatches.push(Kr), Kr
  }
  batchFaceCull(rr, Lr) {
    return !(!Lr || !(0, pR.u)(rr.model)) && (!this.FB || ! function(rr) {
      var Lr;
      return !(null === (Lr = (0, TL.c)(rr)) || void 0 === Lr || !Lr.movesVertices)
    }(this.packVariant(rr, this.FB)))
  }
  writeFrameUniforms(rr, Lr) {
    const tr = this.frameUniforms,
      pr = vs;
    if ((0, vS.C)(rr, tr), tr[pr.fogInfos] = Lr.fogEnabled ? Lr.fogMode : 0, tr[pr.fogInfos + 1] = Lr.fogStart, tr[pr.fogInfos + 2] = Lr.fogEnd, tr[pr.fogInfos + 3] = Lr.fogDensity, tr.set(Lr.fogColour, pr.fogColour), tr[pr.outputHeight] = Lr.renderHeight, tr.set(Lr.ambientColour, pr.sceneAmbient), (0, vS.v)(Lr, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const Lr = (0, DS.h)(rr.ga, rr.mB, rr.GB);
      for (let rr = 0; rr < 4; rr++) tr[pr.aoLevels + rr] = Lr[rr] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, tr)
  }
  animateMaterials(rr) {
    const Lr = xs.anim;
    for (const tr of this.materials.values()) tr.animated && (tr.uniformData[Lr] = rr, this.device.queue.writeBuffer(tr.uniformBuffer, 4 * Lr, tr.uniformData, Lr, 1))
  }
  canDraw(rr, Lr) {
    return !("atlas" === rr.texture && !Lr) || (this.warnOnce(`stride:${rr.id}`, `Lite terrain: material "${rr.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(rr, Lr) {
    let tr = 0;
    rr.setBindGroup(1, this.frameBindGroup);
    for (const pr of this.opaqueBatches) {
      if (!pr.meshes.length || !this.canDraw(pr.material, pr.packed)) continue;
      const sr = this.pipelineFor(pr.material, pr.packed, Lr, pr.resting);
      sr && (rr.setPipeline(sr), rr.setBindGroup(2, pr.material.bindGroup), this.FB && this.bindShaderPackInputs(rr, pr.material, this.FB, this.prepassOf.has(sr)), tr += this.drawBatch(rr, pr))
    }
    return tr
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(rr, Lr, tr) {
    const pr = this.target,
      sr = this.FB;
    if (!pr || !sr || 0 === this.maskPipelines) return 0;
    let Kr = 0,
      Cr = null;
    this.geometry.setDrawing(!0);
    try {
      for (const br of this.opaqueBatches) {
        if (!br.meshes.length || !this.canDraw(br.material, br.packed)) continue;
        const kr = this.pipelineFor(br.material, br.packed, pr, br.resting),
          Sr = kr && this.prepassOf.get(kr);
        Sr && (Cr || (Cr = rr.beginRenderPass(Lr), Cr.setBindGroup(0, tr), Cr.setBindGroup(1, this.frameBindGroup)), Cr.setPipeline(Sr), Cr.setBindGroup(2, br.material.bindGroup), this.bindShaderPackInputs(Cr, br.material, sr, !0), Kr += this.drawBatch(Cr, br))
      }
    } finally {
      var br;
      null === (br = Cr) || void 0 === br || br.end(), this.geometry.setDrawing(!1)
    }
    return Kr
  }
  drawBatch(rr, Lr) {
    let tr = 0;
    for (const pr of Lr.meshes) {
      const {
        rangeCount: Lr
      } = pr;
      Lr > 0 && (tr += this.geometry.draw(rr, pr, this.lighting, pr.first0, pr.count0), Lr > 1 && (tr += this.geometry.draw(rr, pr, this.lighting, pr.first1, pr.count1)))
    }
    return tr
  }
  drawTransparent(rr, Lr) {
    let tr = 0,
      pr = null,
      sr = null;
    rr.setBindGroup(1, this.frameBindGroup);
    for (const Kr of this.transparent) {
      const Cr = Kr.material;
      if (!this.canDraw(Cr, Kr.packed)) continue;
      const br = this.pipelineFor(Cr, Kr.packed, Lr);
      br && (br !== pr && (rr.setPipeline(br), pr = br, this.FB && this.bindShaderPackInputs(rr, Cr, this.FB)), Cr !== sr && (rr.setBindGroup(2, Cr.bindGroup), sr = Cr), tr += this.geometry.draw(rr, Kr, this.lighting))
    }
    return tr
  }
}

function aR(rr, Lr, tr, pr) {
  return `${os(rr)}|${rr.atlasLayers}|${rr.sLr}|${Lr}|${tr}|${pr._colorFormat}|${pr._depthStencilFormat}|${pr._sampleCount}`
}

function eR(rr, Lr) {
  return rr.distance - Lr.distance
}

function ZR(rr, Lr) {
  return Lr.distance - rr.distance
}
class vR {
  constructor() {
    this.left = []
  }
  sort(rr, Lr) {
    for (let tr = 0; tr < rr.length; tr++) {
      const Lr = rr[tr].distance;
      if (Lr - Lr !== 0) return !1
    }
    return this.sortRange(rr, 0, rr.length, Lr), !0
  }
  sortRange(rr, Lr, tr, pr) {
    if (tr - Lr <= 16) {
      for (let sr = Lr + 1; sr < tr; sr++) {
        const tr = rr[sr],
          Kr = pr * tr.distance;
        let Cr = sr - 1;
        for (; Cr >= Lr && pr * rr[Cr].distance > Kr; Cr--) rr[Cr + 1] = rr[Cr];
        rr[Cr + 1] = tr
      }
      return
    }
    const sr = Lr + tr >>> 1;
    if (this.sortRange(rr, Lr, sr, pr), this.sortRange(rr, sr, tr, pr), pr * rr[sr - 1].distance <= pr * rr[sr].distance) return;
    const {
      left: Kr
    } = this, Cr = sr - Lr;
    for (let Rr = 0; Rr < Cr; Rr++) Kr[Rr] = rr[Lr + Rr];
    let br = 0,
      kr = sr,
      Sr = Lr;
    for (; br < Cr && kr < tr;) rr[Sr++] = pr * rr[kr].distance < pr * Kr[br].distance ? rr[kr++] : Kr[br++];
    for (; br < Cr;) rr[Sr++] = Kr[br++]
  }
}
const wR = Math.ceil(102);

function xR(rr, Lr, tr, pr) {
  let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lr;
  const Kr = Math.min(Lr, tr),
    Cr = new Uint32Array(Lp(pr));
  for (let br = 0; br < pr; br++) {
    const Lr = Math.floor(br * Kr / pr),
      tr = Math.max(Lr + 1, Math.floor((br + 1) * Kr / pr));
    for (let kr = 0; kr < pr; kr++) {
      const Sr = Math.floor(kr * Kr / pr),
        Rr = Math.max(Sr + 1, Math.floor((kr + 1) * Kr / pr));
      let Nr = 0;
      for (let pr = Lr; pr < tr; pr++)
        for (let Lr = Sr; Lr < Rr; Lr++) rr[pr * sr + Lr] >= wR && Nr++;
      if (2 * Nr >= (tr - Lr) * (Rr - Sr)) {
        const rr = kr + pr * br;
        Cr[rr >>> 5] |= 1 << (31 & rr)
      }
    }
  }
  return Cr
}

function jR(rr) {
  return Math.max(1, Math.min(16, rr))
}
class gR {
  constructor(rr, Lr) {
    let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = rr, this.loadTexture = Lr, this.warn = tr, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(rr, Lr) {
    return (rr.L_ !== this.builtVersion || this.blockCaster.length !== Lr) && (this.build(rr, Lr), !0)
  }
  build(rr, Lr) {
    this.builtVersion = rr.L_;
    const tr = new Uint16Array(Lr),
      pr = new Map;
    for (let sr = 1; sr < Lr; sr++) {
      const Lr = this.classify(rr, sr, pr);
      if (null === Lr || Lr === Qt) {
        tr[sr] = null === Lr ? 0 : Qt;
        continue
      }
      let Kr = this.byKey.get(Lr.key);
      void 0 === Kr && (Kr = this.allocate(Lr), this.byKey.set(Lr.key, Kr)), tr[sr] = Kr
    }
    this.blockCaster = tr, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(rr, Lr) {
    const tr = rr.vLr[Lr];
    if ("function" !== typeof tr) return tr;
    try {
      return tr()
    } catch (pr) {
      return this.warnOnce(`Sun shadows: no caster option for block ${Lr}: ${pr instanceof Error?pr.message:String(pr)}`), null
    }
  }
  classify(rr, Lr, tr) {
    const pr = this.option(rr, Lr);
    if ("none" === pr) return null;
    if (pr && pr.planes.length > 0) {
      const rr = pr.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(rr)}`,
        planes: rr
      }
    }
    if (rr.Xq[Lr]) return null;
    const sr = rr.Mq[Lr] ? rr.k_(Lr) : null;
    if (sr && sr.length >= 6) {
      const rr = function(rr) {
        const Lr = new Uint32Array(16);
        for (let tr = 0; tr + 6 <= rr.length; tr += 6) {
          const pr = [0, 1, 2].map((Lr => Math.max(0, Math.ceil(8 * rr[tr + Lr] - .5)))),
            sr = [0, 1, 2].map((Lr => Math.min(7, Math.floor(8 * rr[tr + Lr + 3] - .5))));
          for (let rr = pr[2]; rr <= sr[2]; rr++)
            for (let tr = pr[1]; tr <= sr[1]; tr++)
              for (let Kr = pr[0]; Kr <= sr[0]; Kr++) {
                const pr = Kr + 8 * (tr + 8 * rr);
                Lr[pr >>> 5] |= 1 << (31 & pr)
              }
        }
        return Lr
      }(sr);
      return function(rr) {
        return rr.every((rr => 4294967295 === rr))
      }(rr) ? Qt : rr.every((rr => 0 === rr)) ? null : {
        kind: "shape",
        key: `shape:${rr.join(",")}`,
        mask: rr
      }
    }
    if (rr.nD[Lr] || !rr.ca[Lr]) return null;
    const Kr = [0, 1, 2, 3, 4, 5].map((pr => {
      const sr = rr.la[6 * Lr + pr];
      let Kr = tr.get(sr);
      return void 0 === Kr && (Kr = function(rr) {
        if (!rr || rr.Ta) return null;
        const {
          pLr: Lr,
          sLr: tr,
          tLr: pr
        } = rr;
        if (!Lr || !tr || !(tr > 0) || void 0 === pr || !(pr >= 0)) return null;
        const sr = Lr[0],
          Kr = tr * tr * 4;
        if (!sr || sr.byteLength < Kr) return null;
        const Cr = Math.floor(sr.byteLength / Kr),
          br = Lr[Math.floor(pr / Cr)];
        if (!br) return null;
        const kr = new Uint8Array(br.buffer, br.byteOffset, br.byteLength),
          Sr = pr % Cr * Kr;
        if (Sr + Kr > kr.length) return null;
        const Rr = new Uint8Array(tr * tr);
        let Nr = !1;
        for (let yr = 0; yr < Rr.length; yr++) Rr[yr] = kr[Sr + 4 * yr + 3], Nr ||= Rr[yr] < wR;
        return Nr ? {
          alpha: Rr,
          width: tr
        } : null
      }(rr.Da(sr)), tr.set(sr, Kr)), Kr
    }));
    if (Kr.every((rr => null === rr))) return Qt;
    const Cr = jR(Math.max(...Kr.map((rr => {
        var Lr;
        return null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.width) && void 0 !== Lr ? Lr : 1
      })))),
      br = new Uint32Array(Lp(Cr)).fill(4294967295),
      kr = Kr.map((rr => null === rr ? br : xR(rr.alpha, rr.width, rr.width, Cr)));
    return {
      kind: "cutout",
      key: `cutout:${Cr}:${kr.map((rr=>rr.join(","))).join("|")}`,
      size: Cr,
      faces: kr
    }
  }
  allocate(rr) {
    if (this.nextCaster >= tp) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const Lr = this.nextCaster++;
    if (this.writeCaster(Lr, Vt, 0, 0, 0), "shape" === rr.kind) {
      const tr = this.allocateMask(rr.mask.length);
      tr >= 0 && (this.sink(tr, rr.mask), this.writeCaster(Lr, zt, tr, 0, 8))
    } else if ("cutout" === rr.kind) {
      const tr = Lp(rr.size),
        pr = this.allocateMask(6 * tr);
      if (pr >= 0) {
        const sr = new Uint32Array(6 * tr);
        rr.faces.forEach(((rr, Lr) => {
          sr.set(rr, Lr * tr)
        })), this.sink(pr, sr), this.writeCaster(Lr, rp, pr, 0, rr.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(Lr, rr.planes).finally((() => {
      this.planesLoading--
    })));
    return Lr
  }
  async loadPlanes(rr, Lr) {
    const tr = await Promise.all(Lr.map((rr => this.texture(rr.texture))));
    if (tr.some((rr => null === rr))) return;
    const pr = tr,
      sr = jR(Math.max(...pr.map((rr => Math.min(rr.width, rr.height))))),
      Kr = Lp(sr),
      Cr = this.allocateMask(Lr.length * (4 + Kr));
    if (Cr < 0) return;
    const br = new Uint32Array(Lr.length * (4 + Kr)),
      kr = 4 * Lr.length;
    Lr.forEach(((rr, Lr) => {
      const tr = Cr + kr + Lr * Kr;
      br.set(function(rr, Lr) {
        const [tr, pr] = rr.tangent, sr = Math.hypot(tr, pr) || 1, Kr = tr / sr, Cr = pr / sr, br = rr.centre[0] * Cr - rr.centre[1] * Kr, kr = new Uint32Array(4);
        return new Float32Array(kr.buffer, 0, 3).set([Kr, Cr, br]), kr[3] = Lr, kr
      }(rr, tr), 4 * Lr), br.set(xR(pr[Lr].alpha, pr[Lr].width, pr[Lr].height, sr), kr + Lr * Kr)
    })), this.sink(Cr, br), this.writeCaster(rr, Ut, Cr, Lr.length, sr)
  }
  texture(rr) {
    let Lr = this.textures.get(rr);
    return Lr || (Lr = this.loadTexture(rr).catch((Lr => (this.warn(`Sun shadows: no mask for ${rr}: ${Lr instanceof Error?Lr.message:String(Lr)}`), null))), this.textures.set(rr, Lr)), Lr
  }
  allocateMask(rr) {
    if (this.nextMaskWord + rr > pp) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const Lr = 32768 + this.nextMaskWord;
    return this.nextMaskWord += rr, Lr
  }
  writeCaster(rr, Lr, tr, pr, sr) {
    this.sink(0 + 4 * rr, Uint32Array.of(Lr, tr, pr, sr))
  }
  warnOnce(rr) {
    this.warned.has(rr) || (this.warned.add(rr), this.warn(rr))
  }
}
var cR = tr(4237);

function lR(rr) {
  return !rr.Wa && !rr.rD && !rr.qa
}

function fR() {
  return {
    bricks: new Uint32Array(At),
    cells: new Uint16Array(32768),
    special: new Uint8Array(ot)
  }
}
class uR {
  constructor(rr, Lr, tr) {
    let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = rr, this.writeVoxels = Lr, this.writePool = tr, this.warn = pr, this.eyeChunk = null, this.slotChunk = new Array(nt).fill(null), this.slotVersion = new Float64Array(nt).fill(-1), this.slotPool = new Array(nt).fill(null), this.starved = new Uint8Array(nt), this.queue = [], this.queued = new Uint8Array(nt), this.queueSorted = !0, this.freePool = new Uint32Array(sp), this.freeCount = sp, this.casterTable = null, this.warnedPool = !1, this.scratch = fR(), this.victimScratch = fR(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * nt), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let sr = 0; sr < sp; sr++) this.freePool[sr] = 65535 - sr
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return sp - this.freeCount
  }
  chunkAdded(rr) {
    if (null === this.eyeChunk || !this.inRadius(rr.i, rr.j, rr.k)) return;
    const Lr = ht(rr.i, rr.j, rr.k);
    this.slotChunk[Lr] = rr, this.slotVersion[Lr] = -1, this.enqueue(Lr)
  }
  update(rr, Lr, tr) {
    const pr = this.casters.blockCaster;
    if (pr !== this.casterTable) {
      this.casterTable = pr;
      for (let rr = 0; rr < nt; rr++) this.slotVersion[rr] = -1, this.slotChunk[rr] && this.enqueue(rr)
    }
    const sr = Math.floor(rr[0] / 32),
      Kr = Math.floor(rr[1] / 32),
      Cr = Math.floor(rr[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== sr || this.eyeChunk[1] !== Kr || this.eyeChunk[2] !== Cr) && (this.eyeChunk = [sr, Kr, Cr], this.follow(Lr), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let br = 0; br < nt; br++) {
      const rr = this.slotChunk[br];
      rr && (rr.fn || rr.ea !== this.slotVersion[br]) && this.enqueue(br)
    }
    this.drain(tr), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(rr, Lr) {
    this.records.set(Lr, 4 * rr), this.windowTopStale = !0, this.writeVoxels(4 * rr, Lr)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const rr = this.records;
    let Lr = -1 / 0;
    for (let pr = 0; pr < rr.length; pr += 4) {
      const tr = 255 & rr[pr + 3];
      tr !== Jt && tr !== Wt || !this.inRadius(rr[pr], rr[pr + 1], rr[pr + 2]) || (Lr = Math.max(Lr, rr[pr + 1] * Yt + (rr[pr + 3] >>> 8)))
    }
    const tr = Lr === -1 / 0 ? 1 : Lr + It;
    tr !== this.windowTop[0] && (this.windowTop[0] = tr, this.writeVoxels(dt, this.windowTop))
  }
  follow(rr) {
    const Lr = this.eyeChunk,
      [tr, pr, sr] = Ft;
    for (let Cr = -sr; Cr <= sr; Cr++)
      for (let sr = -pr; sr <= pr; sr++)
        for (let pr = -tr; pr <= tr; pr++) {
          var Kr;
          const tr = Lr[0] + pr,
            br = Lr[1] + sr,
            kr = Lr[2] + Cr,
            Sr = ht(tr, br, kr),
            Rr = this.slotChunk[Sr];
          if (Rr && !Rr.fn && Rr.i === tr && Rr.j === br && Rr.k === kr) continue;
          const Nr = null !== (Kr = rr(tr, br, kr)) && void 0 !== Kr ? Kr : null;
          Rr && (Rr.i !== tr || Rr.j !== br || Rr.k !== kr) && this.slotPool[Sr] && (this.release(Sr), this.record.fill(0), this.writeRecord(Sr, this.record)), this.slotChunk[Sr] = Nr, this.slotVersion[Sr] = -1, (Nr || Rr) && this.enqueue(Sr)
        }
  }
  requeueStarved() {
    for (let rr = 0; rr < nt; rr++) this.starved[rr] && this.slotChunk[rr] && this.enqueue(rr)
  }
  enqueue(rr) {
    this.queued[rr] || (this.queued[rr] = 1, this.queue.push(rr), this.queueSorted = !1)
  }
  drain(rr) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const rr = new Map;
      for (const Lr of this.queue) rr.set(Lr, this.slotDistance(Lr));
      this.queue.sort(((Lr, tr) => rr.get(tr) - rr.get(Lr))), this.queueSorted = !0
    }
    const Lr = performance.now();
    let tr = 0;
    const pr = [];
    for (; this.queue.length > 0 && (0 === tr || performance.now() - Lr < rr);) {
      const rr = this.queue.pop(),
        Lr = this.slotChunk[rr];
      !Lr || Lr.fn || lR(Lr) ? (this.queued[rr] = 0, this.encodeSlot(rr), tr++) : pr.push(rr)
    }
    for (let sr = pr.length - 1; sr >= 0; sr--) this.queue.push(pr[sr])
  }
  slotDistance(rr) {
    const Lr = this.slotChunk[rr],
      tr = this.eyeChunk;
    return Lr ? Math.max(Math.abs(Lr.i - tr[0]), Math.abs(Lr.j - tr[1]), Math.abs(Lr.k - tr[2])) : 0
  }
  inRadius(rr, Lr, tr) {
    const pr = this.eyeChunk,
      [sr, Kr, Cr] = Ft;
    return Math.abs(rr - pr[0]) <= sr && Math.abs(Lr - pr[1]) <= Kr && Math.abs(tr - pr[2]) <= Cr
  }
  release(rr) {
    const Lr = this.slotPool[rr];
    if (Lr) {
      for (let rr = Lr.length - 1; rr >= 0; rr--) this.freePool[this.freeCount++] = Lr[rr];
      this.slotPool[rr] = null
    }
  }
  encodeSlot(rr) {
    var Lr, tr, pr, sr, Kr;
    let Cr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      br = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const kr = null !== (Lr = null === (tr = this.slotPool[rr]) || void 0 === tr ? void 0 : tr.length) && void 0 !== Lr ? Lr : 0;
    this.release(rr), this.starved[rr] = 0;
    const Sr = this.slotChunk[rr],
      Rr = this.record;
    if (!Sr || Sr.fn || !Sr.qq) return this.slotChunk[rr] = null, this.slotVersion[rr] = -1, Rr.fill(0), this.writeRecord(rr, Rr), void(kr > 0 && this.requeueStarved());
    this.slotVersion[rr] = Sr.ea;
    const Nr = this.encodeBricks(Sr, rr, Cr, br);
    Rr[0] = Sr.i, Rr[1] = Sr.j, Rr[2] = Sr.k, Rr[3] = Nr, this.writeRecord(rr, Rr), null === (pr = this.encoded) || void 0 === pr || pr.call(this, Sr), br && (null !== (sr = null === (Kr = this.slotPool[rr]) || void 0 === Kr ? void 0 : Kr.length) && void 0 !== sr ? sr : 0) < kr && this.requeueStarved()
  }
  encodeBricks(rr, Lr, tr, pr) {
    if (rr.JB) return Tt;
    const sr = this.casters.blockCaster,
      {
        data: Kr,
        stride: Cr,
        offset: br
      } = rr.qq,
      [kr, Sr, Rr] = Cr,
      Nr = Yt,
      {
        bricks: yr,
        cells: qr,
        special: Br
      } = tr;
    yr.fill(0), Br.fill(0);
    let ar = 0,
      er = 0,
      Zr = 0;
    for (let vr = 0; vr < Nr; vr++) {
      const Lr = vr >> 2,
        tr = 3 & vr,
        pr = rr.SB[vr],
        Cr = pr === cR.h ? -1 : pr < sr.length ? sr[pr] : 0;
      if (0 !== Cr)
        for (let rr = 0; rr < Nr; rr++) {
          const pr = rr >> 2,
            wr = 3 & rr;
          let xr = br + rr * kr + vr * Sr;
          for (let rr = 0; rr < Nr; rr++, xr += Rr) {
            let br = Cr;
            if (br < 0) {
              const rr = Kr[xr];
              if (br = rr < sr.length ? sr[rr] : 0, 0 === br) continue
            }
            const kr = mt(pr, Lr, rr >> 2),
              Sr = Gt(wr, tr, 3 & rr);
            yr[3 * kr + (Sr >>> 5)] |= 1 << (31 & Sr), qr[kr * Pt + Sr] = br, ar++, Zr = vr, br === Qt ? er++ : Br[kr] = 1
          }
        }
    }
    return 0 === ar ? Tt : 32768 === er ? Jt | Zr << 8 : (this.writePoolEntries(Lr, tr, pr), this.writeVoxels(Ot + Lr * At, yr), Wt | Zr << 8)
  }
  writePoolEntries(rr, Lr, tr) {
    const {
      bricks: pr,
      cells: sr,
      special: Kr
    } = Lr, Cr = this.entry;
    let br = 0;
    for (let Rr = 0; Rr < ot; Rr++) br += Kr[Rr];
    if (0 === br) return;
    tr && this.freeCount < br && this.evictBeyond(rr, br);
    const kr = new Uint32Array(tr ? Math.min(br, this.freeCount) : 0);
    let Sr = 0;
    for (let Rr = 0; Rr < ot; Rr++) {
      if (!Kr[Rr]) continue;
      const tr = 3 * Rr;
      if (Sr === kr.length) {
        this.dropSpecials(Lr, Rr), this.starved[rr] = 1;
        continue
      }
      const br = this.freePool[--this.freeCount];
      kr[Sr++] = br;
      for (let rr = 0; rr < Pt; rr++) {
        const Lr = pr[tr + (rr >>> 5)] >>> (31 & rr) & 1 ? sr[Rr * Pt + rr] : 0;
        1 & rr ? Cr[rr >> 1] |= Lr << 16 : Cr[rr >> 1] = Lr
      }
      pr[tr + 2] = br + 1, this.writePool(Kp + 32 * br, Cr)
    }
    kr.length > 0 && (this.slotPool[rr] = kr)
  }
  evictBeyond(rr, Lr) {
    const tr = this.slotDistance(rr),
      pr = [];
    for (let sr = 0; sr < nt; sr++) sr !== rr && this.slotPool[sr] && this.slotDistance(sr) > tr && pr.push(sr);
    pr.sort(((rr, Lr) => this.slotDistance(Lr) - this.slotDistance(rr)));
    for (const sr of pr) {
      if (this.freeCount >= Lr) return;
      const rr = this.slotChunk[sr];
      rr && !rr.fn && rr.qq && (rr.ea === this.slotVersion[sr] || lR(rr)) && this.encodeSlot(sr, this.victimScratch, !1)
    }
  }
  dropSpecials(rr, Lr) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const tr = 3 * Lr;
    for (let pr = 0; pr < Pt; pr++) rr.cells[Lr * Pt + pr] !== Qt && (rr.bricks[tr + (pr >>> 5)] &= ~(1 << (31 & pr)))
  }
}
class HR {
  constructor(rr) {
    this.device = rr, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new ep, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.hN = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = rr.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = rr.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(rr, Lr, tr) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: pr
    } = this;
    pr.FN(rr, Lr), tr.forEachSunShadowCaster((rr => {
      this.add(rr)
    })), pr.finish();
    const sr = 0 === pr.parts;
    if (sr && this.uploadedEmpty) return;
    this.uploadedEmpty = sr;
    const {
      queue: Kr
    } = this.device, {
      words: Cr
    } = pr;
    Kr.writeBuffer(this.frameBuffer, 0, Cr, 0, 16385), pr.refs > 0 && Kr.writeBuffer(this.frameBuffer, 65540, Cr, Sp, pr.refs), sr || Kr.writeBuffer(this.frameBuffer, 327684, Cr, Rp, pr.parts * kp)
  }
  add(rr) {
    const Lr = this.gridFor(rr);
    if (!Lr) return;
    const {
      frame: tr
    } = this, {
      hN: pr,
      worldAt: sr,
      instances: Kr,
      instanceCount: Cr,
      thin: br
    } = rr;
    if (Kr)
      for (let kr = 0; kr < Cr; kr++) br ? (vp(Kr, 16 * kr, pr, sr, this.hN), tr.add(Lr, this.hN)) : tr.add(Lr, Kr, 16 * kr);
    else tr.add(Lr, pr, sr)
  }
  gridFor(rr) {
    let {
      geometry: Lr,
      indexed: tr,
      first: pr,
      count: sr,
      skip: Kr
    } = rr, Cr = this.grids.get(Lr);
    Cr || (Cr = new Map, this.grids.set(Lr, Cr));
    const br = `${tr?pr:-1-pr}:${sr}:${null!==Kr&&void 0!==Kr?Kr:""}`;
    let kr = Cr.get(br);
    if (void 0 !== kr || this.gridsFull) return kr;
    const Sr = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = Sr + 2;
    else if (Sr > this.bakeDeadline) return;
    return kr = this.bake(Lr, tr, pr, sr, Kr), void 0 !== kr && Cr.set(br, kr), kr
  }
  bake(rr, Lr, tr, pr, sr) {
    const Kr = rr.vertexAttributes.find((rr => "position" === rr.kind)),
      Cr = Kr ? function(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Kr = rr => Lr ? Lr[tr + rr] : tr + rr,
          Cr = rr => null !== sr && [0, 1, 2].some((Lr => {
            const tr = Kr(rr + Lr);
            return tr >= sr[0] && tr < sr[1]
          })),
          br = [1 / 0, 1 / 0, 1 / 0],
          kr = [-1 / 0, -1 / 0, -1 / 0];
        for (let vr = 0; vr + 2 < pr; vr += 3)
          if (!Cr(vr))
            for (let Lr = 0; Lr < 3; Lr++) {
              const tr = Kr(vr + Lr);
              for (let Lr = 0; Lr < 3; Lr++) br[Lr] = Math.min(br[Lr], rr[3 * tr + Lr]), kr[Lr] = Math.max(kr[Lr], rr[3 * tr + Lr])
            }
        const Sr = Math.max(kr[0] - br[0], kr[1] - br[1], kr[2] - br[2]);
        if (!(Sr > 0)) return null;
        const Rr = Sr / 64,
          Nr = [0, 0, 0],
          yr = [0, 0, 0],
          qr = [0, 0, 0];
        for (let vr = 0; vr < 3; vr++) Nr[vr] = Math.min(65, Math.ceil((kr[vr] - br[vr]) / Rr) + 1), yr[vr] = br[vr] - Rr / 2, qr[vr] = yr[vr] + Nr[vr] * Rr;
        const Br = new Uint32Array(Math.ceil(Nr[0] * Nr[1] * Nr[2] / 32)),
          ar = new Float64Array(9),
          er = [0, 0, 0],
          Zr = [0, 0, 0];
        for (let vr = 0; vr + 2 < pr; vr += 3)
          if (!Cr(vr)) {
            for (let Lr = 0; Lr < 3; Lr++) {
              const tr = Kr(vr + Lr);
              for (let pr = 0; pr < 3; pr++) ar[3 * Lr + pr] = rr[3 * tr + pr]
            }
            for (let rr = 0; rr < 3; rr++) {
              const Lr = Math.min(ar[rr], ar[3 + rr], ar[6 + rr]),
                tr = Math.max(ar[rr], ar[3 + rr], ar[6 + rr]);
              er[rr] = Math.max(0, Math.floor((Lr - yr[rr]) / Rr - 1e-6)), Zr[rr] = Math.min(Nr[rr] - 1, Math.floor((tr - yr[rr]) / Rr + 1e-6))
            }
            for (let rr = er[2]; rr <= Zr[2]; rr++)
              for (let Lr = er[1]; Lr <= Zr[1]; Lr++)
                for (let tr = er[0]; tr <= Zr[0]; tr++)
                  if (wp(ar, yr[0] + (tr + .5) * Rr, yr[1] + (Lr + .5) * Rr, yr[2] + (rr + .5) * Rr, Rr / 2)) {
                    const pr = tr + Nr[0] * (Lr + Nr[1] * rr);
                    Br[pr >>> 5] |= 1 << (31 & pr)
                  }
          } return {
          words: Br,
          lo: yr,
          hi: qr,
          cell: Rr,
          dims: Nr
        }
      }((0, rb.l)(Kr, rr.vertexCount), Lr ? rr.indexData : null, tr, pr, sr) : null;
    if (!Cr) return null;
    const {
      words: br,
      ...kr
    } = Cr;
    if (this.gridTop + br.length > yp) return void(this.gridsFull = !0);
    const Sr = this.gridTop;
    return this.gridTop += br.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * Sr, br), {
      ...kr,
      at: Sr
    }
  }
}
const ER = Math.cos(1 * Math.PI / 180);

function YR(rr, Lr) {
  return rr[0] * Lr[0] + rr[1] * Lr[1] + rr[2] * Lr[2] < ER
}
async function FR(rr) {
  const {
    pixels: Lr,
    width: tr,
    height: pr
  } = await rL(rr), sr = new Uint8Array(tr * pr);
  for (let Kr = 0; Kr < sr.length; Kr++) sr[Kr] = Lr[4 * Kr + 3];
  return {
    width: tr,
    height: pr,
    alpha: sr
  }
}
class iR {
  constructor(rr, Lr) {
    this.device = rr, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(jp.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = rr.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = rr.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * Xt,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = rr.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [tr, pr, sr] = jp.q;
    this.volume = rr.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: tr,
        height: pr,
        depthOrArrayLayers: sr
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = rr.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = rr.createBuffer({
      label: "sun-shadow-volume-work",
      size: jp.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = Lr ? new HR(rr) : null, this.entityStandIn = Lr ? null : rr.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var rr;
    null === (rr = this.stopWindow) || void 0 === rr || rr.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var rr, Lr;
    const tr = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || tr.push("Lite sun shadow volume pipeline compiling");
    const pr = null !== (rr = null === (Lr = this.casters) || void 0 === Lr ? void 0 : Lr.planesLoading) && void 0 !== rr ? rr : 0;
    return pr > 0 && tr.push(`${pr} Lite sun shadow plane casters loading their textures`), tr
  }
  entries() {
    var rr, Lr, tr, pr;
    const sr = DL.w;
    return [{
      binding: sr.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: sr.qq,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: sr.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: sr.volume,
      resource: this.volumeView
    }, {
      binding: sr.sampler,
      resource: this.volumeSampler
    }, {
      binding: sr.entities,
      resource: {
        buffer: null !== (rr = null === (Lr = this.entities) || void 0 === Lr ? void 0 : Lr.frameBuffer) && void 0 !== rr ? rr : this.entityStandIn
      }
    }, {
      binding: sr.entityGrids,
      resource: {
        buffer: null !== (tr = null === (pr = this.entities) || void 0 === pr ? void 0 : pr.gridBuffer) && void 0 !== tr ? tr : this.entityStandIn
      }
    }]
  }
  prepare(rr, Lr, tr) {
    var pr;
    this.entitiesThisFrame = !1;
    const sr = null !== (pr = null === tr || void 0 === tr ? void 0 : tr.sunShadowReach()) && void 0 !== pr ? pr : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!tr || !sr.sunShadow && !sr.airShadow) return void(this.volumeHolds = null);
    if (rr.hN.YN !== Yt) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${rr.hN.YN}; everything is lit.`)));
    const Kr = this.start(rr);
    this.casters.update(rr.cN, rr.cN.Mq.length);
    const Cr = rr.Sq;
    for (let yr = 0; yr < 3; yr++) this.eye[yr] = Lr[yr] + Cr[yr];
    const br = (0, jp.A)(this.eye);
    this.staleNear = br;
    const kr = rr.hN.oa;
    Kr.update(this.eye, ((rr, Lr, tr) => kr.Oa(rr, Lr, tr)), 1);
    const Sr = (0, jp.t)(tr.sunDirection()),
      Rr = Kr.eyeChunk,
      Nr = this.uniformInts;
    for (let yr = 0; yr < 3; yr++) Nr[yr] = Rr[yr], Nr[4 + yr] = br[yr];
    this.entitiesThisFrame = null !== this.entities && sr.sunShadow, this.entitiesThisFrame && ap(this.uniformFloats, 8, Lr, Sr), null !== this.volumeHolds && (this.castersWritten || YR(Sr, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(br, Sr, Rr)
  }
  markStale(rr) {
    const Lr = this.staleNear,
      tr = Yt,
      pr = [rr.i * tr, rr.j * tr, rr.k * tr];
    for (let Kr = 0; Kr < 3; Kr++)
      if (pr[Kr] + tr <= Lr[Kr] - tr || pr[Kr] >= Lr[Kr] + jp.q[Kr] + tr) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const sr = this.stale;
    for (let Kr = 0; Kr < sr.length; Kr += 4)
      if (sr[Kr] === rr.i && sr[Kr + 1] === rr.j && sr[Kr + 2] === rr.k) return void(sr[Kr + 3] = this.swept);
    if (16 === sr.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    sr.push(rr.i, rr.j, rr.k, this.swept)
  }
  writeStale() {
    const rr = this.swept,
      Lr = this.stale;
    this.staleAll && rr - this.staleAllSwept >= jp.h && (this.staleAll = !1, Lr.length = 0);
    let tr = 0;
    for (let sr = 0; sr < Lr.length; sr += 4)
      if (rr - Lr[sr + 3] < jp.h) {
        for (let rr = 0; rr < 4; rr++) Lr[tr + rr] = Lr[sr + rr];
        tr += 4
      } Lr.length = tr;
    const pr = this.uniformInts;
    pr[3] = this.staleAll ? 5 : tr / 4;
    for (let sr = 0; sr < 4; sr++)
      for (let rr = 0; rr < 3; rr++) pr[16 + 4 * sr + rr] = 4 * sr < tr ? Lr[4 * sr + rr] * Yt : 0
  }
  writeUniform() {
    const rr = this.uniformInts;
    let Lr = this.uniformWritten;
    if (Lr) {
      let tr = !0;
      for (let pr = 0; pr < rr.length && tr; pr++) tr = rr[pr] === Lr[pr];
      if (tr) return
    }
    Lr ??= this.uniformWritten = new Int32Array(rr.length), Lr.set(rr), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(rr) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, rr)
  }
  computeVolume(rr, Lr, tr) {
    const pr = this.buildVolumePass();
    if (!pr) return void(this.volumeHolds = null);
    const sr = (0, jp.x)(this.volumeHolds, rr);
    this.volumeHolds = rr;
    const Kr = 1 === sr.length && sr[0].size.every(((rr, Lr) => rr === jp.q[Lr])),
      Cr = this.sweptChunk,
      br = this.sweptLight,
      kr = Lr[0] !== br[0] || Lr[1] !== br[1] || Lr[2] !== br[2],
      Sr = tr[0] !== Cr[0] || tr[1] !== Cr[1] || tr[2] !== Cr[2],
      Rr = kr && YR(Lr, br);
    if ((Kr || this.written || Sr || Rr) && (this.fastLeft = jp.h), Kr || this.written || kr || Sr) {
      this.written = !1;
      for (let rr = 0; rr < 3; rr++) Cr[rr] = tr[rr], br[rr] = Lr[rr];
      this.sweepLeft = Kr ? 0 : jp.h
    }
    if (Kr ? this.swept += jp.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, sr.push(...(0, jp.D)(rr, this.slice)), this.slice = (this.slice + 1) % jp.h, this.swept++), 0 === sr.length) return;
    const Nr = (0, jp.G)(this.workData, Lr, sr);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const yr = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      qr = yr.beginComputePass({
        label: "sun-shadow-volume"
      });
    qr.setPipeline(pr.pipeline), qr.setBindGroup(lp.group, pr.bindGroup), qr.dispatchWorkgroups(Math.ceil(Nr / jp.k)), qr.end(), this.device.queue.submit([yr.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const rr = lp,
      Lr = GPUShaderStage.COMPUTE,
      tr = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: rr.uniform,
          visibility: Lr,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: rr.qq,
          visibility: Lr,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: rr.special,
          visibility: Lr,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: rr.work,
          visibility: Lr,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: rr.volume,
          visibility: Lr,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      pr = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: tr,
        entries: [{
          binding: rr.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: rr.qq,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: rr.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: rr.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: rr.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [tr]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: fp()
        }),
        entryPoint: "main"
      }
    }).then((rr => {
      this.volumePass = {
        pipeline: rr,
        bindGroup: pr
      }
    }), (rr => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(rr)}`)
    })), null
  }
  start(rr) {
    if (this.window) return this.window;
    const Lr = (rr, Lr) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * rr, Lr)
    };
    this.casters = new gR(((rr, tr) => {
      this.castersWritten = !0, Lr(rr, tr)
    }), FR);
    const tr = new uR(this.casters, ((rr, Lr) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * rr, Lr)
    }), Lr);
    tr.encoded = rr => {
      this.markStale(rr)
    };
    const pr = rr => {
      tr.chunkAdded(rr)
    };
    return rr.hN.on("chunkAdded", pr), this.stopWindow = () => {
      rr.hN.removeListener("chunkAdded", pr)
    }, this.window = tr, tr
  }
}
var nR = tr(41046),
  DR = tr(41048);
const TR = 0,
  JR = 3,
  WR = 4,
  PR = 5;

function oR(rr, Lr, tr, pr) {
  rr.drawOffset(Lr, pr + TR), Lr[pr + JR] = rr.drawTime(), tr[pr + WR] = rr.ring.drawStart(), tr[pr + PR] = rr.ring.drawCount()
}
const OR = `\n${ls}\n\nconst MAX_STOPS = ${DR.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${DR.e/4}>,\n\tcolor1: array<vec4f, ${DR.e}>,\n\tcolor2: array<vec4f, ${DR.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${DR.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${DR.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var AR = tr(54894);
class dR {
  constructor(rr, Lr, tr, pr) {
    this.device = rr, this.system = Lr, this.frameIndex = tr, this.bindings = pr, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, AR.d)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (rr, Lr) => {
      this.device.queue.writeBuffer(this.ring, rr * DR.i * 4, this.system.ring.records, rr * DR.i, (Lr - rr) * DR.i)
    };
    const {
      name: sr
    } = Lr;
    this.ring = rr.createBuffer({
      label: `particles-${sr}`,
      size: Lr.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = rr.createBuffer({
      label: `particles-uniforms-${sr}`,
      size: 4 * DR.u,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(rr) {
    const Lr = (0, AR.c)(this.system, this.uniformBits, rr);
    Lr && (this.uniformBits = Lr, this.device.queue.writeBuffer(this.uniforms, 0, Lr))
  }
  bind() {
    const {
      system: rr
    } = this, Lr = this.texture;
    (0, AR.g)(rr, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${rr.name}`,
      size: [DR.p, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * DR.p
    }, [DR.p, 1]));
    const tr = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === Lr.view && this.boundSampler === Lr.sampler && this.boundRamp === tr || (this.boundView = Lr.view, this.boundSampler = Lr.sampler, this.boundRamp = tr, this.bindGroup = this.device.createBindGroup({
      label: `particles-${rr.name}`,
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
        resource: Lr.sampler
      }, {
        binding: 3,
        resource: Lr.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: tr
      }]
    }))
  }
  destroy() {
    var rr;
    this.ring.destroy(), this.uniforms.destroy(), null === (rr = this.ramp) || void 0 === rr || rr.destroy()
  }
}
class IR {
  constructor(rr, Lr) {
    this.device = rr, this.resources = Lr, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, iL.b)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (rr, Lr) => (this.bindTarget(Lr), {
        renderable: this.renderable,
        pipeline: EL(this.device, Lr),
        draw: rr => Lr === this.preparedTarget ? this.draw(rr) : 0
      })
    }
  }
  rebind(rr) {
    this.device = rr, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [Lr, tr] of this.systems) {
      const pr = new dR(rr, Lr, tr.frameIndex, this.bindings),
        sr = Lr.ring.drawCount();
      sr > 0 && pr.upload(0, sr), this.systems.set(Lr, pr)
    }
  }
  build() {
    const {
      device: rr
    } = this, Lr = rr.createBindGroupLayout({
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
    this.frameLayout = rr.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = rr.createPipelineLayout({
      bindGroupLayouts: [cL(rr), Lr, this.frameLayout]
    }), this.module = rr.createShaderModule({
      label: "particles",
      code: OR
    });
    const tr = rr.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    rr.queue.writeTexture({
      texture: tr
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: Lr,
      rampSampler: rr.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: tr.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get HSr() {
    return this.systems.size
  }
  reset() {
    for (const rr of this.systems.keys()) rr.reset()
  }
  describePendingWork() {
    return (0, nR.d)(this.systems.keys(), "Lite")
  }
  yG(rr, Lr) {
    const tr = new nR.b(rr, Lr, this);
    return this.systems.set(tr, new dR(this.device, tr, this.allocateFrameIndex(), this.bindings)), tr
  }
  xtr(rr, Lr) {
    for (const tr of this.systems.keys()) tr.xtr(rr, Lr)
  }
  canDraw(rr) {
    const Lr = this.systems.get(rr),
      tr = rr.texture ? this.resources.boundTexture(rr.texture) : null;
    if (!Lr || !tr || !this.targetPipelines) return !1;
    if (Lr.texture = tr, Lr.pipelines.length = 0, !sL(rr.blendMode)) return this.warnOnce(`blend:${rr.blendMode}`, `particle blend mode ${rr.blendMode} is not drawn (${rr.name})`), !0;
    const pr = (0, Mr.k)(rr.blendMode);
    for (const sr of pr) {
      const rr = this.pipelineFor(sr);
      if (!1 === rr) return Lr.pipelines.length = 0, !0;
      rr && Lr.pipelines.push(rr)
    }
    return Lr.pipelines.length === pr.length
  }
  disposeStopped(rr) {
    rr.dispose()
  }
  remove(rr) {
    const Lr = this.systems.get(rr);
    Lr && (this.systems.delete(rr), Lr.destroy(), this.freeFrameIndices.push(Lr.frameIndex))
  }
  prepare(rr) {
    const Lr = rr.animationRatio || 1;
    YL(this.renderable._worldCenter, rr, fL), this.preparedTarget = this.target, this.draws.length = 0;
    let tr = 0;
    for (const pr of this.systems.values()) {
      const rr = pr.system;
      if (!rr.animateIfActive(Lr)) continue;
      if (rr.ring.takeUploads(pr.upload), !rr.hasLiveParticles() || 0 === pr.pipelines.length) continue;
      pr.writeUniforms(this.warnOnce), pr.bind();
      const sr = 64 * pr.frameIndex;
      pr.count = rr.ring.drawCount(), oR(rr, this.frameData, this.frameBits, sr), tr = Math.max(tr, sr + 64), this.draws.push(pr)
    }
    tr > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, tr)
  }
  draw(rr) {
    let Lr = 0,
      tr = null;
    for (const pr of this.draws) {
      rr.setBindGroup(1, pr.bindGroup), rr.setBindGroup(2, this.frameBindGroup, [256 * pr.frameIndex]);
      for (const sr of pr.pipelines) sr !== tr && (rr.setPipeline(sr), tr = sr), rr.draw(4, pr.count), Lr++
    }
    return Lr
  }
  bindTarget(rr) {
    this.target = rr;
    const Lr = `${rr._colorFormat}|${rr._depthStencilFormat}|${rr._depthCompare}|${rr._sampleCount}`;
    let tr = this.pipelines.get(Lr);
    tr || (tr = new Map, this.pipelines.set(Lr, tr)), this.targetPipelines = tr
  }
  pipelineFor(rr) {
    var Lr;
    const tr = this.targetPipelines,
      pr = tr.get(rr);
    if (void 0 !== pr) return pr;
    tr.set(rr, null);
    const sr = this.target,
      Kr = rr === Mr.c,
      Cr = null !== (Lr = sr._depthCompare) && void 0 !== Lr ? Lr : lL,
      {
        device: br
      } = this;
    return br.createRenderPipelineAsync({
      label: `particles-${rr}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: vL({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Kr ? 1 : 0
        }
      }, sr, KL((0, Mr.h)(rr))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: sr._depthStencilFormat ? {
        format: sr._depthStencilFormat,
        depthCompare: Cr,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: sr._sampleCount
      }
    }).then((Lr => {
      tr.set(rr, Lr)
    }), (Lr => {
      tr.set(rr, !1), console.error("Lite particle pipeline failed", Lr), RL(br, "particles", `blend-${rr}`, Lr)
    })), null
  }
  allocateFrameIndex() {
    const rr = this.freeFrameIndices.pop();
    if (void 0 !== rr) return rr;
    const Lr = this.nextFrameIndex++;
    if (64 * (Lr + 1) > this.frameData.length) {
      const rr = new Float32Array(2 * this.frameData.length);
      rr.set(this.frameData), this.frameData = rr, this.frameBits = new Uint32Array(rr.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return Lr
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
class XR {
  constructor(rr, Lr, tr, pr, sr) {
    this.lite = rr, this.canvas = Lr, this.info = tr, this.resources = sr, this.GKr = !1, this.needPOTTextures = !1, this.gLr = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Lr.width, this.renderHeight = Lr.height, this.caps = {
      maxTextureSize: pr.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: pr.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(rr) {
    this.lite = rr, (0, Or.m)(rr, this.renderWidth, this.renderHeight)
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
  setSize(rr, Lr) {
    if (this.renderWidth === rr && this.renderHeight === Lr) return !1;
    const tr = this.renderWidth,
      pr = this.renderHeight;
    this.renderWidth = rr, this.renderHeight = Lr;
    const sr = this.lite;
    if (null === sr) return !0;
    try {
      (0, Or.m)(sr, rr, Lr)
    } catch (Kr) {
      if (Kr instanceof DOMException && "InvalidStateError" === Kr.name) {
        this.renderWidth = tr, this.renderHeight = pr;
        try {
          (0, Or.m)(sr, tr, pr)
        } catch {
          this.canvas.width = tr, this.canvas.height = pr
        }
        return console.warn("WebGPU could not allocate render targets for resize", rr, Lr, Kr.message), !1
      }
      throw Kr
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
  EY() {
    const rr = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : rr - this.lastFrameTime, this.lastFrameTime = rr
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(rr, Lr) {
    const tr = document.createElement("canvas");
    return tr.width = rr, tr.height = Lr, tr
  }
  uLr(rr, Lr) {
    var tr;
    return null !== (tr = this.resources.uLr.get(rr)) && void 0 !== tr ? tr : new yL(this.resources, rr, Lr)
  }
  atlasArrays(rr) {
    return this.resources.atlasArrays(rr)
  }
}
class MR {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(rr) {
    this.fov = rr.fov, this.nearPlane = rr.near, this.farPlane = rr.far;
    const Lr = rr.worldMatrix;
    for (let tr = 0; tr < 16; tr++)
      if (this.worldMatrix[tr] !== Lr[tr]) return this.worldMatrix.set(Lr), void this.worldMatrixVersion++
  }
}
class hR {
  constructor(rr, Lr, tr, pr) {
    this.canvas = Lr, this.options = tr, this.wsr = void 0, this.backendName = "WebGPU (Lite)", this.XLr = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new MR, this.lastFrameTime = 0, this.engine = void 0, this.Se = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.PN = null, this.firstTerrain = null, this.trialFrames = 0, this.install(rr);
    const {
      resources: sr,
      meshes: Kr
    } = rr;
    this.resources = sr, this.particles = rr.particles, this.wsr = new XR(rr.engine, Lr, pr, rr.device.limits, sr), (0, Hr.B)({
      QS: rr => {
        ir(rr) && sr.textureSlot(rr)
      },
      loaded: rr => ir(rr) ? sr.textureLoaded(rr) : null,
      canvasUpdated: (rr, Lr, tr) => {
        ir(rr) && sr.canvasUpdated(rr, Lr, tr)
      }
    }), this.XLr = Kr.XLr, this.modelMeshes = Kr.modelMeshes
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
  install(rr) {
    this.engine = rr.engine, this.Se = rr.Se, this.sceneTask = rr.sceneTask, this.device = rr.device, this.liteTerrain = rr.terrain, this.meshes = rr.meshes, this.sunShadow = rr.sunShadow, this.shaderPackSky = rr.shaderPackSky;
    const Lr = new Ir(rr.device.lost);
    this.refusals = Lr, Lr.deviceLost.then((() => {
      var Lr;
      Lr = rr.device, kL.add(Lr)
    })), rr.Se.camera = this.camera
  }
  async rebuild() {
    var rr, Lr, tr, pr, sr;
    const Kr = await VR();
    this.halted = !0, this.liteTerrain.retire(), null === (rr = this.sunShadow) || void 0 === rr || rr.dispose(), this.wsr.detach();
    try {
      (0, Ar.d)(this.engine)
    } catch (Rr) {
      console.warn("Lite: disposing the lost device's engine threw", Rr)
    }
    const Cr = {
        width: this.wsr.renderWidth,
        height: this.wsr.renderHeight
      },
      br = await zR(this.canvas, this.options, Cr, Kr),
      kr = xL(br),
      Sr = UR(kr);
    try {
      this.resources.rebind(br, kr), this.particles.rebind(kr), this.XLr.dropSteady();
      const rr = {
          resources: this.resources,
          particles: this.particles,
          XLr: this.XLr,
          modelMeshes: this.modelMeshes
        },
        Lr = await rN(br, kr, this.options, rr),
        tr = Sr();
      if (null !== tr) throw new Error(`WebGPU device lost while Lite was rebuilding (${tr.reason}): ${tr.message}`);
      const {
        r: pr,
        g: sr,
        b: Kr
      } = this.Se.clearColor;
      this.install(Lr), this.setClearColour(pr, sr, Kr), this.wsr.rebind(br)
    } catch (Rr) {
      throw kr.destroy(), Rr
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Lr = this.PN) || void 0 === Lr || Lr.resize(), null === (tr = this.PN) || void 0 === tr || null === (pr = tr.My) || void 0 === pr || null === (sr = pr.FY) || void 0 === sr || sr.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((rr, Lr) => {
      this.firstTerrain = {
        drawn: rr,
        failed: Lr
      }
    }))
  }
  get castsEntitySunShadows() {
    var rr, Lr;
    return null !== (rr = null === (Lr = this.sunShadow) || void 0 === Lr ? void 0 : Lr.tracesEntities) && void 0 !== rr && rr
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(rr) {
    this.PN = rr, this.modelMeshes.attach(rr.model, rr.sceneMirror);
    const Lr = rr.Se;
    this.setClearColour(Lr.clearColor.r, Lr.clearColor.g, Lr.clearColor.b), Lr.draw = () => {
      this.drawFrame(rr, Lr)
    }
  }
  get DN() {
    return !this.refusals.lost && !this.halted
  }
  render(rr) {
    if (this.DN) {
      try {
        this.wsr.EY(), rr.Se.render()
      } catch (Lr) {
        throw this.refusals.frameFailed(Lr), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Lr), this.firstTerrain = null), Lr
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
    var rr, Lr, tr, pr;
    const sr = [...this.particles.describePendingWork(), ...null !== (rr = null === (Lr = this.sunShadow) || void 0 === Lr ? void 0 : Lr.describePendingWork()) && void 0 !== rr ? rr : []],
      Kr = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (tr = this.terrain.sceneDepth) && void 0 !== tr && tr.compiling ? 1 : 0) + (null !== (pr = this.terrain.shadowMask) && void 0 !== pr && pr.compiling ? 1 : 0);
    Kr > 0 && sr.push(`${Kr} Lite pipelines compiling`);
    const Cr = this.terrain.buffersAwaitingVerdict;
    Cr > 0 && sr.push(`${Cr} Lite terrain buffers awaiting their out-of-memory verdict`);
    const br = this.resources.texturesLoading;
    return br > 0 && sr.push(`${br} Lite textures loading`), sr
  }
  prepareTexture(rr) {
    return null !== this.resources.boundTexture(rr) || this.resources.textureFailed(rr)
  }
  drawFrame(rr, Lr) {
    var tr, pr, sr, Kr, Cr, br, kr;
    const Sr = nS(rr);
    this.camera.copyFromView(Sr), this.setClearColour(Sr.clearColour[0], Sr.clearColour[1], Sr.clearColour[2]), null === (tr = this.sunShadow) || void 0 === tr || tr.prepare(rr.My, Sr.eye, null !== (pr = rr.My.FB) && void 0 !== pr ? pr : null), this.shaderPackSky.prepare(Sr, rr.model.earthSky, rr.model.skyCube, null !== (sr = rr.My.FB) && void 0 !== sr ? sr : null), this.terrain.prepare(rr, Sr), null === (Kr = this.terrain.sceneDepth) || void 0 === Kr || Kr.setPlanes(Sr.near, Sr.far), null === (Cr = this.terrain.shadowMask) || void 0 === Cr || Cr.prepare(Sr), aS(this.sceneTask), this.meshes.prepare(Lr, Sr, rr.model.earthSky, null !== (br = rr.My.FB) && void 0 !== br ? br : null), this.particles.prepare(Sr);
    const Rr = performance.now();
    this.resources.flushUploads(), null === (kr = this.sunShadow) || void 0 === kr || kr.traceEntities(this.meshes);
    try {
      (0, Or.k)(this.engine, this.lastFrameTime > 0 ? Rr - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = Rr, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(Rr), this.firstTerrain = null)
  }
  setClearColour(rr, Lr, tr) {
    const pr = this.Se.clearColor;
    pr.r = rr, pr.g = Lr, pr.b = tr, pr.a = 1
  }
}

function mR(rr) {
  const Lr = {};
  for (const tr in rr.limits) {
    const pr = rr.limits[tr];
    "number" === typeof pr && (Lr[tr] = pr)
  }
  return Lr
}
const GR = "WebGPU device lost while Lite was starting";
async function QR(rr, Lr) {
  const tr = await VR(),
    pr = tr.info,
    sr = {
      vendor: (null === pr || void 0 === pr ? void 0 : pr.vendor) || "unknown vendor",
      renderer: (null === pr || void 0 === pr ? void 0 : pr.architecture) || "unknown renderer",
      version: (null === pr || void 0 === pr ? void 0 : pr.description) || "unknown version"
    };
  rr.style.background = "black";
  const Kr = await zR(rr, Lr, Lr.bufferSize, tr),
    Cr = xL(Kr),
    br = UR(Cr);
  try {
    const tr = new hR(await rN(Kr, Cr, Lr, null), rr, Lr, sr),
      pr = br();
    if (null !== pr) {
      const {
        reason: rr,
        message: Lr
      } = pr;
      throw Object.assign(new Error(`${GR} (${rr}): ${Lr}`), {
        fallbackReason: GR
      })
    }
    return tr
  } catch (kr) {
    throw Cr.destroy(), null === br() ? kr : (0, BS.f)(kr, "device")
  }
}
async function VR() {
  const rr = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!rr) throw (0, BS.f)(new Error("No WebGPU adapter"), "no_adapter");
  return rr
}
async function zR(rr, Lr, tr, pr) {
  let sr;
  try {
    sr = await (0, Or.f)(rr, {
      msaaSamples: Lr.HA ? 4 : 1,
      requiredLimits: mR(pr),
      alphaMode: "premultiplied"
    })
  } catch (Cr) {
    throw (0, BS.f)(Cr, "#47" === (null === (Kr = Cr) || void 0 === Kr ? void 0 : Kr.message) ? "no_adapter" : "device")
  }
  var Kr;
  return null !== tr && (0, Or.m)(sr, tr.width, tr.height), sr
}

function UR(rr) {
  let Lr = null;
  return rr.lost.then((rr => {
    Lr = rr, console.error(`WebGPU device lost (${rr.reason}): ${rr.message}`)
  })), () => Lr
}
async function rN(rr, Lr, tr, pr) {
  var sr, Kr;
  let {
    sceneDepth: Cr,
    sunShadow: br
  } = tr;
  const kr = (0, dr.c)(rr),
    Sr = null !== (sr = null === pr || void 0 === pr ? void 0 : pr.resources) && void 0 !== sr ? sr : new NS(rr, Lr),
    Rr = new BR(Lr),
    Nr = new mk(Lr, Sr, (rr => function(rr, Lr) {
      for (const pr of jL(rr)) {
        var tr;
        if (pr._targetSignature === Lr) return null !== (tr = pr._sceneBG) && void 0 !== tr ? tr : null
      }
      return null
    }(kr, rr)), null === pr || void 0 === pr ? void 0 : pr.XLr, null === pr || void 0 === pr ? void 0 : pr.modelMeshes),
    yr = null !== (Kr = null === pr || void 0 === pr ? void 0 : pr.particles) && void 0 !== Kr ? Kr : new IR(Lr, Sr);
  for (const er of function(rr, Lr, tr) {
      return [Lr.opaqueRenderable, rr.opaqueRenderable, rr.skyLastRenderable, tr.renderable, Lr.transparentRenderable, rr.transparentRenderable, rr.frontRenderable]
    }(Nr, Rr, yr)) wL(kr, er);
  ! function(rr, Lr) {
    rr._prePasses.push({
      execute: rr => (Lr(rr), 0)
    })
  }(kr, (rr => {
    Nr.encodeEarthSkyLut(rr)
  }));
  const qr = function(rr) {
    for (const Lr of jL(rr))
      if ("Se" === Lr.name) return Lr;
    throw new Error("Lite: the scene has no render task named scene")
  }(kr);
  Cr && Rr.installSceneDepth(qr, rr);
  const Br = br ? new iR(Lr, br.entities) : null;
  Rr.sunShadow = Br, Br && null !== br && void 0 !== br && br.entities && (Rr.shadowMask = new mS(Lr, qr, rr, Rr)), Nr.sunShadow = Br;
  const ar = new vb(Lr, Sr);
  return Rr.shaderPackSky = ar, Nr.shaderPackSky = ar, await (0, dr.g)(kr), {
    engine: rr,
    Se: kr,
    sceneTask: qr,
    device: Lr,
    terrain: Rr,
    meshes: Nr,
    sunShadow: Br,
    shaderPackSky: ar,
    resources: Sr,
    particles: yr
  }
}
}, 38449: (rr, Lr, tr) => {
  tr.d(Lr, {
    A: () => kr,
    E: () => Cr,
    G: () => wr,
    H: () => er,
    J: () => Zr,
    L: () => vr,
    c: () => sr,
    f: () => pr,
    h: () => ar,
    k: () => qr,
    l: () => xr,
    o: () => Rr,
    p: () => Nr,
    r: () => Kr,
    s: () => Sr,
    w: () => br
  });
  const pr = 3,
    sr = 0,
    Kr = 1,
    Cr = 2,
    br = {
      uniform: 3,
      qq: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    kr = 10,
    Sr = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    Rr = {
      texture: 14,
      sampler: 15
    },
    Nr = 256,
    yr = "BloxdPackInputs",
    qr = "bloxdPackInputs",
    Br = [{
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
    ar = 80;

  function er() {
    const rr = Br.map((rr => {
        let {
          name: Lr,
          type: tr
        } = rr;
        return `    ${Lr}: ${tr},\n`
      })).join(""),
      Lr = `@group(${pr})`,
      tr = Rr;
    return `struct ${yr} {\n${rr}}\n${Lr} @binding(${sr}) var<uniform> ${qr}: ${yr};\n${Lr} @binding(${tr.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lr} @binding(${tr.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function Zr() {
    const rr = new Uint8Array(Nr * Nr * 4);
    for (let Lr = 0; Lr < rr.length; Lr++) {
      let tr = Lr ^ Lr >>> 16;
      tr = Math.imul(tr, 2146121005), tr ^= tr >>> 15, tr = Math.imul(tr, 2221713035), rr[Lr] = (tr ^ tr >>> 16) >>> 24
    }
    return rr
  }

  function vr(rr, Lr) {
    const tr = new DataView(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ar),
      [pr, sr, Kr, Cr, br, kr] = Br;
    tr.setFloat32(pr.offset, Lr.seconds, !0), tr.setUint32(sr.offset, Lr.lit ? 1 : 0, !0);
    for (let Sr = 0; Sr < 3; Sr++) tr.setInt32(Kr.offset + 4 * Sr, Lr.renderOffset[Sr], !0), tr.setFloat32(Cr.offset + 4 * Sr, Lr.sunDirection[Sr], !0), tr.setFloat32(br.offset + 4 * Sr, Lr.eyePosition[Sr], !0), tr.setFloat32(kr.offset + 4 * Sr, Lr.shadowDirection[Sr], !0)
  }

  function wr(rr) {
    const Lr = new Uint32Array(Math.max(1, rr.length));
    return rr.forEach(((rr, tr) => {
      let {
        id: pr,
        rotation: sr
      } = rr;
      Lr[tr] = 65535 & pr | (3 & sr) << 16
    })), Lr
  }
  const xr = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);