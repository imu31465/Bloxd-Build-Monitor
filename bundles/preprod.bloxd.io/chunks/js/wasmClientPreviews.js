export const id = 82;
export const ids = [82];
export const modules = {
  43633: (xx, Ex, Hx) => {
    function Kx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function rx(xx) {
      const Ex = xx.particles;
      return {
        opts: {
          texture: Ex.texture,
          capacity: Ex.capacity,
          minLifeTime: Ex.minLifeTime,
          maxLifeTime: Ex.maxLifeTime,
          minSize: Ex.minSize,
          maxSize: Ex.maxSize,
          minEmitPower: Ex.minEmitPower,
          maxEmitPower: Ex.maxEmitPower,
          emitRate: Ex.emitRate,
          gravity: Kx(Ex.gravity),
          dir1: Kx(Ex.dir1),
          dir2: Kx(Ex.dir2),
          colorGradients: Ex.colorGradients,
          blendMode: Ex.blendMode
        },
        half: [Ex.width / 2, Ex.height / 2, Ex.depth / 2]
      }
    }
    Hx.d(Ex, {
      d: () => rx
    })
  },
  42793: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      c: () => ox
    });
    var Kx = Hx(142);
    const rx = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let vx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Bx = rx;
    new Map, new Map, new Map;

    function ox(xx) {
      var Ex;
      return null !== (Ex = (0, Kx.b)(vx, xx)) && void 0 !== Ex ? Ex : null
    }

    function fx(xx) {
      var Ex;
      return null !== (Ex = (0, Kx.b)(Bx, xx)) && void 0 !== Ex ? Ex : null
    }
  },
  40397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      f: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx, Ex) {
      return Kx.set(xx, Ex), xx
    }

    function vx(xx) {
      var Ex;
      return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
    }
  },
  43640: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      return new Promise((Kx => {
        const rx = setTimeout((() => {
            vx(), Kx(null)
          }), Hx),
          vx = Ex((() => {
            clearTimeout(rx);
            const Ex = xx();
            Kx(null === Ex ? null : function(xx) {
              if (0 === xx.width || 0 === xx.height) return null;
              const Ex = document.createElement("canvas");
              Ex.width = xx.width, Ex.height = xx.height;
              const Hx = Ex.getContext("2d");
              return Hx ? (Hx.drawImage(xx, 0, 0), Ex) : null
            }(Ex))
          }))
      }))
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  39775: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      f: () => vx
    });
    const Kx = 4e5,
      rx = 2;

    function vx(xx, Ex, Hx) {
      let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
      const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
      return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
    }
  },
  53384: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      WasmPreviewHost: () => JE,
      pageBuiltInAnimationPack: () => hx,
      pagePreviews: () => TE,
      previewModule: () => EE
    });
    var Kx = Hx(3148),
      rx = Hx(738);
    const vx = "[bloxd-wasm-client]";

    function Bx(xx) {
      const Ex = {
        wasm: "unknown",
        client: String(rx.d)
      };
      try {
        var Hx;
        Ex.wasm = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.Fh()) && void 0 !== Hx ? Hx : Ex.wasm
      } catch {}
      return Ex
    }
    async function ox(xx) {
      if (xx.length < 2 || 31 !== xx[0] || 139 !== xx[1]) return xx;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Ex
        } = await Promise.resolve().then((() => Hx(5378)));
        return Ex(xx)
      }
      const Ex = new Blob([xx]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Ex).arrayBuffer())
    }

    function fx(xx, Ex, Kx, rx) {
      Promise.resolve().then((() => Hx(40032))).then((Hx => {
        let {
          reportDataLoadFailure: vx
        } = Hx;
        vx(xx, Ex, Kx, rx)
      }), (Ex => {
        console.warn(`${vx} ${xx} didn't load, and the report couldn't be sent`, Kx.error, Ex)
      }))
    }
    const cx = [3e4, 12e4, 3e5];
    class Tx {
      constructor(xx) {
        this.deps = xx, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((xx => {
          this.resolveSet = xx
        }))
      }
      provide(xx) {
        return this.loading ??= this.load(xx), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(xx) {
        if (null !== this.setBytes) {
          if (xx.n_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const Ex = this.instance,
          Hx = Bx(xx),
          Kx = await async function(xx, Ex) {
            let Hx;
            try {
              Hx = await xx()
            } catch (Kx) {
              return {
                stage: "fetch",
                error: Kx
              }
            }
            try {
              return Ex(Hx) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Kx) {
              return {
                stage: "decode",
                error: Kx
              }
            }
          }((() => this.deps.fetch()), (Hx => {
            if (Ex !== this.instance) return this.setBytes = Hx, !0;
            const Kx = xx.n_(Hx);
            return Kx && (this.setBytes = Hx, this.resolveSet(Hx)), Kx
          }));
        if (null !== Kx && Ex === this.instance) {
          if ("fetch" === Kx.stage) {
            this.loading = null;
            const Hx = cx[this.retries++];
            void 0 !== Hx && this.deps.later((() => {
              Ex === this.instance && this.provide(xx)
            }), Hx)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Kx, Hx))
        }
      }
    }
    let px = null;

    function hx() {
      return px ??= new Tx({
        fetch: async () => ox(await (0, Kx.F)(Px(), {
          priority: "low"
        })),
        onFailed: (xx, Ex) => {
          fx("builtInAnimations", Px(), xx, Ex)
        },
        later: (xx, Ex) => {
          setTimeout(xx, Ex)
        }
      }), px
    }

    function Px() {
      return Hx(53389)
    }
    var Zx = Hx(3139),
      jx = Hx(1404),
      Yx = Hx(986),
      Sx = Hx(982),
      dx = Hx(2275),
      Gx = Hx(7155),
      ux = Hx(39939),
      ax = Hx(39988),
      Rx = Hx(42306),
      tx = (Hx(40059), Hx(39773)),
      Ax = Hx(40128),
      bx = Hx(40137),
      Qx = Hx(40142),
      nx = Hx(39962),
      wx = Hx(42353),
      Dx = Hx(42357),
      Fx = Hx(39933),
      Xx = Hx(42198),
      qx = Hx(42240),
      gx = Hx(40166),
      Vx = Hx(42252),
      Ix = Hx(42323),
      lx = Hx(39810),
      yx = Hx(39744),
      Ux = Hx(3137),
      kx = Hx(39775);
    const Mx = "[bloxd-previews]",
      Jx = "their module trapped elsewhere",
      ex = "it has no renderer build",
      mx = 0,
      Lx = 1,
      Ox = 2,
      Wx = 3,
      ix = 1,
      zx = 2,
      Nx = 3,
      Cx = 0,
      sx = 1,
      xE = 2;

    function EE(xx) {
      const Ex = xx,
        Hx = (0, ux.ib)(xx),
        Kx = (0, ux.x)(xx);
      return null !== Hx && null !== Kx && "function" === typeof Ex.j_ && "function" === typeof Ex.R_ && "function" === typeof Ex.Q_ && "function" === typeof Ex.F_ ? Ex : null
    }

    function HE() {
      return Hx(53397)
    }
    async function KE(xx, Ex, Kx) {
      var rx;
      let vx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === xx && (0, Fx.y)();
      const ox = await (0, Fx.Q)();
      if (null === ox || (0, ux.B)(ox) || (0, Fx.e)()) return;
      const fx = "webgpu" === ox.backend;
      if (!fx && "lost" !== xx) return;
      const cx = fx && (0, Sx.p)(ox.adapter, null !== Kx && void 0 !== Kx ? Kx : null, "lost" === xx, vx),
        Tx = null !== (rx = "lost" === xx ? (0, ax.f)((0, Zx.V)() ? (0, ux.ib)((0, Zx.D)()) : null) : void 0) && void 0 !== rx ? rx : Ex,
        px = fx ? (0, ux.zb)(xx, void 0, (0, ax.b)(Tx)) : (0, dx.o)() ? null : dx.i;
      if (null === px) {
        (0, Fx.r)();
        try {
          await async function(xx, Ex, Kx, rx, vx) {
            let {
              restoreLost: ox,
              adapterRemembered: fx
            } = vx;
            const cx = (0, Zx.V)(),
              {
                flushCrashReports: Tx,
                reportRenderReload: px
              } = await Promise.resolve().then((() => Hx(40032)));
            px(xx.backend, rx, Bx(cx ? (0, Zx.D)() : null), {
              from: "home",
              cause: Ex,
              restoreLost: ox,
              adapterRemembered: fx,
              ...rE(xx, Ex, Kx)
            }), await Tx(qx.d)
          }(ox, xx, Tx, null !== Kx && void 0 !== Kx ? Kx : "start_failed" === xx ? 0 : 1, {
            restoreLost: vx,
            adapterRemembered: cx
          })
        } catch (Px) {
          console.warn(`${Mx} ${ox.backend} failed at home (${xx}), and its report couldn't be sent`, Px)
        }(0, qx.k)()
      } else {
        var hx;
        const Ex = rE(ox, xx, Tx),
          Kx = `${fx?"WebGPU":"WebGL"} failed at home (${xx}${void 0===Ex.error?"":`: ${Ex.error instanceof Error?Ex.error.message:(0,yx.j)(Ex.error)}`}) and ${px}`;
        console.warn(`${Mx} ${Kx}: the previews stop`, null !== (hx = Ex.error) && void 0 !== hx ? hx : ""), (0, Fx.s)({
          why: Kx,
          webgpu: fx
        });
        try {
          const {
            countRenderLost: Kx
          } = await Promise.resolve().then((() => Hx(40032)));
          Kx(xx, Ex.error, Ex.context)
        } catch (jx) {
          console.warn(`${Mx} ${ox.backend} failed at home (${xx}), and its count couldn't be sent`, jx)
        }
      }
    }

    function rE(xx, Ex, Hx) {
      let {
        adapter: Kx
      } = xx;
      return {
        error: Hx,
        context: {
          adapter: Kx,
          boundAtMs: "start_failed" === Ex ? null : (0, Fx.L)(),
          indirectHangs: (0, Fx.B)(),
          restoresSkipped: (0, Fx.O)()
        }
      }
    }
    let vE = ex;
    async function BE(xx) {
      if (!(0, Zx.V)()) {
        await (null === xx || void 0 === xx ? void 0 : xx("renderer pick", {
          longStep: !0
        }));
        const Ex = await (0, Fx.Q)();
        if (null === Ex) return vE = ex, null;
        if ((0, ux.B)(Ex)) return vE = function(xx) {
          return (0, ux.D)(xx) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${xx.missing.join(", ")}`
        }(Ex), null;
        const Hx = await Ex.load();
        if (await (null === xx || void 0 === xx ? void 0 : xx("renderer instantiation", {
            longStep: !0
          })), await (0, Xx.c)(Hx), !(0, Zx.V)()) return vE = `its ${Ex.backend} renderer build didn't load`, null
      }
      const Ex = EE((0, Zx.D)());
      return null === Ex && (vE = "its module has no previews"), Ex
    }
    class oE {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.page = xx, this.host = Ex, this.id = Hx, this.canvas = Kx, this.size = rx, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const Bx = {
            ...vx.images,
            glbUrl: xx => {
              var Ex;
              return null !== (Ex = this.models.drawnUrl(xx)) && void 0 !== Ex ? Ex : vx.images.glbUrl(xx)
            }
          },
          ox = Ex => xx.modelFile(Ex);
        this.images = new Rx.f(Bx, (xx => {
          console.warn(`${Mx} image ${xx.key.kind}:${xx.key.index}:${xx.key.word} failed`, xx.error)
        }), {
          fetchFile: ox,
          fetchImage: Ex => xx.imageFile(Ex)
        }), xx.startModels(), this.models = new Ax.k(vx.files, ((Ex, Hx) => xx.buildModel(Ex, Hx)), (xx => {
          console.warn(`${Mx} model file ${xx.file} (${xx.url}) failed`, xx.error)
        }), {
          fetchFile: ox,
          onWritten: (xx, Ex) => {
            this.images.glbWritten(xx, Ex)
          },
          onTaken: (xx, Ex) => {
            this.images.glbTaken(xx, Ex)
          }
        }), this.write = (xx, Ex, Hx) => {
          if (this.closed) return !0;
          if (xx === Ax.d) {
            const xx = new DataView(Hx.buffer, Hx.byteOffset, Qx.e),
              Kx = xx.getUint32(0, !0),
              rx = xx.getUint32(Qx.i, !0),
              vx = this.page.hostCall(xE, (() => this.host.oEx(this.id, Kx, Ex, Hx.subarray(Qx.e))));
            return this.outcomes.push([rx, vx]), !0
          }
          return xx === Rx.c && (this.page.hostCall(void 0, (() => {
            this.host.cEx(this.id, Hx)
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
      resize(xx, Ex, Hx, Kx) {
        if (this.closed) return;
        const [rx, vx] = (0, kx.f)(xx, Ex, this.page.dpr(), Hx, Kx);
        rx === this.size[0] && vx === this.size[1] || (this.size = [rx, vx], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, rx, vx)
        })), this.changed())
      }
      setMob(xx, Ex, Hx, Kx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.jEx(this.id, xx, Ex, Hx, Kx))))
      }
      setPet(xx, Ex, Hx, Kx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.dEx(this.id, xx, Ex, Hx, Kx))))
      }
      setPlayer(xx, Ex, Hx) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.hEx(this.id, xx, Ex, Hx))))
      }
      setCompanions(xx) {
        var Ex;
        let {
          pet: Hx,
          aura: Kx
        } = xx;
        if (this.closed) return;
        const rx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.model) && void 0 !== Ex ? Ex : -1,
          vx = new Float64Array(Hx ? [Hx.scale, ...Hx.offset, Hx.yawOffset, Hx.bobAmplitude, Hx.bobHz] : []),
          Bx = new Float64Array(Kx ? [...Kx.offset, ...Kx.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var xx, Ex;
          this.host.pEx(this.id, rx, vx, null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.flyClip) && void 0 !== xx ? xx : "", null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.opts) && void 0 !== Ex ? Ex : "", Bx)
        }))
      }
      setNametag(xx, Ex, Hx) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.YEx(this.id, xx, Ex, Hx)
        })))
      }
      setFigure(xx, Ex, Hx, Kx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.PEx(this.id, xx, Ex, Hx, Kx))))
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
          alpha: Ex,
          beta: Hx,
          radius: Kx
        } = xx;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.SEx(this.id, Ex, Hx, Kx)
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, wx.i)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, tx.p)(), this.page.wake()
      }
      endRestage() {
        var xx;
        this.restaging = !1, null === (xx = this.restageHold) || void 0 === xx || xx.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [xx, Ex] of this.outcomes) {
          const Hx = Ex === Cx ? [] : [Ex === sx ? xx : (xx | Ax.h) >>> 0];
          this.models.taken(xx, Hx)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(xx) {
        let Ex = !1;
        if (xx) {
          const xx = this.host.aEx(this.id);
          for (const Ex of xx) this.models.request(Ex);
          const Hx = this.host.uEx(this.id);
          Hx.length > 0 && this.images.onEvent(Hx), Ex = xx.length > 0 || Hx.length > 0
        }
        this.changedSinceFrame = !1;
        const Hx = Ex || this.loading;
        this.quiet = Hx ? 0 : this.quiet + 1, Hx ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(xx) {
        this.page.hostCall(void 0, (() => {
          const Ex = this.host.close(this.id);
          Ex.length > 0 && this.images.onEvent(Ex), this.page.isTrapped || xx.Q_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const xx = this.settled;
        this.settled = [];
        for (const Ex of xx) Ex()
      }
    }
    class fE {
      constructor(xx) {
        this.deps = xx, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = ex, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: xx => {
            this.modelsFailed(xx)
          },
          onWorkerLost: xx => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Mx} a model worker was lost: ${xx}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.qh = {
          setShaderPack: (xx, Ex, Hx, Kx, rx) => this.takeShaderPack((vx => vx.mxx(xx, Ex, Hx, Kx, rx))),
          setShaderPackPreset: (xx, Ex) => this.takeShaderPack((Hx => Hx.Yq(xx, Ex)))
        }, this.frame = xx => {
          this.frameId = null;
          const Ex = this.host;
          if (!(null === Ex || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(xx)) try {
              this.drawFrame(Ex, xx)
            } catch (Hx) {
              if (!this.stopIfTrapped(Hx) && (this.stop(`their frame threw: ${(0,yx.j)(Hx)}`), (0, ux.G)(Hx))) return void this.deps.onRenderFailed("frames_refused", Hx);
              console.warn(`${Mx} the previews stopped: their frame threw`, Hx)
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
        var xx, Ex;
        return null !== (xx = null === (Ex = this.host) || void 0 === Ex ? void 0 : Ex.attached()) && void 0 !== xx && xx
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((xx, Ex) => xx + Ex), 0) / this.costs.length
      }
      async bindSession(xx, Ex, Hx) {
        const Kx = this.binding,
          rx = this.sessionEnds;
        try {
          const vx = this.hostOf(xx);
          if (!vx.fEx()) {
            const Ex = (0, Vx.d)().sampleCount,
              Bx = await Hx(Ex);
            if (this.sessionEnds !== rx) return this.keepRendererOfEndedSession(xx, vx, Bx, Ex, Kx), Ex;
            if (!vx.exx(Bx)) throw new Error("the page has a renderer already");
            (0, Fx.u)(performance.now()), this.samples = Ex, (0, Ix.f)((0, ux.x)(xx))
          }
          if (!vx.attach(Ex)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Kx && this.endBinding()
        }
      }
      keepRendererOfEndedSession(xx, Ex, Hx, Kx, rx) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== rx) try {
          Hx.free()
        } catch (vx) {
          console.warn(`${Mx} an ended session's renderer didn't free`, vx)
        } else Ex.exx(Hx) && ((0, Fx.u)(performance.now()), this.samples = Kx, (0, Ix.f)(this.registryOf(xx)))
      }
      async beginSession() {
        var xx;
        let Ex = () => {};
        const Hx = new Promise((xx => {
          Ex = xx
        }));
        this.binding = {
          done: Hx,
          release: Ex
        }, await (null === (xx = this.opening) || void 0 === xx ? void 0 : xx.catch((() => null)));
        const Kx = this.pageCanvas;
        return this.pageCanvas = null, Kx
      }
      endSession(xx) {
        var Ex, Hx;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = xx, this.endBinding(), xx) {
          try {
            var Kx;
            null === (Kx = this.host) || void 0 === Kx || Kx.detach()
          } catch (rx) {
            return void console.warn(`${Mx} the session's core kept the page's renderer`, rx)
          }!0 === (null === (Ex = this.host) || void 0 === Ex ? void 0 : Ex.attached()) && console.warn(`${Mx} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Hx = this.host) || void 0 === Hx ? void 0 : Hx.fEx()) && (0, Ix.f)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(xx) {
        return this.idleListeners.add(xx), this.noteIdle(), () => {
          this.idleListeners.delete(xx)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const xx = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Hx of xx) try {
          Hx()
        } catch (Ex) {
          console.warn(`${Mx} a wait for the previews to close threw`, Ex)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const xx = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Ix.f)(null);
        try {
          null === xx || void 0 === xx || xx.free()
        } catch (Ex) {
          console.warn(`${Mx} the previews' host didn't free as the core recycled`, Ex)
        }
        return !0
      }
      endBinding() {
        var xx;
        null === (xx = this.binding) || void 0 === xx || xx.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(xx, Ex, Hx, Kx) {
        const rx = await this.renderingHost(),
          vx = this.module;
        if (null === rx || null === vx) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(rx), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(vx)
        }));
        const Bx = this.nextId++,
          ox = this.deps.createCanvas(),
          [fx, cx] = (0, kx.f)(Ex, Hx, this.deps.dpr(), Kx);
        ox.width = fx, ox.height = cx;
        if (!this.guarded((() => (vx.R_(Bx, ox), rx.open(Bx, fx, cx, xx))))) throw this.hostCall(void 0, (() => {
          vx.Q_(Bx)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Tx = new oE(this, rx, Bx, ox, [fx, cx], this.deps);
        return this.previews.set(Bx, Tx), this.startFrames(), Tx
      }
      prefetch(xx) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(xx) : Promise.resolve(this.module)).then((async Ex => {
          null !== Ex && (await (null === xx || void 0 === xx ? void 0 : xx("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(xx) {
        return this.prefetchedOr(xx, this.deps.fetchModel)
      }
      imageFile(xx) {
        return this.prefetchedOr(xx, Kx.F)
      }
      prefetchedOr(xx, Ex) {
        const Hx = this.prefetchedFiles.get(xx);
        return void 0 === Hx ? Ex(xx) : Hx.catch((() => Ex(xx)))
      }
      async prefetchPlayerFiles() {
        const xx = this.deps.playerFile().then((xx => this.deps.files.url(xx))),
          Ex = await Promise.all([xx, this.deps.images.lifeformAtlasUrl(wx.c)]).catch((() => null));
        if (null === Ex) return;
        const [Hx, Kx] = Ex, rx = (xx, Ex) => {
          if (null === xx) return;
          const Hx = Ex(xx);
          this.prefetchedFiles.set(xx, Hx), Hx.catch((() => {
            this.prefetchedFiles.delete(xx)
          }))
        };
        rx(Hx, (xx => this.modelFile(xx))), rx(Kx, (xx => this.imageFile(xx)))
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
      buildModel(xx, Ex) {
        return this.startModels(), this.models.then((Hx => Hx(xx, Ex))).then((xx => this.unavailable ? new Promise((() => {})) : xx))
      }
      restartModelsIfFailed() {
        const xx = [...this.previews.values()].some((xx => !xx.idleParked));
        !this.unavailable || this.modelsRestarted || xx || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(xx) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Mx} the model workers didn't start: models won't draw in the previews`, xx))
      }
      called(xx) {
        return 0 !== xx && this.logError(xx, 0), xx
      }
      closePreview(xx) {
        this.previews.delete(xx.id), null !== this.module && xx.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(xx) {
        if (null !== this.module && this.module !== xx) throw new Error("a second renderer module on one page");
        return this.module = xx, null === this.host && (this.host = this.guarded((() => new xx.j_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: xx
        } = this;
        null !== xx && this.outsideCall("the game's start or end", (() => {
          xx.ZEx(this.deps.game.inGame())
        }))
      }
      takeShaderPack(xx) {
        return this.shaderPackCall = xx, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: xx,
          shaderPackCall: Ex
        } = this;
        null !== xx && null !== Ex && (this.outsideCall("the shader pack's hand-over", (() => {
          Ex(xx) || console.warn(`${Mx} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(xx, Ex) {
        try {
          this.hostCall(void 0, Ex)
        } catch (Hx) {
          this.stop(`${xx} threw: ${(0,yx.j)(Hx)}`), console.warn(`${Mx} the previews stopped: ${xx} threw`, Hx)
        }
      }
      async loadAnimations(xx) {
        const Ex = Bx(null),
          Hx = this.module;
        try {
          Ex.wasm = null === Hx ? Ex.wasm : this.hostCall(Ex.wasm, (() => Hx.Fh()))
        } catch {}
        let Kx, rx;
        try {
          Kx = await this.fetchAnimationTable()
        } catch (vx) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: vx
          }, Ex)
        }
        if (!this.settleIfTrapped()) {
          try {
            rx = xx.TEx(Kx)
          } catch (vx) {
            if (this.stopIfTrapped(vx)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: vx
            }, Ex)
          }
          rx || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Ex)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Jx, null;
        const xx = this.host;
        return null !== xx && this.guarded((() => xx.fEx())) ? xx : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var xx;
        const Ex = null !== (xx = this.module) && void 0 !== xx ? xx : await this.loadModule();
        if (null === Ex) return this.noHostWhy = vE, null;
        const Hx = this.hostOf(Ex),
          Kx = () => this.guarded((() => Hx.fEx()));
        if (Kx()) return Hx;
        const rx = (0, Fx.J)();
        if (null !== rx || (0, Fx.e)()) return this.noHostWhy = null !== rx ? `its renderer was lost at home: ${rx.why}` : "it is reloading", null;
        const vx = this.deps.createCanvas();
        vx.width = 1, vx.height = 1;
        const Bx = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Jx, null;
        const ox = (0, Vx.d)().sampleCount;
        let fx;
        try {
          fx = await (0, ux.K)(Ex, "previewRenderer", vx, ox, lx.e, Bx)
        } catch (cx) {
          throw cx instanceof nx.d ? this.stopForTrap(cx) : (0, ux.H)(cx) && await this.deps.onRenderFailed("start_failed", cx), cx
        }
        return this.guarded((() => Hx.exx(fx))) ? ((0, Fx.u)(performance.now()), this.samples = ox, this.pageCanvas = vx, (0, Ix.f)(this.registryOf(Ex)), Hx) : Kx() ? Hx : (this.noHostWhy = "its host refused the renderer it opened", null)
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
      drawFrame(xx, Ex) {
        for (const Bx of this.previews.values()) Bx.feed();
        if (this.stopped) return;
        this.module.F_(this.deps.heldLow());
        const Hx = this.deps.now(),
          Kx = xx.frame(Ex);
        this.costs.push(this.deps.now() - Hx), this.costs.length > 120 && this.costs.shift();
        const rx = 0 !== (256 & Kx),
          vx = 255 & Kx;
        this.lastFrameDrew = 0 !== (512 & Kx);
        for (const Bx of this.previews.values()) {
          if (this.stopped) return;
          Bx.collect(rx)
        }
        if (!this.stopped) {
          if (0 !== (512 & Kx) && this.deps.onDrew(), rx) {
            const Ex = xx.GEx();
            for (let xx = 0; xx + 1 < Ex.length; xx += 2) Ex[xx] === Gx.J.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Ex[xx], Ex[xx + 1])
          }
          if (vx === ix) {
            const Ex = xx.BEx(),
              Hx = Ex[2] === Gx.gd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Hx})`), void this.deps.onRenderFailed(Hx, void 0, Ex[1], Ex[2] === Gx.gd.RESTORE_LOST)
          }
          if (vx === zx) return this.stop(`renderer error ${xx.rEx()} (detail ${xx.vEx()})`), void this.deps.onFatal(xx.rEx(), xx.vEx());
          if (vx === Nx) return this.stop("the page's renderer went with its session"), void console.warn(`${Mx} the previews stopped: the page's renderer went with its session`);
          (0, Yx.b)(Ex), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Jx : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Fx.e)() && null === (0, Fx.J)()
      }
      get isTrapped() {
        return null !== this.module && ((0, nx.i)(this.module) || "failed" === (0, Zx.A)())
      }
      hostCall(xx, Ex) {
        if (this.settleIfTrapped()) return xx;
        try {
          return Ex()
        } catch (Hx) {
          if (this.stopIfTrapped(Hx)) return xx;
          throw Hx
        }
      }
      guarded(xx) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return xx()
        } catch (Ex) {
          throw this.stopIfTrapped(Ex), Ex
        }
      }
      registryOf(xx) {
        return {
          S_: (Ex, Hx) => {
            this.hostCall(void 0, (() => {
              xx.S_(Ex, Hx)
            }))
          },
          b_: Ex => {
            this.hostCall(void 0, (() => {
              xx.b_(Ex)
            }))
          },
          ...void 0 === xx.A_ ? {} : {
            A_: (Ex, Hx) => {
              this.hostCall(void 0, (() => {
                var Kx;
                null === (Kx = xx.A_) || void 0 === Kx || Kx.call(xx, Ex, Hx)
              }))
            }
          },
          ...void 0 === xx.Y_ ? {} : {
            Y_: Ex => {
              this.hostCall(void 0, (() => {
                var Hx;
                null === (Hx = xx.Y_) || void 0 === Hx || Hx.call(xx, Ex)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Jx), (0, Ix.f)(null)), !0)
      }
      stopIfTrapped(xx) {
        return !(null === this.module || !(0, nx.k)(this.module, xx)) && (this.stopForTrap(xx), !0)
      }
      stopForTrap(xx) {
        this.stop(`their module trapped: ${(0,yx.j)(xx)}`), (0, Ix.f)(null), (0, Ux.d)("previews", xx)
      }
      stop(xx) {
        this.stopped = !0, this.stopCause ??= xx;
        for (const Ex of this.previews.values()) Ex.abandon();
        this.noteIdle()
      }
      logError(xx, Ex) {
        const Hx = `${xx}:${Ex}`;
        this.loggedErrors.has(Hx) || (this.loggedErrors.add(Hx), console.warn(`${Mx} error ${xx} (detail ${Ex})`))
      }
    }
    let cE = null;

    function TE() {
      return cE ??= new fE(function() {
        const xx = (0, bx.o)(jx.clientSideServerUrls.staticUrl, {
          packUrl: xx => {
            var Ex, Hx;
            return null !== (Ex = null === (Hx = wx.g.current) || void 0 === Hx ? void 0 : Hx.modelUrl(xx)) && void 0 !== Ex ? Ex : null
          }
        });
        return {
          loadModule: BE,
          startModels: async xx => {
            const {
              pageModelPool: Ex
            } = await Hx.e(57).then((() => Hx(54464))), {
              pool: Kx
            } = Ex(xx);
            return (xx, Ex) => Kx.build(xx, Ex)
          },
          fetchAnimations: async () => ox(await (0, Kx.F)(HE())),
          playerFile: async () => (await (0, bx.m)()).PLAYER_FILE,
          onAnimationsFailed: (xx, Ex) => {
            fx("previewAnimations", HE(), xx, Ex)
          },
          provideBuiltInAnimationPack: xx => {
            hx().provide(xx)
          },
          openExtras: Fx.F,
          files: xx,
          images: (0, wx.m)((0, Rx.n)(xx.url), (() => wx.g.current)),
          pack: wx.g,
          game: Dx.b,
          fetchModel: xx => (0, bx.k)(xx),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: xx => requestAnimationFrame(xx),
          cancelFrame: xx => {
            cancelAnimationFrame(xx)
          },
          onRenderFailed: KE,
          onFatal: (xx, Ex) => {
            console.error(`${Mx} the previews stopped: renderer error ${xx} (detail ${Ex})`)
          },
          onDeviceLost: () => {
            (0, Fx.G)() === gx.d.webgpu && ((0, ax.d)((0, Zx.V)() ? (0, ux.ib)((0, Zx.D)()) : null), Sx.G.lost())
          },
          onDrew: () => {
            Sx.G.drew(), (0, tx.s)()
          },
          frameDue: tx.w,
          heldLow: tx.t
        }
      }()), cE
    }
    var pE = Hx(730),
      hE = Hx(40397);
    const PE = {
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
      ZE = "[bloxd-previews]";

    function jE(xx, Ex) {
      const {
        canvas: Hx
      } = Ex;
      Hx.style.width = "100%", Hx.style.height = "100%", Hx.style.display = "block", xx.appendChild(Hx)
    }

    function YE(xx) {
      const Ex = xx.getBoundingClientRect();
      return [Ex.width, Ex.height]
    }
    const SE = new WeakSet;

    function dE(xx) {
      const Ex = (0, hE.f)(xx),
        Hx = null === Ex ? -1 : uE(Ex);
      return -1 !== Hx ? Hx : (SE.has(xx) || (SE.add(xx), console.warn(`${ZE} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function GE(xx) {
      return null === xx ? -1 : uE(xx)
    }

    function uE(xx) {
      var Ex;
      return null !== (Ex = PE[xx]) && void 0 !== Ex ? Ex : -1
    }
    var aE = Hx(43633),
      RE = Hx(42793),
      tE = Hx(44400);
    class AE {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(xx, Ex) {
        const Hx = void 0 === xx ? null : (0, RE.c)(xx),
          Kx = void 0 === Ex ? null : (0, RE.b)(Ex);
        return Hx === this.pet && Kx === this.aura || (this.pet = Hx, this.aura = Kx, this.companions = {
          pet: Hx && bE(Hx),
          aura: Kx && QE(Kx)
        }), this.companions
      }
    }

    function bE(xx) {
      var Ex;
      const Hx = tE.COSMETIC_MODEL_KEYS.get(xx.model);
      if (void 0 === Hx) return console.warn(`[bloxd-previews] pet model ${xx.model} isn't a Player attachment model`), null;
      const {
        scale: Kx,
        followOffset: rx,
        yawOffset: vx,
        bobAmplitude: Bx,
        bobHz: ox,
        clips: fx
      } = xx;
      return {
        model: Hx,
        scale: Kx,
        offset: rx,
        yawOffset: vx,
        bobAmplitude: Bx,
        bobHz: ox,
        flyClip: null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.fly) && void 0 !== Ex ? Ex : null
      }
    }

    function QE(xx) {
      const {
        opts: Ex,
        half: Hx
      } = (0, aE.d)(xx);
      return {
        opts: JSON.stringify(Ex),
        offset: xx.offset,
        half: Hx
      }
    }
    var nE = Hx(5187),
      wE = Hx(39893),
      DE = Hx(43640),
      FE = Hx(5728);
    const XE = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class qE {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.onDrawn = rx, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, xx(Hx.width, Kx[1], Kx).then((xx => {
          if (this.closed) return void xx.close();
          jE(Ex, xx);
          const {
            style: Hx
          } = xx.canvas;
          Hx.position = "absolute", Hx.top = "0", Hx.visibility = "hidden", this.preview = xx, this.apply()
        })).catch((xx => {
          console.error(`${ZE} couldn't open a lineup figure`, xx)
        }))
      }
      isDrawn(xx) {
        return this.loaded && this.given === xx
      }
      update(xx, Ex, Hx, Kx, rx, vx) {
        this.figure = xx, this.emote = Ex, this.shown = Hx, this.order = Kx, this.span = rx, this.lineup = vx, this.apply()
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.preview) || void 0 === xx || xx.close(), this.preview = null
      }
      apply() {
        var xx;
        const {
          preview: Ex,
          figure: Hx,
          lineup: Kx
        } = this;
        if (null === Ex || null === Hx) return;
        this.given !== Hx ? (this.given = Hx, this.loaded = !1, this.setFigure(Ex, Hx), Ex.untilSettled().then((() => {
          this.given !== Hx || this.closed || Ex.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(Ex, Hx);
        const {
          left: rx,
          width: vx
        } = this.span;
        Ex.resize(vx, Kx[1], Kx);
        const {
          style: Bx
        } = Ex.canvas;
        Bx.top = -(null !== (xx = Hx.lift) && void 0 !== xx ? xx : 0) * Kx[1] + "px", Bx.left = `${rx}px`, Bx.width = `${vx}px`, Bx.zIndex = this.order, Bx.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(xx, Ex) {
        var Hx;
        this.givenEmote = this.emote;
        const Kx = null === Ex.dD ? 0 : null !== (Hx = (0, FE.b)(Ex.dD)) && void 0 !== Hx ? Hx : 0,
          rx = null === this.emote ? dE(Ex.animation) : GE(this.emote);
        xx.setFigure(function(xx) {
          return JSON.stringify(Object.fromEntries(xx.cosmetics))
        }(Ex), Kx, rx, Ex.size)
      }
    }
    class gE {
      constructor(xx, Ex) {
        this.open = Ex, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = YE(xx), this.layer = document.createElement("div");
        const {
          style: Hx
        } = this.layer;
        Hx.position = "relative", Hx.isolation = "isolate", Hx.overflow = "hidden", Hx.width = "100%", Hx.height = "100%", Hx.pointerEvents = "none", xx.appendChild(this.layer)
      }
      show(xx) {
        this.view = xx, this.place()
      }
      resize(xx, Ex) {
        this.size = [xx, Ex], this.place()
      }
      close() {
        for (const xx of this.figures) xx.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: xx,
          shown: Ex,
          emotes: Hx
        } = this.view;
        for (const rx of this.figures.splice(xx.length)) rx.close();
        const {
          size: Kx
        } = this;
        xx.forEach(((rx, vx) => {
          var Bx, ox;
          const fx = function(xx, Ex, Hx, Kx) {
            let [rx, vx] = Kx;
            const Bx = (xx + .5) * rx / Ex,
              ox = Math.min(Math.max(rx / Ex, 2 * Hx * vx), 2 * Math.max(Bx, rx - Bx));
            return {
              left: Bx - ox / 2,
              width: ox
            }
          }(vx, xx.length, function(xx) {
            let {
              animation: Ex,
              size: Hx
            } = xx;
            const {
              aimed: Kx,
              ready: rx
            } = XE;
            return (dE(Ex) === PE.gunAimed ? Kx : rx) * Hx
          }(rx), Kx);
          this.figures[vx] ??= new qE(this.open, this.layer, fx, Kx, (() => {
            this.checkDrawn()
          })), this.figures[vx].update(rx, null !== (Bx = null === Hx || void 0 === Hx ? void 0 : Hx[vx]) && void 0 !== Bx ? Bx : null, null !== (ox = Ex[vx]) && void 0 !== ox && ox, function(xx, Ex) {
            return String(Math.round(1e3 * xx) + Ex)
          }(rx.size, vx), fx, Kx)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: xx
        } = this;
        var Ex;
        xx.figures.every(((Ex, Hx) => !xx.shown[Hx] || this.figures[Hx].isDrawn(Ex))) && this.drawnView !== xx && (this.drawnView = xx, null === (Ex = xx.onDrawn) || void 0 === Ex || Ex.call(xx))
      }
    }
    const VE = new Uint32Array(5);

    function IE(xx) {
      return pE.h.indexOf(xx)
    }
    class lE {
      constructor(xx, Ex) {
        this.preview = xx, this.showView = Ex
      }
      show(xx) {
        this.showView(this.preview, xx)
      }
      resize(xx, Ex) {
        this.preview.resize(xx, Ex)
      }
      close() {
        this.preview.close()
      }
    }
    class yE {
      constructor(xx) {
        this.preview = xx, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = VE, this.tunings = new AE, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, nE.f)(xx), this.dev = {
          canvas: () => xx.canvas,
          captureFrame: Ex => (0, DE.d)((() => xx.isClosed ? null : xx.canvas), tx.d, Ex),
          isolateHead: () => {
            console.warn(`${ZE} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${ZE} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${ZE} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = xx.untilSettled().then((() => {
          if (xx.isStopped) throw new Error(`${ZE} the previews stopped before the character drew: ${xx.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(xx, Ex) {
        this.cosmetics[xx] = Ex, this.apply()
      }
      setArmour(xx) {
        xx.length === this.armour.length && xx.every(((xx, Ex) => xx === this.armour[Ex])) || (this.armour = xx, this.apply())
      }
      setParked(xx) {
        this.preview.setParked(xx)
      }
      setStill(xx) {
        this.preview.setStill(xx)
      }
      setNametag(xx) {
        var Ex;
        if (this.nametag = xx, null === (Ex = this.stopRasteringNametag) || void 0 === Ex || Ex.call(this), this.stopRasteringNametag = null, null === xx || void 0 === xx || !xx.name) return void this.preview.setNametag("", "null", "null");
        const Hx = () => {
          this.preview.setNametag(xx.name, JSON.stringify(xx.nameColour), JSON.stringify(xx.ranks))
        };
        wE.j.untilLoadedFor(xx.name).then((() => {
          this.nametag !== xx || this.preview.isClosed || (Hx(), this.stopRasteringNametag = (0, wE.h)(Hx))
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
          yaw: Ex,
          pitch: Hx,
          radius: Kx
        } = xx;
        const rx = this.preview.orbit;
        null !== rx && this.preview.setOrbit({
          alpha: Ex,
          beta: Hx,
          radius: null !== Kx && void 0 !== Kx ? Kx : rx.radius
        })
      }
      resetCamera() {}
      resize(xx, Ex, Hx) {
        this.preview.resize(xx, Ex, void 0, Hx)
      }
      close() {
        var xx;
        null === (xx = this.stopRasteringNametag) || void 0 === xx || xx.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, GE(this.emote));
        const xx = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        xx !== this.companions && (this.companions = xx, this.preview.setCompanions(xx))
      }
    }

    function UE(xx, Ex) {
      let {
        mobType: Hx,
        variation: Kx,
        animation: rx
      } = Ex;
      xx.setMob(IE(Hx), null !== Kx && void 0 !== Kx ? Kx : "", 1, dE(rx))
    }

    function kE(xx, Ex) {
      let {
        mobType: Hx,
        variation: Kx,
        metaInfo: rx,
        tamed: vx
      } = Ex;
      xx.setPet(IE(Hx), Kx, rx, vx)
    }
    const ME = {
      player: Lx,
      store: Ox,
      showcase: Wx
    };
    class JE {
      constructor(xx) {
        this.page = xx, this.client = "wasm"
      }
      async openMob(xx) {
        return new lE(await this.open(xx, mx), UE)
      }
      async openPet(xx) {
        return new lE(await this.open(xx, mx), kE)
      }
      openMobLineup(xx) {
        return new gE(xx, ((xx, Ex, Hx) => this.page.openPreview(mx, xx, Ex, Hx)))
      }
      async openCharacter(xx, Ex) {
        return new yE(await this.open(xx, ME[Ex]))
      }
      async open(xx, Ex) {
        const [Hx, Kx] = YE(xx), rx = await this.page.openPreview(Ex, Hx, Kx);
        return jE(xx, rx), rx
      }
    }
  },
  53389: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  53397: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  42350: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42335: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42343: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42326: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42345: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);