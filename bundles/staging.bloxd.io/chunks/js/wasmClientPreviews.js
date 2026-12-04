export const id = 79;
export const ids = [79];
export const modules = {
  42191: (FF, cF, IF) => {
    function KF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function sF(FF) {
      const cF = FF.particles;
      return {
        opts: {
          texture: cF.texture,
          capacity: cF.capacity,
          minLifeTime: cF.minLifeTime,
          maxLifeTime: cF.maxLifeTime,
          minSize: cF.minSize,
          maxSize: cF.maxSize,
          minEmitPower: cF.minEmitPower,
          maxEmitPower: cF.maxEmitPower,
          emitRate: cF.emitRate,
          gravity: KF(cF.gravity),
          dir1: KF(cF.dir1),
          dir2: KF(cF.dir2),
          colorGradients: cF.colorGradients,
          blendMode: cF.blendMode
        },
        half: [cF.width / 2, cF.height / 2, cF.depth / 2]
      }
    }
    IF.d(cF, {
      d: () => sF
    })
  },
  40278: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => oF,
      e: () => bF,
      g: () => uF
    });
    var KF = IF(147);
    const sF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      AF = "PetRoot";
    let uF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      iF = sF;
    new Map, new Map, new Map;

    function bF(FF) {
      var cF;
      return null !== (cF = (0, KF.d)(uF, FF)) && void 0 !== cF ? cF : null
    }

    function oF(FF) {
      var cF;
      return null !== (cF = (0, KF.d)(iF, FF)) && void 0 !== cF ? cF : null
    }
  },
  41680: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => AF
    });
    const KF = new WeakMap;

    function sF(FF, cF) {
      return KF.set(FF, cF), FF
    }

    function AF(FF) {
      var cF;
      return null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : null
    }
  },
  44566: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      return new Promise((KF => {
        const sF = setTimeout((() => {
            AF(), KF(null)
          }), IF),
          AF = cF((() => {
            clearTimeout(sF);
            const cF = FF();
            KF(null === cF ? null : function(FF) {
              if (0 === FF.width || 0 === FF.height) return null;
              const cF = document.createElement("canvas");
              cF.width = FF.width, cF.height = FF.height;
              const IF = cF.getContext("2d");
              return IF ? (IF.drawImage(FF, 0, 0), cF) : null
            }(cF))
          }))
      }))
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  38800: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => AF
    });
    const KF = 4e5,
      sF = 2;

    function AF(FF, cF, IF) {
      let [AF, uF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, cF], iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KF, bF = Math.min(Number.isFinite(IF) && IF > 0 ? IF : 1, sF);
      const oF = Math.max(0, AF, FF) * Math.max(0, uF, cF) * bF * bF;
      return oF > iF && (bF *= Math.sqrt(iF / oF)), [Math.max(1, Math.floor(Math.max(0, FF) * bF)), Math.max(1, Math.floor(Math.max(0, cF) * bF))]
    }
  },
  55894: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      WasmPreviewHost: () => Hc,
      pageBuiltInAnimationPack: () => kF,
      pagePreviews: () => bc,
      previewModule: () => Fc
    });
    var KF = IF(2729),
      sF = IF(750);
    const AF = "[bloxd-wasm-client]";

    function uF(FF) {
      const cF = {
        wasm: "unknown",
        client: String(sF.e)
      };
      try {
        var IF;
        cF.wasm = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.rk()) && void 0 !== IF ? IF : cF.wasm
      } catch {}
      return cF
    }
    async function iF(FF) {
      if (FF.length < 2 || 31 !== FF[0] || 139 !== FF[1]) return FF;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: cF
        } = await Promise.resolve().then((() => IF(4507)));
        return cF(FF)
      }
      const cF = new Blob([FF]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(cF).arrayBuffer())
    }

    function bF(FF, cF, KF, sF) {
      Promise.resolve().then((() => IF(39033))).then((IF => {
        let {
          reportDataLoadFailure: AF
        } = IF;
        AF(FF, cF, KF, sF)
      }), (cF => {
        console.warn(`${AF} ${FF} didn't load, and the report couldn't be sent`, KF.error, cF)
      }))
    }
    const oF = [3e4, 12e4, 3e5];
    class rF {
      constructor(FF) {
        this.deps = FF, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((FF => {
          this.resolveSet = FF
        }))
      }
      provide(FF) {
        return this.loading ??= this.load(FF), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(FF) {
        const cF = uF(FF),
          IF = await async function(FF, cF) {
            let IF;
            try {
              IF = await FF()
            } catch (KF) {
              return {
                stage: "fetch",
                error: KF
              }
            }
            try {
              return cF(IF) ? null : {
                stage: "decode",
                error: null
              }
            } catch (KF) {
              return {
                stage: "decode",
                error: KF
              }
            }
          }((() => this.deps.fetch()), (cF => {
            const IF = FF.PuF(cF);
            return IF && this.resolveSet(cF), IF
          }));
        if (null !== IF) {
          if ("fetch" === IF.stage) {
            this.loading = null;
            const cF = oF[this.retries++];
            void 0 !== cF && this.deps.later((() => {
              this.provide(FF)
            }), cF)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(IF, cF))
        }
      }
    }
    let GF = null;

    function kF() {
      return GF ??= new rF({
        fetch: async () => iF(await (0, KF.G)(QF(), {
          priority: "low"
        })),
        onFailed: (FF, cF) => {
          bF("builtInAnimations", QF(), FF, cF)
        },
        later: (FF, cF) => {
          setTimeout(FF, cF)
        }
      }), GF
    }

    function QF() {
      return IF(55900)
    }
    var YF = IF(2727),
      zF = IF(1400),
      BF = IF(996),
      JF = IF(988),
      SF = IF(1032),
      VF = IF(6506),
      tF = IF(38960),
      RF = IF(38991),
      pF = IF(44206),
      fF = (IF(39059), IF(38795)),
      MF = IF(39135),
      eF = IF(39142),
      DF = IF(39149),
      LF = IF(38977),
      CF = IF(44217),
      xF = IF(44219),
      aF = IF(38953),
      qF = IF(44129),
      PF = IF(44155),
      TF = IF(39171),
      dF = IF(44161),
      XF = IF(44213),
      yF = IF(38807),
      lF = IF(38748),
      HF = IF(2721),
      OF = IF(38800);
    const UF = "[bloxd-previews]",
      hF = "their module trapped elsewhere",
      mF = 0,
      nF = 1,
      ZF = 2,
      jF = 3,
      NF = 1,
      wF = 2,
      EF = 3,
      gF = 0,
      WF = 1,
      vF = 2;

    function Fc(FF) {
      const cF = FF,
        IF = (0, tF.P)(FF),
        KF = (0, tF.m)(FF);
      return null !== IF && null !== KF && "function" === typeof cF.euF && "function" === typeof cF.CuF && "function" === typeof cF.quF && "function" === typeof cF.wZ ? cF : null
    }

    function cc() {
      return IF(55905)
    }
    async function Ic(FF, cF, KF) {
      var sF;
      let AF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === FF && (0, aF.u)();
      const iF = await (0, aF.P)();
      if (null === iF || (0, tF.q)(iF) || (0, aF.e)()) return;
      const bF = "webgpu" === iF.backend;
      if (!bF && "lost" !== FF) return;
      const oF = bF && (0, JF.o)(iF.adapter, null !== KF && void 0 !== KF ? KF : null, "lost" === FF, AF),
        rF = null !== (sF = "lost" === FF ? (0, RF.m)((0, YF.R)() ? (0, tF.P)((0, YF.B)()) : null) : void 0) && void 0 !== sF ? sF : cF,
        GF = bF ? (0, tF._)(FF, void 0, (0, RF.e)(rF)) : (0, SF.p)() ? null : SF.g;
      if (null === GF) {
        (0, aF.n)();
        try {
          await async function(FF, cF, KF, sF, AF) {
            let {
              restoreLost: iF,
              adapterRemembered: bF
            } = AF;
            const oF = (0, YF.R)(),
              {
                flushCrashReports: rF,
                reportRenderReload: GF
              } = await Promise.resolve().then((() => IF(39033)));
            GF(FF.backend, sF, uF(oF ? (0, YF.B)() : null), {
              from: "home",
              cause: cF,
              restoreLost: iF,
              adapterRemembered: bF,
              ...Kc(FF, cF, KF)
            }), await rF(PF.e)
          }(iF, FF, rF, null !== KF && void 0 !== KF ? KF : "start_failed" === FF ? 0 : 1, {
            restoreLost: AF,
            adapterRemembered: oF
          })
        } catch (QF) {
          console.warn(`${UF} ${iF.backend} failed at home (${FF}), and its report couldn't be sent`, QF)
        }(0, PF.l)()
      } else {
        var kF;
        const cF = Kc(iF, FF, rF),
          KF = `${bF?"WebGPU":"WebGL"} failed at home (${FF}${void 0===cF.error?"":`: ${cF.error instanceof Error?cF.error.message:(0,lF.n)(cF.error)}`}) and ${GF}`;
        console.warn(`${UF} ${KF}: the previews stop`, null !== (kF = cF.error) && void 0 !== kF ? kF : ""), (0, aF.r)({
          why: KF,
          webgpu: bF
        });
        try {
          const {
            countRenderLost: KF
          } = await Promise.resolve().then((() => IF(39033)));
          KF(FF, cF.error, cF.context)
        } catch (zF) {
          console.warn(`${UF} ${iF.backend} failed at home (${FF}), and its count couldn't be sent`, zF)
        }
      }
    }

    function Kc(FF, cF, IF) {
      let {
        adapter: KF
      } = FF;
      return {
        error: IF,
        context: {
          adapter: KF,
          boundAtMs: "start_failed" === cF ? null : (0, aF.J)(),
          indirectHangs: (0, aF.w)(),
          restoresSkipped: (0, aF.L)()
        }
      }
    }
    async function sc(FF) {
      if (!(0, YF.R)()) {
        await (null === FF || void 0 === FF ? void 0 : FF("renderer pick", {
          longStep: !0
        }));
        const cF = await (0, aF.P)();
        if (null === cF || (0, tF.q)(cF)) return null;
        const IF = await cF.load();
        if (await (null === FF || void 0 === FF ? void 0 : FF("renderer instantiation", {
            longStep: !0
          })), await (0, qF.c)(IF), !(0, YF.R)()) return null
      }
      return Fc((0, YF.B)())
    }
    class Ac {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.page = FF, this.host = cF, this.id = IF, this.canvas = KF, this.size = sF, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const uF = {
            ...AF.images,
            glbUrl: FF => {
              var cF;
              return null !== (cF = this.models.drawnUrl(FF)) && void 0 !== cF ? cF : AF.images.glbUrl(FF)
            }
          },
          iF = cF => FF.modelFile(cF);
        this.images = new pF.f(uF, (FF => {
          console.warn(`${UF} image ${FF.key.kind}:${FF.key.index}:${FF.key.word} failed`, FF.error)
        }), {
          fetchFile: iF,
          fetchImage: cF => FF.imageFile(cF)
        }), FF.startModels(), this.models = new MF.i(AF.files, ((cF, IF) => FF.buildModel(cF, IF)), (FF => {
          console.warn(`${UF} model file ${FF.file} (${FF.url}) failed`, FF.error)
        }), {
          fetchFile: iF,
          onWritten: (FF, cF) => {
            this.images.glbWritten(FF, cF)
          },
          onTaken: (FF, cF) => {
            this.images.glbTaken(FF, cF)
          }
        }), this.write = (FF, cF, IF) => {
          if (this.closed) return !0;
          if (FF === MF.d) {
            const FF = new DataView(IF.buffer, IF.byteOffset, DF.b),
              KF = FF.getUint32(0, !0),
              sF = FF.getUint32(DF.d, !0),
              AF = this.page.hostCall(vF, (() => this.host.QbF(this.id, KF, cF, IF.subarray(DF.b))));
            return this.outcomes.push([sF, AF]), !0
          }
          return FF === pF.b && (this.page.hostCall(void 0, (() => {
            this.host.zbF(this.id, IF)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      get whyStopped() {
        return this.page.whyStopped
      }
      resize(FF, cF, IF, KF) {
        if (this.closed) return;
        const [sF, AF] = (0, OF.g)(FF, cF, this.page.dpr(), IF, KF);
        sF === this.size[0] && AF === this.size[1] || (this.size = [sF, AF], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, sF, AF)
        })))
      }
      setMob(FF, cF, IF, KF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.RbF(this.id, FF, cF, IF, KF))))
      }
      setPet(FF, cF, IF, KF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.MbF(this.id, FF, cF, IF, KF))))
      }
      setPlayer(FF, cF, IF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SbF(this.id, FF, cF, IF))))
      }
      setCompanions(FF) {
        var cF;
        let {
          pet: IF,
          aura: KF
        } = FF;
        if (this.closed) return;
        const sF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.model) && void 0 !== cF ? cF : -1,
          AF = new Float64Array(IF ? [IF.scale, ...IF.offset, IF.yawOffset, IF.bobAmplitude, IF.bobHz] : []),
          uF = new Float64Array(KF ? [...KF.offset, ...KF.half] : []);
        this.page.hostCall(void 0, (() => {
          var FF, cF;
          this.host.JbF(this.id, sF, AF, null !== (FF = null === IF || void 0 === IF ? void 0 : IF.flyClip) && void 0 !== FF ? FF : "", null !== (cF = null === KF || void 0 === KF ? void 0 : KF.opts) && void 0 !== cF ? cF : "", uF)
        }))
      }
      setNametag(FF, cF, IF) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.pbF(this.id, FF, cF, IF)
        }))
      }
      setFigure(FF, cF, IF, KF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.VbF(this.id, FF, cF, IF, KF))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const FF = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === FF || FF.length < 3 ? null : {
          alpha: FF[0],
          beta: FF[1],
          radius: FF[2]
        }
      }
      setOrbit(FF) {
        let {
          alpha: cF,
          beta: IF,
          radius: KF
        } = FF;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.fbF(this.id, cF, IF, KF)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((FF => {
          this.settled.push(FF)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, CF.g)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [FF, cF] of this.outcomes) {
          const IF = cF === gF ? [] : [cF === WF ? FF : (FF | MF.g) >>> 0];
          this.models.taken(FF, IF)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(FF) {
        let cF = !1;
        if (FF) {
          const FF = this.host.LbF(this.id);
          for (const cF of FF) this.models.request(cF);
          const IF = this.host.DbF(this.id);
          IF.length > 0 && this.images.onEvent(IF), cF = FF.length > 0 || IF.length > 0
        }
        const IF = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          KF = cF || IF > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = KF ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(FF) {
        this.page.hostCall(void 0, (() => {
          const cF = this.host.close(this.id);
          cF.length > 0 && this.images.onEvent(cF), this.page.isTrapped || FF.quF(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const FF = this.settled;
        this.settled = [];
        for (const cF of FF) cF()
      }
    }
    class uc {
      constructor(FF) {
        this.deps = FF, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: FF => {
            this.modelsFailed(FF)
          },
          onWorkerLost: FF => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${UF} a model worker was lost: ${FF}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.xY = {
          setShaderPack: (FF, cF, IF, KF, sF) => (this.shaderPackArgs = [FF, cF, IF, KF, sF], this.handOverShaderPack(), !0)
        }, this.frame = FF => {
          this.frameId = null;
          const cF = this.host;
          if (null !== cF && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(FF)) try {
              this.drawFrame(cF, FF)
            } catch (IF) {
              if (!this.stopIfTrapped(IF) && (this.stop(`their frame threw: ${(0,lF.n)(IF)}`), (0, tF.r)(IF))) return void this.deps.onRenderFailed("frames_refused", IF);
              console.warn(`${UF} the previews stopped: their frame threw`, IF)
            } else this.startFrames()
        }, FF.pack.onChange((() => {
          this.packChanged()
        })), FF.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const FF of this.previews.values()) FF.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var FF, cF;
        return null !== (FF = null === (cF = this.host) || void 0 === cF ? void 0 : cF.attached()) && void 0 !== FF && FF
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((FF, cF) => FF + cF), 0) / this.costs.length
      }
      async bindSession(FF, cF, IF) {
        const KF = this.binding,
          sF = this.sessionEnds;
        try {
          const AF = this.hostOf(FF);
          if (!AF.YbF()) {
            const cF = (0, dF.c)().sampleCount,
              uF = await IF(cF);
            if (this.sessionEnds !== sF) return this.keepRendererOfEndedSession(FF, AF, uF, cF, KF), cF;
            if (!AF.giF(uF)) throw new Error("the page has a renderer already");
            (0, aF.t)(performance.now()), this.samples = cF, (0, XF.h)((0, tF.m)(FF))
          }
          if (!AF.attach(cF)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === KF && this.endBinding()
        }
      }
      keepRendererOfEndedSession(FF, cF, IF, KF, sF) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== sF) try {
          IF.free()
        } catch (AF) {
          console.warn(`${UF} an ended session's renderer didn't free`, AF)
        } else cF.giF(IF) && ((0, aF.t)(performance.now()), this.samples = KF, (0, XF.h)(this.registryOf(FF)))
      }
      async beginSession() {
        var FF;
        let cF = () => {};
        const IF = new Promise((FF => {
          cF = FF
        }));
        this.binding = {
          done: IF,
          release: cF
        }, await (null === (FF = this.opening) || void 0 === FF ? void 0 : FF.catch((() => null)));
        const KF = this.pageCanvas;
        return this.pageCanvas = null, KF
      }
      endSession(FF) {
        var cF, IF;
        if (this.sessionEnds++, this.lastEndReturned = FF, this.endBinding(), FF) {
          try {
            var KF;
            null === (KF = this.host) || void 0 === KF || KF.detach()
          } catch (sF) {
            return void console.warn(`${UF} the session's core kept the page's renderer`, sF)
          }!0 === (null === (cF = this.host) || void 0 === cF ? void 0 : cF.attached()) && console.warn(`${UF} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (IF = this.host) || void 0 === IF ? void 0 : IF.YbF()) && (0, XF.h)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var FF;
        null === (FF = this.binding) || void 0 === FF || FF.release(), this.binding = null
      }
      async openPreview(FF, cF, IF, KF) {
        const sF = await this.renderingHost(),
          AF = this.module;
        if (null === sF || null === AF) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(sF), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(AF)
        }));
        const uF = this.nextId++,
          iF = this.deps.createCanvas(),
          [bF, oF] = (0, OF.g)(cF, IF, this.deps.dpr(), KF);
        iF.width = bF, iF.height = oF;
        if (!this.guarded((() => (AF.CuF(uF, iF), sF.open(uF, bF, oF, FF))))) throw this.hostCall(void 0, (() => {
          AF.quF(uF)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const rF = new Ac(this, sF, uF, iF, [bF, oF], this.deps);
        return this.previews.set(uF, rF), this.startFrames(), rF
      }
      prefetch(FF) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(FF) : Promise.resolve(this.module)).then((async cF => {
          null !== cF && (await (null === FF || void 0 === FF ? void 0 : FF("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(FF) {
        return this.prefetchedOr(FF, this.deps.fetchModel)
      }
      imageFile(FF) {
        return this.prefetchedOr(FF, KF.G)
      }
      prefetchedOr(FF, cF) {
        const IF = this.prefetchedFiles.get(FF);
        return void 0 === IF ? cF(FF) : IF.catch((() => cF(FF)))
      }
      async prefetchPlayerFiles() {
        const FF = this.deps.playerFile().then((FF => this.deps.files.url(FF))),
          cF = await Promise.all([FF, this.deps.images.lifeformAtlasUrl(CF.c)]).catch((() => null));
        if (null === cF) return;
        const [IF, KF] = cF, sF = (FF, cF) => {
          if (null === FF) return;
          const IF = cF(FF);
          this.prefetchedFiles.set(FF, IF), IF.catch((() => {
            this.prefetchedFiles.delete(FF)
          }))
        };
        sF(IF, (FF => this.modelFile(FF))), sF(KF, (FF => this.imageFile(FF)))
      }
      loadModule(FF) {
        return this.moduleLoad ??= this.deps.loadModule(FF).then((FF => (null === FF && (this.moduleLoad = null), FF)), (FF => {
          throw this.moduleLoad = null, FF
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((FF => {
          throw this.animationTable = null, FF
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((FF => (this.modelsFailed(FF), () => new Promise((() => {})))))
      }
      buildModel(FF, cF) {
        return this.startModels(), this.models.then((IF => IF(FF, cF))).then((FF => this.unavailable ? new Promise((() => {})) : FF))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(FF) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${UF} the model workers didn't start: models won't draw in the previews`, FF))
      }
      called(FF) {
        return 0 !== FF && this.logError(FF, 0), FF
      }
      closePreview(FF) {
        this.previews.delete(FF.id), null !== this.module && FF.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(FF) {
        if (null !== this.module && this.module !== FF) throw new Error("a second renderer module on one page");
        return this.module = FF, null === this.host && (this.host = this.guarded((() => new FF.euF)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: FF
        } = this;
        null !== FF && this.outsideCall("the game's start or end", (() => {
          FF.tbF(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: FF,
          shaderPackArgs: cF
        } = this;
        null !== FF && null !== cF && this.outsideCall("the shader pack's hand-over", (() => {
          FF.WiF(...cF) || console.warn(`${UF} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(FF, cF) {
        try {
          this.hostCall(void 0, cF)
        } catch (IF) {
          this.stop(`${FF} threw: ${(0,lF.n)(IF)}`), console.warn(`${UF} the previews stopped: ${FF} threw`, IF)
        }
      }
      async loadAnimations(FF) {
        const cF = uF(null),
          IF = this.module;
        try {
          cF.wasm = null === IF ? cF.wasm : this.hostCall(cF.wasm, (() => IF.rk()))
        } catch {}
        let KF, sF;
        try {
          KF = await this.fetchAnimationTable()
        } catch (AF) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: AF
          }, cF)
        }
        if (!this.settleIfTrapped()) {
          try {
            sF = FF.BbF(KF)
          } catch (AF) {
            if (this.stopIfTrapped(AF)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: AF
            }, cF)
          }
          sF || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, cF)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const FF = this.host;
        return null !== FF && this.guarded((() => FF.YbF())) ? FF : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var FF;
        const cF = null !== (FF = this.module) && void 0 !== FF ? FF : await this.loadModule();
        if (null === cF) return null;
        const IF = this.hostOf(cF),
          KF = () => this.guarded((() => IF.YbF()));
        if (KF()) return IF;
        if (null !== (0, aF.G)() || (0, aF.e)()) return null;
        const sF = this.deps.createCanvas();
        sF.width = 1, sF.height = 1;
        const AF = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const uF = (0, dF.c)().sampleCount;
        let iF;
        try {
          iF = await (0, tF.v)(cF, "previewRenderer", sF, uF, yF.b, AF)
        } catch (bF) {
          throw bF instanceof LF.e ? this.stopForTrap(bF) : (0, tF.s)(bF) && await this.deps.onRenderFailed("start_failed", bF), bF
        }
        return this.guarded((() => IF.giF(iF))) ? ((0, aF.t)(performance.now()), this.samples = uF, this.pageCanvas = sF, (0, XF.h)(this.registryOf(cF)), IF) : KF() ? IF : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(FF, cF) {
        for (const uF of this.previews.values()) uF.feed();
        if (this.stopped) return;
        this.module.wZ(this.deps.heldLow());
        const IF = this.deps.now(),
          KF = FF.frame(cF);
        this.costs.push(this.deps.now() - IF), this.costs.length > 120 && this.costs.shift();
        const sF = 0 !== (256 & KF),
          AF = 255 & KF;
        for (const uF of this.previews.values()) {
          if (this.stopped) return;
          uF.collect(sF)
        }
        if (!this.stopped) {
          if (0 !== (512 & KF) && this.deps.onDrew(), sF) {
            const cF = FF.ebF();
            for (let FF = 0; FF + 1 < cF.length; FF += 2) cF[FF] === VF.L.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(cF[FF], cF[FF + 1])
          }
          if (AF === NF) {
            const cF = FF.kbF(),
              IF = cF[2] === VF.Ic.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${IF})`), void this.deps.onRenderFailed(IF, void 0, cF[1], cF[2] === VF.Ic.RESTORE_LOST)
          }
          if (AF === wF) return this.stop(`renderer error ${FF.rbF()} (detail ${FF.GbF()})`), void this.deps.onFatal(FF.rbF(), FF.GbF());
          if (AF === EF) return this.stop("the page's renderer went with its session"), void console.warn(`${UF} the previews stopped: the page's renderer went with its session`);
          (0, BF.b)(cF), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? hF : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, aF.e)() && null === (0, aF.G)()
      }
      get isTrapped() {
        return null !== this.module && ((0, LF.j)(this.module) || "failed" === (0, YF.A)())
      }
      hostCall(FF, cF) {
        if (this.settleIfTrapped()) return FF;
        try {
          return cF()
        } catch (IF) {
          if (this.stopIfTrapped(IF)) return FF;
          throw IF
        }
      }
      guarded(FF) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return FF()
        } catch (cF) {
          throw this.stopIfTrapped(cF), cF
        }
      }
      registryOf(FF) {
        return {
          LuF: (cF, IF) => {
            this.hostCall(void 0, (() => {
              FF.LuF(cF, IF)
            }))
          },
          auF: cF => {
            this.hostCall(void 0, (() => {
              FF.auF(cF)
            }))
          },
          ...void 0 === FF.xuF ? {} : {
            xuF: (cF, IF) => {
              this.hostCall(void 0, (() => {
                var KF;
                null === (KF = FF.xuF) || void 0 === KF || KF.call(FF, cF, IF)
              }))
            }
          },
          ...void 0 === FF.DuF ? {} : {
            DuF: cF => {
              this.hostCall(void 0, (() => {
                var IF;
                null === (IF = FF.DuF) || void 0 === IF || IF.call(FF, cF)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(hF), (0, XF.h)(null)), !0)
      }
      stopIfTrapped(FF) {
        return !(null === this.module || !(0, LF.m)(this.module, FF)) && (this.stopForTrap(FF), !0)
      }
      stopForTrap(FF) {
        this.stop(`their module trapped: ${(0,lF.n)(FF)}`), (0, XF.h)(null), (0, HF.c)("previews", FF)
      }
      stop(FF) {
        this.stopped = !0, this.stopCause ??= FF;
        for (const cF of this.previews.values()) cF.abandon()
      }
      logError(FF, cF) {
        const IF = `${FF}:${cF}`;
        this.loggedErrors.has(IF) || (this.loggedErrors.add(IF), console.warn(`${UF} error ${FF} (detail ${cF})`))
      }
    }
    let ic = null;

    function bc() {
      return ic ??= new uc(function() {
        const FF = (0, eF.p)(zF.clientSideServerUrls.staticUrl, {
          packUrl: FF => {
            var cF, IF;
            return null !== (cF = null === (IF = CF.e.current) || void 0 === IF ? void 0 : IF.modelUrl(FF)) && void 0 !== cF ? cF : null
          }
        });
        return {
          loadModule: sc,
          startModels: async FF => {
            const {
              pageModelPool: cF
            } = await IF.e(56).then((() => IF(57481))), {
              pool: KF
            } = cF(FF);
            return (FF, cF) => KF.build(FF, cF)
          },
          fetchAnimations: async () => iF(await (0, KF.G)(cc())),
          playerFile: async () => (await (0, eF.o)()).PLAYER_FILE,
          onAnimationsFailed: (FF, cF) => {
            bF("previewAnimations", cc(), FF, cF)
          },
          provideBuiltInAnimationPack: FF => {
            kF().provide(FF)
          },
          openExtras: aF.A,
          files: FF,
          images: (0, CF.j)((0, pF.n)(FF.url), (() => CF.e.current)),
          pack: CF.e,
          game: xF.d,
          fetchModel: FF => (0, eF.l)(FF),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: FF => requestAnimationFrame(FF),
          cancelFrame: FF => {
            cancelAnimationFrame(FF)
          },
          onRenderFailed: Ic,
          onFatal: (FF, cF) => {
            console.error(`${UF} the previews stopped: renderer error ${FF} (detail ${cF})`)
          },
          onDeviceLost: () => {
            (0, aF.E)() === TF.d.webgpu && ((0, RF.f)((0, YF.R)() ? (0, tF.P)((0, YF.B)()) : null), JF.P.lost())
          },
          onDrew: () => {
            JF.P.drew(), (0, fF.r)()
          },
          frameDue: fF.y,
          heldLow: fF.v
        }
      }()), ic
    }
    var oc = IF(730),
      rc = IF(41680),
      Gc = IF(5076);
    const kc = {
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
    var Qc = IF(42191),
      Yc = IF(40278),
      zc = IF(45244);
    class Bc {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(FF, cF) {
        const IF = void 0 === FF ? null : (0, Yc.e)(FF),
          KF = void 0 === cF ? null : (0, Yc.d)(cF);
        return IF === this.pet && KF === this.aura || (this.pet = IF, this.aura = KF, this.companions = {
          pet: IF && Jc(IF),
          aura: KF && Sc(KF)
        }), this.companions
      }
    }

    function Jc(FF) {
      var cF;
      const IF = zc.COSMETIC_MODEL_KEYS.get(FF.model);
      if (void 0 === IF) return console.warn(`[bloxd-previews] pet model ${FF.model} isn't a Player attachment model`), null;
      const {
        scale: KF,
        followOffset: sF,
        yawOffset: AF,
        bobAmplitude: uF,
        bobHz: iF,
        clips: bF
      } = FF;
      return {
        model: IF,
        scale: KF,
        offset: sF,
        yawOffset: AF,
        bobAmplitude: uF,
        bobHz: iF,
        flyClip: null !== (cF = null === bF || void 0 === bF ? void 0 : bF.fly) && void 0 !== cF ? cF : null
      }
    }

    function Sc(FF) {
      const {
        opts: cF,
        half: IF
      } = (0, Qc.d)(FF);
      return {
        opts: JSON.stringify(cF),
        offset: FF.offset,
        half: IF
      }
    }
    var Vc = IF(4295),
      tc = IF(38910),
      Rc = IF(44566);
    const pc = "[bloxd-previews]",
      fc = new Uint32Array(5);

    function Mc(FF) {
      return oc.l.indexOf(FF)
    }
    const ec = new WeakSet;

    function Dc(FF) {
      const cF = (0, rc.f)(FF),
        IF = null === cF ? -1 : Lc(cF);
      return -1 !== IF ? IF : (ec.has(FF) || (ec.add(FF), console.warn(`${pc} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Lc(FF) {
      var cF;
      return null !== (cF = kc[FF]) && void 0 !== cF ? cF : -1
    }

    function Cc(FF, cF) {
      const {
        canvas: IF
      } = cF;
      IF.style.width = "100%", IF.style.height = "100%", IF.style.display = "block", FF.appendChild(IF)
    }

    function xc(FF) {
      const cF = FF.getBoundingClientRect();
      return [cF.width, cF.height]
    }
    class ac {
      constructor(FF, cF) {
        this.preview = FF, this.showView = cF
      }
      show(FF) {
        this.showView(this.preview, FF)
      }
      resize(FF, cF) {
        this.preview.resize(FF, cF)
      }
      close() {
        this.preview.close()
      }
    }
    class qc {
      constructor(FF) {
        this.preview = FF, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new Bc, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, Vc.f)(FF), this.dev = {
          canvas: () => FF.canvas,
          captureFrame: cF => (0, Rc.e)((() => FF.isClosed ? null : FF.canvas), fF.c, cF),
          isolateHead: () => {
            console.warn(`${pc} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${pc} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${pc} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = FF.untilSettled().then((() => {
          if (FF.isStopped) throw new Error(`${pc} the previews stopped before the character drew: ${FF.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(FF, cF) {
        this.cosmetics[FF] = cF, this.apply()
      }
      setNametag(FF) {
        var cF;
        if (this.nametag = FF, null === (cF = this.stopRasteringNametag) || void 0 === cF || cF.call(this), this.stopRasteringNametag = null, null === FF || void 0 === FF || !FF.name) return void this.preview.setNametag("", "null", "null");
        const IF = () => {
          this.preview.setNametag(FF.name, JSON.stringify(FF.nameColour), JSON.stringify(FF.ranks))
        };
        tc.f.untilLoadedFor(FF.name).then((() => {
          this.nametag !== FF || this.preview.isClosed || (IF(), this.stopRasteringNametag = (0, tc.d)(IF))
        }))
      }
      playEmote(FF) {
        null === FF || FF !== this.emote ? (this.emote = FF, this.apply()) : this.preview.replay()
      }
      untilDrawn(FF) {
        return this.preview.untilSettled()
      }
      setOrbit(FF) {
        let {
          yaw: cF,
          pitch: IF,
          radius: KF
        } = FF;
        const sF = this.preview.orbit;
        null !== sF && this.preview.setOrbit({
          alpha: cF,
          beta: IF,
          radius: null !== KF && void 0 !== KF ? KF : sF.radius
        })
      }
      resetCamera() {}
      resize(FF, cF, IF) {
        this.preview.resize(FF, cF, void 0, IF)
      }
      close() {
        var FF;
        null === (FF = this.stopRasteringNametag) || void 0 === FF || FF.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var FF;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), fc, null === (FF = this.emote) ? -1 : Lc(FF));
        const cF = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        cF !== this.companions && (this.companions = cF, this.preview.setCompanions(cF))
      }
    }

    function Pc(FF, cF) {
      let {
        mobType: IF,
        variation: KF,
        animation: sF
      } = cF;
      FF.setMob(Mc(IF), null !== KF && void 0 !== KF ? KF : "", 1, Dc(sF))
    }

    function Tc(FF, cF) {
      let {
        mobType: IF,
        variation: KF,
        metaInfo: sF,
        tamed: AF
      } = cF;
      FF.setPet(Mc(IF), KF, sF, AF)
    }
    const dc = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Xc {
      constructor(FF, cF, IF, KF) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, FF(IF.width, KF[1], KF).then((FF => {
          if (this.closed) return void FF.close();
          const {
            style: IF
          } = FF.canvas;
          IF.position = "absolute", IF.top = "0", IF.visibility = "hidden", Cc(cF, FF), this.preview = FF, this.apply()
        })).catch((FF => {
          console.error(`${pc} couldn't open a lineup figure`, FF)
        }))
      }
      update(FF, cF, IF, KF, sF) {
        this.figure = FF, this.shown = cF, this.order = IF, this.span = KF, this.lineup = sF, this.apply()
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.preview) || void 0 === FF || FF.close(), this.preview = null
      }
      apply() {
        var FF;
        const {
          preview: cF,
          figure: IF,
          lineup: KF
        } = this;
        if (null === cF || null === IF) return;
        if (this.given !== IF) {
          var sF;
          this.given = IF, this.loaded = !1;
          const FF = null === IF.pD ? 0 : null !== (sF = (0, Gc.e)(IF.pD)) && void 0 !== sF ? sF : 0;
          cF.setFigure(function(FF) {
            return JSON.stringify(Object.fromEntries(FF.cosmetics))
          }(IF), FF, Dc(IF.animation), IF.size), cF.untilSettled().then((() => {
            this.given === IF && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: AF,
          width: uF
        } = this.span;
        cF.resize(uF, KF[1], KF);
        const {
          style: iF
        } = cF.canvas;
        iF.top = -(null !== (FF = IF.lift) && void 0 !== FF ? FF : 0) * KF[1] + "px", iF.left = `${AF}px`, iF.width = `${uF}px`, iF.zIndex = this.order, iF.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class yc {
      constructor(FF, cF) {
        this.open = cF, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = xc(FF), this.layer = document.createElement("div");
        const {
          style: IF
        } = this.layer;
        IF.position = "relative", IF.isolation = "isolate", IF.overflow = "hidden", IF.width = "100%", IF.height = "100%", IF.pointerEvents = "none", FF.appendChild(this.layer)
      }
      show(FF) {
        this.view = FF, this.place()
      }
      resize(FF, cF) {
        this.size = [FF, cF], this.place()
      }
      close() {
        for (const FF of this.figures) FF.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: FF,
          shown: cF
        } = this.view;
        for (const KF of this.figures.splice(FF.length)) KF.close();
        const {
          size: IF
        } = this;
        FF.forEach(((KF, sF) => {
          var AF;
          const uF = function(FF, cF, IF, KF) {
            let [sF, AF] = KF;
            const uF = (FF + .5) * sF / cF,
              iF = Math.min(Math.max(sF / cF, 2 * IF * AF), 2 * Math.max(uF, sF - uF));
            return {
              left: uF - iF / 2,
              width: iF
            }
          }(sF, FF.length, function(FF) {
            let {
              animation: cF,
              size: IF
            } = FF;
            const {
              aimed: KF,
              ready: sF
            } = dc;
            return (Dc(cF) === kc.gunAimed ? KF : sF) * IF
          }(KF), IF);
          this.figures[sF] ??= new Xc(this.open, this.layer, uF, IF), this.figures[sF].update(KF, null !== (AF = cF[sF]) && void 0 !== AF && AF, function(FF, cF) {
            return String(Math.round(1e3 * FF) + cF)
          }(KF.size, sF), uF, IF)
        }))
      }
    }
    const lc = {
      player: nF,
      store: ZF,
      showcase: jF
    };
    class Hc {
      constructor(FF) {
        this.page = FF, this.client = "wasm"
      }
      async openMob(FF) {
        return new ac(await this.open(FF, mF), Pc)
      }
      async openPet(FF) {
        return new ac(await this.open(FF, mF), Tc)
      }
      openMobLineup(FF) {
        return new yc(FF, ((FF, cF, IF) => this.page.openPreview(mF, FF, cF, IF)))
      }
      async openCharacter(FF, cF) {
        return new qc(await this.open(FF, lc[cF]))
      }
      async open(FF, cF) {
        const [IF, KF] = xc(FF), sF = await this.page.openPreview(cF, IF, KF);
        return Cc(FF, sF), sF
      }
    }
  },
  55900: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/builtInAnimations.anim.c5a389a4ef4882e37d4e.gz"
  },
  55905: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/previewAnimations.dat.58e635794ca8c841f28b.gz"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);