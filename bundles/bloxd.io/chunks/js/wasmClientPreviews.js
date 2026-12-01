export const id = 73;
export const ids = [73];
export const modules = {
  41538: (xx, Hx, Ox) => {
    function rx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function Kx(xx) {
      const Hx = xx.particles;
      return {
        opts: {
          texture: Hx.texture,
          ji: Hx.ji,
          minLifeTime: Hx.minLifeTime,
          maxLifeTime: Hx.maxLifeTime,
          minSize: Hx.minSize,
          maxSize: Hx.maxSize,
          minEmitPower: Hx.minEmitPower,
          maxEmitPower: Hx.maxEmitPower,
          emitRate: Hx.emitRate,
          gravity: rx(Hx.gravity),
          dir1: rx(Hx.dir1),
          dir2: rx(Hx.dir2),
          colorGradients: Hx.colorGradients,
          blendMode: Hx.blendMode
        },
        half: [Hx.width / 2, Hx.height / 2, Hx.depth / 2]
      }
    }
    Ox.d(Hx, {
      d: () => Kx
    })
  },
  41511: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Sx,
      h: () => tx,
      i: () => cx
    });
    var rx = Ox(224);
    const Kx = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      hx = "PetRoot";
    let cx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Jx = Kx;
    new Map, new Map;

    function tx(xx) {
      var Hx;
      return null !== (Hx = (0, rx.b)(cx, xx)) && void 0 !== Hx ? Hx : null
    }

    function Sx(xx) {
      var Hx;
      return null !== (Hx = (0, rx.b)(Jx, xx)) && void 0 !== Hx ? Hx : null
    }
  },
  41021: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      c: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx, Hx) {
      return rx.set(xx, Hx), xx
    }

    function hx(xx) {
      var Hx;
      return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : null
    }
  },
  43782: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      return new Promise((rx => {
        const Kx = setTimeout((() => {
            hx(), rx(null)
          }), Ox),
          hx = Hx((() => {
            clearTimeout(Kx);
            const Hx = xx();
            rx(null === Hx ? null : function(xx) {
              if (0 === xx.width || 0 === xx.height) return null;
              const Hx = document.createElement("canvas");
              Hx.width = xx.width, Hx.height = xx.height;
              const Ox = Hx.getContext("2d");
              return Ox ? (Ox.drawImage(xx, 0, 0), Hx) : null
            }(Hx))
          }))
      }))
    }
    Ox.d(Hx, {
      b: () => rx
    })
  },
  38296: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      i: () => hx
    });
    const rx = 4e5,
      Kx = 2;

    function hx(xx, Hx, Ox) {
      let [hx, cx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Hx], Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx, tx = Math.min(Number.isFinite(Ox) && Ox > 0 ? Ox : 1, Kx);
      const Sx = Math.max(0, hx, xx) * Math.max(0, cx, Hx) * tx * tx;
      return Sx > Jx && (tx *= Math.sqrt(Jx / Sx)), [Math.max(1, Math.floor(Math.max(0, xx) * tx)), Math.max(1, Math.floor(Math.max(0, Hx) * tx))]
    }
  },
  36025: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => ox,
      i: () => Dx
    });
    const rx = .01,
      Kx = .08,
      hx = .01,
      cx = 5,
      Jx = 100,
      tx = 40,
      Sx = 800;

    function Dx(xx, Hx, Ox) {
      return {
        ...xx,
        alpha: xx.alpha - Hx * rx,
        beta: Math.min(Math.PI - hx, Math.max(hx, xx.beta - Ox * rx))
      }
    }

    function ox(xx) {
      const {
        canvas: Hx
      } = xx;
      let Ox = null;
      const rx = xx => {
          var rx;
          Ox = {
            pointer: xx.pointerId,
            x: xx.clientX,
            y: xx.clientY
          }, null === (rx = Hx.setPointerCapture) || void 0 === rx || rx.call(Hx, xx.pointerId)
        },
        hx = Hx => {
          var rx;
          const Kx = xx.orbit;
          if ((null === (rx = Ox) || void 0 === rx ? void 0 : rx.pointer) !== Hx.pointerId || null === Kx) return;
          const hx = Hx.clientX - Ox.x,
            cx = Hx.clientY - Ox.y;
          Ox = {
            ...Ox,
            x: Hx.clientX,
            y: Hx.clientY
          }, xx.setOrbit({
            ...Dx(Kx, hx, cx),
            radius: Kx.radius
          })
        },
        ox = xx => {
          var Hx;
          (null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx.pointer) === xx.pointerId && (Ox = null)
        },
        ix = Hx => {
          const Ox = xx.orbit;
          if (null === Ox) return;
          Hx.preventDefault();
          const rx = Hx.deltaY * (Hx.deltaMode === WheelEvent.DOM_DELTA_LINE ? tx : Hx.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sx : 1),
            hx = Math.min(Jx, Math.max(cx, Ox.radius + rx * Kx));
          xx.setOrbit({
            ...Ox,
            radius: hx
          })
        };
      return Hx.style.touchAction = "none", Hx.addEventListener("pointerdown", rx), Hx.addEventListener("pointermove", hx), Hx.addEventListener("pointerup", ox), Hx.addEventListener("pointercancel", ox), Hx.addEventListener("wheel", ix, {
        passive: !1
      }), () => {
        Hx.removeEventListener("pointerdown", rx), Hx.removeEventListener("pointermove", hx), Hx.removeEventListener("pointerup", ox), Hx.removeEventListener("pointercancel", ox), Hx.removeEventListener("wheel", ix)
      }
    }
  },
  54651: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      WasmPreviewHost: () => pH,
      pageBuiltInAnimationPack: () => ix,
      pagePreviews: () => JH,
      previewModule: () => vx
    });
    var rx = Ox(2677),
      Kx = Ox(737);
    const hx = "[bloxd-wasm-client]";

    function cx(xx) {
      const Hx = {
        wasm: "unknown",
        client: String(Kx.c)
      };
      try {
        var Ox;
        Hx.wasm = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.ii()) && void 0 !== Ox ? Ox : Hx.wasm
      } catch {}
      return Hx
    }
    async function Jx(xx) {
      if (xx.length < 2 || 31 !== xx[0] || 139 !== xx[1]) return xx;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Hx
        } = await Promise.resolve().then((() => Ox(4172)));
        return Hx(xx)
      }
      const Hx = new Blob([xx]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Hx).arrayBuffer())
    }

    function tx(xx, Hx, rx, Kx) {
      Promise.resolve().then((() => Ox(38528))).then((Ox => {
        let {
          reportDataLoadFailure: hx
        } = Ox;
        hx(xx, Hx, rx, Kx)
      }), (Hx => {
        console.warn(`${hx} ${xx} didn't load, and the report couldn't be sent`, rx.error, Hx)
      }))
    }
    const Sx = [3e4, 12e4, 3e5];
    class Dx {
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
        const Hx = cx(xx),
          Ox = await async function(xx, Hx) {
            let Ox;
            try {
              Ox = await xx()
            } catch (rx) {
              return {
                stage: "fetch",
                error: rx
              }
            }
            try {
              return Hx(Ox) ? null : {
                stage: "decode",
                error: null
              }
            } catch (rx) {
              return {
                stage: "decode",
                error: rx
              }
            }
          }((() => this.deps.fetch()), (Hx => {
            const Ox = xx.Nhx(Hx);
            return Ox && this.resolveSet(Hx), Ox
          }));
        if (null !== Ox) {
          if ("fetch" === Ox.stage) {
            this.loading = null;
            const Hx = Sx[this.retries++];
            void 0 !== Hx && this.deps.later((() => {
              this.provide(xx)
            }), Hx)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Ox, Hx))
        }
      }
    }
    let ox = null;

    function ix() {
      return ox ??= new Dx({
        fetch: async () => Jx(await (0, rx.B)(Xx(), {
          priority: "low"
        })),
        onFailed: (xx, Hx) => {
          tx("builtInAnimations", Xx(), xx, Hx)
        },
        later: (xx, Hx) => {
          setTimeout(xx, Hx)
        }
      }), ox
    }

    function Xx() {
      return Ox(54659)
    }
    var Ix = Ox(2671),
      jx = Ox(1373),
      Nx = Ox(385),
      Ax = Ox(381),
      fx = Ox(769),
      Tx = Ox(5956),
      ax = Ox(38455),
      Px = Ox(38488),
      zx = Ox(43541),
      Wx = (Ox(38567), Ox(38292)),
      Yx = Ox(38633),
      Fx = Ox(38642),
      ux = Ox(38648),
      dx = Ox(38466),
      Gx = Ox(43555),
      bx = Ox(43564),
      Mx = Ox(38447),
      Qx = Ox(43437),
      mx = Ox(43470),
      sx = Ox(38676),
      nx = Ox(43482),
      lx = Ox(43550),
      ex = Ox(38302),
      px = Ox(38236),
      Ex = Ox(2667),
      Rx = Ox(38296);
    const Ux = "[bloxd-previews]",
      qx = 0,
      Lx = 1,
      Vx = 2,
      wx = 3,
      Bx = 1,
      Zx = 2,
      gx = 3,
      Cx = 0,
      kx = 1,
      yx = 2;

    function vx(xx) {
      const Hx = xx,
        Ox = (0, ax.Q)(xx),
        rx = (0, ax.l)(xx);
      return null !== Ox && null !== rx && "function" === typeof Hx.Shx && "function" === typeof Hx.ihx && "function" === typeof Hx.jhx && "function" === typeof Hx.bq ? Hx : null
    }

    function xH() {
      return Ox(54665)
    }
    async function HH(xx, Hx, rx) {
      var Kx;
      let hx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === xx && (0, Mx.v)();
      const Jx = await (0, Mx.M)();
      if (null === Jx || (0, ax.m)(Jx) || (0, Mx.b)()) return;
      const tx = "webgpu" === Jx.backend;
      if (!tx && "lost" !== xx) return;
      const Sx = tx && (0, Ax.t)(Jx.adapter, null !== rx && void 0 !== rx ? rx : null, "lost" === xx, hx),
        Dx = null !== (Kx = "lost" === xx ? (0, Px.k)((0, Ix.T)() ? (0, ax.Q)((0, Ix.B)()) : null) : void 0) && void 0 !== Kx ? Kx : Hx,
        ox = tx ? (0, ax.eb)(xx, void 0, (0, Px.d)(Dx)) : (0, fx.q)() ? null : fx.g;
      if (null === ox) {
        (0, Mx.n)();
        try {
          await async function(xx, Hx, rx, Kx, hx) {
            let {
              restoreLost: Jx,
              adapterRemembered: tx
            } = hx;
            const Sx = (0, Ix.T)(),
              {
                flushCrashReports: Dx,
                reportRenderReload: ox
              } = await Promise.resolve().then((() => Ox(38528)));
            ox(xx.backend, Kx, cx(Sx ? (0, Ix.B)() : null), {
              from: "home",
              cause: Hx,
              restoreLost: Jx,
              adapterRemembered: tx,
              ...OH(xx, Hx, rx)
            }), await Dx(mx.b)
          }(Jx, xx, Dx, null !== rx && void 0 !== rx ? rx : "start_failed" === xx ? 0 : 1, {
            restoreLost: hx,
            adapterRemembered: Sx
          })
        } catch (Xx) {
          console.warn(`${Ux} ${Jx.backend} failed at home (${xx}), and its report couldn't be sent`, Xx)
        }(0, mx.e)()
      } else {
        var ix;
        const Hx = OH(Jx, xx, Dx),
          rx = `${tx?"WebGPU":"WebGL"} failed at home (${xx}${void 0===Hx.error?"":`: ${Hx.error instanceof Error?Hx.error.message:(0,px.h)(Hx.error)}`}) and ${ox}`;
        console.warn(`${Ux} ${rx}: the previews stop`, null !== (ix = Hx.error) && void 0 !== ix ? ix : ""), (0, Mx.o)({
          why: rx,
          webgpu: tx
        });
        try {
          const {
            countRenderLost: rx
          } = await Promise.resolve().then((() => Ox(38528)));
          rx(xx, Hx.error, Hx.context)
        } catch (jx) {
          console.warn(`${Ux} ${Jx.backend} failed at home (${xx}), and its count couldn't be sent`, jx)
        }
      }
    }

    function OH(xx, Hx, Ox) {
      let {
        adapter: rx
      } = xx;
      return {
        error: Ox,
        context: {
          adapter: rx,
          boundAtMs: "start_failed" === Hx ? null : (0, Mx.J)(),
          indirectHangs: (0, Mx.z)(),
          restoresSkipped: (0, Mx.K)()
        }
      }
    }
    async function rH(xx) {
      if (!(0, Ix.T)()) {
        await (null === xx || void 0 === xx ? void 0 : xx("renderer pick", {
          longStep: !0
        }));
        const Hx = await (0, Mx.M)();
        if (null === Hx || (0, ax.m)(Hx)) return null;
        const Ox = await Hx.load();
        if (await (null === xx || void 0 === xx ? void 0 : xx("renderer instantiation", {
            longStep: !0
          })), await (0, Qx.e)(Ox), !(0, Ix.T)()) return null
      }
      return vx((0, Ix.B)())
    }
    class KH {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.page = xx, this.host = Hx, this.id = Ox, this.canvas = rx, this.size = Kx, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.settled = [];
        const cx = {
            ...hx.images,
            glbUrl: xx => {
              var Hx;
              return null !== (Hx = this.models.drawnUrl(xx)) && void 0 !== Hx ? Hx : hx.images.glbUrl(xx)
            }
          },
          Jx = Hx => xx.modelFile(Hx);
        this.images = new zx.f(cx, (xx => {
          console.warn(`${Ux} image ${xx.key.kind}:${xx.key.index}:${xx.key.word} failed`, xx.error)
        }), {
          fetchFile: Jx,
          fetchImage: Hx => xx.imageFile(Hx)
        }), xx.startModels(), this.models = new Yx.e(hx.files, ((Hx, Ox) => xx.buildModel(Hx, Ox)), (xx => {
          console.warn(`${Ux} model file ${xx.file} (${xx.url}) failed`, xx.error)
        }), {
          fetchFile: Jx,
          onWritten: (xx, Hx) => {
            this.images.glbWritten(xx, Hx)
          },
          onTaken: (xx, Hx) => {
            this.images.glbTaken(xx, Hx)
          }
        }), this.write = (xx, Hx, Ox) => {
          if (this.closed) return !0;
          if (xx === Yx.c) {
            const xx = new DataView(Ox.buffer, Ox.byteOffset, ux.d),
              rx = xx.getUint32(0, !0),
              Kx = xx.getUint32(ux.e, !0),
              hx = this.page.hostCall(yx, (() => this.host.vcx(this.id, rx, Hx, Ox.subarray(ux.d))));
            return this.outcomes.push([Kx, hx]), !0
          }
          return xx === zx.c && (this.page.hostCall(void 0, (() => {
            this.host.HJx(this.id, Ox)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      resize(xx, Hx, Ox, rx) {
        if (this.closed) return;
        const [Kx, hx] = (0, Rx.i)(xx, Hx, this.page.dpr(), Ox, rx);
        Kx === this.size[0] && hx === this.size[1] || (this.size = [Kx, hx], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Kx, hx)
        })))
      }
      setMob(xx, Hx, Ox, rx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JJx(this.id, xx, Hx, Ox, rx))))
      }
      setPet(xx, Hx, Ox, rx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.DJx(this.id, xx, Hx, Ox, rx))))
      }
      setPlayer(xx, Hx, Ox) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.KJx(this.id, xx, Hx, Ox))))
      }
      setCompanions(xx) {
        var Hx;
        let {
          pet: Ox,
          aura: rx
        } = xx;
        if (this.closed) return;
        const Kx = null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.model) && void 0 !== Hx ? Hx : -1,
          hx = new Float64Array(Ox ? [Ox.scale, ...Ox.offset, Ox.yawOffset, Ox.bobAmplitude, Ox.bobHz] : []),
          cx = new Float64Array(rx ? [...rx.offset, ...rx.half] : []);
        this.page.hostCall(void 0, (() => {
          var xx, Hx;
          this.host.rJx(this.id, Kx, hx, null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.flyClip) && void 0 !== xx ? xx : "", null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.opts) && void 0 !== Hx ? Hx : "", cx)
        }))
      }
      setNametag(xx, Hx, Ox) {
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.tJx(this.id, xx, Hx, Ox)
        }))
      }
      setFigure(xx, Hx, Ox, rx) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.hJx(this.id, xx, Hx, Ox, rx))))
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
          alpha: Hx,
          beta: Ox,
          radius: rx
        } = xx;
        this.closed || this.page.hostCall(void 0, (() => {
          this.host.SJx(this.id, Hx, Ox, rx)
        }))
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.quiet = 0, new Promise((xx => {
          this.settled.push(xx)
        })))
      }
      packChanged() {
        this.quiet = 0, this.models.refresh(), (0, Gx.j)(this.images)
      }
      feed() {
        this.models.drain(this.write);
        for (const [xx, Hx] of this.outcomes) {
          const Ox = Hx === Cx ? [] : [Hx === kx ? xx : (xx | Yx.d) >>> 0];
          this.models.taken(xx, Ox)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(xx) {
        let Hx = !1;
        if (xx) {
          const xx = this.host.XJx(this.id);
          for (const Hx of xx) this.models.request(Hx);
          const Ox = this.host.iJx(this.id);
          Ox.length > 0 && this.images.onEvent(Ox), Hx = xx.length > 0 || Ox.length > 0
        }
        const Ox = this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered,
          rx = Hx || Ox > 0 || this.images.waiting > 0 || this.images.inFlight > 0;
        this.quiet = rx ? 0 : this.quiet + 1, this.quiet >= 3 && this.resolveSettled()
      }
      close() {
        this.closed || (this.closed = !0, this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.resolveSettled()
      }
      dispose(xx) {
        this.page.hostCall(void 0, (() => {
          const Hx = this.host.close(this.id);
          Hx.length > 0 && this.images.onEvent(Hx), this.page.isTrapped || xx.jhx(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const xx = this.settled;
        this.settled = [];
        for (const Hx of xx) Hx()
      }
    }
    class hH {
      constructor(xx) {
        this.deps = xx, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.nextId = 1, this.frameId = null, this.stopped = !1, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: xx => {
            this.modelsFailed(xx)
          },
          onWorkerLost: xx => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Ux} a model worker was lost: ${xx}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.eI = {
          setShaderPack: (xx, Hx, Ox, rx, Kx) => (this.shaderPackArgs = [xx, Hx, Ox, rx, Kx], this.handOverShaderPack(), !0)
        }, this.frame = xx => {
          this.frameId = null;
          const Hx = this.host;
          if (null !== Hx && 0 !== this.previews.size && !this.settleIfTrapped() && !this.stopped)
            if (this.deps.frameDue(xx)) try {
              this.drawFrame(Hx, xx)
            } catch (Ox) {
              if (!this.stopIfTrapped(Ox) && (this.stop(), (0, ax.q)(Ox))) return void this.deps.onRenderFailed("frames_refused", Ox);
              console.warn(`${Ux} the previews stopped: their frame threw`, Ox)
            } else this.startFrames()
        }, xx.pack.onChange((() => {
          this.packChanged()
        })), xx.game.onGameChange((() => {
          this.tellInGame()
        }))
      }
      packChanged() {
        if (!this.stopped)
          for (const xx of this.previews.values()) xx.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.host) || void 0 === Hx ? void 0 : Hx.attached()) && void 0 !== xx && xx
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((xx, Hx) => xx + Hx), 0) / this.costs.length
      }
      async bindSession(xx, Hx, Ox) {
        const rx = this.binding,
          Kx = this.sessionEnds;
        try {
          const hx = this.hostOf(xx);
          if (!hx.xJx()) {
            const Hx = (0, nx.f)().sampleCount,
              cx = await Ox(Hx);
            if (this.sessionEnds !== Kx) return this.keepRendererOfEndedSession(xx, hx, cx, Hx, rx), Hx;
            if (!hx.mcx(cx)) throw new Error("the page has a renderer already");
            (0, Mx.s)(performance.now()), this.samples = Hx, (0, lx.g)((0, ax.l)(xx))
          }
          if (!hx.attach(Hx)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === rx && this.endBinding()
        }
      }
      keepRendererOfEndedSession(xx, Hx, Ox, rx, Kx) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Kx) try {
          Ox.free()
        } catch (hx) {
          console.warn(`${Ux} an ended session's renderer didn't free`, hx)
        } else Hx.mcx(Ox) && ((0, Mx.s)(performance.now()), this.samples = rx, (0, lx.g)(this.registryOf(xx)))
      }
      async beginSession() {
        var xx;
        let Hx = () => {};
        const Ox = new Promise((xx => {
          Hx = xx
        }));
        this.binding = {
          done: Ox,
          release: Hx
        }, await (null === (xx = this.opening) || void 0 === xx ? void 0 : xx.catch((() => null)));
        const rx = this.pageCanvas;
        return this.pageCanvas = null, rx
      }
      endSession(xx) {
        var Hx, Ox;
        if (this.sessionEnds++, this.lastEndReturned = xx, this.endBinding(), xx) {
          try {
            var rx;
            null === (rx = this.host) || void 0 === rx || rx.detach()
          } catch (Kx) {
            return void console.warn(`${Ux} the session's core kept the page's renderer`, Kx)
          }!0 === (null === (Hx = this.host) || void 0 === Hx ? void 0 : Hx.attached()) && console.warn(`${Ux} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Ox = this.host) || void 0 === Ox ? void 0 : Ox.xJx()) && (0, lx.g)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var xx;
        null === (xx = this.binding) || void 0 === xx || xx.release(), this.binding = null
      }
      async openPreview(xx, Hx, Ox, rx) {
        const Kx = await this.renderingHost(),
          hx = this.module;
        if (null === Kx || null === hx) throw new Error("this page can't draw previews: it has no renderer build");
        if (this.animations ??= this.loadAnimations(Kx), this.deps.pack.wanted(), this.isStopped) throw new Error("the previews stopped");
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(hx)
        }));
        const cx = this.nextId++,
          Jx = this.deps.createCanvas(),
          [tx, Sx] = (0, Rx.i)(Hx, Ox, this.deps.dpr(), rx);
        Jx.width = tx, Jx.height = Sx;
        if (!this.guarded((() => (hx.ihx(cx, Jx), Kx.open(cx, tx, Sx, xx))))) throw this.hostCall(void 0, (() => {
          hx.jhx(cx)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Dx = new KH(this, Kx, cx, Jx, [tx, Sx], this.deps);
        return this.previews.set(cx, Dx), this.startFrames(), Dx
      }
      prefetch(xx) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(xx) : Promise.resolve(this.module)).then((async Hx => {
          null !== Hx && (await (null === xx || void 0 === xx ? void 0 : xx("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(xx) {
        return this.prefetchedOr(xx, this.deps.fetchModel)
      }
      imageFile(xx) {
        return this.prefetchedOr(xx, rx.B)
      }
      prefetchedOr(xx, Hx) {
        const Ox = this.prefetchedFiles.get(xx);
        return void 0 === Ox ? Hx(xx) : Ox.catch((() => Hx(xx)))
      }
      async prefetchPlayerFiles() {
        const xx = this.deps.playerFile().then((xx => this.deps.files.url(xx))),
          Hx = await Promise.all([xx, this.deps.images.lifeformAtlasUrl(Gx.e)]).catch((() => null));
        if (null === Hx) return;
        const [Ox, rx] = Hx, Kx = (xx, Hx) => {
          if (null === xx) return;
          const Ox = Hx(xx);
          this.prefetchedFiles.set(xx, Ox), Ox.catch((() => {
            this.prefetchedFiles.delete(xx)
          }))
        };
        Kx(Ox, (xx => this.modelFile(xx))), Kx(rx, (xx => this.imageFile(xx)))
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
      buildModel(xx, Hx) {
        return this.startModels(), this.models.then((Ox => Ox(xx, Hx))).then((xx => this.unavailable ? new Promise((() => {})) : xx))
      }
      restartModelsIfFailed() {
        this.unavailable && !this.modelsRestarted && 0 === this.previews.size && (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(xx) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Ux} the model workers didn't start: models won't draw in the previews`, xx))
      }
      called(xx) {
        return 0 !== xx && this.logError(xx, 0), xx
      }
      closePreview(xx) {
        this.previews.delete(xx.id), null !== this.module && xx.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(xx) {
        if (null !== this.module && this.module !== xx) throw new Error("a second renderer module on one page");
        return this.module = xx, null === this.host && (this.host = this.guarded((() => new xx.Shx)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: xx
        } = this;
        null !== xx && this.outsideCall("the game's start or end", (() => {
          xx.cJx(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: xx,
          shaderPackArgs: Hx
        } = this;
        null !== xx && null !== Hx && this.outsideCall("the shader pack's hand-over", (() => {
          xx.lcx(...Hx) || console.warn(`${Ux} the host refused the shader pack: previews draw without it at home`)
        }))
      }
      outsideCall(xx, Hx) {
        try {
          this.hostCall(void 0, Hx)
        } catch (Ox) {
          this.stop(), console.warn(`${Ux} the previews stopped: ${xx} threw`, Ox)
        }
      }
      async loadAnimations(xx) {
        const Hx = cx(null),
          Ox = this.module;
        try {
          Hx.wasm = null === Ox ? Hx.wasm : this.hostCall(Hx.wasm, (() => Ox.ii()))
        } catch {}
        let rx, Kx;
        try {
          rx = await this.fetchAnimationTable()
        } catch (hx) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: hx
          }, Hx)
        }
        if (!this.settleIfTrapped()) {
          try {
            Kx = xx.OJx(rx)
          } catch (hx) {
            if (this.stopIfTrapped(hx)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: hx
            }, Hx)
          }
          Kx || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Hx)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return null;
        const xx = this.host;
        return null !== xx && this.guarded((() => xx.xJx())) ? xx : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var xx;
        const Hx = null !== (xx = this.module) && void 0 !== xx ? xx : await this.loadModule();
        if (null === Hx) return null;
        const Ox = this.hostOf(Hx),
          rx = () => this.guarded((() => Ox.xJx()));
        if (rx()) return Ox;
        if (null !== (0, Mx.I)() || (0, Mx.b)()) return null;
        const Kx = this.deps.createCanvas();
        Kx.width = 1, Kx.height = 1;
        const hx = await this.deps.openExtras();
        if (this.settleIfTrapped()) return null;
        const cx = (0, nx.f)().sampleCount;
        let Jx;
        try {
          Jx = await (0, ax.x)(Hx, "previewRenderer", Kx, cx, ex.g, hx)
        } catch (tx) {
          throw tx instanceof dx.b ? this.stopForTrap(tx) : (0, ax.u)(tx) && await this.deps.onRenderFailed("start_failed", tx), tx
        }
        return this.guarded((() => Ox.mcx(Jx))) ? ((0, Mx.s)(performance.now()), this.samples = cx, this.pageCanvas = Kx, (0, lx.g)(this.registryOf(Hx)), Ox) : rx() ? Ox : null
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(xx, Hx) {
        for (const cx of this.previews.values()) cx.feed();
        if (this.stopped) return;
        this.module.bq(this.deps.heldLow());
        const Ox = this.deps.now(),
          rx = xx.frame(Hx);
        this.costs.push(this.deps.now() - Ox), this.costs.length > 120 && this.costs.shift();
        const Kx = 0 !== (256 & rx),
          hx = 255 & rx;
        for (const cx of this.previews.values()) {
          if (this.stopped) return;
          cx.collect(Kx)
        }
        if (!this.stopped) {
          if (0 !== (512 & rx) && this.deps.onDrew(), Kx) {
            const Hx = xx.oJx();
            for (let xx = 0; xx + 1 < Hx.length; xx += 2) Hx[xx] === Tx.D.RenderDeviceLost && this.deps.onDeviceLost(), this.logError(Hx[xx], Hx[xx + 1])
          }
          if (hx !== Bx) {
            if (hx === Zx) return this.stop(), void this.deps.onFatal(xx.Ccx(), xx.kcx());
            if (hx === gx) return this.stop(), void console.warn(`${Ux} the previews stopped: the page's renderer went with its session`);
            (0, Nx.d)(Hx), this.startFrames()
          } else {
            const Hx = xx.ycx();
            this.stop();
            const Ox = Hx[2] === Tx.Ic.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            this.deps.onRenderFailed(Ox, void 0, Hx[1], Hx[2] === Tx.Ic.RESTORE_LOST)
          }
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Mx.b)() && null === (0, Mx.I)()
      }
      get isTrapped() {
        return null !== this.module && ((0, dx.e)(this.module) || "failed" === (0, Ix.z)())
      }
      hostCall(xx, Hx) {
        if (this.settleIfTrapped()) return xx;
        try {
          return Hx()
        } catch (Ox) {
          if (this.stopIfTrapped(Ox)) return xx;
          throw Ox
        }
      }
      guarded(xx) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return xx()
        } catch (Hx) {
          throw this.stopIfTrapped(Hx), Hx
        }
      }
      registryOf(xx) {
        return {
          ohx: (Hx, Ox) => {
            this.hostCall(void 0, (() => {
              xx.ohx(Hx, Ox)
            }))
          },
          Ihx: Hx => {
            this.hostCall(void 0, (() => {
              xx.Ihx(Hx)
            }))
          },
          ...void 0 === xx.Xhx ? {} : {
            Xhx: (Hx, Ox) => {
              this.hostCall(void 0, (() => {
                var rx;
                null === (rx = xx.Xhx) || void 0 === rx || rx.call(xx, Hx, Ox)
              }))
            }
          },
          ...void 0 === xx.Dhx ? {} : {
            Dhx: Hx => {
              this.hostCall(void 0, (() => {
                var Ox;
                null === (Ox = xx.Dhx) || void 0 === Ox || Ox.call(xx, Hx)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(), (0, lx.g)(null)), !0)
      }
      stopIfTrapped(xx) {
        return !(null === this.module || !(0, dx.g)(this.module, xx)) && (this.stopForTrap(xx), !0)
      }
      stopForTrap(xx) {
        this.stop(), (0, lx.g)(null), (0, Ex.f)("previews", xx)
      }
      stop() {
        this.stopped = !0;
        for (const xx of this.previews.values()) xx.abandon()
      }
      logError(xx, Hx) {
        const Ox = `${xx}:${Hx}`;
        this.loggedErrors.has(Ox) || (this.loggedErrors.add(Ox), console.warn(`${Ux} error ${xx} (detail ${Hx})`))
      }
    }
    let cH = null;

    function JH() {
      return cH ??= new hH(function() {
        const xx = (0, Fx.l)(jx.clientSideServerUrls.staticUrl, {
          packUrl: xx => {
            var Hx, Ox;
            return null !== (Hx = null === (Ox = Gx.g.current) || void 0 === Ox ? void 0 : Ox.modelUrl(xx)) && void 0 !== Hx ? Hx : null
          }
        });
        return {
          loadModule: rH,
          startModels: async xx => {
            const {
              pageModelPool: Hx
            } = await Ox.e(52).then((() => Ox(56046))), {
              pool: rx
            } = Hx(xx);
            return (xx, Hx) => rx.build(xx, Hx)
          },
          fetchAnimations: async () => Jx(await (0, rx.B)(xH())),
          playerFile: async () => (await (0, Fx.k)()).PLAYER_FILE,
          onAnimationsFailed: (xx, Hx) => {
            tx("previewAnimations", xH(), xx, Hx)
          },
          provideBuiltInAnimationPack: xx => {
            ix().provide(xx)
          },
          openExtras: Mx.B,
          files: xx,
          images: (0, Gx.m)((0, zx.m)(xx.url), (() => Gx.g.current)),
          pack: Gx.g,
          game: bx.b,
          fetchModel: xx => (0, Fx.g)(xx),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: xx => requestAnimationFrame(xx),
          cancelFrame: xx => {
            cancelAnimationFrame(xx)
          },
          onRenderFailed: HH,
          onFatal: (xx, Hx) => {
            console.error(`${Ux} the previews stopped: renderer error ${xx} (detail ${Hx})`)
          },
          onDeviceLost: () => {
            (0, Mx.F)() === sx.c.webgpu && ((0, Px.h)((0, Ix.T)() ? (0, ax.Q)((0, Ix.B)()) : null), Ax.L.lost())
          },
          onDrew: () => {
            Ax.L.drew(), (0, Wx.m)()
          },
          frameDue: Wx.r,
          heldLow: Wx.p
        }
      }()), cH
    }
    var tH = Ox(722),
      SH = Ox(41021),
      DH = Ox(4787);
    const oH = {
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
    var iH = Ox(41538),
      XH = Ox(41511),
      IH = Ox(44509);
    class jH {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(xx, Hx) {
        const Ox = void 0 === xx ? null : (0, XH.h)(xx),
          rx = void 0 === Hx ? null : (0, XH.f)(Hx);
        return Ox === this.pet && rx === this.aura || (this.pet = Ox, this.aura = rx, this.companions = {
          pet: Ox && NH(Ox),
          aura: rx && AH(rx)
        }), this.companions
      }
    }

    function NH(xx) {
      var Hx;
      const Ox = IH.COSMETIC_MODEL_KEYS.get(xx.model);
      if (void 0 === Ox) return console.warn(`[bloxd-previews] pet model ${xx.model} isn't a Player attachment model`), null;
      const {
        scale: rx,
        followOffset: Kx,
        yawOffset: hx,
        bobAmplitude: cx,
        bobHz: Jx,
        clips: tx
      } = xx;
      return {
        model: Ox,
        scale: rx,
        offset: Kx,
        yawOffset: hx,
        bobAmplitude: cx,
        bobHz: Jx,
        flyClip: null !== (Hx = null === tx || void 0 === tx ? void 0 : tx.fly) && void 0 !== Hx ? Hx : null
      }
    }

    function AH(xx) {
      const {
        opts: Hx,
        half: Ox
      } = (0, iH.d)(xx);
      return {
        opts: JSON.stringify(Hx),
        offset: xx.offset,
        half: Ox
      }
    }
    var fH = Ox(36025),
      TH = Ox(38395),
      aH = Ox(43782);
    const PH = "[bloxd-previews]",
      zH = new Uint32Array(5);

    function WH(xx) {
      return tH.p.indexOf(xx)
    }
    const YH = new WeakSet;

    function FH(xx) {
      const Hx = (0, SH.c)(xx),
        Ox = null === Hx ? -1 : uH(Hx);
      return -1 !== Ox ? Ox : (YH.has(xx) || (YH.add(xx), console.warn(`${PH} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function uH(xx) {
      var Hx;
      return null !== (Hx = oH[xx]) && void 0 !== Hx ? Hx : -1
    }

    function dH(xx, Hx) {
      const {
        canvas: Ox
      } = Hx;
      Ox.style.width = "100%", Ox.style.height = "100%", Ox.style.display = "block", xx.appendChild(Ox)
    }

    function GH(xx) {
      const Hx = xx.getBoundingClientRect();
      return [Hx.width, Hx.height]
    }
    class bH {
      constructor(xx, Hx) {
        this.preview = xx, this.showView = Hx
      }
      show(xx) {
        this.showView(this.preview, xx)
      }
      resize(xx, Hx) {
        this.preview.resize(xx, Hx)
      }
      close() {
        this.preview.close()
      }
    }
    class MH {
      constructor(xx) {
        this.preview = xx, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.tunings = new jH, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, fH.e)(xx), this.dev = {
          canvas: () => xx.canvas,
          captureFrame: Hx => (0, aH.b)((() => xx.isClosed ? null : xx.canvas), Wx.e, Hx),
          isolateHead: () => {
            console.warn(`${PH} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${PH} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${PH} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = xx.untilSettled().then((() => {
          if (xx.isStopped) throw new Error(`${PH} the previews stopped before the character drew`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(xx, Hx) {
        this.cosmetics[xx] = Hx, this.apply()
      }
      setNametag(xx) {
        var Hx;
        if (this.nametag = xx, null === (Hx = this.stopRasteringNametag) || void 0 === Hx || Hx.call(this), this.stopRasteringNametag = null, null === xx || void 0 === xx || !xx.name) return void this.preview.setNametag("", "null", "null");
        const Ox = () => {
          this.preview.setNametag(xx.name, JSON.stringify(xx.nameColour), JSON.stringify(xx.ranks))
        };
        TH.n.untilLoadedFor(xx.name).then((() => {
          this.nametag !== xx || this.preview.isClosed || (Ox(), this.stopRasteringNametag = (0, TH.j)(Ox))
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
          yaw: Hx,
          pitch: Ox,
          radius: rx
        } = xx;
        const Kx = this.preview.orbit;
        null !== Kx && this.preview.setOrbit({
          alpha: Hx,
          beta: Ox,
          radius: null !== rx && void 0 !== rx ? rx : Kx.radius
        })
      }
      resetCamera() {}
      resize(xx, Hx, Ox) {
        this.preview.resize(xx, Hx, void 0, Ox)
      }
      close() {
        var xx;
        null === (xx = this.stopRasteringNametag) || void 0 === xx || xx.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var xx;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), zH, null === (xx = this.emote) ? -1 : uH(xx));
        const Hx = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Hx !== this.companions && (this.companions = Hx, this.preview.setCompanions(Hx))
      }
    }

    function QH(xx, Hx) {
      let {
        mobType: Ox,
        variation: rx,
        animation: Kx
      } = Hx;
      xx.setMob(WH(Ox), null !== rx && void 0 !== rx ? rx : "", 1, FH(Kx))
    }

    function mH(xx, Hx) {
      let {
        mobType: Ox,
        variation: rx,
        metaInfo: Kx,
        tamed: hx
      } = Hx;
      xx.setPet(WH(Ox), rx, Kx, hx)
    }
    const sH = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class nH {
      constructor(xx, Hx, Ox, rx) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, xx(Ox.width, rx[1], rx).then((xx => {
          if (this.closed) return void xx.close();
          const {
            style: Ox
          } = xx.canvas;
          Ox.position = "absolute", Ox.top = "0", Ox.visibility = "hidden", dH(Hx, xx), this.preview = xx, this.apply()
        })).catch((xx => {
          console.error(`${PH} couldn't open a lineup figure`, xx)
        }))
      }
      update(xx, Hx, Ox, rx, Kx) {
        this.figure = xx, this.shown = Hx, this.order = Ox, this.span = rx, this.lineup = Kx, this.apply()
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.preview) || void 0 === xx || xx.close(), this.preview = null
      }
      apply() {
        var xx;
        const {
          preview: Hx,
          figure: Ox,
          lineup: rx
        } = this;
        if (null === Hx || null === Ox) return;
        if (this.given !== Ox) {
          var Kx;
          this.given = Ox, this.loaded = !1;
          const xx = null === Ox.jF ? 0 : null !== (Kx = (0, DH.e)(Ox.jF)) && void 0 !== Kx ? Kx : 0;
          Hx.setFigure(function(xx) {
            return JSON.stringify(Object.fromEntries(xx.cosmetics))
          }(Ox), xx, FH(Ox.animation), Ox.size), Hx.untilSettled().then((() => {
            this.given === Ox && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: hx,
          width: cx
        } = this.span;
        Hx.resize(cx, rx[1], rx);
        const {
          style: Jx
        } = Hx.canvas;
        Jx.top = -(null !== (xx = Ox.lift) && void 0 !== xx ? xx : 0) * rx[1] + "px", Jx.left = `${hx}px`, Jx.width = `${cx}px`, Jx.zIndex = this.order, Jx.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class lH {
      constructor(xx, Hx) {
        this.open = Hx, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = GH(xx), this.layer = document.createElement("div");
        const {
          style: Ox
        } = this.layer;
        Ox.position = "relative", Ox.isolation = "isolate", Ox.overflow = "hidden", Ox.width = "100%", Ox.height = "100%", Ox.pointerEvents = "none", xx.appendChild(this.layer)
      }
      show(xx) {
        this.view = xx, this.place()
      }
      resize(xx, Hx) {
        this.size = [xx, Hx], this.place()
      }
      close() {
        for (const xx of this.figures) xx.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: xx,
          shown: Hx
        } = this.view;
        for (const rx of this.figures.splice(xx.length)) rx.close();
        const {
          size: Ox
        } = this;
        xx.forEach(((rx, Kx) => {
          var hx;
          const cx = function(xx, Hx, Ox, rx) {
            let [Kx, hx] = rx;
            const cx = (xx + .5) * Kx / Hx,
              Jx = Math.min(Math.max(Kx / Hx, 2 * Ox * hx), 2 * Math.max(cx, Kx - cx));
            return {
              left: cx - Jx / 2,
              width: Jx
            }
          }(Kx, xx.length, function(xx) {
            let {
              animation: Hx,
              size: Ox
            } = xx;
            const {
              aimed: rx,
              ready: Kx
            } = sH;
            return (FH(Hx) === oH.gunAimed ? rx : Kx) * Ox
          }(rx), Ox);
          this.figures[Kx] ??= new nH(this.open, this.layer, cx, Ox), this.figures[Kx].update(rx, null !== (hx = Hx[Kx]) && void 0 !== hx && hx, function(xx, Hx) {
            return String(Math.round(1e3 * xx) + Hx)
          }(rx.size, Kx), cx, Ox)
        }))
      }
    }
    const eH = {
      player: Lx,
      store: Vx,
      showcase: wx
    };
    class pH {
      constructor(xx) {
        this.page = xx
      }
      async openMob(xx) {
        return new bH(await this.open(xx, qx), QH)
      }
      async openPet(xx) {
        return new bH(await this.open(xx, qx), mH)
      }
      openMobLineup(xx) {
        return new lH(xx, ((xx, Hx, Ox) => this.page.openPreview(qx, xx, Hx, Ox)))
      }
      async openCharacter(xx, Hx) {
        return new MH(await this.open(xx, eH[Hx]))
      }
      async open(xx, Hx) {
        const [Ox, rx] = GH(xx), Kx = await this.page.openPreview(Hx, Ox, rx);
        return dH(xx, Kx), Kx
      }
    }
  },
  54659: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/builtInAnimations.anim.a799d4fc90a954add3d0.gz"
  },
  54665: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/previewAnimations.dat.a9c06de838594e8096c6.gz"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);