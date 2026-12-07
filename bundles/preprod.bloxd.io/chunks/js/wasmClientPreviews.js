export const id = 80;
export const ids = [80];
export const modules = {
  42849: (bb, Lb, Qb) => {
    function Yb(bb) {
      return void 0 === bb ? void 0 : [bb[0], bb[1], bb[2]]
    }

    function Vb(bb) {
      const Lb = bb.particles;
      return {
        opts: {
          texture: Lb.texture,
          capacity: Lb.capacity,
          minLifeTime: Lb.minLifeTime,
          maxLifeTime: Lb.maxLifeTime,
          minSize: Lb.minSize,
          maxSize: Lb.maxSize,
          minEmitPower: Lb.minEmitPower,
          maxEmitPower: Lb.maxEmitPower,
          emitRate: Lb.emitRate,
          gravity: Yb(Lb.gravity),
          dir1: Yb(Lb.dir1),
          dir2: Yb(Lb.dir2),
          colorGradients: Lb.colorGradients,
          blendMode: Lb.blendMode
        },
        half: [Lb.width / 2, Lb.height / 2, Lb.depth / 2]
      }
    }
    Qb.d(Lb, {
      e: () => Vb
    })
  },
  40830: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => mb,
      h: () => fb,
      k: () => Sb
    });
    var Yb = Qb(134);
    const Vb = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Hb = "PetRoot";
    let Sb = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      rb = Vb;
    new Map, new Map, new Map;

    function fb(bb) {
      var Lb;
      return null !== (Lb = (0, Yb.b)(Sb, bb)) && void 0 !== Lb ? Lb : null
    }

    function mb(bb) {
      var Lb;
      return null !== (Lb = (0, Yb.b)(rb, bb)) && void 0 !== Lb ? Lb : null
    }
  },
  42316: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb, Lb) {
      return Yb.set(bb, Lb), bb
    }

    function Hb(bb) {
      var Lb;
      return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
    }
  },
  45290: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      return new Promise((Yb => {
        const Vb = setTimeout((() => {
            Hb(), Yb(null)
          }), Qb),
          Hb = Lb((() => {
            clearTimeout(Vb);
            const Lb = bb();
            Yb(null === Lb ? null : function(bb) {
              if (0 === bb.width || 0 === bb.height) return null;
              const Lb = document.createElement("canvas");
              Lb.width = bb.width, Lb.height = bb.height;
              const Qb = Lb.getContext("2d");
              return Qb ? (Qb.drawImage(bb, 0, 0), Lb) : null
            }(Lb))
          }))
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  39152: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Hb
    });
    const Yb = 4e5,
      Vb = 2;

    function Hb(bb, Lb, Qb) {
      let [Hb, Sb] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [bb, Lb], rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Yb, fb = Math.min(Number.isFinite(Qb) && Qb > 0 ? Qb : 1, Vb);
      const mb = Math.max(0, Hb, bb) * Math.max(0, Sb, Lb) * fb * fb;
      return mb > rb && (fb *= Math.sqrt(rb / mb)), [Math.max(1, Math.floor(Math.max(0, bb) * fb)), Math.max(1, Math.floor(Math.max(0, Lb) * fb))]
    }
  },
  56735: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      WasmPreviewHost: () => qL,
      pageBuiltInAnimationPack: () => wb,
      pagePreviews: () => AL,
      previewModule: () => LL
    });
    var Yb = Qb(2979),
      Vb = Qb(753);
    const Hb = "[bloxd-wasm-client]";

    function Sb(bb) {
      const Lb = {
        wasm: "unknown",
        client: String(Vb.e)
      };
      try {
        var Qb;
        Lb.wasm = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.WF()) && void 0 !== Qb ? Qb : Lb.wasm
      } catch {}
      return Lb
    }
    async function rb(bb) {
      if (bb.length < 2 || 31 !== bb[0] || 139 !== bb[1]) return bb;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Lb
        } = await Promise.resolve().then((() => Qb(4926)));
        return Lb(bb)
      }
      const Lb = new Blob([bb]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Lb).arrayBuffer())
    }

    function fb(bb, Lb, Yb, Vb) {
      Promise.resolve().then((() => Qb(39413))).then((Qb => {
        let {
          reportDataLoadFailure: Hb
        } = Qb;
        Hb(bb, Lb, Yb, Vb)
      }), (Lb => {
        console.warn(`${Hb} ${bb} didn't load, and the report couldn't be sent`, Yb.error, Lb)
      }))
    }
    const mb = [3e4, 12e4, 3e5];
    class Ab {
      constructor(bb) {
        this.deps = bb, this.loading = null, this.reported = !1, this.retries = 0, this.resolveSet = () => {}, this.set = new Promise((bb => {
          this.resolveSet = bb
        }))
      }
      provide(bb) {
        return this.loading ??= this.load(bb), this.loading
      }
      whenSet() {
        return this.set
      }
      async load(bb) {
        const Lb = Sb(bb),
          Qb = await async function(bb, Lb) {
            let Qb;
            try {
              Qb = await bb()
            } catch (Yb) {
              return {
                stage: "fetch",
                error: Yb
              }
            }
            try {
              return Lb(Qb) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Yb) {
              return {
                stage: "decode",
                error: Yb
              }
            }
          }((() => this.deps.fetch()), (Lb => {
            const Qb = bb.Urb(Lb);
            return Qb && this.resolveSet(Lb), Qb
          }));
        if (null !== Qb) {
          if ("fetch" === Qb.stage) {
            this.loading = null;
            const Lb = mb[this.retries++];
            void 0 !== Lb && this.deps.later((() => {
              this.provide(bb)
            }), Lb)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Qb, Lb))
        }
      }
    }
    let Fb = null;

    function wb() {
      return Fb ??= new Ab({
        fetch: async () => rb(await (0, Yb.G)(Xb(), {
          priority: "low"
        })),
        onFailed: (bb, Lb) => {
          fb("builtInAnimations", Xb(), bb, Lb)
        },
        later: (bb, Lb) => {
          setTimeout(bb, Lb)
        }
      }), Fb
    }

    function Xb() {
      return Qb(56737)
    }
    var Gb = Qb(2975),
      Tb = Qb(1484),
      kb = Qb(1016),
      ib = Qb(1014),
      ab = Qb(1050),
      lb = Qb(6814),
      Nb = Qb(39343),
      sb = Qb(39374),
      xb = Qb(44931),
      zb = (Qb(39452), Qb(39147)),
      Pb = Qb(39540),
      gb = Qb(39543),
      Jb = Qb(39551),
      eb = Qb(39353),
      Kb = Qb(44943),
      pb = Qb(44952),
      Mb = Qb(39335),
      ob = Qb(44862),
      jb = Qb(44882),
      Ib = Qb(39573),
      Eb = Qb(44892),
      Ob = Qb(44938),
      Bb = Qb(39195),
      hb = Qb(39109),
      tb = Qb(2972),
      Cb = Qb(39152);
    const qb = "[bloxd-previews]",
      ub = "their module trapped elsewhere",
      cb = "it has no renderer build",
      yb = 0,
      Wb = 1,
      Db = 2,
      Ub = 3,
      Zb = 1,
      nb = 2,
      vb = 3,
      Rb = 0,
      db = 1,
      bL = 2;

    function LL(bb) {
      const Lb = bb,
        Qb = (0, Nb.Y)(bb),
        Yb = (0, Nb.j)(bb);
      return null !== Qb && null !== Yb && "function" === typeof Lb.Crb && "function" === typeof Lb.crb && "function" === typeof Lb.Drb && "function" === typeof Lb.Frb ? Lb : null
    }

    function QL() {
      return Qb(56744)
    }
    async function YL(bb, Lb, Yb) {
      var Vb;
      let Hb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === bb && (0, Mb.x)();
      const rb = await (0, Mb.L)();
      if (null === rb || (0, Nb.k)(rb) || (0, Mb.e)()) return;
      const fb = "webgpu" === rb.backend;
      if (!fb && "lost" !== bb) return;
      const mb = fb && (0, ib.s)(rb.adapter, null !== Yb && void 0 !== Yb ? Yb : null, "lost" === bb, Hb),
        Ab = null !== (Vb = "lost" === bb ? (0, sb.k)((0, Gb.R)() ? (0, Nb.Y)((0, Gb.D)()) : null) : void 0) && void 0 !== Vb ? Vb : Lb,
        Fb = fb ? (0, Nb.jb)(bb, void 0, (0, sb.d)(Ab)) : (0, ab.q)() ? null : ab.e;
      if (null === Fb) {
        (0, Mb.p)();
        try {
          await async function(bb, Lb, Yb, Vb, Hb) {
            let {
              restoreLost: rb,
              adapterRemembered: fb
            } = Hb;
            const mb = (0, Gb.R)(),
              {
                flushCrashReports: Ab,
                reportRenderReload: Fb
              } = await Promise.resolve().then((() => Qb(39413)));
            Fb(bb.backend, Vb, Sb(mb ? (0, Gb.D)() : null), {
              from: "home",
              cause: Lb,
              restoreLost: rb,
              adapterRemembered: fb,
              ...VL(bb, Lb, Yb)
            }), await Ab(jb.b)
          }(rb, bb, Ab, null !== Yb && void 0 !== Yb ? Yb : "start_failed" === bb ? 0 : 1, {
            restoreLost: Hb,
            adapterRemembered: mb
          })
        } catch (Xb) {
          console.warn(`${qb} ${rb.backend} failed at home (${bb}), and its report couldn't be sent`, Xb)
        }(0, jb.h)()
      } else {
        var wb;
        const Lb = VL(rb, bb, Ab),
          Yb = `${fb?"WebGPU":"WebGL"} failed at home (${bb}${void 0===Lb.error?"":`: ${Lb.error instanceof Error?Lb.error.message:(0,hb.i)(Lb.error)}`}) and ${Fb}`;
        console.warn(`${qb} ${Yb}: the previews stop`, null !== (wb = Lb.error) && void 0 !== wb ? wb : ""), (0, Mb.s)({
          why: Yb,
          webgpu: fb
        });
        try {
          const {
            countRenderLost: Yb
          } = await Promise.resolve().then((() => Qb(39413)));
          Yb(bb, Lb.error, Lb.context)
        } catch (Tb) {
          console.warn(`${qb} ${rb.backend} failed at home (${bb}), and its count couldn't be sent`, Tb)
        }
      }
    }

    function VL(bb, Lb, Qb) {
      let {
        adapter: Yb
      } = bb;
      return {
        error: Qb,
        context: {
          adapter: Yb,
          boundAtMs: "start_failed" === Lb ? null : (0, Mb.I)(),
          indirectHangs: (0, Mb.B)(),
          restoresSkipped: (0, Mb.K)()
        }
      }
    }
    let HL = cb;
    async function SL(bb) {
      if (!(0, Gb.R)()) {
        await (null === bb || void 0 === bb ? void 0 : bb("renderer pick", {
          longStep: !0
        }));
        const Lb = await (0, Mb.L)();
        if (null === Lb) return HL = cb, null;
        if ((0, Nb.k)(Lb)) return HL = function(bb) {
          return (0, Nb.m)(bb) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${bb.missing.join(", ")}`
        }(Lb), null;
        const Qb = await Lb.load();
        if (await (null === bb || void 0 === bb ? void 0 : bb("renderer instantiation", {
            longStep: !0
          })), await (0, ob.c)(Qb), !(0, Gb.R)()) return HL = `its ${Lb.backend} renderer build didn't load`, null
      }
      const Lb = LL((0, Gb.D)());
      return null === Lb && (HL = "its module has no previews"), Lb
    }
    class rL {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.page = bb, this.host = Lb, this.id = Qb, this.canvas = Yb, this.size = Vb, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const Sb = {
            ...Hb.images,
            glbUrl: bb => {
              var Lb;
              return null !== (Lb = this.models.drawnUrl(bb)) && void 0 !== Lb ? Lb : Hb.images.glbUrl(bb)
            }
          },
          rb = Lb => bb.modelFile(Lb);
        this.images = new xb.f(Sb, (bb => {
          console.warn(`${qb} image ${bb.key.kind}:${bb.key.index}:${bb.key.word} failed`, bb.error)
        }), {
          fetchFile: rb,
          fetchImage: Lb => bb.imageFile(Lb)
        }), bb.startModels(), this.models = new Pb.h(Hb.files, ((Lb, Qb) => bb.buildModel(Lb, Qb)), (bb => {
          console.warn(`${qb} model file ${bb.file} (${bb.url}) failed`, bb.error)
        }), {
          fetchFile: rb,
          onWritten: (bb, Lb) => {
            this.images.glbWritten(bb, Lb)
          },
          onTaken: (bb, Lb) => {
            this.images.glbTaken(bb, Lb)
          }
        }), this.write = (bb, Lb, Qb) => {
          if (this.closed) return !0;
          if (bb === Pb.b) {
            const bb = new DataView(Qb.buffer, Qb.byteOffset, Jb.b),
              Yb = bb.getUint32(0, !0),
              Vb = bb.getUint32(Jb.f, !0),
              Hb = this.page.hostCall(bL, (() => this.host.pmb(this.id, Yb, Lb, Qb.subarray(Jb.b))));
            return this.outcomes.push([Vb, Hb]), !0
          }
          return bb === xb.b && (this.page.hostCall(void 0, (() => {
            this.host.omb(this.id, Qb)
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
      resize(bb, Lb, Qb, Yb) {
        if (this.closed) return;
        const [Vb, Hb] = (0, Cb.h)(bb, Lb, this.page.dpr(), Qb, Yb);
        Vb === this.size[0] && Hb === this.size[1] || (this.size = [Vb, Hb], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Vb, Hb)
        })), this.changed())
      }
      setMob(bb, Lb, Qb, Yb) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.hmb(this.id, bb, Lb, Qb, Yb))))
      }
      setPet(bb, Lb, Qb, Yb) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.qmb(this.id, bb, Lb, Qb, Yb))))
      }
      setPlayer(bb, Lb, Qb) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Emb(this.id, bb, Lb, Qb))))
      }
      setCompanions(bb) {
        var Lb;
        let {
          pet: Qb,
          aura: Yb
        } = bb;
        if (this.closed) return;
        const Vb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.model) && void 0 !== Lb ? Lb : -1,
          Hb = new Float64Array(Qb ? [Qb.scale, ...Qb.offset, Qb.yawOffset, Qb.bobAmplitude, Qb.bobHz] : []),
          Sb = new Float64Array(Yb ? [...Yb.offset, ...Yb.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var bb, Lb;
          this.host.Imb(this.id, Vb, Hb, null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.flyClip) && void 0 !== bb ? bb : "", null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.opts) && void 0 !== Lb ? Lb : "", Sb)
        }))
      }
      setNametag(bb, Lb, Qb) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.tmb(this.id, bb, Lb, Qb)
        })))
      }
      setFigure(bb, Lb, Qb, Yb) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Omb(this.id, bb, Lb, Qb, Yb))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const bb = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === bb || bb.length < 3 ? null : {
          alpha: bb[0],
          beta: bb[1],
          radius: bb[2]
        }
      }
      setOrbit(bb) {
        let {
          alpha: Lb,
          beta: Qb,
          radius: Yb
        } = bb;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Cmb(this.id, Lb, Qb, Yb)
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
      setParked(bb) {
        this.closed || bb === this.parked || (this.parked = bb, bb ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(bb) {
        this.closed || bb === this.still || (this.still = bb, bb || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((bb => {
          this.settled.push(bb)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Kb.i)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, zb.j)(), this.page.wake()
      }
      endRestage() {
        var bb;
        this.restaging = !1, null === (bb = this.restageHold) || void 0 === bb || bb.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [bb, Lb] of this.outcomes) {
          const Qb = Lb === Rb ? [] : [Lb === db ? bb : (bb | Pb.f) >>> 0];
          this.models.taken(bb, Qb)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(bb) {
        let Lb = !1;
        if (bb) {
          const bb = this.host.ymb(this.id);
          for (const Lb of bb) this.models.request(Lb);
          const Qb = this.host.cmb(this.id);
          Qb.length > 0 && this.images.onEvent(Qb), Lb = bb.length > 0 || Qb.length > 0
        }
        this.changedSinceFrame = !1;
        const Qb = Lb || this.loading;
        this.quiet = Qb ? 0 : this.quiet + 1, Qb ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(bb) {
        this.page.hostCall(void 0, (() => {
          const Lb = this.host.close(this.id);
          Lb.length > 0 && this.images.onEvent(Lb), this.page.isTrapped || bb.Drb(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const bb = this.settled;
        this.settled = [];
        for (const Lb of bb) Lb()
      }
    }
    class fL {
      constructor(bb) {
        this.deps = bb, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = cb, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: bb => {
            this.modelsFailed(bb)
          },
          onWorkerLost: bb => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${qb} a model worker was lost: ${bb}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.FG = {
          setShaderPack: (bb, Lb, Qb, Yb, Vb) => (this.shaderPackArgs = [bb, Lb, Qb, Yb, Vb], this.handOverShaderPack(), !0)
        }, this.frame = bb => {
          this.frameId = null;
          const Lb = this.host;
          if (!(null === Lb || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(bb)) try {
              this.drawFrame(Lb, bb)
            } catch (Qb) {
              if (!this.stopIfTrapped(Qb) && (this.stop(`their frame threw: ${(0,hb.i)(Qb)}`), (0, Nb.n)(Qb))) return void this.deps.onRenderFailed("frames_refused", Qb);
              console.warn(`${qb} the previews stopped: their frame threw`, Qb)
            } else this.startFrames()
        }, bb.pack.onChange((() => {
          this.packChanged()
        })), bb.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const bb of this.previews.values()) bb.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const bb of this.previews.values()) bb.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.host) || void 0 === Lb ? void 0 : Lb.attached()) && void 0 !== bb && bb
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((bb, Lb) => bb + Lb), 0) / this.costs.length
      }
      async bindSession(bb, Lb, Qb) {
        const Yb = this.binding,
          Vb = this.sessionEnds;
        try {
          const Hb = this.hostOf(bb);
          if (!Hb.Mmb()) {
            const Lb = (0, Eb.e)().sampleCount,
              Sb = await Qb(Lb);
            if (this.sessionEnds !== Vb) return this.keepRendererOfEndedSession(bb, Hb, Sb, Lb, Yb), Lb;
            if (!Hb.Fmb(Sb)) throw new Error("the page has a renderer already");
            (0, Mb.w)(performance.now()), this.samples = Lb, (0, Ob.f)((0, Nb.j)(bb))
          }
          if (!Hb.attach(Lb)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Yb && this.endBinding()
        }
      }
      keepRendererOfEndedSession(bb, Lb, Qb, Yb, Vb) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Vb) try {
          Qb.free()
        } catch (Hb) {
          console.warn(`${qb} an ended session's renderer didn't free`, Hb)
        } else Lb.Fmb(Qb) && ((0, Mb.w)(performance.now()), this.samples = Yb, (0, Ob.f)(this.registryOf(bb)))
      }
      async beginSession() {
        var bb;
        let Lb = () => {};
        const Qb = new Promise((bb => {
          Lb = bb
        }));
        this.binding = {
          done: Qb,
          release: Lb
        }, await (null === (bb = this.opening) || void 0 === bb ? void 0 : bb.catch((() => null)));
        const Yb = this.pageCanvas;
        return this.pageCanvas = null, Yb
      }
      endSession(bb) {
        var Lb, Qb;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = bb, this.endBinding(), bb) {
          try {
            var Yb;
            null === (Yb = this.host) || void 0 === Yb || Yb.detach()
          } catch (Vb) {
            return void console.warn(`${qb} the session's core kept the page's renderer`, Vb)
          }!0 === (null === (Lb = this.host) || void 0 === Lb ? void 0 : Lb.attached()) && console.warn(`${qb} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Qb = this.host) || void 0 === Qb ? void 0 : Qb.Mmb()) && (0, Ob.f)(this.registryOf(this.module))
        }
      }
      endBinding() {
        var bb;
        null === (bb = this.binding) || void 0 === bb || bb.release(), this.binding = null
      }
      async openPreview(bb, Lb, Qb, Yb) {
        const Vb = await this.renderingHost(),
          Hb = this.module;
        if (null === Vb || null === Hb) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Vb), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Hb)
        }));
        const Sb = this.nextId++,
          rb = this.deps.createCanvas(),
          [fb, mb] = (0, Cb.h)(Lb, Qb, this.deps.dpr(), Yb);
        rb.width = fb, rb.height = mb;
        if (!this.guarded((() => (Hb.crb(Sb, rb), Vb.open(Sb, fb, mb, bb))))) throw this.hostCall(void 0, (() => {
          Hb.Drb(Sb)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Ab = new rL(this, Vb, Sb, rb, [fb, mb], this.deps);
        return this.previews.set(Sb, Ab), this.startFrames(), Ab
      }
      prefetch(bb) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(bb) : Promise.resolve(this.module)).then((async Lb => {
          null !== Lb && (await (null === bb || void 0 === bb ? void 0 : bb("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(bb) {
        return this.prefetchedOr(bb, this.deps.fetchModel)
      }
      imageFile(bb) {
        return this.prefetchedOr(bb, Yb.G)
      }
      prefetchedOr(bb, Lb) {
        const Qb = this.prefetchedFiles.get(bb);
        return void 0 === Qb ? Lb(bb) : Qb.catch((() => Lb(bb)))
      }
      async prefetchPlayerFiles() {
        const bb = this.deps.playerFile().then((bb => this.deps.files.url(bb))),
          Lb = await Promise.all([bb, this.deps.images.lifeformAtlasUrl(Kb.e)]).catch((() => null));
        if (null === Lb) return;
        const [Qb, Yb] = Lb, Vb = (bb, Lb) => {
          if (null === bb) return;
          const Qb = Lb(bb);
          this.prefetchedFiles.set(bb, Qb), Qb.catch((() => {
            this.prefetchedFiles.delete(bb)
          }))
        };
        Vb(Qb, (bb => this.modelFile(bb))), Vb(Yb, (bb => this.imageFile(bb)))
      }
      loadModule(bb) {
        return this.moduleLoad ??= this.deps.loadModule(bb).then((bb => (null === bb && (this.moduleLoad = null), bb)), (bb => {
          throw this.moduleLoad = null, bb
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((bb => {
          throw this.animationTable = null, bb
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((bb => (this.modelsFailed(bb), () => new Promise((() => {})))))
      }
      buildModel(bb, Lb) {
        return this.startModels(), this.models.then((Qb => Qb(bb, Lb))).then((bb => this.unavailable ? new Promise((() => {})) : bb))
      }
      restartModelsIfFailed() {
        const bb = [...this.previews.values()].some((bb => !bb.idleParked));
        !this.unavailable || this.modelsRestarted || bb || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(bb) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${qb} the model workers didn't start: models won't draw in the previews`, bb))
      }
      called(bb) {
        return 0 !== bb && this.logError(bb, 0), bb
      }
      closePreview(bb) {
        this.previews.delete(bb.id), null !== this.module && bb.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null)
      }
      hostOf(bb) {
        if (null !== this.module && this.module !== bb) throw new Error("a second renderer module on one page");
        return this.module = bb, null === this.host && (this.host = this.guarded((() => new bb.Crb)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: bb
        } = this;
        null !== bb && this.outsideCall("the game's start or end", (() => {
          bb.Bmb(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: bb,
          shaderPackArgs: Lb
        } = this;
        null !== bb && null !== Lb && (this.outsideCall("the shader pack's hand-over", (() => {
          bb.wmb(...Lb) || console.warn(`${qb} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(bb, Lb) {
        try {
          this.hostCall(void 0, Lb)
        } catch (Qb) {
          this.stop(`${bb} threw: ${(0,hb.i)(Qb)}`), console.warn(`${qb} the previews stopped: ${bb} threw`, Qb)
        }
      }
      async loadAnimations(bb) {
        const Lb = Sb(null),
          Qb = this.module;
        try {
          Lb.wasm = null === Qb ? Lb.wasm : this.hostCall(Lb.wasm, (() => Qb.WF()))
        } catch {}
        let Yb, Vb;
        try {
          Yb = await this.fetchAnimationTable()
        } catch (Hb) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Hb
          }, Lb)
        }
        if (!this.settleIfTrapped()) {
          try {
            Vb = bb.jmb(Yb)
          } catch (Hb) {
            if (this.stopIfTrapped(Hb)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Hb
            }, Lb)
          }
          Vb || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Lb)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = ub, null;
        const bb = this.host;
        return null !== bb && this.guarded((() => bb.Mmb())) ? bb : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null
        })), this.opening)
      }
      async openAtHome() {
        var bb;
        const Lb = null !== (bb = this.module) && void 0 !== bb ? bb : await this.loadModule();
        if (null === Lb) return this.noHostWhy = HL, null;
        const Qb = this.hostOf(Lb),
          Yb = () => this.guarded((() => Qb.Mmb()));
        if (Yb()) return Qb;
        const Vb = (0, Mb.F)();
        if (null !== Vb || (0, Mb.e)()) return this.noHostWhy = null !== Vb ? `its renderer was lost at home: ${Vb.why}` : "it is reloading", null;
        const Hb = this.deps.createCanvas();
        Hb.width = 1, Hb.height = 1;
        const Sb = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = ub, null;
        const rb = (0, Eb.e)().sampleCount;
        let fb;
        try {
          fb = await (0, Nb.s)(Lb, "previewRenderer", Hb, rb, Bb.e, Sb)
        } catch (mb) {
          throw mb instanceof eb.b ? this.stopForTrap(mb) : (0, Nb.o)(mb) && await this.deps.onRenderFailed("start_failed", mb), mb
        }
        return this.guarded((() => Qb.Fmb(fb))) ? ((0, Mb.w)(performance.now()), this.samples = rb, this.pageCanvas = Hb, (0, Ob.f)(this.registryOf(Lb)), Qb) : Yb() ? Qb : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const bb of this.previews.values())
          if (!bb.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(bb, Lb) {
        for (const Sb of this.previews.values()) Sb.feed();
        if (this.stopped) return;
        this.module.Frb(this.deps.heldLow());
        const Qb = this.deps.now(),
          Yb = bb.frame(Lb);
        this.costs.push(this.deps.now() - Qb), this.costs.length > 120 && this.costs.shift();
        const Vb = 0 !== (256 & Yb),
          Hb = 255 & Yb;
        this.lastFrameDrew = 0 !== (512 & Yb);
        for (const Sb of this.previews.values()) {
          if (this.stopped) return;
          Sb.collect(Vb)
        }
        if (!this.stopped) {
          if (0 !== (512 & Yb) && this.deps.onDrew(), Vb) {
            const Lb = bb.umb();
            for (let bb = 0; bb + 1 < Lb.length; bb += 2) Lb[bb] === lb.D.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Lb[bb], Lb[bb + 1])
          }
          if (Hb === Zb) {
            const Lb = bb.Kmb(),
              Qb = Lb[2] === lb.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Qb})`), void this.deps.onRenderFailed(Qb, void 0, Lb[1], Lb[2] === lb.ed.RESTORE_LOST)
          }
          if (Hb === nb) return this.stop(`renderer error ${bb.Jmb()} (detail ${bb.emb()})`), void this.deps.onFatal(bb.Jmb(), bb.emb());
          if (Hb === vb) return this.stop("the page's renderer went with its session"), void console.warn(`${qb} the previews stopped: the page's renderer went with its session`);
          (0, kb.c)(Lb), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? ub : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Mb.e)() && null === (0, Mb.F)()
      }
      get isTrapped() {
        return null !== this.module && ((0, eb.f)(this.module) || "failed" === (0, Gb.C)())
      }
      hostCall(bb, Lb) {
        if (this.settleIfTrapped()) return bb;
        try {
          return Lb()
        } catch (Qb) {
          if (this.stopIfTrapped(Qb)) return bb;
          throw Qb
        }
      }
      guarded(bb) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return bb()
        } catch (Lb) {
          throw this.stopIfTrapped(Lb), Lb
        }
      }
      registryOf(bb) {
        return {
          urb: (Lb, Qb) => {
            this.hostCall(void 0, (() => {
              bb.urb(Lb, Qb)
            }))
          },
          Wrb: Lb => {
            this.hostCall(void 0, (() => {
              bb.Wrb(Lb)
            }))
          },
          ...void 0 === bb.yrb ? {} : {
            yrb: (Lb, Qb) => {
              this.hostCall(void 0, (() => {
                var Yb;
                null === (Yb = bb.yrb) || void 0 === Yb || Yb.call(bb, Lb, Qb)
              }))
            }
          },
          ...void 0 === bb.qrb ? {} : {
            qrb: Lb => {
              this.hostCall(void 0, (() => {
                var Qb;
                null === (Qb = bb.qrb) || void 0 === Qb || Qb.call(bb, Lb)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(ub), (0, Ob.f)(null)), !0)
      }
      stopIfTrapped(bb) {
        return !(null === this.module || !(0, eb.i)(this.module, bb)) && (this.stopForTrap(bb), !0)
      }
      stopForTrap(bb) {
        this.stop(`their module trapped: ${(0,hb.i)(bb)}`), (0, Ob.f)(null), (0, tb.f)("previews", bb)
      }
      stop(bb) {
        this.stopped = !0, this.stopCause ??= bb;
        for (const Lb of this.previews.values()) Lb.abandon()
      }
      logError(bb, Lb) {
        const Qb = `${bb}:${Lb}`;
        this.loggedErrors.has(Qb) || (this.loggedErrors.add(Qb), console.warn(`${qb} error ${bb} (detail ${Lb})`))
      }
    }
    let mL = null;

    function AL() {
      return mL ??= new fL(function() {
        const bb = (0, gb.n)(Tb.clientSideServerUrls.staticUrl, {
          packUrl: bb => {
            var Lb, Qb;
            return null !== (Lb = null === (Qb = Kb.f.current) || void 0 === Qb ? void 0 : Qb.modelUrl(bb)) && void 0 !== Lb ? Lb : null
          }
        });
        return {
          loadModule: SL,
          startModels: async bb => {
            const {
              pageModelPool: Lb
            } = await Qb.e(56).then((() => Qb(58258))), {
              pool: Yb
            } = Lb(bb);
            return (bb, Lb) => Yb.build(bb, Lb)
          },
          fetchAnimations: async () => rb(await (0, Yb.G)(QL())),
          playerFile: async () => (await (0, gb.k)()).PLAYER_FILE,
          onAnimationsFailed: (bb, Lb) => {
            fb("previewAnimations", QL(), bb, Lb)
          },
          provideBuiltInAnimationPack: bb => {
            wb().provide(bb)
          },
          openExtras: Mb.C,
          files: bb,
          images: (0, Kb.m)((0, xb.l)(bb.url), (() => Kb.f.current)),
          pack: Kb.f,
          game: pb.c,
          fetchModel: bb => (0, gb.f)(bb),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: bb => requestAnimationFrame(bb),
          cancelFrame: bb => {
            cancelAnimationFrame(bb)
          },
          onRenderFailed: YL,
          onFatal: (bb, Lb) => {
            console.error(`${qb} the previews stopped: renderer error ${bb} (detail ${Lb})`)
          },
          onDeviceLost: () => {
            (0, Mb.E)() === Ib.d.webgpu && ((0, sb.e)((0, Gb.R)() ? (0, Nb.Y)((0, Gb.D)()) : null), ib.N.lost())
          },
          onDrew: () => {
            ib.N.drew(), (0, zb.n)()
          },
          frameDue: zb.q,
          heldLow: zb.p
        }
      }()), mL
    }
    var FL = Qb(734),
      wL = Qb(42316),
      XL = Qb(5354);
    const GL = {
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
    var TL = Qb(42849),
      kL = Qb(40830),
      iL = Qb(46023);
    class aL {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(bb, Lb) {
        const Qb = void 0 === bb ? null : (0, kL.h)(bb),
          Yb = void 0 === Lb ? null : (0, kL.e)(Lb);
        return Qb === this.pet && Yb === this.aura || (this.pet = Qb, this.aura = Yb, this.companions = {
          pet: Qb && lL(Qb),
          aura: Yb && NL(Yb)
        }), this.companions
      }
    }

    function lL(bb) {
      var Lb;
      const Qb = iL.COSMETIC_MODEL_KEYS.get(bb.model);
      if (void 0 === Qb) return console.warn(`[bloxd-previews] pet model ${bb.model} isn't a Player attachment model`), null;
      const {
        scale: Yb,
        followOffset: Vb,
        yawOffset: Hb,
        bobAmplitude: Sb,
        bobHz: rb,
        clips: fb
      } = bb;
      return {
        model: Qb,
        scale: Yb,
        offset: Vb,
        yawOffset: Hb,
        bobAmplitude: Sb,
        bobHz: rb,
        flyClip: null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.fly) && void 0 !== Lb ? Lb : null
      }
    }

    function NL(bb) {
      const {
        opts: Lb,
        half: Qb
      } = (0, TL.e)(bb);
      return {
        opts: JSON.stringify(Lb),
        offset: bb.offset,
        half: Qb
      }
    }
    var sL = Qb(4768),
      xL = Qb(39291),
      zL = Qb(45290);
    const PL = "[bloxd-previews]",
      gL = new Uint32Array(5);

    function JL(bb) {
      return FL.l.indexOf(bb)
    }
    const eL = new WeakSet;

    function KL(bb) {
      const Lb = (0, wL.e)(bb),
        Qb = null === Lb ? -1 : pL(Lb);
      return -1 !== Qb ? Qb : (eL.has(bb) || (eL.add(bb), console.warn(`${PL} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function pL(bb) {
      var Lb;
      return null !== (Lb = GL[bb]) && void 0 !== Lb ? Lb : -1
    }

    function ML(bb, Lb) {
      const {
        canvas: Qb
      } = Lb;
      Qb.style.width = "100%", Qb.style.height = "100%", Qb.style.display = "block", bb.appendChild(Qb)
    }

    function oL(bb) {
      const Lb = bb.getBoundingClientRect();
      return [Lb.width, Lb.height]
    }
    class jL {
      constructor(bb, Lb) {
        this.preview = bb, this.showView = Lb
      }
      show(bb) {
        this.showView(this.preview, bb)
      }
      resize(bb, Lb) {
        this.preview.resize(bb, Lb)
      }
      close() {
        this.preview.close()
      }
    }
    class IL {
      constructor(bb) {
        this.preview = bb, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = gL, this.tunings = new aL, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, sL.g)(bb), this.dev = {
          canvas: () => bb.canvas,
          captureFrame: Lb => (0, zL.b)((() => bb.isClosed ? null : bb.canvas), zb.b, Lb),
          isolateHead: () => {
            console.warn(`${PL} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${PL} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${PL} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = bb.untilSettled().then((() => {
          if (bb.isStopped) throw new Error(`${PL} the previews stopped before the character drew: ${bb.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(bb, Lb) {
        this.cosmetics[bb] = Lb, this.apply()
      }
      setArmour(bb) {
        bb.length === this.armour.length && bb.every(((bb, Lb) => bb === this.armour[Lb])) || (this.armour = bb, this.apply())
      }
      setParked(bb) {
        this.preview.setParked(bb)
      }
      setStill(bb) {
        this.preview.setStill(bb)
      }
      setNametag(bb) {
        var Lb;
        if (this.nametag = bb, null === (Lb = this.stopRasteringNametag) || void 0 === Lb || Lb.call(this), this.stopRasteringNametag = null, null === bb || void 0 === bb || !bb.name) return void this.preview.setNametag("", "null", "null");
        const Qb = () => {
          this.preview.setNametag(bb.name, JSON.stringify(bb.nameColour), JSON.stringify(bb.ranks))
        };
        xL.n.untilLoadedFor(bb.name).then((() => {
          this.nametag !== bb || this.preview.isClosed || (Qb(), this.stopRasteringNametag = (0, xL.j)(Qb))
        }))
      }
      playEmote(bb) {
        null === bb || bb !== this.emote ? (this.emote = bb, this.apply()) : this.preview.replay()
      }
      untilDrawn(bb) {
        return this.preview.untilSettled()
      }
      setOrbit(bb) {
        let {
          yaw: Lb,
          pitch: Qb,
          radius: Yb
        } = bb;
        const Vb = this.preview.orbit;
        null !== Vb && this.preview.setOrbit({
          alpha: Lb,
          beta: Qb,
          radius: null !== Yb && void 0 !== Yb ? Yb : Vb.radius
        })
      }
      resetCamera() {}
      resize(bb, Lb, Qb) {
        this.preview.resize(bb, Lb, void 0, Qb)
      }
      close() {
        var bb;
        null === (bb = this.stopRasteringNametag) || void 0 === bb || bb.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var bb;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (bb = this.emote) ? -1 : pL(bb));
        const Lb = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Lb !== this.companions && (this.companions = Lb, this.preview.setCompanions(Lb))
      }
    }

    function EL(bb, Lb) {
      let {
        mobType: Qb,
        variation: Yb,
        animation: Vb
      } = Lb;
      bb.setMob(JL(Qb), null !== Yb && void 0 !== Yb ? Yb : "", 1, KL(Vb))
    }

    function OL(bb, Lb) {
      let {
        mobType: Qb,
        variation: Yb,
        metaInfo: Vb,
        tamed: Hb
      } = Lb;
      bb.setPet(JL(Qb), Yb, Vb, Hb)
    }
    const BL = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class hL {
      constructor(bb, Lb, Qb, Yb) {
        this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, bb(Qb.width, Yb[1], Yb).then((bb => {
          if (this.closed) return void bb.close();
          const {
            style: Qb
          } = bb.canvas;
          Qb.position = "absolute", Qb.top = "0", Qb.visibility = "hidden", ML(Lb, bb), this.preview = bb, this.apply()
        })).catch((bb => {
          console.error(`${PL} couldn't open a lineup figure`, bb)
        }))
      }
      update(bb, Lb, Qb, Yb, Vb) {
        this.figure = bb, this.shown = Lb, this.order = Qb, this.span = Yb, this.lineup = Vb, this.apply()
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.preview) || void 0 === bb || bb.close(), this.preview = null
      }
      apply() {
        var bb;
        const {
          preview: Lb,
          figure: Qb,
          lineup: Yb
        } = this;
        if (null === Lb || null === Qb) return;
        if (this.given !== Qb) {
          var Vb;
          this.given = Qb, this.loaded = !1;
          const bb = null === Qb.TE ? 0 : null !== (Vb = (0, XL.c)(Qb.TE)) && void 0 !== Vb ? Vb : 0;
          Lb.setFigure(function(bb) {
            return JSON.stringify(Object.fromEntries(bb.cosmetics))
          }(Qb), bb, KL(Qb.animation), Qb.size), Lb.untilSettled().then((() => {
            this.given === Qb && (this.loaded = !0, this.apply())
          }))
        }
        const {
          left: Hb,
          width: Sb
        } = this.span;
        Lb.resize(Sb, Yb[1], Yb);
        const {
          style: rb
        } = Lb.canvas;
        rb.top = -(null !== (bb = Qb.lift) && void 0 !== bb ? bb : 0) * Yb[1] + "px", rb.left = `${Hb}px`, rb.width = `${Sb}px`, rb.zIndex = this.order, rb.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class tL {
      constructor(bb, Lb) {
        this.open = Lb, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.size = void 0, this.size = oL(bb), this.layer = document.createElement("div");
        const {
          style: Qb
        } = this.layer;
        Qb.position = "relative", Qb.isolation = "isolate", Qb.overflow = "hidden", Qb.width = "100%", Qb.height = "100%", Qb.pointerEvents = "none", bb.appendChild(this.layer)
      }
      show(bb) {
        this.view = bb, this.place()
      }
      resize(bb, Lb) {
        this.size = [bb, Lb], this.place()
      }
      close() {
        for (const bb of this.figures) bb.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: bb,
          shown: Lb
        } = this.view;
        for (const Yb of this.figures.splice(bb.length)) Yb.close();
        const {
          size: Qb
        } = this;
        bb.forEach(((Yb, Vb) => {
          var Hb;
          const Sb = function(bb, Lb, Qb, Yb) {
            let [Vb, Hb] = Yb;
            const Sb = (bb + .5) * Vb / Lb,
              rb = Math.min(Math.max(Vb / Lb, 2 * Qb * Hb), 2 * Math.max(Sb, Vb - Sb));
            return {
              left: Sb - rb / 2,
              width: rb
            }
          }(Vb, bb.length, function(bb) {
            let {
              animation: Lb,
              size: Qb
            } = bb;
            const {
              aimed: Yb,
              ready: Vb
            } = BL;
            return (KL(Lb) === GL.gunAimed ? Yb : Vb) * Qb
          }(Yb), Qb);
          this.figures[Vb] ??= new hL(this.open, this.layer, Sb, Qb), this.figures[Vb].update(Yb, null !== (Hb = Lb[Vb]) && void 0 !== Hb && Hb, function(bb, Lb) {
            return String(Math.round(1e3 * bb) + Lb)
          }(Yb.size, Vb), Sb, Qb)
        }))
      }
    }
    const CL = {
      player: Wb,
      store: Db,
      showcase: Ub
    };
    class qL {
      constructor(bb) {
        this.page = bb, this.client = "wasm"
      }
      async openMob(bb) {
        return new jL(await this.open(bb, yb), EL)
      }
      async openPet(bb) {
        return new jL(await this.open(bb, yb), OL)
      }
      openMobLineup(bb) {
        return new tL(bb, ((bb, Lb, Qb) => this.page.openPreview(yb, bb, Lb, Qb)))
      }
      async openCharacter(bb, Lb) {
        return new IL(await this.open(bb, CL[Lb]))
      }
      async open(bb, Lb) {
        const [Qb, Yb] = oL(bb), Vb = await this.page.openPreview(Lb, Qb, Yb);
        return ML(bb, Vb), Vb
      }
    }
  },
  56737: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  56744: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);