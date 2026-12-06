export const id = 79;
export const ids = [79];
export const modules = {
  42349: (ss, Cs, ts) => {
    function ks(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function os(ss) {
      const Cs = ss.particles;
      return {
        opts: {
          texture: Cs.texture,
          capacity: Cs.capacity,
          minLifeTime: Cs.minLifeTime,
          maxLifeTime: Cs.maxLifeTime,
          minSize: Cs.minSize,
          maxSize: Cs.maxSize,
          minEmitPower: Cs.minEmitPower,
          maxEmitPower: Cs.maxEmitPower,
          emitRate: Cs.emitRate,
          gravity: ks(Cs.gravity),
          dir1: ks(Cs.dir1),
          dir2: ks(Cs.dir2),
          colorGradients: Cs.colorGradients,
          blendMode: Cs.blendMode
        },
        half: [Cs.width / 2, Cs.height / 2, Cs.depth / 2]
      }
    }
    ts.d(Cs, {
      b: () => os
    })
  },
  40348: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => hs,
      h: () => zs,
      k: () => Ps
    });
    var ks = ts(110);
    const os = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Es = "PetRoot";
    let Ps = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Os = os;
    new Map, new Map, new Map;

    function zs(ss) {
      var Cs;
      return null !== (Cs = (0, ks.b)(Ps, ss)) && void 0 !== Cs ? Cs : null
    }

    function hs(ss) {
      var Cs;
      return null !== (Cs = (0, ks.b)(Os, ss)) && void 0 !== Cs ? Cs : null
    }
  },
  41834: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss, Cs) {
      return ks.set(ss, Cs), ss
    }

    function Es(ss) {
      var Cs;
      return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
    }
  },
  44719: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      return new Promise((ks => {
        const os = setTimeout((() => {
            Es(), ks(null)
          }), ts),
          Es = Cs((() => {
            clearTimeout(os);
            const Cs = ss();
            ks(null === Cs ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const Cs = document.createElement("canvas");
              Cs.width = ss.width, Cs.height = ss.height;
              const ts = Cs.getContext("2d");
              return ts ? (ts.drawImage(ss, 0, 0), Cs) : null
            }(Cs))
          }))
      }))
    }
    ts.d(Cs, {
      e: () => ks
    })
  },
  38885: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      g: () => Es
    });
    const ks = 4e5,
      os = 2;

    function Es(ss, Cs, ts) {
      let [Es, Ps] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Cs], Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ks, zs = Math.min(Number.isFinite(ts) && ts > 0 ? ts : 1, os);
      const hs = Math.max(0, Es, ss) * Math.max(0, Ps, Cs) * zs * zs;
      return hs > Os && (zs *= Math.sqrt(Os / hs)), [Math.max(1, Math.floor(Math.max(0, ss) * zs)), Math.max(1, Math.floor(Math.max(0, Cs) * zs))]
    }
  },
  55987: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      WasmPreviewHost: () => iC,
      pageBuiltInAnimationPack: () => Ds,
      pagePreviews: () => pC,
      previewModule: () => tC
    });
    var ks = ts(2829),
      os = ts(715);
    const Es = "[bloxd-wasm-client]";

    function Ps(ss) {
      const Cs = {
        wasm: "unknown",
        client: String(os.e)
      };
      try {
        var ts;
        Cs.wasm = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.TD()) && void 0 !== ts ? ts : Cs.wasm
      } catch {}
      return Cs
    }
    async function Os(ss) {
      if (ss.length < 2 || 31 !== ss[0] || 139 !== ss[1]) return ss;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Cs
        } = await Promise.resolve().then((() => ts(4610)));
        return Cs(ss)
      }
      const Cs = new Blob([ss]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Cs).arrayBuffer())
    }

    function zs(ss, Cs, ks, os) {
      Promise.resolve().then((() => ts(39095))).then((ts => {
        let {
          reportDataLoadFailure: Es
        } = ts;
        Es(ss, Cs, ks, os)
      }), (Cs => {
        console.warn(`${Es} ${ss} didn't load, and the report couldn't be sent`, ks.error, Cs)
      }))
    }
    const hs = [3e4, 12e4, 3e5];
    class ps {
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
        const Cs = Ps(ss),
          ts = await async function(ss, Cs) {
            let ts;
            try {
              ts = await ss()
            } catch (ks) {
              return {
                stage: "fetch",
                error: ks
              }
            }
            try {
              return Cs(ts) ? null : {
                stage: "decode",
                error: null
              }
            } catch (ks) {
              return {
                stage: "decode",
                error: ks
              }
            }
          }((() => this.deps.fetch()), (Cs => {
            const ts = ss.SOs(Cs);
            return ts && this.resolveSet(Cs), ts
          }));
        if (null !== ts) {
          if ("fetch" === ts.stage) {
            this.loading = null;
            const Cs = hs[this.retries++];
            void 0 !== Cs && this.deps.later((() => {
              this.provide(ss)
            }), Cs)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(ts, Cs))
        }
      }
    }
    let xs = null;

    function Ds() {
      return xs ??= new ps({
        fetch: async () => Os(await (0, ks.J)(qs(), {
          priority: "low"
        })),
        onFailed: (ss, Cs) => {
          zs("builtInAnimations", qs(), ss, Cs)
        },
        later: (ss, Cs) => {
          setTimeout(ss, Cs)
        }
      }), xs
    }

    function qs() {
      return ts(55989)
    }
    var fs = ts(2822),
      Hs = ts(1438),
      Ts = ts(957),
      Ms = ts(955),
      ws = ts(994),
      Xs = ts(6656),
      As = ts(39044),
      Ss = ts(39070),
      us = ts(44337),
      ns = (ts(39128), ts(38883)),
      vs = ts(39198),
      ls = ts(39203),
      Vs = ts(39206),
      Gs = ts(39055),
      as = ts(44360),
      Fs = ts(44363),
      Bs = ts(39042),
      bs = ts(44255),
      cs = ts(44275),
      Ks = ts(39231),
      Rs = ts(44285),
      Ls = ts(44351),
      gs = ts(38896),
      Us = ts(38812),
      ys = ts(2817),
      Ws = ts(38885);
    const is = "[bloxd-previews]",
      rs = "their module trapped elsewhere",
      Zs = 0,
      Qs = 1,
      Is = 2,
      Ys = 3,
      ds = 1,
      es = 2,
      Ns = 3,
      ms = 0,
      sC = 1,
      CC = 2;

    function tC(ss) {
      const Cs = ss,
        ts = (0, As.P)(ss),
        ks = (0, As.j)(ss);
      return null !== ts && null !== ks && "function" === typeof Cs.qOs && "function" === typeof Cs.TOs && "function" === typeof Cs.AOs && "function" === typeof Cs.pY ? Cs : null
    }

    function kC() {
      return ts(55993)
    }
    async function oC(ss, Cs, ks) {
      var os;
      let Es = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ss && (0, Bs.s)();
      const Os = await (0, Bs.R)();
      if (null === Os || (0, As.l)(Os) || (0, Bs.b)()) return;
      const zs = "webgpu" === Os.backend;
      if (!zs && "lost" !== ss) return;
      const hs = zs && (0, Ms.s)(Os.adapter, null !== ks && void 0 !== ks ? ks : null, "lost" === ss, Es),
        ps = null !== (os = "lost" === ss ? (0, Ss.k)((0, fs.P)() ? (0, As.P)((0, fs.z)()) : null) : void 0) && void 0 !== os ? os : Cs,
        xs = zs ? (0, As._)(ss, void 0, (0, Ss.b)(ps)) : (0, ws.n)() ? null : ws.c;
      if (null === xs) {
        (0, Bs.p)();
        try {
          await async function(ss, Cs, ks, os, Es) {
            let {
              restoreLost: Os,
              adapterRemembered: zs
            } = Es;
            const hs = (0, fs.P)(),
              {
                flushCrashReports: ps,
                reportRenderReload: xs
              } = await Promise.resolve().then((() => ts(39095)));
            xs(ss.backend, os, Ps(hs ? (0, fs.z)() : null), {
              from: "home",
              cause: Cs,
              restoreLost: Os,
              adapterRemembered: zs,
              ...EC(ss, Cs, ks)
            }), await ps(cs.b)
          }(Os, ss, ps, null !== ks && void 0 !== ks ? ks : "start_failed" === ss ? 0 : 1, {
            restoreLost: Es,
            adapterRemembered: hs
          })
        } catch (qs) {
          console.warn(`${is} ${Os.backend} failed at home (${ss}), and its report couldn't be sent`, qs)
        }(0, cs.g)()
      } else {
        var Ds;
        const Cs = EC(Os, ss, ps),
          ks = `${zs?"WebGPU":"WebGL"} failed at home (${ss}${void 0===Cs.error?"":`: ${Cs.error instanceof Error?Cs.error.message:(0,Us.l)(Cs.error)}`}) and ${xs}`;
        console.warn(`${is} ${ks}: the previews stop`, null !== (Ds = Cs.error) && void 0 !== Ds ? Ds : ""), (0, Bs.q)({
          why: ks,
          webgpu: zs
        });
        try {
          const {
            countRenderLost: ks
          } = await Promise.resolve().then((() => ts(39095)));
          ks(ss, Cs.error, Cs.context)
        } catch (Hs) {
          console.warn(`${is} ${Os.backend} failed at home (${ss}), and its count couldn't be sent`, Hs)
        }
      }
    }

    function EC(ss, Cs, ts) {
      let {
        adapter: ks
      } = ss;
      return {
        error: ts,
        context: {
          adapter: ks,
          boundAtMs: "start_failed" === Cs ? null : (0, Bs.K)(),
          indirectHangs: (0, Bs.u)(),
          restoresSkipped: (0, Bs.O)()
        }
      }
    }
    async function PC(ss) {
      if (!(0, fs.P)()) {
        await (null === ss || void 0 === ss ? void 0 : ss("renderer pick", {
          longStep: !0
        }));
        const Cs = await (0, Bs.R)();
        if (null === Cs || (0, As.l)(Cs)) return null;
        const ts = await Cs.load();
        if (await (null === ss || void 0 === ss ? void 0 : ss("renderer instantiation", {
            longStep: !0
          })), await (0, bs.b)(ts), !(0, fs.P)()) return null
      }
      return tC((0, fs.z)())
    }
    class OC {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.page = ss, this.host = Cs, this.id = ts, this.canvas = ks, this.size = os, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const Ps = {
            ...Es.images,
            glbUrl: ss => {
              var Cs;
              return null !== (Cs = this.models.drawnUrl(ss)) && void 0 !== Cs ? Cs : Es.images.glbUrl(ss)
            }
          },
          Os = Cs => ss.modelFile(Cs);
        this.images = new us.d(Ps, (ss => {
          console.warn(`${is} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
        }), {
          fetchFile: Os,
          fetchImage: Cs => ss.imageFile(Cs)
        }), ss.startModels(), this.models = new vs.k(Es.files, ((Cs, ts) => ss.buildModel(Cs, ts)), (ss => {
          console.warn(`${is} model file ${ss.file} (${ss.url}) failed`, ss.error)
        }), {
          fetchFile: Os,
          onWritten: (ss, Cs) => {
            this.images.glbWritten(ss, Cs)
          },
          onTaken: (ss, Cs) => {
            this.images.glbTaken(ss, Cs)
          }
        }), this.write = (ss, Cs, ts) => {
          if (this.closed) return !0;
          if (ss === vs.d) {
            const ss = new DataView(ts.buffer, ts.byteOffset, Vs.c),
              ks = ss.getUint32(0, !0),
              os = ss.getUint32(Vs.d, !0),
              Es = this.page.hostCall(CC, (() => this.host.Ehs(this.id, ks, Cs, ts.subarray(Vs.c))));
            return this.outcomes.push([os, Es]), !0
          }
          return ss === us.c && (this.page.hostCall(void 0, (() => {
            this.host.Ohs(this.id, ts)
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
      resize(ss, Cs, ts, ks) {
        if (this.closed) return;
        const [os, Es] = (0, Ws.g)(ss, Cs, this.page.dpr(), ts, ks);
        os === this.size[0] && Es === this.size[1] || (this.size = [os, Es], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, os, Es)
        })))
      }
      setMob(ss, Cs, ts, ks) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.qhs(this.id, ss, Cs, ts, ks))))
      }
      setPet(ss, Cs, ts, ks) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Ths(this.id, ss, Cs, ts, ks))))
      }
      setPlayer(ss, Cs, ts) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.phs(this.id, ss, Cs, ts))))
      }
      setCompanions(ss) {
        var Cs;
        let {
          pet: ts,
          aura: ks
        } = ss;
        if (this.closed) return;
        const os = null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.model) && void 0 !== Cs ? Cs : -1,
          Es = new Float64Array(ts ? [ts.scale, ...ts.offset, ts.yawOffset, ts.bobAmplitude, ts.bobHz] : []),
          Ps = new Float64Array(ks ? [...ks.offset, ...ks.half] : []);
        this.page.hostCall(void 0, (() => {
          var ss, Cs;
          this.host.hhs(this.id, os, Es, null !== (ss = null === ts || void 0 === ts ? void 0 : ts.flyClip) && void 0 !== ss ? ss : "", null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.opts) && void 0 !== Cs ? Cs : "", Ps)
        }))
      }
      setNametag(ss, Cs, ts) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.fhs(this.id, ss, Cs, ts)
        }))
      }
      setFigure(ss, Cs, ts, ks) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xhs(this.id, ss, Cs, ts, ks))))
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
          alpha: Cs,
          beta: ts,
          radius: ks
        } = ss;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.Hhs(this.id, Cs, ts, ks)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((ss => {
          this.settled.push(ss)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, as.i)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [ss, Cs] of this.outcomes) {
          const ts = Cs === ms ? [] : [Cs === sC ? ss : (ss | vs.g) >>> 0];
          this.models.taken(ss, ts)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ss) {
        let Cs = !1;
        if (ss) {
          const ss = this.host.Xhs(this.id);
          for (const Cs of ss) this.models.request(Cs);
          const ts = this.host.whs(this.id);
          ts.length > 0 && this.images.onEvent(ts), Cs = ss.length > 0 || ts.length > 0
        }
        const ts = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          ks = Cs || ts > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = ks ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(ss) {
        this.page.hostCall(void 0, (() => {
          const Cs = this.host.close(this.id);
          Cs.length > 0 && this.images.onEvent(Cs), this.page.isTrapped || ss.AOs(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ss = this.settled;
        this.settled = [];
        for (const Cs of ss) Cs()
      }
    }
    class zC {
      constructor(ss) {
        this.deps = ss, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ss => {
            this.modelsFailed(ss)
          },
          onWorkerLost: ss => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${is} a model worker was lost: ${ss}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.Wf = {
          setShaderPack: (ss, Cs, ts, ks, os) => (this.shaderPackArgs = [ss, Cs, ts, ks, os], this.handOverShaderPack(), !0)
        }, this.frame = ss => {
          this.frameId = null;
          const Cs = this.host;
          if (null !== Cs && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(ss)) try {
              this.drawFrame(Cs, ss)
            } catch (ts) {
              if (!this.stopIfTrapped(ts) && (this.stop(`their frame threw: ${(0,Us.l)(ts)}`), (0, As.m)(ts))) return void this.deps.onRenderFailed("frames_refused", ts);
              console.warn(`${is} the previews stopped: their frame threw`, ts)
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
        var ss, Cs;
        return null !== (ss = null === (Cs = this.host) || void 0 === Cs ? void 0 : Cs.attached()) && void 0 !== ss && ss
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ss, Cs) => ss + Cs), 0) / this.costs.length
      }
      async bindSession(ss, Cs, ts) {
        const ks = this.binding,
          os = this.sessionEnds;
        try {
          const Es = this.hostOf(ss);
          if (!Es.Phs()) {
            const Cs = (0, Rs.f)().sampleCount,
              Ps = await ts(Cs);
            if (this.sessionEnds !== os) return this.keepRendererOfEndedSession(ss, Es, Ps, Cs, ks), Cs;
            if (!Es.izs(Ps)) throw new Error("the page has a renderer already");
            (0, Bs.r)(performance.now()), this.samples = Cs, (0, Ls.d)((0, As.j)(ss))
          }
          if (!Es.attach(Cs)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === ks && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ss, Cs, ts, ks, os) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== os) try {
          ts.free()
        } catch (Es) {
          console.warn(`${is} an ended session's renderer didn't free`, Es)
        } else Cs.izs(ts) && ((0, Bs.r)(performance.now()), this.samples = ks, (0, Ls.d)(this.registryOf(ss)))
      }
      async beginSession() {
        var ss;
        let Cs = () => {};
        const ts = new Promise((ss => {
          Cs = ss
        }));
        this.binding = {
          done: ts,
          release: Cs
        }, await (null === (ss = this.opening) || void 0 === ss ? void 0 : ss.catch((() => null)));
        const ks = this.pageCanvas;
        return this.pageCanvas = null, ks
      }
      endSession(ss) {
        var Cs, ts;
        if (this.sessionEnds++, this.lastEndReturned = ss, this.endBinding(), ss) {
          try {
            var ks;
            null === (ks = this.host) || void 0 === ks || ks.detach()
          } catch (os) {
            return void console.warn(`${is} the session's core kept the page's renderer`, os)
          }!0 === (null === (Cs = this.host) || void 0 === Cs ? void 0 : Cs.attached()) && console.warn(`${is} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (ts = this.host) || void 0 === ts ? void 0 : ts.Phs()) && (0, Ls.d)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ss;
        null === (ss = this.binding) || void 0 === ss || ss.release(), this.binding = null
      }
      async openPreview(ss, Cs, ts, ks) {
        const os = await this.renderingHost(),
          Es = this.module;
        if (null === os || null === Es) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(os), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Es)
        }));
        const Ps = this.nextId++,
          Os = this.deps.createCanvas(),
          [zs, hs] = (0, Ws.g)(Cs, ts, this.deps.dpr(), ks);
        Os.width = zs, Os.height = hs;
        if (!this.guarded((() => (Es.TOs(Ps, Os), os.open(Ps, zs, hs, ss))))) throw this.hostCall(void 0, (() => {
          Es.AOs(Ps)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const ps = new OC(this, os, Ps, Os, [zs, hs], this.deps);
        return this.previews.set(Ps, ps), this.startFrames(), ps
      }
      prefetch(ss) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ss) : Promise.resolve(this.module)).then((async Cs => {
          null !== Cs && (await (null === ss || void 0 === ss ? void 0 : ss("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ss) {
        return this.prefetchedOr(ss, this.deps.fetchModel)
      }
      imageFile(ss) {
        return this.prefetchedOr(ss, ks.J)
      }
      prefetchedOr(ss, Cs) {
        const ts = this.prefetchedFiles.get(ss);
        return void 0 === ts ? Cs(ss) : ts.catch((() => Cs(ss)))
      }
      async prefetchPlayerFiles() {
        const ss = this.deps.playerFile().then((ss => this.deps.files.url(ss))),
          Cs = await Promise.all([ss, this.deps.images.lifeformAtlasUrl(as.e)]).catch((() => null));
        if (null === Cs) return;
        const [ts, ks] = Cs, os = (ss, Cs) => {
          if (null === ss) return;
          const ts = Cs(ss);
          this.prefetchedFiles.set(ss, ts), ts.catch((() => {
            this.prefetchedFiles.delete(ss)
          }))
        };
        os(ts, (ss => this.modelFile(ss))), os(ks, (ss => this.imageFile(ss)))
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
      buildModel(ss, Cs) {
        return this.startModels(), this.models.then((ts => ts(ss, Cs))).then((ss => this.unavailable ? new Promise((() => {})) : ss))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ss) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${is} the model workers didn't start: models won't draw in the previews`, ss))
      }
      called(ss) {
        return 0 !== ss && this.logError(ss, 0), ss
      }
      closePreview(ss) {
        this.previews.delete(ss.id), null !== this.module && ss.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ss) {
        if (null !== this.module && this.module !== ss) throw new Error("a second renderer module on one page");
        return this.module = ss, null === this.host && (this.host = this.guarded((() => new ss.qOs)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ss
        } = this;
        null !== ss && this.outsideCall("the game's start or end", (() => {
          ss.Dhs(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ss,
          shaderPackArgs: Cs
        } = this;
        null !== ss && null !== Cs && this.outsideCall("the shader pack's hand-over", (() => {
          ss.rzs(...Cs) || console.warn(`${is} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(ss, Cs) {
        try {
          this.hostCall(void 0, Cs)
        } catch (ts) {
          this.stop(`${ss} threw: ${(0,Us.l)(ts)}`), console.warn(`${is} the previews stopped: ${ss} threw`, ts)
        }
      }
      async loadAnimations(ss) {
        const Cs = Ps(null),
          ts = this.module;
        try {
          Cs.wasm = null === ts ? Cs.wasm : this.hostCall(Cs.wasm, (() => ts.TD()))
        } catch {}
        let ks, os;
        try {
          ks = await this.fetchAnimationTable()
        } catch (Es) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Es
          }, Cs)
        }
        if (!this.settleIfTrapped()) {
          try {
            os = ss.zhs(ks)
          } catch (Es) {
            if (this.stopIfTrapped(Es)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Es
            }, Cs)
          }
          os || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Cs)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const ss = this.host;
        return null !== ss && this.guarded((() => ss.Phs())) ? ss : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ss;
        const Cs = null !== (ss = this.module) && void 0 !== ss ? ss : await this.loadModule();
        if (null === Cs) return null;
        const ts = this.hostOf(Cs),
          ks = () => this.guarded((() => ts.Phs()));
        if (ks()) return ts;
        if (null !== (0, Bs.G)() || (0, Bs.b)()) return null;
        const os = this.deps.createCanvas();
        os.width = 1, os.height = 1;
        const Es = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const Ps = (0, Rs.f)().sampleCount;
        let Os;
        try {
          Os = await (0, As.r)(Cs, "previewRenderer", os, Ps, gs.b, Es)
        } catch (zs) {
          throw zs instanceof Gs.b ? this.stopForTrap(zs) : (0, As.n)(zs) && await this.deps.onRenderFailed("start_failed", zs), zs
        }
        return this.guarded((() => ts.izs(Os))) ? ((0, Bs.r)(performance.now()), this.samples = Ps, this.pageCanvas = os, (0, Ls.d)(this.registryOf(Cs)), ts) : ks() ? ts : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ss, Cs) {
        for (const Ps of this.previews.values()) Ps.feed();
        if (this.stopped) return;
        this.module.pY(this.deps.heldLow());
        const ts = this.deps.now(),
          ks = ss.frame(Cs);
        this.costs.push(this.deps.now() - ts), this.costs.length > 120 && this.costs.shift();
        const os = 0 !== (256 & ks),
          Es = 255 & ks;
        for (const Ps of this.previews.values()) {
          if (this.stopped) return;
          Ps.collect(os)
        }
        if (!this.stopped) {
          if (0 !== (512 & ks) && this.deps.onDrew(), os) {
            const Cs = ss.Mhs();
            for (let ss = 0; ss + 1 < Cs.length; ss += 2) Cs[ss] === Xs.O.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(Cs[ss], Cs[ss + 1])
          }
          if (Es === ds) {
            const Cs = ss.ohs(),
              ts = Cs[2] === Xs.ld.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${ts})`), void this.deps.onRenderFailed(ts, void 0, Cs[1], Cs[2] === Xs.ld.RESTORE_LOST)
          }
          if (Es === es) return this.stop(`renderer error ${ss.Chs()} (detail ${ss.khs()})`), void this.deps.onFatal(ss.Chs(), ss.khs());
          if (Es === Ns) return this.stop("the page's renderer went with its session"), void console.warn(`${is} the previews stopped: the page's renderer went with its session`);
          (0, Ts.c)(Cs), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? rs : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Bs.b)() && null === (0, Bs.G)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Gs.e)(this.module) || "failed" === (0, fs.x)())
      }
      hostCall(ss, Cs) {
        if (this.settleIfTrapped()) return ss;
        try {
          return Cs()
        } catch (ts) {
          if (this.stopIfTrapped(ts)) return ss;
          throw ts
        }
      }
      guarded(ss) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ss()
        } catch (Cs) {
          throw this.stopIfTrapped(Cs), Cs
        }
      }
      registryOf(ss) {
        return {
          HOs: (Cs, ts) => {
            this.hostCall(void 0, (() => {
              ss.HOs(Cs, ts)
            }))
          },
          XOs: Cs => {
            this.hostCall(void 0, (() => {
              ss.XOs(Cs)
            }))
          },
          ...void 0 === ss.MOs ? {} : {
            MOs: (Cs, ts) => {
              this.hostCall(void 0, (() => {
                var ks;
                null === (ks = ss.MOs) || void 0 === ks || ks.call(ss, Cs, ts)
              }))
            }
          },
          ...void 0 === ss.fOs ? {} : {
            fOs: Cs => {
              this.hostCall(void 0, (() => {
                var ts;
                null === (ts = ss.fOs) || void 0 === ts || ts.call(ss, Cs)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(rs), (0, Ls.d)(null)), !0)
      }
      stopIfTrapped(ss) {
        return !(null === this.module || !(0, Gs.f)(this.module, ss)) && (this.stopForTrap(ss), !0)
      }
      stopForTrap(ss) {
        this.stop(`their module trapped: ${(0,Us.l)(ss)}`), (0, Ls.d)(null), (0, ys.e)("previews", ss)
      }
      stop(ss) {
        this.stopped = !0, this.stopCause ??= ss;
        for (const Cs of this.previews.values()) Cs.abandon()
      }
      logError(ss, Cs) {
        const ts = `${ss}:${Cs}`;
        this.loggedErrors.has(ts) || (this.loggedErrors.add(ts), console.warn(`${is} error ${ss} (detail ${Cs})`))
      }
    }
    let hC = null;

    function pC() {
      return hC ??= new zC(function() {
        const ss = (0, ls.n)(Hs.clientSideServerUrls.staticUrl, {
          packUrl: ss => {
            var Cs, ts;
            return null !== (Cs = null === (ts = as.f.current) || void 0 === ts ? void 0 : ts.modelUrl(ss)) && void 0 !== Cs ? Cs : null
          }
        });
        return {
          loadModule: PC,
          startModels: async ss => {
            const {
              pageModelPool: Cs
            } = await ts.e(56).then((() => ts(57513))), {
              pool: ks
            } = Cs(ss);
            return (ss, Cs) => ks.build(ss, Cs)
          },
          fetchAnimations: async () => Os(await (0, ks.J)(kC())),
          playerFile: async () => (await (0, ls.l)()).PLAYER_FILE,
          onAnimationsFailed: (ss, Cs) => {
            zs("previewAnimations", kC(), ss, Cs)
          },
          provideBuiltInAnimationPack: ss => {
            Ds().provide(ss)
          },
          openExtras: Bs.y,
          files: ss,
          images: (0, as.l)((0, us.n)(ss.url), (() => as.f.current)),
          pack: as.f,
          game: Fs.e,
          fetchModel: ss => (0, ls.j)(ss),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ss => requestAnimationFrame(ss),
          cancelFrame: ss => {
            cancelAnimationFrame(ss)
          },
          onRenderFailed: oC,
          onFatal: (ss, Cs) => {
            console.error(`${is} the previews stopped: renderer error ${ss} (detail ${Cs})`)
          },
          onDeviceLost: () => {
            (0, Bs.C)() === Ks.b.webgpu && ((0, Ss.e)((0, fs.P)() ? (0, As.P)((0, fs.z)()) : null), Ms.L.lost())
          },
          onDrew: () => {
            Ms.L.drew(), (0, ns.n)()
          },
          frameDue: ns.t,
          heldLow: ns.r
        }
      }()), hC
    }
    var xC = ts(698),
      DC = ts(41834),
      qC = ts(5215);
    const fC = {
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
    var HC = ts(42349),
      TC = ts(40348),
      MC = ts(45409);
    class wC {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ss, Cs) {
        const ts = void 0 === ss ? null : (0, TC.h)(ss),
          ks = void 0 === Cs ? null : (0, TC.g)(Cs);
        return ts === this.pet && ks === this.aura || (this.pet = ts, this.aura = ks, this.companions = {
          pet: ts && XC(ts),
          aura: ks && AC(ks)
        }), this.companions
      }
    }

    function XC(ss) {
      var Cs;
      const ts = MC.COSMETIC_MODEL_KEYS.get(ss.model);
      if (void 0 === ts) return console.warn(`[bloxd-previews] pet model ${ss.model} isn't a Player attachment model`), null;
      const {
        scale: ks,
        followOffset: os,
        yawOffset: Es,
        bobAmplitude: Ps,
        bobHz: Os,
        clips: zs
      } = ss;
      return {
        model: ts,
        scale: ks,
        offset: os,
        yawOffset: Es,
        bobAmplitude: Ps,
        bobHz: Os,
        flyClip: null !== (Cs = null === zs || void 0 === zs ? void 0 : zs.fly) && void 0 !== Cs ? Cs : null
      }
    }

    function AC(ss) {
      const {
        opts: Cs,
        half: ts
      } = (0, HC.b)(ss);
      return {
        opts: JSON.stringify(Cs),
        offset: ss.offset,
        half: ts
      }
    }
    var SC = ts(4400),
      uC = ts(38998),
      nC = ts(44719);
    const vC = "[bloxd-previews]",
      lC = new Uint32Array(5);

    function VC(ss) {
      return xC.i.indexOf(ss)
    }
    const GC = new WeakSet;

    function aC(ss) {
      const Cs = (0, DC.f)(ss),
        ts = null === Cs ? -1 : FC(Cs);
      return -1 !== ts ? ts : (GC.has(ss) || (GC.add(ss), console.warn(`${vC} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function FC(ss) {
      var Cs;
      return null !== (Cs = fC[ss]) && void 0 !== Cs ? Cs : -1
    }

    function BC(ss, Cs) {
      const {
        canvas: ts
      } = Cs;
      ts.style.width = "100%", ts.style.height = "100%", ts.style.display = "block", ss.appendChild(ts)
    }

    function bC(ss) {
      const Cs = ss.getBoundingClientRect();
      return [Cs.width, Cs.height]
    }
    class cC {
      constructor(ss, Cs) {
        this.preview = ss, this.showView = Cs
      }
      show(ss) {
        this.showView(this.preview, ss)
      }
      resize(ss, Cs) {
        this.preview.resize(ss, Cs)
      }
      close() {
        this.preview.close()
      }
    }
    class KC {
      constructor(ss) {
        this.preview = ss, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new wC, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, SC.g)(ss), this.dev = {
          canvas: () => ss.canvas,
          captureFrame: Cs => (0, nC.e)((() => ss.isClosed ? null : ss.canvas), ns.b, Cs),
          isolateHead: () => {
            console.warn(`${vC} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${vC} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${vC} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ss.untilSettled().then((() => {
          if (ss.isStopped) throw new Error(`${vC} the previews stopped before the character drew: ${ss.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ss, Cs) {
        this.cosmetics[ss] = Cs, this.apply()
      }
      setNametag(ss) {
        var Cs;
        if (this.nametag = ss, null === (Cs = this.stopRasteringNametag) || void 0 === Cs || Cs.call(this), this.stopRasteringNametag = null, null === ss || void 0 === ss || !ss.name) return void this.preview.setNametag("", "null", "null");
        const ts = () => {
          this.preview.setNametag(ss.name, JSON.stringify(ss.nameColour), JSON.stringify(ss.ranks))
        };
        uC.k.untilLoadedFor(ss.name).then((() => {
          this.nametag !== ss || this.preview.isClosed || (ts(), this.stopRasteringNametag = (0, uC.g)(ts))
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
          yaw: Cs,
          pitch: ts,
          radius: ks
        } = ss;
        const os = this.preview.orbit;
        null !== os && this.preview.setOrbit({
          alpha: Cs,
          beta: ts,
          radius: null !== ks && void 0 !== ks ? ks : os.radius
        })
      }
      resetCamera() {}
      resize(ss, Cs, ts) {
        this.preview.resize(ss, Cs, void 0, ts)
      }
      close() {
        var ss;
        null === (ss = this.stopRasteringNametag) || void 0 === ss || ss.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ss;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), lC, null === (ss = this.emote) ? -1 : FC(ss));
        const Cs = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Cs !== this.companions && (this.companions = Cs, this.preview.setCompanions(Cs))
      }
    }

    function RC(ss, Cs) {
      let {
        mobType: ts,
        variation: ks,
        animation: os
      } = Cs;
      ss.setMob(VC(ts), null !== ks && void 0 !== ks ? ks : "", 1, aC(os))
    }

    function LC(ss, Cs) {
      let {
        mobType: ts,
        variation: ks,
        metaInfo: os,
        tamed: Es
      } = Cs;
      ss.setPet(VC(ts), ks, os, Es)
    }
    const gC = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class UC {
      constructor(ss, Cs, ts, ks) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ss(ts.width, ks[1], ks).then((ss => {
          if (this.closed) return void ss.close();
          const {
            style: ts
          } = ss.canvas;
          ts.position = "absolute", ts.top = "0", ts.visibility = "hidden", BC(Cs, ss), this.preview = ss, this.apply()
        })).catch((ss => {
          console.error(`${vC} couldn't open a lineup figure`, ss)
        }))
      }
      update(ss, Cs, ts, ks, os) {
        this.figure = ss, this.shown = Cs, this.order = ts, this.span = ks, this.lineup = os, this.apply()
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.preview) || void 0 === ss || ss.close(), this.preview = null
      }
      apply() {
        var ss;
        const {
          preview: Cs,
          figure: ts,
          lineup: ks
        } = this;
        if (null === Cs || null === ts) return;
        if (this.given !== ts) {
          var os;
          this.given = ts, this.loaded = !1;
          const ss = null === ts.uF ? 0 : null !== (os = (0, qC.b)(ts.uF)) && void 0 !== os ? os : 0;
          Cs.setFigure(function(ss) {
            return JSON.stringify(Object.fromEntries(ss.cosmetics))
          }(ts), ss, aC(ts.animation), ts.size), Cs.untilSettled().then((() => {
            this.given === ts && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Es,
          width: Ps
        } = this.span;
        Cs.resize(Ps, ks[1], ks);
        const {
          style: Os
        } = Cs.canvas;
        Os.top = -(null !== (ss = ts.lift) && void 0 !== ss ? ss : 0) * ks[1] + "px", Os.left = `${Es}px`, Os.width = `${Ps}px`, Os.zIndex = this.order, Os.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class yC {
      constructor(ss, Cs) {
        this.open = Cs, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = bC(ss), this.layer = document.createElement("div");
        const {
          style: ts
        } = this.layer;
        ts.position = "relative", ts.isolation = "isolate", ts.overflow = "hidden", ts.width = "100%", ts.height = "100%", ts.pointerEvents = "none", ss.appendChild(this.layer)
      }
      show(ss) {
        this.view = ss, this.place()
      }
      resize(ss, Cs) {
        this.size = [ss, Cs], this.place()
      }
      close() {
        for (const ss of this.figures) ss.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ss,
          shown: Cs
        } = this.view;
        for (const ks of this.figures.splice(ss.length)) ks.close();
        const {
          size: ts
        } = this;
        ss.forEach(((ks, os) => {
          var Es;
          const Ps = function(ss, Cs, ts, ks) {
            let [os, Es] = ks;
            const Ps = (ss + .5) * os / Cs,
              Os = Math.min(Math.max(os / Cs, 2 * ts * Es), 2 * Math.max(Ps, os - Ps));
            return {
              left: Ps - Os / 2,
              width: Os
            }
          }(os, ss.length, function(ss) {
            let {
              animation: Cs,
              size: ts
            } = ss;
            const {
              aimed: ks,
              ready: os
            } = gC;
            return (aC(Cs) === fC.gunAimed ? ks : os) * ts
          }(ks), ts);
          this.figures[os] ??= new UC(this.open, this.layer, Ps, ts), this.figures[os].update(ks, null !== (Es = Cs[os]) && void 0 !== Es && Es, function(ss, Cs) {
            return String(Math.round(1e3 * ss) + Cs)
          }(ks.size, os), Ps, ts)
        }))
      }
    }
    const WC = {
      player: Qs,
      store: Is,
      showcase: Ys
    };
    class iC {
      constructor(ss) {
        this.page = ss, this.client = "wasm"
      }
      async openMob(ss) {
        return new cC(await this.open(ss, Zs), RC)
      }
      async openPet(ss) {
        return new cC(await this.open(ss, Zs), LC)
      }
      openMobLineup(ss) {
        return new yC(ss, ((ss, Cs, ts) => this.page.openPreview(Zs, ss, Cs, ts)))
      }
      async openCharacter(ss, Cs) {
        return new KC(await this.open(ss, WC[Cs]))
      }
      async open(ss, Cs) {
        const [ts, ks] = bC(ss), os = await this.page.openPreview(Cs, ts, ks);
        return BC(ss, os), os
      }
    }
  },
  55989: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/builtInAnimations.anim.2e08830c240a39ec459a.gz"
  },
  55993: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/previewAnimations.dat.58e635794ca8c841f28b.gz"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);