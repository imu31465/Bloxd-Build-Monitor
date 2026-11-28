export const id = 72;
export const ids = [72];
export const modules = {
  40639: (tt, jt, bt) => {
    function dt(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function qt(tt) {
      const jt = tt.particles;
      return {
        opts: {
          texture: jt.texture,
          EJ: jt.EJ,
          minLifeTime: jt.minLifeTime,
          maxLifeTime: jt.maxLifeTime,
          minSize: jt.minSize,
          maxSize: jt.maxSize,
          minEmitPower: jt.minEmitPower,
          maxEmitPower: jt.maxEmitPower,
          emitRate: jt.emitRate,
          gravity: dt(jt.gravity),
          dir1: dt(jt.dir1),
          dir2: dt(jt.dir2),
          colorGradients: jt.colorGradients,
          blendMode: jt.blendMode
        },
        half: [jt.width / 2, jt.height / 2, jt.depth / 2]
      }
    }
    bt.d(jt, {
      e: () => qt
    })
  },
  40611: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => Ct,
      h: () => Qt,
      j: () => Wt
    });
    var dt = bt(193);
    const qt = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Kt = "PetRoot";
    let Wt = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Dt = qt;
    new Map, new Map;

    function Qt(tt) {
      var jt;
      return null !== (jt = (0, dt.d)(Wt, tt)) && void 0 !== jt ? jt : null
    }

    function Ct(tt) {
      var jt;
      return null !== (jt = (0, dt.d)(Dt, tt)) && void 0 !== jt ? jt : null
    }
  },
  40148: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt, jt) {
      return dt.set(tt, jt), tt
    }

    function Kt(tt) {
      var jt;
      return null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : null
    }
  },
  43016: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      return new Promise((dt => {
        const qt = setTimeout((() => {
            Kt(), dt(null)
          }), bt),
          Kt = jt((() => {
            clearTimeout(qt);
            const jt = tt();
            dt(null === jt ? null : function(tt) {
              if (0 === tt.width || 0 === tt.height) return null;
              const jt = document.createElement("canvas");
              jt.width = tt.width, jt.height = tt.height;
              const bt = jt.getContext("2d");
              return bt ? (bt.drawImage(tt, 0, 0), jt) : null
            }(jt))
          }))
      }))
    }
    bt.d(jt, {
      e: () => dt
    })
  },
  37602: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    const dt = 4e5,
      qt = 2;

    function Kt(tt, jt, bt) {
      let [Kt, Wt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, jt], Dt = Math.min(Number.isFinite(bt) && bt > 0 ? bt : 1, qt);
      const Qt = Math.max(0, Kt, tt) * Math.max(0, Wt, jt) * Dt * Dt;
      return Qt > dt && (Dt *= Math.sqrt(dt / Qt)), [Math.max(1, Math.floor(Math.max(0, tt) * Dt)), Math.max(1, Math.floor(Math.max(0, jt) * Dt))]
    }
  },
  35488: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => Jt
    });
    const dt = .01,
      qt = .08,
      Kt = .01,
      Wt = 5,
      Dt = 100,
      Qt = 40,
      Ct = 800;

    function Jt(tt) {
      const {
        canvas: jt
      } = tt;
      let bt = null;
      const Jt = tt => {
          var dt;
          bt = {
            pointer: tt.pointerId,
            x: tt.clientX,
            y: tt.clientY
          }, null === (dt = jt.setPointerCapture) || void 0 === dt || dt.call(jt, tt.pointerId)
        },
        Vt = jt => {
          var qt;
          const Wt = tt.orbit;
          if ((null === (qt = bt) || void 0 === qt ? void 0 : qt.pointer) !== jt.pointerId || null === Wt) return;
          const Dt = jt.clientX - bt.x,
            Qt = jt.clientY - bt.y;
          bt = {
            ...bt,
            x: jt.clientX,
            y: jt.clientY
          }, tt.setOrbit({
            alpha: Wt.alpha - Dt * dt,
            beta: Math.min(Math.PI - Kt, Math.max(Kt, Wt.beta - Qt * dt)),
            radius: Wt.radius
          })
        },
        pt = tt => {
          var jt;
          (null === (jt = bt) || void 0 === jt ? void 0 : jt.pointer) === tt.pointerId && (bt = null)
        },
        It = jt => {
          const bt = tt.orbit;
          if (null === bt) return;
          jt.preventDefault();
          const dt = jt.deltaY * (jt.deltaMode === WheelEvent.DOM_DELTA_LINE ? Qt : jt.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Ct : 1),
            Kt = Math.min(Dt, Math.max(Wt, bt.radius + dt * qt));
          tt.setOrbit({
            ...bt,
            radius: Kt
          })
        };
      return jt.style.touchAction = "none", jt.addEventListener("pointerdown", Jt), jt.addEventListener("pointermove", Vt), jt.addEventListener("pointerup", pt), jt.addEventListener("pointercancel", pt), jt.addEventListener("wheel", It, {
        passive: !1
      }), () => {
        jt.removeEventListener("pointerdown", Jt), jt.removeEventListener("pointermove", Vt), jt.removeEventListener("pointerup", pt), jt.removeEventListener("pointercancel", pt), jt.removeEventListener("wheel", It)
      }
    }
  },
  45276: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      WasmPreviewHost: () => hj,
      pageBuiltInAnimationPack: () => pt,
      pagePreviews: () => aj,
      previewModule: () => tj
    });
    var dt = bt(2404),
      qt = bt(651);
    const Kt = "[bloxd-wasm-client]";

    function Wt(tt) {
      const jt = {
        wasm: "unknown",
        client: String(qt.c)
      };
      try {
        var bt;
        jt.wasm = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.uJ()) && void 0 !== bt ? bt : jt.wasm
      } catch {}
      return jt
    }
    async function Dt(tt) {
      if (tt.length < 2 || 31 !== tt[0] || 139 !== tt[1]) return tt;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: jt
        } = await Promise.resolve().then((() => bt(3956)));
        return jt(tt)
      }
      const jt = new Blob([tt]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(jt).arrayBuffer())
    }

    function Qt(tt, jt, dt, qt) {
      Promise.resolve().then((() => bt(42601))).then((bt => {
        let {
          reportDataLoadFailure: Kt
        } = bt;
        Kt(tt, jt, dt, qt)
      }), (jt => {
        console.warn(`${Kt} ${tt} didn't load, and the report couldn't be sent`, dt.error, jt)
      }))
    }
    const Ct = [3e4, 12e4, 3e5];
    class Jt {
      constructor(tt) {
        this.deps = tt, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((tt => {
          this.resolveSet = tt
        }))
      }
      provide(tt) {
        return this.loading ??= this.load(tt), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(tt) {
        const jt = Wt(tt),
          bt = await async function(tt, jt) {
            let bt;
            try {
              bt = await tt()
            } catch (dt) {
              return {
                stage: "fetch",
                error: dt
              }
            }
            try {
              return jt(bt) ? null : {
                stage: "decode",
                error: null
              }
            } catch (dt) {
              return {
                stage: "decode",
                error: dt
              }
            }
          }((() => this.deps.fetch()), (jt => {
            const bt = tt.gqt(jt);
            return bt && this.resolveSet(jt), bt
          }));
        if (null !== bt) {
          if ("fetch" === bt.stage) {
            this.loading = null;
            const jt = Ct[this.retries++];
            void 0 !== jt && this.deps.later((() => {
              this.provide(tt)
            }), jt)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(bt, jt))
        }
      }
    }
    let Vt = null;

    function pt() {
      return Vt ??= new Jt({
        fetch: async () => Dt(await (0, dt.G)(It(), {
          priority: "low"
        })),
        onFailed: (tt, jt) => {
          Qt("builtInAnimations", It(), tt, jt)
        },
        later: (tt, jt) => {
          setTimeout(tt, jt)
        }
      }), Vt
    }

    function It() {
      return bt(45282)
    }
    var Tt = bt(2395),
      nt = bt(1215),
      ot = bt(322),
      rt = bt(319),
      it = bt(670),
      Rt = bt(5589),
      zt = bt(42551),
      lt = bt(42567),
      Bt = bt(42783),
      Yt = (bt(42576), bt(37597)),
      Nt = bt(42659),
      vt = bt(42666),
      Ot = bt(42671),
      St = bt(42558),
      Mt = bt(42796),
      Ht = bt(42801),
      ct = bt(42587),
      st = bt(42692),
      mt = bt(42721),
      et = bt(42690),
      Ut = bt(42728),
      Gt = bt(42791),
      xt = bt(37607),
      ht = bt(37546),
      Zt = bt(2390),
      Pt = bt(37602);
    const ut = "[bloxd-previews]",
      gt = 0,
      Xt = 1,
      Et = 2,
      Ft = 3,
      yt = 1,
      Lt = 2,
      kt = 3,
      ft = 0,
      wt = 1,
      At = 2;

    function tj(tt) {
      const jt = tt,
        bt = (0, zt.I)(tt),
        dt = (0, zt.m)(tt);
      return null !== bt && null !== dt && "function" === typeof jt.Xqt && "function" === typeof jt.Eqt && "function" === typeof jt.yqt && "function" === typeof jt.YG ? jt : null
    }

    function jj() {
      return bt(45291)
    }
    async function bj(tt, jt, dt) {
      var qt;
      let Kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === tt && (0, ct.E)();
      const Dt = await (0, ct.U)();
      if (null === Dt || (0, zt.n)(Dt) || (0, ct.e)()) return;
      const Qt = "webgpu" === Dt.backend;
      if (!Qt && "lost" !== tt) return;
      const Ct = Qt && (0, rt.s)(Dt.adapter, null !== dt && void 0 !== dt ? dt : null, "lost" === tt, Kt),
        Jt = null !== (qt = "lost" === tt ? (0, lt.h)((0, Tt.S)() ? (0, zt.I)((0, Tt.H)()) : null) : void 0) && void 0 !== qt ? qt : jt,
        Vt = Qt ? (0, zt.P)(tt, void 0, (0, lt.b)(Jt)) : (0, it.s)() ? null : it.f;
      if (null === Vt) {
        (0, ct.t)();
        try {
          await async function(tt, jt, dt, qt, Kt) {
            let {
              restoreLost: Dt,
              adapterRemembered: Qt
            } = Kt;
            const Ct = (0, Tt.S)(),
              {
                flushCrashReports: Jt,
                reportRenderReload: Vt
              } = await Promise.resolve().then((() => bt(42601)));
            Vt(tt.backend, qt, Wt(Ct ? (0, Tt.H)() : null), {
              from: "home",
              cause: jt,
              restoreLost: Dt,
              adapterRemembered: Qt,
              ...dj(tt, jt, dt)
            }), await Jt(mt.c)
          }(Dt, tt, Jt, null !== dt && void 0 !== dt ? dt : "start_failed" === tt ? 0 : 1, {
            restoreLost: Kt,
            adapterRemembered: Ct
          })
        } catch (It) {
          console.warn(`${ut} ${Dt.backend} failed at home (${tt}), and its report couldn't be sent`, It)
        }(0, mt.h)()
      } else {
        var pt;
        const jt = dj(Dt, tt, Jt),
          dt = `${Qt?"WebGPU":"WebGL"} failed at home (${tt}${void 0===jt.error?"":`: ${jt.error instanceof Error?jt.error.message:(0,ht.j)(jt.error)}`}) and ${Vt}`;
        console.warn(`${ut} ${dt}: the previews stop`, null !== (pt = jt.error) && void 0 !== pt ? pt : ""), (0, ct.w)({
          why: dt,
          webgpu: Qt
        });
        try {
          const {
            countRenderLost: dt
          } = await Promise.resolve().then((() => bt(42601)));
          dt(tt, jt.error, jt.context)
        } catch (nt) {
          console.warn(`${ut} ${Dt.backend} failed at home (${tt}), and its count couldn't be sent`, nt)
        }
      }
    }

    function dj(tt, jt, bt) {
      let {
        adapter: dt
      } = tt;
      return {
        error: bt,
        context: {
          adapter: dt,
          boundAtMs: "start_failed" === jt ? null : (0, ct.Q)(),
          indirectHangs: (0, ct.F)(),
          restoresSkipped: (0, ct.S)()
        }
      }
    }
    async function qj(tt) {
      if (!(0, Tt.S)()) {
        await (null === tt || void 0 === tt ? void 0 : tt("renderer pick", {
          longStep: !0
        }));
        const jt = await (0, ct.U)();
        if (null === jt || (0, zt.n)(jt)) return null;
        const bt = await jt.load();
        if (await (null === tt || void 0 === tt ? void 0 : tt("renderer instantiation", {
            longStep: !0
          })), await (0, st.b)(bt), !(0, Tt.S)()) return null
      }
      return tj((0, Tt.H)())
    }
    class Kj {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.page = tt, this.host = jt, this.id = bt, this.canvas = dt, this.size = qt, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const Wt = {
            ...Kt.images,
            glbUrl: tt => {
              var jt;
              return null !== (jt = this.models.drawnUrl(tt)) && void 0 !== jt ? jt : Kt.images.glbUrl(tt)
            }
          },
          Dt = jt => tt.modelFile(jt);
        this.images = new Bt.d(Wt, (tt => {
          console.warn(`${ut} image ${tt.key.kind}:${tt.key.index}:${tt.key.word} failed`, tt.error)
        }), {
          fetchFile: Dt,
          fetchImage: jt => tt.imageFile(jt)
        }), tt.startModels(), this.models = new Nt.g(Kt.files, ((jt, bt) => tt.buildModel(jt, bt)), (tt => {
          console.warn(`${ut} model file ${tt.file} (${tt.url}) failed`, tt.error)
        }), {
          fetchFile: Dt,
          onWritten: (tt, jt) => {
            this.images.glbWritten(tt, jt)
          },
          onTaken: (tt, jt) => {
            this.images.glbTaken(tt, jt)
          }
        }), this.write = (tt, jt, bt) => {
          if (this.closed) return !0;
          if (tt === Nt.b) {
            const tt = new DataView(bt.buffer, bt.byteOffset, Ot.c),
              dt = tt.getUint32(0, !0),
              qt = tt.getUint32(Ot.g, !0),
              Kt = this.page.hostCall(At, (() => this.host.Lqt(this.id, dt, jt, bt.subarray(Ot.c))));
            return this.outcomes.push([qt, Kt]), !0
          }
          return tt === Bt.b && (this.page.hostCall(void 0, (() => {
            this.host.kqt(this.id, bt)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(tt, jt, bt) {
        if (this.closed) return;
        const [dt, qt] = (0, Pt.c)(tt, jt, this.page.dpr(), bt);
        dt === this.size[0] && qt === this.size[1] || (this.size = [dt, qt], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, dt, qt)
        })))
      }
      setMob(tt, jt, bt, dt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.fqt(this.id, tt, jt, bt, dt))))
      }
      setPet(tt, jt, bt, dt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.wqt(this.id, tt, jt, bt, dt))))
      }
      setPlayer(tt, jt, bt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Aqt(this.id, tt, jt, bt))))
      }
      setCompanions(tt) {
        var jt;
        let {
          pet: bt,
          aura: dt
        } = tt;
        if (this.closed) return;
        const qt = null !== (jt = null === bt || void 0 === bt ? void 0 : bt.model) && void 0 !== jt ? jt : -1,
          Kt = new Float64Array(bt ? [bt.scale, ...bt.offset, bt.yawOffset, bt.bobAmplitude, bt.bobHz] : []),
          Wt = new Float64Array(dt ? [...dt.offset, ...dt.half] : []);
        this.page.hostCall(void 0, (() => {
          var tt, jt;
          this.host.tKt(this.id, qt, Kt, null !== (tt = null === bt || void 0 === bt ? void 0 : bt.flyClip) && void 0 !== tt ? tt : "", null !== (jt = null === dt || void 0 === dt ? void 0 : dt.opts) && void 0 !== jt ? jt : "", Wt)
        }))
      }
      setNametag(tt, jt, bt) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.jKt(this.id, tt, jt, bt)
        }))
      }
      setFigure(tt, jt, bt, dt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.bKt(this.id, tt, jt, bt, dt))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const tt = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === tt || tt.length < 3 ? null : {
          alpha: tt[0],
          beta: tt[1],
          radius: tt[2]
        }
      }
      setOrbit(tt) {
        let {
          alpha: jt,
          beta: bt,
          radius: dt
        } = tt;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.dKt(this.id, jt, bt, dt)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((tt => {
          this.settled.push(tt)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, Mt.h)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [tt, jt] of this.outcomes) {
          const bt = jt === ft ? [] : [jt === wt ? tt : (tt | Nt.c) >>> 0];
          this.models.taken(tt, bt)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(tt) {
        let jt = !1;
        if (tt) {
          const tt = this.host.qKt(this.id);
          for (const jt of tt) this.models.request(jt);
          const bt = this.host.KKt(this.id);
          bt.length > 0 && this.images.onEvent(bt), jt = tt.length > 0 || bt.length > 0
        }
        const bt = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          dt = jt || bt > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = dt ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(tt) {
        this.page.hostCall(void 0, (() => {
          const jt = this.host.close(this.id);
          jt.length > 0 && this.images.onEvent(jt), this.page.isTrapped || tt.yqt(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const tt = this.settled;
        this.settled = [];
        for (const jt of tt) jt()
      }
    }
    class Wj {
      constructor(tt) {
        this.deps = tt, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: tt => {
            this.modelsFailed(tt)
          },
          onWorkerLost: tt => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${ut} a model worker was lost: ${tt}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.JI = {
          setShaderPack: (tt, jt, bt, dt, qt) => (this.shaderPackArgs = [tt, jt, bt, dt, qt], this.handOverShaderPack(), !0)
        }, this.frame = tt => {
          this.frameId = null;
          const jt = this.host;
          if (null !== jt && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(tt)) try {
              this.drawFrame(jt, tt)
            } catch (bt) {
              if (!this.stopIfTrapped(bt) && (this.stop(), (0, zt.o)(bt))) return void this.deps.onRenderFailed("frames_refused", bt);
              console.warn(`${ut} the previews stopped: their frame threw`, bt)
            } else this.startFrames()
        }, tt.pack.onChange((() => {
          this.packChanged()
        })), tt.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const tt of this.previews.values()) tt.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var tt, jt;
        return null !== (tt = null === (jt = this.host) || void 0 === jt ? void 0 : jt.attached()) && void 0 !== tt && tt
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((tt, jt) => tt + jt), 0) / this.costs.length
      }
      async bindSession(tt, jt, bt) {
        const dt = this.binding,
          qt = this.sessionEnds;
        try {
          const Kt = this.hostOf(tt);
          if (!Kt.WKt()) {
            const jt = (0, Ut.e)().sampleCount,
              Wt = await bt(jt);
            if (this.sessionEnds !== qt) return this.keepRendererOfEndedSession(tt, Kt, Wt, jt, dt), jt;
            if (!Kt.DKt(Wt)) throw new Error("the page has a renderer already");
            (0, ct.A)(performance.now()), this.samples = jt, (0, Gt.h)((0, zt.m)(tt))
          }
          if (!Kt.attach(jt)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === dt && this.endBinding()
        }
      }
      keepRendererOfEndedSession(tt, jt, bt, dt, qt) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== qt) try {
          bt.free()
        } catch (Kt) {
          console.warn(`${ut} an ended session's renderer didn't free`, Kt)
        } else jt.DKt(bt) && ((0, ct.A)(performance.now()), this.samples = dt, (0, Gt.h)(this.registryOf(tt)))
      }
      async beginSession() {
        var tt;
        let jt = () => {};
        const bt = new Promise((tt => {
          jt = tt
        }));
        this.binding = {
          done: bt,
          release: jt
        }, await (null === (tt = this.opening) || void 0 === tt ? void 0 : tt.catch((() => null)));
        const dt = this.pageCanvas;
        return this.pageCanvas = null, dt
      }
      endSession(tt) {
        var jt, bt;
        if (this.sessionEnds++, this.lastEndReturned = tt, this.endBinding(), tt) {
          try {
            var dt;
            null === (dt = this.host) || void 0 === dt || dt.detach()
          } catch (qt) {
            return void console.warn(`${ut} the session's core kept the page's renderer`, qt)
          }!0 === (null === (jt = this.host) || void 0 === jt ? void 0 : jt.attached()) && console.warn(`${ut} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (bt = this.host) || void 0 === bt ? void 0 : bt.WKt()) && (0, Gt.h)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var tt;
        null === (tt = this.binding) || void 0 === tt || tt.release(), this.binding = null
      }
      async openPreview(tt, jt, bt, dt) {
        const qt = await this.renderingHost(),
          Kt = this.module;
        if (null === qt || null === Kt) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(qt), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Kt)
        }));
        const Wt = this.nextId++,
          Dt = this.deps.createCanvas(),
          [Qt, Ct] = (0, Pt.c)(jt, bt, this.deps.dpr(), dt);
        Dt.width = Qt, Dt.height = Ct;
        if (!this.guarded((() => (Kt.Eqt(Wt, Dt), qt.open(Wt, Qt, Ct, tt))))) throw this.hostCall(void 0, (() => {
          Kt.yqt(Wt)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Jt = new Kj(this, qt, Wt, Dt, [Qt, Ct], this.deps);
        return this.previews.set(Wt, Jt), this.startFrames(), Jt
      }
      prefetch(tt) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(tt) : Promise.resolve(this.module)).then((async jt => {
          null !== jt && (await (null === tt || void 0 === tt ? void 0 : tt("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(tt) {
        return this.prefetchedOr(tt, this.deps.fetchModel)
      }
      imageFile(tt) {
        return this.prefetchedOr(tt, dt.G)
      }
      prefetchedOr(tt, jt) {
        const bt = this.prefetchedFiles.get(tt);
        return void 0 === bt ? jt(tt) : bt.catch((() => jt(tt)))
      }
      async prefetchPlayerFiles() {
        const tt = this.deps.playerFile().then((tt => this.deps.files.url(tt))),
          jt = await Promise.all([tt, this.deps.images.lifeformAtlasUrl(Mt.d)]).catch((() => null));
        if (null === jt) return;
        const [bt, dt] = jt, qt = (tt, jt) => {
          if (null === tt) return;
          const bt = jt(tt);
          this.prefetchedFiles.set(tt, bt), bt.catch((() => {
            this.prefetchedFiles.delete(tt)
          }))
        };
        qt(bt, (tt => this.modelFile(tt))), qt(dt, (tt => this.imageFile(tt)))
      }
      loadModule(tt) {
        return this.moduleLoad ??= this.deps.loadModule(tt).then((tt => (null === tt && (this.moduleLoad = null), tt)), (tt => {
          throw this.moduleLoad = null, tt
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((tt => {
          throw this.animationTable = null, tt
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((tt => (this.modelsFailed(tt), () => new Promise((() => {})))))
      }
      buildModel(tt, jt) {
        return this.startModels(), this.models.then((bt => bt(tt, jt))).then((tt => this.unavailable ? new Promise((() => {})) : tt))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(tt) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${ut} the model workers didn't start: models won't draw in the previews`, tt))
      }
      called(tt) {
        return 0 !== tt && this.logError(tt, 0), tt
      }
      closePreview(tt) {
        this.previews.delete(tt.id), null !== this.module && tt.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(tt) {
        if (null !== this.module && this.module !== tt) throw new Error("a second renderer module on one page");
        return this.module = tt, null === this.host && (this.host = this.guarded((() => new tt.Xqt)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: tt
        } = this;
        null !== tt && this.outsideCall("the game's start or end", (() => {
          tt.aKt(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: tt,
          shaderPackArgs: jt
        } = this;
        null !== tt && null !== jt && this.outsideCall("the shader pack's hand-over", (() => {
          tt.uqt(...jt) || console.warn(`${ut} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(tt, jt) {
        try {
          this.hostCall(void 0, jt)
        } catch (bt) {
          this.stop(), console.warn(`${ut} the previews stopped: ${tt} threw`, bt)
        }
      }
      async loadAnimations(tt) {
        const jt = Wt(null),
          bt = this.module;
        try {
          jt.wasm = null === bt ? jt.wasm : this.hostCall(jt.wasm, (() => bt.uJ()))
        } catch {}
        let dt, qt;
        try {
          dt = await this.fetchAnimationTable()
        } catch (Kt) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Kt
          }, jt)
        }
        if (!this.settleIfTrapped()) {
          try {
            qt = tt.QKt(dt)
          } catch (Kt) {
            if (this.stopIfTrapped(Kt)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Kt
            }, jt)
          }
          qt || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, jt)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const tt = this.host;
        return null !== tt && this.guarded((() => tt.WKt())) ? tt : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var tt;
        const jt = null !== (tt = this.module) && void 0 !== tt ? tt : await this.loadModule();
        if (null === jt) return null;
        const bt = this.hostOf(jt),
          dt = () => this.guarded((() => bt.WKt()));
        if (dt()) return bt;
        if (null !== (0, ct.O)() || (0, ct.e)()) return null;
        const qt = this.deps.createCanvas();
        qt.width = 1, qt.height = 1;
        const Kt = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const Wt = (0, Ut.e)().sampleCount;
        let Dt;
        try {
          Dt = await (0, zt.r)(jt, "previewRenderer", qt, Wt, xt.e, Kt)
        } catch (Qt) {
          throw Qt instanceof St.d ? this.stopForTrap(Qt) : (0, zt.p)(Qt) && await this.deps.onRenderFailed("start_failed", Qt), Qt
        }
        return this.guarded((() => bt.DKt(Dt))) ? ((0, ct.A)(performance.now()), this.samples = Wt, this.pageCanvas = qt, (0, Gt.h)(this.registryOf(jt)), bt) : dt() ? bt : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(tt, jt) {
        for (const Wt of this.previews.values()) Wt.feed();
        if (this.stopped) return;
        this.module.YG(this.deps.heldLow());
        const bt = this.deps.now(),
          dt = tt.frame(jt);
        this.costs.push(this.deps.now() - bt), this.costs.length > 120 && this.costs.shift();
        const qt = 0 !== (256 & dt),
          Kt = 255 & dt;
        for (const Wt of this.previews.values()) {
          if (this.stopped) return;
          Wt.collect(qt)
        }
        if (!this.stopped) {
          if (0 !== (512 & dt) && this.deps.onDrew(), qt) {
            const jt = tt.CKt();
            for (let tt = 0; tt + 1 < jt.length; tt += 2) jt[tt] === Rt.R.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(jt[tt], jt[tt + 1])
          }
          if (Kt !== yt) {
            if (Kt === Lt) return this.stop(), void this.deps.onFatal(tt.VKt(), tt.pKt());
            if (Kt === kt) return this.stop(), void console.warn(`${ut} the previews stopped: the page's renderer went with its session`);
            (0, ot.d)(jt), this.startFrames()
          } else {
            const jt = tt.JKt();
            this.stop();
            const bt = jt[2] === Rt.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(bt, void 0, jt[1], jt[2] === Rt.fd.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, ct.e)() && null === (0, ct.O)()
      }
      get isTrapped() {
        return null !== this.module && ((0, St.i)(this.module) || "failed" === (0, Tt.D)())
      }
      hostCall(tt, jt) {
        if (this.settleIfTrapped()) return tt;
        try {
          return jt()
        } catch (bt) {
          if (this.stopIfTrapped(bt)) return tt;
          throw bt
        }
      }
      guarded(tt) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return tt()
        } catch (jt) {
          throw this.stopIfTrapped(jt), jt
        }
      }
      registryOf(tt) {
        return {
          IKt: (jt, bt) => {
            this.hostCall(void 0, (() => {
              tt.IKt(jt, bt)
            }))
          },
          TKt: jt => {
            this.hostCall(void 0, (() => {
              tt.TKt(jt)
            }))
          },
          ...void 0 === tt.nKt ? {} : {
            nKt: (jt, bt) => {
              this.hostCall(void 0, (() => {
                var dt;
                null === (dt = tt.nKt) || void 0 === dt || dt.call(tt, jt, bt)
              }))
            }
          },
          ...void 0 === tt.oKt ? {} : {
            oKt: jt => {
              this.hostCall(void 0, (() => {
                var bt;
                null === (bt = tt.oKt) || void 0 === bt || bt.call(tt, jt)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, Gt.h)(null)), !0)
      }
      stopIfTrapped(tt) {
        return !(null === this.module || !(0, St.k)(this.module, tt)) && (this.stopForTrap(tt), !0)
      }
      stopForTrap(tt) {
        this.stop(), (0, Gt.h)(null), (0, Zt.d)("previews", tt)
      }
      stop() {
        this.stopped = !0;
        for (const tt of this.previews.values()) tt.abandon()
      }
      logError(tt, jt) {
        const bt = `${tt}:${jt}`;
        this.loggedErrors.has(bt) || (this.loggedErrors.add(bt), console.warn(`${ut} error ${tt} (detail ${jt})`))
      }
    }
    let Dj = null;

    function aj() {
      return Dj ??= new Wj(function() {
        const tt = (0, vt.n)(nt.clientSideServerUrls.staticUrl, {
          packUrl: tt => {
            var jt, bt;
            return null !== (jt = null === (bt = Mt.e.current) || void 0 === bt ? void 0 : bt.modelUrl(tt)) && void 0 !== jt ? jt : null
          }
        });
        return {
          loadModule: qj,
          startModels: async tt => {
            const {
              pageModelPool: jt
            } = await bt.e(51).then((() => bt(55081))), {
              pool: dt
            } = jt(tt);
            return (tt, jt) => dt.build(tt, jt)
          },
          fetchAnimations: async () => Dt(await (0, dt.G)(jj())),
          playerFile: async () => (await (0, vt.k)()).PLAYER_FILE,
          onAnimationsFailed: (tt, jt) => {
            Qt("previewAnimations", jj(), tt, jt)
          },
          provideBuiltInAnimationPack: tt => {
            pt().provide(tt)
          },
          openExtras: ct.I,
          files: tt,
          images: (0, Mt.l)((0, Bt.i)(tt.url), (() => Mt.e.current)),
          pack: Mt.e,
          game: Ht.c,
          fetchModel: tt => (0, vt.h)(tt),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: tt => requestAnimationFrame(tt),
          cancelFrame: tt => {
            cancelAnimationFrame(tt)
          },
          onRenderFailed: bj,
          onFatal: (tt, jt) => {
            console.error(`${ut} the previews stopped: renderer error ${tt} (detail ${jt})`)
          },
          onDeviceLost: () => {
            (0, ct.K)() === et.b.webgpu && ((0, lt.c)((0, Tt.S)() ? (0, zt.I)((0, Tt.H)()) : null), rt.I.lost())
          },
          onDrew: () => {
            rt.I.drew(), (0, Yt.j)()
          },
          frameDue: Yt.n,
          heldLow: Yt.l
        }
      }()), Dj
    }
    var Qj = bt(635),
      Cj = bt(40148),
      Jj = bt(4507);
    const Vj = {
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
    var pj = bt(40639),
      Ij = bt(40611),
      Tj = bt(45300);
    class nj {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(tt, jt) {
        const bt = void 0 === tt ? null : (0, Ij.h)(tt),
          dt = void 0 === jt ? null : (0, Ij.g)(jt);
        return bt === this.pet && dt === this.aura || (this.pet = bt, this.aura = dt, this.companions = {
          pet: bt && oj(bt),
          aura: dt && rj(dt)
        }), this.companions
      }
    }

    function oj(tt) {
      var jt;
      const bt = Tj.COSMETIC_MODEL_KEYS.get(tt.model);
      if (void 0 === bt) return console.warn(`[bloxd-previews] pet model ${tt.model} isn't a Player attachment model`), null;
      const {
        scale: dt,
        followOffset: qt,
        yawOffset: Kt,
        bobAmplitude: Wt,
        bobHz: Dt,
        clips: Qt
      } = tt;
      return {
        model: bt,
        scale: dt,
        offset: qt,
        yawOffset: Kt,
        bobAmplitude: Wt,
        bobHz: Dt,
        flyClip: null !== (jt = null === Qt || void 0 === Qt ? void 0 : Qt.fly) && void 0 !== jt ? jt : null
      }
    }

    function rj(tt) {
      const {
        opts: jt,
        half: bt
      } = (0, pj.e)(tt);
      return {
        opts: JSON.stringify(jt),
        offset: tt.offset,
        half: bt
      }
    }
    var ij = bt(35488),
      Rj = bt(37697),
      zj = bt(43016);
    const lj = "[bloxd-previews]",
      Bj = new Uint32Array(5);

    function Yj(tt) {
      return Qj.l.indexOf(tt)
    }
    const Nj = new WeakSet;

    function vj(tt) {
      const jt = (0, Cj.f)(tt),
        bt = null === jt ? -1 : Oj(jt);
      return -1 !== bt ? bt : (Nj.has(tt) || (Nj.add(tt), console.warn(`${lj} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Oj(tt) {
      var jt;
      return null !== (jt = Vj[tt]) && void 0 !== jt ? jt : -1
    }

    function Sj(tt, jt) {
      const {
        canvas: bt
      } = jt;
      bt.style.width = "100%", bt.style.height = "100%", bt.style.display = "block", tt.appendChild(bt)
    }

    function Mj(tt) {
      const jt = tt.getBoundingClientRect();
      return [jt.width, jt.height]
    }
    class Hj {
      constructor(tt, jt) {
        this.preview = tt, this.showView = jt
      }
      show(tt) {
        this.showView(this.preview, tt)
      }
      resize(tt, jt) {
        this.preview.resize(tt, jt)
      }
      close() {
        this.preview.close()
      }
    }
    class cj {
      constructor(tt) {
        this.preview = tt, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new nj, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, ij.g)(tt), this.dev = {
          canvas: () => tt.canvas,
          captureFrame: jt => (0, zj.e)((() => tt.isClosed ? null : tt.canvas), Yt.b, jt),
          isolateHead: () => {
            console.warn(`${lj} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${lj} isolatePet: noa's character preview only`)
          }
        }, this.apply(), this.ready = tt.untilSettled().then((() => {
          if (tt.isStopped) throw new Error(`${lj} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(tt, jt) {
        this.cosmetics[tt] = jt, this.apply()
      }
      setNametag(tt) {
        var jt;
        if (this.nametag = tt, null === (jt = this.stopRasteringNametag) || void 0 === jt || jt.call(this), this.stopRasteringNametag = null, null === tt || void 0 === tt || !tt.name) return void this.preview.setNametag("", "null", "null");
        const bt = () => {
          this.preview.setNametag(tt.name, JSON.stringify(tt.nameColour), JSON.stringify(tt.ranks))
        };
        Rj.m.untilLoadedFor(tt.name).then((() => {
          this.nametag !== tt || this.preview.isClosed || (bt(), this.stopRasteringNametag = (0, Rj.k)(bt))
        }))
      }
      playEmote(tt) {
        null === tt || tt !== this.emote ? (this.emote = tt, this.apply()) : this.preview.replay()
      }
      untilDrawn(tt) {
        return this.preview.untilSettled()
      }
      setOrbit(tt) {
        let {
          yaw: jt,
          pitch: bt,
          radius: dt
        } = tt;
        const qt = this.preview.orbit;
        null !== qt && this.preview.setOrbit({
          alpha: jt,
          beta: bt,
          radius: null !== dt && void 0 !== dt ? dt : qt.radius
        })
      }
      resetCamera() {}
      resize(tt, jt) {
        this.preview.resize(tt, jt)
      }
      close() {
        var tt;
        null === (tt = this.stopRasteringNametag) || void 0 === tt || tt.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var tt;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), Bj, null === (tt = this.emote) ? -1 : Oj(tt));
        const jt = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        jt !== this.companions && (this.companions = jt, this.preview.setCompanions(jt))
      }
    }

    function sj(tt, jt) {
      let {
        mobType: bt,
        variation: dt,
        animation: qt
      } = jt;
      tt.setMob(Yj(bt), null !== dt && void 0 !== dt ? dt : "", 1, vj(qt))
    }

    function mj(tt, jt) {
      let {
        mobType: bt,
        variation: dt,
        metaInfo: qt,
        tamed: Kt
      } = jt;
      tt.setPet(Yj(bt), dt, qt, Kt)
    }
    const ej = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Uj {
      constructor(tt, jt, bt, dt) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, tt(bt.width, dt[1], dt).then((tt => {
          if (this.closed) return void tt.close();
          const {
            style: bt
          } = tt.canvas;
          bt.position = "absolute", bt.top = "0", bt.visibility = "hidden", Sj(jt, tt), this.preview = tt, this.apply()
        })).catch((tt => {
          console.error(`${lj} couldn't open a lineup figure`, tt)
        }))
      }
      update(tt, jt, bt, dt, qt) {
        this.figure = tt, this.shown = jt, this.order = bt, this.span = dt, this.lineup = qt, this.apply()
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.preview) || void 0 === tt || tt.close(), this.preview = null
      }
      apply() {
        var tt;
        const {
          preview: jt,
          figure: bt,
          lineup: dt
        } = this;
        if (null === jt || null === bt) return;
        if (this.given !== bt) {
          var qt;
          this.given = bt, this.loaded = !1;
          const tt = null === bt.oN ? 0 : null !== (qt = (0, Jj.b)(bt.oN)) && void 0 !== qt ? qt : 0;
          jt.setFigure(function(tt) {
            return JSON.stringify(Object.fromEntries(tt.cosmetics))
          }(bt), tt, vj(bt.animation), bt.size), jt.untilSettled().then((() => {
            this.given === bt && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Kt,
          width: Wt
        } = this.span;
        jt.resize(Wt, dt[1], dt);
        const {
          style: Dt
        } = jt.canvas;
        Dt.top = -(null !== (tt = bt.lift) && void 0 !== tt ? tt : 0) * dt[1] + "px", Dt.left = `${Kt}px`, Dt.width = `${Wt}px`, Dt.zIndex = this.order, Dt.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class Gj {
      constructor(tt, jt) {
        this.open = jt, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = Mj(tt), this.layer = document.createElement("div");
        const {
          style: bt
        } = this.layer;
        bt.position = "relative", bt.isolation = "isolate", bt.overflow = "hidden", bt.width = "100%", bt.height = "100%", bt.pointerEvents = "none", tt.appendChild(this.layer)
      }
      show(tt) {
        this.view = tt, this.place()
      }
      resize(tt, jt) {
        this.size = [tt, jt], this.place()
      }
      close() {
        for (const tt of this.figures) tt.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: tt,
          shown: jt
        } = this.view;
        for (const dt of this.figures.splice(tt.length)) dt.close();
        const {
          size: bt
        } = this;
        tt.forEach(((dt, qt) => {
          var Kt;
          const Wt = function(tt, jt, bt, dt) {
            let [qt, Kt] = dt;
            const Wt = (tt + .5) * qt / jt,
              Dt = Math.min(Math.max(qt / jt, 2 * bt * Kt), 2 * Math.max(Wt, qt - Wt));
            return {
              left: Wt - Dt / 2,
              width: Dt
            }
          }(qt, tt.length, function(tt) {
            let {
              animation: jt,
              size: bt
            } = tt;
            const {
              aimed: dt,
              ready: qt
            } = ej;
            return (vj(jt) === Vj.gunAimed ? dt : qt) * bt
          }(dt), bt);
          this.figures[qt] ??= new Uj(this.open, this.layer, Wt, bt), this.figures[qt].update(dt, null !== (Kt = jt[qt]) && void 0 !== Kt && Kt, function(tt, jt) {
            return String(Math.round(1e3 * tt) + jt)
          }(dt.size, qt), Wt, bt)
        }))
      }
    }
    const xj = {
      player: Xt,
      store: Et,
      showcase: Ft
    };
    class hj {
      constructor(tt) {
        this.page = tt
      }
      async openMob(tt) {
        return new Hj(await this.open(tt, gt), sj)
      }
      async openPet(tt) {
        return new Hj(await this.open(tt, gt), mj)
      }
      openMobLineup(tt) {
        return new Gj(tt, ((tt, jt, bt) => this.page.openPreview(gt, tt, jt, bt)))
      }
      async openCharacter(tt, jt) {
        return new cj(await this.open(tt, xj[jt]))
      }
      async open(tt, jt) {
        const [bt, dt] = Mj(tt), qt = await this.page.openPreview(jt, bt, dt);
        return Sj(tt, qt), qt
      }
    }
  },
  45282: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/builtInAnimations.anim.1876a593a8239b631bf1.gz"
  },
  45291: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/previewAnimations.dat.a9c06de838594e8096c6.gz"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);