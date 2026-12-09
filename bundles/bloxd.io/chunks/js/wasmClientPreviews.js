export const id = 81;
export const ids = [81];
export const modules = {
  43523: (tt, pt, ht) => {
    function Lt(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function Rt(tt) {
      const pt = tt.particles;
      return {
        opts: {
          texture: pt.texture,
          capacity: pt.capacity,
          minLifeTime: pt.minLifeTime,
          maxLifeTime: pt.maxLifeTime,
          minSize: pt.minSize,
          maxSize: pt.maxSize,
          minEmitPower: pt.minEmitPower,
          maxEmitPower: pt.maxEmitPower,
          emitRate: pt.emitRate,
          gravity: Lt(pt.gravity),
          dir1: Lt(pt.dir1),
          dir2: Lt(pt.dir2),
          colorGradients: pt.colorGradients,
          blendMode: pt.blendMode
        },
        half: [pt.width / 2, pt.height / 2, pt.depth / 2]
      }
    }
    ht.d(pt, {
      c: () => Rt
    })
  },
  41419: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => et,
      h: () => Gt,
      j: () => bt
    });
    var Lt = ht(131);
    const Rt = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      At = "PetRoot";
    let bt = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ut = Rt;
    new Map, new Map, new Map;

    function Gt(tt) {
      var pt;
      return null !== (pt = (0, Lt.b)(bt, tt)) && void 0 !== pt ? pt : null
    }

    function et(tt) {
      var pt;
      return null !== (pt = (0, Lt.b)(Ut, tt)) && void 0 !== pt ? pt : null
    }
  },
  40437: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt, pt) {
      return Lt.set(tt, pt), tt
    }

    function At(tt) {
      var pt;
      return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
    }
  },
  45993: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      return new Promise((Lt => {
        const Rt = setTimeout((() => {
            At(), Lt(null)
          }), ht),
          At = pt((() => {
            clearTimeout(Rt);
            const pt = tt();
            Lt(null === pt ? null : function(tt) {
              if (0 === tt.width || 0 === tt.height) return null;
              const pt = document.createElement("canvas");
              pt.width = tt.width, pt.height = tt.height;
              const ht = pt.getContext("2d");
              return ht ? (ht.drawImage(tt, 0, 0), pt) : null
            }(pt))
          }))
      }))
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  39756: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      i: () => At
    });
    const Lt = 4e5,
      Rt = 2;

    function At(tt, pt, ht) {
      let [At, bt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, pt], Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lt, Gt = Math.min(Number.isFinite(ht) && ht > 0 ? ht : 1, Rt);
      const et = Math.max(0, At, tt) * Math.max(0, bt, pt) * Gt * Gt;
      return et > Ut && (Gt *= Math.sqrt(Ut / et)), [Math.max(1, Math.floor(Math.max(0, tt) * Gt)), Math.max(1, Math.floor(Math.max(0, pt) * Gt))]
    }
  },
  57283: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      WasmPreviewHost: () => wp,
      pageBuiltInAnimationPack: () => Tt,
      pagePreviews: () => mp,
      previewModule: () => hp
    });
    var Lt = ht(3050),
      Rt = ht(732);
    const At = "[bloxd-wasm-client]";

    function bt(tt) {
      const pt = {
        wasm: "unknown",
        client: String(Rt.b)
      };
      try {
        var ht;
        pt.wasm = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.LT()) && void 0 !== ht ? ht : pt.wasm
      } catch {}
      return pt
    }
    async function Ut(tt) {
      if (tt.length < 2 || 31 !== tt[0] || 139 !== tt[1]) return tt;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: pt
        } = await Promise.resolve().then((() => ht(5264)));
        return pt(tt)
      }
      const pt = new Blob([tt]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(pt).arrayBuffer())
    }

    function Gt(tt, pt, Lt, Rt) {
      Promise.resolve().then((() => ht(40017))).then((ht => {
        let {
          reportDataLoadFailure: At
        } = ht;
        At(tt, pt, Lt, Rt)
      }), (pt => {
        console.warn(`${At} ${tt} didn't load, and the report couldn't be sent`, Lt.error, pt)
      }))
    }
    const et = [3e4, 12e4, 3e5];
    class kt {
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
        const pt = bt(tt),
          ht = await async function(tt, pt) {
            let ht;
            try {
              ht = await tt()
            } catch (Lt) {
              return {
                stage: "fetch",
                error: Lt
              }
            }
            try {
              return pt(ht) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Lt) {
              return {
                stage: "decode",
                error: Lt
              }
            }
          }((() => this.deps.fetch()), (pt => {
            const ht = tt.KUt(pt);
            return ht && this.resolveSet(pt), ht
          }));
        if (null !== ht) {
          if ("fetch" === ht.stage) {
            this.loading = null;
            const pt = et[this.retries++];
            void 0 !== pt && this.deps.later((() => {
              this.provide(tt)
            }), pt)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(ht, pt))
        }
      }
    }
    let mt = null;

    function Tt() {
      return mt ??= new kt({
        fetch: async () => Ut(await (0, Lt.J)(Ot(), {
          priority: "low"
        })),
        onFailed: (tt, pt) => {
          Gt("builtInAnimations", Ot(), tt, pt)
        },
        later: (tt, pt) => {
          setTimeout(tt, pt)
        }
      }), mt
    }

    function Ot() {
      return ht(57289)
    }
    var rt = ht(3042),
      ft = ht(1429),
      Kt = ht(986),
      it = ht(983),
      qt = ht(1026),
      ot = ht(7139),
      It = ht(39943),
      Qt = ht(39979),
      Yt = ht(45616),
      Bt = (ht(40052), ht(39749)),
      Dt = ht(40148),
      Mt = ht(40156),
      Ct = ht(40161),
      jt = ht(39952),
      lt = ht(45628),
      Xt = ht(45635),
      st = ht(39934),
      dt = ht(45518),
      Wt = ht(45546),
      ut = ht(40178),
      Pt = ht(45558),
      gt = ht(45626),
      Ft = ht(39801),
      nt = ht(39677),
      vt = ht(3038),
      Zt = ht(39756);
    const yt = "[bloxd-previews]",
      Nt = "their module trapped elsewhere",
      wt = "it has no renderer build",
      xt = 0,
      Ht = 1,
      Vt = 2,
      ct = 3,
      zt = 1,
      Et = 2,
      St = 3,
      Jt = 0,
      tp = 1,
      pp = 2;

    function hp(tt) {
      const pt = tt,
        ht = (0, It.U)(tt),
        Lt = (0, It.i)(tt);
      return null !== ht && null !== Lt && "function" === typeof pt.GUt && "function" === typeof pt.mUt && "function" === typeof pt.fUt && "function" === typeof pt.gbt ? pt : null
    }

    function Lp() {
      return ht(57294)
    }
    async function Rp(tt, pt, Lt) {
      var Rt;
      let At = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === tt && (0, st.t)();
      const Ut = await (0, st.I)();
      if (null === Ut || (0, It.m)(Ut) || (0, st.d)()) return;
      const Gt = "webgpu" === Ut.backend;
      if (!Gt && "lost" !== tt) return;
      const et = Gt && (0, it.n)(Ut.adapter, null !== Lt && void 0 !== Lt ? Lt : null, "lost" === tt, At),
        kt = null !== (Rt = "lost" === tt ? (0, Qt.h)((0, rt.R)() ? (0, It.U)((0, rt.y)()) : null) : void 0) && void 0 !== Rt ? Rt : pt,
        mt = Gt ? (0, It.gb)(tt, void 0, (0, Qt.d)(kt)) : (0, qt.i)() ? null : qt.f;
      if (null === mt) {
        (0, st.q)();
        try {
          await async function(tt, pt, Lt, Rt, At) {
            let {
              restoreLost: Ut,
              adapterRemembered: Gt
            } = At;
            const et = (0, rt.R)(),
              {
                flushCrashReports: kt,
                reportRenderReload: mt
              } = await Promise.resolve().then((() => ht(40017)));
            mt(tt.backend, Rt, bt(et ? (0, rt.y)() : null), {
              from: "home",
              cause: pt,
              restoreLost: Ut,
              adapterRemembered: Gt,
              ...Ap(tt, pt, Lt)
            }), await kt(Wt.b)
          }(Ut, tt, kt, null !== Lt && void 0 !== Lt ? Lt : "start_failed" === tt ? 0 : 1, {
            restoreLost: At,
            adapterRemembered: et
          })
        } catch (Ot) {
          console.warn(`${yt} ${Ut.backend} failed at home (${tt}), and its report couldn't be sent`, Ot)
        }(0, Wt.g)()
      } else {
        var Tt;
        const pt = Ap(Ut, tt, kt),
          Lt = `${Gt?"WebGPU":"WebGL"} failed at home (${tt}${void 0===pt.error?"":`: ${pt.error instanceof Error?pt.error.message:(0,nt.i)(pt.error)}`}) and ${mt}`;
        console.warn(`${yt} ${Lt}: the previews stop`, null !== (Tt = pt.error) && void 0 !== Tt ? Tt : ""), (0, st.r)({
          why: Lt,
          webgpu: Gt
        });
        try {
          const {
            countRenderLost: Lt
          } = await Promise.resolve().then((() => ht(40017)));
          Lt(tt, pt.error, pt.context)
        } catch (ft) {
          console.warn(`${yt} ${Ut.backend} failed at home (${tt}), and its count couldn't be sent`, ft)
        }
      }
    }

    function Ap(tt, pt, ht) {
      let {
        adapter: Lt
      } = tt;
      return {
        error: ht,
        context: {
          adapter: Lt,
          boundAtMs: "start_failed" === pt ? null : (0, st.F)(),
          indirectHangs: (0, st.v)(),
          restoresSkipped: (0, st.H)()
        }
      }
    }
    let bp = wt;
    async function Up(tt) {
      if (!(0, rt.R)()) {
        await (null === tt || void 0 === tt ? void 0 : tt("renderer pick", {
          longStep: !0
        }));
        const pt = await (0, st.I)();
        if (null === pt) return bp = wt, null;
        if ((0, It.m)(pt)) return bp = function(tt) {
          return (0, It.q)(tt) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${tt.missing.join(", ")}`
        }(pt), null;
        const ht = await pt.load();
        if (await (null === tt || void 0 === tt ? void 0 : tt("renderer instantiation", {
            longStep: !0
          })), await (0, dt.c)(ht), !(0, rt.R)()) return bp = `its ${pt.backend} renderer build didn't load`, null
      }
      const pt = hp((0, rt.y)());
      return null === pt && (bp = "its module has no previews"), pt
    }
    class Gp {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.page = tt, this.host = pt, this.id = ht, this.canvas = Lt, this.size = Rt, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const bt = {
            ...At.images,
            glbUrl: tt => {
              var pt;
              return null !== (pt = this.models.drawnUrl(tt)) && void 0 !== pt ? pt : At.images.glbUrl(tt)
            }
          },
          Ut = pt => tt.modelFile(pt);
        this.images = new Yt.f(bt, (tt => {
          console.warn(`${yt} image ${tt.key.kind}:${tt.key.index}:${tt.key.word} failed`, tt.error)
        }), {
          fetchFile: Ut,
          fetchImage: pt => tt.imageFile(pt)
        }), tt.startModels(), this.models = new Dt.m(At.files, ((pt, ht) => tt.buildModel(pt, ht)), (tt => {
          console.warn(`${yt} model file ${tt.file} (${tt.url}) failed`, tt.error)
        }), {
          fetchFile: Ut,
          onWritten: (tt, pt) => {
            this.images.glbWritten(tt, pt)
          },
          onTaken: (tt, pt) => {
            this.images.glbTaken(tt, pt)
          }
        }), this.write = (tt, pt, ht) => {
          if (this.closed) return !0;
          if (tt === Dt.e) {
            const tt = new DataView(ht.buffer, ht.byteOffset, Ct.e),
              Lt = tt.getUint32(0, !0),
              Rt = tt.getUint32(Ct.i, !0),
              At = this.page.hostCall(pp, (() => this.host.VGt(this.id, Lt, pt, ht.subarray(Ct.e))));
            return this.outcomes.push([Rt, At]), !0
          }
          return tt === Yt.b && (this.page.hostCall(void 0, (() => {
            this.host.zGt(this.id, ht)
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
      resize(tt, pt, ht, Lt) {
        if (this.closed) return;
        const [Rt, At] = (0, Zt.i)(tt, pt, this.page.dpr(), ht, Lt);
        Rt === this.size[0] && At === this.size[1] || (this.size = [Rt, At], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Rt, At)
        })), this.changed())
      }
      setMob(tt, pt, ht, Lt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.het(this.id, tt, pt, ht, Lt))))
      }
      setPet(tt, pt, ht, Lt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Uet(this.id, tt, pt, ht, Lt))))
      }
      setPlayer(tt, pt, ht) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SGt(this.id, tt, pt, ht))))
      }
      setCompanions(tt) {
        var pt;
        let {
          pet: ht,
          aura: Lt
        } = tt;
        if (this.closed) return;
        const Rt = null !== (pt = null === ht || void 0 === ht ? void 0 : ht.model) && void 0 !== pt ? pt : -1,
          At = new Float64Array(ht ? [ht.scale, ...ht.offset, ht.yawOffset, ht.bobAmplitude, ht.bobHz] : []),
          bt = new Float64Array(Lt ? [...Lt.offset, ...Lt.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var tt, pt;
          this.host.EGt(this.id, Rt, At, null !== (tt = null === ht || void 0 === ht ? void 0 : ht.flyClip) && void 0 !== tt ? tt : "", null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.opts) && void 0 !== pt ? pt : "", bt)
        }))
      }
      setNametag(tt, pt, ht) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Ret(this.id, tt, pt, ht)
        })))
      }
      setFigure(tt, pt, ht, Lt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JGt(this.id, tt, pt, ht, Lt))))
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
          alpha: pt,
          beta: ht,
          radius: Lt
        } = tt;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Aet(this.id, pt, ht, Lt)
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
      setParked(tt) {
        this.closed || tt === this.parked || (this.parked = tt, tt ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(tt) {
        this.closed || tt === this.still || (this.still = tt, tt || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((tt => {
          this.settled.push(tt)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, lt.g)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Bt.n)(), this.page.wake()
      }
      endRestage() {
        var tt;
        this.restaging = !1, null === (tt = this.restageHold) || void 0 === tt || tt.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [tt, pt] of this.outcomes) {
          const ht = pt === Jt ? [] : [pt === tp ? tt : (tt | Dt.i) >>> 0];
          this.models.taken(tt, ht)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(tt) {
        let pt = !1;
        if (tt) {
          const tt = this.host.Oet(this.id);
          for (const pt of tt) this.models.request(pt);
          const ht = this.host.Tet(this.id);
          ht.length > 0 && this.images.onEvent(ht), pt = tt.length > 0 || ht.length > 0
        }
        this.changedSinceFrame = !1;
        const ht = pt || this.loading;
        this.quiet = ht ? 0 : this.quiet + 1, ht ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(tt) {
        this.page.hostCall(void 0, (() => {
          const pt = this.host.close(this.id);
          pt.length > 0 && this.images.onEvent(pt), this.page.isTrapped || tt.fUt(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const tt = this.settled;
        this.settled = [];
        for (const pt of tt) pt()
      }
    }
    class ep {
      constructor(tt) {
        this.deps = tt, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = wt, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: tt => {
            this.modelsFailed(tt)
          },
          onWorkerLost: tt => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${yt} a model worker was lost: ${tt}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.Dr = {
          setShaderPack: (tt, pt, ht, Lt, Rt) => (this.shaderPackArgs = [tt, pt, ht, Lt, Rt], this.handOverShaderPack(), !0)
        }, this.frame = tt => {
          this.frameId = null;
          const pt = this.host;
          if (!(null === pt || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(tt)) try {
              this.drawFrame(pt, tt)
            } catch (ht) {
              if (!this.stopIfTrapped(ht) && (this.stop(`their frame threw: ${(0,nt.i)(ht)}`), (0, It.s)(ht))) return void this.deps.onRenderFailed("frames_refused", ht);
              console.warn(`${yt} the previews stopped: their frame threw`, ht)
            } else this.startFrames()
        }, tt.pack.onChange((() => {
          this.packChanged()
        })), tt.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const tt of this.previews.values()) tt.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const tt of this.previews.values()) tt.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var tt, pt;
        return null !== (tt = null === (pt = this.host) || void 0 === pt ? void 0 : pt.attached()) && void 0 !== tt && tt
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((tt, pt) => tt + pt), 0) / this.costs.length
      }
      async bindSession(tt, pt, ht) {
        const Lt = this.binding,
          Rt = this.sessionEnds;
        try {
          const At = this.hostOf(tt);
          if (!At.cGt()) {
            const pt = (0, Pt.g)().sampleCount,
              bt = await ht(pt);
            if (this.sessionEnds !== Rt) return this.keepRendererOfEndedSession(tt, At, bt, pt, Lt), pt;
            if (!At.XGt(bt)) throw new Error("the page has a renderer already");
            (0, st.s)(performance.now()), this.samples = pt, (0, gt.i)((0, It.i)(tt))
          }
          if (!At.attach(pt)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Lt && this.endBinding()
        }
      }
      keepRendererOfEndedSession(tt, pt, ht, Lt, Rt) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Rt) try {
          ht.free()
        } catch (At) {
          console.warn(`${yt} an ended session's renderer didn't free`, At)
        } else pt.XGt(ht) && ((0, st.s)(performance.now()), this.samples = Lt, (0, gt.i)(this.registryOf(tt)))
      }
      async beginSession() {
        var tt;
        let pt = () => {};
        const ht = new Promise((tt => {
          pt = tt
        }));
        this.binding = {
          done: ht,
          release: pt
        }, await (null === (tt = this.opening) || void 0 === tt ? void 0 : tt.catch((() => null)));
        const Lt = this.pageCanvas;
        return this.pageCanvas = null, Lt
      }
      endSession(tt) {
        var pt, ht;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = tt, this.endBinding(), tt) {
          try {
            var Lt;
            null === (Lt = this.host) || void 0 === Lt || Lt.detach()
          } catch (Rt) {
            return void console.warn(`${yt} the session's core kept the page's renderer`, Rt)
          }!0 === (null === (pt = this.host) || void 0 === pt ? void 0 : pt.attached()) && console.warn(`${yt} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (ht = this.host) || void 0 === ht ? void 0 : ht.cGt()) && (0, gt.i)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var tt;
        null === (tt = this.binding) || void 0 === tt || tt.release(), this.binding = null
      }
      async openPreview(tt, pt, ht, Lt) {
        const Rt = await this.renderingHost(),
          At = this.module;
        if (null === Rt || null === At) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Rt), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(At)
        }));
        const bt = this.nextId++,
          Ut = this.deps.createCanvas(),
          [Gt, et] = (0, Zt.i)(pt, ht, this.deps.dpr(), Lt);
        Ut.width = Gt, Ut.height = et;
        if (!this.guarded((() => (At.mUt(bt, Ut), Rt.open(bt, Gt, et, tt))))) throw this.hostCall(void 0, (() => {
          At.fUt(bt)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const kt = new Gp(this, Rt, bt, Ut, [Gt, et], this.deps);
        return this.previews.set(bt, kt), this.startFrames(), kt
      }
      prefetch(tt) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(tt) : Promise.resolve(this.module)).then((async pt => {
          null !== pt && (await (null === tt || void 0 === tt ? void 0 : tt("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(tt) {
        return this.prefetchedOr(tt, this.deps.fetchModel)
      }
      imageFile(tt) {
        return this.prefetchedOr(tt, Lt.J)
      }
      prefetchedOr(tt, pt) {
        const ht = this.prefetchedFiles.get(tt);
        return void 0 === ht ? pt(tt) : ht.catch((() => pt(tt)))
      }
      async prefetchPlayerFiles() {
        const tt = this.deps.playerFile().then((tt => this.deps.files.url(tt))),
          pt = await Promise.all([tt, this.deps.images.lifeformAtlasUrl(lt.b)]).catch((() => null));
        if (null === pt) return;
        const [ht, Lt] = pt, Rt = (tt, pt) => {
          if (null === tt) return;
          const ht = pt(tt);
          this.prefetchedFiles.set(tt, ht), ht.catch((() => {
            this.prefetchedFiles.delete(tt)
          }))
        };
        Rt(ht, (tt => this.modelFile(tt))), Rt(Lt, (tt => this.imageFile(tt)))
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
      buildModel(tt, pt) {
        return this.startModels(), this.models.then((ht => ht(tt, pt))).then((tt => this.unavailable ? new Promise((() => {})) : tt))
      }
      restartModelsIfFailed() {
        const tt = [...this.previews.values()].some((tt => !tt.idleParked));
        !this.unavailable || this.modelsRestarted || tt || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(tt) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${yt} the model workers didn't start: models won't draw in the previews`, tt))
      }
      called(tt) {
        return 0 !== tt && this.logError(tt, 0), tt
      }
      closePreview(tt) {
        this.previews.delete(tt.id), null !== this.module && tt.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(tt) {
        if (null !== this.module && this.module !== tt) throw new Error("a second renderer module on one page");
        return this.module = tt, null === this.host && (this.host = this.guarded((() => new tt.GUt)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: tt
        } = this;
        null !== tt && this.outsideCall("the game's start or end", (() => {
          tt.tet(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: tt,
          shaderPackArgs: pt
        } = this;
        null !== tt && null !== pt && (this.outsideCall("the shader pack's hand-over", (() => {
          tt.sGt(...pt) || console.warn(`${yt} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(tt, pt) {
        try {
          this.hostCall(void 0, pt)
        } catch (ht) {
          this.stop(`${tt} threw: ${(0,nt.i)(ht)}`), console.warn(`${yt} the previews stopped: ${tt} threw`, ht)
        }
      }
      async loadAnimations(tt) {
        const pt = bt(null),
          ht = this.module;
        try {
          pt.wasm = null === ht ? pt.wasm : this.hostCall(pt.wasm, (() => ht.LT()))
        } catch {}
        let Lt, Rt;
        try {
          Lt = await this.fetchAnimationTable()
        } catch (At) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: At
          }, pt)
        }
        if (!this.settleIfTrapped()) {
          try {
            Rt = tt.aGt(Lt)
          } catch (At) {
            if (this.stopIfTrapped(At)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: At
            }, pt)
          }
          Rt || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, pt)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Nt, null;
        const tt = this.host;
        return null !== tt && this.guarded((() => tt.cGt())) ? tt : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var tt;
        const pt = null !== (tt = this.module) && void 0 !== tt ? tt : await this.loadModule();
        if (null === pt) return this.noHostWhy = bp, null;
        const ht = this.hostOf(pt),
          Lt = () => this.guarded((() => ht.cGt()));
        if (Lt()) return ht;
        const Rt = (0, st.C)();
        if (null !== Rt || (0, st.d)()) return this.noHostWhy = null !== Rt ? `its renderer was lost at home: ${Rt.why}` : "it is reloading", null;
        const At = this.deps.createCanvas();
        At.width = 1, At.height = 1;
        const bt = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Nt, null;
        const Ut = (0, Pt.g)().sampleCount;
        let Gt;
        try {
          Gt = await (0, It.y)(pt, "previewRenderer", At, Ut, Ft.b, bt)
        } catch (et) {
          throw et instanceof jt.d ? this.stopForTrap(et) : (0, It.v)(et) && await this.deps.onRenderFailed("start_failed", et), et
        }
        return this.guarded((() => ht.XGt(Gt))) ? ((0, st.s)(performance.now()), this.samples = Ut, this.pageCanvas = At, (0, gt.i)(this.registryOf(pt)), ht) : Lt() ? ht : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const tt of this.previews.values())
          if (!tt.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(tt, pt) {
        for (const bt of this.previews.values()) bt.feed();
        if (this.stopped) return;
        this.module.gbt(this.deps.heldLow());
        const ht = this.deps.now(),
          Lt = tt.frame(pt);
        this.costs.push(this.deps.now() - ht), this.costs.length > 120 && this.costs.shift();
        const Rt = 0 !== (256 & Lt),
          At = 255 & Lt;
        this.lastFrameDrew = 0 !== (512 & Lt);
        for (const bt of this.previews.values()) {
          if (this.stopped) return;
          bt.collect(Rt)
        }
        if (!this.stopped) {
          if (0 !== (512 & Lt) && this.deps.onDrew(), Rt) {
            const pt = tt.eet();
            for (let tt = 0; tt + 1 < pt.length; tt += 2) pt[tt] === ot.F.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(pt[tt], pt[tt + 1])
          }
          if (At === zt) {
            const pt = tt.HGt(),
              ht = pt[2] === ot.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${ht})`), void this.deps.onRenderFailed(ht, void 0, pt[1], pt[2] === ot.Zc.RESTORE_LOST)
          }
          if (At === Et) return this.stop(`renderer error ${tt.wGt()} (detail ${tt.xGt()})`), void this.deps.onFatal(tt.wGt(), tt.xGt());
          if (At === St) return this.stop("the page's renderer went with its session"), void console.warn(`${yt} the previews stopped: the page's renderer went with its session`);
          (0, Kt.e)(pt), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Nt : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, st.d)() && null === (0, st.C)()
      }
      get isTrapped() {
        return null !== this.module && ((0, jt.j)(this.module) || "failed" === (0, rt.u)())
      }
      hostCall(tt, pt) {
        if (this.settleIfTrapped()) return tt;
        try {
          return pt()
        } catch (ht) {
          if (this.stopIfTrapped(ht)) return tt;
          throw ht
        }
      }
      guarded(tt) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return tt()
        } catch (pt) {
          throw this.stopIfTrapped(pt), pt
        }
      }
      registryOf(tt) {
        return {
          kUt: (pt, ht) => {
            this.hostCall(void 0, (() => {
              tt.kUt(pt, ht)
            }))
          },
          rUt: pt => {
            this.hostCall(void 0, (() => {
              tt.rUt(pt)
            }))
          },
          ...void 0 === tt.OUt ? {} : {
            OUt: (pt, ht) => {
              this.hostCall(void 0, (() => {
                var Lt;
                null === (Lt = tt.OUt) || void 0 === Lt || Lt.call(tt, pt, ht)
              }))
            }
          },
          ...void 0 === tt.eUt ? {} : {
            eUt: pt => {
              this.hostCall(void 0, (() => {
                var ht;
                null === (ht = tt.eUt) || void 0 === ht || ht.call(tt, pt)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Nt), (0, gt.i)(null)), !0)
      }
      stopIfTrapped(tt) {
        return !(null === this.module || !(0, jt.m)(this.module, tt)) && (this.stopForTrap(tt), !0)
      }
      stopForTrap(tt) {
        this.stop(`their module trapped: ${(0,nt.i)(tt)}`), (0, gt.i)(null), (0, vt.f)("previews", tt)
      }
      stop(tt) {
        this.stopped = !0, this.stopCause ??= tt;
        for (const pt of this.previews.values()) pt.abandon()
      }
      logError(tt, pt) {
        const ht = `${tt}:${pt}`;
        this.loggedErrors.has(ht) || (this.loggedErrors.add(ht), console.warn(`${yt} error ${tt} (detail ${pt})`))
      }
    }
    let kp = null;

    function mp() {
      return kp ??= new ep(function() {
        const tt = (0, Mt.r)(ft.clientSideServerUrls.staticUrl, {
          packUrl: tt => {
            var pt, ht;
            return null !== (pt = null === (ht = lt.c.current) || void 0 === ht ? void 0 : ht.modelUrl(tt)) && void 0 !== pt ? pt : null
          }
        });
        return {
          loadModule: Up,
          startModels: async tt => {
            const {
              pageModelPool: pt
            } = await ht.e(56).then((() => ht(58812))), {
              pool: Lt
            } = pt(tt);
            return (tt, pt) => Lt.build(tt, pt)
          },
          fetchAnimations: async () => Ut(await (0, Lt.J)(Lp())),
          playerFile: async () => (await (0, Mt.n)()).PLAYER_FILE,
          onAnimationsFailed: (tt, pt) => {
            Gt("previewAnimations", Lp(), tt, pt)
          },
          provideBuiltInAnimationPack: tt => {
            Tt().provide(tt)
          },
          openExtras: st.y,
          files: tt,
          images: (0, lt.i)((0, Yt.o)(tt.url), (() => lt.c.current)),
          pack: lt.c,
          game: Xt.d,
          fetchModel: tt => (0, Mt.g)(tt),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: tt => requestAnimationFrame(tt),
          cancelFrame: tt => {
            cancelAnimationFrame(tt)
          },
          onRenderFailed: Rp,
          onFatal: (tt, pt) => {
            console.error(`${yt} the previews stopped: renderer error ${tt} (detail ${pt})`)
          },
          onDeviceLost: () => {
            (0, st.A)() === ut.d.webgpu && ((0, Qt.e)((0, rt.R)() ? (0, It.U)((0, rt.y)()) : null), it.A.lost())
          },
          onDrew: () => {
            it.A.drew(), (0, Bt.q)()
          },
          frameDue: Bt.w,
          heldLow: Bt.s
        }
      }()), kp
    }
    var Tp = ht(709),
      Op = ht(40437);
    const rp = {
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
      fp = "[bloxd-previews]";

    function Kp(tt, pt) {
      const {
        canvas: ht
      } = pt;
      ht.style.width = "100%", ht.style.height = "100%", ht.style.display = "block", tt.appendChild(ht)
    }

    function ip(tt) {
      const pt = tt.getBoundingClientRect();
      return [pt.width, pt.height]
    }
    const qp = new WeakSet;

    function op(tt) {
      const pt = (0, Op.d)(tt),
        ht = null === pt ? -1 : Ip(pt);
      return -1 !== ht ? ht : (qp.has(tt) || (qp.add(tt), console.warn(`${fp} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Ip(tt) {
      var pt;
      return null !== (pt = rp[tt]) && void 0 !== pt ? pt : -1
    }
    var Qp = ht(43523),
      Yp = ht(41419),
      Bp = ht(46676);
    class Dp {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(tt, pt) {
        const ht = void 0 === tt ? null : (0, Yp.h)(tt),
          Lt = void 0 === pt ? null : (0, Yp.d)(pt);
        return ht === this.pet && Lt === this.aura || (this.pet = ht, this.aura = Lt, this.companions = {
          pet: ht && Mp(ht),
          aura: Lt && Cp(Lt)
        }), this.companions
      }
    }

    function Mp(tt) {
      var pt;
      const ht = Bp.COSMETIC_MODEL_KEYS.get(tt.model);
      if (void 0 === ht) return console.warn(`[bloxd-previews] pet model ${tt.model} isn't a Player attachment model`), null;
      const {
        scale: Lt,
        followOffset: Rt,
        yawOffset: At,
        bobAmplitude: bt,
        bobHz: Ut,
        clips: Gt
      } = tt;
      return {
        model: ht,
        scale: Lt,
        offset: Rt,
        yawOffset: At,
        bobAmplitude: bt,
        bobHz: Ut,
        flyClip: null !== (pt = null === Gt || void 0 === Gt ? void 0 : Gt.fly) && void 0 !== pt ? pt : null
      }
    }

    function Cp(tt) {
      const {
        opts: pt,
        half: ht
      } = (0, Qp.c)(tt);
      return {
        opts: JSON.stringify(pt),
        offset: tt.offset,
        half: ht
      }
    }
    var jp = ht(5092),
      lp = ht(39902),
      Xp = ht(45993),
      sp = ht(5678);
    const dp = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Wp {
      constructor(tt, pt, ht, Lt, Rt) {
        this.onDrawn = Rt, this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, tt(ht.width, Lt[1], Lt).then((tt => {
          if (this.closed) return void tt.close();
          Kp(pt, tt);
          const {
            style: ht
          } = tt.canvas;
          ht.position = "absolute", ht.top = "0", ht.visibility = "hidden", this.preview = tt, this.apply()
        })).catch((tt => {
          console.error(`${fp} couldn't open a lineup figure`, tt)
        }))
      }
      isDrawn(tt) {
        return this.loaded && this.given === tt
      }
      update(tt, pt, ht, Lt, Rt) {
        this.figure = tt, this.shown = pt, this.order = ht, this.span = Lt, this.lineup = Rt, this.apply()
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.preview) || void 0 === tt || tt.close(), this.preview = null
      }
      apply() {
        var tt;
        const {
          preview: pt,
          figure: ht,
          lineup: Lt
        } = this;
        if (null === pt || null === ht) return;
        if (this.given !== ht) {
          var Rt;
          this.given = ht, this.loaded = !1;
          const tt = null === ht.bC ? 0 : null !== (Rt = (0, sp.c)(ht.bC)) && void 0 !== Rt ? Rt : 0;
          pt.setFigure(function(tt) {
            return JSON.stringify(Object.fromEntries(tt.cosmetics))
          }(ht), tt, op(ht.animation), ht.size), pt.untilSettled().then((() => {
            this.given !== ht || this.closed || pt.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
          }))
        }
        const {
          left: At,
          width: bt
        } = this.span;
        pt.resize(bt, Lt[1], Lt);
        const {
          style: Ut
        } = pt.canvas;
        Ut.top = -(null !== (tt = ht.lift) && void 0 !== tt ? tt : 0) * Lt[1] + "px", Ut.left = `${At}px`, Ut.width = `${bt}px`, Ut.zIndex = this.order, Ut.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class Pp {
      constructor(tt, pt) {
        this.open = pt, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = ip(tt), this.layer = document.createElement("div");
        const {
          style: ht
        } = this.layer;
        ht.position = "relative", ht.isolation = "isolate", ht.overflow = "hidden", ht.width = "100%", ht.height = "100%", ht.pointerEvents = "none", tt.appendChild(this.layer)
      }
      show(tt) {
        this.view = tt, this.place()
      }
      resize(tt, pt) {
        this.size = [tt, pt], this.place()
      }
      close() {
        for (const tt of this.figures) tt.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: tt,
          shown: pt
        } = this.view;
        for (const Lt of this.figures.splice(tt.length)) Lt.close();
        const {
          size: ht
        } = this;
        tt.forEach(((Lt, Rt) => {
          var At;
          const bt = function(tt, pt, ht, Lt) {
            let [Rt, At] = Lt;
            const bt = (tt + .5) * Rt / pt,
              Ut = Math.min(Math.max(Rt / pt, 2 * ht * At), 2 * Math.max(bt, Rt - bt));
            return {
              left: bt - Ut / 2,
              width: Ut
            }
          }(Rt, tt.length, function(tt) {
            let {
              animation: pt,
              size: ht
            } = tt;
            const {
              aimed: Lt,
              ready: Rt
            } = dp;
            return (op(pt) === rp.gunAimed ? Lt : Rt) * ht
          }(Lt), ht);
          this.figures[Rt] ??= new Wp(this.open, this.layer, bt, ht, (() => {
            this.checkDrawn()
          })), this.figures[Rt].update(Lt, null !== (At = pt[Rt]) && void 0 !== At && At, function(tt, pt) {
            return String(Math.round(1e3 * tt) + pt)
          }(Lt.size, Rt), bt, ht)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: tt
        } = this;
        var pt;
        tt.figures.every(((pt, ht) => !tt.shown[ht] || this.figures[ht].isDrawn(pt))) && this.drawnView !== tt && (this.drawnView = tt, null === (pt = tt.onDrawn) || void 0 === pt || pt.call(tt))
      }
    }
    const gp = new Uint32Array(5);

    function Fp(tt) {
      return Tp.h.indexOf(tt)
    }
    class np {
      constructor(tt, pt) {
        this.preview = tt, this.showView = pt
      }
      show(tt) {
        this.showView(this.preview, tt)
      }
      resize(tt, pt) {
        this.preview.resize(tt, pt)
      }
      close() {
        this.preview.close()
      }
    }
    class vp {
      constructor(tt) {
        this.preview = tt, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = gp, this.tunings = new Dp, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, jp.f)(tt), this.dev = {
          canvas: () => tt.canvas,
          captureFrame: pt => (0, Xp.d)((() => tt.isClosed ? null : tt.canvas), Bt.d, pt),
          isolateHead: () => {
            console.warn(`${fp} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${fp} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${fp} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = tt.untilSettled().then((() => {
          if (tt.isStopped) throw new Error(`${fp} the previews stopped before the character drew: ${tt.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(tt, pt) {
        this.cosmetics[tt] = pt, this.apply()
      }
      setArmour(tt) {
        tt.length === this.armour.length && tt.every(((tt, pt) => tt === this.armour[pt])) || (this.armour = tt, this.apply())
      }
      setParked(tt) {
        this.preview.setParked(tt)
      }
      setStill(tt) {
        this.preview.setStill(tt)
      }
      setNametag(tt) {
        var pt;
        if (this.nametag = tt, null === (pt = this.stopRasteringNametag) || void 0 === pt || pt.call(this), this.stopRasteringNametag = null, null === tt || void 0 === tt || !tt.name) return void this.preview.setNametag("", "null", "null");
        const ht = () => {
          this.preview.setNametag(tt.name, JSON.stringify(tt.nameColour), JSON.stringify(tt.ranks))
        };
        lp.i.untilLoadedFor(tt.name).then((() => {
          this.nametag !== tt || this.preview.isClosed || (ht(), this.stopRasteringNametag = (0, lp.h)(ht))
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
          yaw: pt,
          pitch: ht,
          radius: Lt
        } = tt;
        const Rt = this.preview.orbit;
        null !== Rt && this.preview.setOrbit({
          alpha: pt,
          beta: ht,
          radius: null !== Lt && void 0 !== Lt ? Lt : Rt.radius
        })
      }
      resetCamera() {}
      resize(tt, pt, ht) {
        this.preview.resize(tt, pt, void 0, ht)
      }
      close() {
        var tt;
        null === (tt = this.stopRasteringNametag) || void 0 === tt || tt.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var tt;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (tt = this.emote) ? -1 : Ip(tt));
        const pt = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        pt !== this.companions && (this.companions = pt, this.preview.setCompanions(pt))
      }
    }

    function Zp(tt, pt) {
      let {
        mobType: ht,
        variation: Lt,
        animation: Rt
      } = pt;
      tt.setMob(Fp(ht), null !== Lt && void 0 !== Lt ? Lt : "", 1, op(Rt))
    }

    function yp(tt, pt) {
      let {
        mobType: ht,
        variation: Lt,
        metaInfo: Rt,
        tamed: At
      } = pt;
      tt.setPet(Fp(ht), Lt, Rt, At)
    }
    const Np = {
      player: Ht,
      store: Vt,
      showcase: ct
    };
    class wp {
      constructor(tt) {
        this.page = tt, this.client = "wasm"
      }
      async openMob(tt) {
        return new np(await this.open(tt, xt), Zp)
      }
      async openPet(tt) {
        return new np(await this.open(tt, xt), yp)
      }
      openMobLineup(tt) {
        return new Pp(tt, ((tt, pt, ht) => this.page.openPreview(xt, tt, pt, ht)))
      }
      async openCharacter(tt, pt) {
        return new vp(await this.open(tt, Np[pt]))
      }
      async open(tt, pt) {
        const [ht, Lt] = ip(tt), Rt = await this.page.openPreview(pt, ht, Lt);
        return Kp(tt, Rt), Rt
      }
    }
  },
  57289: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  57294: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);