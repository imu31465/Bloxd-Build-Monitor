export const id = 79;
export const ids = [79];
export const modules = {
  42538: (UU, uU, FU) => {
    function tU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function aU(UU) {
      const uU = UU.particles;
      return {
        opts: {
          texture: uU.texture,
          capacity: uU.capacity,
          minLifeTime: uU.minLifeTime,
          maxLifeTime: uU.maxLifeTime,
          minSize: uU.minSize,
          maxSize: uU.maxSize,
          minEmitPower: uU.minEmitPower,
          maxEmitPower: uU.maxEmitPower,
          emitRate: uU.emitRate,
          gravity: tU(uU.gravity),
          dir1: tU(uU.dir1),
          dir2: tU(uU.dir2),
          colorGradients: uU.colorGradients,
          blendMode: uU.blendMode
        },
        half: [uU.width / 2, uU.height / 2, uU.depth / 2]
      }
    }
    FU.d(uU, {
      b: () => aU
    })
  },
  42500: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      f: () => dU,
      j: () => NU,
      k: () => pU
    });
    var tU = FU(229);
    const aU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      gU = "PetRoot";
    let pU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nU = aU;
    new Map, new Map;

    function NU(UU) {
      var uU;
      return null !== (uU = (0, tU.b)(pU, UU)) && void 0 !== uU ? uU : null
    }

    function dU(UU) {
      var uU;
      return null !== (uU = (0, tU.b)(nU, UU)) && void 0 !== uU ? uU : null
    }
  },
  42011: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      f: () => gU
    });
    const tU = new WeakMap;

    function aU(UU, uU) {
      return tU.set(UU, uU), UU
    }

    function gU(UU) {
      var uU;
      return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : null
    }
  },
  44937: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      return new Promise((tU => {
        const aU = setTimeout((() => {
            gU(), tU(null)
          }), FU),
          gU = uU((() => {
            clearTimeout(aU);
            const uU = UU();
            tU(null === uU ? null : function(UU) {
              if (0 === UU.width || 0 === UU.height) return null;
              const uU = document.createElement("canvas");
              uU.width = UU.width, uU.height = UU.height;
              const FU = uU.getContext("2d");
              return FU ? (FU.drawImage(UU, 0, 0), uU) : null
            }(uU))
          }))
      }))
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  39100: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU
    });
    const tU = 4e5,
      aU = 2;

    function gU(UU, uU, FU) {
      let [gU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, uU], nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tU, NU = Math.min(Number.isFinite(FU) && FU > 0 ? FU : 1, aU);
      const dU = Math.max(0, gU, UU) * Math.max(0, pU, uU) * NU * NU;
      return dU > nU && (NU *= Math.sqrt(nU / dU)), [Math.max(1, Math.floor(Math.max(0, UU) * NU)), Math.max(1, Math.floor(Math.max(0, uU) * NU))]
    }
  },
  56196: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      WasmPreviewHost: () => ku,
      pageBuiltInAnimationPack: () => WU,
      pagePreviews: () => nu,
      previewModule: () => DU
    });
    var tU = FU(2869),
      aU = FU(726);
    const gU = "[bloxd-wasm-client]";

    function pU(UU) {
      const uU = {
        wasm: "unknown",
        client: String(aU.c)
      };
      try {
        var FU;
        uU.wasm = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.pW()) && void 0 !== FU ? FU : uU.wasm
      } catch {}
      return uU
    }
    async function nU(UU) {
      if (UU.length < 2 || 31 !== UU[0] || 139 !== UU[1]) return UU;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: uU
        } = await Promise.resolve().then((() => FU(4668)));
        return uU(UU)
      }
      const uU = new Blob([UU]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(uU).arrayBuffer())
    }

    function NU(UU, uU, tU, aU) {
      Promise.resolve().then((() => FU(39312))).then((FU => {
        let {
          reportDataLoadFailure: gU
        } = FU;
        gU(UU, uU, tU, aU)
      }), (uU => {
        console.warn(`${gU} ${UU} didn't load, and the report couldn't be sent`, tU.error, uU)
      }))
    }
    const dU = [3e4, 12e4, 3e5];
    class AU {
      constructor(UU) {
        this.deps = UU, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((UU => {
          this.resolveSet = UU
        }))
      }
      provide(UU) {
        return this.loading ??= this.load(UU), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(UU) {
        const uU = pU(UU),
          FU = await async function(UU, uU) {
            let FU;
            try {
              FU = await UU()
            } catch (tU) {
              return {
                stage: "fetch",
                error: tU
              }
            }
            try {
              return uU(FU) ? null : {
                stage: "decode",
                error: null
              }
            } catch (tU) {
              return {
                stage: "decode",
                error: tU
              }
            }
          }((() => this.deps.fetch()), (uU => {
            const FU = UU.vpU(uU);
            return FU && this.resolveSet(uU), FU
          }));
        if (null !== FU) {
          if ("fetch" === FU.stage) {
            this.loading = null;
            const uU = dU[this.retries++];
            void 0 !== uU && this.deps.later((() => {
              this.provide(UU)
            }), uU)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(FU, uU))
        }
      }
    }
    let oU = null;

    function WU() {
      return oU ??= new AU({
        fetch: async () => nU(await (0, tU.K)(KU(), {
          priority: "low"
        })),
        onFailed: (UU, uU) => {
          NU("builtInAnimations", KU(), UU, uU)
        },
        later: (UU, uU) => {
          setTimeout(UU, uU)
        }
      }), oU
    }

    function KU() {
      return FU(56204)
    }
    var xU = FU(2863),
      LU = FU(1437),
      eU = FU(364),
      bU = FU(359),
      qU = FU(755),
      CU = FU(6432),
      vU = FU(39254),
      iU = FU(39284),
      sU = FU(44599),
      GU = (FU(39350), FU(39097)),
      PU = FU(39417),
      hU = FU(39425),
      EU = FU(39433),
      yU = FU(39269),
      cU = FU(44615),
      zU = FU(44620),
      JU = FU(39249),
      SU = FU(44502),
      ZU = FU(44531),
      jU = FU(39453),
      QU = FU(44545),
      rU = FU(44607),
      IU = FU(39114),
      kU = FU(39028),
      BU = FU(2857),
      MU = FU(39100);
    const XU = "[bloxd-previews]",
      RU = 0,
      fU = 1,
      lU = 2,
      OU = 3,
      TU = 1,
      HU = 2,
      mU = 3,
      wU = 0,
      YU = 1,
      VU = 2;

    function DU(UU) {
      const uU = UU,
        FU = (0, vU.S)(UU),
        tU = (0, vU.n)(UU);
      return null !== FU && null !== tU && "function" === typeof uU.KpU && "function" === typeof uU.epU && "function" === typeof uU.CpU && "function" === typeof uU.Tm ? uU : null
    }

    function Uu() {
      return FU(56207)
    }
    async function uu(UU, uU, tU) {
      var aU;
      let gU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === UU && (0, JU.r)();
      const nU = await (0, JU.I)();
      if (null === nU || (0, vU.r)(nU) || (0, JU.b)()) return;
      const NU = "webgpu" === nU.backend;
      if (!NU && "lost" !== UU) return;
      const dU = NU && (0, bU.r)(nU.adapter, null !== tU && void 0 !== tU ? tU : null, "lost" === UU, gU),
        AU = null !== (aU = "lost" === UU ? (0, iU.i)((0, xU.Q)() ? (0, vU.S)((0, xU.C)()) : null) : void 0) && void 0 !== aU ? aU : uU,
        oU = NU ? (0, vU.$)(UU, void 0, (0, iU.d)(AU)) : (0, qU.q)() ? null : qU.c;
      if (null === oU) {
        (0, JU.m)();
        try {
          await async function(UU, uU, tU, aU, gU) {
            let {
              restoreLost: nU,
              adapterRemembered: NU
            } = gU;
            const dU = (0, xU.Q)(),
              {
                flushCrashReports: AU,
                reportRenderReload: oU
              } = await Promise.resolve().then((() => FU(39312)));
            oU(UU.backend, aU, pU(dU ? (0, xU.C)() : null), {
              from: "home",
              cause: uU,
              restoreLost: nU,
              adapterRemembered: NU,
              ...Fu(UU, uU, tU)
            }), await AU(ZU.c)
          }(nU, UU, AU, null !== tU && void 0 !== tU ? tU : "start_failed" === UU ? 0 : 1, {
            restoreLost: gU,
            adapterRemembered: dU
          })
        } catch (KU) {
          console.warn(`${XU} ${nU.backend} failed at home (${UU}), and its report couldn't be sent`, KU)
        }(0, ZU.h)()
      } else {
        var WU;
        const uU = Fu(nU, UU, AU),
          tU = `${NU?"WebGPU":"WebGL"} failed at home (${UU}${void 0===uU.error?"":`: ${uU.error instanceof Error?uU.error.message:(0,kU.m)(uU.error)}`}) and ${oU}`;
        console.warn(`${XU} ${tU}: the previews stop`, null !== (WU = uU.error) && void 0 !== WU ? WU : ""), (0, JU.n)({
          why: tU,
          webgpu: NU
        });
        try {
          const {
            countRenderLost: tU
          } = await Promise.resolve().then((() => FU(39312)));
          tU(UU, uU.error, uU.context)
        } catch (LU) {
          console.warn(`${XU} ${nU.backend} failed at home (${UU}), and its count couldn't be sent`, LU)
        }
      }
    }

    function Fu(UU, uU, FU) {
      let {
        adapter: tU
      } = UU;
      return {
        error: FU,
        context: {
          adapter: tU,
          boundAtMs: "start_failed" === uU ? null : (0, JU.E)(),
          indirectHangs: (0, JU.t)(),
          restoresSkipped: (0, JU.G)()
        }
      }
    }
    async function tu(UU) {
      if (!(0, xU.Q)()) {
        await (null === UU || void 0 === UU ? void 0 : UU("renderer pick", {
          longStep: !0
        }));
        const uU = await (0, JU.I)();
        if (null === uU || (0, vU.r)(uU)) return null;
        const FU = await uU.load();
        if (await (null === UU || void 0 === UU ? void 0 : UU("renderer instantiation", {
            longStep: !0
          })), await (0, SU.b)(FU), !(0, xU.Q)()) return null
      }
      return DU((0, xU.C)())
    }
    class au {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.page = UU, this.host = uU, this.id = FU, this.canvas = tU, this.size = aU, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const pU = {
            ...gU.images,
            glbUrl: UU => {
              var uU;
              return null !== (uU = this.models.drawnUrl(UU)) && void 0 !== uU ? uU : gU.images.glbUrl(UU)
            }
          },
          nU = uU => UU.modelFile(uU);
        this.images = new sU.h(pU, (UU => {
          console.warn(`${XU} image ${UU.key.kind}:${UU.key.index}:${UU.key.word} failed`, UU.error)
        }), {
          fetchFile: nU,
          fetchImage: uU => UU.imageFile(uU)
        }), UU.startModels(), this.models = new PU.f(gU.files, ((uU, FU) => UU.buildModel(uU, FU)), (UU => {
          console.warn(`${XU} model file ${UU.file} (${UU.url}) failed`, UU.error)
        }), {
          fetchFile: nU,
          onWritten: (UU, uU) => {
            this.images.glbWritten(UU, uU)
          },
          onTaken: (UU, uU) => {
            this.images.glbTaken(UU, uU)
          }
        }), this.write = (UU, uU, FU) => {
          if (this.closed) return !0;
          if (UU === PU.d) {
            const UU = new DataView(FU.buffer, FU.byteOffset, EU.e),
              tU = UU.getUint32(0, !0),
              aU = UU.getUint32(EU.g, !0),
              gU = this.page.hostCall(VU, (() => this.host.FNU(this.id, tU, uU, FU.subarray(EU.e))));
            return this.outcomes.push([aU, gU]), !0
          }
          return UU === sU.e && (this.page.hostCall(void 0, (() => {
            this.host.aNU(this.id, FU)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(UU, uU, FU, tU) {
        if (this.closed) return;
        const [aU, gU] = (0, MU.f)(UU, uU, this.page.dpr(), FU, tU);
        aU === this.size[0] && gU === this.size[1] || (this.size = [aU, gU], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, aU, gU)
        })))
      }
      setMob(UU, uU, FU, tU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.ANU(this.id, UU, uU, FU, tU))))
      }
      setPet(UU, uU, FU, tU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.KNU(this.id, UU, uU, FU, tU))))
      }
      setPlayer(UU, uU, FU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.nNU(this.id, UU, uU, FU))))
      }
      setCompanions(UU) {
        var uU;
        let {
          pet: FU,
          aura: tU
        } = UU;
        if (this.closed) return;
        const aU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.model) && void 0 !== uU ? uU : -1,
          gU = new Float64Array(FU ? [FU.scale, ...FU.offset, FU.yawOffset, FU.bobAmplitude, FU.bobHz] : []),
          pU = new Float64Array(tU ? [...tU.offset, ...tU.half] : []);
        this.page.hostCall(void 0, (() => {
          var UU, uU;
          this.host.pNU(this.id, aU, gU, null !== (UU = null === FU || void 0 === FU ? void 0 : FU.flyClip) && void 0 !== UU ? UU : "", null !== (uU = null === tU || void 0 === tU ? void 0 : tU.opts) && void 0 !== uU ? uU : "", pU)
        }))
      }
      setNametag(UU, uU, FU) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.oNU(this.id, UU, uU, FU)
        }))
      }
      setFigure(UU, uU, FU, tU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.NNU(this.id, UU, uU, FU, tU))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const UU = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === UU || UU.length < 3 ? null : {
          alpha: UU[0],
          beta: UU[1],
          radius: UU[2]
        }
      }
      setOrbit(UU) {
        let {
          alpha: uU,
          beta: FU,
          radius: tU
        } = UU;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.WNU(this.id, uU, FU, tU)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((UU => {
          this.settled.push(UU)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, cU.m)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [UU, uU] of this.outcomes) {
          const FU = uU === wU ? [] : [uU === YU ? UU : (UU | PU.e) >>> 0];
          this.models.taken(UU, FU)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(UU) {
        let uU = !1;
        if (UU) {
          const UU = this.host.eNU(this.id);
          for (const uU of UU) this.models.request(uU);
          const FU = this.host.LNU(this.id);
          FU.length > 0 && this.images.onEvent(FU), uU = UU.length > 0 || FU.length > 0
        }
        const FU = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          tU = uU || FU > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = tU ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(UU) {
        this.page.hostCall(void 0, (() => {
          const uU = this.host.close(this.id);
          uU.length > 0 && this.images.onEvent(uU), this.page.isTrapped || UU.CpU(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const UU = this.settled;
        this.settled = [];
        for (const uU of UU) uU()
      }
    }
    class gu {
      constructor(UU) {
        this.deps = UU, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: UU => {
            this.modelsFailed(UU)
          },
          onWorkerLost: UU => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${XU} a model worker was lost: ${UU}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.Zx = {
          setShaderPack: (UU, uU, FU, tU, aU) => (this.shaderPackArgs = [UU, uU, FU, tU, aU], this.handOverShaderPack(), !0)
        }, this.frame = UU => {
          this.frameId = null;
          const uU = this.host;
          if (null !== uU && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(UU)) try {
              this.drawFrame(uU, UU)
            } catch (FU) {
              if (!this.stopIfTrapped(FU) && (this.stop(), (0, vU.s)(FU))) return void this.deps.onRenderFailed("frames_refused", FU);
              console.warn(`${XU} the previews stopped: their frame threw`, FU)
            } else this.startFrames()
        }, UU.pack.onChange((() => {
          this.packChanged()
        })), UU.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const UU of this.previews.values()) UU.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var UU, uU;
        return null !== (UU = null === (uU = this.host) || void 0 === uU ? void 0 : uU.attached()) && void 0 !== UU && UU
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((UU, uU) => UU + uU), 0) / this.costs.length
      }
      async bindSession(UU, uU, FU) {
        const tU = this.binding,
          aU = this.sessionEnds;
        try {
          const gU = this.hostOf(UU);
          if (!gU.tNU()) {
            const uU = (0, QU.e)().sampleCount,
              pU = await FU(uU);
            if (this.sessionEnds !== aU) return this.keepRendererOfEndedSession(UU, gU, pU, uU, tU), uU;
            if (!gU.knU(pU)) throw new Error("the page has a renderer already");
            (0, JU.q)(performance.now()), this.samples = uU, (0, rU.e)((0, vU.n)(UU))
          }
          if (!gU.attach(uU)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === tU && this.endBinding()
        }
      }
      keepRendererOfEndedSession(UU, uU, FU, tU, aU) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== aU) try {
          FU.free()
        } catch (gU) {
          console.warn(`${XU} an ended session's renderer didn't free`, gU)
        } else uU.knU(FU) && ((0, JU.q)(performance.now()), this.samples = tU, (0, rU.e)(this.registryOf(UU)))
      }
      async beginSession() {
        var UU;
        let uU = () => {};
        const FU = new Promise((UU => {
          uU = UU
        }));
        this.binding = {
          done: FU,
          release: uU
        }, await (null === (UU = this.opening) || void 0 === UU ? void 0 : UU.catch((() => null)));
        const tU = this.pageCanvas;
        return this.pageCanvas = null, tU
      }
      endSession(UU) {
        var uU, FU;
        if (this.sessionEnds++, this.lastEndReturned = UU, this.endBinding(), UU) {
          try {
            var tU;
            null === (tU = this.host) || void 0 === tU || tU.detach()
          } catch (aU) {
            return void console.warn(`${XU} the session's core kept the page's renderer`, aU)
          }!0 === (null === (uU = this.host) || void 0 === uU ? void 0 : uU.attached()) && console.warn(`${XU} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (FU = this.host) || void 0 === FU ? void 0 : FU.tNU()) && (0, rU.e)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var UU;
        null === (UU = this.binding) || void 0 === UU || UU.release(), this.binding = null
      }
      async openPreview(UU, uU, FU, tU) {
        const aU = await this.renderingHost(),
          gU = this.module;
        if (null === aU || null === gU) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(aU), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(gU)
        }));
        const pU = this.nextId++,
          nU = this.deps.createCanvas(),
          [NU, dU] = (0, MU.f)(uU, FU, this.deps.dpr(), tU);
        nU.width = NU, nU.height = dU;
        if (!this.guarded((() => (gU.epU(pU, nU), aU.open(pU, NU, dU, UU))))) throw this.hostCall(void 0, (() => {
          gU.CpU(pU)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const AU = new au(this, aU, pU, nU, [NU, dU], this.deps);
        return this.previews.set(pU, AU), this.startFrames(), AU
      }
      prefetch(UU) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(UU) : Promise.resolve(this.module)).then((async uU => {
          null !== uU && (await (null === UU || void 0 === UU ? void 0 : UU("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(UU) {
        return this.prefetchedOr(UU, this.deps.fetchModel)
      }
      imageFile(UU) {
        return this.prefetchedOr(UU, tU.K)
      }
      prefetchedOr(UU, uU) {
        const FU = this.prefetchedFiles.get(UU);
        return void 0 === FU ? uU(UU) : FU.catch((() => uU(UU)))
      }
      async prefetchPlayerFiles() {
        const UU = this.deps.playerFile().then((UU => this.deps.files.url(UU))),
          uU = await Promise.all([UU, this.deps.images.lifeformAtlasUrl(cU.e)]).catch((() => null));
        if (null === uU) return;
        const [FU, tU] = uU, aU = (UU, uU) => {
          if (null === UU) return;
          const FU = uU(UU);
          this.prefetchedFiles.set(UU, FU), FU.catch((() => {
            this.prefetchedFiles.delete(UU)
          }))
        };
        aU(FU, (UU => this.modelFile(UU))), aU(tU, (UU => this.imageFile(UU)))
      }
      loadModule(UU) {
        return this.moduleLoad ??= this.deps.loadModule(UU).then((UU => (null === UU && (this.moduleLoad = null), UU)), (UU => {
          throw this.moduleLoad = null, UU
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((UU => {
          throw this.animationTable = null, UU
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((UU => (this.modelsFailed(UU), () => new Promise((() => {})))))
      }
      buildModel(UU, uU) {
        return this.startModels(), this.models.then((FU => FU(UU, uU))).then((UU => this.unavailable ? new Promise((() => {})) : UU))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(UU) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${XU} the model workers didn't start: models won't draw in the previews`, UU))
      }
      called(UU) {
        return 0 !== UU && this.logError(UU, 0), UU
      }
      closePreview(UU) {
        this.previews.delete(UU.id), null !== this.module && UU.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(UU) {
        if (null !== this.module && this.module !== UU) throw new Error("a second renderer module on one page");
        return this.module = UU, null === this.host && (this.host = this.guarded((() => new UU.KpU)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: UU
        } = this;
        null !== UU && this.outsideCall("the game's start or end", (() => {
          UU.dNU(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: UU,
          shaderPackArgs: uU
        } = this;
        null !== UU && null !== uU && this.outsideCall("the shader pack's hand-over", (() => {
          UU.BnU(...uU) || console.warn(`${XU} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(UU, uU) {
        try {
          this.hostCall(void 0, uU)
        } catch (FU) {
          this.stop(), console.warn(`${XU} the previews stopped: ${UU} threw`, FU)
        }
      }
      async loadAnimations(UU) {
        const uU = pU(null),
          FU = this.module;
        try {
          uU.wasm = null === FU ? uU.wasm : this.hostCall(uU.wasm, (() => FU.pW()))
        } catch {}
        let tU, aU;
        try {
          tU = await this.fetchAnimationTable()
        } catch (gU) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: gU
          }, uU)
        }
        if (!this.settleIfTrapped()) {
          try {
            aU = UU.gNU(tU)
          } catch (gU) {
            if (this.stopIfTrapped(gU)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: gU
            }, uU)
          }
          aU || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, uU)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const UU = this.host;
        return null !== UU && this.guarded((() => UU.tNU())) ? UU : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var UU;
        const uU = null !== (UU = this.module) && void 0 !== UU ? UU : await this.loadModule();
        if (null === uU) return null;
        const FU = this.hostOf(uU),
          tU = () => this.guarded((() => FU.tNU()));
        if (tU()) return FU;
        if (null !== (0, JU.A)() || (0, JU.b)()) return null;
        const aU = this.deps.createCanvas();
        aU.width = 1, aU.height = 1;
        const gU = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const pU = (0, QU.e)().sampleCount;
        let nU;
        try {
          nU = await (0, vU.A)(uU, "previewRenderer", aU, pU, IU.b, gU)
        } catch (NU) {
          throw NU instanceof yU.b ? this.stopForTrap(NU) : (0, vU.w)(NU) && await this.deps.onRenderFailed("start_failed", NU), NU
        }
        return this.guarded((() => FU.knU(nU))) ? ((0, JU.q)(performance.now()), this.samples = pU, this.pageCanvas = aU, (0, rU.e)(this.registryOf(uU)), FU) : tU() ? FU : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(UU, uU) {
        for (const pU of this.previews.values()) pU.feed();
        if (this.stopped) return;
        this.module.Tm(this.deps.heldLow());
        const FU = this.deps.now(),
          tU = UU.frame(uU);
        this.costs.push(this.deps.now() - FU), this.costs.length > 120 && this.costs.shift();
        const aU = 0 !== (256 & tU),
          gU = 255 & tU;
        for (const pU of this.previews.values()) {
          if (this.stopped) return;
          pU.collect(aU)
        }
        if (!this.stopped) {
          if (0 !== (512 & tU) && this.deps.onDrew(), aU) {
            const uU = UU.xNU();
            for (let UU = 0; UU + 1 < uU.length; UU += 2) uU[UU] === CU.J.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(uU[UU], uU[UU + 1])
          }
          if (gU !== TU) {
            if (gU === HU) return this.stop(), void this.deps.onFatal(UU.DnU(), UU.UNU());
            if (gU === mU) return this.stop(), void console.warn(`${XU} the previews stopped: the page's renderer went with its session`);
            (0, eU.b)(uU), this.startFrames()
          } else {
            const uU = UU.uNU();
            this.stop();
            const FU = uU[2] === CU._c.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(FU, void 0, uU[1], uU[2] === CU._c.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, JU.b)() && null === (0, JU.A)()
      }
      get isTrapped() {
        return null !== this.module && ((0, yU.g)(this.module) || "failed" === (0, xU.A)())
      }
      hostCall(UU, uU) {
        if (this.settleIfTrapped()) return UU;
        try {
          return uU()
        } catch (FU) {
          if (this.stopIfTrapped(FU)) return UU;
          throw FU
        }
      }
      guarded(UU) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return UU()
        } catch (uU) {
          throw this.stopIfTrapped(uU), uU
        }
      }
      registryOf(UU) {
        return {
          LpU: (uU, FU) => {
            this.hostCall(void 0, (() => {
              UU.LpU(uU, FU)
            }))
          },
          qpU: uU => {
            this.hostCall(void 0, (() => {
              UU.qpU(uU)
            }))
          },
          ...void 0 === UU.bpU ? {} : {
            bpU: (uU, FU) => {
              this.hostCall(void 0, (() => {
                var tU;
                null === (tU = UU.bpU) || void 0 === tU || tU.call(UU, uU, FU)
              }))
            }
          },
          ...void 0 === UU.xpU ? {} : {
            xpU: uU => {
              this.hostCall(void 0, (() => {
                var FU;
                null === (FU = UU.xpU) || void 0 === FU || FU.call(UU, uU)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, rU.e)(null)), !0)
      }
      stopIfTrapped(UU) {
        return !(null === this.module || !(0, yU.j)(this.module, UU)) && (this.stopForTrap(UU), !0)
      }
      stopForTrap(UU) {
        this.stop(), (0, rU.e)(null), (0, BU.f)("previews", UU)
      }
      stop() {
        this.stopped = !0;
        for (const UU of this.previews.values()) UU.abandon()
      }
      logError(UU, uU) {
        const FU = `${UU}:${uU}`;
        this.loggedErrors.has(FU) || (this.loggedErrors.add(FU), console.warn(`${XU} error ${UU} (detail ${uU})`))
      }
    }
    let pu = null;

    function nu() {
      return pu ??= new gu(function() {
        const UU = (0, hU.t)(LU.clientSideServerUrls.staticUrl, {
          packUrl: UU => {
            var uU, FU;
            return null !== (uU = null === (FU = cU.i.current) || void 0 === FU ? void 0 : FU.modelUrl(UU)) && void 0 !== uU ? uU : null
          }
        });
        return {
          loadModule: tu,
          startModels: async UU => {
            const {
              pageModelPool: uU
            } = await FU.e(56).then((() => FU(57712))), {
              pool: tU
            } = uU(UU);
            return (UU, uU) => tU.build(UU, uU)
          },
          fetchAnimations: async () => nU(await (0, tU.K)(Uu())),
          playerFile: async () => (await (0, hU.p)()).PLAYER_FILE,
          onAnimationsFailed: (UU, uU) => {
            NU("previewAnimations", Uu(), UU, uU)
          },
          provideBuiltInAnimationPack: UU => {
            WU().provide(UU)
          },
          openExtras: JU.v,
          files: UU,
          images: (0, cU.p)((0, sU.p)(UU.url), (() => cU.i.current)),
          pack: cU.i,
          game: zU.e,
          fetchModel: UU => (0, hU.k)(UU),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: UU => requestAnimationFrame(UU),
          cancelFrame: UU => {
            cancelAnimationFrame(UU)
          },
          onRenderFailed: uu,
          onFatal: (UU, uU) => {
            console.error(`${XU} the previews stopped: renderer error ${UU} (detail ${uU})`)
          },
          onDeviceLost: () => {
            (0, JU.z)() === jU.c.webgpu && ((0, iU.e)((0, xU.Q)() ? (0, vU.S)((0, xU.C)()) : null), bU.J.lost())
          },
          onDrew: () => {
            bU.J.drew(), (0, GU.j)()
          },
          frameDue: GU.p,
          heldLow: GU.m
        }
      }()), pu
    }
    var Nu = FU(708),
      du = FU(42011),
      Au = FU(5294);
    const ou = {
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
    var Wu = FU(42538),
      Ku = FU(42500),
      xu = FU(45623);
    class Lu {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(UU, uU) {
        const FU = void 0 === UU ? null : (0, Ku.j)(UU),
          tU = void 0 === uU ? null : (0, Ku.f)(uU);
        return FU === this.pet && tU === this.aura || (this.pet = FU, this.aura = tU, this.companions = {
          pet: FU && eu(FU),
          aura: tU && bu(tU)
        }), this.companions
      }
    }

    function eu(UU) {
      var uU;
      const FU = xu.COSMETIC_MODEL_KEYS.get(UU.model);
      if (void 0 === FU) return console.warn(`[bloxd-previews] pet model ${UU.model} isn't a Player attachment model`), null;
      const {
        scale: tU,
        followOffset: aU,
        yawOffset: gU,
        bobAmplitude: pU,
        bobHz: nU,
        clips: NU
      } = UU;
      return {
        model: FU,
        scale: tU,
        offset: aU,
        yawOffset: gU,
        bobAmplitude: pU,
        bobHz: nU,
        flyClip: null !== (uU = null === NU || void 0 === NU ? void 0 : NU.fly) && void 0 !== uU ? uU : null
      }
    }

    function bu(UU) {
      const {
        opts: uU,
        half: FU
      } = (0, Wu.b)(UU);
      return {
        opts: JSON.stringify(uU),
        offset: UU.offset,
        half: FU
      }
    }
    var qu = FU(4445),
      Cu = FU(39200),
      vu = FU(44937);
    const iu = "[bloxd-previews]",
      su = new Uint32Array(5);

    function Gu(UU) {
      return Nu.n.indexOf(UU)
    }
    const Pu = new WeakSet;

    function hu(UU) {
      const uU = (0, du.f)(UU),
        FU = null === uU ? -1 : Eu(uU);
      return -1 !== FU ? FU : (Pu.has(UU) || (Pu.add(UU), console.warn(`${iu} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Eu(UU) {
      var uU;
      return null !== (uU = ou[UU]) && void 0 !== uU ? uU : -1
    }

    function yu(UU, uU) {
      const {
        canvas: FU
      } = uU;
      FU.style.width = "100%", FU.style.height = "100%", FU.style.display = "block", UU.appendChild(FU)
    }

    function cu(UU) {
      const uU = UU.getBoundingClientRect();
      return [uU.width, uU.height]
    }
    class zu {
      constructor(UU, uU) {
        this.preview = UU, this.showView = uU
      }
      show(UU) {
        this.showView(this.preview, UU)
      }
      resize(UU, uU) {
        this.preview.resize(UU, uU)
      }
      close() {
        this.preview.close()
      }
    }
    class Ju {
      constructor(UU) {
        this.preview = UU, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new Lu, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, qu.f)(UU), this.dev = {
          canvas: () => UU.canvas,
          captureFrame: uU => (0, vu.e)((() => UU.isClosed ? null : UU.canvas), GU.d, uU),
          isolateHead: () => {
            console.warn(`${iu} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${iu} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${iu} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = UU.untilSettled().then((() => {
          if (UU.isStopped) throw new Error(`${iu} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(UU, uU) {
        this.cosmetics[UU] = uU, this.apply()
      }
      setNametag(UU) {
        var uU;
        if (this.nametag = UU, null === (uU = this.stopRasteringNametag) || void 0 === uU || uU.call(this), this.stopRasteringNametag = null, null === UU || void 0 === UU || !UU.name) return void this.preview.setNametag("", "null", "null");
        const FU = () => {
          this.preview.setNametag(UU.name, JSON.stringify(UU.nameColour), JSON.stringify(UU.ranks))
        };
        Cu.j.untilLoadedFor(UU.name).then((() => {
          this.nametag !== UU || this.preview.isClosed || (FU(), this.stopRasteringNametag = (0, Cu.f)(FU))
        }))
      }
      playEmote(UU) {
        null === UU || UU !== this.emote ? (this.emote = UU, this.apply()) : this.preview.replay()
      }
      untilDrawn(UU) {
        return this.preview.untilSettled()
      }
      setOrbit(UU) {
        let {
          yaw: uU,
          pitch: FU,
          radius: tU
        } = UU;
        const aU = this.preview.orbit;
        null !== aU && this.preview.setOrbit({
          alpha: uU,
          beta: FU,
          radius: null !== tU && void 0 !== tU ? tU : aU.radius
        })
      }
      resetCamera() {}
      resize(UU, uU, FU) {
        this.preview.resize(UU, uU, void 0, FU)
      }
      close() {
        var UU;
        null === (UU = this.stopRasteringNametag) || void 0 === UU || UU.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var UU;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), su, null === (UU = this.emote) ? -1 : Eu(UU));
        const uU = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        uU !== this.companions && (this.companions = uU, this.preview.setCompanions(uU))
      }
    }

    function Su(UU, uU) {
      let {
        mobType: FU,
        variation: tU,
        animation: aU
      } = uU;
      UU.setMob(Gu(FU), null !== tU && void 0 !== tU ? tU : "", 1, hu(aU))
    }

    function Zu(UU, uU) {
      let {
        mobType: FU,
        variation: tU,
        metaInfo: aU,
        tamed: gU
      } = uU;
      UU.setPet(Gu(FU), tU, aU, gU)
    }
    const ju = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Qu {
      constructor(UU, uU, FU, tU) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, UU(FU.width, tU[1], tU).then((UU => {
          if (this.closed) return void UU.close();
          const {
            style: FU
          } = UU.canvas;
          FU.position = "absolute", FU.top = "0", FU.visibility = "hidden", yu(uU, UU), this.preview = UU, this.apply()
        })).catch((UU => {
          console.error(`${iu} couldn't open a lineup figure`, UU)
        }))
      }
      update(UU, uU, FU, tU, aU) {
        this.figure = UU, this.shown = uU, this.order = FU, this.span = tU, this.lineup = aU, this.apply()
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.preview) || void 0 === UU || UU.close(), this.preview = null
      }
      apply() {
        var UU;
        const {
          preview: uU,
          figure: FU,
          lineup: tU
        } = this;
        if (null === uU || null === FU) return;
        if (this.given !== FU) {
          var aU;
          this.given = FU, this.loaded = !1;
          const UU = null === FU.Fy ? 0 : null !== (aU = (0, Au.c)(FU.Fy)) && void 0 !== aU ? aU : 0;
          uU.setFigure(function(UU) {
            return JSON.stringify(Object.fromEntries(UU.cosmetics))
          }(FU), UU, hu(FU.animation), FU.size), uU.untilSettled().then((() => {
            this.given === FU && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: gU,
          width: pU
        } = this.span;
        uU.resize(pU, tU[1], tU);
        const {
          style: nU
        } = uU.canvas;
        nU.top = -(null !== (UU = FU.lift) && void 0 !== UU ? UU : 0) * tU[1] + "px", nU.left = `${gU}px`, nU.width = `${pU}px`, nU.zIndex = this.order, nU.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class ru {
      constructor(UU, uU) {
        this.open = uU, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = cu(UU), this.layer = document.createElement("div");
        const {
          style: FU
        } = this.layer;
        FU.position = "relative", FU.isolation = "isolate", FU.overflow = "hidden", FU.width = "100%", FU.height = "100%", FU.pointerEvents = "none", UU.appendChild(this.layer)
      }
      show(UU) {
        this.view = UU, this.place()
      }
      resize(UU, uU) {
        this.size = [UU, uU], this.place()
      }
      close() {
        for (const UU of this.figures) UU.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: UU,
          shown: uU
        } = this.view;
        for (const tU of this.figures.splice(UU.length)) tU.close();
        const {
          size: FU
        } = this;
        UU.forEach(((tU, aU) => {
          var gU;
          const pU = function(UU, uU, FU, tU) {
            let [aU, gU] = tU;
            const pU = (UU + .5) * aU / uU,
              nU = Math.min(Math.max(aU / uU, 2 * FU * gU), 2 * Math.max(pU, aU - pU));
            return {
              left: pU - nU / 2,
              width: nU
            }
          }(aU, UU.length, function(UU) {
            let {
              animation: uU,
              size: FU
            } = UU;
            const {
              aimed: tU,
              ready: aU
            } = ju;
            return (hu(uU) === ou.gunAimed ? tU : aU) * FU
          }(tU), FU);
          this.figures[aU] ??= new Qu(this.open, this.layer, pU, FU), this.figures[aU].update(tU, null !== (gU = uU[aU]) && void 0 !== gU && gU, function(UU, uU) {
            return String(Math.round(1e3 * UU) + uU)
          }(tU.size, aU), pU, FU)
        }))
      }
    }
    const Iu = {
      player: fU,
      store: lU,
      showcase: OU
    };
    class ku {
      constructor(UU) {
        this.page = UU
      }
      async openMob(UU) {
        return new zu(await this.open(UU, RU), Su)
      }
      async openPet(UU) {
        return new zu(await this.open(UU, RU), Zu)
      }
      openMobLineup(UU) {
        return new ru(UU, ((UU, uU, FU) => this.page.openPreview(RU, UU, uU, FU)))
      }
      async openCharacter(UU, uU) {
        return new Ju(await this.open(UU, Iu[uU]))
      }
      async open(UU, uU) {
        const [FU, tU] = cu(UU), aU = await this.page.openPreview(uU, FU, tU);
        return yu(UU, aU), aU
      }
    }
  },
  56204: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/builtInAnimations.anim.a54a5a80da30384f359b.gz"
  },
  56207: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/previewAnimations.dat.58e635794ca8c841f28b.gz"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);