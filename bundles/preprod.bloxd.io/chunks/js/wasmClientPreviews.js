export const id = 76;
export const ids = [76];
export const modules = {
  42123: (VV, XV, PV) => {
    function tV(VV) {
      return void 0 === VV ? void 0 : [VV[0], VV[1], VV[2]]
    }

    function pV(VV) {
      const XV = VV.particles;
      return {
        opts: {
          texture: XV.texture,
          yc: XV.yc,
          minLifeTime: XV.minLifeTime,
          maxLifeTime: XV.maxLifeTime,
          minSize: XV.minSize,
          maxSize: XV.maxSize,
          minEmitPower: XV.minEmitPower,
          maxEmitPower: XV.maxEmitPower,
          emitRate: XV.emitRate,
          gravity: tV(XV.gravity),
          dir1: tV(XV.dir1),
          dir2: tV(XV.dir2),
          colorGradients: XV.colorGradients,
          blendMode: XV.blendMode
        },
        half: [XV.width / 2, XV.height / 2, XV.depth / 2]
      }
    }
    PV.d(XV, {
      c: () => pV
    })
  },
  42082: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => jV,
      i: () => gV,
      j: () => IV
    });
    var tV = PV(230);
    const pV = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      fV = "PetRoot";
    let IV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      SV = pV;
    new Map, new Map;

    function gV(VV) {
      var XV;
      return null !== (XV = (0, tV.b)(IV, VV)) && void 0 !== XV ? XV : null
    }

    function jV(VV) {
      var XV;
      return null !== (XV = (0, tV.b)(SV, VV)) && void 0 !== XV ? XV : null
    }
  },
  41637: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    const tV = new WeakMap;

    function pV(VV, XV) {
      return tV.set(VV, XV), VV
    }

    function fV(VV) {
      var XV;
      return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
    }
  },
  44283: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      return new Promise((tV => {
        const pV = setTimeout((() => {
            fV(), tV(null)
          }), PV),
          fV = XV((() => {
            clearTimeout(pV);
            const XV = VV();
            tV(null === XV ? null : function(VV) {
              if (0 === VV.width || 0 === VV.height) return null;
              const XV = document.createElement("canvas");
              XV.width = VV.width, XV.height = VV.height;
              const PV = XV.getContext("2d");
              return PV ? (PV.drawImage(VV, 0, 0), XV) : null
            }(XV))
          }))
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  38769: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      e: () => fV
    });
    const tV = 4e5,
      pV = 2;

    function fV(VV, XV, PV) {
      let [fV, IV] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [VV, XV], SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tV, gV = Math.min(Number.isFinite(PV) && PV > 0 ? PV : 1, pV);
      const jV = Math.max(0, fV, VV) * Math.max(0, IV, XV) * gV * gV;
      return jV > SV && (gV *= Math.sqrt(SV / jV)), [Math.max(1, Math.floor(Math.max(0, VV) * gV)), Math.max(1, Math.floor(Math.max(0, XV) * gV))]
    }
  },
  55076: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      WasmPreviewHost: () => BX,
      pageBuiltInAnimationPack: () => bV,
      pagePreviews: () => SX,
      previewModule: () => mV
    });
    var tV = PV(2741),
      pV = PV(676);
    const fV = "[bloxd-wasm-client]";

    function IV(VV) {
      const XV = {
        wasm: "unknown",
        client: String(pV.c)
      };
      try {
        var PV;
        XV.wasm = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.Rc()) && void 0 !== PV ? PV : XV.wasm
      } catch {}
      return XV
    }
    async function SV(VV) {
      if (VV.length < 2 || 31 !== VV[0] || 139 !== VV[1]) return VV;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: XV
        } = await Promise.resolve().then((() => PV(4467)));
        return XV(VV)
      }
      const XV = new Blob([VV]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(XV).arrayBuffer())
    }

    function gV(VV, XV, tV, pV) {
      Promise.resolve().then((() => PV(38995))).then((PV => {
        let {
          reportDataLoadFailure: fV
        } = PV;
        fV(VV, XV, tV, pV)
      }), (XV => {
        console.warn(`${fV} ${VV} didn't load, and the report couldn't be sent`, tV.error, XV)
      }))
    }
    const jV = [3e4, 12e4, 3e5];
    class ZV {
      constructor(VV) {
        this.deps = VV, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((VV => {
          this.resolveSet = VV
        }))
      }
      provide(VV) {
        return this.loading ??= this.load(VV), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(VV) {
        const XV = IV(VV),
          PV = await async function(VV, XV) {
            let PV;
            try {
              PV = await VV()
            } catch (tV) {
              return {
                stage: "fetch",
                error: tV
              }
            }
            try {
              return XV(PV) ? null : {
                stage: "decode",
                error: null
              }
            } catch (tV) {
              return {
                stage: "decode",
                error: tV
              }
            }
          }((() => this.deps.fetch()), (XV => {
            const PV = VV.ifV(XV);
            return PV && this.resolveSet(XV), PV
          }));
        if (null !== PV) {
          if ("fetch" === PV.stage) {
            this.loading = null;
            const XV = jV[this.retries++];
            void 0 !== XV && this.deps.later((() => {
              this.provide(VV)
            }), XV)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(PV, XV))
        }
      }
    }
    let cV = null;

    function bV() {
      return cV ??= new ZV({
        fetch: async () => SV(await (0, tV.z)(kV(), {
          priority: "low"
        })),
        onFailed: (VV, XV) => {
          gV("builtInAnimations", kV(), VV, XV)
        },
        later: (VV, XV) => {
          setTimeout(VV, XV)
        }
      }), cV
    }

    function kV() {
      return PV(55082)
    }
    var LV = PV(2732),
      TV = PV(1351),
      wV = PV(391),
      nV = PV(385),
      eV = PV(701),
      sV = PV(6229),
      YV = PV(38936),
      UV = PV(38960),
      CV = PV(44061),
      lV = (PV(39024), PV(38764)),
      EV = PV(39087),
      OV = PV(39094),
      FV = PV(39099),
      KV = PV(38945),
      rV = PV(44078),
      WV = PV(44081),
      dV = PV(38928),
      aV = PV(43989),
      iV = PV(44013),
      zV = PV(39124),
      uV = PV(44022),
      vV = PV(44069),
      DV = PV(38781),
      BV = PV(38715),
      QV = PV(2727),
      oV = PV(38769);
    const hV = "[bloxd-previews]",
      qV = 0,
      GV = 1,
      JV = 2,
      NV = 3,
      RV = 1,
      MV = 2,
      AV = 3,
      yV = 0,
      xV = 1,
      HV = 2;

    function mV(VV) {
      const XV = VV,
        PV = (0, YV.S)(VV),
        tV = (0, YV.n)(VV);
      return null !== PV && null !== tV && "function" === typeof XV.OfV && "function" === typeof XV.rfV && "function" === typeof XV.afV && "function" === typeof XV.OJ ? XV : null
    }

    function VX() {
      return PV(55085)
    }
    async function XX(VV, XV, tV) {
      var pV;
      let fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === VV && (0, dV.s)();
      const SV = await (0, dV.H)();
      if (null === SV || (0, YV.q)(SV) || (0, dV.d)()) return;
      const gV = "webgpu" === SV.backend;
      if (!gV && "lost" !== VV) return;
      const jV = gV && (0, nV.p)(SV.adapter, null !== tV && void 0 !== tV ? tV : null, "lost" === VV, fV),
        ZV = null !== (pV = "lost" === VV ? (0, UV.h)((0, LV.Q)() ? (0, YV.S)((0, LV.C)()) : null) : void 0) && void 0 !== pV ? pV : XV,
        cV = gV ? (0, YV.db)(VV, void 0, (0, UV.b)(ZV)) : (0, eV.n)() ? null : eV.e;
      if (null === cV) {
        (0, dV.n)();
        try {
          await async function(VV, XV, tV, pV, fV) {
            let {
              restoreLost: SV,
              adapterRemembered: gV
            } = fV;
            const jV = (0, LV.Q)(),
              {
                flushCrashReports: ZV,
                reportRenderReload: cV
              } = await Promise.resolve().then((() => PV(38995)));
            cV(VV.backend, pV, IV(jV ? (0, LV.C)() : null), {
              from: "home",
              cause: XV,
              restoreLost: SV,
              adapterRemembered: gV,
              ...PX(VV, XV, tV)
            }), await ZV(iV.d)
          }(SV, VV, ZV, null !== tV && void 0 !== tV ? tV : "start_failed" === VV ? 0 : 1, {
            restoreLost: fV,
            adapterRemembered: jV
          })
        } catch (kV) {
          console.warn(`${hV} ${SV.backend} failed at home (${VV}), and its report couldn't be sent`, kV)
        }(0, iV.i)()
      } else {
        var bV;
        const XV = PX(SV, VV, ZV),
          tV = `${gV?"WebGPU":"WebGL"} failed at home (${VV}${void 0===XV.error?"":`: ${XV.error instanceof Error?XV.error.message:(0,BV.k)(XV.error)}`}) and ${cV}`;
        console.warn(`${hV} ${tV}: the previews stop`, null !== (bV = XV.error) && void 0 !== bV ? bV : ""), (0, dV.o)({
          why: tV,
          webgpu: gV
        });
        try {
          const {
            countRenderLost: tV
          } = await Promise.resolve().then((() => PV(38995)));
          tV(VV, XV.error, XV.context)
        } catch (TV) {
          console.warn(`${hV} ${SV.backend} failed at home (${VV}), and its count couldn't be sent`, TV)
        }
      }
    }

    function PX(VV, XV, PV) {
      let {
        adapter: tV
      } = VV;
      return {
        error: PV,
        context: {
          adapter: tV,
          boundAtMs: "start_failed" === XV ? null : (0, dV.C)(),
          indirectHangs: (0, dV.u)(),
          restoresSkipped: (0, dV.G)()
        }
      }
    }
    async function tX(VV) {
      if (!(0, LV.Q)()) {
        await (null === VV || void 0 === VV ? void 0 : VV("renderer pick", {
          longStep: !0
        }));
        const XV = await (0, dV.H)();
        if (null === XV || (0, YV.q)(XV)) return null;
        const PV = await XV.load();
        if (await (null === VV || void 0 === VV ? void 0 : VV("renderer instantiation", {
            longStep: !0
          })), await (0, aV.e)(PV), !(0, LV.Q)()) return null
      }
      return mV((0, LV.C)())
    }
    class pX {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.page = VV, this.host = XV, this.id = PV, this.canvas = tV, this.size = pV, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const IV = {
            ...fV.images,
            glbUrl: VV => {
              var XV;
              return null !== (XV = this.models.drawnUrl(VV)) && void 0 !== XV ? XV : fV.images.glbUrl(VV)
            }
          },
          SV = XV => VV.modelFile(XV);
        this.images = new CV.f(IV, (VV => {
          console.warn(`${hV} image ${VV.key.kind}:${VV.key.index}:${VV.key.word} failed`, VV.error)
        }), {
          fetchFile: SV,
          fetchImage: XV => VV.imageFile(XV)
        }), VV.startModels(), this.models = new EV.j(fV.files, ((XV, PV) => VV.buildModel(XV, PV)), (VV => {
          console.warn(`${hV} model file ${VV.file} (${VV.url}) failed`, VV.error)
        }), {
          fetchFile: SV,
          onWritten: (VV, XV) => {
            this.images.glbWritten(VV, XV)
          },
          onTaken: (VV, XV) => {
            this.images.glbTaken(VV, XV)
          }
        }), this.write = (VV, XV, PV) => {
          if (this.closed) return !0;
          if (VV === EV.d) {
            const VV = new DataView(PV.buffer, PV.byteOffset, FV.d),
              tV = VV.getUint32(0, !0),
              pV = VV.getUint32(FV.g, !0),
              fV = this.page.hostCall(HV, (() => this.host.LSV(this.id, tV, XV, PV.subarray(FV.d))));
            return this.outcomes.push([pV, fV]), !0
          }
          return VV === CV.c && (this.page.hostCall(void 0, (() => {
            this.host.wSV(this.id, PV)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(VV, XV, PV, tV) {
        if (this.closed) return;
        const [pV, fV] = (0, oV.e)(VV, XV, this.page.dpr(), PV, tV);
        pV === this.size[0] && fV === this.size[1] || (this.size = [pV, fV], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, pV, fV)
        })))
      }
      setMob(VV, XV, PV, tV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.lSV(this.id, VV, XV, PV, tV))))
      }
      setPet(VV, XV, PV, tV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.FSV(this.id, VV, XV, PV, tV))))
      }
      setPlayer(VV, XV, PV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.sSV(this.id, VV, XV, PV))))
      }
      setCompanions(VV) {
        var XV;
        let {
          pet: PV,
          aura: tV
        } = VV;
        if (this.closed) return;
        const pV = null !== (XV = null === PV || void 0 === PV ? void 0 : PV.model) && void 0 !== XV ? XV : -1,
          fV = new Float64Array(PV ? [PV.scale, ...PV.offset, PV.yawOffset, PV.bobAmplitude, PV.bobHz] : []),
          IV = new Float64Array(tV ? [...tV.offset, ...tV.half] : []);
        this.page.hostCall(void 0, (() => {
          var VV, XV;
          this.host.eSV(this.id, pV, fV, null !== (VV = null === PV || void 0 === PV ? void 0 : PV.flyClip) && void 0 !== VV ? VV : "", null !== (XV = null === tV || void 0 === tV ? void 0 : tV.opts) && void 0 !== XV ? XV : "", IV)
        }))
      }
      setNametag(VV, XV, PV) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.ESV(this.id, VV, XV, PV)
        }))
      }
      setFigure(VV, XV, PV, tV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.YSV(this.id, VV, XV, PV, tV))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const VV = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === VV || VV.length < 3 ? null : {
          alpha: VV[0],
          beta: VV[1],
          radius: VV[2]
        }
      }
      setOrbit(VV) {
        let {
          alpha: XV,
          beta: PV,
          radius: tV
        } = VV;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.OSV(this.id, XV, PV, tV)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((VV => {
          this.settled.push(VV)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, rV.h)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [VV, XV] of this.outcomes) {
          const PV = XV === yV ? [] : [XV === xV ? VV : (VV | EV.f) >>> 0];
          this.models.taken(VV, PV)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(VV) {
        let XV = !1;
        if (VV) {
          const VV = this.host.WSV(this.id);
          for (const XV of VV) this.models.request(XV);
          const PV = this.host.rSV(this.id);
          PV.length > 0 && this.images.onEvent(PV), XV = VV.length > 0 || PV.length > 0
        }
        const PV = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          tV = XV || PV > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = tV ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(VV) {
        this.page.hostCall(void 0, (() => {
          const XV = this.host.close(this.id);
          XV.length > 0 && this.images.onEvent(XV), this.page.isTrapped || VV.afV(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const VV = this.settled;
        this.settled = [];
        for (const XV of VV) XV()
      }
    }
    class fX {
      constructor(VV) {
        this.deps = VV, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: VV => {
            this.modelsFailed(VV)
          },
          onWorkerLost: VV => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${hV} a model worker was lost: ${VV}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.sL = {
          setShaderPack: (VV, XV, PV, tV, pV) => (this.shaderPackArgs = [VV, XV, PV, tV, pV], this.handOverShaderPack(), !0)
        }, this.frame = VV => {
          this.frameId = null;
          const XV = this.host;
          if (null !== XV && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(VV)) try {
              this.drawFrame(XV, VV)
            } catch (PV) {
              if (!this.stopIfTrapped(PV) && (this.stop(), (0, YV.u)(PV))) return void this.deps.onRenderFailed("frames_refused", PV);
              console.warn(`${hV} the previews stopped: their frame threw`, PV)
            } else this.startFrames()
        }, VV.pack.onChange((() => {
          this.packChanged()
        })), VV.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const VV of this.previews.values()) VV.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var VV, XV;
        return null !== (VV = null === (XV = this.host) || void 0 === XV ? void 0 : XV.attached()) && void 0 !== VV && VV
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((VV, XV) => VV + XV), 0) / this.costs.length
      }
      async bindSession(VV, XV, PV) {
        const tV = this.binding,
          pV = this.sessionEnds;
        try {
          const fV = this.hostOf(VV);
          if (!fV.TSV()) {
            const XV = (0, uV.g)().sampleCount,
              IV = await PV(XV);
            if (this.sessionEnds !== pV) return this.keepRendererOfEndedSession(VV, fV, IV, XV, tV), XV;
            if (!fV.HIV(IV)) throw new Error("the page has a renderer already");
            (0, dV.r)(performance.now()), this.samples = XV, (0, vV.f)((0, YV.n)(VV))
          }
          if (!fV.attach(XV)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === tV && this.endBinding()
        }
      }
      keepRendererOfEndedSession(VV, XV, PV, tV, pV) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== pV) try {
          PV.free()
        } catch (fV) {
          console.warn(`${hV} an ended session's renderer didn't free`, fV)
        } else XV.HIV(PV) && ((0, dV.r)(performance.now()), this.samples = tV, (0, vV.f)(this.registryOf(VV)))
      }
      async beginSession() {
        var VV;
        let XV = () => {};
        const PV = new Promise((VV => {
          XV = VV
        }));
        this.binding = {
          done: PV,
          release: XV
        }, await (null === (VV = this.opening) || void 0 === VV ? void 0 : VV.catch((() => null)));
        const tV = this.pageCanvas;
        return this.pageCanvas = null, tV
      }
      endSession(VV) {
        var XV, PV;
        if (this.sessionEnds++, this.lastEndReturned = VV, this.endBinding(), VV) {
          try {
            var tV;
            null === (tV = this.host) || void 0 === tV || tV.detach()
          } catch (pV) {
            return void console.warn(`${hV} the session's core kept the page's renderer`, pV)
          }!0 === (null === (XV = this.host) || void 0 === XV ? void 0 : XV.attached()) && console.warn(`${hV} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (PV = this.host) || void 0 === PV ? void 0 : PV.TSV()) && (0, vV.f)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var VV;
        null === (VV = this.binding) || void 0 === VV || VV.release(), this.binding = null
      }
      async openPreview(VV, XV, PV, tV) {
        const pV = await this.renderingHost(),
          fV = this.module;
        if (null === pV || null === fV) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(pV), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(fV)
        }));
        const IV = this.nextId++,
          SV = this.deps.createCanvas(),
          [gV, jV] = (0, oV.e)(XV, PV, this.deps.dpr(), tV);
        SV.width = gV, SV.height = jV;
        if (!this.guarded((() => (fV.rfV(IV, SV), pV.open(IV, gV, jV, VV))))) throw this.hostCall(void 0, (() => {
          fV.afV(IV)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const ZV = new pX(this, pV, IV, SV, [gV, jV], this.deps);
        return this.previews.set(IV, ZV), this.startFrames(), ZV
      }
      prefetch(VV) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(VV) : Promise.resolve(this.module)).then((async XV => {
          null !== XV && (await (null === VV || void 0 === VV ? void 0 : VV("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(VV) {
        return this.prefetchedOr(VV, this.deps.fetchModel)
      }
      imageFile(VV) {
        return this.prefetchedOr(VV, tV.z)
      }
      prefetchedOr(VV, XV) {
        const PV = this.prefetchedFiles.get(VV);
        return void 0 === PV ? XV(VV) : PV.catch((() => XV(VV)))
      }
      async prefetchPlayerFiles() {
        const VV = this.deps.playerFile().then((VV => this.deps.files.url(VV))),
          XV = await Promise.all([VV, this.deps.images.lifeformAtlasUrl(rV.d)]).catch((() => null));
        if (null === XV) return;
        const [PV, tV] = XV, pV = (VV, XV) => {
          if (null === VV) return;
          const PV = XV(VV);
          this.prefetchedFiles.set(VV, PV), PV.catch((() => {
            this.prefetchedFiles.delete(VV)
          }))
        };
        pV(PV, (VV => this.modelFile(VV))), pV(tV, (VV => this.imageFile(VV)))
      }
      loadModule(VV) {
        return this.moduleLoad ??= this.deps.loadModule(VV).then((VV => (null === VV && (this.moduleLoad = null), VV)), (VV => {
          throw this.moduleLoad = null, VV
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((VV => {
          throw this.animationTable = null, VV
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((VV => (this.modelsFailed(VV), () => new Promise((() => {})))))
      }
      buildModel(VV, XV) {
        return this.startModels(), this.models.then((PV => PV(VV, XV))).then((VV => this.unavailable ? new Promise((() => {})) : VV))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(VV) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${hV} the model workers didn't start: models won't draw in the previews`, VV))
      }
      called(VV) {
        return 0 !== VV && this.logError(VV, 0), VV
      }
      closePreview(VV) {
        this.previews.delete(VV.id), null !== this.module && VV.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(VV) {
        if (null !== this.module && this.module !== VV) throw new Error("a second renderer module on one page");
        return this.module = VV, null === this.host && (this.host = this.guarded((() => new VV.OfV)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: VV
        } = this;
        null !== VV && this.outsideCall("the game's start or end", (() => {
          VV.USV(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: VV,
          shaderPackArgs: XV
        } = this;
        null !== VV && null !== XV && this.outsideCall("the shader pack's hand-over", (() => {
          VV.mIV(...XV) || console.warn(`${hV} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(VV, XV) {
        try {
          this.hostCall(void 0, XV)
        } catch (PV) {
          this.stop(), console.warn(`${hV} the previews stopped: ${VV} threw`, PV)
        }
      }
      async loadAnimations(VV) {
        const XV = IV(null),
          PV = this.module;
        try {
          XV.wasm = null === PV ? XV.wasm : this.hostCall(XV.wasm, (() => PV.Rc()))
        } catch {}
        let tV, pV;
        try {
          tV = await this.fetchAnimationTable()
        } catch (fV) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: fV
          }, XV)
        }
        if (!this.settleIfTrapped()) {
          try {
            pV = VV.nSV(tV)
          } catch (fV) {
            if (this.stopIfTrapped(fV)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: fV
            }, XV)
          }
          pV || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, XV)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const VV = this.host;
        return null !== VV && this.guarded((() => VV.TSV())) ? VV : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var VV;
        const XV = null !== (VV = this.module) && void 0 !== VV ? VV : await this.loadModule();
        if (null === XV) return null;
        const PV = this.hostOf(XV),
          tV = () => this.guarded((() => PV.TSV()));
        if (tV()) return PV;
        if (null !== (0, dV.B)() || (0, dV.d)()) return null;
        const pV = this.deps.createCanvas();
        pV.width = 1, pV.height = 1;
        const fV = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const IV = (0, uV.g)().sampleCount;
        let SV;
        try {
          SV = await (0, YV.z)(XV, "previewRenderer", pV, IV, DV.b, fV)
        } catch (gV) {
          throw gV instanceof KV.d ? this.stopForTrap(gV) : (0, YV.w)(gV) && await this.deps.onRenderFailed("start_failed", gV), gV
        }
        return this.guarded((() => PV.HIV(SV))) ? ((0, dV.r)(performance.now()), this.samples = IV, this.pageCanvas = pV, (0, vV.f)(this.registryOf(XV)), PV) : tV() ? PV : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(VV, XV) {
        for (const IV of this.previews.values()) IV.feed();
        if (this.stopped) return;
        this.module.OJ(this.deps.heldLow());
        const PV = this.deps.now(),
          tV = VV.frame(XV);
        this.costs.push(this.deps.now() - PV), this.costs.length > 120 && this.costs.shift();
        const pV = 0 !== (256 & tV),
          fV = 255 & tV;
        for (const IV of this.previews.values()) {
          if (this.stopped) return;
          IV.collect(pV)
        }
        if (!this.stopped) {
          if (0 !== (512 & tV) && this.deps.onDrew(), pV) {
            const XV = VV.KSV();
            for (let VV = 0; VV + 1 < XV.length; VV += 2) XV[VV] === sV.J.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(XV[VV], XV[VV + 1])
          }
          if (fV !== RV) {
            if (fV === MV) return this.stop(), void this.deps.onFatal(VV.cSV(), VV.bSV());
            if (fV === AV) return this.stop(), void console.warn(`${hV} the previews stopped: the page's renderer went with its session`);
            (0, wV.c)(XV), this.startFrames()
          } else {
            const XV = VV.kSV();
            this.stop();
            const PV = XV[2] === sV.od.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(PV, void 0, XV[1], XV[2] === sV.od.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, dV.d)() && null === (0, dV.B)()
      }
      get isTrapped() {
        return null !== this.module && ((0, KV.j)(this.module) || "failed" === (0, LV.B)())
      }
      hostCall(VV, XV) {
        if (this.settleIfTrapped()) return VV;
        try {
          return XV()
        } catch (PV) {
          if (this.stopIfTrapped(PV)) return VV;
          throw PV
        }
      }
      guarded(VV) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return VV()
        } catch (XV) {
          throw this.stopIfTrapped(XV), XV
        }
      }
      registryOf(VV) {
        return {
          KfV: (XV, PV) => {
            this.hostCall(void 0, (() => {
              VV.KfV(XV, PV)
            }))
          },
          dfV: XV => {
            this.hostCall(void 0, (() => {
              VV.dfV(XV)
            }))
          },
          ...void 0 === VV.WfV ? {} : {
            WfV: (XV, PV) => {
              this.hostCall(void 0, (() => {
                var tV;
                null === (tV = VV.WfV) || void 0 === tV || tV.call(VV, XV, PV)
              }))
            }
          },
          ...void 0 === VV.FfV ? {} : {
            FfV: XV => {
              this.hostCall(void 0, (() => {
                var PV;
                null === (PV = VV.FfV) || void 0 === PV || PV.call(VV, XV)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, vV.f)(null)), !0)
      }
      stopIfTrapped(VV) {
        return !(null === this.module || !(0, KV.m)(this.module, VV)) && (this.stopForTrap(VV), !0)
      }
      stopForTrap(VV) {
        this.stop(), (0, vV.f)(null), (0, QV.f)("previews", VV)
      }
      stop() {
        this.stopped = !0;
        for (const VV of this.previews.values()) VV.abandon()
      }
      logError(VV, XV) {
        const PV = `${VV}:${XV}`;
        this.loggedErrors.has(PV) || (this.loggedErrors.add(PV), console.warn(`${hV} error ${VV} (detail ${XV})`))
      }
    }
    let IX = null;

    function SX() {
      return IX ??= new fX(function() {
        const VV = (0, OV.p)(TV.clientSideServerUrls.staticUrl, {
          packUrl: VV => {
            var XV, PV;
            return null !== (XV = null === (PV = rV.f.current) || void 0 === PV ? void 0 : PV.modelUrl(VV)) && void 0 !== XV ? XV : null
          }
        });
        return {
          loadModule: tX,
          startModels: async VV => {
            const {
              pageModelPool: XV
            } = await PV.e(54).then((() => PV(56406))), {
              pool: tV
            } = XV(VV);
            return (VV, XV) => tV.build(VV, XV)
          },
          fetchAnimations: async () => SV(await (0, tV.z)(VX())),
          playerFile: async () => (await (0, OV.m)()).PLAYER_FILE,
          onAnimationsFailed: (VV, XV) => {
            gV("previewAnimations", VX(), VV, XV)
          },
          provideBuiltInAnimationPack: VV => {
            bV().provide(VV)
          },
          openExtras: dV.v,
          files: VV,
          images: (0, rV.j)((0, CV.m)(VV.url), (() => rV.f.current)),
          pack: rV.f,
          game: WV.e,
          fetchModel: VV => (0, OV.h)(VV),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: VV => requestAnimationFrame(VV),
          cancelFrame: VV => {
            cancelAnimationFrame(VV)
          },
          onRenderFailed: XX,
          onFatal: (VV, XV) => {
            console.error(`${hV} the previews stopped: renderer error ${VV} (detail ${XV})`)
          },
          onDeviceLost: () => {
            (0, dV.y)() === zV.b.webgpu && ((0, UV.c)((0, LV.Q)() ? (0, YV.S)((0, LV.C)()) : null), nV.C.lost())
          },
          onDrew: () => {
            nV.C.drew(), (0, lV.l)()
          },
          frameDue: lV.n,
          heldLow: lV.m
        }
      }()), IX
    }
    var gX = PV(670),
      jX = PV(41637),
      ZX = PV(5095);
    const cX = {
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
    var bX = PV(42123),
      kX = PV(42082),
      LX = PV(44956);
    class TX {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(VV, XV) {
        const PV = void 0 === VV ? null : (0, kX.i)(VV),
          tV = void 0 === XV ? null : (0, kX.h)(XV);
        return PV === this.pet && tV === this.aura || (this.pet = PV, this.aura = tV, this.companions = {
          pet: PV && wX(PV),
          aura: tV && nX(tV)
        }), this.companions
      }
    }

    function wX(VV) {
      var XV;
      const PV = LX.COSMETIC_MODEL_KEYS.get(VV.model);
      if (void 0 === PV) return console.warn(`[bloxd-previews] pet model ${VV.model} isn't a Player attachment model`), null;
      const {
        scale: tV,
        followOffset: pV,
        yawOffset: fV,
        bobAmplitude: IV,
        bobHz: SV,
        clips: gV
      } = VV;
      return {
        model: PV,
        scale: tV,
        offset: pV,
        yawOffset: fV,
        bobAmplitude: IV,
        bobHz: SV,
        flyClip: null !== (XV = null === gV || void 0 === gV ? void 0 : gV.fly) && void 0 !== XV ? XV : null
      }
    }

    function nX(VV) {
      const {
        opts: XV,
        half: PV
      } = (0, bX.c)(VV);
      return {
        opts: JSON.stringify(XV),
        offset: VV.offset,
        half: PV
      }
    }
    var eX = PV(4274),
      sX = PV(38888),
      YX = PV(44283);
    const UX = "[bloxd-previews]",
      CX = new Uint32Array(5);

    function lX(VV) {
      return gX.o.indexOf(VV)
    }
    const EX = new WeakSet;

    function OX(VV) {
      const XV = (0, jX.h)(VV),
        PV = null === XV ? -1 : FX(XV);
      return -1 !== PV ? PV : (EX.has(VV) || (EX.add(VV), console.warn(`${UX} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function FX(VV) {
      var XV;
      return null !== (XV = cX[VV]) && void 0 !== XV ? XV : -1
    }

    function KX(VV, XV) {
      const {
        canvas: PV
      } = XV;
      PV.style.width = "100%", PV.style.height = "100%", PV.style.display = "block", VV.appendChild(PV)
    }

    function rX(VV) {
      const XV = VV.getBoundingClientRect();
      return [XV.width, XV.height]
    }
    class WX {
      constructor(VV, XV) {
        this.preview = VV, this.showView = XV
      }
      show(VV) {
        this.showView(this.preview, VV)
      }
      resize(VV, XV) {
        this.preview.resize(VV, XV)
      }
      close() {
        this.preview.close()
      }
    }
    class dX {
      constructor(VV) {
        this.preview = VV, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new TX, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, eX.f)(VV), this.dev = {
          canvas: () => VV.canvas,
          captureFrame: XV => (0, YX.b)((() => VV.isClosed ? null : VV.canvas), lV.b, XV),
          isolateHead: () => {
            console.warn(`${UX} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${UX} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${UX} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = VV.untilSettled().then((() => {
          if (VV.isStopped) throw new Error(`${UX} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(VV, XV) {
        this.cosmetics[VV] = XV, this.apply()
      }
      setNametag(VV) {
        var XV;
        if (this.nametag = VV, null === (XV = this.stopRasteringNametag) || void 0 === XV || XV.call(this), this.stopRasteringNametag = null, null === VV || void 0 === VV || !VV.name) return void this.preview.setNametag("", "null", "null");
        const PV = () => {
          this.preview.setNametag(VV.name, JSON.stringify(VV.nameColour), JSON.stringify(VV.ranks))
        };
        sX.l.untilLoadedFor(VV.name).then((() => {
          this.nametag !== VV || this.preview.isClosed || (PV(), this.stopRasteringNametag = (0, sX.i)(PV))
        }))
      }
      playEmote(VV) {
        null === VV || VV !== this.emote ? (this.emote = VV, this.apply()) : this.preview.replay()
      }
      untilDrawn(VV) {
        return this.preview.untilSettled()
      }
      setOrbit(VV) {
        let {
          yaw: XV,
          pitch: PV,
          radius: tV
        } = VV;
        const pV = this.preview.orbit;
        null !== pV && this.preview.setOrbit({
          alpha: XV,
          beta: PV,
          radius: null !== tV && void 0 !== tV ? tV : pV.radius
        })
      }
      resetCamera() {}
      resize(VV, XV, PV) {
        this.preview.resize(VV, XV, void 0, PV)
      }
      close() {
        var VV;
        null === (VV = this.stopRasteringNametag) || void 0 === VV || VV.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var VV;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), CX, null === (VV = this.emote) ? -1 : FX(VV));
        const XV = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        XV !== this.companions && (this.companions = XV, this.preview.setCompanions(XV))
      }
    }

    function aX(VV, XV) {
      let {
        mobType: PV,
        variation: tV,
        animation: pV
      } = XV;
      VV.setMob(lX(PV), null !== tV && void 0 !== tV ? tV : "", 1, OX(pV))
    }

    function iX(VV, XV) {
      let {
        mobType: PV,
        variation: tV,
        metaInfo: pV,
        tamed: fV
      } = XV;
      VV.setPet(lX(PV), tV, pV, fV)
    }
    const zX = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class uX {
      constructor(VV, XV, PV, tV) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, VV(PV.width, tV[1], tV).then((VV => {
          if (this.closed) return void VV.close();
          const {
            style: PV
          } = VV.canvas;
          PV.position = "absolute", PV.top = "0", PV.visibility = "hidden", KX(XV, VV), this.preview = VV, this.apply()
        })).catch((VV => {
          console.error(`${UX} couldn't open a lineup figure`, VV)
        }))
      }
      update(VV, XV, PV, tV, pV) {
        this.figure = VV, this.shown = XV, this.order = PV, this.span = tV, this.lineup = pV, this.apply()
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.preview) || void 0 === VV || VV.close(), this.preview = null
      }
      apply() {
        var VV;
        const {
          preview: XV,
          figure: PV,
          lineup: tV
        } = this;
        if (null === XV || null === PV) return;
        if (this.given !== PV) {
          var pV;
          this.given = PV, this.loaded = !1;
          const VV = null === PV.OE ? 0 : null !== (pV = (0, ZX.d)(PV.OE)) && void 0 !== pV ? pV : 0;
          XV.setFigure(function(VV) {
            return JSON.stringify(Object.fromEntries(VV.cosmetics))
          }(PV), VV, OX(PV.animation), PV.size), XV.untilSettled().then((() => {
            this.given === PV && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: fV,
          width: IV
        } = this.span;
        XV.resize(IV, tV[1], tV);
        const {
          style: SV
        } = XV.canvas;
        SV.top = -(null !== (VV = PV.lift) && void 0 !== VV ? VV : 0) * tV[1] + "px", SV.left = `${fV}px`, SV.width = `${IV}px`, SV.zIndex = this.order, SV.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class vX {
      constructor(VV, XV) {
        this.open = XV, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = rX(VV), this.layer = document.createElement("div");
        const {
          style: PV
        } = this.layer;
        PV.position = "relative", PV.isolation = "isolate", PV.overflow = "hidden", PV.width = "100%", PV.height = "100%", PV.pointerEvents = "none", VV.appendChild(this.layer)
      }
      show(VV) {
        this.view = VV, this.place()
      }
      resize(VV, XV) {
        this.size = [VV, XV], this.place()
      }
      close() {
        for (const VV of this.figures) VV.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: VV,
          shown: XV
        } = this.view;
        for (const tV of this.figures.splice(VV.length)) tV.close();
        const {
          size: PV
        } = this;
        VV.forEach(((tV, pV) => {
          var fV;
          const IV = function(VV, XV, PV, tV) {
            let [pV, fV] = tV;
            const IV = (VV + .5) * pV / XV,
              SV = Math.min(Math.max(pV / XV, 2 * PV * fV), 2 * Math.max(IV, pV - IV));
            return {
              left: IV - SV / 2,
              width: SV
            }
          }(pV, VV.length, function(VV) {
            let {
              animation: XV,
              size: PV
            } = VV;
            const {
              aimed: tV,
              ready: pV
            } = zX;
            return (OX(XV) === cX.gunAimed ? tV : pV) * PV
          }(tV), PV);
          this.figures[pV] ??= new uX(this.open, this.layer, IV, PV), this.figures[pV].update(tV, null !== (fV = XV[pV]) && void 0 !== fV && fV, function(VV, XV) {
            return String(Math.round(1e3 * VV) + XV)
          }(tV.size, pV), IV, PV)
        }))
      }
    }
    const DX = {
      player: GV,
      store: JV,
      showcase: NV
    };
    class BX {
      constructor(VV) {
        this.page = VV
      }
      async openMob(VV) {
        return new WX(await this.open(VV, qV), aX)
      }
      async openPet(VV) {
        return new WX(await this.open(VV, qV), iX)
      }
      openMobLineup(VV) {
        return new vX(VV, ((VV, XV, PV) => this.page.openPreview(qV, VV, XV, PV)))
      }
      async openCharacter(VV, XV) {
        return new dX(await this.open(VV, DX[XV]))
      }
      async open(VV, XV) {
        const [PV, tV] = rX(VV), pV = await this.page.openPreview(XV, PV, tV);
        return KX(VV, pV), pV
      }
    }
  },
  55082: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  55085: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);