export const id = 79;
export const ids = [79];
export const modules = {
  42279: (ss, Ms, qs) => {
    function Ps(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function as(ss) {
      const Ms = ss.particles;
      return {
        opts: {
          texture: Ms.texture,
          capacity: Ms.capacity,
          minLifeTime: Ms.minLifeTime,
          maxLifeTime: Ms.maxLifeTime,
          minSize: Ms.minSize,
          maxSize: Ms.maxSize,
          minEmitPower: Ms.minEmitPower,
          maxEmitPower: Ms.maxEmitPower,
          emitRate: Ms.emitRate,
          gravity: Ps(Ms.gravity),
          dir1: Ps(Ms.dir1),
          dir2: Ps(Ms.dir2),
          colorGradients: Ms.colorGradients,
          blendMode: Ms.blendMode
        },
        half: [Ms.width / 2, Ms.height / 2, Ms.depth / 2]
      }
    }
    qs.d(Ms, {
      e: () => as
    })
  },
  40284: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      e: () => Fs,
      f: () => vs,
      g: () => bs
    });
    var Ps = qs(110);
    const as = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ys = "PetRoot";
    let bs = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gs = as;
    new Map, new Map, new Map;

    function vs(ss) {
      var Ms;
      return null !== (Ms = (0, Ps.b)(bs, ss)) && void 0 !== Ms ? Ms : null
    }

    function Fs(ss) {
      var Ms;
      return null !== (Ms = (0, Ps.b)(gs, ss)) && void 0 !== Ms ? Ms : null
    }
  },
  41740: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      e: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss, Ms) {
      return Ps.set(ss, Ms), ss
    }

    function Ys(ss) {
      var Ms;
      return null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : null
    }
  },
  44663: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      return new Promise((Ps => {
        const as = setTimeout((() => {
            Ys(), Ps(null)
          }), qs),
          Ys = Ms((() => {
            clearTimeout(as);
            const Ms = ss();
            Ps(null === Ms ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const Ms = document.createElement("canvas");
              Ms.width = ss.width, Ms.height = ss.height;
              const qs = Ms.getContext("2d");
              return qs ? (qs.drawImage(ss, 0, 0), Ms) : null
            }(Ms))
          }))
      }))
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  38730: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      h: () => Ys
    });
    const Ps = 4e5,
      as = 2;

    function Ys(ss, Ms, qs) {
      let [Ys, bs] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Ms], gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ps, vs = Math.min(Number.isFinite(qs) && qs > 0 ? qs : 1, as);
      const Fs = Math.max(0, Ys, ss) * Math.max(0, bs, Ms) * vs * vs;
      return Fs > gs && (vs *= Math.sqrt(gs / Fs)), [Math.max(1, Math.floor(Math.max(0, ss) * vs)), Math.max(1, Math.floor(Math.max(0, Ms) * vs))]
    }
  },
  56034: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      WasmPreviewHost: () => RM,
      pageBuiltInAnimationPack: () => ds,
      pagePreviews: () => zM,
      previewModule: () => qM
    });
    var Ps = qs(2797),
      as = qs(774);
    const Ys = "[bloxd-wasm-client]";

    function bs(ss) {
      const Ms = {
        wasm: "unknown",
        client: String(as.b)
      };
      try {
        var qs;
        Ms.wasm = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.RX()) && void 0 !== qs ? qs : Ms.wasm
      } catch {}
      return Ms
    }
    async function gs(ss) {
      if (ss.length < 2 || 31 !== ss[0] || 139 !== ss[1]) return ss;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Ms
        } = await Promise.resolve().then((() => qs(4529)));
        return Ms(ss)
      }
      const Ms = new Blob([ss]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Ms).arrayBuffer())
    }

    function vs(ss, Ms, Ps, as) {
      Promise.resolve().then((() => qs(38943))).then((qs => {
        let {
          reportDataLoadFailure: Ys
        } = qs;
        Ys(ss, Ms, Ps, as)
      }), (Ms => {
        console.warn(`${Ys} ${ss} didn't load, and the report couldn't be sent`, Ps.error, Ms)
      }))
    }
    const Fs = [3e4, 12e4, 3e5];
    class zs {
      constructor(ss) {
        this.deps = ss, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((ss => {
          this.resolveSet = ss
        }))
      }
      provide(ss) {
        return this.loading ??= this.load(ss), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(ss) {
        const Ms = bs(ss),
          qs = await async function(ss, Ms) {
            let qs;
            try {
              qs = await ss()
            } catch (Ps) {
              return {
                stage: "fetch",
                error: Ps
              }
            }
            try {
              return Ms(qs) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Ps) {
              return {
                stage: "decode",
                error: Ps
              }
            }
          }((() => this.deps.fetch()), (Ms => {
            const qs = ss.Fgs(Ms);
            return qs && this.resolveSet(Ms), qs
          }));
        if (null !== qs) {
          if ("fetch" === qs.stage) {
            this.loading = null;
            const Ms = Fs[this.retries++];
            void 0 !== Ms && this.deps.later((() => {
              this.provide(ss)
            }), Ms)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(qs, Ms))
        }
      }
    }
    let Xs = null;

    function ds() {
      return Xs ??= new zs({
        fetch: async () => gs(await (0, Ps.G)(os(), {
          priority: "low"
        })),
        onFailed: (ss, Ms) => {
          vs("builtInAnimations", os(), ss, Ms)
        },
        later: (ss, Ms) => {
          setTimeout(ss, Ms)
        }
      }), Xs
    }

    function os() {
      return qs(56036)
    }
    var Bs = qs(2794),
      Os = qs(1480),
      is = qs(1014),
      Ds = qs(1011),
      ts = qs(1048),
      Gs = qs(6510),
      Zs = qs(38892),
      Us = qs(38913),
      Qs = qs(44291),
      Ws = (qs(38974), qs(38728)),
      Es = qs(39039),
      cs = qs(39046),
      Ss = qs(39049),
      ps = qs(38896),
      Hs = qs(44311),
      Ks = qs(44315),
      ns = qs(38888),
      Is = qs(44212),
      ks = qs(44236),
      xs = qs(39064),
      Ls = qs(44240),
      Ts = qs(44307),
      ls = qs(38740),
      As = qs(38662),
      fs = qs(2788),
      Rs = qs(38730);
    const ys = "[bloxd-previews]",
      Cs = "their module trapped elsewhere",
      es = 0,
      hs = 1,
      Ns = 2,
      us = 3,
      Vs = 1,
      ws = 2,
      rs = 3,
      ms = 0,
      sM = 1,
      MM = 2;

    function qM(ss) {
      const Ms = ss,
        qs = (0, Zs.R)(ss),
        Ps = (0, Zs.m)(ss);
      return null !== qs && null !== Ps && "function" === typeof Ms.qgs && "function" === typeof Ms.Ygs && "function" === typeof Ms.vgs && "function" === typeof Ms.fC ? Ms : null
    }

    function PM() {
      return qs(56041)
    }
    async function aM(ss, Ms, Ps) {
      var as;
      let Ys = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ss && (0, ns.x)();
      const gs = await (0, ns.P)();
      if (null === gs || (0, Zs.p)(gs) || (0, ns.e)()) return;
      const vs = "webgpu" === gs.backend;
      if (!vs && "lost" !== ss) return;
      const Fs = vs && (0, Ds.m)(gs.adapter, null !== Ps && void 0 !== Ps ? Ps : null, "lost" === ss, Ys),
        zs = null !== (as = "lost" === ss ? (0, Us.l)((0, Bs.T)() ? (0, Zs.R)((0, Bs.F)()) : null) : void 0) && void 0 !== as ? as : Ms,
        Xs = vs ? (0, Zs.ab)(ss, void 0, (0, Us.e)(zs)) : (0, ts.v)() ? null : ts.i;
      if (null === Xs) {
        (0, ns.s)();
        try {
          await async function(ss, Ms, Ps, as, Ys) {
            let {
              restoreLost: gs,
              adapterRemembered: vs
            } = Ys;
            const Fs = (0, Bs.T)(),
              {
                flushCrashReports: zs,
                reportRenderReload: Xs
              } = await Promise.resolve().then((() => qs(38943)));
            Xs(ss.backend, as, bs(Fs ? (0, Bs.F)() : null), {
              from: "home",
              cause: Ms,
              restoreLost: gs,
              adapterRemembered: vs,
              ...YM(ss, Ms, Ps)
            }), await zs(ks.d)
          }(gs, ss, zs, null !== Ps && void 0 !== Ps ? Ps : "start_failed" === ss ? 0 : 1, {
            restoreLost: Ys,
            adapterRemembered: Fs
          })
        } catch (os) {
          console.warn(`${ys} ${gs.backend} failed at home (${ss}), and its report couldn't be sent`, os)
        }(0, ks.j)()
      } else {
        var ds;
        const Ms = YM(gs, ss, zs),
          Ps = `${vs?"WebGPU":"WebGL"} failed at home (${ss}${void 0===Ms.error?"":`: ${Ms.error instanceof Error?Ms.error.message:(0,As.l)(Ms.error)}`}) and ${Xs}`;
        console.warn(`${ys} ${Ps}: the previews stop`, null !== (ds = Ms.error) && void 0 !== ds ? ds : ""), (0, ns.t)({
          why: Ps,
          webgpu: vs
        });
        try {
          const {
            countRenderLost: Ps
          } = await Promise.resolve().then((() => qs(38943)));
          Ps(ss, Ms.error, Ms.context)
        } catch (Os) {
          console.warn(`${ys} ${gs.backend} failed at home (${ss}), and its count couldn't be sent`, Os)
        }
      }
    }

    function YM(ss, Ms, qs) {
      let {
        adapter: Ps
      } = ss;
      return {
        error: qs,
        context: {
          adapter: Ps,
          boundAtMs: "start_failed" === Ms ? null : (0, ns.H)(),
          indirectHangs: (0, ns.y)(),
          restoresSkipped: (0, ns.L)()
        }
      }
    }
    async function bM(ss) {
      if (!(0, Bs.T)()) {
        await (null === ss || void 0 === ss ? void 0 : ss("renderer pick", {
          longStep: !0
        }));
        const Ms = await (0, ns.P)();
        if (null === Ms || (0, Zs.p)(Ms)) return null;
        const qs = await Ms.load();
        if (await (null === ss || void 0 === ss ? void 0 : ss("renderer instantiation", {
            longStep: !0
          })), await (0, Is.e)(qs), !(0, Bs.T)()) return null
      }
      return qM((0, Bs.F)())
    }
    class gM {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.page = ss, this.host = Ms, this.id = qs, this.canvas = Ps, this.size = as, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const bs = {
            ...Ys.images,
            glbUrl: ss => {
              var Ms;
              return null !== (Ms = this.models.drawnUrl(ss)) && void 0 !== Ms ? Ms : Ys.images.glbUrl(ss)
            }
          },
          gs = Ms => ss.modelFile(Ms);
        this.images = new Qs.g(bs, (ss => {
          console.warn(`${ys} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
        }), {
          fetchFile: gs,
          fetchImage: Ms => ss.imageFile(Ms)
        }), ss.startModels(), this.models = new Es.i(Ys.files, ((Ms, qs) => ss.buildModel(Ms, qs)), (ss => {
          console.warn(`${ys} model file ${ss.file} (${ss.url}) failed`, ss.error)
        }), {
          fetchFile: gs,
          onWritten: (ss, Ms) => {
            this.images.glbWritten(ss, Ms)
          },
          onTaken: (ss, Ms) => {
            this.images.glbTaken(ss, Ms)
          }
        }), this.write = (ss, Ms, qs) => {
          if (this.closed) return !0;
          if (ss === Es.d) {
            const ss = new DataView(qs.buffer, qs.byteOffset, Ss.e),
              Ps = ss.getUint32(0, !0),
              as = ss.getUint32(Ss.f, !0),
              Ys = this.page.hostCall(MM, (() => this.host.Vvs(this.id, Ps, Ms, qs.subarray(Ss.e))));
            return this.outcomes.push([as, Ys]), !0
          }
          return ss === Qs.e && (this.page.hostCall(void 0, (() => {
            this.host.rvs(this.id, qs)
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
      resize(ss, Ms, qs, Ps) {
        if (this.closed) return;
        const [as, Ys] = (0, Rs.h)(ss, Ms, this.page.dpr(), qs, Ps);
        as === this.size[0] && Ys === this.size[1] || (this.size = [as, Ys], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, as, Ys)
        })))
      }
      setMob(ss, Ms, qs, Ps) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.PFs(this.id, ss, Ms, qs, Ps))))
      }
      setPet(ss, Ms, qs, Ps) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.bFs(this.id, ss, Ms, qs, Ps))))
      }
      setPlayer(ss, Ms, qs) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.sFs(this.id, ss, Ms, qs))))
      }
      setCompanions(ss) {
        var Ms;
        let {
          pet: qs,
          aura: Ps
        } = ss;
        if (this.closed) return;
        const as = null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.model) && void 0 !== Ms ? Ms : -1,
          Ys = new Float64Array(qs ? [qs.scale, ...qs.offset, qs.yawOffset, qs.bobAmplitude, qs.bobHz] : []),
          bs = new Float64Array(Ps ? [...Ps.offset, ...Ps.half] : []);
        this.page.hostCall(void 0, (() => {
          var ss, Ms;
          this.host.mvs(this.id, as, Ys, null !== (ss = null === qs || void 0 === qs ? void 0 : qs.flyClip) && void 0 !== ss ? ss : "", null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.opts) && void 0 !== Ms ? Ms : "", bs)
        }))
      }
      setNametag(ss, Ms, qs) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.aFs(this.id, ss, Ms, qs)
        }))
      }
      setFigure(ss, Ms, qs, Ps) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.MFs(this.id, ss, Ms, qs, Ps))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ss = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ss || ss.length < 3 ? null : {
          alpha: ss[0],
          beta: ss[1],
          radius: ss[2]
        }
      }
      setOrbit(ss) {
        let {
          alpha: Ms,
          beta: qs,
          radius: Ps
        } = ss;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.YFs(this.id, Ms, qs, Ps)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((ss => {
          this.settled.push(ss)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, Hs.i)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [ss, Ms] of this.outcomes) {
          const qs = Ms === ms ? [] : [Ms === sM ? ss : (ss | Es.g) >>> 0];
          this.models.taken(ss, qs)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ss) {
        let Ms = !1;
        if (ss) {
          const ss = this.host.zFs(this.id);
          for (const Ms of ss) this.models.request(Ms);
          const qs = this.host.FFs(this.id);
          qs.length > 0 && this.images.onEvent(qs), Ms = ss.length > 0 || qs.length > 0
        }
        const qs = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          Ps = Ms || qs > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = Ps ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(ss) {
        this.page.hostCall(void 0, (() => {
          const Ms = this.host.close(this.id);
          Ms.length > 0 && this.images.onEvent(Ms), this.page.isTrapped || ss.vgs(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ss = this.settled;
        this.settled = [];
        for (const Ms of ss) Ms()
      }
    }
    class vM {
      constructor(ss) {
        this.deps = ss, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ss => {
            this.modelsFailed(ss)
          },
          onWorkerLost: ss => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${ys} a model worker was lost: ${ss}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.WB = {
          setShaderPack: (ss, Ms, qs, Ps, as) => (this.shaderPackArgs = [ss, Ms, qs, Ps, as], this.handOverShaderPack(), !0)
        }, this.frame = ss => {
          this.frameId = null;
          const Ms = this.host;
          if (null !== Ms && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(ss)) try {
              this.drawFrame(Ms, ss)
            } catch (qs) {
              if (!this.stopIfTrapped(qs) && (this.stop(`their frame threw: ${(0,As.l)(qs)}`), (0, Zs.s)(qs))) return void this.deps.onRenderFailed("frames_refused", qs);
              console.warn(`${ys} the previews stopped: their frame threw`, qs)
            } else this.startFrames()
        }, ss.pack.onChange((() => {
          this.packChanged()
        })), ss.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const ss of this.previews.values()) ss.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.host) || void 0 === Ms ? void 0 : Ms.attached()) && void 0 !== ss && ss
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ss, Ms) => ss + Ms), 0) / this.costs.length
      }
      async bindSession(ss, Ms, qs) {
        const Ps = this.binding,
          as = this.sessionEnds;
        try {
          const Ys = this.hostOf(ss);
          if (!Ys.wvs()) {
            const Ms = (0, Ls.e)().sampleCount,
              bs = await qs(Ms);
            if (this.sessionEnds !== as) return this.keepRendererOfEndedSession(ss, Ys, bs, Ms, Ps), Ms;
            if (!Ys.Hvs(bs)) throw new Error("the page has a renderer already");
            (0, ns.u)(performance.now()), this.samples = Ms, (0, Ts.g)((0, Zs.m)(ss))
          }
          if (!Ys.attach(Ms)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Ps && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ss, Ms, qs, Ps, as) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== as) try {
          qs.free()
        } catch (Ys) {
          console.warn(`${ys} an ended session's renderer didn't free`, Ys)
        } else Ms.Hvs(qs) && ((0, ns.u)(performance.now()), this.samples = Ps, (0, Ts.g)(this.registryOf(ss)))
      }
      async beginSession() {
        var ss;
        let Ms = () => {};
        const qs = new Promise((ss => {
          Ms = ss
        }));
        this.binding = {
          done: qs,
          release: Ms
        }, await (null === (ss = this.opening) || void 0 === ss ? void 0 : ss.catch((() => null)));
        const Ps = this.pageCanvas;
        return this.pageCanvas = null, Ps
      }
      endSession(ss) {
        var Ms, qs;
        if (this.sessionEnds++, this.lastEndReturned = ss, this.endBinding(), ss) {
          try {
            var Ps;
            null === (Ps = this.host) || void 0 === Ps || Ps.detach()
          } catch (as) {
            return void console.warn(`${ys} the session's core kept the page's renderer`, as)
          }!0 === (null === (Ms = this.host) || void 0 === Ms ? void 0 : Ms.attached()) && console.warn(`${ys} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (qs = this.host) || void 0 === qs ? void 0 : qs.wvs()) && (0, Ts.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ss;
        null === (ss = this.binding) || void 0 === ss || ss.release(), this.binding = null
      }
      async openPreview(ss, Ms, qs, Ps) {
        const as = await this.renderingHost(),
          Ys = this.module;
        if (null === as || null === Ys) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(as), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Ys)
        }));
        const bs = this.nextId++,
          gs = this.deps.createCanvas(),
          [vs, Fs] = (0, Rs.h)(Ms, qs, this.deps.dpr(), Ps);
        gs.width = vs, gs.height = Fs;
        if (!this.guarded((() => (Ys.Ygs(bs, gs), as.open(bs, vs, Fs, ss))))) throw this.hostCall(void 0, (() => {
          Ys.vgs(bs)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const zs = new gM(this, as, bs, gs, [vs, Fs], this.deps);
        return this.previews.set(bs, zs), this.startFrames(), zs
      }
      prefetch(ss) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ss) : Promise.resolve(this.module)).then((async Ms => {
          null !== Ms && (await (null === ss || void 0 === ss ? void 0 : ss("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ss) {
        return this.prefetchedOr(ss, this.deps.fetchModel)
      }
      imageFile(ss) {
        return this.prefetchedOr(ss, Ps.G)
      }
      prefetchedOr(ss, Ms) {
        const qs = this.prefetchedFiles.get(ss);
        return void 0 === qs ? Ms(ss) : qs.catch((() => Ms(ss)))
      }
      async prefetchPlayerFiles() {
        const ss = this.deps.playerFile().then((ss => this.deps.files.url(ss))),
          Ms = await Promise.all([ss, this.deps.images.lifeformAtlasUrl(Hs.e)]).catch((() => null));
        if (null === Ms) return;
        const [qs, Ps] = Ms, as = (ss, Ms) => {
          if (null === ss) return;
          const qs = Ms(ss);
          this.prefetchedFiles.set(ss, qs), qs.catch((() => {
            this.prefetchedFiles.delete(ss)
          }))
        };
        as(qs, (ss => this.modelFile(ss))), as(Ps, (ss => this.imageFile(ss)))
      }
      loadModule(ss) {
        return this.moduleLoad ??= this.deps.loadModule(ss).then((ss => (null === ss && (this.moduleLoad = null), ss)), (ss => {
          throw this.moduleLoad = null, ss
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ss => {
          throw this.animationTable = null, ss
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ss => (this.modelsFailed(ss), () => new Promise((() => {})))))
      }
      buildModel(ss, Ms) {
        return this.startModels(), this.models.then((qs => qs(ss, Ms))).then((ss => this.unavailable ? new Promise((() => {})) : ss))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ss) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${ys} the model workers didn't start: models won't draw in the previews`, ss))
      }
      called(ss) {
        return 0 !== ss && this.logError(ss, 0), ss
      }
      closePreview(ss) {
        this.previews.delete(ss.id), null !== this.module && ss.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ss) {
        if (null !== this.module && this.module !== ss) throw new Error("a second renderer module on one page");
        return this.module = ss, null === this.host && (this.host = this.guarded((() => new ss.qgs)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ss
        } = this;
        null !== ss && this.outsideCall("the game's start or end", (() => {
          ss.qFs(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ss,
          shaderPackArgs: Ms
        } = this;
        null !== ss && null !== Ms && this.outsideCall("the shader pack's hand-over", (() => {
          ss.Kvs(...Ms) || console.warn(`${ys} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(ss, Ms) {
        try {
          this.hostCall(void 0, Ms)
        } catch (qs) {
          this.stop(`${ss} threw: ${(0,As.l)(qs)}`), console.warn(`${ys} the previews stopped: ${ss} threw`, qs)
        }
      }
      async loadAnimations(ss) {
        const Ms = bs(null),
          qs = this.module;
        try {
          Ms.wasm = null === qs ? Ms.wasm : this.hostCall(Ms.wasm, (() => qs.RX()))
        } catch {}
        let Ps, as;
        try {
          Ps = await this.fetchAnimationTable()
        } catch (Ys) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Ys
          }, Ms)
        }
        if (!this.settleIfTrapped()) {
          try {
            as = ss.jvs(Ps)
          } catch (Ys) {
            if (this.stopIfTrapped(Ys)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Ys
            }, Ms)
          }
          as || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Ms)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const ss = this.host;
        return null !== ss && this.guarded((() => ss.wvs())) ? ss : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ss;
        const Ms = null !== (ss = this.module) && void 0 !== ss ? ss : await this.loadModule();
        if (null === Ms) return null;
        const qs = this.hostOf(Ms),
          Ps = () => this.guarded((() => qs.wvs()));
        if (Ps()) return qs;
        if (null !== (0, ns.F)() || (0, ns.e)()) return null;
        const as = this.deps.createCanvas();
        as.width = 1, as.height = 1;
        const Ys = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const bs = (0, Ls.e)().sampleCount;
        let gs;
        try {
          gs = await (0, Zs.y)(Ms, "previewRenderer", as, bs, ls.d, Ys)
        } catch (vs) {
          throw vs instanceof ps.e ? this.stopForTrap(vs) : (0, Zs.u)(vs) && await this.deps.onRenderFailed("start_failed", vs), vs
        }
        return this.guarded((() => qs.Hvs(gs))) ? ((0, ns.u)(performance.now()), this.samples = bs, this.pageCanvas = as, (0, Ts.g)(this.registryOf(Ms)), qs) : Ps() ? qs : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ss, Ms) {
        for (const bs of this.previews.values()) bs.feed();
        if (this.stopped) return;
        this.module.fC(this.deps.heldLow());
        const qs = this.deps.now(),
          Ps = ss.frame(Ms);
        this.costs.push(this.deps.now() - qs), this.costs.length > 120 && this.costs.shift();
        const as = 0 !== (256 & Ps),
          Ys = 255 & Ps;
        for (const bs of this.previews.values()) {
          if (this.stopped) return;
          bs.collect(as)
        }
        if (!this.stopped) {
          if (0 !== (512 & Ps) && this.deps.onDrew(), as) {
            const Ms = ss.vFs();
            for (let ss = 0; ss + 1 < Ms.length; ss += 2) Ms[ss] === Gs.M.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(Ms[ss], Ms[ss + 1])
          }
          if (Ys === Vs) {
            const Ms = ss.Nvs(),
              qs = Ms[2] === Gs.od.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${qs})`), void this.deps.onRenderFailed(qs, void 0, Ms[1], Ms[2] === Gs.od.RESTORE_LOST)
          }
          if (Ys === ws) return this.stop(`renderer error ${ss.evs()} (detail ${ss.hvs()})`), void this.deps.onFatal(ss.evs(), ss.hvs());
          if (Ys === rs) return this.stop("the page's renderer went with its session"), void console.warn(`${ys} the previews stopped: the page's renderer went with its session`);
          (0, is.e)(Ms), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Cs : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, ns.e)() && null === (0, ns.F)()
      }
      get isTrapped() {
        return null !== this.module && ((0, ps.i)(this.module) || "failed" === (0, Bs.E)())
      }
      hostCall(ss, Ms) {
        if (this.settleIfTrapped()) return ss;
        try {
          return Ms()
        } catch (qs) {
          if (this.stopIfTrapped(qs)) return ss;
          throw qs
        }
      }
      guarded(ss) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ss()
        } catch (Ms) {
          throw this.stopIfTrapped(Ms), Ms
        }
      }
      registryOf(ss) {
        return {
          ags: (Ms, qs) => {
            this.hostCall(void 0, (() => {
              ss.ags(Ms, qs)
            }))
          },
          ggs: Ms => {
            this.hostCall(void 0, (() => {
              ss.ggs(Ms)
            }))
          },
          ...void 0 === ss.bgs ? {} : {
            bgs: (Ms, qs) => {
              this.hostCall(void 0, (() => {
                var Ps;
                null === (Ps = ss.bgs) || void 0 === Ps || Ps.call(ss, Ms, qs)
              }))
            }
          },
          ...void 0 === ss.Pgs ? {} : {
            Pgs: Ms => {
              this.hostCall(void 0, (() => {
                var qs;
                null === (qs = ss.Pgs) || void 0 === qs || qs.call(ss, Ms)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Cs), (0, Ts.g)(null)), !0)
      }
      stopIfTrapped(ss) {
        return !(null === this.module || !(0, ps.m)(this.module, ss)) && (this.stopForTrap(ss), !0)
      }
      stopForTrap(ss) {
        this.stop(`their module trapped: ${(0,As.l)(ss)}`), (0, Ts.g)(null), (0, fs.g)("previews", ss)
      }
      stop(ss) {
        this.stopped = !0, this.stopCause ??= ss;
        for (const Ms of this.previews.values()) Ms.abandon()
      }
      logError(ss, Ms) {
        const qs = `${ss}:${Ms}`;
        this.loggedErrors.has(qs) || (this.loggedErrors.add(qs), console.warn(`${ys} error ${ss} (detail ${Ms})`))
      }
    }
    let FM = null;

    function zM() {
      return FM ??= new vM(function() {
        const ss = (0, cs.p)(Os.clientSideServerUrls.staticUrl, {
          packUrl: ss => {
            var Ms, qs;
            return null !== (Ms = null === (qs = Hs.h.current) || void 0 === qs ? void 0 : qs.modelUrl(ss)) && void 0 !== Ms ? Ms : null
          }
        });
        return {
          loadModule: bM,
          startModels: async ss => {
            const {
              pageModelPool: Ms
            } = await qs.e(56).then((() => qs(57544))), {
              pool: Ps
            } = Ms(ss);
            return (ss, Ms) => Ps.build(ss, Ms)
          },
          fetchAnimations: async () => gs(await (0, Ps.G)(PM())),
          playerFile: async () => (await (0, cs.l)()).PLAYER_FILE,
          onAnimationsFailed: (ss, Ms) => {
            vs("previewAnimations", PM(), ss, Ms)
          },
          provideBuiltInAnimationPack: ss => {
            ds().provide(ss)
          },
          openExtras: ns.z,
          files: ss,
          images: (0, Hs.j)((0, Qs.n)(ss.url), (() => Hs.h.current)),
          pack: Hs.h,
          game: Ks.d,
          fetchModel: ss => (0, cs.h)(ss),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ss => requestAnimationFrame(ss),
          cancelFrame: ss => {
            cancelAnimationFrame(ss)
          },
          onRenderFailed: aM,
          onFatal: (ss, Ms) => {
            console.error(`${ys} the previews stopped: renderer error ${ss} (detail ${Ms})`)
          },
          onDeviceLost: () => {
            (0, ns.D)() === xs.c.webgpu && ((0, Us.i)((0, Bs.T)() ? (0, Zs.R)((0, Bs.F)()) : null), Ds.z.lost())
          },
          onDrew: () => {
            Ds.z.drew(), (0, Ws.r)()
          },
          frameDue: Ws.w,
          heldLow: Ws.t
        }
      }()), FM
    }
    var XM = qs(758),
      dM = qs(41740),
      oM = qs(5124);
    const BM = {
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
    var OM = qs(42279),
      JM = qs(40284),
      iM = qs(45351);
    class DM {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ss, Ms) {
        const qs = void 0 === ss ? null : (0, JM.f)(ss),
          Ps = void 0 === Ms ? null : (0, JM.e)(Ms);
        return qs === this.pet && Ps === this.aura || (this.pet = qs, this.aura = Ps, this.companions = {
          pet: qs && tM(qs),
          aura: Ps && GM(Ps)
        }), this.companions
      }
    }

    function tM(ss) {
      var Ms;
      const qs = iM.COSMETIC_MODEL_KEYS.get(ss.model);
      if (void 0 === qs) return console.warn(`[bloxd-previews] pet model ${ss.model} isn't a Player attachment model`), null;
      const {
        scale: Ps,
        followOffset: as,
        yawOffset: Ys,
        bobAmplitude: bs,
        bobHz: gs,
        clips: vs
      } = ss;
      return {
        model: qs,
        scale: Ps,
        offset: as,
        yawOffset: Ys,
        bobAmplitude: bs,
        bobHz: gs,
        flyClip: null !== (Ms = null === vs || void 0 === vs ? void 0 : vs.fly) && void 0 !== Ms ? Ms : null
      }
    }

    function GM(ss) {
      const {
        opts: Ms,
        half: qs
      } = (0, OM.e)(ss);
      return {
        opts: JSON.stringify(Ms),
        offset: ss.offset,
        half: qs
      }
    }
    var ZM = qs(4323),
      UM = qs(38841),
      QM = qs(44663);
    const WM = "[bloxd-previews]",
      EM = new Uint32Array(5);

    function cM(ss) {
      return XM.o.indexOf(ss)
    }
    const SM = new WeakSet;

    function pM(ss) {
      const Ms = (0, dM.e)(ss),
        qs = null === Ms ? -1 : HM(Ms);
      return -1 !== qs ? qs : (SM.has(ss) || (SM.add(ss), console.warn(`${WM} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function HM(ss) {
      var Ms;
      return null !== (Ms = BM[ss]) && void 0 !== Ms ? Ms : -1
    }

    function KM(ss, Ms) {
      const {
        canvas: qs
      } = Ms;
      qs.style.width = "100%", qs.style.height = "100%", qs.style.display = "block", ss.appendChild(qs)
    }

    function nM(ss) {
      const Ms = ss.getBoundingClientRect();
      return [Ms.width, Ms.height]
    }
    class IM {
      constructor(ss, Ms) {
        this.preview = ss, this.showView = Ms
      }
      show(ss) {
        this.showView(this.preview, ss)
      }
      resize(ss, Ms) {
        this.preview.resize(ss, Ms)
      }
      close() {
        this.preview.close()
      }
    }
    class kM {
      constructor(ss) {
        this.preview = ss, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new DM, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, ZM.f)(ss), this.dev = {
          canvas: () => ss.canvas,
          captureFrame: Ms => (0, QM.e)((() => ss.isClosed ? null : ss.canvas), Ws.c, Ms),
          isolateHead: () => {
            console.warn(`${WM} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${WM} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${WM} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ss.untilSettled().then((() => {
          if (ss.isStopped) throw new Error(`${WM} the previews stopped before the character drew: ${ss.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ss, Ms) {
        this.cosmetics[ss] = Ms, this.apply()
      }
      setNametag(ss) {
        var Ms;
        if (this.nametag = ss, null === (Ms = this.stopRasteringNametag) || void 0 === Ms || Ms.call(this), this.stopRasteringNametag = null, null === ss || void 0 === ss || !ss.name) return void this.preview.setNametag("", "null", "null");
        const qs = () => {
          this.preview.setNametag(ss.name, JSON.stringify(ss.nameColour), JSON.stringify(ss.ranks))
        };
        UM.l.untilLoadedFor(ss.name).then((() => {
          this.nametag !== ss || this.preview.isClosed || (qs(), this.stopRasteringNametag = (0, UM.h)(qs))
        }))
      }
      playEmote(ss) {
        null === ss || ss !== this.emote ? (this.emote = ss, this.apply()) : this.preview.replay()
      }
      untilDrawn(ss) {
        return this.preview.untilSettled()
      }
      setOrbit(ss) {
        let {
          yaw: Ms,
          pitch: qs,
          radius: Ps
        } = ss;
        const as = this.preview.orbit;
        null !== as && this.preview.setOrbit({
          alpha: Ms,
          beta: qs,
          radius: null !== Ps && void 0 !== Ps ? Ps : as.radius
        })
      }
      resetCamera() {}
      resize(ss, Ms, qs) {
        this.preview.resize(ss, Ms, void 0, qs)
      }
      close() {
        var ss;
        null === (ss = this.stopRasteringNametag) || void 0 === ss || ss.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ss;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), EM, null === (ss = this.emote) ? -1 : HM(ss));
        const Ms = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Ms !== this.companions && (this.companions = Ms, this.preview.setCompanions(Ms))
      }
    }

    function xM(ss, Ms) {
      let {
        mobType: qs,
        variation: Ps,
        animation: as
      } = Ms;
      ss.setMob(cM(qs), null !== Ps && void 0 !== Ps ? Ps : "", 1, pM(as))
    }

    function LM(ss, Ms) {
      let {
        mobType: qs,
        variation: Ps,
        metaInfo: as,
        tamed: Ys
      } = Ms;
      ss.setPet(cM(qs), Ps, as, Ys)
    }
    const TM = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class lM {
      constructor(ss, Ms, qs, Ps) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ss(qs.width, Ps[1], Ps).then((ss => {
          if (this.closed) return void ss.close();
          const {
            style: qs
          } = ss.canvas;
          qs.position = "absolute", qs.top = "0", qs.visibility = "hidden", KM(Ms, ss), this.preview = ss, this.apply()
        })).catch((ss => {
          console.error(`${WM} couldn't open a lineup figure`, ss)
        }))
      }
      update(ss, Ms, qs, Ps, as) {
        this.figure = ss, this.shown = Ms, this.order = qs, this.span = Ps, this.lineup = as, this.apply()
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.preview) || void 0 === ss || ss.close(), this.preview = null
      }
      apply() {
        var ss;
        const {
          preview: Ms,
          figure: qs,
          lineup: Ps
        } = this;
        if (null === Ms || null === qs) return;
        if (this.given !== qs) {
          var as;
          this.given = qs, this.loaded = !1;
          const ss = null === qs.XE ? 0 : null !== (as = (0, oM.e)(qs.XE)) && void 0 !== as ? as : 0;
          Ms.setFigure(function(ss) {
            return JSON.stringify(Object.fromEntries(ss.cosmetics))
          }(qs), ss, pM(qs.animation), qs.size), Ms.untilSettled().then((() => {
            this.given === qs && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Ys,
          width: bs
        } = this.span;
        Ms.resize(bs, Ps[1], Ps);
        const {
          style: gs
        } = Ms.canvas;
        gs.top = -(null !== (ss = qs.lift) && void 0 !== ss ? ss : 0) * Ps[1] + "px", gs.left = `${Ys}px`, gs.width = `${bs}px`, gs.zIndex = this.order, gs.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class AM {
      constructor(ss, Ms) {
        this.open = Ms, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = nM(ss), this.layer = document.createElement("div");
        const {
          style: qs
        } = this.layer;
        qs.position = "relative", qs.isolation = "isolate", qs.overflow = "hidden", qs.width = "100%", qs.height = "100%", qs.pointerEvents = "none", ss.appendChild(this.layer)
      }
      show(ss) {
        this.view = ss, this.place()
      }
      resize(ss, Ms) {
        this.size = [ss, Ms], this.place()
      }
      close() {
        for (const ss of this.figures) ss.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ss,
          shown: Ms
        } = this.view;
        for (const Ps of this.figures.splice(ss.length)) Ps.close();
        const {
          size: qs
        } = this;
        ss.forEach(((Ps, as) => {
          var Ys;
          const bs = function(ss, Ms, qs, Ps) {
            let [as, Ys] = Ps;
            const bs = (ss + .5) * as / Ms,
              gs = Math.min(Math.max(as / Ms, 2 * qs * Ys), 2 * Math.max(bs, as - bs));
            return {
              left: bs - gs / 2,
              width: gs
            }
          }(as, ss.length, function(ss) {
            let {
              animation: Ms,
              size: qs
            } = ss;
            const {
              aimed: Ps,
              ready: as
            } = TM;
            return (pM(Ms) === BM.gunAimed ? Ps : as) * qs
          }(Ps), qs);
          this.figures[as] ??= new lM(this.open, this.layer, bs, qs), this.figures[as].update(Ps, null !== (Ys = Ms[as]) && void 0 !== Ys && Ys, function(ss, Ms) {
            return String(Math.round(1e3 * ss) + Ms)
          }(Ps.size, as), bs, qs)
        }))
      }
    }
    const fM = {
      player: hs,
      store: Ns,
      showcase: us
    };
    class RM {
      constructor(ss) {
        this.page = ss, this.client = "wasm"
      }
      async openMob(ss) {
        return new IM(await this.open(ss, es), xM)
      }
      async openPet(ss) {
        return new IM(await this.open(ss, es), LM)
      }
      openMobLineup(ss) {
        return new AM(ss, ((ss, Ms, qs) => this.page.openPreview(es, ss, Ms, qs)))
      }
      async openCharacter(ss, Ms) {
        return new kM(await this.open(ss, fM[Ms]))
      }
      async open(ss, Ms) {
        const [qs, Ps] = nM(ss), as = await this.page.openPreview(Ms, qs, Ps);
        return KM(ss, as), as
      }
    }
  },
  56036: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/builtInAnimations.anim.2e08830c240a39ec459a.gz"
  },
  56041: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/previewAnimations.dat.58e635794ca8c841f28b.gz"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);