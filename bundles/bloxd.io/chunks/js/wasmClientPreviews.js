export const id = 82;
export const ids = [82];
export const modules = {
  44564: (pp, op, gp) => {
    function Zp(pp) {
      return void 0 === pp ? void 0 : [pp[0], pp[1], pp[2]]
    }

    function Tp(pp) {
      const op = pp.particles;
      return {
        opts: {
          texture: op.texture,
          capacity: op.capacity,
          minLifeTime: op.minLifeTime,
          maxLifeTime: op.maxLifeTime,
          minSize: op.minSize,
          maxSize: op.maxSize,
          minEmitPower: op.minEmitPower,
          maxEmitPower: op.maxEmitPower,
          emitRate: op.emitRate,
          gravity: Zp(op.gravity),
          dir1: Zp(op.dir1),
          dir2: Zp(op.dir2),
          colorGradients: op.colorGradients,
          blendMode: op.blendMode
        },
        half: [op.width / 2, op.height / 2, op.depth / 2]
      }
    }
    gp.d(op, {
      c: () => Tp
    })
  },
  43706: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      g: () => Dp
    });
    var Zp = gp(133);
    const Tp = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let zp = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Op = Tp;
    new Map, new Map, new Map;

    function Dp(pp) {
      var op;
      return null !== (op = (0, Zp.b)(zp, pp)) && void 0 !== op ? op : null
    }

    function ap(pp) {
      var op;
      return null !== (op = (0, Zp.b)(Op, pp)) && void 0 !== op ? op : null
    }
  },
  41189: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp, op) {
      return Zp.set(pp, op), pp
    }

    function zp(pp) {
      var op;
      return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
    }
  },
  44569: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      return new Promise((Zp => {
        const Tp = setTimeout((() => {
            zp(), Zp(null)
          }), gp),
          zp = op((() => {
            clearTimeout(Tp);
            const op = pp();
            Zp(null === op ? null : function(pp) {
              if (0 === pp.width || 0 === pp.height) return null;
              const op = document.createElement("canvas");
              op.width = pp.width, op.height = pp.height;
              const gp = op.getContext("2d");
              return gp ? (gp.drawImage(pp, 0, 0), op) : null
            }(op))
          }))
      }))
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  40606: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => zp
    });
    const Zp = 4e5,
      Tp = 2;

    function zp(pp, op, gp) {
      let [zp, Op] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [pp, op], Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp, ap = Math.min(Number.isFinite(gp) && gp > 0 ? gp : 1, Tp);
      const Bp = Math.max(0, zp, pp) * Math.max(0, Op, op) * ap * ap;
      return Bp > Dp && (ap *= Math.sqrt(Dp / Bp)), [Math.max(1, Math.floor(Math.max(0, pp) * ap)), Math.max(1, Math.floor(Math.max(0, op) * ap))]
    }
  },
  54578: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      WasmPreviewHost: () => Qo,
      pageBuiltInAnimationPack: () => bp,
      pagePreviews: () => bo,
      previewModule: () => go
    });
    var Zp = gp(3341),
      Tp = gp(784);
    const zp = "[bloxd-wasm-client]";

    function Op(pp) {
      const op = {
        wasm: "unknown",
        client: String(Tp.e)
      };
      try {
        var gp;
        op.wasm = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.lb()) && void 0 !== gp ? gp : op.wasm
      } catch {}
      return op
    }
    async function Dp(pp) {
      if (pp.length < 2 || 31 !== pp[0] || 139 !== pp[1]) return pp;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: op
        } = await Promise.resolve().then((() => gp(5683)));
        return op(pp)
      }
      const op = new Blob([pp]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(op).arrayBuffer())
    }

    function ap(pp, op, Zp, Tp) {
      Promise.resolve().then((() => gp(40864))).then((gp => {
        let {
          reportDataLoadFailure: zp
        } = gp;
        zp(pp, op, Zp, Tp)
      }), (op => {
        console.warn(`${zp} ${pp} didn't load, and the report couldn't be sent`, Zp.error, op)
      }))
    }
    const Bp = [3e4, 12e4, 3e5];
    class Ip {
      constructor(pp) {
        this.deps = pp, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((pp => {
          this.resolveSet = pp
        }))
      }
      provide(pp) {
        return this.loading ??= this.load(pp), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(pp) {
        if (null !== this.setBytes) {
          if (pp.T_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const op = this.instance,
          gp = Op(pp),
          Zp = await async function(pp, op) {
            let gp;
            try {
              gp = await pp()
            } catch (Zp) {
              return {
                stage: "fetch",
                error: Zp
              }
            }
            try {
              return op(gp) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Zp) {
              return {
                stage: "decode",
                error: Zp
              }
            }
          }((() => this.deps.fetch()), (gp => {
            if (op !== this.instance) return this.setBytes = gp, !0;
            const Zp = pp.T_(gp);
            return Zp && (this.setBytes = gp, this.resolveSet(gp)), Zp
          }));
        if (null !== Zp && op === this.instance) {
          if ("fetch" === Zp.stage) {
            this.loading = null;
            const gp = Bp[this.retries++];
            void 0 !== gp && this.deps.later((() => {
              op === this.instance && this.provide(pp)
            }), gp)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Zp, gp))
        }
      }
    }
    let lp = null;

    function bp() {
      return lp ??= new Ip({
        fetch: async () => Dp(await (0, Zp.E)(jp(), {
          priority: "low"
        })),
        onFailed: (pp, op) => {
          ap("builtInAnimations", jp(), pp, op)
        },
        later: (pp, op) => {
          setTimeout(pp, op)
        }
      }), lp
    }

    function jp() {
      return gp(54584)
    }
    var qp = gp(3339),
      Cp = gp(1531),
      ip = gp(1068),
      Up = gp(1064),
      rp = gp(2453),
      dp = gp(7417),
      Vp = gp(40781),
      vp = gp(40828),
      Sp = gp(43120),
      Rp = (gp(40898), gp(40600)),
      Fp = gp(40969),
      Ap = gp(40980),
      yp = gp(40988),
      sp = gp(40797),
      Jp = gp(43176),
      Lp = gp(43180),
      kp = gp(40776),
      Mp = gp(43022),
      np = gp(43065),
      Xp = gp(41012),
      mp = gp(43072),
      Wp = gp(43132),
      cp = gp(40642),
      Gp = gp(40569),
      wp = gp(3332),
      Pp = gp(40606);
    const Hp = "[bloxd-previews]",
      Yp = "their module trapped elsewhere",
      xp = "it has no renderer build",
      Qp = 0,
      Ep = 1,
      hp = 2,
      tp = 3,
      ep = 1,
      fp = 2,
      Kp = 3,
      Np = 0,
      po = 1,
      oo = 2;

    function go(pp) {
      const op = pp,
        gp = (0, Vp.cb)(pp),
        Zp = (0, Vp.A)(pp);
      return null !== gp && null !== Zp && "function" === typeof op.W4 && "function" === typeof op.R7 && "function" === typeof op.o_ && "function" === typeof op.B_ ? op : null
    }

    function Zo() {
      return gp(54588)
    }
    async function To(pp, op, Zp) {
      var Tp;
      let zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === pp && (0, kp.I)();
      const Dp = await (0, kp.Z)();
      if (null === Dp || (0, Vp.C)(Dp) || (0, kp.g)()) return;
      const ap = "webgpu" === Dp.backend;
      if (!ap && "lost" !== pp) return;
      const Bp = ap && (0, Up.s)(Dp.adapter, null !== Zp && void 0 !== Zp ? Zp : null, "lost" === pp, zp),
        Ip = null !== (Tp = "lost" === pp ? (0, vp.l)((0, qp.N)() ? (0, Vp.cb)((0, qp.y)()) : null) : void 0) && void 0 !== Tp ? Tp : op,
        lp = ap ? (0, Vp.sb)(pp, void 0, (0, vp.c)(Ip)) : (0, rp.h)() ? null : rp.e;
      if (null === lp) {
        (0, kp.y)();
        try {
          await async function(pp, op, Zp, Tp, zp) {
            let {
              restoreLost: Dp,
              adapterRemembered: ap
            } = zp;
            const Bp = (0, qp.N)(),
              {
                flushCrashReports: Ip,
                reportRenderReload: lp
              } = await Promise.resolve().then((() => gp(40864)));
            lp(pp.backend, Tp, Op(Bp ? (0, qp.y)() : null), {
              from: "home",
              cause: op,
              restoreLost: Dp,
              adapterRemembered: ap,
              ...zo(pp, op, Zp)
            }), await Ip(np.e)
          }(Dp, pp, Ip, null !== Zp && void 0 !== Zp ? Zp : "start_failed" === pp ? 0 : 1, {
            restoreLost: zp,
            adapterRemembered: Bp
          })
        } catch (jp) {
          console.warn(`${Hp} ${Dp.backend} failed at home (${pp}), and its report couldn't be sent`, jp)
        }(0, np.j)()
      } else {
        var bp;
        const op = zo(Dp, pp, Ip),
          Zp = `${ap?"WebGPU":"WebGL"} failed at home (${pp}${void 0===op.error?"":`: ${op.error instanceof Error?op.error.message:(0,Gp.j)(op.error)}`}) and ${lp}`;
        console.warn(`${Hp} ${Zp}: the previews stop`, null !== (bp = op.error) && void 0 !== bp ? bp : ""), (0, kp.B)({
          why: Zp,
          webgpu: ap
        });
        try {
          const {
            countRenderLost: Zp
          } = await Promise.resolve().then((() => gp(40864)));
          Zp(pp, op.error, op.context)
        } catch (Cp) {
          console.warn(`${Hp} ${Dp.backend} failed at home (${pp}), and its count couldn't be sent`, Cp)
        }
      }
    }

    function zo(pp, op, gp) {
      let {
        adapter: Zp
      } = pp;
      return {
        error: gp,
        context: {
          adapter: Zp,
          boundAtMs: "start_failed" === op ? null : (0, kp.W)(),
          indirectHangs: (0, kp.L)(),
          restoresSkipped: (0, kp.Y)()
        }
      }
    }
    let Oo = xp;
    async function Do(pp) {
      if (!(0, qp.N)()) {
        await (null === pp || void 0 === pp ? void 0 : pp("renderer pick", {
          longStep: !0
        }));
        const op = await (0, kp.Z)();
        if (null === op) return Oo = xp, null;
        if ((0, Vp.C)(op)) return Oo = function(pp) {
          return (0, Vp.E)(pp) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${pp.missing.join(", ")}`
        }(op), null;
        const gp = await op.load();
        if (await (null === pp || void 0 === pp ? void 0 : pp("renderer instantiation", {
            longStep: !0
          })), await (0, Mp.b)(gp), !(0, qp.N)()) return Oo = `its ${op.backend} renderer build didn't load`, null
      }
      const op = go((0, qp.y)());
      return null === op && (Oo = "its module has no previews"), op
    }
    class ao {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.page = pp, this.host = op, this.id = gp, this.canvas = Zp, this.size = Tp, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownAt = null, this.drawScale = null;
        const Op = {
            ...zp.images,
            glbUrl: pp => {
              var op;
              return null !== (op = this.models.drawnUrl(pp)) && void 0 !== op ? op : zp.images.glbUrl(pp)
            }
          },
          Dp = op => pp.modelFile(op);
        this.images = new Sp.g(Op, (pp => {
          console.warn(`${Hp} image ${pp.key.kind}:${pp.key.index}:${pp.key.word} failed`, pp.error)
        }), {
          fetchFile: Dp,
          fetchImage: op => pp.imageFile(op)
        }), pp.startModels(), this.models = new Fp.h(zp.files, ((op, gp) => pp.buildModel(op, gp)), (pp => {
          console.warn(`${Hp} model file ${pp.file} (${pp.url}) failed`, pp.error)
        }), {
          fetchFile: Dp,
          onWritten: (pp, op) => {
            this.images.glbWritten(pp, op)
          },
          onTaken: (pp, op) => {
            this.images.glbTaken(pp, op)
          }
        }), this.write = (pp, op, gp) => {
          if (this.closed) return !0;
          if (pp === Fp.b) {
            const pp = new DataView(gp.buffer, gp.byteOffset, yp.c),
              Zp = pp.getUint32(0, !0),
              Tp = pp.getUint32(yp.e, !0),
              zp = this.page.hostCall(oo, (() => this.host.xpp(this.id, Zp, op, gp.subarray(yp.c))));
            return this.outcomes.push([Tp, zp]), !0
          }
          return pp === Sp.e && (this.page.hostCall(void 0, (() => {
            this.host.Epp(this.id, gp)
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
      resize(pp, op, gp, Zp) {
        if (this.closed) return;
        this.shownAt = [pp, op, gp, Zp];
        const Tp = this.drawScale,
          [zp, Op] = null === Tp ? (0, Pp.g)(pp, op, this.page.dpr(), gp, Zp) : [Math.max(1, Math.floor(pp * Tp)), Math.max(1, Math.floor(op * Tp))];
        zp === this.size[0] && Op === this.size[1] || (this.size = [zp, Op], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, zp, Op)
        })), this.changed())
      }
      drawAt(pp) {
        this.drawScale = pp, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(pp, op, gp, Zp) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Npp(this.id, pp, op, gp, Zp))))
      }
      setPet(pp, op, gp, Zp) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Zop(this.id, pp, op, gp, Zp))))
      }
      setPlayer(pp, op, gp) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.epp(this.id, pp, op, gp))))
      }
      setCompanions(pp) {
        var op;
        let {
          pet: gp,
          aura: Zp
        } = pp;
        if (this.closed) return;
        const Tp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.model) && void 0 !== op ? op : -1,
          zp = new Float64Array(gp ? [gp.scale, ...gp.offset, gp.yawOffset, gp.bobAmplitude, gp.bobHz] : []),
          Op = new Float64Array(Zp ? [...Zp.offset, ...Zp.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var pp, op;
          this.host.tpp(this.id, Tp, zp, null !== (pp = null === gp || void 0 === gp ? void 0 : gp.flyClip) && void 0 !== pp ? pp : "", null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.opts) && void 0 !== op ? op : "", Op)
        }))
      }
      setNametag(pp, op, gp) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.oop(this.id, pp, op, gp)
        })))
      }
      setFigure(pp, op, gp, Zp) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.fpp(this.id, pp, op, gp, Zp))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const pp = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === pp || pp.length < 3 ? null : {
          alpha: pp[0],
          beta: pp[1],
          radius: pp[2]
        }
      }
      setOrbit(pp) {
        let {
          alpha: op,
          beta: gp,
          radius: Zp
        } = pp;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.gop(this.id, op, gp, Zp)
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
      setParked(pp) {
        this.closed || pp === this.parked || (this.parked = pp, pp ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(pp) {
        this.closed || pp === this.still || (this.still = pp, pp || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((pp => {
          this.settled.push(pp)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Jp.f)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Rp.n)(), this.page.wake()
      }
      endRestage() {
        var pp;
        this.restaging = !1, null === (pp = this.restageHold) || void 0 === pp || pp.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [pp, op] of this.outcomes) {
          const gp = op === Np ? [] : [op === po ? pp : (pp | Fp.d) >>> 0];
          this.models.taken(pp, gp)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(pp) {
        let op = !1;
        if (pp) {
          const pp = this.host.Dop(this.id);
          for (const op of pp) this.models.request(op);
          const gp = this.host.Oop(this.id);
          gp.length > 0 && this.images.onEvent(gp), op = pp.length > 0 || gp.length > 0
        }
        this.changedSinceFrame = !1;
        const gp = op || this.loading;
        this.quiet = gp ? 0 : this.quiet + 1, gp ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(pp) {
        this.page.hostCall(void 0, (() => {
          const op = this.host.close(this.id);
          op.length > 0 && this.images.onEvent(op), this.page.isTrapped || pp.o_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const pp = this.settled;
        this.settled = [];
        for (const op of pp) op()
      }
    }
    class Bo {
      constructor(pp) {
        this.deps = pp, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = xp, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: pp => {
            this.modelsFailed(pp)
          },
          onWorkerLost: pp => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Hp} a model worker was lost: ${pp}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.jb = {
          setShaderPack: (pp, op, gp, Zp, Tp) => this.takeShaderPack((zp => zp.FY(pp, op, gp, Zp, Tp))),
          setShaderPackPreset: (pp, op) => this.takeShaderPack((gp => gp.iL(pp, op)))
        }, this.frame = pp => {
          this.frameId = null;
          const op = this.host;
          if (!(null === op || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(pp)) try {
              this.drawFrame(op, pp)
            } catch (gp) {
              if (!this.stopIfTrapped(gp) && (this.stop(`their frame threw: ${(0,Gp.j)(gp)}`), (0, Vp.H)(gp))) return void this.deps.onRenderFailed("frames_refused", gp);
              console.warn(`${Hp} the previews stopped: their frame threw`, gp)
            } else this.startFrames()
        }, pp.pack.onChange((() => {
          this.packChanged()
        })), pp.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const pp of this.previews.values()) pp.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const pp of this.previews.values()) pp.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var pp, op;
        return null !== (pp = null === (op = this.host) || void 0 === op ? void 0 : op.attached()) && void 0 !== pp && pp
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((pp, op) => pp + op), 0) / this.costs.length
      }
      async bindSession(pp, op, gp) {
        const Zp = this.binding,
          Tp = this.sessionEnds;
        try {
          const zp = this.hostOf(pp);
          if (!zp.Qpp()) {
            const op = (0, mp.d)().sampleCount,
              Op = await gp(op);
            if (this.sessionEnds !== Tp) return this.keepRendererOfEndedSession(pp, zp, Op, op, Zp), op;
            if (!zp.spp(Op)) throw new Error("the page has a renderer already");
            (0, kp.E)(performance.now()), this.samples = op, (0, Wp.e)((0, Vp.A)(pp))
          }
          if (!zp.attach(op)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Zp && this.endBinding()
        }
      }
      keepRendererOfEndedSession(pp, op, gp, Zp, Tp) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Tp) try {
          gp.free()
        } catch (zp) {
          console.warn(`${Hp} an ended session's renderer didn't free`, zp)
        } else op.spp(gp) && ((0, kp.E)(performance.now()), this.samples = Zp, (0, Wp.e)(this.registryOf(pp)))
      }
      async beginSession() {
        var pp;
        let op = () => {};
        const gp = new Promise((pp => {
          op = pp
        }));
        this.binding = {
          done: gp,
          release: op
        }, await (null === (pp = this.opening) || void 0 === pp ? void 0 : pp.catch((() => null)));
        const Zp = this.pageCanvas;
        return this.pageCanvas = null, Zp
      }
      endSession(pp) {
        var op, gp;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = pp, this.endBinding(), pp) {
          try {
            var Zp;
            null === (Zp = this.host) || void 0 === Zp || Zp.detach()
          } catch (Tp) {
            return void console.warn(`${Hp} the session's core kept the page's renderer`, Tp)
          }!0 === (null === (op = this.host) || void 0 === op ? void 0 : op.attached()) && console.warn(`${Hp} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (gp = this.host) || void 0 === gp ? void 0 : gp.Qpp()) && (0, Wp.e)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(pp) {
        return this.idleListeners.add(pp), this.noteIdle(), () => {
          this.idleListeners.delete(pp)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const pp = [...this.idleListeners];
        this.idleListeners.clear();
        for (const gp of pp) try {
          gp()
        } catch (op) {
          console.warn(`${Hp} a wait for the previews to close threw`, op)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const pp = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Wp.e)(null);
        try {
          null === pp || void 0 === pp || pp.free()
        } catch (op) {
          console.warn(`${Hp} the previews' host didn't free as the core recycled`, op)
        }
        return !0
      }
      endBinding() {
        var pp;
        null === (pp = this.binding) || void 0 === pp || pp.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(pp, op, gp, Zp) {
        const Tp = await this.renderingHost(),
          zp = this.module;
        if (null === Tp || null === zp) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Tp), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(zp)
        }));
        const Op = this.nextId++,
          Dp = this.deps.createCanvas(),
          [ap, Bp] = (0, Pp.g)(op, gp, this.deps.dpr(), Zp);
        Dp.width = ap, Dp.height = Bp;
        if (!this.guarded((() => (zp.R7(Op, Dp), Tp.open(Op, ap, Bp, pp))))) throw this.hostCall(void 0, (() => {
          zp.o_(Op)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Ip = new ao(this, Tp, Op, Dp, [ap, Bp], this.deps);
        return this.previews.set(Op, Ip), this.startFrames(), Ip
      }
      prefetch(pp) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(pp) : Promise.resolve(this.module)).then((async op => {
          null !== op && (await (null === pp || void 0 === pp ? void 0 : pp("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(pp) {
        return this.prefetchedOr(pp, this.deps.fetchModel)
      }
      imageFile(pp) {
        return this.prefetchedOr(pp, Zp.E)
      }
      prefetchedOr(pp, op) {
        const gp = this.prefetchedFiles.get(pp);
        return void 0 === gp ? op(pp) : gp.catch((() => op(pp)))
      }
      async prefetchPlayerFiles() {
        const pp = this.deps.playerFile().then((pp => this.deps.files.url(pp))),
          op = await Promise.all([pp, this.deps.images.lifeformAtlasUrl(Jp.b)]).catch((() => null));
        if (null === op) return;
        const [gp, Zp] = op, Tp = (pp, op) => {
          if (null === pp) return;
          const gp = op(pp);
          this.prefetchedFiles.set(pp, gp), gp.catch((() => {
            this.prefetchedFiles.delete(pp)
          }))
        };
        Tp(gp, (pp => this.modelFile(pp))), Tp(Zp, (pp => this.imageFile(pp)))
      }
      loadModule(pp) {
        return this.moduleLoad ??= this.deps.loadModule(pp).then((pp => (null === pp && (this.moduleLoad = null), pp)), (pp => {
          throw this.moduleLoad = null, pp
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((pp => {
          throw this.animationTable = null, pp
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((pp => (this.modelsFailed(pp), () => new Promise((() => {})))))
      }
      buildModel(pp, op) {
        return this.startModels(), this.models.then((gp => gp(pp, op))).then((pp => this.unavailable ? new Promise((() => {})) : pp))
      }
      restartModelsIfFailed() {
        const pp = [...this.previews.values()].some((pp => !pp.idleParked));
        !this.unavailable || this.modelsRestarted || pp || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(pp) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Hp} the model workers didn't start: models won't draw in the previews`, pp))
      }
      called(pp) {
        return 0 !== pp && this.logError(pp, 0), pp
      }
      closePreview(pp) {
        this.previews.delete(pp.id), null !== this.module && pp.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(pp) {
        if (null !== this.module && this.module !== pp) throw new Error("a second renderer module on one page");
        return this.module = pp, null === this.host && (this.host = this.guarded((() => new pp.W4)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: pp
        } = this;
        null !== pp && this.outsideCall("the game's start or end", (() => {
          pp.Kpp(this.deps.game.inGame())
        }))
      }
      takeShaderPack(pp) {
        return this.shaderPackCall = pp, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: pp,
          shaderPackCall: op
        } = this;
        null !== pp && null !== op && (this.outsideCall("the shader pack's hand-over", (() => {
          op(pp) || console.warn(`${Hp} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(pp, op) {
        try {
          this.hostCall(void 0, op)
        } catch (gp) {
          this.stop(`${pp} threw: ${(0,Gp.j)(gp)}`), console.warn(`${Hp} the previews stopped: ${pp} threw`, gp)
        }
      }
      async loadAnimations(pp) {
        const op = Op(null),
          gp = this.module;
        try {
          op.wasm = null === gp ? op.wasm : this.hostCall(op.wasm, (() => gp.lb()))
        } catch {}
        let Zp, Tp;
        try {
          Zp = await this.fetchAnimationTable()
        } catch (zp) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: zp
          }, op)
        }
        if (!this.settleIfTrapped()) {
          try {
            Tp = pp.hpp(Zp)
          } catch (zp) {
            if (this.stopIfTrapped(zp)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: zp
            }, op)
          }
          Tp || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, op)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Yp, null;
        const pp = this.host;
        return null !== pp && this.guarded((() => pp.Qpp())) ? pp : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var pp;
        const op = null !== (pp = this.module) && void 0 !== pp ? pp : await this.loadModule();
        if (null === op) return this.noHostWhy = Oo, null;
        const gp = this.hostOf(op),
          Zp = () => this.guarded((() => gp.Qpp()));
        if (Zp()) return gp;
        const Tp = (0, kp.U)();
        if (null !== Tp || (0, kp.g)()) return this.noHostWhy = null !== Tp ? `its renderer was lost at home: ${Tp.why}` : "it is reloading", null;
        const zp = this.deps.createCanvas();
        zp.width = 1, zp.height = 1;
        const Op = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Yp, null;
        const Dp = (0, mp.d)().sampleCount;
        let ap;
        try {
          ap = await (0, Vp.M)(op, "previewRenderer", zp, Dp, cp.b, Op)
        } catch (Bp) {
          throw Bp instanceof sp.d ? this.stopForTrap(Bp) : (0, Vp.L)(Bp) && await this.deps.onRenderFailed("start_failed", Bp), Bp
        }
        return this.guarded((() => gp.spp(ap))) ? ((0, kp.E)(performance.now()), this.samples = Dp, this.pageCanvas = zp, (0, Wp.e)(this.registryOf(op)), gp) : Zp() ? gp : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const pp of this.previews.values())
          if (!pp.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(pp, op) {
        for (const Op of this.previews.values()) Op.feed();
        if (this.stopped) return;
        this.module.B_(this.deps.heldLow());
        const gp = this.deps.now(),
          Zp = pp.frame(op);
        this.costs.push(this.deps.now() - gp), this.costs.length > 120 && this.costs.shift();
        const Tp = 0 !== (256 & Zp),
          zp = 255 & Zp;
        this.lastFrameDrew = 0 !== (512 & Zp);
        for (const Op of this.previews.values()) {
          if (this.stopped) return;
          Op.collect(Tp)
        }
        if (!this.stopped) {
          if (0 !== (512 & Zp) && this.deps.onDrew(), Tp) {
            const op = pp.zop();
            for (let pp = 0; pp + 1 < op.length; pp += 2) op[pp] === dp.L.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(op[pp], op[pp + 1])
          }
          if (zp === ep) {
            const op = pp.Ypp(),
              gp = op[2] === dp.nd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${gp})`), void this.deps.onRenderFailed(gp, void 0, op[1], op[2] === dp.nd.RESTORE_LOST)
          }
          if (zp === fp) return this.stop(`renderer error ${pp.Hpp()} (detail ${pp.upp()})`), void this.deps.onFatal(pp.Hpp(), pp.upp());
          if (zp === Kp) return this.stop("the page's renderer went with its session"), void console.warn(`${Hp} the previews stopped: the page's renderer went with its session`);
          (0, ip.d)(op), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Yp : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, kp.g)() && null === (0, kp.U)()
      }
      get isTrapped() {
        return null !== this.module && ((0, sp.g)(this.module) || "failed" === (0, qp.u)())
      }
      hostCall(pp, op) {
        if (this.settleIfTrapped()) return pp;
        try {
          return op()
        } catch (gp) {
          if (this.stopIfTrapped(gp)) return pp;
          throw gp
        }
      }
      guarded(pp) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return pp()
        } catch (op) {
          throw this.stopIfTrapped(op), op
        }
      }
      registryOf(pp) {
        return {
          K4: (op, gp) => {
            this.hostCall(void 0, (() => {
              pp.K4(op, gp)
            }))
          },
          p_: op => {
            this.hostCall(void 0, (() => {
              pp.p_(op)
            }))
          },
          ...void 0 === pp.N7 ? {} : {
            N7: (op, gp) => {
              this.hostCall(void 0, (() => {
                var Zp;
                null === (Zp = pp.N7) || void 0 === Zp || Zp.call(pp, op, gp)
              }))
            }
          },
          ...void 0 === pp.f4 ? {} : {
            f4: op => {
              this.hostCall(void 0, (() => {
                var gp;
                null === (gp = pp.f4) || void 0 === gp || gp.call(pp, op)
              }))
            }
          },
          ...void 0 === pp.aop ? {} : {
            aop: (op, gp, Zp, Tp) => {
              this.hostCall(void 0, (() => {
                var zp;
                null === (zp = pp.aop) || void 0 === zp || zp.call(pp, op, gp, Zp, Tp)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Yp), (0, Wp.e)(null)), !0)
      }
      stopIfTrapped(pp) {
        return !(null === this.module || !(0, sp.j)(this.module, pp)) && (this.stopForTrap(pp), !0)
      }
      stopForTrap(pp) {
        this.stop(`their module trapped: ${(0,Gp.j)(pp)}`), (0, Wp.e)(null), (0, wp.b)("previews", pp)
      }
      stop(pp) {
        this.stopped = !0, this.stopCause ??= pp;
        for (const op of this.previews.values()) op.abandon();
        this.noteIdle()
      }
      logError(pp, op) {
        const gp = `${pp}:${op}`;
        this.loggedErrors.has(gp) || (this.loggedErrors.add(gp), console.warn(`${Hp} error ${pp} (detail ${op})`))
      }
    }
    let Io = null;

    function bo() {
      return Io ??= new Bo(function() {
        const pp = (0, Ap.s)(Cp.clientSideServerUrls.staticUrl, {
          packUrl: pp => {
            var op, gp;
            return null !== (op = null === (gp = Jp.e.current) || void 0 === gp ? void 0 : gp.modelUrl(pp)) && void 0 !== op ? op : null
          }
        });
        return {
          loadModule: Do,
          startModels: async pp => {
            const {
              pageModelPool: op
            } = await gp.e(57).then((() => gp(55620))), {
              pool: Zp
            } = op(pp);
            return (pp, op) => Zp.build(pp, op)
          },
          fetchAnimations: async () => Dp(await (0, Zp.E)(Zo())),
          playerFile: async () => (await (0, Ap.p)()).PLAYER_FILE,
          onAnimationsFailed: (pp, op) => {
            ap("previewAnimations", Zo(), pp, op)
          },
          provideBuiltInAnimationPack: pp => {
            bp().provide(pp)
          },
          openExtras: kp.P,
          files: pp,
          images: (0, Jp.j)((0, Sp.n)(pp.url), (() => Jp.e.current)),
          pack: Jp.e,
          game: Lp.b,
          fetchModel: pp => (0, Ap.j)(pp),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: pp => requestAnimationFrame(pp),
          cancelFrame: pp => {
            cancelAnimationFrame(pp)
          },
          onRenderFailed: To,
          onFatal: (pp, op) => {
            console.error(`${Hp} the previews stopped: renderer error ${pp} (detail ${op})`)
          },
          onDeviceLost: () => {
            (0, kp.R)() === Xp.b.webgpu && ((0, vp.g)((0, qp.N)() ? (0, Vp.cb)((0, qp.y)()) : null), Up.O.lost())
          },
          onDrew: () => {
            Up.O.drew(), (0, Rp.q)()
          },
          frameDue: Rp.t,
          heldLow: Rp.r
        }
      }()), Io
    }
    var jo = gp(767),
      qo = gp(41189);
    const Co = {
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
      io = "[bloxd-previews]";

    function Uo(pp, op) {
      const {
        canvas: gp
      } = op;
      gp.style.width = "100%", gp.style.height = "100%", gp.style.display = "block", pp.appendChild(gp)
    }

    function ro(pp) {
      const op = pp.getBoundingClientRect();
      return [op.width, op.height]
    }
    const Vo = new WeakSet;

    function vo(pp) {
      const op = (0, qo.h)(pp),
        gp = null === op ? -1 : Ro(op);
      return -1 !== gp ? gp : (Vo.has(pp) || (Vo.add(pp), console.warn(`${io} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function So(pp) {
      return null === pp ? -1 : Ro(pp)
    }

    function Ro(pp) {
      var op;
      return null !== (op = Co[pp]) && void 0 !== op ? op : -1
    }
    var Fo = gp(44564),
      Ao = gp(43706),
      yo = gp(45358);
    class so {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(pp, op) {
        const gp = void 0 === pp ? null : (0, Ao.g)(pp),
          Zp = void 0 === op ? null : (0, Ao.d)(op);
        return gp === this.pet && Zp === this.aura || (this.pet = gp, this.aura = Zp, this.companions = {
          pet: gp && Jo(gp),
          aura: Zp && Lo(Zp)
        }), this.companions
      }
    }

    function Jo(pp) {
      var op;
      const gp = yo.COSMETIC_MODEL_KEYS.get(pp.model);
      if (void 0 === gp) return console.warn(`[bloxd-previews] pet model ${pp.model} isn't a Player attachment model`), null;
      const {
        scale: Zp,
        followOffset: Tp,
        yawOffset: zp,
        bobAmplitude: Op,
        bobHz: Dp,
        clips: ap
      } = pp;
      return {
        model: gp,
        scale: Zp,
        offset: Tp,
        yawOffset: zp,
        bobAmplitude: Op,
        bobHz: Dp,
        flyClip: null !== (op = null === ap || void 0 === ap ? void 0 : ap.fly) && void 0 !== op ? op : null
      }
    }

    function Lo(pp) {
      const {
        opts: op,
        half: gp
      } = (0, Fo.c)(pp);
      return {
        opts: JSON.stringify(op),
        offset: pp.offset,
        half: gp
      }
    }
    var ko = gp(5498),
      Mo = gp(40728),
      no = gp(44569),
      Xo = gp(6047);
    const mo = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Wo {
      constructor(pp, op, gp, Zp, Tp) {
        this.onDrawn = Tp, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, pp(gp.width, Zp[1], Zp).then((pp => {
          if (this.closed) return void pp.close();
          Uo(op, pp);
          const {
            style: gp
          } = pp.canvas;
          gp.position = "absolute", gp.top = "0", gp.visibility = "hidden", this.preview = pp, this.apply()
        })).catch((pp => {
          console.error(`${io} couldn't open a lineup figure`, pp)
        }))
      }
      isDrawn(pp) {
        return this.loaded && this.given === pp
      }
      update(pp, op, gp, Zp, Tp, zp) {
        this.figure = pp, this.emote = op, this.shown = gp, this.order = Zp, this.span = Tp, this.lineup = zp, this.apply()
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.preview) || void 0 === pp || pp.close(), this.preview = null
      }
      apply() {
        var pp;
        const {
          preview: op,
          figure: gp,
          lineup: Zp
        } = this;
        if (null === op || null === gp) return;
        this.given !== gp ? (this.given = gp, this.loaded = !1, this.setFigure(op, gp), op.untilSettled().then((() => {
          this.given !== gp || this.closed || op.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(op, gp);
        const {
          left: Tp,
          width: zp
        } = this.span;
        op.resize(zp, Zp[1], Zp);
        const {
          style: Op
        } = op.canvas;
        Op.top = -(null !== (pp = gp.lift) && void 0 !== pp ? pp : 0) * Zp[1] + "px", Op.left = `${Tp}px`, Op.width = `${zp}px`, Op.zIndex = this.order, Op.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(pp, op) {
        var gp;
        this.givenEmote = this.emote;
        const Zp = null === op.Fy ? 0 : null !== (gp = (0, Xo.d)(op.Fy)) && void 0 !== gp ? gp : 0,
          Tp = null === this.emote ? vo(op.animation) : So(this.emote);
        pp.setFigure(function(pp) {
          return JSON.stringify(Object.fromEntries(pp.cosmetics))
        }(op), Zp, Tp, op.size)
      }
    }
    class co {
      constructor(pp, op) {
        this.open = op, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = ro(pp), this.layer = document.createElement("div");
        const {
          style: gp
        } = this.layer;
        gp.position = "relative", gp.isolation = "isolate", gp.overflow = "hidden", gp.width = "100%", gp.height = "100%", gp.pointerEvents = "none", pp.appendChild(this.layer)
      }
      show(pp) {
        this.view = pp, this.place()
      }
      resize(pp, op) {
        this.size = [pp, op], this.place()
      }
      close() {
        for (const pp of this.figures) pp.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: pp,
          shown: op,
          emotes: gp
        } = this.view;
        for (const Tp of this.figures.splice(pp.length)) Tp.close();
        const {
          size: Zp
        } = this;
        pp.forEach(((Tp, zp) => {
          var Op, Dp;
          const ap = function(pp, op, gp, Zp) {
            let [Tp, zp] = Zp;
            const Op = (pp + .5) * Tp / op,
              Dp = Math.min(Math.max(Tp / op, 2 * gp * zp), 2 * Math.max(Op, Tp - Op));
            return {
              left: Op - Dp / 2,
              width: Dp
            }
          }(zp, pp.length, function(pp) {
            let {
              animation: op,
              size: gp
            } = pp;
            const {
              aimed: Zp,
              ready: Tp
            } = mo;
            return (vo(op) === Co.gunAimed ? Zp : Tp) * gp
          }(Tp), Zp);
          this.figures[zp] ??= new Wo(this.open, this.layer, ap, Zp, (() => {
            this.checkDrawn()
          })), this.figures[zp].update(Tp, null !== (Op = null === gp || void 0 === gp ? void 0 : gp[zp]) && void 0 !== Op ? Op : null, null !== (Dp = op[zp]) && void 0 !== Dp && Dp, function(pp, op) {
            return String(Math.round(1e3 * pp) + op)
          }(Tp.size, zp), ap, Zp)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: pp
        } = this;
        var op;
        pp.figures.every(((op, gp) => !pp.shown[gp] || this.figures[gp].isDrawn(op))) && this.drawnView !== pp && (this.drawnView = pp, null === (op = pp.onDrawn) || void 0 === op || op.call(pp))
      }
    }
    const Go = new Uint32Array(5);

    function wo(pp) {
      return jo.i.indexOf(pp)
    }
    class Po {
      constructor(pp, op) {
        this.preview = pp, this.showView = op
      }
      show(pp) {
        this.showView(this.preview, pp)
      }
      resize(pp, op) {
        this.preview.resize(pp, op)
      }
      close() {
        this.preview.close()
      }
    }
    class Ho {
      constructor(pp) {
        this.preview = pp, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Go, this.tunings = new so, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.detachControls = (0, ko.h)(pp, (() => {
          var pp;
          return null !== (pp = this.zoom) && void 0 !== pp ? pp : ko.e
        })), this.dev = {
          canvas: () => pp.canvas,
          captureFrame: op => (0, no.e)((() => pp.isClosed ? null : pp.canvas), Rp.c, op),
          isolateHead: () => {
            console.warn(`${io} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${io} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${io} fitOutfit: noa's character preview only`)
          },
          drawAt: op => {
            pp.drawAt(op)
          }
        }, this.apply(), this.ready = pp.untilSettled().then((() => {
          if (pp.isStopped) throw new Error(`${io} the previews stopped before the character drew: ${pp.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(pp, op) {
        this.cosmetics[pp] = op, this.apply()
      }
      setArmour(pp) {
        pp.length === this.armour.length && pp.every(((pp, op) => pp === this.armour[op])) || (this.armour = pp, this.apply())
      }
      setParked(pp) {
        this.preview.setParked(pp)
      }
      setStill(pp) {
        this.preview.setStill(pp)
      }
      setNametag(pp) {
        var op;
        if (this.nametag = pp, null === (op = this.stopRasteringNametag) || void 0 === op || op.call(this), this.stopRasteringNametag = null, null === pp || void 0 === pp || !pp.name) return void this.preview.setNametag("", "null", "null");
        const gp = () => {
          this.preview.setNametag(pp.name, JSON.stringify(pp.nameColour), JSON.stringify(pp.ranks))
        };
        Mo.j.untilLoadedFor(pp.name).then((() => {
          this.nametag !== pp || this.preview.isClosed || (gp(), this.stopRasteringNametag = (0, Mo.h)(gp))
        }))
      }
      playEmote(pp) {
        null === pp || pp !== this.emote ? (this.emote = pp, this.apply()) : this.preview.replay()
      }
      untilDrawn(pp) {
        return this.preview.untilSettled()
      }
      setOrbit(pp) {
        let {
          yaw: op,
          pitch: gp,
          radius: Zp
        } = pp;
        const Tp = this.preview.orbit;
        null !== Tp && this.preview.setOrbit({
          alpha: op,
          beta: gp,
          radius: null !== Zp && void 0 !== Zp ? Zp : Tp.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(pp) {
        this.zoom = pp;
        const op = this.preview.orbit;
        null !== pp && null !== op && this.preview.setOrbit({
          ...op,
          radius: pp.radius
        })
      }
      resize(pp, op, gp) {
        this.preview.resize(pp, op, void 0, gp)
      }
      close() {
        var pp;
        null === (pp = this.stopRasteringNametag) || void 0 === pp || pp.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, So(this.emote));
        const pp = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        pp !== this.companions && (this.companions = pp, this.preview.setCompanions(pp))
      }
    }

    function uo(pp, op) {
      let {
        mobType: gp,
        variation: Zp,
        animation: Tp
      } = op;
      pp.setMob(wo(gp), null !== Zp && void 0 !== Zp ? Zp : "", 1, vo(Tp))
    }

    function Yo(pp, op) {
      let {
        mobType: gp,
        variation: Zp,
        metaInfo: Tp,
        tamed: zp
      } = op;
      pp.setPet(wo(gp), Zp, Tp, zp)
    }
    const xo = {
      player: Ep,
      store: hp,
      showcase: tp
    };
    class Qo {
      constructor(pp) {
        this.page = pp, this.client = "wasm"
      }
      async openMob(pp) {
        return new Po(await this.open(pp, Qp), uo)
      }
      async openPet(pp) {
        return new Po(await this.open(pp, Qp), Yo)
      }
      openMobLineup(pp) {
        return new co(pp, ((pp, op, gp) => this.page.openPreview(Qp, pp, op, gp)))
      }
      async openCharacter(pp, op) {
        return new Ho(await this.open(pp, xo[op]))
      }
      async open(pp, op) {
        const [gp, Zp] = ro(pp), Tp = await this.page.openPreview(op, gp, Zp);
        return Uo(pp, Tp), Tp
      }
    }
  },
  54584: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54588: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  43169: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43143: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43152: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43141: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43161: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);