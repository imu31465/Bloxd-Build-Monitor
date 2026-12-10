export const id = 82;
export const ids = [82];
export const modules = {
  43450: (rr, Wr, or) => {
    function mr(rr) {
      return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
    }

    function xr(rr) {
      const Wr = rr.particles;
      return {
        opts: {
          texture: Wr.texture,
          capacity: Wr.capacity,
          minLifeTime: Wr.minLifeTime,
          maxLifeTime: Wr.maxLifeTime,
          minSize: Wr.minSize,
          maxSize: Wr.maxSize,
          minEmitPower: Wr.minEmitPower,
          maxEmitPower: Wr.maxEmitPower,
          emitRate: Wr.emitRate,
          gravity: mr(Wr.gravity),
          dir1: mr(Wr.dir1),
          dir2: mr(Wr.dir2),
          colorGradients: Wr.colorGradients,
          blendMode: Wr.blendMode
        },
        half: [Wr.width / 2, Wr.height / 2, Wr.depth / 2]
      }
    }
    or.d(Wr, {
      c: () => xr
    })
  },
  42612: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      g: () => dr
    });
    var mr = or(128);
    const xr = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Vr = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Zr = xr;
    new Map, new Map, new Map;

    function dr(rr) {
      var Wr;
      return null !== (Wr = (0, mr.d)(Vr, rr)) && void 0 !== Wr ? Wr : null
    }

    function Rr(rr) {
      var Wr;
      return null !== (Wr = (0, mr.d)(Zr, rr)) && void 0 !== Wr ? Wr : null
    }
  },
  40192: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      f: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr, Wr) {
      return mr.set(rr, Wr), rr
    }

    function Vr(rr) {
      var Wr;
      return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
    }
  },
  43456: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      return new Promise((mr => {
        const xr = setTimeout((() => {
            Vr(), mr(null)
          }), or),
          Vr = Wr((() => {
            clearTimeout(xr);
            const Wr = rr();
            mr(null === Wr ? null : function(rr) {
              if (0 === rr.width || 0 === rr.height) return null;
              const Wr = document.createElement("canvas");
              Wr.width = rr.width, Wr.height = rr.height;
              const or = Wr.getContext("2d");
              return or ? (or.drawImage(rr, 0, 0), Wr) : null
            }(Wr))
          }))
      }))
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  39574: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => Vr
    });
    const mr = 4e5,
      xr = 2;

    function Vr(rr, Wr, or) {
      let [Vr, Zr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Wr], dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr, Rr = Math.min(Number.isFinite(or) && or > 0 ? or : 1, xr);
      const gr = Math.max(0, Vr, rr) * Math.max(0, Zr, Wr) * Rr * Rr;
      return gr > dr && (Rr *= Math.sqrt(dr / gr)), [Math.max(1, Math.floor(Math.max(0, rr) * Rr)), Math.max(1, Math.floor(Math.max(0, Wr) * Rr))]
    }
  },
  53199: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      WasmPreviewHost: () => MW,
      pageBuiltInAnimationPack: () => Sr,
      pagePreviews: () => XW,
      previewModule: () => WW
    });
    var mr = or(3050),
      xr = or(705);
    const Vr = "[bloxd-wasm-client]";

    function Zr(rr) {
      const Wr = {
        wasm: "unknown",
        client: String(xr.b)
      };
      try {
        var or;
        Wr.wasm = null !== (or = null === rr || void 0 === rr ? void 0 : rr.tS()) && void 0 !== or ? or : Wr.wasm
      } catch {}
      return Wr
    }
    async function dr(rr) {
      if (rr.length < 2 || 31 !== rr[0] || 139 !== rr[1]) return rr;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Wr
        } = await Promise.resolve().then((() => or(5262)));
        return Wr(rr)
      }
      const Wr = new Blob([rr]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Wr).arrayBuffer())
    }

    function Rr(rr, Wr, mr, xr) {
      Promise.resolve().then((() => or(39816))).then((or => {
        let {
          reportDataLoadFailure: Vr
        } = or;
        Vr(rr, Wr, mr, xr)
      }), (Wr => {
        console.warn(`${Vr} ${rr} didn't load, and the report couldn't be sent`, mr.error, Wr)
      }))
    }
    const gr = [3e4, 12e4, 3e5];
    class Xr {
      constructor(rr) {
        this.deps = rr, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((rr => {
          this.resolveSet = rr
        }))
      }
      provide(rr) {
        return this.loading ??= this.load(rr), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(rr) {
        if (null !== this.setBytes) {
          if (rr.y_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const Wr = this.instance,
          or = Zr(rr),
          mr = await async function(rr, Wr) {
            let or;
            try {
              or = await rr()
            } catch (mr) {
              return {
                stage: "fetch",
                error: mr
              }
            }
            try {
              return Wr(or) ? null : {
                stage: "decode",
                error: null
              }
            } catch (mr) {
              return {
                stage: "decode",
                error: mr
              }
            }
          }((() => this.deps.fetch()), (or => {
            if (Wr !== this.instance) return this.setBytes = or, !0;
            const mr = rr.y_(or);
            return mr && (this.setBytes = or, this.resolveSet(or)), mr
          }));
        if (null !== mr && Wr === this.instance) {
          if ("fetch" === mr.stage) {
            this.loading = null;
            const or = gr[this.retries++];
            void 0 !== or && this.deps.later((() => {
              Wr === this.instance && this.provide(rr)
            }), or)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(mr, or))
        }
      }
    }
    let nr = null;

    function Sr() {
      return nr ??= new Xr({
        fetch: async () => dr(await (0, mr.G)(Er(), {
          priority: "low"
        })),
        onFailed: (rr, Wr) => {
          Rr("builtInAnimations", Er(), rr, Wr)
        },
        later: (rr, Wr) => {
          setTimeout(rr, Wr)
        }
      }), nr
    }

    function Er() {
      return or(53204)
    }
    var Br = or(3042),
      Nr = or(1343),
      Ur = or(964),
      zr = or(958),
      Dr = or(2181),
      pr = or(6995),
      Kr = or(39731),
      Lr = or(39772),
      lr = or(42149),
      Qr = (or(39849), or(39570)),
      Fr = or(39928),
      ar = or(39934),
      Cr = or(39937),
      Ar = or(39743),
      fr = or(42189),
      wr = or(42198),
      Or = or(39726),
      kr = or(42042),
      hr = or(42083),
      cr = or(39964),
      br = or(42093),
      Gr = or(42157),
      tr = or(39607),
      er = or(39539),
      Ir = or(3037),
      vr = or(39574);
    const Mr = "[bloxd-previews]",
      Jr = "their module trapped elsewhere",
      qr = "it has no renderer build",
      Hr = 0,
      ur = 1,
      Tr = 2,
      Yr = 3,
      sr = 1,
      yr = 2,
      ir = 3,
      Pr = 0,
      jr = 1,
      rW = 2;

    function WW(rr) {
      const Wr = rr,
        or = (0, Kr.Z)(rr),
        mr = (0, Kr.s)(rr);
      return null !== or && null !== mr && "function" === typeof Wr.b_ && "function" === typeof Wr.M_ && "function" === typeof Wr.Y_ && "function" === typeof Wr.i_ ? Wr : null
    }

    function oW() {
      return or(53209)
    }
    async function mW(rr, Wr, mr) {
      var xr;
      let Vr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === rr && (0, Or.D)();
      const dr = await (0, Or.S)();
      if (null === dr || (0, Kr.u)(dr) || (0, Or.d)()) return;
      const Rr = "webgpu" === dr.backend;
      if (!Rr && "lost" !== rr) return;
      const gr = Rr && (0, zr.q)(dr.adapter, null !== mr && void 0 !== mr ? mr : null, "lost" === rr, Vr),
        Xr = null !== (xr = "lost" === rr ? (0, Lr.k)((0, Br.U)() ? (0, Kr.Z)((0, Br.F)()) : null) : void 0) && void 0 !== xr ? xr : Wr,
        nr = Rr ? (0, Kr.ob)(rr, void 0, (0, Lr.e)(Xr)) : (0, Dr.m)() ? null : Dr.h;
      if (null === nr) {
        (0, Or.u)();
        try {
          await async function(rr, Wr, mr, xr, Vr) {
            let {
              restoreLost: dr,
              adapterRemembered: Rr
            } = Vr;
            const gr = (0, Br.U)(),
              {
                flushCrashReports: Xr,
                reportRenderReload: nr
              } = await Promise.resolve().then((() => or(39816)));
            nr(rr.backend, xr, Zr(gr ? (0, Br.F)() : null), {
              from: "home",
              cause: Wr,
              restoreLost: dr,
              adapterRemembered: Rr,
              ...xW(rr, Wr, mr)
            }), await Xr(hr.b)
          }(dr, rr, Xr, null !== mr && void 0 !== mr ? mr : "start_failed" === rr ? 0 : 1, {
            restoreLost: Vr,
            adapterRemembered: gr
          })
        } catch (Er) {
          console.warn(`${Mr} ${dr.backend} failed at home (${rr}), and its report couldn't be sent`, Er)
        }(0, hr.f)()
      } else {
        var Sr;
        const Wr = xW(dr, rr, Xr),
          mr = `${Rr?"WebGPU":"WebGL"} failed at home (${rr}${void 0===Wr.error?"":`: ${Wr.error instanceof Error?Wr.error.message:(0,er.j)(Wr.error)}`}) and ${nr}`;
        console.warn(`${Mr} ${mr}: the previews stop`, null !== (Sr = Wr.error) && void 0 !== Sr ? Sr : ""), (0, Or.x)({
          why: mr,
          webgpu: Rr
        });
        try {
          const {
            countRenderLost: mr
          } = await Promise.resolve().then((() => or(39816)));
          mr(rr, Wr.error, Wr.context)
        } catch (Nr) {
          console.warn(`${Mr} ${dr.backend} failed at home (${rr}), and its count couldn't be sent`, Nr)
        }
      }
    }

    function xW(rr, Wr, or) {
      let {
        adapter: mr
      } = rr;
      return {
        error: or,
        context: {
          adapter: mr,
          boundAtMs: "start_failed" === Wr ? null : (0, Or.N)(),
          indirectHangs: (0, Or.F)(),
          restoresSkipped: (0, Or.P)()
        }
      }
    }
    let VW = qr;
    async function ZW(rr) {
      if (!(0, Br.U)()) {
        await (null === rr || void 0 === rr ? void 0 : rr("renderer pick", {
          longStep: !0
        }));
        const Wr = await (0, Or.S)();
        if (null === Wr) return VW = qr, null;
        if ((0, Kr.u)(Wr)) return VW = function(rr) {
          return (0, Kr.x)(rr) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${rr.missing.join(", ")}`
        }(Wr), null;
        const or = await Wr.load();
        if (await (null === rr || void 0 === rr ? void 0 : rr("renderer instantiation", {
            longStep: !0
          })), await (0, kr.e)(or), !(0, Br.U)()) return VW = `its ${Wr.backend} renderer build didn't load`, null
      }
      const Wr = WW((0, Br.F)());
      return null === Wr && (VW = "its module has no previews"), Wr
    }
    class dW {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.page = rr, this.host = Wr, this.id = or, this.canvas = mr, this.size = xr, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.drawnSinceBusy = !1, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [];
        const Zr = {
            ...Vr.images,
            glbUrl: rr => {
              var Wr;
              return null !== (Wr = this.models.drawnUrl(rr)) && void 0 !== Wr ? Wr : Vr.images.glbUrl(rr)
            }
          },
          dr = Wr => rr.modelFile(Wr);
        this.images = new lr.d(Zr, (rr => {
          console.warn(`${Mr} image ${rr.key.kind}:${rr.key.index}:${rr.key.word} failed`, rr.error)
        }), {
          fetchFile: dr,
          fetchImage: Wr => rr.imageFile(Wr)
        }), rr.startModels(), this.models = new Fr.l(Vr.files, ((Wr, or) => rr.buildModel(Wr, or)), (rr => {
          console.warn(`${Mr} model file ${rr.file} (${rr.url}) failed`, rr.error)
        }), {
          fetchFile: dr,
          onWritten: (rr, Wr) => {
            this.images.glbWritten(rr, Wr)
          },
          onTaken: (rr, Wr) => {
            this.images.glbTaken(rr, Wr)
          }
        }), this.write = (rr, Wr, or) => {
          if (this.closed) return !0;
          if (rr === Fr.e) {
            const rr = new DataView(or.buffer, or.byteOffset, Cr.d),
              mr = rr.getUint32(0, !0),
              xr = rr.getUint32(Cr.g, !0),
              Vr = this.page.hostCall(rW, (() => this.host.cWr(this.id, mr, Wr, or.subarray(Cr.d))));
            return this.outcomes.push([xr, Vr]), !0
          }
          return rr === lr.b && (this.page.hostCall(void 0, (() => {
            this.host.GWr(this.id, or)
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
      resize(rr, Wr, or, mr) {
        if (this.closed) return;
        const [xr, Vr] = (0, vr.h)(rr, Wr, this.page.dpr(), or, mr);
        xr === this.size[0] && Vr === this.size[1] || (this.size = [xr, Vr], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, xr, Vr)
        })), this.changed())
      }
      setMob(rr, Wr, or, mr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.qWr(this.id, rr, Wr, or, mr))))
      }
      setPet(rr, Wr, or, mr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.TWr(this.id, rr, Wr, or, mr))))
      }
      setPlayer(rr, Wr, or) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.IWr(this.id, rr, Wr, or))))
      }
      setCompanions(rr) {
        var Wr;
        let {
          pet: or,
          aura: mr
        } = rr;
        if (this.closed) return;
        const xr = null !== (Wr = null === or || void 0 === or ? void 0 : or.model) && void 0 !== Wr ? Wr : -1,
          Vr = new Float64Array(or ? [or.scale, ...or.offset, or.yawOffset, or.bobAmplitude, or.bobHz] : []),
          Zr = new Float64Array(mr ? [...mr.offset, ...mr.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var rr, Wr;
          this.host.eWr(this.id, xr, Vr, null !== (rr = null === or || void 0 === or ? void 0 : or.flyClip) && void 0 !== rr ? rr : "", null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.opts) && void 0 !== Wr ? Wr : "", Zr)
        }))
      }
      setNametag(rr, Wr, or) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.HWr(this.id, rr, Wr, or)
        })))
      }
      setFigure(rr, Wr, or, mr) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.vWr(this.id, rr, Wr, or, mr))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const rr = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === rr || rr.length < 3 ? null : {
          alpha: rr[0],
          beta: rr[1],
          radius: rr[2]
        }
      }
      setOrbit(rr) {
        let {
          alpha: Wr,
          beta: or,
          radius: mr
        } = rr;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.uWr(this.id, Wr, or, mr)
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
      setParked(rr) {
        this.closed || rr === this.parked || (this.parked = rr, rr ? this.isSettled || this.startRestage() : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(rr) {
        this.closed || rr === this.still || (this.still = rr, rr || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.drawnSinceBusy = !1, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((rr => {
          this.settled.push(rr)
        })))
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, fr.h)(this.images)
      }
      changed() {
        this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Qr.k)(), this.page.wake()
      }
      endRestage() {
        var rr;
        this.restaging = !1, null === (rr = this.restageHold) || void 0 === rr || rr.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [rr, Wr] of this.outcomes) {
          const or = Wr === Pr ? [] : [Wr === jr ? rr : (rr | Fr.i) >>> 0];
          this.models.taken(rr, or)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(rr) {
        let Wr = !1;
        if (rr) {
          const rr = this.host.yWr(this.id);
          for (const Wr of rr) this.models.request(Wr);
          const or = this.host.sWr(this.id);
          or.length > 0 && this.images.onEvent(or), Wr = rr.length > 0 || or.length > 0
        }
        this.changedSinceFrame = !1;
        const or = Wr || this.loading;
        this.quiet = or ? 0 : this.quiet + 1, or ? this.drawnSinceBusy = !1 : this.page.lastFrameDrew && (this.drawnSinceBusy = !0), this.quiet >= 3 ? (this.endRestage(), this.resolveSettled()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled())
      }
      abandon() {
        this.endRestage(), this.resolveSettled()
      }
      dispose(rr) {
        this.page.hostCall(void 0, (() => {
          const Wr = this.host.close(this.id);
          Wr.length > 0 && this.images.onEvent(Wr), this.page.isTrapped || rr.Y_(this.id)
        })), this.images.dispose(), this.canvas.remove()
      }
      resolveSettled() {
        const rr = this.settled;
        this.settled = [];
        for (const Wr of rr) Wr()
      }
    }
    class RW {
      constructor(rr) {
        this.deps = rr, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.nextId = 1, this.frameId = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = qr, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: rr => {
            this.modelsFailed(rr)
          },
          onWorkerLost: rr => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Mr} a model worker was lost: ${rr}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.idleListeners = new Set, this.vS = {
          setShaderPack: (rr, Wr, or, mr, xr) => (this.shaderPackArgs = [rr, Wr, or, mr, xr], this.handOverShaderPack(), !0)
        }, this.frame = rr => {
          this.frameId = null;
          const Wr = this.host;
          if (!(null === Wr || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(rr)) try {
              this.drawFrame(Wr, rr)
            } catch (or) {
              if (!this.stopIfTrapped(or) && (this.stop(`their frame threw: ${(0,er.j)(or)}`), (0, Kr.A)(or))) return void this.deps.onRenderFailed("frames_refused", or);
              console.warn(`${Mr} the previews stopped: their frame threw`, or)
            } else this.startFrames()
        }, rr.pack.onChange((() => {
          this.packChanged()
        })), rr.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const rr of this.previews.values()) rr.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const rr of this.previews.values()) rr.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.host) || void 0 === Wr ? void 0 : Wr.attached()) && void 0 !== rr && rr
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((rr, Wr) => rr + Wr), 0) / this.costs.length
      }
      async bindSession(rr, Wr, or) {
        const mr = this.binding,
          xr = this.sessionEnds;
        try {
          const Vr = this.hostOf(rr);
          if (!Vr.bWr()) {
            const Wr = (0, br.i)().sampleCount,
              Zr = await or(Wr);
            if (this.sessionEnds !== xr) return this.keepRendererOfEndedSession(rr, Vr, Zr, Wr, mr), Wr;
            if (!Vr.NWr(Zr)) throw new Error("the page has a renderer already");
            (0, Or.z)(performance.now()), this.samples = Wr, (0, Gr.d)((0, Kr.s)(rr))
          }
          if (!Vr.attach(Wr)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === mr && this.endBinding()
        }
      }
      keepRendererOfEndedSession(rr, Wr, or, mr, xr) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== xr) try {
          or.free()
        } catch (Vr) {
          console.warn(`${Mr} an ended session's renderer didn't free`, Vr)
        } else Wr.NWr(or) && ((0, Or.z)(performance.now()), this.samples = mr, (0, Gr.d)(this.registryOf(rr)))
      }
      async beginSession() {
        var rr;
        let Wr = () => {};
        const or = new Promise((rr => {
          Wr = rr
        }));
        this.binding = {
          done: or,
          release: Wr
        }, await (null === (rr = this.opening) || void 0 === rr ? void 0 : rr.catch((() => null)));
        const mr = this.pageCanvas;
        return this.pageCanvas = null, mr
      }
      endSession(rr) {
        var Wr, or;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = rr, this.endBinding(), rr) {
          try {
            var mr;
            null === (mr = this.host) || void 0 === mr || mr.detach()
          } catch (xr) {
            return void console.warn(`${Mr} the session's core kept the page's renderer`, xr)
          }!0 === (null === (Wr = this.host) || void 0 === Wr ? void 0 : Wr.attached()) && console.warn(`${Mr} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (or = this.host) || void 0 === or ? void 0 : or.bWr()) && (0, Gr.d)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(rr) {
        return this.idleListeners.add(rr), this.noteIdle(), () => {
          this.idleListeners.delete(rr)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const rr = [...this.idleListeners];
        this.idleListeners.clear();
        for (const or of rr) try {
          or()
        } catch (Wr) {
          console.warn(`${Mr} a wait for the previews to close threw`, Wr)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const rr = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Gr.d)(null);
        try {
          null === rr || void 0 === rr || rr.free()
        } catch (Wr) {
          console.warn(`${Mr} the previews' host didn't free as the core recycled`, Wr)
        }
        return !0
      }
      endBinding() {
        var rr;
        null === (rr = this.binding) || void 0 === rr || rr.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(rr, Wr, or, mr) {
        const xr = await this.renderingHost(),
          Vr = this.module;
        if (null === xr || null === Vr) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(xr), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Vr)
        }));
        const Zr = this.nextId++,
          dr = this.deps.createCanvas(),
          [Rr, gr] = (0, vr.h)(Wr, or, this.deps.dpr(), mr);
        dr.width = Rr, dr.height = gr;
        if (!this.guarded((() => (Vr.M_(Zr, dr), xr.open(Zr, Rr, gr, rr))))) throw this.hostCall(void 0, (() => {
          Vr.Y_(Zr)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Xr = new dW(this, xr, Zr, dr, [Rr, gr], this.deps);
        return this.previews.set(Zr, Xr), this.startFrames(), Xr
      }
      prefetch(rr) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(rr) : Promise.resolve(this.module)).then((async Wr => {
          null !== Wr && (await (null === rr || void 0 === rr ? void 0 : rr("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(rr) {
        return this.prefetchedOr(rr, this.deps.fetchModel)
      }
      imageFile(rr) {
        return this.prefetchedOr(rr, mr.G)
      }
      prefetchedOr(rr, Wr) {
        const or = this.prefetchedFiles.get(rr);
        return void 0 === or ? Wr(rr) : or.catch((() => Wr(rr)))
      }
      async prefetchPlayerFiles() {
        const rr = this.deps.playerFile().then((rr => this.deps.files.url(rr))),
          Wr = await Promise.all([rr, this.deps.images.lifeformAtlasUrl(fr.c)]).catch((() => null));
        if (null === Wr) return;
        const [or, mr] = Wr, xr = (rr, Wr) => {
          if (null === rr) return;
          const or = Wr(rr);
          this.prefetchedFiles.set(rr, or), or.catch((() => {
            this.prefetchedFiles.delete(rr)
          }))
        };
        xr(or, (rr => this.modelFile(rr))), xr(mr, (rr => this.imageFile(rr)))
      }
      loadModule(rr) {
        return this.moduleLoad ??= this.deps.loadModule(rr).then((rr => (null === rr && (this.moduleLoad = null), rr)), (rr => {
          throw this.moduleLoad = null, rr
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((rr => {
          throw this.animationTable = null, rr
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((rr => (this.modelsFailed(rr), () => new Promise((() => {})))))
      }
      buildModel(rr, Wr) {
        return this.startModels(), this.models.then((or => or(rr, Wr))).then((rr => this.unavailable ? new Promise((() => {})) : rr))
      }
      restartModelsIfFailed() {
        const rr = [...this.previews.values()].some((rr => !rr.idleParked));
        !this.unavailable || this.modelsRestarted || rr || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(rr) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Mr} the model workers didn't start: models won't draw in the previews`, rr))
      }
      called(rr) {
        return 0 !== rr && this.logError(rr, 0), rr
      }
      closePreview(rr) {
        this.previews.delete(rr.id), null !== this.module && rr.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.noteIdle()
      }
      hostOf(rr) {
        if (null !== this.module && this.module !== rr) throw new Error("a second renderer module on one page");
        return this.module = rr, null === this.host && (this.host = this.guarded((() => new rr.b_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: rr
        } = this;
        null !== rr && this.outsideCall("the game's start or end", (() => {
          rr.MWr(this.deps.game.inGame())
        }))
      }
      handOverShaderPack() {
        const {
          host: rr,
          shaderPackArgs: Wr
        } = this;
        null !== rr && null !== Wr && (this.outsideCall("the shader pack's hand-over", (() => {
          rr.UWr(...Wr) || console.warn(`${Mr} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(rr, Wr) {
        try {
          this.hostCall(void 0, Wr)
        } catch (or) {
          this.stop(`${rr} threw: ${(0,er.j)(or)}`), console.warn(`${Mr} the previews stopped: ${rr} threw`, or)
        }
      }
      async loadAnimations(rr) {
        const Wr = Zr(null),
          or = this.module;
        try {
          Wr.wasm = null === or ? Wr.wasm : this.hostCall(Wr.wasm, (() => or.tS()))
        } catch {}
        let mr, xr;
        try {
          mr = await this.fetchAnimationTable()
        } catch (Vr) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Vr
          }, Wr)
        }
        if (!this.settleIfTrapped()) {
          try {
            xr = rr.tWr(mr)
          } catch (Vr) {
            if (this.stopIfTrapped(Vr)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Vr
            }, Wr)
          }
          xr || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Wr)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = Jr, null;
        const rr = this.host;
        return null !== rr && this.guarded((() => rr.bWr())) ? rr : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var rr;
        const Wr = null !== (rr = this.module) && void 0 !== rr ? rr : await this.loadModule();
        if (null === Wr) return this.noHostWhy = VW, null;
        const or = this.hostOf(Wr),
          mr = () => this.guarded((() => or.bWr()));
        if (mr()) return or;
        const xr = (0, Or.M)();
        if (null !== xr || (0, Or.d)()) return this.noHostWhy = null !== xr ? `its renderer was lost at home: ${xr.why}` : "it is reloading", null;
        const Vr = this.deps.createCanvas();
        Vr.width = 1, Vr.height = 1;
        const Zr = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = Jr, null;
        const dr = (0, br.i)().sampleCount;
        let Rr;
        try {
          Rr = await (0, Kr.D)(Wr, "previewRenderer", Vr, dr, tr.b, Zr)
        } catch (gr) {
          throw gr instanceof Ar.e ? this.stopForTrap(gr) : (0, Kr.C)(gr) && await this.deps.onRenderFailed("start_failed", gr), gr
        }
        return this.guarded((() => or.NWr(Rr))) ? ((0, Or.z)(performance.now()), this.samples = dr, this.pageCanvas = Vr, (0, Gr.d)(this.registryOf(Wr)), or) : mr() ? or : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const rr of this.previews.values())
          if (!rr.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(rr, Wr) {
        for (const Zr of this.previews.values()) Zr.feed();
        if (this.stopped) return;
        this.module.i_(this.deps.heldLow());
        const or = this.deps.now(),
          mr = rr.frame(Wr);
        this.costs.push(this.deps.now() - or), this.costs.length > 120 && this.costs.shift();
        const xr = 0 !== (256 & mr),
          Vr = 255 & mr;
        this.lastFrameDrew = 0 !== (512 & mr);
        for (const Zr of this.previews.values()) {
          if (this.stopped) return;
          Zr.collect(xr)
        }
        if (!this.stopped) {
          if (0 !== (512 & mr) && this.deps.onDrew(), xr) {
            const Wr = rr.YWr();
            for (let rr = 0; rr + 1 < Wr.length; rr += 2) Wr[rr] === pr.N.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Wr[rr], Wr[rr + 1])
          }
          if (Vr === sr) {
            const Wr = rr.hWr(),
              or = Wr[2] === pr.ld.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${or})`), void this.deps.onRenderFailed(or, void 0, Wr[1], Wr[2] === pr.ld.RESTORE_LOST)
          }
          if (Vr === yr) return this.stop(`renderer error ${rr.wWr()} (detail ${rr.OWr()})`), void this.deps.onFatal(rr.wWr(), rr.OWr());
          if (Vr === ir) return this.stop("the page's renderer went with its session"), void console.warn(`${Mr} the previews stopped: the page's renderer went with its session`);
          (0, Ur.b)(Wr), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Jr : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Or.d)() && null === (0, Or.M)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Ar.m)(this.module) || "failed" === (0, Br.B)())
      }
      hostCall(rr, Wr) {
        if (this.settleIfTrapped()) return rr;
        try {
          return Wr()
        } catch (or) {
          if (this.stopIfTrapped(or)) return rr;
          throw or
        }
      }
      guarded(rr) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return rr()
        } catch (Wr) {
          throw this.stopIfTrapped(Wr), Wr
        }
      }
      registryOf(rr) {
        return {
          v_: (Wr, or) => {
            this.hostCall(void 0, (() => {
              rr.v_(Wr, or)
            }))
          },
          q_: Wr => {
            this.hostCall(void 0, (() => {
              rr.q_(Wr)
            }))
          },
          ...void 0 === rr.J_ ? {} : {
            J_: (Wr, or) => {
              this.hostCall(void 0, (() => {
                var mr;
                null === (mr = rr.J_) || void 0 === mr || mr.call(rr, Wr, or)
              }))
            }
          },
          ...void 0 === rr.e_ ? {} : {
            e_: Wr => {
              this.hostCall(void 0, (() => {
                var or;
                null === (or = rr.e_) || void 0 === or || or.call(rr, Wr)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(Jr), (0, Gr.d)(null)), !0)
      }
      stopIfTrapped(rr) {
        return !(null === this.module || !(0, Ar.q)(this.module, rr)) && (this.stopForTrap(rr), !0)
      }
      stopForTrap(rr) {
        this.stop(`their module trapped: ${(0,er.j)(rr)}`), (0, Gr.d)(null), (0, Ir.c)("previews", rr)
      }
      stop(rr) {
        this.stopped = !0, this.stopCause ??= rr;
        for (const Wr of this.previews.values()) Wr.abandon();
        this.noteIdle()
      }
      logError(rr, Wr) {
        const or = `${rr}:${Wr}`;
        this.loggedErrors.has(or) || (this.loggedErrors.add(or), console.warn(`${Mr} error ${rr} (detail ${Wr})`))
      }
    }
    let gW = null;

    function XW() {
      return gW ??= new RW(function() {
        const rr = (0, ar.r)(Nr.clientSideServerUrls.staticUrl, {
          packUrl: rr => {
            var Wr, or;
            return null !== (Wr = null === (or = fr.f.current) || void 0 === or ? void 0 : or.modelUrl(rr)) && void 0 !== Wr ? Wr : null
          }
        });
        return {
          loadModule: ZW,
          startModels: async rr => {
            const {
              pageModelPool: Wr
            } = await or.e(57).then((() => or(54290))), {
              pool: mr
            } = Wr(rr);
            return (rr, Wr) => mr.build(rr, Wr)
          },
          fetchAnimations: async () => dr(await (0, mr.G)(oW())),
          playerFile: async () => (await (0, ar.o)()).PLAYER_FILE,
          onAnimationsFailed: (rr, Wr) => {
            Rr("previewAnimations", oW(), rr, Wr)
          },
          provideBuiltInAnimationPack: rr => {
            Sr().provide(rr)
          },
          openExtras: Or.I,
          files: rr,
          images: (0, fr.k)((0, lr.m)(rr.url), (() => fr.f.current)),
          pack: fr.f,
          game: wr.e,
          fetchModel: rr => (0, ar.k)(rr),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: rr => requestAnimationFrame(rr),
          cancelFrame: rr => {
            cancelAnimationFrame(rr)
          },
          onRenderFailed: mW,
          onFatal: (rr, Wr) => {
            console.error(`${Mr} the previews stopped: renderer error ${rr} (detail ${Wr})`)
          },
          onDeviceLost: () => {
            (0, Or.L)() === cr.e.webgpu && ((0, Lr.f)((0, Br.U)() ? (0, Kr.Z)((0, Br.F)()) : null), zr.I.lost())
          },
          onDrew: () => {
            zr.I.drew(), (0, Qr.n)()
          },
          frameDue: Qr.t,
          heldLow: Qr.q
        }
      }()), gW
    }
    var nW = or(691),
      SW = or(40192);
    const EW = {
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
      BW = "[bloxd-previews]";

    function NW(rr, Wr) {
      const {
        canvas: or
      } = Wr;
      or.style.width = "100%", or.style.height = "100%", or.style.display = "block", rr.appendChild(or)
    }

    function UW(rr) {
      const Wr = rr.getBoundingClientRect();
      return [Wr.width, Wr.height]
    }
    const zW = new WeakSet;

    function DW(rr) {
      const Wr = (0, SW.f)(rr),
        or = null === Wr ? -1 : pW(Wr);
      return -1 !== or ? or : (zW.has(rr) || (zW.add(rr), console.warn(`${BW} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function pW(rr) {
      var Wr;
      return null !== (Wr = EW[rr]) && void 0 !== Wr ? Wr : -1
    }
    var KW = or(43450),
      LW = or(42612),
      lW = or(44189);
    class QW {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(rr, Wr) {
        const or = void 0 === rr ? null : (0, LW.g)(rr),
          mr = void 0 === Wr ? null : (0, LW.d)(Wr);
        return or === this.pet && mr === this.aura || (this.pet = or, this.aura = mr, this.companions = {
          pet: or && FW(or),
          aura: mr && aW(mr)
        }), this.companions
      }
    }

    function FW(rr) {
      var Wr;
      const or = lW.COSMETIC_MODEL_KEYS.get(rr.model);
      if (void 0 === or) return console.warn(`[bloxd-previews] pet model ${rr.model} isn't a Player attachment model`), null;
      const {
        scale: mr,
        followOffset: xr,
        yawOffset: Vr,
        bobAmplitude: Zr,
        bobHz: dr,
        clips: Rr
      } = rr;
      return {
        model: or,
        scale: mr,
        offset: xr,
        yawOffset: Vr,
        bobAmplitude: Zr,
        bobHz: dr,
        flyClip: null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.fly) && void 0 !== Wr ? Wr : null
      }
    }

    function aW(rr) {
      const {
        opts: Wr,
        half: or
      } = (0, KW.c)(rr);
      return {
        opts: JSON.stringify(Wr),
        offset: rr.offset,
        half: or
      }
    }
    var CW = or(5110),
      AW = or(39682),
      fW = or(43456),
      wW = or(5636);
    const OW = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class kW {
      constructor(rr, Wr, or, mr, xr) {
        this.onDrawn = xr, this.preview = null, this.closed = !1, this.figure = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.loaded = !1, rr(or.width, mr[1], mr).then((rr => {
          if (this.closed) return void rr.close();
          NW(Wr, rr);
          const {
            style: or
          } = rr.canvas;
          or.position = "absolute", or.top = "0", or.visibility = "hidden", this.preview = rr, this.apply()
        })).catch((rr => {
          console.error(`${BW} couldn't open a lineup figure`, rr)
        }))
      }
      isDrawn(rr) {
        return this.loaded && this.given === rr
      }
      update(rr, Wr, or, mr, xr) {
        this.figure = rr, this.shown = Wr, this.order = or, this.span = mr, this.lineup = xr, this.apply()
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.preview) || void 0 === rr || rr.close(), this.preview = null
      }
      apply() {
        var rr;
        const {
          preview: Wr,
          figure: or,
          lineup: mr
        } = this;
        if (null === Wr || null === or) return;
        if (this.given !== or) {
          var xr;
          this.given = or, this.loaded = !1;
          const rr = null === or.eC ? 0 : null !== (xr = (0, wW.e)(or.eC)) && void 0 !== xr ? xr : 0;
          Wr.setFigure(function(rr) {
            return JSON.stringify(Object.fromEntries(rr.cosmetics))
          }(or), rr, DW(or.animation), or.size), Wr.untilSettled().then((() => {
            this.given !== or || this.closed || Wr.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
          }))
        }
        const {
          left: Vr,
          width: Zr
        } = this.span;
        Wr.resize(Zr, mr[1], mr);
        const {
          style: dr
        } = Wr.canvas;
        dr.top = -(null !== (rr = or.lift) && void 0 !== rr ? rr : 0) * mr[1] + "px", dr.left = `${Vr}px`, dr.width = `${Zr}px`, dr.zIndex = this.order, dr.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
    }
    class hW {
      constructor(rr, Wr) {
        this.open = Wr, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = UW(rr), this.layer = document.createElement("div");
        const {
          style: or
        } = this.layer;
        or.position = "relative", or.isolation = "isolate", or.overflow = "hidden", or.width = "100%", or.height = "100%", or.pointerEvents = "none", rr.appendChild(this.layer)
      }
      show(rr) {
        this.view = rr, this.place()
      }
      resize(rr, Wr) {
        this.size = [rr, Wr], this.place()
      }
      close() {
        for (const rr of this.figures) rr.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: rr,
          shown: Wr
        } = this.view;
        for (const mr of this.figures.splice(rr.length)) mr.close();
        const {
          size: or
        } = this;
        rr.forEach(((mr, xr) => {
          var Vr;
          const Zr = function(rr, Wr, or, mr) {
            let [xr, Vr] = mr;
            const Zr = (rr + .5) * xr / Wr,
              dr = Math.min(Math.max(xr / Wr, 2 * or * Vr), 2 * Math.max(Zr, xr - Zr));
            return {
              left: Zr - dr / 2,
              width: dr
            }
          }(xr, rr.length, function(rr) {
            let {
              animation: Wr,
              size: or
            } = rr;
            const {
              aimed: mr,
              ready: xr
            } = OW;
            return (DW(Wr) === EW.gunAimed ? mr : xr) * or
          }(mr), or);
          this.figures[xr] ??= new kW(this.open, this.layer, Zr, or, (() => {
            this.checkDrawn()
          })), this.figures[xr].update(mr, null !== (Vr = Wr[xr]) && void 0 !== Vr && Vr, function(rr, Wr) {
            return String(Math.round(1e3 * rr) + Wr)
          }(mr.size, xr), Zr, or)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: rr
        } = this;
        var Wr;
        rr.figures.every(((Wr, or) => !rr.shown[or] || this.figures[or].isDrawn(Wr))) && this.drawnView !== rr && (this.drawnView = rr, null === (Wr = rr.onDrawn) || void 0 === Wr || Wr.call(rr))
      }
    }
    const cW = new Uint32Array(5);

    function bW(rr) {
      return nW.e.indexOf(rr)
    }
    class GW {
      constructor(rr, Wr) {
        this.preview = rr, this.showView = Wr
      }
      show(rr) {
        this.showView(this.preview, rr)
      }
      resize(rr, Wr) {
        this.preview.resize(rr, Wr)
      }
      close() {
        this.preview.close()
      }
    }
    class tW {
      constructor(rr) {
        this.preview = rr, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = cW, this.tunings = new QW, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.detachControls = (0, CW.f)(rr), this.dev = {
          canvas: () => rr.canvas,
          captureFrame: Wr => (0, fW.b)((() => rr.isClosed ? null : rr.canvas), Qr.b, Wr),
          isolateHead: () => {
            console.warn(`${BW} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${BW} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${BW} fitOutfit: noa's character preview only`)
          }
        }, this.apply(), this.ready = rr.untilSettled().then((() => {
          if (rr.isStopped) throw new Error(`${BW} the previews stopped before the character drew: ${rr.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(rr, Wr) {
        this.cosmetics[rr] = Wr, this.apply()
      }
      setArmour(rr) {
        rr.length === this.armour.length && rr.every(((rr, Wr) => rr === this.armour[Wr])) || (this.armour = rr, this.apply())
      }
      setParked(rr) {
        this.preview.setParked(rr)
      }
      setStill(rr) {
        this.preview.setStill(rr)
      }
      setNametag(rr) {
        var Wr;
        if (this.nametag = rr, null === (Wr = this.stopRasteringNametag) || void 0 === Wr || Wr.call(this), this.stopRasteringNametag = null, null === rr || void 0 === rr || !rr.name) return void this.preview.setNametag("", "null", "null");
        const or = () => {
          this.preview.setNametag(rr.name, JSON.stringify(rr.nameColour), JSON.stringify(rr.ranks))
        };
        AW.m.untilLoadedFor(rr.name).then((() => {
          this.nametag !== rr || this.preview.isClosed || (or(), this.stopRasteringNametag = (0, AW.j)(or))
        }))
      }
      playEmote(rr) {
        null === rr || rr !== this.emote ? (this.emote = rr, this.apply()) : this.preview.replay()
      }
      untilDrawn(rr) {
        return this.preview.untilSettled()
      }
      setOrbit(rr) {
        let {
          yaw: Wr,
          pitch: or,
          radius: mr
        } = rr;
        const xr = this.preview.orbit;
        null !== xr && this.preview.setOrbit({
          alpha: Wr,
          beta: or,
          radius: null !== mr && void 0 !== mr ? mr : xr.radius
        })
      }
      resetCamera() {}
      resize(rr, Wr, or) {
        this.preview.resize(rr, Wr, void 0, or)
      }
      close() {
        var rr;
        null === (rr = this.stopRasteringNametag) || void 0 === rr || rr.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        var rr;
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, null === (rr = this.emote) ? -1 : pW(rr));
        const Wr = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        Wr !== this.companions && (this.companions = Wr, this.preview.setCompanions(Wr))
      }
    }

    function eW(rr, Wr) {
      let {
        mobType: or,
        variation: mr,
        animation: xr
      } = Wr;
      rr.setMob(bW(or), null !== mr && void 0 !== mr ? mr : "", 1, DW(xr))
    }

    function IW(rr, Wr) {
      let {
        mobType: or,
        variation: mr,
        metaInfo: xr,
        tamed: Vr
      } = Wr;
      rr.setPet(bW(or), mr, xr, Vr)
    }
    const vW = {
      player: ur,
      store: Tr,
      showcase: Yr
    };
    class MW {
      constructor(rr) {
        this.page = rr, this.client = "wasm"
      }
      async openMob(rr) {
        return new GW(await this.open(rr, Hr), eW)
      }
      async openPet(rr) {
        return new GW(await this.open(rr, Hr), IW)
      }
      openMobLineup(rr) {
        return new hW(rr, ((rr, Wr, or) => this.page.openPreview(Hr, rr, Wr, or)))
      }
      async openCharacter(rr, Wr) {
        return new tW(await this.open(rr, vW[Wr]))
      }
      async open(rr, Wr) {
        const [or, mr] = UW(rr), xr = await this.page.openPreview(Wr, or, mr);
        return NW(rr, xr), xr
      }
    }
  },
  53204: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  53209: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  },
  42184: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42164: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42169: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42162: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42175: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);