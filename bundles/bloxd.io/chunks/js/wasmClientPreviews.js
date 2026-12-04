export const id = 79;
export const ids = [79];
export const modules = {
  42491: (ss, ds, xs) => {
    function fs(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function Bs(ss) {
      const ds = ss.particles;
      return {
        opts: {
          texture: ds.texture,
          capacity: ds.capacity,
          minLifeTime: ds.minLifeTime,
          maxLifeTime: ds.maxLifeTime,
          minSize: ds.minSize,
          maxSize: ds.maxSize,
          minEmitPower: ds.minEmitPower,
          maxEmitPower: ds.maxEmitPower,
          emitRate: ds.emitRate,
          gravity: fs(ds.gravity),
          dir1: fs(ds.dir1),
          dir2: fs(ds.dir2),
          colorGradients: ds.colorGradients,
          blendMode: ds.blendMode
        },
        half: [ds.width / 2, ds.height / 2, ds.depth / 2]
      }
    }
    xs.d(ds, {
      d: () => Bs
    })
  },
  42455: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Es,
      g: () => rs,
      k: () => Ys
    });
    var fs = xs(139);
    const Bs = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Gs = "PetRoot";
    let Ys = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Xs = Bs;
    new Map, new Map;

    function rs(ss) {
      var ds;
      return null !== (ds = (0, fs.b)(Ys, ss)) && void 0 !== ds ? ds : null
    }

    function Es(ss) {
      var ds;
      return null !== (ds = (0, fs.b)(Xs, ss)) && void 0 !== ds ? ds : null
    }
  },
  41966: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss, ds) {
      return fs.set(ss, ds), ss
    }

    function Gs(ss) {
      var ds;
      return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
    }
  },
  44922: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      return new Promise((fs => {
        const Bs = setTimeout((() => {
            Gs(), fs(null)
          }), xs),
          Gs = ds((() => {
            clearTimeout(Bs);
            const ds = ss();
            fs(null === ds ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const ds = document.createElement("canvas");
              ds.width = ss.width, ds.height = ss.height;
              const xs = ds.getContext("2d");
              return xs ? (xs.drawImage(ss, 0, 0), ds) : null
            }(ds))
          }))
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  38941: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Gs
    });
    const fs = 4e5,
      Bs = 2;

    function Gs(ss, ds, xs) {
      let [Gs, Ys] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ds], Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fs, rs = Math.min(Number.isFinite(xs) && xs > 0 ? xs : 1, Bs);
      const Es = Math.max(0, Gs, ss) * Math.max(0, Ys, ds) * rs * rs;
      return Es > Xs && (rs *= Math.sqrt(Xs / Es)), [Math.max(1, Math.floor(Math.max(0, ss) * rs)), Math.max(1, Math.floor(Math.max(0, ds) * rs))]
    }
  },
  56010: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      WasmPreviewHost: () => lj,
      pageBuiltInAnimationPack: () => Ks,
      pagePreviews: () => rj,
      previewModule: () => dj
    });
    var fs = xs(2827),
      Bs = xs(750);
    const Gs = "[bloxd-wasm-client]";

    function Ys(ss) {
      const ds = {
        wasm: "unknown",
        client: String(Bs.b)
      };
      try {
        var xs;
        ds.wasm = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.Bq()) && void 0 !== xs ? xs : ds.wasm
      } catch {}
      return ds
    }
    async function Xs(ss) {
      if (ss.length < 2 || 31 !== ss[0] || 139 !== ss[1]) return ss;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ds
        } = await Promise.resolve().then((() => xs(4570)));
        return ds(ss)
      }
      const ds = new Blob([ss]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ds).arrayBuffer())
    }

    function rs(ss, ds, fs, Bs) {
      Promise.resolve().then((() => xs(39171))).then((xs => {
        let {
          reportDataLoadFailure: Gs
        } = xs;
        Gs(ss, ds, fs, Bs)
      }), (ds => {
        console.warn(`${Gs} ${ss} didn't load, and the report couldn't be sent`, fs.error, ds)
      }))
    }
    const Es = [3e4, 12e4, 3e5];
    class qs {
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
        const ds = Ys(ss),
          xs = await async function(ss, ds) {
            let xs;
            try {
              xs = await ss()
            } catch (fs) {
              return {
                stage: "fetch",
                error: fs
              }
            }
            try {
              return ds(xs) ? null : {
                stage: "decode",
                error: null
              }
            } catch (fs) {
              return {
                stage: "decode",
                error: fs
              }
            }
          }((() => this.deps.fetch()), (ds => {
            const xs = ss.zGs(ds);
            return xs && this.resolveSet(ds), xs
          }));
        if (null !== xs) {
          if ("fetch" === xs.stage) {
            this.loading = null;
            const ds = Es[this.retries++];
            void 0 !== ds && this.deps.later((() => {
              this.provide(ss)
            }), ds)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(xs, ds))
        }
      }
    }
    let Ns = null;

    function Ks() {
      return Ns ??= new qs({
        fetch: async () => Xs(await (0, fs.M)(ws(), {
          priority: "low"
        })),
        onFailed: (ss, ds) => {
          rs("builtInAnimations", ws(), ss, ds)
        },
        later: (ss, ds) => {
          setTimeout(ss, ds)
        }
      }), Ns
    }

    function ws() {
      return xs(56017)
    }
    var Ls = xs(2822),
      Vs = xs(1429),
      Fs = xs(980),
      is = xs(976),
      Os = xs(1015),
      ps = xs(6603),
      us = xs(39103),
      gs = xs(39136),
      es = xs(44555),
      Rs = (xs(39203), xs(38935)),
      Ss = xs(39272),
      bs = xs(39277),
      Ws = xs(39280),
      cs = xs(39117),
      Hs = xs(44578),
      vs = xs(44580),
      Us = xs(39097),
      Ts = xs(44459),
      ys = xs(44491),
      Zs = xs(39303),
      Cs = xs(44503),
      As = xs(44571),
      zs = xs(38952),
      as = xs(38875),
      ls = xs(2817),
      os = xs(38941);
    const ms = "[bloxd-previews]",
      Is = "their module trapped elsewhere",
      Qs = 0,
      ks = 1,
      Ps = 2,
      ns = 3,
      Ms = 1,
      ts = 2,
      hs = 3,
      Ds = 0,
      sj = 1,
      jj = 2;

    function dj(ss) {
      const ds = ss,
        xs = (0, us.Z)(ss),
        fs = (0, us.n)(ss);
      return null !== xs && null !== fs && "function" === typeof ds.vGs && "function" === typeof ds.yGs && "function" === typeof ds.AGs && "function" === typeof ds.W4 ? ds : null
    }

    function xj() {
      return xs(56023)
    }
    async function fj(ss, ds, fs) {
      var Bs;
      let Gs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ss && (0, Us.z)();
      const Xs = await (0, Us.S)();
      if (null === Xs || (0, us.p)(Xs) || (0, Us.d)()) return;
      const rs = "webgpu" === Xs.backend;
      if (!rs && "lost" !== ss) return;
      const Es = rs && (0, is.l)(Xs.adapter, null !== fs && void 0 !== fs ? fs : null, "lost" === ss, Gs),
        qs = null !== (Bs = "lost" === ss ? (0, gs.k)((0, Ls.W)() ? (0, us.Z)((0, Ls.B)()) : null) : void 0) && void 0 !== Bs ? Bs : ds,
        Ns = rs ? (0, us.lb)(ss, void 0, (0, gs.b)(qs)) : (0, Os.o)() ? null : Os.c;
      if (null === Ns) {
        (0, Us.r)();
        try {
          await async function(ss, ds, fs, Bs, Gs) {
            let {
              restoreLost: Xs,
              adapterRemembered: rs
            } = Gs;
            const Es = (0, Ls.W)(),
              {
                flushCrashReports: qs,
                reportRenderReload: Ns
              } = await Promise.resolve().then((() => xs(39171)));
            Ns(ss.backend, Bs, Ys(Es ? (0, Ls.B)() : null), {
              from: "home",
              cause: ds,
              restoreLost: Xs,
              adapterRemembered: rs,
              ...Jj(ss, ds, fs)
            }), await qs(ys.e)
          }(Xs, ss, qs, null !== fs && void 0 !== fs ? fs : "start_failed" === ss ? 0 : 1, {
            restoreLost: Gs,
            adapterRemembered: Es
          })
        } catch (ws) {
          console.warn(`${ms} ${Xs.backend} failed at home (${ss}), and its report couldn't be sent`, ws)
        }(0, ys.h)()
      } else {
        var Ks;
        const ds = Jj(Xs, ss, qs),
          fs = `${rs?"WebGPU":"WebGL"} failed at home (${ss}${void 0===ds.error?"":`: ${ds.error instanceof Error?ds.error.message:(0,as.k)(ds.error)}`}) and ${Ns}`;
        console.warn(`${ms} ${fs}: the previews stop`, null !== (Ks = ds.error) && void 0 !== Ks ? Ks : ""), (0, Us.v)({
          why: fs,
          webgpu: rs
        });
        try {
          const {
            countRenderLost: fs
          } = await Promise.resolve().then((() => xs(39171)));
          fs(ss, ds.error, ds.context)
        } catch (Vs) {
          console.warn(`${ms} ${Xs.backend} failed at home (${ss}), and its count couldn't be sent`, Vs)
        }
      }
    }

    function Jj(ss, ds, xs) {
      let {
        adapter: fs
      } = ss;
      return {
        error: xs,
        context: {
          adapter: fs,
          boundAtMs: "start_failed" === ds ? null : (0, Us.M)(),
          indirectHangs: (0, Us.B)(),
          restoresSkipped: (0, Us.O)()
        }
      }
    }
    async function Bj(ss) {
      if (!(0, Ls.W)()) {
        await (null === ss || void 0 === ss ? void 0 : ss("renderer pick", {
          longStep: !0
        }));
        const ds = await (0, Us.S)();
        if (null === ds || (0, us.p)(ds)) return null;
        const xs = await ds.load();
        if (await (null === ss || void 0 === ss ? void 0 : ss("renderer instantiation", {
            longStep: !0
          })), await (0, Ts.b)(xs), !(0, Ls.W)()) return null
      }
      return dj((0, Ls.B)())
    }
    class Gj {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.page = ss, this.host = ds, this.id = xs, this.canvas = fs, this.size = Bs, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const Ys = {
            ...Gs.images,
            glbUrl: ss => {
              var ds;
              return null !== (ds = this.models.drawnUrl(ss)) && void 0 !== ds ? ds : Gs.images.glbUrl(ss)
            }
          },
          Xs = ds => ss.modelFile(ds);
        this.images = new es.e(Ys, (ss => {
          console.warn(`${ms} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
        }), {
          fetchFile: Xs,
          fetchImage: ds => ss.imageFile(ds)
        }), ss.startModels(), this.models = new Ss.g(Gs.files, ((ds, xs) => ss.buildModel(ds, xs)), (ss => {
          console.warn(`${ms} model file ${ss.file} (${ss.url}) failed`, ss.error)
        }), {
          fetchFile: Xs,
          onWritten: (ss, ds) => {
            this.images.glbWritten(ss, ds)
          },
          onTaken: (ss, ds) => {
            this.images.glbTaken(ss, ds)
          }
        }), this.write = (ss, ds, xs) => {
          if (this.closed) return !0;
          if (ss === Ss.b) {
            const ss = new DataView(xs.buffer, xs.byteOffset, Ws.b),
              fs = ss.getUint32(0, !0),
              Bs = ss.getUint32(Ws.f, !0),
              Gs = this.page.hostCall(jj, (() => this.host.OXs(this.id, fs, ds, xs.subarray(Ws.b))));
            return this.outcomes.push([Bs, Gs]), !0
          }
          return ss === es.b && (this.page.hostCall(void 0, (() => {
            this.host.uXs(this.id, xs)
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
      resize(ss, ds, xs, fs) {
        if (this.closed) return;
        const [Bs, Gs] = (0, os.i)(ss, ds, this.page.dpr(), xs, fs);
        Bs === this.size[0] && Gs === this.size[1] || (this.size = [Bs, Gs], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Bs, Gs)
        })))
      }
      setMob(ss, ds, xs, fs) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.WXs(this.id, ss, ds, xs, fs))))
      }
      setPet(ss, ds, xs, fs) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.vXs(this.id, ss, ds, xs, fs))))
      }
      setPlayer(ss, ds, xs) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.RXs(this.id, ss, ds, xs))))
      }
      setCompanions(ss) {
        var ds;
        let {
          pet: xs,
          aura: fs
        } = ss;
        if (this.closed) return;
        const Bs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.model) && void 0 !== ds ? ds : -1,
          Gs = new Float64Array(xs ? [xs.scale, ...xs.offset, xs.yawOffset, xs.bobAmplitude, xs.bobHz] : []),
          Ys = new Float64Array(fs ? [...fs.offset, ...fs.half] : []);
        this.page.hostCall(void 0, (() => {
          var ss, ds;
          this.host.eXs(this.id, Bs, Gs, null !== (ss = null === xs || void 0 === xs ? void 0 : xs.flyClip) && void 0 !== ss ? ss : "", null !== (ds = null === fs || void 0 === fs ? void 0 : fs.opts) && void 0 !== ds ? ds : "", Ys)
        }))
      }
      setNametag(ss, ds, xs) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.cXs(this.id, ss, ds, xs)
        }))
      }
      setFigure(ss, ds, xs, fs) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SXs(this.id, ss, ds, xs, fs))))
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
          alpha: ds,
          beta: xs,
          radius: fs
        } = ss;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.HXs(this.id, ds, xs, fs)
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
        for (const [ss, ds] of this.outcomes) {
          const xs = ds === Ds ? [] : [ds === sj ? ss : (ss | Ss.e) >>> 0];
          this.models.taken(ss, xs)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ss) {
        let ds = !1;
        if (ss) {
          const ss = this.host.yXs(this.id);
          for (const ds of ss) this.models.request(ds);
          const xs = this.host.TXs(this.id);
          xs.length > 0 && this.images.onEvent(xs), ds = ss.length > 0 || xs.length > 0
        }
        const xs = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          fs = ds || xs > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = fs ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(ss) {
        this.page.hostCall(void 0, (() => {
          const ds = this.host.close(this.id);
          ds.length > 0 && this.images.onEvent(ds), this.page.isTrapped || ss.AGs(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ss = this.settled;
        this.settled = [];
        for (const ds of ss) ds()
      }
    }
    class Yj {
      constructor(ss) {
        this.deps = ss, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ss => {
            this.modelsFailed(ss)
          },
          onWorkerLost: ss => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${ms} a model worker was lost: ${ss}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.eK = {
          setShaderPack: (ss, ds, xs, fs, Bs) => (this.shaderPackArgs = [ss, ds, xs, fs, Bs], this.handOverShaderPack(), !0)
        }, this.frame = ss => {
          this.frameId = null;
          const ds = this.host;
          if (null !== ds && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(ss)) try {
              this.drawFrame(ds, ss)
            } catch (xs) {
              if (!this.stopIfTrapped(xs) && (this.stop(`their frame threw: ${(0,as.k)(xs)}`), (0, us.s)(xs))) return void this.deps.onRenderFailed("frames_refused", xs);
              console.warn(`${ms} the previews stopped: their frame threw`, xs)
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
        var ss, ds;
        return null !== (ss = null === (ds = this.host) || void 0 === ds ? void 0 : ds.attached()) && void 0 !== ss && ss
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ss, ds) => ss + ds), 0) / this.costs.length
      }
      async bindSession(ss, ds, xs) {
        const fs = this.binding,
          Bs = this.sessionEnds;
        try {
          const Gs = this.hostOf(ss);
          if (!Gs.pXs()) {
            const ds = (0, Cs.d)().sampleCount,
              Ys = await xs(ds);
            if (this.sessionEnds !== Bs) return this.keepRendererOfEndedSession(ss, Gs, Ys, ds, fs), ds;
            if (!Gs.fXs(Ys)) throw new Error("the page has a renderer already");
            (0, Us.w)(performance.now()), this.samples = ds, (0, As.f)((0, us.n)(ss))
          }
          if (!Gs.attach(ds)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === fs && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ss, ds, xs, fs, Bs) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Bs) try {
          xs.free()
        } catch (Gs) {
          console.warn(`${ms} an ended session's renderer didn't free`, Gs)
        } else ds.fXs(xs) && ((0, Us.w)(performance.now()), this.samples = fs, (0, As.f)(this.registryOf(ss)))
      }
      async beginSession() {
        var ss;
        let ds = () => {};
        const xs = new Promise((ss => {
          ds = ss
        }));
        this.binding = {
          done: xs,
          release: ds
        }, await (null === (ss = this.opening) || void 0 === ss ? void 0 : ss.catch((() => null)));
        const fs = this.pageCanvas;
        return this.pageCanvas = null, fs
      }
      endSession(ss) {
        var ds, xs;
        if (this.sessionEnds++, this.lastEndReturned = ss, this.endBinding(), ss) {
          try {
            var fs;
            null === (fs = this.host) || void 0 === fs || fs.detach()
          } catch (Bs) {
            return void console.warn(`${ms} the session's core kept the page's renderer`, Bs)
          }!0 === (null === (ds = this.host) || void 0 === ds ? void 0 : ds.attached()) && console.warn(`${ms} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (xs = this.host) || void 0 === xs ? void 0 : xs.pXs()) && (0, As.f)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ss;
        null === (ss = this.binding) || void 0 === ss || ss.release(), this.binding = null
      }
      async openPreview(ss, ds, xs, fs) {
        const Bs = await this.renderingHost(),
          Gs = this.module;
        if (null === Bs || null === Gs) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(Bs), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Gs)
        }));
        const Ys = this.nextId++,
          Xs = this.deps.createCanvas(),
          [rs, Es] = (0, os.i)(ds, xs, this.deps.dpr(), fs);
        Xs.width = rs, Xs.height = Es;
        if (!this.guarded((() => (Gs.yGs(Ys, Xs), Bs.open(Ys, rs, Es, ss))))) throw this.hostCall(void 0, (() => {
          Gs.AGs(Ys)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const qs = new Gj(this, Bs, Ys, Xs, [rs, Es], this.deps);
        return this.previews.set(Ys, qs), this.startFrames(), qs
      }
      prefetch(ss) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ss) : Promise.resolve(this.module)).then((async ds => {
          null !== ds && (await (null === ss || void 0 === ss ? void 0 : ss("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ss) {
        return this.prefetchedOr(ss, this.deps.fetchModel)
      }
      imageFile(ss) {
        return this.prefetchedOr(ss, fs.M)
      }
      prefetchedOr(ss, ds) {
        const xs = this.prefetchedFiles.get(ss);
        return void 0 === xs ? ds(ss) : xs.catch((() => ds(ss)))
      }
      async prefetchPlayerFiles() {
        const ss = this.deps.playerFile().then((ss => this.deps.files.url(ss))),
          ds = await Promise.all([ss, this.deps.images.lifeformAtlasUrl(Hs.d)]).catch((() => null));
        if (null === ds) return;
        const [xs, fs] = ds, Bs = (ss, ds) => {
          if (null === ss) return;
          const xs = ds(ss);
          this.prefetchedFiles.set(ss, xs), xs.catch((() => {
            this.prefetchedFiles.delete(ss)
          }))
        };
        Bs(xs, (ss => this.modelFile(ss))), Bs(fs, (ss => this.imageFile(ss)))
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
      buildModel(ss, ds) {
        return this.startModels(), this.models.then((xs => xs(ss, ds))).then((ss => this.unavailable ? new Promise((() => {})) : ss))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ss) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${ms} the model workers didn't start: models won't draw in the previews`, ss))
      }
      called(ss) {
        return 0 !== ss && this.logError(ss, 0), ss
      }
      closePreview(ss) {
        this.previews.delete(ss.id), null !== this.module && ss.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ss) {
        if (null !== this.module && this.module !== ss) throw new Error("a second renderer module on one page");
        return this.module = ss, null === this.host && (this.host = this.guarded((() => new ss.vGs)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ss
        } = this;
        null !== ss && this.outsideCall("the game's start or end", (() => {
          ss.bXs(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ss,
          shaderPackArgs: ds
        } = this;
        null !== ss && null !== ds && this.outsideCall("the shader pack's hand-over", (() => {
          ss.JXs(...ds) || console.warn(`${ms} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(ss, ds) {
        try {
          this.hostCall(void 0, ds)
        } catch (xs) {
          this.stop(`${ss} threw: ${(0,as.k)(xs)}`), console.warn(`${ms} the previews stopped: ${ss} threw`, xs)
        }
      }
      async loadAnimations(ss) {
        const ds = Ys(null),
          xs = this.module;
        try {
          ds.wasm = null === xs ? ds.wasm : this.hostCall(ds.wasm, (() => xs.Bq()))
        } catch {}
        let fs, Bs;
        try {
          fs = await this.fetchAnimationTable()
        } catch (Gs) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Gs
          }, ds)
        }
        if (!this.settleIfTrapped()) {
          try {
            Bs = ss.gXs(fs)
          } catch (Gs) {
            if (this.stopIfTrapped(Gs)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Gs
            }, ds)
          }
          Bs || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, ds)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const ss = this.host;
        return null !== ss && this.guarded((() => ss.pXs())) ? ss : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ss;
        const ds = null !== (ss = this.module) && void 0 !== ss ? ss : await this.loadModule();
        if (null === ds) return null;
        const xs = this.hostOf(ds),
          fs = () => this.guarded((() => xs.pXs()));
        if (fs()) return xs;
        if (null !== (0, Us.J)() || (0, Us.d)()) return null;
        const Bs = this.deps.createCanvas();
        Bs.width = 1, Bs.height = 1;
        const Gs = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const Ys = (0, Cs.d)().sampleCount;
        let Xs;
        try {
          Xs = await (0, us.y)(ds, "previewRenderer", Bs, Ys, zs.b, Gs)
        } catch (rs) {
          throw rs instanceof cs.e ? this.stopForTrap(rs) : (0, us.u)(rs) && await this.deps.onRenderFailed("start_failed", rs), rs
        }
        return this.guarded((() => xs.fXs(Xs))) ? ((0, Us.w)(performance.now()), this.samples = Ys, this.pageCanvas = Bs, (0, As.f)(this.registryOf(ds)), xs) : fs() ? xs : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ss, ds) {
        for (const Ys of this.previews.values()) Ys.feed();
        if (this.stopped) return;
        this.module.W4(this.deps.heldLow());
        const xs = this.deps.now(),
          fs = ss.frame(ds);
        this.costs.push(this.deps.now() - xs), this.costs.length > 120 && this.costs.shift();
        const Bs = 0 !== (256 & fs),
          Gs = 255 & fs;
        for (const Ys of this.previews.values()) {
          if (this.stopped) return;
          Ys.collect(Bs)
        }
        if (!this.stopped) {
          if (0 !== (512 & fs) && this.deps.onDrew(), Bs) {
            const ds = ss.UXs();
            for (let ss = 0; ss + 1 < ds.length; ss += 2) ds[ss] === ps.M.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(ds[ss], ds[ss + 1])
          }
          if (Gs === Ms) {
            const ds = ss.iXs(),
              xs = ds[2] === ps.hd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${xs})`), void this.deps.onRenderFailed(xs, void 0, ds[1], ds[2] === ps.hd.RESTORE_LOST)
          }
          if (Gs === ts) return this.stop(`renderer error ${ss.VXs()} (detail ${ss.FXs()})`), void this.deps.onFatal(ss.VXs(), ss.FXs());
          if (Gs === hs) return this.stop("the page's renderer went with its session"), void console.warn(`${ms} the previews stopped: the page's renderer went with its session`);
          (0, Fs.e)(ds), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Is : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Us.d)() && null === (0, Us.J)()
      }
      get isTrapped() {
        return null !== this.module && ((0, cs.k)(this.module) || "failed" === (0, Ls.x)())
      }
      hostCall(ss, ds) {
        if (this.settleIfTrapped()) return ss;
        try {
          return ds()
        } catch (xs) {
          if (this.stopIfTrapped(xs)) return ss;
          throw xs
        }
      }
      guarded(ss) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ss()
        } catch (ds) {
          throw this.stopIfTrapped(ds), ds
        }
      }
      registryOf(ss) {
        return {
          TGs: (ds, xs) => {
            this.hostCall(void 0, (() => {
              ss.TGs(ds, xs)
            }))
          },
          CGs: ds => {
            this.hostCall(void 0, (() => {
              ss.CGs(ds)
            }))
          },
          ...void 0 === ss.ZGs ? {} : {
            ZGs: (ds, xs) => {
              this.hostCall(void 0, (() => {
                var fs;
                null === (fs = ss.ZGs) || void 0 === fs || fs.call(ss, ds, xs)
              }))
            }
          },
          ...void 0 === ss.UGs ? {} : {
            UGs: ds => {
              this.hostCall(void 0, (() => {
                var xs;
                null === (xs = ss.UGs) || void 0 === xs || xs.call(ss, ds)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Is), (0, As.f)(null)), !0)
      }
      stopIfTrapped(ss) {
        return !(null === this.module || !(0, cs.n)(this.module, ss)) && (this.stopForTrap(ss), !0)
      }
      stopForTrap(ss) {
        this.stop(`their module trapped: ${(0,as.k)(ss)}`), (0, As.f)(null), (0, ls.f)("previews", ss)
      }
      stop(ss) {
        this.stopped = !0, this.stopCause ??= ss;
        for (const ds of this.previews.values()) ds.abandon()
      }
      logError(ss, ds) {
        const xs = `${ss}:${ds}`;
        this.loggedErrors.has(xs) || (this.loggedErrors.add(xs), console.warn(`${ms} error ${ss} (detail ${ds})`))
      }
    }
    let Xj = null;

    function rj() {
      return Xj ??= new Yj(function() {
        const ss = (0, bs.v)(Vs.clientSideServerUrls.staticUrl, {
          packUrl: ss => {
            var ds, xs;
            return null !== (ds = null === (xs = Hs.g.current) || void 0 === xs ? void 0 : xs.modelUrl(ss)) && void 0 !== ds ? ds : null
          }
        });
        return {
          loadModule: Bj,
          startModels: async ss => {
            const {
              pageModelPool: ds
            } = await xs.e(56).then((() => xs(57551))), {
              pool: fs
            } = ds(ss);
            return (ss, ds) => fs.build(ss, ds)
          },
          fetchAnimations: async () => Xs(await (0, fs.M)(xj())),
          playerFile: async () => (await (0, bs.t)()).PLAYER_FILE,
          onAnimationsFailed: (ss, ds) => {
            rs("previewAnimations", xj(), ss, ds)
          },
          provideBuiltInAnimationPack: ss => {
            Ks().provide(ss)
          },
          openExtras: Us.C,
          files: ss,
          images: (0, Hs.k)((0, es.k)(ss.url), (() => Hs.g.current)),
          pack: Hs.g,
          game: vs.d,
          fetchModel: ss => (0, bs.m)(ss),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ss => requestAnimationFrame(ss),
          cancelFrame: ss => {
            cancelAnimationFrame(ss)
          },
          onRenderFailed: fj,
          onFatal: (ss, ds) => {
            console.error(`${ms} the previews stopped: renderer error ${ss} (detail ${ds})`)
          },
          onDeviceLost: () => {
            (0, Us.F)() === Zs.d.webgpu && ((0, gs.f)((0, Ls.W)() ? (0, us.Z)((0, Ls.B)()) : null), is.D.lost())
          },
          onDrew: () => {
            is.D.drew(), (0, Rs.j)()
          },
          frameDue: Rs.o,
          heldLow: Rs.k
        }
      }()), Xj
    }
    var Ej = xs(726),
      qj = xs(41966),
      Nj = xs(5161);
    const Kj = {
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
    var wj = xs(42491),
      Lj = xs(42455),
      Vj = xs(45600);
    class Fj {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ss, ds) {
        const xs = void 0 === ss ? null : (0, Lj.g)(ss),
          fs = void 0 === ds ? null : (0, Lj.d)(ds);
        return xs === this.pet && fs === this.aura || (this.pet = xs, this.aura = fs, this.companions = {
          pet: xs && ij(xs),
          aura: fs && Oj(fs)
        }), this.companions
      }
    }

    function ij(ss) {
      var ds;
      const xs = Vj.COSMETIC_MODEL_KEYS.get(ss.model);
      if (void 0 === xs) return console.warn(`[bloxd-previews] pet model ${ss.model} isn't a Player attachment model`), null;
      const {
        scale: fs,
        followOffset: Bs,
        yawOffset: Gs,
        bobAmplitude: Ys,
        bobHz: Xs,
        clips: rs
      } = ss;
      return {
        model: xs,
        scale: fs,
        offset: Bs,
        yawOffset: Gs,
        bobAmplitude: Ys,
        bobHz: Xs,
        flyClip: null !== (ds = null === rs || void 0 === rs ? void 0 : rs.fly) && void 0 !== ds ? ds : null
      }
    }

    function Oj(ss) {
      const {
        opts: ds,
        half: xs
      } = (0, wj.d)(ss);
      return {
        opts: JSON.stringify(ds),
        offset: ss.offset,
        half: xs
      }
    }
    var pj = xs(4357),
      uj = xs(39059),
      gj = xs(44922);
    const ej = "[bloxd-previews]",
      Rj = new Uint32Array(5);

    function Sj(ss) {
      return Ej.l.indexOf(ss)
    }
    const bj = new WeakSet;

    function Wj(ss) {
      const ds = (0, qj.f)(ss),
        xs = null === ds ? -1 : cj(ds);
      return -1 !== xs ? xs : (bj.has(ss) || (bj.add(ss), console.warn(`${ej} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function cj(ss) {
      var ds;
      return null !== (ds = Kj[ss]) && void 0 !== ds ? ds : -1
    }

    function Hj(ss, ds) {
      const {
        canvas: xs
      } = ds;
      xs.style.width = "100%", xs.style.height = "100%", xs.style.display = "block", ss.appendChild(xs)
    }

    function vj(ss) {
      const ds = ss.getBoundingClientRect();
      return [ds.width, ds.height]
    }
    class Uj {
      constructor(ss, ds) {
        this.preview = ss, this.showView = ds
      }
      show(ss) {
        this.showView(this.preview, ss)
      }
      resize(ss, ds) {
        this.preview.resize(ss, ds)
      }
      close() {
        this.preview.close()
      }
    }
    class Tj {
      constructor(ss) {
        this.preview = ss, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new Fj, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, pj.f)(ss), this.dev = {
          canvas: () => ss.canvas,
          captureFrame: ds => (0, gj.d)((() => ss.isClosed ? null : ss.canvas), Rs.c, ds),
          isolateHead: () => {
            console.warn(`${ej} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${ej} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${ej} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ss.untilSettled().then((() => {
          if (ss.isStopped) throw new Error(`${ej} the previews stopped before the character drew: ${ss.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ss, ds) {
        this.cosmetics[ss] = ds, this.apply()
      }
      setNametag(ss) {
        var ds;
        if (this.nametag = ss, null === (ds = this.stopRasteringNametag) || void 0 === ds || ds.call(this), this.stopRasteringNametag = null, null === ss || void 0 === ss || !ss.name) return void this.preview.setNametag("", "null", "null");
        const xs = () => {
          this.preview.setNametag(ss.name, JSON.stringify(ss.nameColour), JSON.stringify(ss.ranks))
        };
        uj.h.untilLoadedFor(ss.name).then((() => {
          this.nametag !== ss || this.preview.isClosed || (xs(), this.stopRasteringNametag = (0, uj.f)(xs))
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
          yaw: ds,
          pitch: xs,
          radius: fs
        } = ss;
        const Bs = this.preview.orbit;
        null !== Bs && this.preview.setOrbit({
          alpha: ds,
          beta: xs,
          radius: null !== fs && void 0 !== fs ? fs : Bs.radius
        })
      }
      resetCamera() {}
      resize(ss, ds, xs) {
        this.preview.resize(ss, ds, void 0, xs)
      }
      close() {
        var ss;
        null === (ss = this.stopRasteringNametag) || void 0 === ss || ss.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ss;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), Rj, null === (ss = this.emote) ? -1 : cj(ss));
        const ds = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ds !== this.companions && (this.companions = ds, this.preview.setCompanions(ds))
      }
    }

    function yj(ss, ds) {
      let {
        mobType: xs,
        variation: fs,
        animation: Bs
      } = ds;
      ss.setMob(Sj(xs), null !== fs && void 0 !== fs ? fs : "", 1, Wj(Bs))
    }

    function Zj(ss, ds) {
      let {
        mobType: xs,
        variation: fs,
        metaInfo: Bs,
        tamed: Gs
      } = ds;
      ss.setPet(Sj(xs), fs, Bs, Gs)
    }
    const Cj = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Aj {
      constructor(ss, ds, xs, fs) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ss(xs.width, fs[1], fs).then((ss => {
          if (this.closed) return void ss.close();
          const {
            style: xs
          } = ss.canvas;
          xs.position = "absolute", xs.top = "0", xs.visibility = "hidden", Hj(ds, ss), this.preview = ss, this.apply()
        })).catch((ss => {
          console.error(`${ej} couldn't open a lineup figure`, ss)
        }))
      }
      update(ss, ds, xs, fs, Bs) {
        this.figure = ss, this.shown = ds, this.order = xs, this.span = fs, this.lineup = Bs, this.apply()
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.preview) || void 0 === ss || ss.close(), this.preview = null
      }
      apply() {
        var ss;
        const {
          preview: ds,
          figure: xs,
          lineup: fs
        } = this;
        if (null === ds || null === xs) return;
        if (this.given !== xs) {
          var Bs;
          this.given = xs, this.loaded = !1;
          const ss = null === xs.YH ? 0 : null !== (Bs = (0, Nj.b)(xs.YH)) && void 0 !== Bs ? Bs : 0;
          ds.setFigure(function(ss) {
            return JSON.stringify(Object.fromEntries(ss.cosmetics))
          }(xs), ss, Wj(xs.animation), xs.size), ds.untilSettled().then((() => {
            this.given === xs && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Gs,
          width: Ys
        } = this.span;
        ds.resize(Ys, fs[1], fs);
        const {
          style: Xs
        } = ds.canvas;
        Xs.top = -(null !== (ss = xs.lift) && void 0 !== ss ? ss : 0) * fs[1] + "px", Xs.left = `${Gs}px`, Xs.width = `${Ys}px`, Xs.zIndex = this.order, Xs.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class zj {
      constructor(ss, ds) {
        this.open = ds, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = vj(ss), this.layer = document.createElement("div");
        const {
          style: xs
        } = this.layer;
        xs.position = "relative", xs.isolation = "isolate", xs.overflow = "hidden", xs.width = "100%", xs.height = "100%", xs.pointerEvents = "none", ss.appendChild(this.layer)
      }
      show(ss) {
        this.view = ss, this.place()
      }
      resize(ss, ds) {
        this.size = [ss, ds], this.place()
      }
      close() {
        for (const ss of this.figures) ss.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ss,
          shown: ds
        } = this.view;
        for (const fs of this.figures.splice(ss.length)) fs.close();
        const {
          size: xs
        } = this;
        ss.forEach(((fs, Bs) => {
          var Gs;
          const Ys = function(ss, ds, xs, fs) {
            let [Bs, Gs] = fs;
            const Ys = (ss + .5) * Bs / ds,
              Xs = Math.min(Math.max(Bs / ds, 2 * xs * Gs), 2 * Math.max(Ys, Bs - Ys));
            return {
              left: Ys - Xs / 2,
              width: Xs
            }
          }(Bs, ss.length, function(ss) {
            let {
              animation: ds,
              size: xs
            } = ss;
            const {
              aimed: fs,
              ready: Bs
            } = Cj;
            return (Wj(ds) === Kj.gunAimed ? fs : Bs) * xs
          }(fs), xs);
          this.figures[Bs] ??= new Aj(this.open, this.layer, Ys, xs), this.figures[Bs].update(fs, null !== (Gs = ds[Bs]) && void 0 !== Gs && Gs, function(ss, ds) {
            return String(Math.round(1e3 * ss) + ds)
          }(fs.size, Bs), Ys, xs)
        }))
      }
    }
    const aj = {
      player: ks,
      store: Ps,
      showcase: ns
    };
    class lj {
      constructor(ss) {
        this.page = ss, this.client = "wasm"
      }
      async openMob(ss) {
        return new Uj(await this.open(ss, Qs), yj)
      }
      async openPet(ss) {
        return new Uj(await this.open(ss, Qs), Zj)
      }
      openMobLineup(ss) {
        return new zj(ss, ((ss, ds, xs) => this.page.openPreview(Qs, ss, ds, xs)))
      }
      async openCharacter(ss, ds) {
        return new Tj(await this.open(ss, aj[ds]))
      }
      async open(ss, ds) {
        const [xs, fs] = vj(ss), Bs = await this.page.openPreview(ds, xs, fs);
        return Hj(ss, Bs), Bs
      }
    }
  },
  56017: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/builtInAnimations.anim.c5a389a4ef4882e37d4e.gz"
  },
  56023: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/previewAnimations.dat.58e635794ca8c841f28b.gz"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);