export const id = 81;
export const ids = [81];
export const modules = {
  43224: (ss, ws, Gs) => {
    function us(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function ns(ss) {
      const ws = ss.particles;
      return {
        opts: {
          texture: ws.texture,
          capacity: ws.capacity,
          minLifeTime: ws.minLifeTime,
          maxLifeTime: ws.maxLifeTime,
          minSize: ws.minSize,
          maxSize: ws.maxSize,
          minEmitPower: ws.minEmitPower,
          maxEmitPower: ws.maxEmitPower,
          emitRate: ws.emitRate,
          gravity: us(ws.gravity),
          dir1: us(ws.dir1),
          dir2: us(ws.dir2),
          colorGradients: ws.colorGradients,
          blendMode: ws.blendMode
        },
        half: [ws.width / 2, ws.height / 2, ws.depth / 2]
      }
    }
    Gs.d(ws, {
      d: () => ns
    })
  },
  41264: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => os,
      j: () => bs,
      l: () => Es
    });
    var us = Gs(129);
    const ns = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      cs = "PetRoot";
    let Es = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ks = ns;
    new Map, new Map, new Map;

    function bs(ss) {
      var ws;
      return null !== (ws = (0, us.b)(Es, ss)) && void 0 !== ws ? ws : null
    }

    function os(ss) {
      var ws;
      return null !== (ws = (0, us.b)(Ks, ss)) && void 0 !== ws ? ws : null
    }
  },
  40311: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => cs
    });
    const us = new WeakMap;

    function ns(ss, ws) {
      return us.set(ss, ws), ss
    }

    function cs(ss) {
      var ws;
      return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
    }
  },
  45627: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      return new Promise((us => {
        const ns = setTimeout((() => {
            cs(), us(null)
          }), Gs),
          cs = ws((() => {
            clearTimeout(ns);
            const ws = ss();
            us(null === ws ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const ws = document.createElement("canvas");
              ws.width = ss.width, ws.height = ss.height;
              const Gs = ws.getContext("2d");
              return Gs ? (Gs.drawImage(ss, 0, 0), ws) : null
            }(ws))
          }))
      }))
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  39592: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => cs
    });
    const us = 4e5,
      ns = 2;

    function cs(ss, ws, Gs) {
      let [cs, Es] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ws], Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us, bs = Math.min(Number.isFinite(Gs) && Gs > 0 ? Gs : 1, ns);
      const os = Math.max(0, cs, ss) * Math.max(0, Es, ws) * bs * bs;
      return os > Ks && (bs *= Math.sqrt(Ks / os)), [Math.max(1, Math.floor(Math.max(0, ss) * bs)), Math.max(1, Math.floor(Math.max(0, ws) * bs))]
    }
  },
  57006: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      WasmPreviewHost: () => vw,
      pageBuiltInAnimationPack: () => Ps,
      pagePreviews: () => Uw,
      previewModule: () => uw
    });
    var us = Gs(3021),
      ns = Gs(710);
    const cs = "[bloxd-wasm-client]";

    function Es(ss) {
      const ws = {
        wasm: "unknown",
        client: String(ns.e)
      };
      try {
        var Gs;
        ws.wasm = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.oZ()) && void 0 !== Gs ? Gs : ws.wasm
      } catch {}
      return ws
    }
    async function Ks(ss) {
      if (ss.length < 2 || 31 !== ss[0] || 139 !== ss[1]) return ss;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ws
        } = await Promise.resolve().then((() => Gs(5215)));
        return ws(ss)
      }
      const ws = new Blob([ss]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ws).arrayBuffer())
    }

    function bs(ss, ws, us, ns) {
      Promise.resolve().then((() => Gs(39889))).then((Gs => {
        let {
          reportDataLoadFailure: cs
        } = Gs;
        cs(ss, ws, us, ns)
      }), (ws => {
        console.warn(`${cs} ${ss} didn't load, and the report couldn't be sent`, us.error, ws)
      }))
    }
    const os = [3e4, 12e4, 3e5];
    class Zs {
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
        const ws = Es(ss),
          Gs = await async function(ss, ws) {
            let Gs;
            try {
              Gs = await ss()
            } catch (us) {
              return {
                stage: "fetch",
                error: us
              }
            }
            try {
              return ws(Gs) ? null : {
                stage: "decode",
                error: null
              }
            } catch (us) {
              return {
                stage: "decode",
                error: us
              }
            }
          }((() => this.deps.fetch()), (ws => {
            const Gs = ss.zJs(ws);
            return Gs && this.resolveSet(ws), Gs
          }));
        if (null !== Gs) {
          if ("fetch" === Gs.stage) {
            this.loading = null;
            const ws = os[this.retries++];
            void 0 !== ws && this.deps.later((() => {
              this.provide(ss)
            }), ws)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Gs, ws))
        }
      }
    }
    let Us = null;

    function Ps() {
      return Us ??= new Zs({
        fetch: async () => Ks(await (0, us.D)(xs(), {
          priority: "low"
        })),
        onFailed: (ss, ws) => {
          bs("builtInAnimations", xs(), ss, ws)
        },
        later: (ss, ws) => {
          setTimeout(ss, ws)
        }
      }), Us
    }

    function xs() {
      return Gs(57009)
    }
    var qs = Gs(3018),
      ks = Gs(1396),
      Qs = Gs(952),
      Ms = Gs(950),
      ls = Gs(987),
      Cs = Gs(7073),
      ms = Gs(39790),
      gs = Gs(39839),
      rs = Gs(45241),
      Ds = (Gs(39922), Gs(39585)),
      ys = Gs(40011),
      Fs = Gs(40019),
      zs = Gs(40022),
      Os = Gs(39804),
      Is = Gs(45257),
      es = Gs(45264),
      Bs = Gs(39781),
      Hs = Gs(45173),
      Ts = Gs(45190),
      hs = Gs(40047),
      Ss = Gs(45195),
      ts = Gs(45249),
      Rs = Gs(39638),
      Ws = Gs(39503),
      Vs = Gs(3015),
      Ls = Gs(39592);
    const ps = "[bloxd-previews]",
      vs = "their module trapped elsewhere",
      Ys = "it has no renderer build",
      as = 0,
      fs = 1,
      Ns = 2,
      Xs = 3,
      As = 1,
      ds = 2,
      is = 3,
      sw = 0,
      ww = 1,
      Gw = 2;

    function uw(ss) {
      const ws = ss,
        Gs = (0, ms.$)(ss),
        us = (0, ms.n)(ss);
      return null !== Gs && null !== us && "function" === typeof ws.CJs && "function" === typeof ws.rJs && "function" === typeof ws.FJs && "function" === typeof ws.AEs ? ws : null
    }

    function nw() {
      return Gs(57013)
    }
    async function Ew(ss, ws, us) {
      var ns;
      let cs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ss && (0, Bs.v)();
      const Ks = await (0, Bs.K)();
      if (null === Ks || (0, ms.q)(Ks) || (0, Bs.b)()) return;
      const bs = "webgpu" === Ks.backend;
      if (!bs && "lost" !== ss) return;
      const os = bs && (0, Ms.n)(Ks.adapter, null !== us && void 0 !== us ? us : null, "lost" === ss, cs),
        Zs = null !== (ns = "lost" === ss ? (0, gs.m)((0, qs.M)() ? (0, ms.$)((0, qs.y)()) : null) : void 0) && void 0 !== ns ? ns : ws,
        Us = bs ? (0, ms.mb)(ss, void 0, (0, gs.c)(Zs)) : (0, ls.l)() ? null : ls.f;
      if (null === Us) {
        (0, Bs.p)();
        try {
          await async function(ss, ws, us, ns, cs) {
            let {
              restoreLost: Ks,
              adapterRemembered: bs
            } = cs;
            const os = (0, qs.M)(),
              {
                flushCrashReports: Zs,
                reportRenderReload: Us
              } = await Promise.resolve().then((() => Gs(39889)));
            Us(ss.backend, ns, Es(os ? (0, qs.y)() : null), {
              from: "home",
              cause: ws,
              restoreLost: Ks,
              adapterRemembered: bs,
              ...Jw(ss, ws, us)
            }), await Zs(Ts.c)
          }(Ks, ss, Zs, null !== us && void 0 !== us ? us : "start_failed" === ss ? 0 : 1, {
            restoreLost: cs,
            adapterRemembered: os
          })
        } catch (xs) {
          console.warn(`${ps} ${Ks.backend} failed at home (${ss}), and its report couldn't be sent`, xs)
        }(0, Ts.i)()
      } else {
        var Ps;
        const ws = Jw(Ks, ss, Zs),
          us = `${bs?"WebGPU":"WebGL"} failed at home (${ss}${void 0===ws.error?"":`: ${ws.error instanceof Error?ws.error.message:(0,Ws.k)(ws.error)}`}) and ${Us}`;
        console.warn(`${ps} ${us}: the previews stop`, null !== (Ps = ws.error) && void 0 !== Ps ? Ps : ""), (0, Bs.r)({
          why: us,
          webgpu: bs
        });
        try {
          const {
            countRenderLost: us
          } = await Promise.resolve().then((() => Gs(39889)));
          us(ss, ws.error, ws.context)
        } catch (ks) {
          console.warn(`${ps} ${Ks.backend} failed at home (${ss}), and its count couldn't be sent`, ks)
        }
      }
    }

    function Jw(ss, ws, Gs) {
      let {
        adapter: us
      } = ss;
      return {
        error: Gs,
        context: {
          adapter: us,
          boundAtMs: "start_failed" === ws ? null : (0, Bs.H)(),
          indirectHangs: (0, Bs.y)(),
          restoresSkipped: (0, Bs.I)()
        }
      }
    }
    let Kw = Ys;
    async function jw(ss) {
      if (!(0, qs.M)()) {
        await (null === ss || void 0 === ss ? void 0 : ss("renderer pick", {
          longStep: !0
        }));
        const ws = await (0, Bs.K)();
        if (null === ws) return Kw = Ys, null;
        if ((0, ms.q)(ws)) return Kw = function(ss) {
          return (0, ms.u)(ss) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`
        }(ws), null;
        const Gs = await ws.load();
        if (await (null === ss || void 0 === ss ? void 0 : ss("renderer instantiation", {
            longStep: !0
          })), await (0, Hs.e)(Gs), !(0, qs.M)()) return Kw = `its ${ws.backend} renderer build didn't load`, null
      }
      const ws = uw((0, qs.y)());
      return null === ws && (Kw = "its module has no previews"), ws
    }
    class bw {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.page = ss, this.host = ws, this.id = Gs, this.canvas = us, this.size = ns, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const Es = {
            ...cs.images,
            glbUrl: ss => {
              var ws;
              return null !== (ws = this.models.drawnUrl(ss)) && void 0 !== ws ? ws : cs.images.glbUrl(ss)
            }
          },
          Ks = ws => ss.modelFile(ws);
        this.images = new rs.e(Es, (ss => {
          console.warn(`${ps} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
        }), {
          fetchFile: Ks,
          fetchImage: ws => ss.imageFile(ws)
        }), ss.startModels(), this.models = new ys.g(cs.files, ((ws, Gs) => ss.buildModel(ws, Gs)), (ss => {
          console.warn(`${ps} model file ${ss.file} (${ss.url}) failed`, ss.error)
        }), {
          fetchFile: Ks,
          onWritten: (ss, ws) => {
            this.images.glbWritten(ss, ws)
          },
          onTaken: (ss, ws) => {
            this.images.glbTaken(ss, ws)
          }
        }), this.write = (ss, ws, Gs) => {
          if (this.closed) return !0;
          if (ss === ys.b) {
            const ss = new DataView(Gs.buffer, Gs.byteOffset, zs.e),
              us = ss.getUint32(0, !0),
              ns = ss.getUint32(zs.h, !0),
              cs = this.page.hostCall(Gw, (() => this.host.jjs(this.id, us, ws, Gs.subarray(zs.e))));
            return this.outcomes.push([ns, cs]), !0
          }
          return ss === rs.c && (this.page.hostCall(void 0, (() => {
            this.host.ojs(this.id, Gs)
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
      resize(ss, ws, Gs, us) {
        if (this.closed) return;
        const [ns, cs] = (0, Ls.h)(ss, ws, this.page.dpr(), Gs, us);
        ns === this.size[0] && cs === this.size[1] || (this.size = [ns, cs], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ns, cs)
        })), this.changed())
      }
      setMob(ss, ws, Gs, us) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kjs(this.id, ss, ws, Gs, us))))
      }
      setPet(ss, ws, Gs, us) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.rjs(this.id, ss, ws, Gs, us))))
      }
      setPlayer(ss, ws, Gs) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Pjs(this.id, ss, ws, Gs))))
      }
      setCompanions(ss) {
        var ws;
        let {
          pet: Gs,
          aura: us
        } = ss;
        if (this.closed) return;
        const ns = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.model) && void 0 !== ws ? ws : -1,
          cs = new Float64Array(Gs ? [Gs.scale, ...Gs.offset, Gs.yawOffset, Gs.bobAmplitude, Gs.bobHz] : []),
          Es = new Float64Array(us ? [...us.offset, ...us.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ss, ws;
          this.host.Ujs(this.id, ns, cs, null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.flyClip) && void 0 !== ss ? ss : "", null !== (ws = null === us || void 0 === us ? void 0 : us.opts) && void 0 !== ws ? ws : "", Es)
        }))
      }
      setNametag(ss, ws, Gs) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.ljs(this.id, ss, ws, Gs)
        })))
      }
      setFigure(ss, ws, Gs, us) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xjs(this.id, ss, ws, Gs, us))))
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
          alpha: ws,
          beta: Gs,
          radius: us
        } = ss;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.gjs(this.id, ws, Gs, us)
        })))
      }
      get skipsFrames() {
        return this.parked && !this.restaging || this.still && !this.parked && this.holdsPicture
      }
      get isSettled() {
        return this.quiet >= 3 && !this.changedSinceFrame
      }
      get holdsPicture() {
        return this.isSettled && this.drawnSinceBusy
      }
      get idleParked() {
        return this.skipsFrames && !this.loading
      }
      get loading() {
        return (this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered) > 0 || this.images.waiting > 0 || this.images.inFlight > 0
      }
      setParked(ss) {
        this.closed || ss === this.parked || (this.parked = ss, ss ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ss) {
        this.closed || ss === this.still || (this.still = ss, ss || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ss => {
          this.settled.push(ss)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Is.h)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Ds.n)(), this.page.wake()
      }
      endRestage() {
        var ss;
        this.restaging = !1, null === (ss = this.restageHold) || void 0 === ss || ss.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ss, ws] of this.outcomes) {
          const Gs = ws === sw ? [] : [ws === ww ? ss : (ss | ys.f) >>> 0];
          this.models.taken(ss, Gs)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ss) {
        let ws = !1;
        if (ss) {
          const ss = this.host.Fjs(this.id);
          for (const ws of ss) this.models.request(ws);
          const Gs = this.host.yjs(this.id);
          Gs.length > 0 && this.images.onEvent(Gs), ws = ss.length > 0 || Gs.length > 0
        }
        this.changedSinceFrame = !1;
        const Gs = ws || this.loading;
        this.quiet = Gs ? 0 : this.quiet + 1, Gs ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(ss) {
        this.page.hostCall(void 0, (() => {
          const ws = this.host.close(this.id);
          ws.length > 0 && this.images.onEvent(ws), this.page.isTrapped || ss.FJs(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ss = this.settled;
        this.settled = [];
        for (const ws of ss) ws()
      }
    }
    class ow {
      constructor(ss) {
        this.deps = ss, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = Ys, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ss => {
            this.modelsFailed(ss)
          },
          onWorkerLost: ss => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${ps} a model worker was lost: ${ss}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.zP = {
          setShaderPack: (ss, ws, Gs, us, ns) => (this.shaderPackArgs = [ss, ws, Gs, us, ns], this.handOverShaderPack(), !0)
        }, this.frame = ss => {
          this.frameId = null;
          const ws = this.host;
          if (!(null === ws || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ss)) try {
              this.drawFrame(ws, ss)
            } catch (Gs) {
              if (!this.stopIfTrapped(Gs) && (this.stop(`their frame threw: ${(0,Ws.k)(Gs)}`), (0, ms.w)(Gs))) return void this.deps.onRenderFailed("frames_refused", Gs);
              console.warn(`${ps} the previews stopped: their frame threw`, Gs)
            } else this.startFrames()
        }, ss.pack.onChange((() => {
          this.packChanged()
        })), ss.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ss of this.previews.values()) ss.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ss of this.previews.values()) ss.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ss, ws;
        return null !== (ss = null === (ws = this.host) || void 0 === ws ? void 0 : ws.attached()) && void 0 !== ss && ss
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ss, ws) => ss + ws), 0) / this.costs.length
      }
      async bindSession(ss, ws, Gs) {
        const us = this.binding,
          ns = this.sessionEnds;
        try {
          const cs = this.hostOf(ss);
          if (!cs.bjs()) {
            const ws = (0, Ss.g)().sampleCount,
              Es = await Gs(ws);
            if (this.sessionEnds !== ns) return this.keepRendererOfEndedSession(ss, cs, Es, ws, us), ws;
            if (!cs.YKs(Es)) throw new Error("the page has a renderer already");
            (0, Bs.t)(performance.now()), this.samples = ws, (0, ts.g)((0, ms.n)(ss))
          }
          if (!cs.attach(ws)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === us && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ss, ws, Gs, us, ns) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== ns) try {
          Gs.free()
        } catch (cs) {
          console.warn(`${ps} an ended session's renderer didn't free`, cs)
        } else ws.YKs(Gs) && ((0, Bs.t)(performance.now()), this.samples = us, (0, ts.g)(this.registryOf(ss)))
      }
      async beginSession() {
        var ss;
        let ws = () => {};
        const Gs = new Promise((ss => {
          ws = ss
        }));
        this.binding = {
          done: Gs,
          release: ws
        }, await (null === (ss = this.opening) || void 0 === ss ? void 0 : ss.catch((() => null)));
        const us = this.pageCanvas;
        return this.pageCanvas = null, us
      }
      endSession(ss) {
        var ws, Gs;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ss, this.endBinding(), ss) {
          try {
            var us;
            null === (us = this.host) || void 0 === us || us.detach()
          } catch (ns) {
            return void console.warn(`${ps} the session's core kept the page's renderer`, ns)
          }!0 === (null === (ws = this.host) || void 0 === ws ? void 0 : ws.attached()) && console.warn(`${ps} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Gs = this.host) || void 0 === Gs ? void 0 : Gs.bjs()) && (0, ts.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ss;
        null === (ss = this.binding) || void 0 === ss || ss.release(), this.binding = null
      }
      async openPreview(ss, ws, Gs, us) {
        const ns = await this.renderingHost(),
          cs = this.module;
        if (null === ns || null === cs) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(ns), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(cs)
        }));
        const Es = this.nextId++,
          Ks = this.deps.createCanvas(),
          [bs, os] = (0, Ls.h)(ws, Gs, this.deps.dpr(), us);
        Ks.width = bs, Ks.height = os;
        if (!this.guarded((() => (cs.rJs(Es, Ks), ns.open(Es, bs, os, ss))))) throw this.hostCall(void 0, (() => {
          cs.FJs(Es)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Zs = new bw(this, ns, Es, Ks, [bs, os], this.deps);
        return this.previews.set(Es, Zs), this.startFrames(), Zs
      }
      prefetch(ss) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ss) : Promise.resolve(this.module)).then((async ws => {
          null !== ws && (await (null === ss || void 0 === ss ? void 0 : ss("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ss) {
        return this.prefetchedOr(ss, this.deps.fetchModel)
      }
      imageFile(ss) {
        return this.prefetchedOr(ss, us.D)
      }
      prefetchedOr(ss, ws) {
        const Gs = this.prefetchedFiles.get(ss);
        return void 0 === Gs ? ws(ss) : Gs.catch((() => ws(ss)))
      }
      async prefetchPlayerFiles() {
        const ss = this.deps.playerFile().then((ss => this.deps.files.url(ss))),
          ws = await Promise.all([ss, this.deps.images.lifeformAtlasUrl(Is.b)]).catch((() => null));
        if (null === ws) return;
        const [Gs, us] = ws, ns = (ss, ws) => {
          if (null === ss) return;
          const Gs = ws(ss);
          this.prefetchedFiles.set(ss, Gs), Gs.catch((() => {
            this.prefetchedFiles.delete(ss)
          }))
        };
        ns(Gs, (ss => this.modelFile(ss))), ns(us, (ss => this.imageFile(ss)))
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
      buildModel(ss, ws) {
        return this.startModels(), this.models.then((Gs => Gs(ss, ws))).then((ss => this.unavailable ? new Promise((() => {})) : ss))
      }
      restartModelsIfFailed() {
        const ss = [...this.previews.values()].some((ss => !ss.idleParked));
        !this.unavailable || this.modelsRestarted || ss || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ss) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${ps} the model workers didn't start: models won't draw in the previews`, ss))
      }
      called(ss) {
        return 0 !== ss && this.logError(ss, 0), ss
      }
      closePreview(ss) {
        this.previews.delete(ss.id), null !== this.module && ss.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ss) {
        if (null !== this.module && this.module !== ss) throw new Error("a second renderer module on one page");
        return this.module = ss, null === this.host && (this.host = this.guarded((() => new ss.CJs)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ss
        } = this;
        null !== ss && this.outsideCall("the game's start or end", (() => {
          ss.qjs(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ss,
          shaderPackArgs: ws
        } = this;
        null !== ss && null !== ws && (this.outsideCall("the shader pack's hand-over", (() => {
          ss.aKs(...ws) || console.warn(`${ps} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ss, ws) {
        try {
          this.hostCall(void 0, ws)
        } catch (Gs) {
          this.stop(`${ss} threw: ${(0,Ws.k)(Gs)}`), console.warn(`${ps} the previews stopped: ${ss} threw`, Gs)
        }
      }
      async loadAnimations(ss) {
        const ws = Es(null),
          Gs = this.module;
        try {
          ws.wasm = null === Gs ? ws.wasm : this.hostCall(ws.wasm, (() => Gs.oZ()))
        } catch {}
        let us, ns;
        try {
          us = await this.fetchAnimationTable()
        } catch (cs) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: cs
          }, ws)
        }
        if (!this.settleIfTrapped()) {
          try {
            ns = ss.Zjs(us)
          } catch (cs) {
            if (this.stopIfTrapped(cs)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: cs
            }, ws)
          }
          ns || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, ws)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = vs, null;
        const ss = this.host;
        return null !== ss && this.guarded((() => ss.bjs())) ? ss : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ss;
        const ws = null !== (ss = this.module) && void 0 !== ss ? ss : await this.loadModule();
        if (null === ws) return this.noHostWhy = Kw, null;
        const Gs = this.hostOf(ws),
          us = () => this.guarded((() => Gs.bjs()));
        if (us()) return Gs;
        const ns = (0, Bs.F)();
        if (null !== ns || (0, Bs.b)()) return this.noHostWhy = null !== ns ? `its renderer was lost at home: ${ns.why}` : "it is reloading", null;
        const cs = this.deps.createCanvas();
        cs.width = 1, cs.height = 1;
        const Es = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = vs, null;
        const Ks = (0, Ss.g)().sampleCount;
        let bs;
        try {
          bs = await (0, ms.C)(ws, "previewRenderer", cs, Ks, Rs.c, Es)
        } catch (os) {
          throw os instanceof Os.e ? this.stopForTrap(os) : (0, ms.y)(os) && await this.deps.onRenderFailed("start_failed", os), os
        }
        return this.guarded((() => Gs.YKs(bs))) ? ((0, Bs.t)(performance.now()), this.samples = Ks, this.pageCanvas = cs, (0, ts.g)(this.registryOf(ws)), Gs) : us() ? Gs : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ss of this.previews.values())
          if (!ss.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ss, ws) {
        for (const Es of this.previews.values()) Es.feed();
        if (this.stopped) return;
        this.module.AEs(this.deps.heldLow());
        const Gs = this.deps.now(),
          us = ss.frame(ws);
        this.costs.push(this.deps.now() - Gs), this.costs.length > 120 && this.costs.shift();
        const ns = 0 !== (256 & us),
          cs = 255 & us;
        this.lastFrameDrew = 0 !== (512 & us);
        for (const Es of this.previews.values()) {
          if (this.stopped) return;
          Es.collect(ns)
        }
        if (!this.stopped) {
          if (0 !== (512 & us) && this.deps.onDrew(), ns) {
            const ws = ss.Djs();
            for (let ss = 0; ss + 1 < ws.length; ss += 2) ws[ss] === Cs.M.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(ws[ss], ws[ss + 1])
          }
          if (cs === As) {
            const ws = ss.Kjs(),
              Gs = ws[2] === Cs.cd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Gs})`), void this.deps.onRenderFailed(Gs, void 0, ws[1], ws[2] === Cs.cd.RESTORE_LOST)
          }
          if (cs === ds) return this.stop(`renderer error ${ss.Ejs()} (detail ${ss.Jjs()})`), void this.deps.onFatal(ss.Ejs(), ss.Jjs());
          if (cs === is) return this.stop("the page's renderer went with its session"), void console.warn(`${ps} the previews stopped: the page's renderer went with its session`);
          (0, Qs.b)(ws), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? vs : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Bs.b)() && null === (0, Bs.F)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Os.m)(this.module) || "failed" === (0, qs.u)())
      }
      hostCall(ss, ws) {
        if (this.settleIfTrapped()) return ss;
        try {
          return ws()
        } catch (Gs) {
          if (this.stopIfTrapped(Gs)) return ss;
          throw Gs
        }
      }
      guarded(ss) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ss()
        } catch (ws) {
          throw this.stopIfTrapped(ws), ws
        }
      }
      registryOf(ss) {
        return {
          gJs: (ws, Gs) => {
            this.hostCall(void 0, (() => {
              ss.gJs(ws, Gs)
            }))
          },
          yJs: ws => {
            this.hostCall(void 0, (() => {
              ss.yJs(ws)
            }))
          },
          ...void 0 === ss.DJs ? {} : {
            DJs: (ws, Gs) => {
              this.hostCall(void 0, (() => {
                var us;
                null === (us = ss.DJs) || void 0 === us || us.call(ss, ws, Gs)
              }))
            }
          },
          ...void 0 === ss.mJs ? {} : {
            mJs: ws => {
              this.hostCall(void 0, (() => {
                var Gs;
                null === (Gs = ss.mJs) || void 0 === Gs || Gs.call(ss, ws)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(vs), (0, ts.g)(null)), !0)
      }
      stopIfTrapped(ss) {
        return !(null === this.module || !(0, Os.o)(this.module, ss)) && (this.stopForTrap(ss), !0)
      }
      stopForTrap(ss) {
        this.stop(`their module trapped: ${(0,Ws.k)(ss)}`), (0, ts.g)(null), (0, Vs.c)("previews", ss)
      }
      stop(ss) {
        this.stopped = !0, this.stopCause ??= ss;
        for (const ws of this.previews.values()) ws.abandon()
      }
      logError(ss, ws) {
        const Gs = `${ss}:${ws}`;
        this.loggedErrors.has(Gs) || (this.loggedErrors.add(Gs), console.warn(`${ps} error ${ss} (detail ${ws})`))
      }
    }
    let Zw = null;

    function Uw() {
      return Zw ??= new ow(function() {
        const ss = (0, Fs.i)(ks.clientSideServerUrls.staticUrl, {
          packUrl: ss => {
            var ws, Gs;
            return null !== (ws = null === (Gs = Is.f.current) || void 0 === Gs ? void 0 : Gs.modelUrl(ss)) && void 0 !== ws ? ws : null
          }
        });
        return {
          loadModule: jw,
          startModels: async ss => {
            const {
              pageModelPool: ws
            } = await Gs.e(56).then((() => Gs(58509))), {
              pool: us
            } = ws(ss);
            return (ss, ws) => us.build(ss, ws)
          },
          fetchAnimations: async () => Ks(await (0, us.D)(nw())),
          playerFile: async () => (await (0, Fs.h)()).PLAYER_FILE,
          onAnimationsFailed: (ss, ws) => {
            bs("previewAnimations", nw(), ss, ws)
          },
          provideBuiltInAnimationPack: ss => {
            Ps().provide(ss)
          },
          openExtras: Bs.B,
          files: ss,
          images: (0, Is.i)((0, rs.l)(ss.url), (() => Is.f.current)),
          pack: Is.f,
          game: es.d,
          fetchModel: ss => (0, Fs.f)(ss),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ss => requestAnimationFrame(ss),
          cancelFrame: ss => {
            cancelAnimationFrame(ss)
          },
          onRenderFailed: Ew,
          onFatal: (ss, ws) => {
            console.error(`${ps} the previews stopped: renderer error ${ss} (detail ${ws})`)
          },
          onDeviceLost: () => {
            (0, Bs.D)() === hs.e.webgpu && ((0, gs.g)((0, qs.M)() ? (0, ms.$)((0, qs.y)()) : null), Ms.E.lost())
          },
          onDrew: () => {
            Ms.E.drew(), (0, Ds.r)()
          },
          frameDue: Ds.u,
          heldLow: Ds.s
        }
      }()), Zw
    }
    var Pw = Gs(683),
      xw = Gs(40311);
    const qw = {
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
      },
      kw = "[bloxd-previews]";

    function Qw(ss, ws) {
      const {
        canvas: Gs
      } = ws;
      Gs.style.width = "100%", Gs.style.height = "100%", Gs.style.display = "block", ss.appendChild(Gs)
    }

    function Mw(ss) {
      const ws = ss.getBoundingClientRect();
      return [ws.width, ws.height]
    }
    const lw = new WeakSet;

    function Cw(ss) {
      const ws = (0, xw.f)(ss),
        Gs = null === ws ? -1 : mw(ws);
      return -1 !== Gs ? Gs : (lw.has(ss) || (lw.add(ss), console.warn(`${kw} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function mw(ss) {
      var ws;
      return null !== (ws = qw[ss]) && void 0 !== ws ? ws : -1
    }
    var gw = Gs(43224),
      rw = Gs(41264),
      Dw = Gs(46322);
    class yw {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ss, ws) {
        const Gs = void 0 === ss ? null : (0, rw.j)(ss),
          us = void 0 === ws ? null : (0, rw.i)(ws);
        return Gs === this.pet && us === this.aura || (this.pet = Gs, this.aura = us, this.companions = {
          pet: Gs && Fw(Gs),
          aura: us && zw(us)
        }), this.companions
      }
    }

    function Fw(ss) {
      var ws;
      const Gs = Dw.COSMETIC_MODEL_KEYS.get(ss.model);
      if (void 0 === Gs) return console.warn(`[bloxd-previews] pet model ${ss.model} isn't a Player attachment model`), null;
      const {
        scale: us,
        followOffset: ns,
        yawOffset: cs,
        bobAmplitude: Es,
        bobHz: Ks,
        clips: bs
      } = ss;
      return {
        model: Gs,
        scale: us,
        offset: ns,
        yawOffset: cs,
        bobAmplitude: Es,
        bobHz: Ks,
        flyClip: null !== (ws = null === bs || void 0 === bs ? void 0 : bs.fly) && void 0 !== ws ? ws : null
      }
    }

    function zw(ss) {
      const {
        opts: ws,
        half: Gs
      } = (0, gw.d)(ss);
      return {
        opts: JSON.stringify(ws),
        offset: ss.offset,
        half: Gs
      }
    }
    var Ow = Gs(5054),
      Iw = Gs(39735),
      ew = Gs(45627),
      Bw = Gs(5624);
    const Hw = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Tw {
      constructor(ss, ws, Gs, us, ns) {
        this.onDrawn = ns, this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ss(Gs.width, us[1], us).then((ss => {
          if (this.closed) return void ss.close();
          Qw(ws, ss);
          const {
            style: Gs
          } = ss.canvas;
          Gs.position = "absolute", Gs.top = "0", Gs.visibility = "hidden", this.preview = ss, this.apply()
        })).catch((ss => {
          console.error(`${kw} couldn't open a lineup figure`, ss)
        }))
      }
      isDrawn(ss) {
        return this.loaded && this.given === ss
      }
      update(ss, ws, Gs, us, ns) {
        this.figure = ss, this.shown = ws, this.order = Gs, this.span = us, this.lineup = ns, this.apply()
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.preview) || void 0 === ss || ss.close(), this.preview = null
      }
      apply() {
        var ss;
        const {
          preview: ws,
          figure: Gs,
          lineup: us
        } = this;
        if (null === ws || null === Gs) return;
        if (this.given !== Gs) {
          var ns;
          this.given = Gs, this.loaded = !1;
          const ss = null === Gs.Sy ? 0 : null !== (ns = (0, Bw.c)(Gs.Sy)) && void 0 !== ns ? ns : 0;
          ws.setFigure(function(ss) {
            return JSON.stringify(Object.fromEntries(ss.cosmetics))
          }(Gs), ss, Cw(Gs.animation), Gs.size), ws.untilSettled().then((() => {
            this.given !== Gs || this.closed || ws.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
          }))
        }
        const {
          left: cs,
          width: Es
        } = this.span;
        ws.resize(Es, us[1], us);
        const {
          style: Ks
        } = ws.canvas;
        Ks.top = -(null !== (ss = Gs.lift) && void 0 !== ss ? ss : 0) * us[1] + "px", Ks.left = `${cs}px`, Ks.width = `${Es}px`, Ks.zIndex = this.order, Ks.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class hw {
      constructor(ss, ws) {
        this.open = ws, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Mw(ss), this.layer = document.createElement("div");
        const {
          style: Gs
        } = this.layer;
        Gs.position = "relative", Gs.isolation = "isolate", Gs.overflow = "hidden", Gs.width = "100%", Gs.height = "100%", Gs.pointerEvents = "none", ss.appendChild(this.layer)
      }
      show(ss) {
        this.view = ss, this.place()
      }
      resize(ss, ws) {
        this.size = [ss, ws], this.place()
      }
      close() {
        for (const ss of this.figures) ss.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ss,
          shown: ws
        } = this.view;
        for (const us of this.figures.splice(ss.length)) us.close();
        const {
          size: Gs
        } = this;
        ss.forEach(((us, ns) => {
          var cs;
          const Es = function(ss, ws, Gs, us) {
            let [ns, cs] = us;
            const Es = (ss + .5) * ns / ws,
              Ks = Math.min(Math.max(ns / ws, 2 * Gs * cs), 2 * Math.max(Es, ns - Es));
            return {
              left: Es - Ks / 2,
              width: Ks
            }
          }(ns, ss.length, function(ss) {
            let {
              animation: ws,
              size: Gs
            } = ss;
            const {
              aimed: us,
              ready: ns
            } = Hw;
            return (Cw(ws) === qw.gunAimed ? us : ns) * Gs
          }(us), Gs);
          this.figures[ns] ??= new Tw(this.open, this.layer, Es, Gs, (() => {
            this.checkDrawn()
          })), this.figures[ns].update(us, null !== (cs = ws[ns]) && void 0 !== cs && cs, function(ss, ws) {
            return String(Math.round(1e3 * ss) + ws)
          }(us.size, ns), Es, Gs)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ss
        } = this;
        var ws;
        ss.figures.every(((ws, Gs) => !ss.shown[Gs] || this.figures[Gs].isDrawn(ws))) && this.drawnView !== ss && (this.drawnView = ss, null === (ws = ss.onDrawn) || void 0 === ws || ws.call(ss))
      }
    }
    const Sw = new Uint32Array(5);

    function tw(ss) {
      return Pw.h.indexOf(ss)
    }
    class Rw {
      constructor(ss, ws) {
        this.preview = ss, this.showView = ws
      }
      show(ss) {
        this.showView(this.preview, ss)
      }
      resize(ss, ws) {
        this.preview.resize(ss, ws)
      }
      close() {
        this.preview.close()
      }
    }
    class Ww {
      constructor(ss) {
        this.preview = ss, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Sw, this.tunings = new yw, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, Ow.g)(ss), this.dev = {
          canvas: () => ss.canvas,
          captureFrame: ws => (0, ew.b)((() => ss.isClosed ? null : ss.canvas), Ds.c, ws),
          isolateHead: () => {
            console.warn(`${kw} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${kw} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${kw} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ss.untilSettled().then((() => {
          if (ss.isStopped) throw new Error(`${kw} the previews stopped before the character drew: ${ss.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ss, ws) {
        this.cosmetics[ss] = ws, this.apply()
      }
      setArmour(ss) {
        ss.length === this.armour.length && ss.every(((ss, ws) => ss === this.armour[ws])) || (this.armour = ss, this.apply())
      }
      setParked(ss) {
        this.preview.setParked(ss)
      }
      setStill(ss) {
        this.preview.setStill(ss)
      }
      setNametag(ss) {
        var ws;
        if (this.nametag = ss, null === (ws = this.stopRasteringNametag) || void 0 === ws || ws.call(this), this.stopRasteringNametag = null, null === ss || void 0 === ss || !ss.name) return void this.preview.setNametag("", "null", "null");
        const Gs = () => {
          this.preview.setNametag(ss.name, JSON.stringify(ss.nameColour), JSON.stringify(ss.ranks))
        };
        Iw.n.untilLoadedFor(ss.name).then((() => {
          this.nametag !== ss || this.preview.isClosed || (Gs(), this.stopRasteringNametag = (0, Iw.l)(Gs))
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
          yaw: ws,
          pitch: Gs,
          radius: us
        } = ss;
        const ns = this.preview.orbit;
        null !== ns && this.preview.setOrbit({
          alpha: ws,
          beta: Gs,
          radius: null !== us && void 0 !== us ? us : ns.radius
        })
      }
      resetCamera() {}
      resize(ss, ws, Gs) {
        this.preview.resize(ss, ws, void 0, Gs)
      }
      close() {
        var ss;
        null === (ss = this.stopRasteringNametag) || void 0 === ss || ss.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ss;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (ss = this.emote) ? -1 : mw(ss));
        const ws = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ws !== this.companions && (this.companions = ws, this.preview.setCompanions(ws))
      }
    }

    function Vw(ss, ws) {
      let {
        mobType: Gs,
        variation: us,
        animation: ns
      } = ws;
      ss.setMob(tw(Gs), null !== us && void 0 !== us ? us : "", 1, Cw(ns))
    }

    function Lw(ss, ws) {
      let {
        mobType: Gs,
        variation: us,
        metaInfo: ns,
        tamed: cs
      } = ws;
      ss.setPet(tw(Gs), us, ns, cs)
    }
    const pw = {
      player: fs,
      store: Ns,
      showcase: Xs
    };
    class vw {
      constructor(ss) {
        this.page = ss, this.client = "wasm"
      }
      async openMob(ss) {
        return new Rw(await this.open(ss, as), Vw)
      }
      async openPet(ss) {
        return new Rw(await this.open(ss, as), Lw)
      }
      openMobLineup(ss) {
        return new hw(ss, ((ss, ws, Gs) => this.page.openPreview(as, ss, ws, Gs)))
      }
      async openCharacter(ss, ws) {
        return new Ww(await this.open(ss, pw[ws]))
      }
      async open(ss, ws) {
        const [Gs, us] = Mw(ss), ns = await this.page.openPreview(ws, Gs, us);
        return Qw(ss, ns), ns
      }
    }
  },
  57009: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  57013: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);