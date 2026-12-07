export const id = 80;
export const ids = [80];
export const modules = {
  42889: (xx, px, gx) => {
    function Zx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function Px(xx) {
      const px = xx.particles;
      return {
        opts: {
          texture: px.texture,
          capacity: px.capacity,
          minLifeTime: px.minLifeTime,
          maxLifeTime: px.maxLifeTime,
          minSize: px.minSize,
          maxSize: px.maxSize,
          minEmitPower: px.minEmitPower,
          maxEmitPower: px.maxEmitPower,
          emitRate: px.emitRate,
          gravity: Zx(px.gravity),
          dir1: Zx(px.dir1),
          dir2: Zx(px.dir2),
          colorGradients: px.colorGradients,
          blendMode: px.blendMode
        },
        half: [px.width / 2, px.height / 2, px.depth / 2]
      }
    }
    gx.d(px, {
      e: () => Px
    })
  },
  40861: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => zx,
      k: () => fx,
      n: () => bx
    });
    var Zx = gx(142);
    const Px = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ux = "PetRoot";
    let bx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Fx = Px;
    new Map, new Map, new Map;

    function fx(xx) {
      var px;
      return null !== (px = (0, Zx.d)(bx, xx)) && void 0 !== px ? px : null
    }

    function zx(xx) {
      var px;
      return null !== (px = (0, Zx.d)(Fx, xx)) && void 0 !== px ? px : null
    }
  },
  42354: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx, px) {
      return Zx.set(xx, px), xx
    }

    function Ux(xx) {
      var px;
      return null !== (px = Zx.get(xx)) && void 0 !== px ? px : null
    }
  },
  45273: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      return new Promise((Zx => {
        const Px = setTimeout((() => {
            Ux(), Zx(null)
          }), gx),
          Ux = px((() => {
            clearTimeout(Px);
            const px = xx();
            Zx(null === px ? null : function(xx) {
              if (0 === xx.width || 0 === xx.height) return null;
              const px = document.createElement("canvas");
              px.width = xx.width, px.height = xx.height;
              const gx = px.getContext("2d");
              return gx ? (gx.drawImage(xx, 0, 0), px) : null
            }(px))
          }))
      }))
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  39257: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      i: () => Ux
    });
    const Zx = 4e5,
      Px = 2;

    function Ux(xx, px, gx) {
      let [Ux, bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, px], Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zx, fx = Math.min(Number.isFinite(gx) && gx > 0 ? gx : 1, Px);
      const zx = Math.max(0, Ux, xx) * Math.max(0, bx, px) * fx * fx;
      return zx > Fx && (fx *= Math.sqrt(Fx / zx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, px) * fx))]
    }
  },
  56545: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      WasmPreviewHost: () => Vp,
      pageBuiltInAnimationPack: () => ax,
      pagePreviews: () => kp,
      previewModule: () => pp
    });
    var Zx = gx(3032),
      Px = gx(766);
    const Ux = "[bloxd-wasm-client]";

    function bx(xx) {
      const px = {
        wasm: "unknown",
        client: String(Px.e)
      };
      try {
        var gx;
        px.wasm = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.Ua()) && void 0 !== gx ? gx : px.wasm
      } catch {}
      return px
    }
    async function Fx(xx) {
      if (xx.length < 2 || 31 !== xx[0] || 139 !== xx[1]) return xx;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: px
        } = await Promise.resolve().then((() => gx(4943)));
        return px(xx)
      }
      const px = new Blob([xx]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(px).arrayBuffer())
    }

    function fx(xx, px, Zx, Px) {
      Promise.resolve().then((() => gx(39504))).then((gx => {
        let {
          reportDataLoadFailure: Ux
        } = gx;
        Ux(xx, px, Zx, Px)
      }), (px => {
        console.warn(`${Ux} ${xx} didn't load, and the report couldn't be sent`, Zx.error, px)
      }))
    }
    const zx = [3e4, 12e4, 3e5];
    class kx {
      constructor(xx) {
        this.deps = xx, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((xx => {
          this.resolveSet = xx
        }))
      }
      provide(xx) {
        return this.loading ??= this.load(xx), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(xx) {
        const px = bx(xx),
          gx = await async function(xx, px) {
            let gx;
            try {
              gx = await xx()
            } catch (Zx) {
              return {
                stage: "fetch",
                error: Zx
              }
            }
            try {
              return px(gx) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Zx) {
              return {
                stage: "decode",
                error: Zx
              }
            }
          }((() => this.deps.fetch()), (px => {
            const gx = xx.Bbx(px);
            return gx && this.resolveSet(px), gx
          }));
        if (null !== gx) {
          if ("fetch" === gx.stage) {
            this.loading = null;
            const px = zx[this.retries++];
            void 0 !== px && this.deps.later((() => {
              this.provide(xx)
            }), px)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(gx, px))
        }
      }
    }
    let sx = null;

    function ax() {
      return sx ??= new kx({
        fetch: async () => Fx(await (0, Zx.M)(wx(), {
          priority: "low"
        })),
        onFailed: (xx, px) => {
          fx("builtInAnimations", wx(), xx, px)
        },
        later: (xx, px) => {
          setTimeout(xx, px)
        }
      }), sx
    }

    function wx() {
      return gx(56553)
    }
    var Nx = gx(3027),
      lx = gx(1444),
      Ix = gx(1025),
      cx = gx(1018),
      vx = gx(1046),
      dx = gx(6824),
      Yx = gx(39438),
      qx = gx(39469),
      hx = gx(44875),
      nx = (gx(39524), gx(39250)),
      ox = gx(39601),
      Lx = gx(39609),
      Tx = gx(39614),
      Cx = gx(39452),
      Hx = gx(44891),
      Bx = gx(44893),
      ex = gx(39433),
      Xx = gx(44771),
      yx = gx(44797),
      Dx = gx(39633),
      Jx = gx(44811),
      Qx = gx(44886),
      Kx = gx(39293),
      Wx = gx(39188),
      tx = gx(3019),
      Ox = gx(39257);
    const Vx = "[bloxd-previews]",
      Mx = "their module trapped elsewhere",
      Gx = "it has no renderer build",
      Sx = 0,
      ux = 1,
      ix = 2,
      rx = 3,
      mx = 1,
      Ex = 2,
      jx = 3,
      Rx = 0,
      Ax = 1,
      xp = 2;

    function pp(xx) {
      const px = xx,
        gx = (0, Yx.U)(xx),
        Zx = (0, Yx.i)(xx);
      return null !== gx && null !== Zx && "function" === typeof px.hbx && "function" === typeof px.Lbx && "function" === typeof px.Hbx && "function" === typeof px.RUx ? px : null
    }

    function gp() {
      return gx(56561)
    }
    async function Zp(xx, px, Zx) {
      var Px;
      let Ux = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === xx && (0, ex.t)();
      const Fx = await (0, ex.M)();
      if (null === Fx || (0, Yx.m)(Fx) || (0, ex.b)()) return;
      const fx = "webgpu" === Fx.backend;
      if (!fx && "lost" !== xx) return;
      const zx = fx && (0, cx.n)(Fx.adapter, null !== Zx && void 0 !== Zx ? Zx : null, "lost" === xx, Ux),
        kx = null !== (Px = "lost" === xx ? (0, qx.l)((0, Nx.S)() ? (0, Yx.U)((0, Nx.A)()) : null) : void 0) && void 0 !== Px ? Px : px,
        sx = fx ? (0, Yx.eb)(xx, void 0, (0, qx.e)(kx)) : (0, vx.o)() ? null : vx.f;
      if (null === sx) {
        (0, ex.o)();
        try {
          await async function(xx, px, Zx, Px, Ux) {
            let {
              restoreLost: Fx,
              adapterRemembered: fx
            } = Ux;
            const zx = (0, Nx.S)(),
              {
                flushCrashReports: kx,
                reportRenderReload: sx
              } = await Promise.resolve().then((() => gx(39504)));
            sx(xx.backend, Px, bx(zx ? (0, Nx.A)() : null), {
              from: "home",
              cause: px,
              restoreLost: Fx,
              adapterRemembered: fx,
              ...Pp(xx, px, Zx)
            }), await kx(yx.c)
          }(Fx, xx, kx, null !== Zx && void 0 !== Zx ? Zx : "start_failed" === xx ? 0 : 1, {
            restoreLost: Ux,
            adapterRemembered: zx
          })
        } catch (wx) {
          console.warn(`${Vx} ${Fx.backend} failed at home (${xx}), and its report couldn't be sent`, wx)
        }(0, yx.h)()
      } else {
        var ax;
        const px = Pp(Fx, xx, kx),
          Zx = `${fx?"WebGPU":"WebGL"} failed at home (${xx}${void 0===px.error?"":`: ${px.error instanceof Error?px.error.message:(0,Wx.m)(px.error)}`}) and ${sx}`;
        console.warn(`${Vx} ${Zx}: the previews stop`, null !== (ax = px.error) && void 0 !== ax ? ax : ""), (0, ex.p)({
          why: Zx,
          webgpu: fx
        });
        try {
          const {
            countRenderLost: Zx
          } = await Promise.resolve().then((() => gx(39504)));
          Zx(xx, px.error, px.context)
        } catch (lx) {
          console.warn(`${Vx} ${Fx.backend} failed at home (${xx}), and its count couldn't be sent`, lx)
        }
      }
    }

    function Pp(xx, px, gx) {
      let {
        adapter: Zx
      } = xx;
      return {
        error: gx,
        context: {
          adapter: Zx,
          boundAtMs: "start_failed" === px ? null : (0, ex.F)(),
          indirectHangs: (0, ex.x)(),
          restoresSkipped: (0, ex.J)()
        }
      }
    }
    let Up = Gx;
    async function bp(xx) {
      if (!(0, Nx.S)()) {
        await (null === xx || void 0 === xx ? void 0 : xx("renderer pick", {
          longStep: !0
        }));
        const px = await (0, ex.M)();
        if (null === px) return Up = Gx, null;
        if ((0, Yx.m)(px)) return Up = function(xx) {
          return (0, Yx.q)(xx) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${xx.missing.join(", ")}`
        }(px), null;
        const gx = await px.load();
        if (await (null === xx || void 0 === xx ? void 0 : xx("renderer instantiation", {
            longStep: !0
          })), await (0, Xx.d)(gx), !(0, Nx.S)()) return Up = `its ${px.backend} renderer build didn't load`, null
      }
      const px = pp((0, Nx.A)());
      return null === px && (Up = "its module has no previews"), px
    }
    class Fp {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.page = xx, this.host = px, this.id = gx, this.canvas = Zx, this.size = Px, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const bx = {
            ...Ux.images,
            glbUrl: xx => {
              var px;
              return null !== (px = this.models.drawnUrl(xx)) && void 0 !== px ? px : Ux.images.glbUrl(xx)
            }
          },
          Fx = px => xx.modelFile(px);
        this.images = new hx.e(bx, (xx => {
          console.warn(`${Vx} image ${xx.key.kind}:${xx.key.index}:${xx.key.word} failed`, xx.error)
        }), {
          fetchFile: Fx,
          fetchImage: px => xx.imageFile(px)
        }), xx.startModels(), this.models = new ox.h(Ux.files, ((px, gx) => xx.buildModel(px, gx)), (xx => {
          console.warn(`${Vx} model file ${xx.file} (${xx.url}) failed`, xx.error)
        }), {
          fetchFile: Fx,
          onWritten: (xx, px) => {
            this.images.glbWritten(xx, px)
          },
          onTaken: (xx, px) => {
            this.images.glbTaken(xx, px)
          }
        }), this.write = (xx, px, gx) => {
          if (this.closed) return !0;
          if (xx === ox.c) {
            const xx = new DataView(gx.buffer, gx.byteOffset, Tx.e),
              Zx = xx.getUint32(0, !0),
              Px = xx.getUint32(Tx.f, !0),
              Ux = this.page.hostCall(xp, (() => this.host.ffx(this.id, Zx, px, gx.subarray(Tx.e))));
            return this.outcomes.push([Px, Ux]), !0
          }
          return xx === hx.b && (this.page.hostCall(void 0, (() => {
            this.host.kfx(this.id, gx)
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
      resize(xx, px, gx, Zx) {
        if (this.closed) return;
        const [Px, Ux] = (0, Ox.i)(xx, px, this.page.dpr(), gx, Zx);
        Px === this.size[0] && Ux === this.size[1] || (this.size = [Px, Ux], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Px, Ux)
        })), this.changed())
      }
      setMob(xx, px, gx, Zx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Ifx(this.id, xx, px, gx, Zx))))
      }
      setPet(xx, px, gx, Zx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.dfx(this.id, xx, px, gx, Zx))))
      }
      setPlayer(xx, px, gx) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.wfx(this.id, xx, px, gx))))
      }
      setCompanions(xx) {
        var px;
        let {
          pet: gx,
          aura: Zx
        } = xx;
        if (this.closed) return;
        const Px = null !== (px = null === gx || void 0 === gx ? void 0 : gx.model) && void 0 !== px ? px : -1,
          Ux = new Float64Array(gx ? [gx.scale, ...gx.offset, gx.yawOffset, gx.bobAmplitude, gx.bobHz] : []),
          bx = new Float64Array(Zx ? [...Zx.offset, ...Zx.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var xx, px;
          this.host.afx(this.id, Px, Ux, null !== (xx = null === gx || void 0 === gx ? void 0 : gx.flyClip) && void 0 !== xx ? xx : "", null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.opts) && void 0 !== px ? px : "", bx)
        }))
      }
      setNametag(xx, px, gx) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.cfx(this.id, xx, px, gx)
        })))
      }
      setFigure(xx, px, gx, Zx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Nfx(this.id, xx, px, gx, Zx))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const xx = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === xx || xx.length < 3 ? null : {
          alpha: xx[0],
          beta: xx[1],
          radius: xx[2]
        }
      }
      setOrbit(xx) {
        let {
          alpha: px,
          beta: gx,
          radius: Zx
        } = xx;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.vfx(this.id, px, gx, Zx)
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
      setParked(xx) {
        this.closed || xx === this.parked || (this.parked = xx, xx ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(xx) {
        this.closed || xx === this.still || (this.still = xx, xx || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((xx => {
          this.settled.push(xx)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Hx.i)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, nx.n)(), this.page.wake()
      }
      endRestage() {
        var xx;
        this.restaging = !1, null === (xx = this.restageHold) || void 0 === xx || xx.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [xx, px] of this.outcomes) {
          const gx = px === Rx ? [] : [px === Ax ? xx : (xx | ox.e) >>> 0];
          this.models.taken(xx, gx)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(xx) {
        let px = !1;
        if (xx) {
          const xx = this.host.hfx(this.id);
          for (const px of xx) this.models.request(px);
          const gx = this.host.qfx(this.id);
          gx.length > 0 && this.images.onEvent(gx), px = xx.length > 0 || gx.length > 0
        }
        this.changedSinceFrame = !1;
        const gx = px || this.loading;
        this.quiet = gx ? 0 : this.quiet + 1, gx ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(xx) {
        this.page.hostCall(void 0, (() => {
          const px = this.host.close(this.id);
          px.length > 0 && this.images.onEvent(px), this.page.isTrapped || xx.Hbx(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const xx = this.settled;
        this.settled = [];
        for (const px of xx) px()
      }
    }
    class fp {
      constructor(xx) {
        this.deps = xx, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = Gx, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: xx => {
            this.modelsFailed(xx)
          },
          onWorkerLost: xx => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Vx} a model worker was lost: ${xx}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.LN = {
          setShaderPack: (xx, px, gx, Zx, Px) => (this.shaderPackArgs = [xx, px, gx, Zx, Px], this.handOverShaderPack(), !0)
        }, this.frame = xx => {
          this.frameId = null;
          const px = this.host;
          if (!(null === px || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(xx)) try {
              this.drawFrame(px, xx)
            } catch (gx) {
              if (!this.stopIfTrapped(gx) && (this.stop(`their frame threw: ${(0,Wx.m)(gx)}`), (0, Yx.t)(gx))) return void this.deps.onRenderFailed("frames_refused", gx);
              console.warn(`${Vx} the previews stopped: their frame threw`, gx)
            } else this.startFrames()
        }, xx.pack.onChange((() => {
          this.packChanged()
        })), xx.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const xx of this.previews.values()) xx.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const xx of this.previews.values()) xx.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var xx, px;
        return null !== (xx = null === (px = this.host) || void 0 === px ? void 0 : px.attached()) && void 0 !== xx && xx
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((xx, px) => xx + px), 0) / this.costs.length
      }
      async bindSession(xx, px, gx) {
        const Zx = this.binding,
          Px = this.sessionEnds;
        try {
          const Ux = this.hostOf(xx);
          if (!Ux.zfx()) {
            const px = (0, Jx.g)().sampleCount,
              bx = await gx(px);
            if (this.sessionEnds !== Px) return this.keepRendererOfEndedSession(xx, Ux, bx, px, Zx), px;
            if (!Ux.SFx(bx)) throw new Error("the page has a renderer already");
            (0, ex.q)(performance.now()), this.samples = px, (0, Qx.i)((0, Yx.i)(xx))
          }
          if (!Ux.attach(px)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Zx && this.endBinding()
        }
      }
      keepRendererOfEndedSession(xx, px, gx, Zx, Px) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Px) try {
          gx.free()
        } catch (Ux) {
          console.warn(`${Vx} an ended session's renderer didn't free`, Ux)
        } else px.SFx(gx) && ((0, ex.q)(performance.now()), this.samples = Zx, (0, Qx.i)(this.registryOf(xx)))
      }
      async beginSession() {
        var xx;
        let px = () => {};
        const gx = new Promise((xx => {
          px = xx
        }));
        this.binding = {
          done: gx,
          release: px
        }, await (null === (xx = this.opening) || void 0 === xx ? void 0 : xx.catch((() => null)));
        const Zx = this.pageCanvas;
        return this.pageCanvas = null, Zx
      }
      endSession(xx) {
        var px, gx;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = xx, this.endBinding(), xx) {
          try {
            var Zx;
            null === (Zx = this.host) || void 0 === Zx || Zx.detach()
          } catch (Px) {
            return void console.warn(`${Vx} the session's core kept the page's renderer`, Px)
          }!0 === (null === (px = this.host) || void 0 === px ? void 0 : px.attached()) && console.warn(`${Vx} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (gx = this.host) || void 0 === gx ? void 0 : gx.zfx()) && (0, Qx.i)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var xx;
        null === (xx = this.binding) || void 0 === xx || xx.release(), this.binding = null
      }
      async openPreview(xx, px, gx, Zx) {
        const Px = await this.renderingHost(),
          Ux = this.module;
        if (null === Px || null === Ux) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Px), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Ux)
        }));
        const bx = this.nextId++,
          Fx = this.deps.createCanvas(),
          [fx, zx] = (0, Ox.i)(px, gx, this.deps.dpr(), Zx);
        Fx.width = fx, Fx.height = zx;
        if (!this.guarded((() => (Ux.Lbx(bx, Fx), Px.open(bx, fx, zx, xx))))) throw this.hostCall(void 0, (() => {
          Ux.Hbx(bx)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const kx = new Fp(this, Px, bx, Fx, [fx, zx], this.deps);
        return this.previews.set(bx, kx), this.startFrames(), kx
      }
      prefetch(xx) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(xx) : Promise.resolve(this.module)).then((async px => {
          null !== px && (await (null === xx || void 0 === xx ? void 0 : xx("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(xx) {
        return this.prefetchedOr(xx, this.deps.fetchModel)
      }
      imageFile(xx) {
        return this.prefetchedOr(xx, Zx.M)
      }
      prefetchedOr(xx, px) {
        const gx = this.prefetchedFiles.get(xx);
        return void 0 === gx ? px(xx) : gx.catch((() => px(xx)))
      }
      async prefetchPlayerFiles() {
        const xx = this.deps.playerFile().then((xx => this.deps.files.url(xx))),
          px = await Promise.all([xx, this.deps.images.lifeformAtlasUrl(Hx.e)]).catch((() => null));
        if (null === px) return;
        const [gx, Zx] = px, Px = (xx, px) => {
          if (null === xx) return;
          const gx = px(xx);
          this.prefetchedFiles.set(xx, gx), gx.catch((() => {
            this.prefetchedFiles.delete(xx)
          }))
        };
        Px(gx, (xx => this.modelFile(xx))), Px(Zx, (xx => this.imageFile(xx)))
      }
      loadModule(xx) {
        return this.moduleLoad ??= this.deps.loadModule(xx).then((xx => (null === xx && (this.moduleLoad = null), xx)), (xx => {
          throw this.moduleLoad = null, xx
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((xx => {
          throw this.animationTable = null, xx
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((xx => (this.modelsFailed(xx), () => new Promise((() => {})))))
      }
      buildModel(xx, px) {
        return this.startModels(), this.models.then((gx => gx(xx, px))).then((xx => this.unavailable ? new Promise((() => {})) : xx))
      }
      restartModelsIfFailed() {
        const xx = [...this.previews.values()].some((xx => !xx.idleParked));
        !this.unavailable || this.modelsRestarted || xx || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(xx) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Vx} the model workers didn't start: models won't draw in the previews`, xx))
      }
      called(xx) {
        return 0 !== xx && this.logError(xx, 0), xx
      }
      closePreview(xx) {
        this.previews.delete(xx.id), null !== this.module && xx.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(xx) {
        if (null !== this.module && this.module !== xx) throw new Error("a second renderer module on one page");
        return this.module = xx, null === this.host && (this.host = this.guarded((() => new xx.hbx)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: xx
        } = this;
        null !== xx && this.outsideCall("the game's start or end", (() => {
          xx.lfx(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: xx,
          shaderPackArgs: px
        } = this;
        null !== xx && null !== px && (this.outsideCall("the shader pack's hand-over", (() => {
          xx.uFx(...px) || console.warn(`${Vx} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(xx, px) {
        try {
          this.hostCall(void 0, px)
        } catch (gx) {
          this.stop(`${xx} threw: ${(0,Wx.m)(gx)}`), console.warn(`${Vx} the previews stopped: ${xx} threw`, gx)
        }
      }
      async loadAnimations(xx) {
        const px = bx(null),
          gx = this.module;
        try {
          px.wasm = null === gx ? px.wasm : this.hostCall(px.wasm, (() => gx.Ua()))
        } catch {}
        let Zx, Px;
        try {
          Zx = await this.fetchAnimationTable()
        } catch (Ux) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Ux
          }, px)
        }
        if (!this.settleIfTrapped()) {
          try {
            Px = xx.sfx(Zx)
          } catch (Ux) {
            if (this.stopIfTrapped(Ux)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Ux
            }, px)
          }
          Px || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, px)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Mx, null;
        const xx = this.host;
        return null !== xx && this.guarded((() => xx.zfx())) ? xx : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var xx;
        const px = null !== (xx = this.module) && void 0 !== xx ? xx : await this.loadModule();
        if (null === px) return this.noHostWhy = Up, null;
        const gx = this.hostOf(px),
          Zx = () => this.guarded((() => gx.zfx()));
        if (Zx()) return gx;
        const Px = (0, ex.E)();
        if (null !== Px || (0, ex.b)()) return this.noHostWhy = null !== Px ? `its renderer was lost at home: ${Px.why}` : "it is reloading", null;
        const Ux = this.deps.createCanvas();
        Ux.width = 1, Ux.height = 1;
        const bx = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Mx, null;
        const Fx = (0, Jx.g)().sampleCount;
        let fx;
        try {
          fx = await (0, Yx.y)(px, "previewRenderer", Ux, Fx, Kx.e, bx)
        } catch (zx) {
          throw zx instanceof Cx.e ? this.stopForTrap(zx) : (0, Yx.x)(zx) && await this.deps.onRenderFailed("start_failed", zx), zx
        }
        return this.guarded((() => gx.SFx(fx))) ? ((0, ex.q)(performance.now()), this.samples = Fx, this.pageCanvas = Ux, (0, Qx.i)(this.registryOf(px)), gx) : Zx() ? gx : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const xx of this.previews.values())
          if (!xx.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(xx, px) {
        for (const bx of this.previews.values()) bx.feed();
        if (this.stopped) return;
        this.module.RUx(this.deps.heldLow());
        const gx = this.deps.now(),
          Zx = xx.frame(px);
        this.costs.push(this.deps.now() - gx), this.costs.length > 120 && this.costs.shift();
        const Px = 0 !== (256 & Zx),
          Ux = 255 & Zx;
        this.lastFrameDrew = 0 !== (512 & Zx);
        for (const bx of this.previews.values()) {
          if (this.stopped) return;
          bx.collect(Px)
        }
        if (!this.stopped) {
          if (0 !== (512 & Zx) && this.deps.onDrew(), Px) {
            const px = xx.Yfx();
            for (let xx = 0; xx + 1 < px.length; xx += 2) px[xx] === dx.P.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(px[xx], px[xx + 1])
          }
          if (Ux === mx) {
            const px = xx.Ffx(),
              gx = px[2] === dx.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${gx})`), void this.deps.onRenderFailed(gx, void 0, px[1], px[2] === dx.ad.RESTORE_LOST)
          }
          if (Ux === Ex) return this.stop(`renderer error ${xx.Ufx()} (detail ${xx.bfx()})`), void this.deps.onFatal(xx.Ufx(), xx.bfx());
          if (Ux === jx) return this.stop("the page's renderer went with its session"), void console.warn(`${Vx} the previews stopped: the page's renderer went with its session`);
          (0, Ix.e)(px), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Mx : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, ex.b)() && null === (0, ex.E)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Cx.j)(this.module) || "failed" === (0, Nx.w)())
      }
      hostCall(xx, px) {
        if (this.settleIfTrapped()) return xx;
        try {
          return px()
        } catch (gx) {
          if (this.stopIfTrapped(gx)) return xx;
          throw gx
        }
      }
      guarded(xx) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return xx()
        } catch (px) {
          throw this.stopIfTrapped(px), px
        }
      }
      registryOf(xx) {
        return {
          obx: (px, gx) => {
            this.hostCall(void 0, (() => {
              xx.obx(px, gx)
            }))
          },
          Cbx: px => {
            this.hostCall(void 0, (() => {
              xx.Cbx(px)
            }))
          },
          ...void 0 === xx.Tbx ? {} : {
            Tbx: (px, gx) => {
              this.hostCall(void 0, (() => {
                var Zx;
                null === (Zx = xx.Tbx) || void 0 === Zx || Zx.call(xx, px, gx)
              }))
            }
          },
          ...void 0 === xx.nbx ? {} : {
            nbx: px => {
              this.hostCall(void 0, (() => {
                var gx;
                null === (gx = xx.nbx) || void 0 === gx || gx.call(xx, px)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Mx), (0, Qx.i)(null)), !0)
      }
      stopIfTrapped(xx) {
        return !(null === this.module || !(0, Cx.l)(this.module, xx)) && (this.stopForTrap(xx), !0)
      }
      stopForTrap(xx) {
        this.stop(`their module trapped: ${(0,Wx.m)(xx)}`), (0, Qx.i)(null), (0, tx.h)("previews", xx)
      }
      stop(xx) {
        this.stopped = !0, this.stopCause ??= xx;
        for (const px of this.previews.values()) px.abandon()
      }
      logError(xx, px) {
        const gx = `${xx}:${px}`;
        this.loggedErrors.has(gx) || (this.loggedErrors.add(gx), console.warn(`${Vx} error ${xx} (detail ${px})`))
      }
    }
    let zp = null;

    function kp() {
      return zp ??= new fp(function() {
        const xx = (0, Lx.s)(lx.clientSideServerUrls.staticUrl, {
          packUrl: xx => {
            var px, gx;
            return null !== (px = null === (gx = Hx.h.current) || void 0 === gx ? void 0 : gx.modelUrl(xx)) && void 0 !== px ? px : null
          }
        });
        return {
          loadModule: bp,
          startModels: async xx => {
            const {
              pageModelPool: px
            } = await gx.e(56).then((() => gx(58074))), {
              pool: Zx
            } = px(xx);
            return (xx, px) => Zx.build(xx, px)
          },
          fetchAnimations: async () => Fx(await (0, Zx.M)(gp())),
          playerFile: async () => (await (0, Lx.q)()).PLAYER_FILE,
          onAnimationsFailed: (xx, px) => {
            fx("previewAnimations", gp(), xx, px)
          },
          provideBuiltInAnimationPack: xx => {
            ax().provide(xx)
          },
          openExtras: ex.A,
          files: xx,
          images: (0, Hx.k)((0, hx.n)(xx.url), (() => Hx.h.current)),
          pack: Hx.h,
          game: Bx.b,
          fetchModel: xx => (0, Lx.i)(xx),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: xx => requestAnimationFrame(xx),
          cancelFrame: xx => {
            cancelAnimationFrame(xx)
          },
          onRenderFailed: Zp,
          onFatal: (xx, px) => {
            console.error(`${Vx} the previews stopped: renderer error ${xx} (detail ${px})`)
          },
          onDeviceLost: () => {
            (0, ex.D)() === Dx.c.webgpu && ((0, qx.g)((0, Nx.S)() ? (0, Yx.U)((0, Nx.A)()) : null), cx.C.lost())
          },
          onDrew: () => {
            cx.C.drew(), (0, nx.r)()
          },
          frameDue: nx.v,
          heldLow: nx.t
        }
      }()), zp
    }
    var sp = gx(742),
      ap = gx(42354),
      wp = gx(5328);
    const Np = {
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
    var lp = gx(42889),
      Ip = gx(40861),
      cp = gx(45948);
    class vp {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(xx, px) {
        const gx = void 0 === xx ? null : (0, Ip.k)(xx),
          Zx = void 0 === px ? null : (0, Ip.h)(px);
        return gx === this.pet && Zx === this.aura || (this.pet = gx, this.aura = Zx, this.companions = {
          pet: gx && dp(gx),
          aura: Zx && Yp(Zx)
        }), this.companions
      }
    }

    function dp(xx) {
      var px;
      const gx = cp.COSMETIC_MODEL_KEYS.get(xx.model);
      if (void 0 === gx) return console.warn(`[bloxd-previews] pet model ${xx.model} isn't a Player attachment model`), null;
      const {
        scale: Zx,
        followOffset: Px,
        yawOffset: Ux,
        bobAmplitude: bx,
        bobHz: Fx,
        clips: fx
      } = xx;
      return {
        model: gx,
        scale: Zx,
        offset: Px,
        yawOffset: Ux,
        bobAmplitude: bx,
        bobHz: Fx,
        flyClip: null !== (px = null === fx || void 0 === fx ? void 0 : fx.fly) && void 0 !== px ? px : null
      }
    }

    function Yp(xx) {
      const {
        opts: px,
        half: gx
      } = (0, lp.e)(xx);
      return {
        opts: JSON.stringify(px),
        offset: xx.offset,
        half: gx
      }
    }
    var qp = gx(4809),
      hp = gx(39391),
      np = gx(45273);
    const op = "[bloxd-previews]",
      Lp = new Uint32Array(5);

    function Tp(xx) {
      return sp.h.indexOf(xx)
    }
    const Cp = new WeakSet;

    function Hp(xx) {
      const px = (0, ap.g)(xx),
        gx = null === px ? -1 : Bp(px);
      return -1 !== gx ? gx : (Cp.has(xx) || (Cp.add(xx), console.warn(`${op} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Bp(xx) {
      var px;
      return null !== (px = Np[xx]) && void 0 !== px ? px : -1
    }

    function ep(xx, px) {
      const {
        canvas: gx
      } = px;
      gx.style.width = "100%", gx.style.height = "100%", gx.style.display = "block", xx.appendChild(gx)
    }

    function Xp(xx) {
      const px = xx.getBoundingClientRect();
      return [px.width, px.height]
    }
    class yp {
      constructor(xx, px) {
        this.preview = xx, this.showView = px
      }
      show(xx) {
        this.showView(this.preview, xx)
      }
      resize(xx, px) {
        this.preview.resize(xx, px)
      }
      close() {
        this.preview.close()
      }
    }
    class Dp {
      constructor(xx) {
        this.preview = xx, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Lp, this.tunings = new vp, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, qp.f)(xx), this.dev = {
          canvas: () => xx.canvas,
          captureFrame: px => (0, np.c)((() => xx.isClosed ? null : xx.canvas), nx.b, px),
          isolateHead: () => {
            console.warn(`${op} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${op} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${op} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = xx.untilSettled().then((() => {
          if (xx.isStopped) throw new Error(`${op} the previews stopped before the character drew: ${xx.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(xx, px) {
        this.cosmetics[xx] = px, this.apply()
      }
      setArmour(xx) {
        xx.length === this.armour.length && xx.every(((xx, px) => xx === this.armour[px])) || (this.armour = xx, this.apply())
      }
      setParked(xx) {
        this.preview.setParked(xx)
      }
      setStill(xx) {
        this.preview.setStill(xx)
      }
      setNametag(xx) {
        var px;
        if (this.nametag = xx, null === (px = this.stopRasteringNametag) || void 0 === px || px.call(this), this.stopRasteringNametag = null, null === xx || void 0 === xx || !xx.name) return void this.preview.setNametag("", "null", "null");
        const gx = () => {
          this.preview.setNametag(xx.name, JSON.stringify(xx.nameColour), JSON.stringify(xx.ranks))
        };
        hp.l.untilLoadedFor(xx.name).then((() => {
          this.nametag !== xx || this.preview.isClosed || (gx(), this.stopRasteringNametag = (0, hp.h)(gx))
        }))
      }
      playEmote(xx) {
        null === xx || xx !== this.emote ? (this.emote = xx, this.apply()) : this.preview.replay()
      }
      untilDrawn(xx) {
        return this.preview.untilSettled()
      }
      setOrbit(xx) {
        let {
          yaw: px,
          pitch: gx,
          radius: Zx
        } = xx;
        const Px = this.preview.orbit;
        null !== Px && this.preview.setOrbit({
          alpha: px,
          beta: gx,
          radius: null !== Zx && void 0 !== Zx ? Zx : Px.radius
        })
      }
      resetCamera() {}
      resize(xx, px, gx) {
        this.preview.resize(xx, px, void 0, gx)
      }
      close() {
        var xx;
        null === (xx = this.stopRasteringNametag) || void 0 === xx || xx.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var xx;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (xx = this.emote) ? -1 : Bp(xx));
        const px = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        px !== this.companions && (this.companions = px, this.preview.setCompanions(px))
      }
    }

    function Jp(xx, px) {
      let {
        mobType: gx,
        variation: Zx,
        animation: Px
      } = px;
      xx.setMob(Tp(gx), null !== Zx && void 0 !== Zx ? Zx : "", 1, Hp(Px))
    }

    function Qp(xx, px) {
      let {
        mobType: gx,
        variation: Zx,
        metaInfo: Px,
        tamed: Ux
      } = px;
      xx.setPet(Tp(gx), Zx, Px, Ux)
    }
    const Kp = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Wp {
      constructor(xx, px, gx, Zx) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, xx(gx.width, Zx[1], Zx).then((xx => {
          if (this.closed) return void xx.close();
          const {
            style: gx
          } = xx.canvas;
          gx.position = "absolute", gx.top = "0", gx.visibility = "hidden", ep(px, xx), this.preview = xx, this.apply()
        })).catch((xx => {
          console.error(`${op} couldn't open a lineup figure`, xx)
        }))
      }
      update(xx, px, gx, Zx, Px) {
        this.figure = xx, this.shown = px, this.order = gx, this.span = Zx, this.lineup = Px, this.apply()
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.preview) || void 0 === xx || xx.close(), this.preview = null
      }
      apply() {
        var xx;
        const {
          preview: px,
          figure: gx,
          lineup: Zx
        } = this;
        if (null === px || null === gx) return;
        if (this.given !== gx) {
          var Px;
          this.given = gx, this.loaded = !1;
          const xx = null === gx.WC ? 0 : null !== (Px = (0, wp.d)(gx.WC)) && void 0 !== Px ? Px : 0;
          px.setFigure(function(xx) {
            return JSON.stringify(Object.fromEntries(xx.cosmetics))
          }(gx), xx, Hp(gx.animation), gx.size), px.untilSettled().then((() => {
            this.given === gx && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Ux,
          width: bx
        } = this.span;
        px.resize(bx, Zx[1], Zx);
        const {
          style: Fx
        } = px.canvas;
        Fx.top = -(null !== (xx = gx.lift) && void 0 !== xx ? xx : 0) * Zx[1] + "px", Fx.left = `${Ux}px`, Fx.width = `${bx}px`, Fx.zIndex = this.order, Fx.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class tp {
      constructor(xx, px) {
        this.open = px, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = Xp(xx), this.layer = document.createElement("div");
        const {
          style: gx
        } = this.layer;
        gx.position = "relative", gx.isolation = "isolate", gx.overflow = "hidden", gx.width = "100%", gx.height = "100%", gx.pointerEvents = "none", xx.appendChild(this.layer)
      }
      show(xx) {
        this.view = xx, this.place()
      }
      resize(xx, px) {
        this.size = [xx, px], this.place()
      }
      close() {
        for (const xx of this.figures) xx.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: xx,
          shown: px
        } = this.view;
        for (const Zx of this.figures.splice(xx.length)) Zx.close();
        const {
          size: gx
        } = this;
        xx.forEach(((Zx, Px) => {
          var Ux;
          const bx = function(xx, px, gx, Zx) {
            let [Px, Ux] = Zx;
            const bx = (xx + .5) * Px / px,
              Fx = Math.min(Math.max(Px / px, 2 * gx * Ux), 2 * Math.max(bx, Px - bx));
            return {
              left: bx - Fx / 2,
              width: Fx
            }
          }(Px, xx.length, function(xx) {
            let {
              animation: px,
              size: gx
            } = xx;
            const {
              aimed: Zx,
              ready: Px
            } = Kp;
            return (Hp(px) === Np.gunAimed ? Zx : Px) * gx
          }(Zx), gx);
          this.figures[Px] ??= new Wp(this.open, this.layer, bx, gx), this.figures[Px].update(Zx, null !== (Ux = px[Px]) && void 0 !== Ux && Ux, function(xx, px) {
            return String(Math.round(1e3 * xx) + px)
          }(Zx.size, Px), bx, gx)
        }))
      }
    }
    const Op = {
      player: ux,
      store: ix,
      showcase: rx
    };
    class Vp {
      constructor(xx) {
        this.page = xx, this.client = "wasm"
      }
      async openMob(xx) {
        return new yp(await this.open(xx, Sx), Jp)
      }
      async openPet(xx) {
        return new yp(await this.open(xx, Sx), Qp)
      }
      openMobLineup(xx) {
        return new tp(xx, ((xx, px, gx) => this.page.openPreview(Sx, xx, px, gx)))
      }
      async openCharacter(xx, px) {
        return new Dp(await this.open(xx, Op[px]))
      }
      async open(xx, px) {
        const [gx, Zx] = Xp(xx), Px = await this.page.openPreview(px, gx, Zx);
        return ep(xx, Px), Px
      }
    }
  },
  56553: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  56561: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);