export const id = 73;
export const ids = [73];
export const modules = {
  41227: (ss, Qs, fs) => {
    function Ts(ss) {
      return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
    }

    function ws(ss) {
      const Qs = ss.particles;
      return {
        opts: {
          texture: Qs.texture,
          gH: Qs.gH,
          minLifeTime: Qs.minLifeTime,
          maxLifeTime: Qs.maxLifeTime,
          minSize: Qs.minSize,
          maxSize: Qs.maxSize,
          minEmitPower: Qs.minEmitPower,
          maxEmitPower: Qs.maxEmitPower,
          emitRate: Qs.emitRate,
          gravity: Ts(Qs.gravity),
          dir1: Ts(Qs.dir1),
          dir2: Ts(Qs.dir2),
          colorGradients: Qs.colorGradients,
          blendMode: Qs.blendMode
        },
        half: [Qs.width / 2, Qs.height / 2, Qs.depth / 2]
      }
    }
    fs.d(Qs, {
      c: () => ws
    })
  },
  41205: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => vs,
      k: () => Fs,
      o: () => Ks
    });
    var Ts = fs(202);
    const ws = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ds = "PetRoot";
    let Ks = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ls = ws;
    new Map, new Map;

    function Fs(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.b)(Ks, ss)) && void 0 !== Qs ? Qs : null
    }

    function vs(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.b)(ls, ss)) && void 0 !== Qs ? Qs : null
    }
  },
  40713: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss, Qs) {
      return Ts.set(ss, Qs), ss
    }

    function Ds(ss) {
      var Qs;
      return null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : null
    }
  },
  43398: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      return new Promise((Ts => {
        const ws = setTimeout((() => {
            Ds(), Ts(null)
          }), fs),
          Ds = Qs((() => {
            clearTimeout(ws);
            const Qs = ss();
            Ts(null === Qs ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const Qs = document.createElement("canvas");
              Qs.width = ss.width, Qs.height = ss.height;
              const fs = Qs.getContext("2d");
              return fs ? (fs.drawImage(ss, 0, 0), Qs) : null
            }(Qs))
          }))
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  37980: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      f: () => Ds
    });
    const Ts = 4e5,
      ws = 2;

    function Ds(ss, Qs, fs) {
      let [Ds, Ks] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Qs], ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ts, Fs = Math.min(Number.isFinite(fs) && fs > 0 ? fs : 1, ws);
      const vs = Math.max(0, Ds, ss) * Math.max(0, Ks, Qs) * Fs * Fs;
      return vs > ls && (Fs *= Math.sqrt(ls / vs)), [Math.max(1, Math.floor(Math.max(0, ss) * Fs)), Math.max(1, Math.floor(Math.max(0, Qs) * Fs))]
    }
  },
  35770: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      f: () => Hs,
      i: () => Us
    });
    const Ts = .01,
      ws = .08,
      Ds = .01,
      Ks = 5,
      ls = 100,
      Fs = 40,
      vs = 800;

    function Us(ss, Qs, fs) {
      return {
        ...ss,
        alpha: ss.alpha - Qs * Ts,
        beta: Math.min(Math.PI - Ds, Math.max(Ds, ss.beta - fs * Ts))
      }
    }

    function Hs(ss) {
      const {
        canvas: Qs
      } = ss;
      let fs = null;
      const Ts = ss => {
          var Ts;
          fs = {
            pointer: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY
          }, null === (Ts = Qs.setPointerCapture) || void 0 === Ts || Ts.call(Qs, ss.pointerId)
        },
        Ds = Qs => {
          var Ts;
          const ws = ss.orbit;
          if ((null === (Ts = fs) || void 0 === Ts ? void 0 : Ts.pointer) !== Qs.pointerId || null === ws) return;
          const Ds = Qs.clientX - fs.x,
            Ks = Qs.clientY - fs.y;
          fs = {
            ...fs,
            x: Qs.clientX,
            y: Qs.clientY
          }, ss.setOrbit({
            ...Us(ws, Ds, Ks),
            radius: ws.radius
          })
        },
        Hs = ss => {
          var Qs;
          (null === (Qs = fs) || void 0 === Qs ? void 0 : Qs.pointer) === ss.pointerId && (fs = null)
        },
        as = Qs => {
          const fs = ss.orbit;
          if (null === fs) return;
          Qs.preventDefault();
          const Ts = Qs.deltaY * (Qs.deltaMode === WheelEvent.DOM_DELTA_LINE ? Fs : Qs.deltaMode === WheelEvent.DOM_DELTA_PAGE ? vs : 1),
            Ds = Math.min(ls, Math.max(Ks, fs.radius + Ts * ws));
          ss.setOrbit({
            ...fs,
            radius: Ds
          })
        };
      return Qs.style.touchAction = "none", Qs.addEventListener("pointerdown", Ts), Qs.addEventListener("pointermove", Ds), Qs.addEventListener("pointerup", Hs), Qs.addEventListener("pointercancel", Hs), Qs.addEventListener("wheel", as, {
        passive: !1
      }), () => {
        Qs.removeEventListener("pointerdown", Ts), Qs.removeEventListener("pointermove", Ds), Qs.removeEventListener("pointerup", Hs), Qs.removeEventListener("pointercancel", Hs), Qs.removeEventListener("wheel", as)
      }
    }
  },
  54103: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      WasmPreviewHost: () => iQ,
      pageBuiltInAnimationPack: () => as,
      pagePreviews: () => vQ,
      previewModule: () => QQ
    });
    var Ts = fs(2457),
      ws = fs(649);
    const Ds = "[bloxd-wasm-client]";

    function Ks(ss) {
      const Qs = {
        wasm: "unknown",
        client: String(ws.d)
      };
      try {
        var fs;
        Qs.wasm = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.EH()) && void 0 !== fs ? fs : Qs.wasm
      } catch {}
      return Qs
    }
    async function ls(ss) {
      if (ss.length < 2 || 31 !== ss[0] || 139 !== ss[1]) return ss;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Qs
        } = await Promise.resolve().then((() => fs(4086)));
        return Qs(ss)
      }
      const Qs = new Blob([ss]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Qs).arrayBuffer())
    }

    function Fs(ss, Qs, Ts, ws) {
      Promise.resolve().then((() => fs(38202))).then((fs => {
        let {
          reportDataLoadFailure: Ds
        } = fs;
        Ds(ss, Qs, Ts, ws)
      }), (Qs => {
        console.warn(`${Ds} ${ss} didn't load, and the report couldn't be sent`, Ts.error, Qs)
      }))
    }
    const vs = [3e4, 12e4, 3e5];
    class Us {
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
        const Qs = Ks(ss),
          fs = await async function(ss, Qs) {
            let fs;
            try {
              fs = await ss()
            } catch (Ts) {
              return {
                stage: "fetch",
                error: Ts
              }
            }
            try {
              return Qs(fs) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Ts) {
              return {
                stage: "decode",
                error: Ts
              }
            }
          }((() => this.deps.fetch()), (Qs => {
            const fs = ss.GDs(Qs);
            return fs && this.resolveSet(Qs), fs
          }));
        if (null !== fs) {
          if ("fetch" === fs.stage) {
            this.loading = null;
            const Qs = vs[this.retries++];
            void 0 !== Qs && this.deps.later((() => {
              this.provide(ss)
            }), Qs)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(fs, Qs))
        }
      }
    }
    let Hs = null;

    function as() {
      return Hs ??= new Us({
        fetch: async () => ls(await (0, Ts.J)(Bs(), {
          priority: "low"
        })),
        onFailed: (ss, Qs) => {
          Fs("builtInAnimations", Bs(), ss, Qs)
        },
        later: (ss, Qs) => {
          setTimeout(ss, Qs)
        }
      }), Hs
    }

    function Bs() {
      return fs(54110)
    }
    var Os = fs(2454),
      As = fs(1272),
      Ms = fs(338),
      ys = fs(329),
      es = fs(676),
      ns = fs(5926),
      Ns = fs(38133),
      cs = fs(38160),
      Gs = fs(43179),
      Cs = (fs(38243), fs(37975)),
      ks = fs(38303),
      hs = fs(38307),
      Zs = fs(38312),
      Ls = fs(38139),
      ds = fs(43198),
      ts = fs(43205),
      rs = fs(38130),
      us = fs(43086),
      Is = fs(43115),
      ps = fs(38334),
      xs = fs(43131),
      qs = fs(43189),
      ms = fs(37984),
      is = fs(37912),
      Vs = fs(2449),
      Es = fs(37980);
    const zs = "[bloxd-previews]",
      Ys = 0,
      gs = 1,
      bs = 2,
      Ws = 3,
      Xs = 1,
      Rs = 2,
      Ps = 3,
      os = 0,
      Ss = 1,
      sQ = 2;

    function QQ(ss) {
      const Qs = ss,
        fs = (0, Ns.P)(ss),
        Ts = (0, Ns.k)(ss);
      return null !== fs && null !== Ts && "function" === typeof Qs.ODs && "function" === typeof Qs.eDs && "function" === typeof Qs.cDs && "function" === typeof Qs.Iq ? Qs : null
    }

    function fQ() {
      return fs(54119)
    }
    async function TQ(ss, Qs, Ts) {
      var ws;
      let Ds = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ss && (0, rs.y)();
      const ls = await (0, rs.T)();
      if (null === ls || (0, Ns.m)(ls) || (0, rs.c)()) return;
      const Fs = "webgpu" === ls.backend;
      if (!Fs && "lost" !== ss) return;
      const vs = Fs && (0, ys.u)(ls.adapter, null !== Ts && void 0 !== Ts ? Ts : null, "lost" === ss, Ds),
        Us = null !== (ws = "lost" === ss ? (0, cs.h)((0, Os.V)() ? (0, Ns.P)((0, Os.F)()) : null) : void 0) && void 0 !== ws ? ws : Qs,
        Hs = Fs ? (0, Ns.bb)(ss, void 0, (0, cs.b)(Us)) : (0, es.s)() ? null : es.f;
      if (null === Hs) {
        (0, rs.s)();
        try {
          await async function(ss, Qs, Ts, ws, Ds) {
            let {
              restoreLost: ls,
              adapterRemembered: Fs
            } = Ds;
            const vs = (0, Os.V)(),
              {
                flushCrashReports: Us,
                reportRenderReload: Hs
              } = await Promise.resolve().then((() => fs(38202)));
            Hs(ss.backend, ws, Ks(vs ? (0, Os.F)() : null), {
              from: "home",
              cause: Qs,
              restoreLost: ls,
              adapterRemembered: Fs,
              ...wQ(ss, Qs, Ts)
            }), await Us(Is.e)
          }(ls, ss, Us, null !== Ts && void 0 !== Ts ? Ts : "start_failed" === ss ? 0 : 1, {
            restoreLost: Ds,
            adapterRemembered: vs
          })
        } catch (Bs) {
          console.warn(`${zs} ${ls.backend} failed at home (${ss}), and its report couldn't be sent`, Bs)
        }(0, Is.h)()
      } else {
        var as;
        const Qs = wQ(ls, ss, Us),
          Ts = `${Fs?"WebGPU":"WebGL"} failed at home (${ss}${void 0===Qs.error?"":`: ${Qs.error instanceof Error?Qs.error.message:(0,is.j)(Qs.error)}`}) and ${Hs}`;
        console.warn(`${zs} ${Ts}: the previews stop`, null !== (as = Qs.error) && void 0 !== as ? as : ""), (0, rs.v)({
          why: Ts,
          webgpu: Fs
        });
        try {
          const {
            countRenderLost: Ts
          } = await Promise.resolve().then((() => fs(38202)));
          Ts(ss, Qs.error, Qs.context)
        } catch (As) {
          console.warn(`${zs} ${ls.backend} failed at home (${ss}), and its count couldn't be sent`, As)
        }
      }
    }

    function wQ(ss, Qs, fs) {
      let {
        adapter: Ts
      } = ss;
      return {
        error: fs,
        context: {
          adapter: Ts,
          boundAtMs: "start_failed" === Qs ? null : (0, rs.O)(),
          indirectHangs: (0, rs.C)(),
          restoresSkipped: (0, rs.R)()
        }
      }
    }
    async function DQ(ss) {
      if (!(0, Os.V)()) {
        await (null === ss || void 0 === ss ? void 0 : ss("renderer pick", {
          longStep: !0
        }));
        const Qs = await (0, rs.T)();
        if (null === Qs || (0, Ns.m)(Qs)) return null;
        const fs = await Qs.load();
        if (await (null === ss || void 0 === ss ? void 0 : ss("renderer instantiation", {
            longStep: !0
          })), await (0, us.c)(fs), !(0, Os.V)()) return null
      }
      return QQ((0, Os.F)())
    }
    class KQ {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.page = ss, this.host = Qs, this.id = fs, this.canvas = Ts, this.size = ws, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const Ks = {
            ...Ds.images,
            glbUrl: ss => {
              var Qs;
              return null !== (Qs = this.models.drawnUrl(ss)) && void 0 !== Qs ? Qs : Ds.images.glbUrl(ss)
            }
          },
          ls = Qs => ss.modelFile(Qs);
        this.images = new Gs.c(Ks, (ss => {
          console.warn(`${zs} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
        }), {
          fetchFile: ls,
          fetchImage: Qs => ss.imageFile(Qs)
        }), ss.startModels(), this.models = new ks.h(Ds.files, ((Qs, fs) => ss.buildModel(Qs, fs)), (ss => {
          console.warn(`${zs} model file ${ss.file} (${ss.url}) failed`, ss.error)
        }), {
          fetchFile: ls,
          onWritten: (ss, Qs) => {
            this.images.glbWritten(ss, Qs)
          },
          onTaken: (ss, Qs) => {
            this.images.glbTaken(ss, Qs)
          }
        }), this.write = (ss, Qs, fs) => {
          if (this.closed) return !0;
          if (ss === ks.c) {
            const ss = new DataView(fs.buffer, fs.byteOffset, Zs.d),
              Ts = ss.getUint32(0, !0),
              ws = ss.getUint32(Zs.e, !0),
              Ds = this.page.hostCall(sQ, (() => this.host.wls(this.id, Ts, Qs, fs.subarray(Zs.d))));
            return this.outcomes.push([ws, Ds]), !0
          }
          return ss === Gs.b && (this.page.hostCall(void 0, (() => {
            this.host.Kls(this.id, fs)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(ss, Qs, fs, Ts) {
        if (this.closed) return;
        const [ws, Ds] = (0, Es.f)(ss, Qs, this.page.dpr(), fs, Ts);
        ws === this.size[0] && Ds === this.size[1] || (this.size = [ws, Ds], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ws, Ds)
        })))
      }
      setMob(ss, Qs, fs, Ts) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.als(this.id, ss, Qs, fs, Ts))))
      }
      setPet(ss, Qs, fs, Ts) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Als(this.id, ss, Qs, fs, Ts))))
      }
      setPlayer(ss, Qs, fs) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.vls(this.id, ss, Qs, fs))))
      }
      setCompanions(ss) {
        var Qs;
        let {
          pet: fs,
          aura: Ts
        } = ss;
        if (this.closed) return;
        const ws = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.model) && void 0 !== Qs ? Qs : -1,
          Ds = new Float64Array(fs ? [fs.scale, ...fs.offset, fs.yawOffset, fs.bobAmplitude, fs.bobHz] : []),
          Ks = new Float64Array(Ts ? [...Ts.offset, ...Ts.half] : []);
        this.page.hostCall(void 0, (() => {
          var ss, Qs;
          this.host.Fls(this.id, ws, Ds, null !== (ss = null === fs || void 0 === fs ? void 0 : fs.flyClip) && void 0 !== ss ? ss : "", null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.opts) && void 0 !== Qs ? Qs : "", Ks)
        }))
      }
      setNametag(ss, Qs, fs) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.Bls(this.id, ss, Qs, fs)
        }))
      }
      setFigure(ss, Qs, fs, Ts) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Uls(this.id, ss, Qs, fs, Ts))))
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
          alpha: Qs,
          beta: fs,
          radius: Ts
        } = ss;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.Ols(this.id, Qs, fs, Ts)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((ss => {
          this.settled.push(ss)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, ds.g)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [ss, Qs] of this.outcomes) {
          const fs = Qs === os ? [] : [Qs === Ss ? ss : (ss | ks.g) >>> 0];
          this.models.taken(ss, fs)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ss) {
        let Qs = !1;
        if (ss) {
          const ss = this.host.els(this.id);
          for (const Qs of ss) this.models.request(Qs);
          const fs = this.host.yls(this.id);
          fs.length > 0 && this.images.onEvent(fs), Qs = ss.length > 0 || fs.length > 0
        }
        const fs = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          Ts = Qs || fs > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = Ts ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(ss) {
        this.page.hostCall(void 0, (() => {
          const Qs = this.host.close(this.id);
          Qs.length > 0 && this.images.onEvent(Qs), this.page.isTrapped || ss.cDs(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const ss = this.settled;
        this.settled = [];
        for (const Qs of ss) Qs()
      }
    }
    class lQ {
      constructor(ss) {
        this.deps = ss, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ss => {
            this.modelsFailed(ss)
          },
          onWorkerLost: ss => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${zs} a model worker was lost: ${ss}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.UO = {
          setShaderPack: (ss, Qs, fs, Ts, ws) => (this.shaderPackArgs = [ss, Qs, fs, Ts, ws], this.handOverShaderPack(), !0)
        }, this.frame = ss => {
          this.frameId = null;
          const Qs = this.host;
          if (null !== Qs && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(ss)) try {
              this.drawFrame(Qs, ss)
            } catch (fs) {
              if (!this.stopIfTrapped(fs) && (this.stop(), (0, Ns.o)(fs))) return void this.deps.onRenderFailed("frames_refused", fs);
              console.warn(`${zs} the previews stopped: their frame threw`, fs)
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
        var ss, Qs;
        return null !== (ss = null === (Qs = this.host) || void 0 === Qs ? void 0 : Qs.attached()) && void 0 !== ss && ss
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ss, Qs) => ss + Qs), 0) / this.costs.length
      }
      async bindSession(ss, Qs, fs) {
        const Ts = this.binding,
          ws = this.sessionEnds;
        try {
          const Ds = this.hostOf(ss);
          if (!Ds.Dls()) {
            const Qs = (0, xs.f)().sampleCount,
              Ks = await fs(Qs);
            if (this.sessionEnds !== ws) return this.keepRendererOfEndedSession(ss, Ds, Ks, Qs, Ts), Qs;
            if (!Ds.mKs(Ks)) throw new Error("the page has a renderer already");
            (0, rs.x)(performance.now()), this.samples = Qs, (0, qs.i)((0, Ns.k)(ss))
          }
          if (!Ds.attach(Qs)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Ts && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ss, Qs, fs, Ts, ws) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== ws) try {
          fs.free()
        } catch (Ds) {
          console.warn(`${zs} an ended session's renderer didn't free`, Ds)
        } else Qs.mKs(fs) && ((0, rs.x)(performance.now()), this.samples = Ts, (0, qs.i)(this.registryOf(ss)))
      }
      async beginSession() {
        var ss;
        let Qs = () => {};
        const fs = new Promise((ss => {
          Qs = ss
        }));
        this.binding = {
          done: fs,
          release: Qs
        }, await (null === (ss = this.opening) || void 0 === ss ? void 0 : ss.catch((() => null)));
        const Ts = this.pageCanvas;
        return this.pageCanvas = null, Ts
      }
      endSession(ss) {
        var Qs, fs;
        if (this.sessionEnds++, this.lastEndReturned = ss, this.endBinding(), ss) {
          try {
            var Ts;
            null === (Ts = this.host) || void 0 === Ts || Ts.detach()
          } catch (ws) {
            return void console.warn(`${zs} the session's core kept the page's renderer`, ws)
          }!0 === (null === (Qs = this.host) || void 0 === Qs ? void 0 : Qs.attached()) && console.warn(`${zs} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (fs = this.host) || void 0 === fs ? void 0 : fs.Dls()) && (0, qs.i)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var ss;
        null === (ss = this.binding) || void 0 === ss || ss.release(), this.binding = null
      }
      async openPreview(ss, Qs, fs, Ts) {
        const ws = await this.renderingHost(),
          Ds = this.module;
        if (null === ws || null === Ds) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(ws), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Ds)
        }));
        const Ks = this.nextId++,
          ls = this.deps.createCanvas(),
          [Fs, vs] = (0, Es.f)(Qs, fs, this.deps.dpr(), Ts);
        ls.width = Fs, ls.height = vs;
        if (!this.guarded((() => (Ds.eDs(Ks, ls), ws.open(Ks, Fs, vs, ss))))) throw this.hostCall(void 0, (() => {
          Ds.cDs(Ks)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Us = new KQ(this, ws, Ks, ls, [Fs, vs], this.deps);
        return this.previews.set(Ks, Us), this.startFrames(), Us
      }
      prefetch(ss) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ss) : Promise.resolve(this.module)).then((async Qs => {
          null !== Qs && (await (null === ss || void 0 === ss ? void 0 : ss("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ss) {
        return this.prefetchedOr(ss, this.deps.fetchModel)
      }
      imageFile(ss) {
        return this.prefetchedOr(ss, Ts.J)
      }
      prefetchedOr(ss, Qs) {
        const fs = this.prefetchedFiles.get(ss);
        return void 0 === fs ? Qs(ss) : fs.catch((() => Qs(ss)))
      }
      async prefetchPlayerFiles() {
        const ss = this.deps.playerFile().then((ss => this.deps.files.url(ss))),
          Qs = await Promise.all([ss, this.deps.images.lifeformAtlasUrl(ds.d)]).catch((() => null));
        if (null === Qs) return;
        const [fs, Ts] = Qs, ws = (ss, Qs) => {
          if (null === ss) return;
          const fs = Qs(ss);
          this.prefetchedFiles.set(ss, fs), fs.catch((() => {
            this.prefetchedFiles.delete(ss)
          }))
        };
        ws(fs, (ss => this.modelFile(ss))), ws(Ts, (ss => this.imageFile(ss)))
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
      buildModel(ss, Qs) {
        return this.startModels(), this.models.then((fs => fs(ss, Qs))).then((ss => this.unavailable ? new Promise((() => {})) : ss))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ss) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${zs} the model workers didn't start: models won't draw in the previews`, ss))
      }
      called(ss) {
        return 0 !== ss && this.logError(ss, 0), ss
      }
      closePreview(ss) {
        this.previews.delete(ss.id), null !== this.module && ss.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(ss) {
        if (null !== this.module && this.module !== ss) throw new Error("a second renderer module on one page");
        return this.module = ss, null === this.host && (this.host = this.guarded((() => new ss.ODs)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ss
        } = this;
        null !== ss && this.outsideCall("the game's start or end", (() => {
          ss.Hls(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: ss,
          shaderPackArgs: Qs
        } = this;
        null !== ss && null !== Qs && this.outsideCall("the shader pack's hand-over", (() => {
          ss.VKs(...Qs) || console.warn(`${zs} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(ss, Qs) {
        try {
          this.hostCall(void 0, Qs)
        } catch (fs) {
          this.stop(), console.warn(`${zs} the previews stopped: ${ss} threw`, fs)
        }
      }
      async loadAnimations(ss) {
        const Qs = Ks(null),
          fs = this.module;
        try {
          Qs.wasm = null === fs ? Qs.wasm : this.hostCall(Qs.wasm, (() => fs.EH()))
        } catch {}
        let Ts, ws;
        try {
          Ts = await this.fetchAnimationTable()
        } catch (Ds) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Ds
          }, Qs)
        }
        if (!this.settleIfTrapped()) {
          try {
            ws = ss.lls(Ts)
          } catch (Ds) {
            if (this.stopIfTrapped(Ds)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Ds
            }, Qs)
          }
          ws || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Qs)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const ss = this.host;
        return null !== ss && this.guarded((() => ss.Dls())) ? ss : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var ss;
        const Qs = null !== (ss = this.module) && void 0 !== ss ? ss : await this.loadModule();
        if (null === Qs) return null;
        const fs = this.hostOf(Qs),
          Ts = () => this.guarded((() => fs.Dls()));
        if (Ts()) return fs;
        if (null !== (0, rs.K)() || (0, rs.c)()) return null;
        const ws = this.deps.createCanvas();
        ws.width = 1, ws.height = 1;
        const Ds = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const Ks = (0, xs.f)().sampleCount;
        let ls;
        try {
          ls = await (0, Ns.t)(Qs, "previewRenderer", ws, Ks, ms.g, Ds)
        } catch (Fs) {
          throw Fs instanceof Ls.e ? this.stopForTrap(Fs) : (0, Ns.p)(Fs) && await this.deps.onRenderFailed("start_failed", Fs), Fs
        }
        return this.guarded((() => fs.mKs(ls))) ? ((0, rs.x)(performance.now()), this.samples = Ks, this.pageCanvas = ws, (0, qs.i)(this.registryOf(Qs)), fs) : Ts() ? fs : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ss, Qs) {
        for (const Ks of this.previews.values()) Ks.feed();
        if (this.stopped) return;
        this.module.Iq(this.deps.heldLow());
        const fs = this.deps.now(),
          Ts = ss.frame(Qs);
        this.costs.push(this.deps.now() - fs), this.costs.length > 120 && this.costs.shift();
        const ws = 0 !== (256 & Ts),
          Ds = 255 & Ts;
        for (const Ks of this.previews.values()) {
          if (this.stopped) return;
          Ks.collect(ws)
        }
        if (!this.stopped) {
          if (0 !== (512 & Ts) && this.deps.onDrew(), ws) {
            const Qs = ss.Mls();
            for (let ss = 0; ss + 1 < Qs.length; ss += 2) Qs[ss] === ns.B.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(Qs[ss], Qs[ss + 1])
          }
          if (Ds !== Xs) {
            if (Ds === Rs) return this.stop(), void this.deps.onFatal(ss.Qls(), ss.fls());
            if (Ds === Ps) return this.stop(), void console.warn(`${zs} the previews stopped: the page's renderer went with its session`);
            (0, Ms.d)(Qs), this.startFrames()
          } else {
            const Qs = ss.Tls();
            this.stop();
            const fs = Qs[2] === ns.gd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(fs, void 0, Qs[1], Qs[2] === ns.gd.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, rs.c)() && null === (0, rs.K)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Ls.j)(this.module) || "failed" === (0, Os.E)())
      }
      hostCall(ss, Qs) {
        if (this.settleIfTrapped()) return ss;
        try {
          return Qs()
        } catch (fs) {
          if (this.stopIfTrapped(fs)) return ss;
          throw fs
        }
      }
      guarded(ss) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return ss()
        } catch (Qs) {
          throw this.stopIfTrapped(Qs), Qs
        }
      }
      registryOf(ss) {
        return {
          yDs: (Qs, fs) => {
            this.hostCall(void 0, (() => {
              ss.yDs(Qs, fs)
            }))
          },
          NDs: Qs => {
            this.hostCall(void 0, (() => {
              ss.NDs(Qs)
            }))
          },
          ...void 0 === ss.nDs ? {} : {
            nDs: (Qs, fs) => {
              this.hostCall(void 0, (() => {
                var Ts;
                null === (Ts = ss.nDs) || void 0 === Ts || Ts.call(ss, Qs, fs)
              }))
            }
          },
          ...void 0 === ss.MDs ? {} : {
            MDs: Qs => {
              this.hostCall(void 0, (() => {
                var fs;
                null === (fs = ss.MDs) || void 0 === fs || fs.call(ss, Qs)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, qs.i)(null)), !0)
      }
      stopIfTrapped(ss) {
        return !(null === this.module || !(0, Ls.l)(this.module, ss)) && (this.stopForTrap(ss), !0)
      }
      stopForTrap(ss) {
        this.stop(), (0, qs.i)(null), (0, Vs.f)("previews", ss)
      }
      stop() {
        this.stopped = !0;
        for (const ss of this.previews.values()) ss.abandon()
      }
      logError(ss, Qs) {
        const fs = `${ss}:${Qs}`;
        this.loggedErrors.has(fs) || (this.loggedErrors.add(fs), console.warn(`${zs} error ${ss} (detail ${Qs})`))
      }
    }
    let FQ = null;

    function vQ() {
      return FQ ??= new lQ(function() {
        const ss = (0, hs.p)(As.clientSideServerUrls.staticUrl, {
          packUrl: ss => {
            var Qs, fs;
            return null !== (Qs = null === (fs = ds.e.current) || void 0 === fs ? void 0 : fs.modelUrl(ss)) && void 0 !== Qs ? Qs : null
          }
        });
        return {
          loadModule: DQ,
          startModels: async ss => {
            const {
              pageModelPool: Qs
            } = await fs.e(52).then((() => fs(55472))), {
              pool: Ts
            } = Qs(ss);
            return (ss, Qs) => Ts.build(ss, Qs)
          },
          fetchAnimations: async () => ls(await (0, Ts.J)(fQ())),
          playerFile: async () => (await (0, hs.o)()).PLAYER_FILE,
          onAnimationsFailed: (ss, Qs) => {
            Fs("previewAnimations", fQ(), ss, Qs)
          },
          provideBuiltInAnimationPack: ss => {
            as().provide(ss)
          },
          openExtras: rs.G,
          files: ss,
          images: (0, ds.h)((0, Gs.g)(ss.url), (() => ds.e.current)),
          pack: ds.e,
          game: ts.e,
          fetchModel: ss => (0, hs.g)(ss),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ss => requestAnimationFrame(ss),
          cancelFrame: ss => {
            cancelAnimationFrame(ss)
          },
          onRenderFailed: TQ,
          onFatal: (ss, Qs) => {
            console.error(`${zs} the previews stopped: renderer error ${ss} (detail ${Qs})`)
          },
          onDeviceLost: () => {
            (0, rs.H)() === ps.c.webgpu && ((0, cs.e)((0, Os.V)() ? (0, Ns.P)((0, Os.F)()) : null), ys.N.lost())
          },
          onDrew: () => {
            ys.N.drew(), (0, Cs.m)()
          },
          frameDue: Cs.p,
          heldLow: Cs.o
        }
      }()), FQ
    }
    var UQ = fs(632),
      HQ = fs(40713),
      aQ = fs(4740);
    const BQ = {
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
    var OQ = fs(41227),
      AQ = fs(41205),
      MQ = fs(44096);
    class yQ {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ss, Qs) {
        const fs = void 0 === ss ? null : (0, AQ.k)(ss),
          Ts = void 0 === Qs ? null : (0, AQ.i)(Qs);
        return fs === this.pet && Ts === this.aura || (this.pet = fs, this.aura = Ts, this.companions = {
          pet: fs && eQ(fs),
          aura: Ts && nQ(Ts)
        }), this.companions
      }
    }

    function eQ(ss) {
      var Qs;
      const fs = MQ.COSMETIC_MODEL_KEYS.get(ss.model);
      if (void 0 === fs) return console.warn(`[bloxd-previews] pet model ${ss.model} isn't a Player attachment model`), null;
      const {
        scale: Ts,
        followOffset: ws,
        yawOffset: Ds,
        bobAmplitude: Ks,
        bobHz: ls,
        clips: Fs
      } = ss;
      return {
        model: fs,
        scale: Ts,
        offset: ws,
        yawOffset: Ds,
        bobAmplitude: Ks,
        bobHz: ls,
        flyClip: null !== (Qs = null === Fs || void 0 === Fs ? void 0 : Fs.fly) && void 0 !== Qs ? Qs : null
      }
    }

    function nQ(ss) {
      const {
        opts: Qs,
        half: fs
      } = (0, OQ.c)(ss);
      return {
        opts: JSON.stringify(Qs),
        offset: ss.offset,
        half: fs
      }
    }
    var NQ = fs(35770),
      cQ = fs(38085),
      GQ = fs(43398);
    const jQ = "[bloxd-previews]",
      CQ = new Uint32Array(5);

    function kQ(ss) {
      return UQ.j.indexOf(ss)
    }
    const hQ = new WeakSet;

    function ZQ(ss) {
      const Qs = (0, HQ.g)(ss),
        fs = null === Qs ? -1 : LQ(Qs);
      return -1 !== fs ? fs : (hQ.has(ss) || (hQ.add(ss), console.warn(`${jQ} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function LQ(ss) {
      var Qs;
      return null !== (Qs = BQ[ss]) && void 0 !== Qs ? Qs : -1
    }

    function dQ(ss, Qs) {
      const {
        canvas: fs
      } = Qs;
      fs.style.width = "100%", fs.style.height = "100%", fs.style.display = "block", ss.appendChild(fs)
    }

    function tQ(ss) {
      const Qs = ss.getBoundingClientRect();
      return [Qs.width, Qs.height]
    }
    class JQ {
      constructor(ss, Qs) {
        this.preview = ss, this.showView = Qs
      }
      show(ss) {
        this.showView(this.preview, ss)
      }
      resize(ss, Qs) {
        this.preview.resize(ss, Qs)
      }
      close() {
        this.preview.close()
      }
    }
    class rQ {
      constructor(ss) {
        this.preview = ss, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new yQ, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, NQ.f)(ss), this.dev = {
          canvas: () => ss.canvas,
          captureFrame: Qs => (0, GQ.e)((() => ss.isClosed ? null : ss.canvas), Cs.e, Qs),
          isolateHead: () => {
            console.warn(`${jQ} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${jQ} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${jQ} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = ss.untilSettled().then((() => {
          if (ss.isStopped) throw new Error(`${jQ} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ss, Qs) {
        this.cosmetics[ss] = Qs, this.apply()
      }
      setNametag(ss) {
        var Qs;
        if (this.nametag = ss, null === (Qs = this.stopRasteringNametag) || void 0 === Qs || Qs.call(this), this.stopRasteringNametag = null, null === ss || void 0 === ss || !ss.name) return void this.preview.setNametag("", "null", "null");
        const fs = () => {
          this.preview.setNametag(ss.name, JSON.stringify(ss.nameColour), JSON.stringify(ss.ranks))
        };
        cQ.h.untilLoadedFor(ss.name).then((() => {
          this.nametag !== ss || this.preview.isClosed || (fs(), this.stopRasteringNametag = (0, cQ.g)(fs))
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
          yaw: Qs,
          pitch: fs,
          radius: Ts
        } = ss;
        const ws = this.preview.orbit;
        null !== ws && this.preview.setOrbit({
          alpha: Qs,
          beta: fs,
          radius: null !== Ts && void 0 !== Ts ? Ts : ws.radius
        })
      }
      resetCamera() {}
      resize(ss, Qs, fs) {
        this.preview.resize(ss, Qs, void 0, fs)
      }
      close() {
        var ss;
        null === (ss = this.stopRasteringNametag) || void 0 === ss || ss.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var ss;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), CQ, null === (ss = this.emote) ? -1 : LQ(ss));
        const Qs = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Qs !== this.companions && (this.companions = Qs, this.preview.setCompanions(Qs))
      }
    }

    function uQ(ss, Qs) {
      let {
        mobType: fs,
        variation: Ts,
        animation: ws
      } = Qs;
      ss.setMob(kQ(fs), null !== Ts && void 0 !== Ts ? Ts : "", 1, ZQ(ws))
    }

    function IQ(ss, Qs) {
      let {
        mobType: fs,
        variation: Ts,
        metaInfo: ws,
        tamed: Ds
      } = Qs;
      ss.setPet(kQ(fs), Ts, ws, Ds)
    }
    const pQ = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class xQ {
      constructor(ss, Qs, fs, Ts) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, ss(fs.width, Ts[1], Ts).then((ss => {
          if (this.closed) return void ss.close();
          const {
            style: fs
          } = ss.canvas;
          fs.position = "absolute", fs.top = "0", fs.visibility = "hidden", dQ(Qs, ss), this.preview = ss, this.apply()
        })).catch((ss => {
          console.error(`${jQ} couldn't open a lineup figure`, ss)
        }))
      }
      update(ss, Qs, fs, Ts, ws) {
        this.figure = ss, this.shown = Qs, this.order = fs, this.span = Ts, this.lineup = ws, this.apply()
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.preview) || void 0 === ss || ss.close(), this.preview = null
      }
      apply() {
        var ss;
        const {
          preview: Qs,
          figure: fs,
          lineup: Ts
        } = this;
        if (null === Qs || null === fs) return;
        if (this.given !== fs) {
          var ws;
          this.given = fs, this.loaded = !1;
          const ss = null === fs.uC ? 0 : null !== (ws = (0, aQ.e)(fs.uC)) && void 0 !== ws ? ws : 0;
          Qs.setFigure(function(ss) {
            return JSON.stringify(Object.fromEntries(ss.cosmetics))
          }(fs), ss, ZQ(fs.animation), fs.size), Qs.untilSettled().then((() => {
            this.given === fs && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Ds,
          width: Ks
        } = this.span;
        Qs.resize(Ks, Ts[1], Ts);
        const {
          style: ls
        } = Qs.canvas;
        ls.top = -(null !== (ss = fs.lift) && void 0 !== ss ? ss : 0) * Ts[1] + "px", ls.left = `${Ds}px`, ls.width = `${Ks}px`, ls.zIndex = this.order, ls.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class qQ {
      constructor(ss, Qs) {
        this.open = Qs, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = tQ(ss), this.layer = document.createElement("div");
        const {
          style: fs
        } = this.layer;
        fs.position = "relative", fs.isolation = "isolate", fs.overflow = "hidden", fs.width = "100%", fs.height = "100%", fs.pointerEvents = "none", ss.appendChild(this.layer)
      }
      show(ss) {
        this.view = ss, this.place()
      }
      resize(ss, Qs) {
        this.size = [ss, Qs], this.place()
      }
      close() {
        for (const ss of this.figures) ss.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ss,
          shown: Qs
        } = this.view;
        for (const Ts of this.figures.splice(ss.length)) Ts.close();
        const {
          size: fs
        } = this;
        ss.forEach(((Ts, ws) => {
          var Ds;
          const Ks = function(ss, Qs, fs, Ts) {
            let [ws, Ds] = Ts;
            const Ks = (ss + .5) * ws / Qs,
              ls = Math.min(Math.max(ws / Qs, 2 * fs * Ds), 2 * Math.max(Ks, ws - Ks));
            return {
              left: Ks - ls / 2,
              width: ls
            }
          }(ws, ss.length, function(ss) {
            let {
              animation: Qs,
              size: fs
            } = ss;
            const {
              aimed: Ts,
              ready: ws
            } = pQ;
            return (ZQ(Qs) === BQ.gunAimed ? Ts : ws) * fs
          }(Ts), fs);
          this.figures[ws] ??= new xQ(this.open, this.layer, Ks, fs), this.figures[ws].update(Ts, null !== (Ds = Qs[ws]) && void 0 !== Ds && Ds, function(ss, Qs) {
            return String(Math.round(1e3 * ss) + Qs)
          }(Ts.size, ws), Ks, fs)
        }))
      }
    }
    const mQ = {
      player: gs,
      store: bs,
      showcase: Ws
    };
    class iQ {
      constructor(ss) {
        this.page = ss
      }
      async openMob(ss) {
        return new JQ(await this.open(ss, Ys), uQ)
      }
      async openPet(ss) {
        return new JQ(await this.open(ss, Ys), IQ)
      }
      openMobLineup(ss) {
        return new qQ(ss, ((ss, Qs, fs) => this.page.openPreview(Ys, ss, Qs, fs)))
      }
      async openCharacter(ss, Qs) {
        return new rQ(await this.open(ss, mQ[Qs]))
      }
      async open(ss, Qs) {
        const [fs, Ts] = tQ(ss), ws = await this.page.openPreview(Qs, fs, Ts);
        return dQ(ss, ws), ws
      }
    }
  },
  54110: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  54119: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/previewAnimations.dat.a9c06de838594e8096c6.gz"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);