export const id = 72;
export const ids = [72];
export const modules = {
  40789: (XX, RX, CX) => {
    function fX(XX) {
      return void 0 === XX ? void 0 : [XX[0], XX[1], XX[2]]
    }

    function aX(XX) {
      const RX = XX.particles;
      return {
        opts: {
          texture: RX.texture,
          dh: RX.dh,
          minLifeTime: RX.minLifeTime,
          maxLifeTime: RX.maxLifeTime,
          minSize: RX.minSize,
          maxSize: RX.maxSize,
          minEmitPower: RX.minEmitPower,
          maxEmitPower: RX.maxEmitPower,
          emitRate: RX.emitRate,
          gravity: fX(RX.gravity),
          dir1: fX(RX.dir1),
          dir2: fX(RX.dir2),
          colorGradients: RX.colorGradients,
          blendMode: RX.blendMode
        },
        half: [RX.width / 2, RX.height / 2, RX.depth / 2]
      }
    }
    CX.d(RX, {
      e: () => aX
    })
  },
  40760: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => LX,
      g: () => iX,
      j: () => AX
    });
    var fX = CX(219);
    const aX = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      nX = "PetRoot";
    let AX = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      oX = aX;
    new Map, new Map;

    function iX(XX) {
      var RX;
      return null !== (RX = (0, fX.d)(AX, XX)) && void 0 !== RX ? RX : null
    }

    function LX(XX) {
      var RX;
      return null !== (RX = (0, fX.d)(oX, XX)) && void 0 !== RX ? RX : null
    }
  },
  40226: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => nX
    });
    const fX = new WeakMap;

    function aX(XX, RX) {
      return fX.set(XX, RX), XX
    }

    function nX(XX) {
      var RX;
      return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
    }
  },
  43209: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      return new Promise((fX => {
        const aX = setTimeout((() => {
            nX(), fX(null)
          }), CX),
          nX = RX((() => {
            clearTimeout(aX);
            const RX = XX();
            fX(null === RX ? null : function(XX) {
              if (0 === XX.width || 0 === XX.height) return null;
              const RX = document.createElement("canvas");
              RX.width = XX.width, RX.height = XX.height;
              const CX = RX.getContext("2d");
              return CX ? (CX.drawImage(XX, 0, 0), RX) : null
            }(RX))
          }))
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  37626: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    const fX = 4e5,
      aX = 2;

    function nX(XX, RX, CX) {
      let [nX, AX] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [XX, RX], oX = Math.min(Number.isFinite(CX) && CX > 0 ? CX : 1, aX);
      const iX = Math.max(0, nX, XX) * Math.max(0, AX, RX) * oX * oX;
      return iX > fX && (oX *= Math.sqrt(fX / iX)), [Math.max(1, Math.floor(Math.max(0, XX) * oX)), Math.max(1, Math.floor(Math.max(0, RX) * oX))]
    }
  },
  35525: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      d: () => cX
    });
    const fX = .01,
      aX = .08,
      nX = .01,
      AX = 5,
      oX = 100,
      iX = 40,
      LX = 800;

    function cX(XX) {
      const {
        canvas: RX
      } = XX;
      let CX = null;
      const cX = XX => {
          var fX;
          CX = {
            pointer: XX.pointerId,
            x: XX.clientX,
            y: XX.clientY
          }, null === (fX = RX.setPointerCapture) || void 0 === fX || fX.call(RX, XX.pointerId)
        },
        dX = RX => {
          var aX;
          const AX = XX.orbit;
          if ((null === (aX = CX) || void 0 === aX ? void 0 : aX.pointer) !== RX.pointerId || null === AX) return;
          const oX = RX.clientX - CX.x,
            iX = RX.clientY - CX.y;
          CX = {
            ...CX,
            x: RX.clientX,
            y: RX.clientY
          }, XX.setOrbit({
            alpha: AX.alpha - oX * fX,
            beta: Math.min(Math.PI - nX, Math.max(nX, AX.beta - iX * fX)),
            radius: AX.radius
          })
        },
        hX = XX => {
          var RX;
          (null === (RX = CX) || void 0 === RX ? void 0 : RX.pointer) === XX.pointerId && (CX = null)
        },
        PX = RX => {
          const CX = XX.orbit;
          if (null === CX) return;
          RX.preventDefault();
          const fX = RX.deltaY * (RX.deltaMode === WheelEvent.DOM_DELTA_LINE ? iX : RX.deltaMode === WheelEvent.DOM_DELTA_PAGE ? LX : 1),
            nX = Math.min(oX, Math.max(AX, CX.radius + fX * aX));
          XX.setOrbit({
            ...CX,
            radius: nX
          })
        };
      return RX.style.touchAction = "none", RX.addEventListener("pointerdown", cX), RX.addEventListener("pointermove", dX), RX.addEventListener("pointerup", hX), RX.addEventListener("pointercancel", hX), RX.addEventListener("wheel", PX, {
        passive: !1
      }), () => {
        RX.removeEventListener("pointerdown", cX), RX.removeEventListener("pointermove", dX), RX.removeEventListener("pointerup", hX), RX.removeEventListener("pointercancel", hX), RX.removeEventListener("wheel", PX)
      }
    }
  },
  45493: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      WasmPreviewHost: () => vR,
      pageBuiltInAnimationPack: () => hX,
      pagePreviews: () => oR,
      previewModule: () => rX
    });
    var fX = CX(2480),
      aX = CX(691);
    const nX = "[bloxd-wasm-client]";

    function AX(XX) {
      const RX = {
        wasm: "unknown",
        client: String(aX.c)
      };
      try {
        var CX;
        RX.wasm = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.oh()) && void 0 !== CX ? CX : RX.wasm
      } catch {}
      return RX
    }
    async function oX(XX) {
      if (XX.length < 2 || 31 !== XX[0] || 139 !== XX[1]) return XX;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: RX
        } = await Promise.resolve().then((() => CX(3961)));
        return RX(XX)
      }
      const RX = new Blob([XX]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(RX).arrayBuffer())
    }

    function iX(XX, RX, fX, aX) {
      Promise.resolve().then((() => CX(42742))).then((CX => {
        let {
          reportDataLoadFailure: nX
        } = CX;
        nX(XX, RX, fX, aX)
      }), (RX => {
        console.warn(`${nX} ${XX} didn't load, and the report couldn't be sent`, fX.error, RX)
      }))
    }
    const LX = [3e4, 12e4, 3e5];
    class cX {
      constructor(XX) {
        this.deps = XX, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((XX => {
          this.resolveSet = XX
        }))
      }
      provide(XX) {
        return this.loading ??= this.load(XX), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(XX) {
        const RX = AX(XX),
          CX = await async function(XX, RX) {
            let CX;
            try {
              CX = await XX()
            } catch (fX) {
              return {
                stage: "fetch",
                error: fX
              }
            }
            try {
              return RX(CX) ? null : {
                stage: "decode",
                error: null
              }
            } catch (fX) {
              return {
                stage: "decode",
                error: fX
              }
            }
          }((() => this.deps.fetch()), (RX => {
            const CX = XX.TfX(RX);
            return CX && this.resolveSet(RX), CX
          }));
        if (null !== CX) {
          if ("fetch" === CX.stage) {
            this.loading = null;
            const RX = LX[this.retries++];
            void 0 !== RX && this.deps.later((() => {
              this.provide(XX)
            }), RX)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(CX, RX))
        }
      }
    }
    let dX = null;

    function hX() {
      return dX ??= new cX({
        fetch: async () => oX(await (0, fX.H)(PX(), {
          priority: "low"
        })),
        onFailed: (XX, RX) => {
          iX("builtInAnimations", PX(), XX, RX)
        },
        later: (XX, RX) => {
          setTimeout(XX, RX)
        }
      }), dX
    }

    function PX() {
      return CX(45501)
    }
    var GX = CX(2471),
      NX = CX(1288),
      eX = CX(378),
      bX = CX(369),
      QX = CX(710),
      TX = CX(5536),
      uX = CX(42683),
      jX = CX(42712),
      SX = CX(42959),
      zX = (CX(42717), CX(37624)),
      WX = CX(42824),
      ZX = CX(42829),
      JX = CX(42836),
      pX = CX(42700),
      BX = CX(42979),
      VX = CX(42984),
      MX = CX(42725),
      UX = CX(42865),
      FX = CX(42893),
      xX = CX(42857),
      yX = CX(42906),
      kX = CX(42974),
      mX = CX(37628),
      vX = CX(37566),
      KX = CX(2467),
      qX = CX(37626);
    const lX = "[bloxd-previews]",
      YX = 0,
      DX = 1,
      IX = 2,
      wX = 3,
      HX = 1,
      sX = 2,
      OX = 3,
      gX = 0,
      EX = 1,
      tX = 2;

    function rX(XX) {
      const RX = XX,
        CX = (0, uX.N)(XX),
        fX = (0, uX.o)(XX);
      return null !== CX && null !== fX && "function" === typeof RX.jfX && "function" === typeof RX.SfX && "function" === typeof RX.zfX && "function" === typeof RX.uF ? RX : null
    }

    function XR() {
      return CX(45504)
    }
    async function RR(XX, RX, fX) {
      var aX;
      let nX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === XX && (0, MX.z)();
      const oX = await (0, MX.T)();
      if (null === oX || (0, uX.q)(oX) || (0, MX.e)()) return;
      const iX = "webgpu" === oX.backend;
      if (!iX && "lost" !== XX) return;
      const LX = iX && (0, bX.k)(oX.adapter, null !== fX && void 0 !== fX ? fX : null, "lost" === XX, nX),
        cX = null !== (aX = "lost" === XX ? (0, jX.m)((0, GX.P)() ? (0, uX.N)((0, GX.D)()) : null) : void 0) && void 0 !== aX ? aX : RX,
        dX = iX ? (0, uX.bb)(XX, void 0, (0, jX.e)(cX)) : (0, QX.q)() ? null : QX.f;
      if (null === dX) {
        (0, MX.o)();
        try {
          await async function(XX, RX, fX, aX, nX) {
            let {
              restoreLost: oX,
              adapterRemembered: iX
            } = nX;
            const LX = (0, GX.P)(),
              {
                flushCrashReports: cX,
                reportRenderReload: dX
              } = await Promise.resolve().then((() => CX(42742)));
            dX(XX.backend, aX, AX(LX ? (0, GX.D)() : null), {
              from: "home",
              cause: RX,
              restoreLost: oX,
              adapterRemembered: iX,
              ...CR(XX, RX, fX)
            }), await cX(FX.e)
          }(oX, XX, cX, null !== fX && void 0 !== fX ? fX : "start_failed" === XX ? 0 : 1, {
            restoreLost: nX,
            adapterRemembered: LX
          })
        } catch (PX) {
          console.warn(`${lX} ${oX.backend} failed at home (${XX}), and its report couldn't be sent`, PX)
        }(0, FX.j)()
      } else {
        var hX;
        const RX = CR(oX, XX, cX),
          fX = `${iX?"WebGPU":"WebGL"} failed at home (${XX}${void 0===RX.error?"":`: ${RX.error instanceof Error?RX.error.message:(0,vX.m)(RX.error)}`}) and ${dX}`;
        console.warn(`${lX} ${fX}: the previews stop`, null !== (hX = RX.error) && void 0 !== hX ? hX : ""), (0, MX.r)({
          why: fX,
          webgpu: iX
        });
        try {
          const {
            countRenderLost: fX
          } = await Promise.resolve().then((() => CX(42742)));
          fX(XX, RX.error, RX.context)
        } catch (NX) {
          console.warn(`${lX} ${oX.backend} failed at home (${XX}), and its count couldn't be sent`, NX)
        }
      }
    }

    function CR(XX, RX, CX) {
      let {
        adapter: fX
      } = XX;
      return {
        error: CX,
        context: {
          adapter: fX,
          boundAtMs: "start_failed" === RX ? null : (0, MX.O)(),
          indirectHangs: (0, MX.D)(),
          restoresSkipped: (0, MX.R)()
        }
      }
    }
    async function fR(XX) {
      if (!(0, GX.P)()) {
        await (null === XX || void 0 === XX ? void 0 : XX("renderer pick", {
          longStep: !0
        }));
        const RX = await (0, MX.T)();
        if (null === RX || (0, uX.q)(RX)) return null;
        const CX = await RX.load();
        if (await (null === XX || void 0 === XX ? void 0 : XX("renderer instantiation", {
            longStep: !0
          })), await (0, UX.e)(CX), !(0, GX.P)()) return null
      }
      return rX((0, GX.D)())
    }
    class aR {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.page = XX, this.host = RX, this.id = CX, this.canvas = fX, this.size = aX, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const AX = {
            ...nX.images,
            glbUrl: XX => {
              var RX;
              return null !== (RX = this.models.drawnUrl(XX)) && void 0 !== RX ? RX : nX.images.glbUrl(XX)
            }
          },
          oX = RX => XX.modelFile(RX);
        this.images = new SX.d(AX, (XX => {
          console.warn(`${lX} image ${XX.key.kind}:${XX.key.index}:${XX.key.word} failed`, XX.error)
        }), {
          fetchFile: oX,
          fetchImage: RX => XX.imageFile(RX)
        }), XX.startModels(), this.models = new WX.j(nX.files, ((RX, CX) => XX.buildModel(RX, CX)), (XX => {
          console.warn(`${lX} model file ${XX.file} (${XX.url}) failed`, XX.error)
        }), {
          fetchFile: oX,
          onWritten: (XX, RX) => {
            this.images.glbWritten(XX, RX)
          },
          onTaken: (XX, RX) => {
            this.images.glbTaken(XX, RX)
          }
        }), this.write = (XX, RX, CX) => {
          if (this.closed) return !0;
          if (XX === WX.c) {
            const XX = new DataView(CX.buffer, CX.byteOffset, JX.e),
              fX = XX.getUint32(0, !0),
              aX = XX.getUint32(JX.h, !0),
              nX = this.page.hostCall(tX, (() => this.host.WfX(this.id, fX, RX, CX.subarray(JX.e))));
            return this.outcomes.push([aX, nX]), !0
          }
          return XX === SX.c && (this.page.hostCall(void 0, (() => {
            this.host.ZfX(this.id, CX)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(XX, RX, CX) {
        if (this.closed) return;
        const [fX, aX] = (0, qX.c)(XX, RX, this.page.dpr(), CX);
        fX === this.size[0] && aX === this.size[1] || (this.size = [fX, aX], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, fX, aX)
        })))
      }
      setMob(XX, RX, CX, fX) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JfX(this.id, XX, RX, CX, fX))))
      }
      setPet(XX, RX, CX, fX) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.pfX(this.id, XX, RX, CX, fX))))
      }
      setPlayer(XX, RX, CX) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.BfX(this.id, XX, RX, CX))))
      }
      setCompanions(XX) {
        var RX;
        let {
          pet: CX,
          aura: fX
        } = XX;
        if (this.closed) return;
        const aX = null !== (RX = null === CX || void 0 === CX ? void 0 : CX.model) && void 0 !== RX ? RX : -1,
          nX = new Float64Array(CX ? [CX.scale, ...CX.offset, CX.yawOffset, CX.bobAmplitude, CX.bobHz] : []),
          AX = new Float64Array(fX ? [...fX.offset, ...fX.half] : []);
        this.page.hostCall(void 0, (() => {
          var XX, RX;
          this.host.VfX(this.id, aX, nX, null !== (XX = null === CX || void 0 === CX ? void 0 : CX.flyClip) && void 0 !== XX ? XX : "", null !== (RX = null === fX || void 0 === fX ? void 0 : fX.opts) && void 0 !== RX ? RX : "", AX)
        }))
      }
      setNametag(XX, RX, CX) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.MfX(this.id, XX, RX, CX)
        }))
      }
      setFigure(XX, RX, CX, fX) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.UfX(this.id, XX, RX, CX, fX))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const XX = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === XX || XX.length < 3 ? null : {
          alpha: XX[0],
          beta: XX[1],
          radius: XX[2]
        }
      }
      setOrbit(XX) {
        let {
          alpha: RX,
          beta: CX,
          radius: fX
        } = XX;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.FfX(this.id, RX, CX, fX)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((XX => {
          this.settled.push(XX)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, BX.i)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [XX, RX] of this.outcomes) {
          const CX = RX === gX ? [] : [RX === EX ? XX : (XX | WX.g) >>> 0];
          this.models.taken(XX, CX)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(XX) {
        let RX = !1;
        if (XX) {
          const XX = this.host.xfX(this.id);
          for (const RX of XX) this.models.request(RX);
          const CX = this.host.yfX(this.id);
          CX.length > 0 && this.images.onEvent(CX), RX = XX.length > 0 || CX.length > 0
        }
        const CX = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          fX = RX || CX > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = fX ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(XX) {
        this.page.hostCall(void 0, (() => {
          const RX = this.host.close(this.id);
          RX.length > 0 && this.images.onEvent(RX), this.page.isTrapped || XX.zfX(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const XX = this.settled;
        this.settled = [];
        for (const RX of XX) RX()
      }
    }
    class nR {
      constructor(XX) {
        this.deps = XX, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: XX => {
            this.modelsFailed(XX)
          },
          onWorkerLost: XX => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${lX} a model worker was lost: ${XX}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.VG = {
          setShaderPack: (XX, RX, CX, fX, aX) => (this.shaderPackArgs = [XX, RX, CX, fX, aX], this.handOverShaderPack(), !0)
        }, this.frame = XX => {
          this.frameId = null;
          const RX = this.host;
          if (null !== RX && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(XX)) try {
              this.drawFrame(RX, XX)
            } catch (CX) {
              if (!this.stopIfTrapped(CX) && (this.stop(), (0, uX.r)(CX))) return void this.deps.onRenderFailed("frames_refused", CX);
              console.warn(`${lX} the previews stopped: their frame threw`, CX)
            } else this.startFrames()
        }, XX.pack.onChange((() => {
          this.packChanged()
        })), XX.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const XX of this.previews.values()) XX.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var XX, RX;
        return null !== (XX = null === (RX = this.host) || void 0 === RX ? void 0 : RX.attached()) && void 0 !== XX && XX
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((XX, RX) => XX + RX), 0) / this.costs.length
      }
      async bindSession(XX, RX, CX) {
        const fX = this.binding,
          aX = this.sessionEnds;
        try {
          const nX = this.hostOf(XX);
          if (!nX.mfX()) {
            const RX = (0, yX.d)().sampleCount,
              AX = await CX(RX);
            if (this.sessionEnds !== aX) return this.keepRendererOfEndedSession(XX, nX, AX, RX, fX), RX;
            if (!nX.vfX(AX)) throw new Error("the page has a renderer already");
            (0, MX.v)(performance.now()), this.samples = RX, (0, kX.d)((0, uX.o)(XX))
          }
          if (!nX.attach(RX)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === fX && this.endBinding()
        }
      }
      keepRendererOfEndedSession(XX, RX, CX, fX, aX) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== aX) try {
          CX.free()
        } catch (nX) {
          console.warn(`${lX} an ended session's renderer didn't free`, nX)
        } else RX.vfX(CX) && ((0, MX.v)(performance.now()), this.samples = fX, (0, kX.d)(this.registryOf(XX)))
      }
      async beginSession() {
        var XX;
        let RX = () => {};
        const CX = new Promise((XX => {
          RX = XX
        }));
        this.binding = {
          done: CX,
          release: RX
        }, await (null === (XX = this.opening) || void 0 === XX ? void 0 : XX.catch((() => null)));
        const fX = this.pageCanvas;
        return this.pageCanvas = null, fX
      }
      endSession(XX) {
        var RX, CX;
        if (this.sessionEnds++, this.lastEndReturned = XX, this.endBinding(), XX) {
          try {
            var fX;
            null === (fX = this.host) || void 0 === fX || fX.detach()
          } catch (aX) {
            return void console.warn(`${lX} the session's core kept the page's renderer`, aX)
          }!0 === (null === (RX = this.host) || void 0 === RX ? void 0 : RX.attached()) && console.warn(`${lX} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (CX = this.host) || void 0 === CX ? void 0 : CX.mfX()) && (0, kX.d)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var XX;
        null === (XX = this.binding) || void 0 === XX || XX.release(), this.binding = null
      }
      async openPreview(XX, RX, CX, fX) {
        const aX = await this.renderingHost(),
          nX = this.module;
        if (null === aX || null === nX) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(aX), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(nX)
        }));
        const AX = this.nextId++,
          oX = this.deps.createCanvas(),
          [iX, LX] = (0, qX.c)(RX, CX, this.deps.dpr(), fX);
        oX.width = iX, oX.height = LX;
        if (!this.guarded((() => (nX.SfX(AX, oX), aX.open(AX, iX, LX, XX))))) throw this.hostCall(void 0, (() => {
          nX.zfX(AX)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const cX = new aR(this, aX, AX, oX, [iX, LX], this.deps);
        return this.previews.set(AX, cX), this.startFrames(), cX
      }
      prefetch(XX) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(XX) : Promise.resolve(this.module)).then((async RX => {
          null !== RX && (await (null === XX || void 0 === XX ? void 0 : XX("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(XX) {
        return this.prefetchedOr(XX, this.deps.fetchModel)
      }
      imageFile(XX) {
        return this.prefetchedOr(XX, fX.H)
      }
      prefetchedOr(XX, RX) {
        const CX = this.prefetchedFiles.get(XX);
        return void 0 === CX ? RX(XX) : CX.catch((() => RX(XX)))
      }
      async prefetchPlayerFiles() {
        const XX = this.deps.playerFile().then((XX => this.deps.files.url(XX))),
          RX = await Promise.all([XX, this.deps.images.lifeformAtlasUrl(BX.b)]).catch((() => null));
        if (null === RX) return;
        const [CX, fX] = RX, aX = (XX, RX) => {
          if (null === XX) return;
          const CX = RX(XX);
          this.prefetchedFiles.set(XX, CX), CX.catch((() => {
            this.prefetchedFiles.delete(XX)
          }))
        };
        aX(CX, (XX => this.modelFile(XX))), aX(fX, (XX => this.imageFile(XX)))
      }
      loadModule(XX) {
        return this.moduleLoad ??= this.deps.loadModule(XX).then((XX => (null === XX && (this.moduleLoad = null), XX)), (XX => {
          throw this.moduleLoad = null, XX
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((XX => {
          throw this.animationTable = null, XX
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((XX => (this.modelsFailed(XX), () => new Promise((() => {})))))
      }
      buildModel(XX, RX) {
        return this.startModels(), this.models.then((CX => CX(XX, RX))).then((XX => this.unavailable ? new Promise((() => {})) : XX))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(XX) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${lX} the model workers didn't start: models won't draw in the previews`, XX))
      }
      called(XX) {
        return 0 !== XX && this.logError(XX, 0), XX
      }
      closePreview(XX) {
        this.previews.delete(XX.id), null !== this.module && XX.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(XX) {
        if (null !== this.module && this.module !== XX) throw new Error("a second renderer module on one page");
        return this.module = XX, null === this.host && (this.host = this.guarded((() => new XX.jfX)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: XX
        } = this;
        null !== XX && this.outsideCall("the game's start or end", (() => {
          XX.KfX(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: XX,
          shaderPackArgs: RX
        } = this;
        null !== XX && null !== RX && this.outsideCall("the shader pack's hand-over", (() => {
          XX.QfX(...RX) || console.warn(`${lX} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(XX, RX) {
        try {
          this.hostCall(void 0, RX)
        } catch (CX) {
          this.stop(), console.warn(`${lX} the previews stopped: ${XX} threw`, CX)
        }
      }
      async loadAnimations(XX) {
        const RX = AX(null),
          CX = this.module;
        try {
          RX.wasm = null === CX ? RX.wasm : this.hostCall(RX.wasm, (() => CX.oh()))
        } catch {}
        let fX, aX;
        try {
          fX = await this.fetchAnimationTable()
        } catch (nX) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: nX
          }, RX)
        }
        if (!this.settleIfTrapped()) {
          try {
            aX = XX.lfX(fX)
          } catch (nX) {
            if (this.stopIfTrapped(nX)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: nX
            }, RX)
          }
          aX || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, RX)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const XX = this.host;
        return null !== XX && this.guarded((() => XX.mfX())) ? XX : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var XX;
        const RX = null !== (XX = this.module) && void 0 !== XX ? XX : await this.loadModule();
        if (null === RX) return null;
        const CX = this.hostOf(RX),
          fX = () => this.guarded((() => CX.mfX()));
        if (fX()) return CX;
        if (null !== (0, MX.K)() || (0, MX.e)()) return null;
        const aX = this.deps.createCanvas();
        aX.width = 1, aX.height = 1;
        const nX = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const AX = (0, yX.d)().sampleCount;
        let oX;
        try {
          oX = await (0, uX.z)(RX, "previewRenderer", aX, AX, mX.f, nX)
        } catch (iX) {
          throw iX instanceof pX.b ? this.stopForTrap(iX) : (0, uX.v)(iX) && await this.deps.onRenderFailed("start_failed", iX), iX
        }
        return this.guarded((() => CX.vfX(oX))) ? ((0, MX.v)(performance.now()), this.samples = AX, this.pageCanvas = aX, (0, kX.d)(this.registryOf(RX)), CX) : fX() ? CX : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(XX, RX) {
        for (const AX of this.previews.values()) AX.feed();
        if (this.stopped) return;
        this.module.uF(this.deps.heldLow());
        const CX = this.deps.now(),
          fX = XX.frame(RX);
        this.costs.push(this.deps.now() - CX), this.costs.length > 120 && this.costs.shift();
        const aX = 0 !== (256 & fX),
          nX = 255 & fX;
        for (const AX of this.previews.values()) {
          if (this.stopped) return;
          AX.collect(aX)
        }
        if (!this.stopped) {
          if (0 !== (512 & fX) && this.deps.onDrew(), aX) {
            const RX = XX.DfX();
            for (let XX = 0; XX + 1 < RX.length; XX += 2) RX[XX] === TX.L.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(RX[XX], RX[XX + 1])
          }
          if (nX !== HX) {
            if (nX === sX) return this.stop(), void this.deps.onFatal(XX.wfX(), XX.HfX());
            if (nX === OX) return this.stop(), void console.warn(`${lX} the previews stopped: the page's renderer went with its session`);
            (0, eX.e)(RX), this.startFrames()
          } else {
            const RX = XX.IfX();
            this.stop();
            const CX = RX[2] === TX.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(CX, void 0, RX[1], RX[2] === TX.Zc.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, MX.e)() && null === (0, MX.K)()
      }
      get isTrapped() {
        return null !== this.module && ((0, pX.i)(this.module) || "failed" === (0, GX.B)())
      }
      hostCall(XX, RX) {
        if (this.settleIfTrapped()) return XX;
        try {
          return RX()
        } catch (CX) {
          if (this.stopIfTrapped(CX)) return XX;
          throw CX
        }
      }
      guarded(XX) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return XX()
        } catch (RX) {
          throw this.stopIfTrapped(RX), RX
        }
      }
      registryOf(XX) {
        return {
          sfX: (RX, CX) => {
            this.hostCall(void 0, (() => {
              XX.sfX(RX, CX)
            }))
          },
          OfX: RX => {
            this.hostCall(void 0, (() => {
              XX.OfX(RX)
            }))
          },
          ...void 0 === XX.EfX ? {} : {
            EfX: (RX, CX) => {
              this.hostCall(void 0, (() => {
                var fX;
                null === (fX = XX.EfX) || void 0 === fX || fX.call(XX, RX, CX)
              }))
            }
          },
          ...void 0 === XX.tfX ? {} : {
            tfX: RX => {
              this.hostCall(void 0, (() => {
                var CX;
                null === (CX = XX.tfX) || void 0 === CX || CX.call(XX, RX)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, kX.d)(null)), !0)
      }
      stopIfTrapped(XX) {
        return !(null === this.module || !(0, pX.k)(this.module, XX)) && (this.stopForTrap(XX), !0)
      }
      stopForTrap(XX) {
        this.stop(), (0, kX.d)(null), (0, KX.f)("previews", XX)
      }
      stop() {
        this.stopped = !0;
        for (const XX of this.previews.values()) XX.abandon()
      }
      logError(XX, RX) {
        const CX = `${XX}:${RX}`;
        this.loggedErrors.has(CX) || (this.loggedErrors.add(CX), console.warn(`${lX} error ${XX} (detail ${RX})`))
      }
    }
    let AR = null;

    function oR() {
      return AR ??= new nR(function() {
        const XX = (0, ZX.v)(NX.clientSideServerUrls.staticUrl, {
          packUrl: XX => {
            var RX, CX;
            return null !== (RX = null === (CX = BX.f.current) || void 0 === CX ? void 0 : CX.modelUrl(XX)) && void 0 !== RX ? RX : null
          }
        });
        return {
          loadModule: fR,
          startModels: async XX => {
            const {
              pageModelPool: RX
            } = await CX.e(51).then((() => CX(55092))), {
              pool: fX
            } = RX(XX);
            return (XX, RX) => fX.build(XX, RX)
          },
          fetchAnimations: async () => oX(await (0, fX.H)(XR())),
          playerFile: async () => (await (0, ZX.r)()).PLAYER_FILE,
          onAnimationsFailed: (XX, RX) => {
            iX("previewAnimations", XR(), XX, RX)
          },
          provideBuiltInAnimationPack: XX => {
            hX().provide(XX)
          },
          openExtras: MX.E,
          files: XX,
          images: (0, BX.k)((0, SX.g)(XX.url), (() => BX.f.current)),
          pack: BX.f,
          game: VX.e,
          fetchModel: XX => (0, ZX.l)(XX),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: XX => requestAnimationFrame(XX),
          cancelFrame: XX => {
            cancelAnimationFrame(XX)
          },
          onRenderFailed: RR,
          onFatal: (XX, RX) => {
            console.error(`${lX} the previews stopped: renderer error ${XX} (detail ${RX})`)
          },
          onDeviceLost: () => {
            (0, MX.H)() === xX.c.webgpu && ((0, jX.h)((0, GX.P)() ? (0, uX.N)((0, GX.D)()) : null), bX.C.lost())
          },
          onDrew: () => {
            bX.C.drew(), (0, zX.s)()
          },
          frameDue: zX.w,
          heldLow: zX.u
        }
      }()), AR
    }
    var iR = CX(671),
      LR = CX(40226),
      cR = CX(4511);
    const dR = {
      wave: 0,
      clap: 1,
      point: 2,
      shrug: 3,
      cheer: 4,
      sit: 5,
      beeFly: 6,
      bow: 7,
      jesterDance: 8,
      shiver: 9,
      snowAngel: 10,
      mobIdle: 11,
      caveGolem: 12,
      magmaGolem: 13,
      frostWraith: 14,
      tikiTerror: 15,
      gunReady: 16,
      gunAimed: 17
    };
    var hR = CX(40789),
      PR = CX(40760),
      GR = CX(45510);
    class NR {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(XX, RX) {
        const CX = void 0 === XX ? null : (0, PR.g)(XX),
          fX = void 0 === RX ? null : (0, PR.f)(RX);
        return CX === this.pet && fX === this.aura || (this.pet = CX, this.aura = fX, this.companions = {
          pet: CX && eR(CX),
          aura: fX && bR(fX)
        }), this.companions
      }
    }

    function eR(XX) {
      var RX;
      const CX = GR.COSMETIC_MODEL_KEYS.get(XX.model);
      if (void 0 === CX) return console.warn(`[bloxd-previews] pet model ${XX.model} isn't a Player attachment model`), null;
      const {
        scale: fX,
        followOffset: aX,
        yawOffset: nX,
        bobAmplitude: AX,
        bobHz: oX,
        clips: iX
      } = XX;
      return {
        model: CX,
        scale: fX,
        offset: aX,
        yawOffset: nX,
        bobAmplitude: AX,
        bobHz: oX,
        flyClip: null !== (RX = null === iX || void 0 === iX ? void 0 : iX.fly) && void 0 !== RX ? RX : null
      }
    }

    function bR(XX) {
      const {
        opts: RX,
        half: CX
      } = (0, hR.e)(XX);
      return {
        opts: JSON.stringify(RX),
        offset: XX.offset,
        half: CX
      }
    }
    var QR = CX(35525),
      TR = CX(37726),
      uR = CX(43209);
    const jR = "[bloxd-previews]",
      SR = new Uint32Array(5);

    function zR(XX) {
      return iR.l.indexOf(XX)
    }
    const WR = new WeakSet;

    function ZR(XX) {
      const RX = (0, LR.e)(XX),
        CX = null === RX ? -1 : JR(RX);
      return -1 !== CX ? CX : (WR.has(XX) || (WR.add(XX), console.warn(`${jR} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function JR(XX) {
      var RX;
      return null !== (RX = dR[XX]) && void 0 !== RX ? RX : -1
    }

    function pR(XX, RX) {
      const {
        canvas: CX
      } = RX;
      CX.style.width = "100%", CX.style.height = "100%", CX.style.display = "block", XX.appendChild(CX)
    }

    function BR(XX) {
      const RX = XX.getBoundingClientRect();
      return [RX.width, RX.height]
    }
    class VR {
      constructor(XX, RX) {
        this.preview = XX, this.showView = RX
      }
      show(XX) {
        this.showView(this.preview, XX)
      }
      resize(XX, RX) {
        this.preview.resize(XX, RX)
      }
      close() {
        this.preview.close()
      }
    }
    class MR {
      constructor(XX) {
        this.preview = XX, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new NR, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, QR.d)(XX), this.dev = {
          canvas: () => XX.canvas,
          captureFrame: RX => (0, uR.e)((() => XX.isClosed ? null : XX.canvas), zX.e, RX),
          isolateHead: () => {
            console.warn(`${jR} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${jR} isolatePet: noa's character preview only`)
          }
        }, this.apply(), this.ready = XX.untilSettled().then((() => {
          if (XX.isStopped) throw new Error(`${jR} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(XX, RX) {
        this.cosmetics[XX] = RX, this.apply()
      }
      setNametag(XX) {
        var RX;
        if (this.nametag = XX, null === (RX = this.stopRasteringNametag) || void 0 === RX || RX.call(this), this.stopRasteringNametag = null, null === XX || void 0 === XX || !XX.name) return void this.preview.setNametag("", "null", "null");
        const CX = () => {
          this.preview.setNametag(XX.name, JSON.stringify(XX.nameColour), JSON.stringify(XX.ranks))
        };
        TR.m.untilLoadedFor(XX.name).then((() => {
          this.nametag !== XX || this.preview.isClosed || (CX(), this.stopRasteringNametag = (0, TR.i)(CX))
        }))
      }
      playEmote(XX) {
        null === XX || XX !== this.emote ? (this.emote = XX, this.apply()) : this.preview.replay()
      }
      untilDrawn(XX) {
        return this.preview.untilSettled()
      }
      setOrbit(XX) {
        let {
          yaw: RX,
          pitch: CX,
          radius: fX
        } = XX;
        const aX = this.preview.orbit;
        null !== aX && this.preview.setOrbit({
          alpha: RX,
          beta: CX,
          radius: null !== fX && void 0 !== fX ? fX : aX.radius
        })
      }
      resetCamera() {}
      resize(XX, RX) {
        this.preview.resize(XX, RX)
      }
      close() {
        var XX;
        null === (XX = this.stopRasteringNametag) || void 0 === XX || XX.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var XX;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), SR, null === (XX = this.emote) ? -1 : JR(XX));
        const RX = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        RX !== this.companions && (this.companions = RX, this.preview.setCompanions(RX))
      }
    }

    function UR(XX, RX) {
      let {
        mobType: CX,
        variation: fX,
        animation: aX
      } = RX;
      XX.setMob(zR(CX), null !== fX && void 0 !== fX ? fX : "", 1, ZR(aX))
    }

    function FR(XX, RX) {
      let {
        mobType: CX,
        variation: fX,
        metaInfo: aX,
        tamed: nX
      } = RX;
      XX.setPet(zR(CX), fX, aX, nX)
    }
    const xR = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class yR {
      constructor(XX, RX, CX, fX) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, XX(CX.width, fX[1], fX).then((XX => {
          if (this.closed) return void XX.close();
          const {
            style: CX
          } = XX.canvas;
          CX.position = "absolute", CX.top = "0", CX.visibility = "hidden", pR(RX, XX), this.preview = XX, this.apply()
        })).catch((XX => {
          console.error(`${jR} couldn't open a lineup figure`, XX)
        }))
      }
      update(XX, RX, CX, fX, aX) {
        this.figure = XX, this.shown = RX, this.order = CX, this.span = fX, this.lineup = aX, this.apply()
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.preview) || void 0 === XX || XX.close(), this.preview = null
      }
      apply() {
        var XX;
        const {
          preview: RX,
          figure: CX,
          lineup: fX
        } = this;
        if (null === RX || null === CX) return;
        if (this.given !== CX) {
          var aX;
          this.given = CX, this.loaded = !1;
          const XX = null === CX.iJ ? 0 : null !== (aX = (0, cR.e)(CX.iJ)) && void 0 !== aX ? aX : 0;
          RX.setFigure(function(XX) {
            return JSON.stringify(Object.fromEntries(XX.cosmetics))
          }(CX), XX, ZR(CX.animation), CX.size), RX.untilSettled().then((() => {
            this.given === CX && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: nX,
          width: AX
        } = this.span;
        RX.resize(AX, fX[1], fX);
        const {
          style: oX
        } = RX.canvas;
        oX.top = -(null !== (XX = CX.lift) && void 0 !== XX ? XX : 0) * fX[1] + "px", oX.left = `${nX}px`, oX.width = `${AX}px`, oX.zIndex = this.order, oX.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class kR {
      constructor(XX, RX) {
        this.open = RX, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = BR(XX), this.layer = document.createElement("div");
        const {
          style: CX
        } = this.layer;
        CX.position = "relative", CX.isolation = "isolate", CX.overflow = "hidden", CX.width = "100%", CX.height = "100%", CX.pointerEvents = "none", XX.appendChild(this.layer)
      }
      show(XX) {
        this.view = XX, this.place()
      }
      resize(XX, RX) {
        this.size = [XX, RX], this.place()
      }
      close() {
        for (const XX of this.figures) XX.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: XX,
          shown: RX
        } = this.view;
        for (const fX of this.figures.splice(XX.length)) fX.close();
        const {
          size: CX
        } = this;
        XX.forEach(((fX, aX) => {
          var nX;
          const AX = function(XX, RX, CX, fX) {
            let [aX, nX] = fX;
            const AX = (XX + .5) * aX / RX,
              oX = Math.min(Math.max(aX / RX, 2 * CX * nX), 2 * Math.max(AX, aX - AX));
            return {
              left: AX - oX / 2,
              width: oX
            }
          }(aX, XX.length, function(XX) {
            let {
              animation: RX,
              size: CX
            } = XX;
            const {
              aimed: fX,
              ready: aX
            } = xR;
            return (ZR(RX) === dR.gunAimed ? fX : aX) * CX
          }(fX), CX);
          this.figures[aX] ??= new yR(this.open, this.layer, AX, CX), this.figures[aX].update(fX, null !== (nX = RX[aX]) && void 0 !== nX && nX, function(XX, RX) {
            return String(Math.round(1e3 * XX) + RX)
          }(fX.size, aX), AX, CX)
        }))
      }
    }
    const mR = {
      player: DX,
      store: IX,
      showcase: wX
    };
    class vR {
      constructor(XX) {
        this.page = XX
      }
      async openMob(XX) {
        return new VR(await this.open(XX, YX), UR)
      }
      async openPet(XX) {
        return new VR(await this.open(XX, YX), FR)
      }
      openMobLineup(XX) {
        return new kR(XX, ((XX, RX, CX) => this.page.openPreview(YX, XX, RX, CX)))
      }
      async openCharacter(XX, RX) {
        return new MR(await this.open(XX, mR[RX]))
      }
      async open(XX, RX) {
        const [CX, fX] = BR(XX), aX = await this.page.openPreview(RX, CX, fX);
        return pR(XX, aX), aX
      }
    }
  },
  45501: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/builtInAnimations.anim.1876a593a8239b631bf1.gz"
  },
  45504: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/previewAnimations.dat.a9c06de838594e8096c6.gz"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);